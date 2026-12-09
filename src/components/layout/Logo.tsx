import { C, Kid } from '../illustrations/parts'

/** Brand mark: a whole childhood afternoon in one badge — sun, kite, rubber-band jump, marbles and ice cream. */
export function LogoMark({ size = 56, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" className={className} aria-hidden="true">
      <defs><clipPath id="logo-clip"><circle cx={40} cy={42} r={34} /></clipPath></defs>
      <g clipPath="url(#logo-clip)">
        <rect width={80} height={80} fill="#FBE0A6" />
        <circle cx={22} cy={26} r={9} fill={C.sun} /><circle cx={22} cy={26} r={13} fill={C.sun} opacity={0.3} />
        <path d="M0 58 Q20 44 40 54 T80 50 V80 H0Z" fill={C.leaf} />
        <path d="M0 64 H80 V80 H0Z" fill="#E3B075" />
        {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={26 + i * 7} cy={63} rx={4.5} ry={2} fill="none" stroke={[C.coral, C.sun, C.sky, C.leaf, C.coral][i]} strokeWidth={1.6} />)}
        <g className="animate-float"><Kid x={44} y={58} s={0.62} pose="jump" shirt={C.coral} pants={C.sky} girl /></g>
        <circle cx={14} cy={70} r={3} fill={C.sky} stroke={C.brown} strokeWidth={1} /><circle cx={21} cy={72} r={3} fill={C.coral} stroke={C.brown} strokeWidth={1} /><circle cx={60} cy={72} r={3} fill={C.sun} stroke={C.brown} strokeWidth={1} />
        <g stroke={C.brown} strokeWidth={1.3} strokeLinejoin="round" transform="translate(63 46)">
          <path d="M-5 0 L5 0 L0 14Z" fill="#E3B075" /><circle cx={0} cy={-1} r={5.5} fill="#F6A6B8" /><circle cx={0} cy={-7} r={4.5} fill="#FDF3D6" />
        </g>
      </g>
      <circle cx={40} cy={42} r={34} fill="none" stroke={C.brown} strokeWidth={3} />
      <g className="animate-wiggle" style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }}>
        <path d="M62 2 L70 12 L62 24 L54 12Z" fill={C.sky} stroke={C.brown} strokeWidth={2} strokeLinejoin="round" />
        <path d="M62 2 V24 M54 12 H70" stroke={C.brown} strokeWidth={1.1} />
        <path d="M62 24 q-5 5 0 9 q5 4 0 8" fill="none" stroke={C.brown} strokeWidth={1.6} strokeLinecap="round" />
      </g>
    </svg>
  )
}
export function Logo({ light }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2 sm:gap-3">
      <LogoMark className="h-11 w-11 shrink-0 sm:h-14 sm:w-14" />
      <span className="flex flex-col leading-none">
        <span className={`whitespace-nowrap text-xl font-extrabold leading-[1.5] sm:text-2xl ${light ? 'text-sun' : 'text-ink'}`}>កាលនៅក្មេង</span>
        <span className={`-mt-0.5 hidden whitespace-nowrap text-[0.7rem] font-bold min-[420px]:block uppercase tracking-[0.18em] ${light ? 'text-paper/80' : 'text-coral-deep'}`}>Our Cambodian Childhood</span>
      </span>
    </span>
  )
}
