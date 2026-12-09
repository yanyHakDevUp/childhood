import { BookOpen } from 'lucide-react'
import { Link } from 'react-router-dom'
import { games } from '../../data/games'
import type { Story } from '../../types'
import { GameIllustration } from '../illustrations/GameIllustration'
import { Sticker } from '../illustrations/Doodles'
import { Reveal } from '../ui/Reveal'

export function StoryCard({ story, delay = 0 }: { story: Story; delay?: number }) {
  const game = games.find((g) => g.id === story.gameId)!
  return (
    <Reveal delay={delay} className="h-full">
      <article className="paper group flex h-full flex-col overflow-hidden transition-transform hover:-translate-y-1">
        <div className="aspect-[16/9] overflow-hidden border-b-[2.5px] border-brown">
          <GameIllustration kind={game.illustration} className="h-full w-full transition-transform duration-500 group-hover:scale-105" />
        </div>
        <div className="flex flex-1 flex-col p-5">
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="font-bold text-coral-deep">{game.name}</span>
            <span aria-hidden="true">·</span>
            <span>{story.readingMinutes} នាទី</span>
            {story.illustrative && <Sticker color="#A5CBAE" rotate={0} className="!px-2 !py-0 !text-xs">គំរូ</Sticker>}
          </div>
          <h3 className="mt-2 text-xl leading-[1.55]">{story.title}</h3>
          <p className="mt-2 flex-1 line-clamp-3 leading-[1.9]">{story.paragraphs[0]}</p>
          <Link to={`/games/${story.gameId}#story`} className="btn btn-sm btn-paper mt-4 self-start" aria-label={`អានរឿង ${story.title}`}>
            <BookOpen className="h-4 w-4" aria-hidden="true" /> អានរឿងពេញ
          </Link>
        </div>
      </article>
    </Reveal>
  )
}
