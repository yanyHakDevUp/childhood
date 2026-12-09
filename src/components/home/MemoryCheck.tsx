import { Check, RotateCcw } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import type { Game } from '../../types'

const message = (n: number, total: number) => {
  if (n === 0) return 'ចុចលើហ្គេមដែលអ្នកធ្លាប់លេង ហើយមើលថាអ្នកចាំបានប៉ុន្មាន!'
  if (n < total / 2) return 'ចាប់ផ្តើមបានល្អហើយ! នៅមានអនុស្សាវរីយ៍ច្រើនទៀតកំពុងរង់ចាំ។'
  if (n < total) return 'អស្ចារ្យណាស់! អ្នកមានកុមារភាពពេញដោយការលេង។'
  return 'អ្នកចាំគ្រប់ហ្គេមទាំងអស់! កុមារភាពរបស់អ្នកពិតជាសប្បាយណាស់។ 🌻'
}

export function MemoryCheck({ games }: { games: Game[] }) {
  const [done, setDone] = useLocalStorage<string[]>('kal-remembered-v1', [])
  const toggle = (id: string) => setDone((d) => (d.includes(id) ? d.filter((x) => x !== id) : [...d, id]))
  const n = done.filter((id) => games.some((g) => g.id === id)).length
  const pct = Math.round((n / games.length) * 100)
  return (
    <div className="grid gap-8 lg:grid-cols-[auto_1fr] lg:items-center">
      <div className="mx-auto text-center">
        <div className="relative h-44 w-44" role="img" aria-label={`អ្នកចាំបាន ${n} ក្នុងចំណោម ${games.length} ហ្គេម`}>
          <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden="true">
            <circle cx={60} cy={60} r={50} fill="#FDF3D6" stroke="#57452F" strokeWidth={3} />
            <circle cx={60} cy={60} r={42} fill="none" stroke="#E7D3A0" strokeWidth={12} />
            <circle cx={60} cy={60} r={42} fill="none" stroke="#F28C66" strokeWidth={12} strokeLinecap="round" strokeDasharray={`${(pct / 100) * 264} 264`} style={{ transition: 'stroke-dasharray .5s ease' }} />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-extrabold text-ink">{n}/{games.length}</span>
            <span className="text-sm">ហ្គេមដែលចាំ</span>
          </div>
        </div>
      </div>
      <div>
        <p className="text-lg leading-[1.9]" aria-live="polite">{message(n, games.length)}</p>
        <ul className="mt-4 flex flex-wrap gap-3">
          {games.map((g) => {
            const on = done.includes(g.id)
            return (
              <li key={g.id}>
                <button type="button" className="chip" aria-pressed={on} onClick={() => toggle(g.id)}>
                  {on && <Check className="h-4 w-4" aria-hidden="true" />}{g.name}
                </button>
              </li>
            )
          })}
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/quiz" className="btn btn-coral">ធ្វើតេស្តអនុស្សាវរីយ៍</Link>
          {n > 0 && <button type="button" className="btn btn-paper" onClick={() => setDone([])}><RotateCcw className="h-4 w-4" aria-hidden="true" />ចាប់ផ្តើមឡើងវិញ</button>}
        </div>
      </div>
    </div>
  )
}
