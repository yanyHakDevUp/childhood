import { Search, SearchX, Sparkles, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { GameCard } from '../components/games/GameCard'
import { Loading } from '../components/ui/Loading'
import { SectionHeading } from '../components/ui/SectionHeading'
import { categories, categoryLabel } from '../data/categories'
import { useAsync } from '../hooks/useAsync'
import { gamesApi } from '../services/api'

export default function Games() {
  const { data, loading } = useAsync(() => gamesApi.list(), [])
  const [params, setParams] = useSearchParams()
  const [q, setQ] = useState(params.get('q') ?? '')
  const cat = params.get('cat') ?? 'all'
  const input = useRef<HTMLInputElement>(null)

  useEffect(() => { if (params.get('focus') === 'search') input.current?.focus() }, [params])

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params)
    if (value && value !== 'all') next.set(key, value); else next.delete(key)
    next.delete('focus')
    setParams(next, { replace: true })
  }

  const list = data ?? []
  const featured = list.filter((g) => g.featured)
  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase()
    return list.filter((g) =>
      (cat === 'all' || g.category === cat) &&
      (!needle || [g.name, g.subtitle, g.description, categoryLabel(g.category)].some((t) => t.toLowerCase().includes(needle))))
  }, [list, q, cat])
  const filtering = q.trim() !== '' || cat !== 'all'

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <SectionHeading as="h1" eyebrow="បណ្ណាល័យហ្គេម" title="ហ្គេមកុមារភាព" text="ស្វែងរក និងជ្រើសហ្គេមដែលអ្នកធ្លាប់លេង។ ចុច «អានរឿង» ដើម្បីស្តាប់ និងអានអនុស្សាវរីយ៍នៃហ្គេមនីមួយៗ។" />

      <form role="search" onSubmit={(e) => e.preventDefault()} className="paper mb-10 grid gap-5 p-5 sm:p-6">
        <div className="relative">
          <label htmlFor="game-search" className="sr-only">ស្វែងរកហ្គេម</label>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2" aria-hidden="true" />
          <input
            id="game-search" ref={input} type="search" value={q} onChange={(e) => { setQ(e.target.value); update('q', e.target.value) }}
            placeholder="ស្វែងរកហ្គេម ឧទាហរណ៍៖ ឃ្លី ពួន ឬកៅស៊ូ…" className="field !pl-12 !pr-12" autoComplete="off"
          />
          {q && (
            <button type="button" onClick={() => { setQ(''); update('q', '') }} className="absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full hover:bg-sun" aria-label="សម្អាតការស្វែងរក">
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          )}
        </div>
        <div role="group" aria-label="ត្រងតាមប្រភេទ" className="flex flex-wrap gap-3">
          {[{ id: 'all', label: 'ទាំងអស់', emoji: '🌻' }, ...categories].map((c) => (
            <button key={c.id} type="button" className="chip" aria-pressed={cat === c.id} onClick={() => update('cat', c.id)}>
              <span aria-hidden="true">{c.emoji}</span>{c.label}
            </button>
          ))}
        </div>
      </form>

      {loading ? <Loading /> : (
        <>
          {!filtering && (
            <section className="mb-14" aria-labelledby="feat-title">
              <h2 id="feat-title" className="mb-6 flex items-center gap-2 text-2xl"><Sparkles className="h-6 w-6 text-coral-deep" aria-hidden="true" />ហ្គេមពិសេស</h2>
              <ul className="grid gap-8 md:grid-cols-3">
                {featured.map((g, i) => <li key={g.id}><GameCard game={g} index={i} /></li>)}
              </ul>
            </section>
          )}
          <section aria-labelledby="all-title">
            <h2 id="all-title" className="mb-6 text-2xl">
              {filtering ? 'លទ្ធផលស្វែងរក' : 'ហ្គេមទាំងអស់'} <span className="text-lg font-normal">({filtered.length})</span>
            </h2>
            <p className="sr-only" role="status">រកឃើញ {filtered.length} ហ្គេម</p>
            {filtered.length ? (
              <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filtered.map((g, i) => <li key={g.id}><GameCard game={g} index={i} /></li>)}
              </ul>
            ) : (
              <div className="paper flex flex-col items-center gap-4 p-10 text-center">
                <SearchX className="h-12 w-12" aria-hidden="true" />
                <p className="text-xl">រកមិនឃើញហ្គេមដែលអ្នកស្វែងរកទេ។</p>
                <p>សូមសាកល្បងពាក្យផ្សេង ឬប្រភេទផ្សេង។ ប្រហែលជាហ្គេមនេះមិនទាន់នៅក្នុងបណ្ណាល័យ — អ្នកអាចចែករំលែកវានៅទំព័រអនុស្សាវរីយ៍។</p>
                <button type="button" className="btn btn-sun" onClick={() => { setQ(''); setParams({}, { replace: true }) }}>សម្អាតការស្វែងរក</button>
              </div>
            )}
          </section>
        </>
      )}
    </div>
  )
}
