import { Info } from 'lucide-react'
import type { ReactNode } from 'react'

export function Notice({ children, tone = 'sky' }: { children: ReactNode; tone?: 'sky' | 'sun' | 'coral' }) {
  const bg = { sky: 'bg-sky/25', sun: 'bg-sun/30', coral: 'bg-coral/25' }[tone]
  return (
    <div role="note" className={`flex gap-3 rounded-2xl border-2 border-dashed border-brown/60 p-4 text-[0.97rem] leading-[1.8] ${bg}`}>
      <Info className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
      <div>{children}</div>
    </div>
  )
}
