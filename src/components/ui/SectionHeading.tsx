import type { ReactNode } from 'react'
import { Squiggle } from '../illustrations/Doodles'

interface Props { eyebrow?: string; title: ReactNode; text?: ReactNode; align?: 'left' | 'center'; as?: 'h1' | 'h2' }

export function SectionHeading({ eyebrow, title, text, align = 'left', as: Tag = 'h2' }: Props) {
  const center = align === 'center'
  return (
    <div className={`mb-10 max-w-3xl ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <p className="mb-2 text-sm font-bold uppercase tracking-wider text-coral-deep">{eyebrow}</p>}
      <Tag className="text-3xl leading-[1.5] sm:text-4xl">{title}</Tag>
      <Squiggle className={`mt-2 ${center ? 'mx-auto' : ''}`} width={120} />
      {text && <p className="mt-4 text-lg leading-[1.9]">{text}</p>}
    </div>
  )
}
