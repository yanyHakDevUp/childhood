import { ArrowLeft, Backpack, Check, Quote, Users } from 'lucide-react'
import { useEffect } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { AudioPlayer } from '../components/audio/AudioPlayer'
import { GameCard } from '../components/games/GameCard'
import { GameIllustration } from '../components/illustrations/GameIllustration'
import { Notice } from '../components/ui/Notice'
import { Loading } from '../components/ui/Loading'
import { Reveal } from '../components/ui/Reveal'
import { categoryLabel } from '../data/categories'
import { useAsync } from '../hooks/useAsync'
import { gamesApi, storiesApi } from '../services/api'
import NotFound from './NotFound'

export default function GameDetail() {
  const { id = '' } = useParams()
  const { hash } = useLocation()
  const game = useAsync(() => gamesApi.get(id), [id])
  const story = useAsync(() => storiesApi.byGame(id), [id])
  const all = useAsync(() => gamesApi.list(), [])

  const ready = !game.loading && !story.loading
  useEffect(() => {
    if (ready && hash) document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [ready, hash])

  if (game.loading) return <Loading />
  const g = game.data
  if (!g) return <NotFound />
  const st = story.data
  const related = (all.data ?? []).filter((x) => g.related.includes(x.id))

  return (
    <article>
      <header className="mx-auto max-w-6xl px-4 pt-8 sm:px-6">
        <Link to="/games" className="mb-5 inline-flex min-h-11 items-center gap-2 font-semibold underline-offset-4 hover:underline">
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />ត្រឡប់ទៅហ្គេមទាំងអស់
        </Link>
        <div className="paper overflow-hidden !shadow-[var(--shadow-sticker-lg)]">
          <div className="aspect-[4/3] w-full sm:aspect-[16/10]">
            <GameIllustration kind={g.illustration} label={`ទិដ្ឋភាពគំនូរនៃហ្គេម ${g.name}`} className="h-full w-full" />
          </div>
        </div>
        <div className="mt-8">
          <span className="rounded-full border-2 border-brown px-4 py-1 font-semibold text-ink" style={{ background: g.accent }}>{categoryLabel(g.category)}</span>
          <h1 className="mt-4 text-4xl font-extrabold leading-[1.5] sm:text-6xl sm:leading-[1.45]">{g.name}</h1>
          <p className="mt-1 text-xl leading-[1.9] sm:text-2xl">{g.subtitle}</p>
        </div>
      </header>

      <div className="mx-auto mt-10 grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_20rem]">
        <div className="space-y-8">
          <AudioPlayer track={{ id: g.id, title: st?.title ?? g.name, text: st ? st.paragraphs.join(' ') : g.description }} />

          {st && (
            <Reveal>
              <section id="story" aria-labelledby="story-title" className="paper scroll-mt-24 p-6 sm:p-10">
                <p className="text-sm font-bold text-coral-deep">រឿងអនុស្សាវរីយ៍ · {st.mood}</p>
                <h2 id="story-title" className="mt-1 text-3xl leading-[1.55]">{st.title}</h2>
                <div className="mt-6 space-y-5 text-lg leading-[2.1] sm:text-xl sm:leading-[2.15]">
                  {st.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
                {st.note && <div className="mt-8"><Notice tone="sky">{st.note}</Notice></div>}
                {st.illustrative && (
                  <div className="mt-8">
                    <Notice tone="sun">រឿងនេះជាគំរូបង្ហាញ (illustrative) សរសេរឡើងដើម្បីបង្ហាញទម្រង់ និងសម្លេងនៃរឿងប៉ុណ្ណោះ មិនមែនជាប្រវត្តិសាស្ត្រដែលបានផ្ទៀងផ្ទាត់ទេ។ យើងកំពុងរង់ចាំរឿងពិតពីអ្នកចូលរួម។</Notice>
                  </div>
                )}
              </section>
            </Reveal>
          )}

          <Reveal>
            <section aria-labelledby="how-title" className="paper p-6 sm:p-10">
              <h2 id="how-title" className="text-3xl">របៀបលេង</h2>
              <p className="mt-2 leading-[1.9]">{g.description}</p>
              <ol className="mt-6 space-y-4">
                {g.steps.map((s, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-brown text-lg font-extrabold text-ink" style={{ background: g.accent }} aria-hidden="true">{i + 1}</span>
                    <p className="pt-1 leading-[2]"><span className="sr-only">ជំហានទី {i + 1}៖ </span>{s}</p>
                  </li>
                ))}
              </ol>
              <h3 className="mt-8 text-2xl">ច្បាប់ និងការថែរក្សាសុវត្ថិភាព</h3>
              <ul className="mt-3 space-y-2">
                {g.rules.map((r) => (
                  <li key={r} className="flex gap-3 leading-[1.95]"><Check className="mt-2 h-5 w-5 shrink-0 text-leaf-deep" aria-hidden="true" />{r}</li>
                ))}
              </ul>
              <div className="mt-6"><Notice>ច្បាប់អាចខុសគ្នាតាមភូមិ និងតាមគ្រួសារ។ ខ្លឹមសារនេះជាគំរូ រង់ចាំការបំពេញបន្ថែមពីអ្នកចាស់ទុំ និងអ្នកចូលរួមពិតប្រាកដ។</Notice></div>
            </section>
          </Reveal>

          <section aria-labelledby="mem-title">
            <h2 id="mem-title" className="mb-5 text-3xl">អនុស្សាវរីយ៍ពីមនុស្សផ្សេងៗ</h2>
            <ul className="grid gap-6 md:grid-cols-2">
              {g.memories.map((m, i) => (
                <li key={m.id}>
                  <Reveal delay={i * 0.07} className="h-full">
                    <figure className="paper relative h-full p-6" style={{ rotate: `${i % 2 ? 1 : -1}deg` }}>
                      <Quote className="h-8 w-8 text-coral" aria-hidden="true" />
                      <blockquote className="mt-2 leading-[2]">{m.text}</blockquote>
                      <figcaption className="mt-4 text-sm"><strong>{m.author}</strong><br />📍 {m.place}</figcaption>
                    </figure>
                  </Reveal>
                </li>
              ))}
            </ul>
            <p className="mt-5">
              មានអនុស្សាវរីយ៍ពីហ្គេមនេះឬទេ? <Link to="/memories#share" className="font-bold text-coral-deep underline underline-offset-4">ចែករំលែកនៅទីនេះ</Link>
            </p>
          </section>
        </div>

        <aside aria-label="ព័ត៌មានហ្គេម" className="order-first grid gap-6 sm:grid-cols-2 lg:order-none lg:sticky lg:top-24 lg:grid-cols-1 lg:self-start">
          <div className="paper p-6">
            <h2 className="flex items-center gap-2 text-xl"><Users className="h-5 w-5" aria-hidden="true" />ចំនួនអ្នកលេង</h2>
            <p className="mt-1 text-2xl font-bold text-ink">{g.players}</p>
          </div>
          <div className="paper p-6">
            <h2 className="flex items-center gap-2 text-xl"><Backpack className="h-5 w-5" aria-hidden="true" />ឧបករណ៍ដែលត្រូវការ</h2>
            <ul className="mt-3 space-y-2">
              {g.equipment.map((e) => <li key={e} className="flex gap-2 leading-[1.85]"><span aria-hidden="true">🌿</span>{e}</li>)}
            </ul>
          </div>
        </aside>
      </div>

      <section className="mx-auto mt-20 max-w-7xl px-4 sm:px-6" aria-labelledby="rel-title">
        <h2 id="rel-title" className="mb-6 text-3xl">ហ្គេមដែលពាក់ព័ន្ធ</h2>
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((r, i) => <li key={r.id}><GameCard game={r} index={i} /></li>)}
        </ul>
      </section>
    </article>
  )
}
