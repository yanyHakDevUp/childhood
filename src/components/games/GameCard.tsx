import { motion } from 'framer-motion'
import { ArrowRight, Volume2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAudio } from '../../context/AudioContext'
import { categoryLabel } from '../../data/categories'
import type { Game } from '../../types'
import { GameIllustration } from '../illustrations/GameIllustration'

export function GameCard({ game, index = 0, rank }: { game: Game; index?: number; rank?: number }) {
  const { canNarrate } = useAudio()
  const tilt = ((index % 3) - 1) * 0.9
  return (
    <motion.article
      className="paper group relative flex h-full flex-col overflow-hidden"
      style={{ rotate: tilt }}
      whileHover={{ y: -8, rotate: 0 }}
      whileFocus={{ y: -8, rotate: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 18 }}
    >
      <Link to={`/games/${game.id}`} className="relative block overflow-hidden border-b-[2.5px] border-brown" tabIndex={-1} aria-hidden="true">
        <div className="aspect-[16/10] w-full overflow-hidden transition-transform duration-500 group-hover:scale-105">
          <GameIllustration kind={game.illustration} className="h-full w-full" />
        </div>
        {rank && (
          <span className="absolute left-3 top-3 flex h-11 w-11 items-center justify-center rounded-full border-[2.5px] border-brown bg-sun text-lg font-extrabold text-ink shadow-[3px_3px_0_0_var(--color-brown)]">
            {rank}
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full border-2 border-brown px-3 py-0.5 text-sm font-semibold text-ink" style={{ background: game.accent }}>
            {categoryLabel(game.category)}
          </span>
          {canNarrate(game.id) && (
            <span className="flex items-center gap-1 text-sm font-semibold text-leaf-deep" title="មានសំឡេងអានរឿង">
              <Volume2 className="h-4 w-4" aria-hidden="true" /><span className="sr-only">មានសំឡេងអានរឿង</span>
            </span>
          )}
        </div>
        <h3 className="mt-3 text-2xl leading-[1.5]">{game.name}</h3>
        <p className="mt-1 flex-1 leading-[1.85]">{game.description}</p>
        <Link to={`/games/${game.id}`} className="btn btn-sm btn-paper mt-4 self-start group-hover:bg-sun" aria-label={`អានរឿង ${game.name}`}>
          អានរឿង <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </div>
    </motion.article>
  )
}
