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
      <div role="tablist" aria-label="ពេលវេលាក្នុងមួយថ្ងៃនៃកុមារភាព" className="relative flex flex-col gap-2 pb-4 pt-1 sm:flex-row sm:justify-between sm:gap-3">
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
              className={`relative flex min-h-16 w-full items-center gap-4 rounded-2xl border-2 px-3 py-2 text-left sm:min-h-0 sm:w-auto sm:min-w-[6.5rem] sm:shrink-0 sm:flex-col sm:gap-2 sm:rounded-none sm:border-0 sm:bg-transparent sm:px-0 sm:py-0 sm:text-center ${on ? 'border-brown bg-sun/40' : 'border-brown/30 bg-paper/60'}`}
            >
              <span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-[2.5px] sm:h-16 sm:w-16 border-brown shadow-[3px_3px_0_0_var(--color-brown)] transition-all ${on ? 'scale-110 bg-coral' : 'bg-paper hover:bg-sun'}`}>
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
