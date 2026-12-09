import type { CSSProperties, ReactNode } from 'react'
import { C } from './parts'

export const Star = ({ className, color = C.sun, size = 40 }: { className?: string; color?: string; size?: number }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
    <path d="M20 3 L24.5 15 L37 15.5 L27 23.5 L30.5 36 L20 28.5 L9.5 36 L13 23.5 L3 15.5 L15.5 15Z" fill={color} stroke={C.brown} strokeWidth={2.2} strokeLinejoin="round" />
  </svg>
)

export const Sunflower = ({ className, size = 64 }: { className?: string; size?: number }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
    {[...Array(12)].map((_, i) => <ellipse key={i} cx={32} cy={13} rx={6} ry={12} fill={C.sun} stroke={C.brown} strokeWidth={1.8} transform={`rotate(${i * 30} 32 32)`} />)}
    <circle cx={32} cy={32} r={11} fill="#7A5230" stroke={C.brown} strokeWidth={2} />
    <circle cx={29} cy={29} r={2} fill="#A87848" /><circle cx={35} cy={34} r={2} fill="#A87848" /><circle cx={30} cy={36} r={1.6} fill="#A87848" />
  </svg>
)

export const Swirl = ({ className, color = C.coral }: { className?: string; color?: string }) => (
  <svg className={className} width={90} height={50} viewBox="0 0 90 50" aria-hidden="true" fill="none" stroke={color} strokeWidth={4} strokeLinecap="round">
    <path d="M4 30 Q16 4 30 28 T58 26 T86 20" />
  </svg>
)

export const Squiggle = ({ className, color = C.coral, width = 140 }: { className?: string; color?: string; width?: number }) => (
  <svg className={className} width={width} height={14} viewBox="0 0 140 14" preserveAspectRatio="none" aria-hidden="true" fill="none" stroke={color} strokeWidth={4} strokeLinecap="round">
    <path d="M3 8 Q14 0 25 8 T47 8 T69 8 T91 8 T113 8 T137 8" />
  </svg>
)

export const Spark = ({ className, color = C.coral }: { className?: string; color?: string }) => (
  <svg className={className} width={28} height={28} viewBox="0 0 28 28" aria-hidden="true">
    <path d="M14 1 Q15 13 27 14 Q15 15 14 27 Q13 15 1 14 Q13 13 14 1Z" fill={color} stroke={C.brown} strokeWidth={1.6} strokeLinejoin="round" />
  </svg>
)

/** Round vintage badge. */
export function Sticker({ children, color = C.sun, className, style, rotate = -8 }: { children: ReactNode; color?: string; className?: string; style?: CSSProperties; rotate?: number }) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full border-[2.5px] border-brown px-4 py-1 text-sm font-bold text-ink shadow-[3px_3px_0_0_var(--color-brown)] ${className ?? ''}`}
      style={{ background: color, transform: `rotate(${rotate}deg)`, ...style }}
    >
      {children}
    </span>
  )
}
