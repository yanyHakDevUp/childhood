import { Clock, Mic, Users } from 'lucide-react'
import { games } from '../../data/games'
import type { MemoryEntry } from '../../types'
import { GameIllustration } from '../illustrations/GameIllustration'
import { Sticker } from '../illustrations/Doodles'

/** Old photo-album page: taped photo + ruled handwritten note. */
export function MemoryCard({ m }: { m: MemoryEntry }) {
  const game = games.find((g) => g.name === m.gameName)
  return (
    <article className="relative h-full" style={{ transform: `rotate(${m.tilt}deg)` }}>
      <div className="paper relative flex h-full flex-col p-4 pb-5 pt-7">
        <span className="tape -top-3 left-1/2 -translate-x-1/2 rotate-[-3deg]" aria-hidden="true" />
        <div className="relative overflow-hidden border-[3px] border-white bg-white shadow-[0_2px_8px_rgb(87_69_47/.35)]">
          <div className="aspect-[4/3] w-full sepia-[.35]">
            {m.photo
              ? <img src={m.photo} alt={`រូបថតចាស់ដែល ${m.author} បានចែករំលែក`} className="h-full w-full object-cover" />
              : game ? <GameIllustration kind={game.illustration} className="h-full w-full" /> : <div className="h-full bg-sun/50" />}
          </div>
          <span className="absolute bottom-2 right-2 rounded bg-paper/90 px-2 text-xs font-semibold">{m.gameName}</span>
        </div>
        <p
          className="mt-4 flex-1 px-1 leading-[2.1] text-ink"
          style={{ backgroundImage: 'repeating-linear-gradient(transparent 0, transparent calc(2.1em - 1px), rgb(87 69 47 / .18) calc(2.1em - 1px), rgb(87 69 47 / .18) 2.1em)' }}
        >
          “{m.text}”
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
          <span className="font-bold">— {m.author}</span>
          <span>📍 {m.place}</span>
          {m.friends && <span className="flex items-center gap-1"><Users className="h-4 w-4" aria-hidden="true" />{m.friends}</span>}
          {m.hasVoice && <span className="flex items-center gap-1"><Mic className="h-4 w-4" aria-hidden="true" />មានសំឡេង</span>}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {m.sample && <Sticker color="#A5CBAE" rotate={0} className="!text-xs">ឧទាហរណ៍</Sticker>}
          {m.status === 'pending' && <Sticker color="#F5C84C" rotate={0} className="!text-xs"><Clock className="mr-1 h-3 w-3" aria-hidden="true" />កំពុងរង់ចាំត្រួតពិនិត្យ</Sticker>}
        </div>
      </div>
    </article>
  )
}
