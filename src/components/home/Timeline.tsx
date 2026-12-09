import { AnimatePresence, motion } from 'framer-motion'
import { Moon, School, Sun, Sunrise, Sunset } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { getGameById } from '../../data/games'
import type { TimelineStop } from '../../types'
import { Notice } from '../ui/Notice'

const icons = { sunrise: Sunrise, school: School, sun: Sun, sunset: Sunset, moon: Moon }

export function Timeline({ stops }: { stops: TimelineStop[] }) {
  const [active, setActive] = useState(3)
  const cur = stops[active]
  return (
    <div>
      <div role="tablist" aria-label="ពេលវេលាក្នុងមួយថ្ងៃនៃកុមារភាព" className="relative flex gap-3 overflow-x-auto px-1 pb-4 pt-1 sm:justify-between">
        <span className="absolute left-6 right-6 top-[2.2rem] hidden h-1 rounded bg-brown/30 sm:block" aria-hidden="true" />
        {stops.map((s, i) => {
          const Icon = icons[s.icon]
          const on = i === active
          return (
            <button
              key={s.id} role="tab" aria-selected={on} aria-controls="tl-panel" id={`tl-${s.id}`}
              onClick={() => setActive(i)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight') setActive((i + 1) % stops.length)
                if (e.key === 'ArrowLeft') setActive((i - 1 + stops.length) % stops.length)
              }}
              tabIndex={on ? 0 : -1}
              className="relative flex min-w-[6.5rem] shrink-0 flex-col items-center gap-2 text-center"
            >
              <span className={`flex h-16 w-16 items-center justify-center rounded-full border-[2.5px] border-brown shadow-[3px_3px_0_0_var(--color-brown)] transition-all ${on ? 'scale-110 bg-coral' : 'bg-paper hover:bg-sun'}`}>
                <Icon className="h-7 w-7 text-ink" aria-hidden="true" />
              </span>
              <span className={`text-sm font-bold leading-snug ${on ? 'text-ink' : ''}`}>{s.time}</span>
            </button>
          )
        })}
      </div>
      <div id="tl-panel" role="tabpanel" aria-labelledby={`tl-${cur.id}`} className="paper mt-4 min-h-56 p-6 sm:p-8">
        <AnimatePresence mode="wait">
          <motion.div key={cur.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }}>
            <h3 className="text-2xl">{cur.title}</h3>
            <p className="mt-3 max-w-3xl text-lg leading-[2]">{cur.text}</p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <span className="font-semibold">ហ្គេមក្នុងពេលនេះ៖</span>
              {cur.gameIds.map((id) => {
                const g = getGameById(id)
                return g ? <Link key={id} to={`/games/${id}`} className="chip">{g.name}</Link> : null
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="mt-4"><Notice tone="sun">ពេលវេលានេះជាគំរូសម្រាប់ជួយនឹកឃើញ មិនមែនជាកាលវិភាគប្រវត្តិសាស្ត្រពិតប្រាកដទេ។ ជីវិតក្មេងម្នាក់ៗមិនដូចគ្នាឡើយ។</Notice></div>
    </div>
  )
}
