import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check, Flame, RotateCcw, Share2, Star as StarIcon, X } from 'lucide-react'
import { useCallback, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { GameIllustration } from '../components/illustrations/GameIllustration'
import { Loading } from '../components/ui/Loading'
import { SectionHeading } from '../components/ui/SectionHeading'
import { getGameById } from '../data/games'
import { useAsync } from '../hooks/useAsync'
import { quizApi } from '../services/api'
import type { QuizQuestion } from '../types'

const shuffle = <T,>(a: T[]) => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]] } return r }

const prepare = (qs: QuizQuestion[]): QuizQuestion[] =>
  shuffle(qs).map((q) => {
    const correct = q.options[q.answer]
    const options = shuffle(q.options)
    return { ...q, options, answer: options.indexOf(correct) }
  })

const right = ['ត្រឹមត្រូវ! អ្នកចាំបានល្អណាស់ 🌻', 'ពិតមែន! ភ្នែកអ្នកមុតណាស់ ✨', 'ហើយ! អនុស្សាវរីយ៍នៅតែស្រស់ស្អាត 🎉']
const wrong = ['មិនអីទេ! អនុស្សាវរីយ៍ខ្លះអាចព្រិលៗបន្តិច 🍃', 'ជិតត្រូវហើយ! សាកល្បងទៀតបាន 🌿', 'កុំខ្លាច! នេះជាឱកាសរៀនស្គាល់ហ្គេមថ្មី 🌤️']

const tier = (c: number, t: number) => {
  const r = c / t
  if (r === 1) return { title: 'អ្នកគឺជាអ្នកចាំអនុស្សាវរីយ៍ពិតប្រាកដ!', text: 'អ្នកចាំគ្រប់ហ្គេមទាំងអស់។ សូមចែករំលែកអនុស្សាវរីយ៍ទៅមិត្តភក្តិ ហើយលេងជាមួយកូនចៅផង។' }
  if (r >= 0.6) return { title: 'អ្នកមានកុមារភាពដ៏សប្បាយ!', text: 'អ្នកចាំបានច្រើនណាស់។ ហ្គេមខ្លះទៀតកំពុងរង់ចាំឱ្យអ្នកនឹកឃើញវិញ។' }
  if (r >= 0.3) return { title: 'ចាប់ផ្តើមនឹកឃើញហើយ!', text: 'សូមអានរឿងនៃហ្គេមដែលអ្នកភ្លេច ហើយអនុស្សាវរីយ៍នឹងត្រឡប់មកវិញ។' }
  return { title: 'ដំណើរថ្មីចាប់ផ្តើម!', text: 'ទោះមិនទាន់ចាំ ក៏មិនអីដែរ។ មកស្គាល់ហ្គេមទាំងនេះជាមួយគ្នា។' }
}

