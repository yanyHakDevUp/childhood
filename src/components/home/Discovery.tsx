import { ArrowRight, Dices } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { categories } from '../../data/categories'
import type { Game } from '../../types'
import { GameIllustration } from '../illustrations/GameIllustration'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function Discovery({ games }: { games: Game[] }) {
  const [pick, setPick] = useState<Game | null>(null)
  const roll = () => {
    const pool = games.filter((g) => g.id !== pick?.id)
    setPick(pool[Math.floor(Math.random() * pool.length)])
  }
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6" aria-labelledby="disc-title">
      <SectionHeading eyebrow="ស្វែងរក" title={<span id="disc-title">ជ្រើសហ្គេមដែលអ្នកចង់នឹកឃើញ</span>} text="ជ្រើសតាមប្រភេទ ឬឱ្យយើងចាប់ឆ្នោតហ្គេមមួយឱ្យអ្នក ដើម្បីចាប់ផ្តើមដំណើរត្រឡប់ទៅកុមារភាព។" />
      <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
        <Reveal>
          <ul className="grid gap-4 sm:grid-cols-2">
            {categories.map((c, i) => (
              <li key={c.id}>
                <Link to={`/games?cat=${c.id}`} className="paper flex min-h-24 items-center gap-4 p-4 transition-transform hover:-translate-y-1 hover:rotate-1" style={{ rotate: `${(i % 2 ? 1 : -1) * 0.8}deg` }}>
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-brown bg-sun text-2xl" aria-hidden="true">{c.emoji}</span>
                  <span className="text-lg font-bold leading-snug text-ink">{c.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="paper overflow-hidden">
            <div className="aspect-[16/9] border-b-[2.5px] border-brown bg-sky/30">
              {pick ? <GameIllustration kind={pick.illustration} label={`ទិដ្ឋភាពគំនូរ ${pick.name}`} className="h-full w-full" />
                : <div className="flex h-full items-center justify-center p-6 text-center text-xl">🎲 ចុចប៊ូតុងខាងក្រោម ដើម្បីចាប់ឆ្នោតហ្គេមមួយ</div>}
            </div>
            <div className="flex flex-wrap items-center gap-4 p-5" aria-live="polite">
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold text-coral-deep">ហ្គេមសម្រាប់ថ្ងៃនេះ</p>
                <p className="text-2xl font-bold text-ink">{pick ? pick.name : '…'}</p>
                {pick && <p className="leading-[1.8]">{pick.subtitle}</p>}
              </div>
              <button type="button" className="btn btn-sun" onClick={roll}><Dices className="h-5 w-5" aria-hidden="true" />{pick ? 'ចាប់ឆ្នោតម្តងទៀត' : 'ចាប់ឆ្នោតហ្គេម'}</button>
              {pick && <Link to={`/games/${pick.id}`} className="btn btn-coral">អានរឿង <ArrowRight className="h-5 w-5" aria-hidden="true" /></Link>}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