export default function Quiz() {
  const { data, loading } = useAsync(() => quizApi.list(), [])
  const [run, setRun] = useState(0)
  const questions = useMemo(() => (data ? prepare(data) : []), [data, run]) // eslint-disable-line react-hooks/exhaustive-deps
  const [i, setI] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [correct, setCorrect] = useState(0)
  const [missed, setMissed] = useState<string[]>([])
  const [done, setDone] = useState(false)
  const [msg, setMsg] = useState('')
  const [copied, setCopied] = useState(false)

  const restart = () => { setRun((r) => r + 1); setI(0); setPicked(null); setScore(0); setStreak(0); setCorrect(0); setMissed([]); setDone(false); setCopied(false) }

  const answer = useCallback((idx: number) => {
    if (picked !== null) return
    const q = questions[i]
    setPicked(idx)
    if (idx === q.answer) {
      const nextStreak = streak + 1
      setStreak(nextStreak); setCorrect((c) => c + 1)
      setScore((s) => s + 10 + (nextStreak >= 2 ? 5 : 0))
      setMsg(right[Math.floor(Math.random() * right.length)])
    } else {
      setStreak(0); setMissed((m) => [...m, q.gameId])
      setMsg(wrong[Math.floor(Math.random() * wrong.length)])
    }
  }, [picked, questions, i, streak])

  const next = () => { if (i + 1 >= questions.length) setDone(true); else { setI(i + 1); setPicked(null) } }

  const share = async () => {
    const text = `ខ្ញុំចាំបាន ${correct}/${questions.length} ហ្គេមកុមារភាព ក្នុង «កាលនៅក្មេង» ហើយទទួលបាន ${score} ពិន្ទុ! តើអ្នកចាំបានប៉ុន្មាន?`
    try {
      if (navigator.share) await navigator.share({ text, url: location.href })
      else { await navigator.clipboard.writeText(`${text} ${location.href}`); setCopied(true) }
    } catch { /* user cancelled */ }
  }

  if (loading || !questions.length) return <Loading />
  const q = questions[i]
  const t = tier(correct, questions.length)

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <SectionHeading as="h1" align="center" eyebrow="តេស្តអនុស្សាវរីយ៍" title="តើអ្នកនៅចាំហ្គេមទាំងនេះទេ?" />
      <AnimatePresence mode="wait">
        {done ? (
          <motion.section key="result" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="paper p-8 text-center sm:p-12" aria-labelledby="res-title">
            <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full border-[3px] border-brown bg-sun shadow-[4px_4px_0_0_var(--color-brown)]">
              <StarIcon className="h-14 w-14 fill-coral text-brown" aria-hidden="true" />
            </div>
            <h2 id="res-title" className="mt-6 text-3xl">{t.title}</h2>
            <p className="mt-3 text-lg leading-[1.95]">{t.text}</p>
            <dl className="mx-auto mt-8 grid max-w-md grid-cols-2 gap-4">
              <div className="rounded-2xl border-2 border-brown bg-cream p-4"><dt className="text-sm">ចាំបាន</dt><dd className="text-3xl font-extrabold text-ink">{correct}/{questions.length}</dd></div>
              <div className="rounded-2xl border-2 border-brown bg-cream p-4"><dt className="text-sm">ពិន្ទុ</dt><dd className="text-3xl font-extrabold text-ink">{score}</dd></div>
            </dl>
            {missed.length > 0 && (
              <div className="mt-8 text-left">
                <h3 className="text-xl">ហ្គេមដែលអាចអានបន្ថែម៖</h3>
                <ul className="mt-3 flex flex-wrap gap-3">
                  {[...new Set(missed)].map((id) => <li key={id}><Link className="chip" to={`/games/${id}`}>{getGameById(id)?.name}</Link></li>)}
                </ul>
              </div>
            )}
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <button type="button" className="btn btn-coral" onClick={restart}><RotateCcw className="h-5 w-5" aria-hidden="true" />លេងម្តងទៀត</button>
              <button type="button" className="btn btn-sun" onClick={share}><Share2 className="h-5 w-5" aria-hidden="true" />{copied ? 'បានចម្លងសារ!' : 'ចែករំលែកលទ្ធផល'}</button>
              <Link to="/games" className="btn btn-paper">ស្វែងរកហ្គេម</Link>
            </div>
            <p className="sr-only" role="status">{copied ? 'បានចម្លងសារទៅក្តារតម្បៀតខ្ទាស់' : ''}</p>
          </motion.section>
        ) : (
          <motion.section key={q.id} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.25 }} aria-labelledby="q-title">
            <div className="mb-4 flex items-center justify-between gap-3 text-sm font-bold">
              <span>សំណួរ {i + 1} / {questions.length}</span>
              <span className="flex items-center gap-4">
                {streak >= 2 && <span className="flex items-center gap-1 text-coral-deep"><Flame className="h-4 w-4" aria-hidden="true" />ជាប់គ្នា {streak}</span>}
                <span className="rounded-full border-2 border-brown bg-sun px-4 py-1 text-ink" aria-live="polite">ពិន្ទុ {score}</span>
              </span>
            </div>
            <div className="mb-6 h-3 overflow-hidden rounded-full border-2 border-brown bg-paper" role="progressbar" aria-valuemin={0} aria-valuemax={questions.length} aria-valuenow={i + (picked !== null ? 1 : 0)} aria-label="ដំណើរការតេស្ត">
              <div className="h-full bg-coral transition-all duration-500" style={{ width: `${((i + (picked !== null ? 1 : 0)) / questions.length) * 100}%` }} />
            </div>
            <div className="paper overflow-hidden">
              <div className="aspect-[16/9] border-b-[2.5px] border-brown"><GameIllustration kind={getGameById(q.gameId)!.illustration} label="រូបភាពសម្រាប់សំណួរ" className="h-full w-full" /></div>
              <div className="p-5 sm:p-8">
                <h2 id="q-title" className="text-2xl leading-[1.6]">{q.prompt}</h2>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {q.options.map((o, idx) => {
                    const isRight = picked !== null && idx === q.answer
                    const isWrong = picked === idx && idx !== q.answer
                    return (
                      <li key={o}>
                        <button
                          type="button" onClick={() => answer(idx)} disabled={picked !== null}
                          className={`flex min-h-16 w-full items-center justify-between gap-3 rounded-2xl border-[2.5px] border-brown px-5 py-3 text-left text-lg font-bold text-ink transition-all enabled:hover:-translate-y-0.5 enabled:hover:bg-sun ${isRight ? '!bg-leaf' : isWrong ? '!bg-coral' : 'bg-cream'} ${picked !== null && !isRight && !isWrong ? 'opacity-60' : ''}`}
                        >
                          <span>{o}</span>
                          {isRight && <Check className="h-6 w-6" aria-label="ចម្លើយត្រឹមត្រូវ" />}
                          {isWrong && <X className="h-6 w-6" aria-label="ចម្លើយខុស" />}
                        </button>
                      </li>
                    )
                  })}
                </ul>
                <div aria-live="polite" className="min-h-16">
                  {picked !== null && (
                    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-5 rounded-2xl bg-sky/25 p-4">
                      <p className="text-lg font-bold text-ink">{msg}</p>
                      <p className="leading-[1.9]">{picked === q.answer ? '' : `ចម្លើយត្រឹមត្រូវគឺ «${q.options[q.answer]}»។ `}{q.hint}</p>
                    </motion.div>
                  )}
                </div>
                {picked !== null && (
                  <button type="button" className="btn btn-coral mt-5 w-full sm:w-auto" onClick={next} autoFocus>
                    {i + 1 >= questions.length ? 'មើលលទ្ធផល' : 'សំណួរបន្ទាប់'} <ArrowRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  )
}
