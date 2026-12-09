import type { ReactNode } from 'react'

export const C = {
  cream: '#F8E7B5', paper: '#FDF3D6', coral: '#F28C66', sun: '#F5C84C', leaf: '#79A98A',
  sky: '#779BC6', brown: '#57452F', ink: '#3B2D1B', leafDark: '#4F8467', leafLight: '#A5CBAE',
  roof: '#B8643A', wood: '#C9955B', soil: '#D9A66B', skyLight: '#BFD4E8',
}

export type Pose = 'stand' | 'jump' | 'run' | 'cheer' | 'hold' | 'sit' | 'crouch' | 'hop' | 'count' | 'reach'

const POSES: Record<Pose, { arms: [number, number]; legs: [number, number]; squash?: number }> = {
  stand: { arms: [8, -8], legs: [3, -3] },
  jump: { arms: [155, -155], legs: [22, -22] },
  run: { arms: [70, -25], legs: [38, -28] },
  cheer: { arms: [165, -165], legs: [4, -4] },
  hold: { arms: [95, -95], legs: [4, -4] },
  sit: { arms: [30, -30], legs: [86, -86] },
  crouch: { arms: [-20, 60], legs: [30, -30], squash: 0.78 },
  hop: { arms: [100, -100], legs: [4, -70] },
  count: { arms: [168, -168], legs: [4, -4] },
  reach: { arms: [-5, -95], legs: [14, -10] },
}

interface KidProps {
  x: number; y: number; s?: number; pose?: Pose; shirt?: string; pants?: string
  skin?: string; hair?: string; girl?: boolean; flip?: boolean; back?: boolean; className?: string
}

/** A friendly, flat-colour child. Feet sit at (x, y). */
export function Kid({ x, y, s = 1, pose = 'stand', shirt = C.coral, pants = C.sky, skin = '#C98E5E', hair = C.ink, girl, flip, back, className }: KidProps) {
  const p = POSES[pose]
  const sq = p.squash ?? 1
  const limb = (px: number, py: number, len: number, a: number, w: number, col: string) => (
    <line x1={px} y1={py} x2={px} y2={py + len} stroke={col} strokeWidth={w} strokeLinecap="round" transform={`rotate(${a} ${px} ${py})`} />
  )
  return (
    <g className={className} transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s * sq})`}>
      {limb(-4, -17, 17, p.legs[0], 5.5, skin)}
      {limb(4, -17, 17, p.legs[1], 5.5, skin)}
      {limb(-8, -37, 15, p.arms[0], 4.8, skin)}
      {limb(8, -37, 15, p.arms[1], 4.8, skin)}
      <rect x={-9} y={-26} width={18} height={11} rx={4} fill={pants} stroke={C.brown} strokeWidth={1.3} />
      <rect x={-9} y={-42} width={18} height={19} rx={7} fill={shirt} stroke={C.brown} strokeWidth={1.3} />
      <circle cx={0} cy={-52} r={10.5} fill={skin} stroke={C.brown} strokeWidth={1.3} />
      {girl && (<><circle cx={-11} cy={-55} r={4.5} fill={hair} /><circle cx={11} cy={-55} r={4.5} fill={hair} /></>)}
      {back
        ? <circle cx={0} cy={-52} r={10.5} fill={hair} />
        : (<>
            <path d="M-10.8,-52 A10.8,10.8 0 0 1 10.8,-52 Q5,-58 0,-56.5 Q-5,-58 -10.8,-52Z" fill={hair} />
            <circle cx={-3.6} cy={-51} r={1.2} fill={C.ink} /><circle cx={3.6} cy={-51} r={1.2} fill={C.ink} />
            <path d="M-3,-47 Q0,-44 3,-47" fill="none" stroke={C.ink} strokeWidth={1.1} strokeLinecap="round" />
          </>)}
    </g>
  )
}

export const Sun = ({ cx, cy, r = 40 }: { cx: number; cy: number; r?: number }) => (
  <g>
    <circle cx={cx} cy={cy} r={r * 1.8} fill={C.sun} opacity={0.18} />
    <circle cx={cx} cy={cy} r={r * 1.35} fill={C.sun} opacity={0.3} />
    <circle cx={cx} cy={cy} r={r} fill={C.sun} stroke={C.brown} strokeWidth={2.5} />
  </g>
)

export const Cloud = ({ x, y, s = 1, fill = '#FFF8E6' }: { x: number; y: number; s?: number; fill?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={fill} stroke={C.brown} strokeWidth={2} strokeLinejoin="round">
    <path d="M0 30 Q-4 12 16 12 Q22 -6 44 4 Q62 -8 76 10 Q98 8 96 30 Z" />
  </g>
)

export const Hills = ({ y, fill = C.leafLight, fill2 = C.leaf }: { y: number; fill?: string; fill2?: string }) => (
  <g>
    <path d={`M0 ${y} Q120 ${y - 70} 260 ${y - 20} T520 ${y - 30} T800 ${y - 50} L800 ${y + 80} L0 ${y + 80}Z`} fill={fill} stroke={C.brown} strokeWidth={2} />
    <path d={`M0 ${y + 30} Q160 ${y - 20} 340 ${y + 15} T800 ${y + 5} L800 ${y + 90} L0 ${y + 90}Z`} fill={fill2} stroke={C.brown} strokeWidth={2} />
  </g>
)

export const Ground = ({ y, fill = '#A9C79A', h = 500 }: { y: number; fill?: string; h?: number }) => (
  <g>
    <rect x={-10} y={y} width={820} height={h - y + 10} fill={fill} />
    <path d={`M-10 ${y} H810`} stroke={C.brown} strokeWidth={2.5} />
    {[...Array(14)].map((_, i) => (
      <path key={i} d={`M${30 + i * 58} ${y + 28 + (i % 4) * 22} q6 -10 12 0 m4 0 q6 -12 12 0`} stroke={C.brown} strokeWidth={1.6} fill="none" strokeLinecap="round" opacity={0.35} />
    ))}
  </g>
)

export const Tree = ({ x, y, s = 1, fruit }: { x: number; y: number; s?: number; fruit?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-16 0 Q-10 -70 -22 -140 L22 -140 Q10 -70 18 0Z" fill="#9A6B3E" stroke={C.brown} strokeWidth={3} strokeLinejoin="round" />
    <path d="M-4 -20 q4 -30 -2 -60 M8 -10 q6 -26 0 -50" stroke={C.brown} strokeWidth={2} fill="none" opacity={0.5} />
    {[[-70, -170, 62], [60, -178, 66], [0, -230, 78], [-30, -170, 56], [32, -160, 50]].map(([cx, cy, r], i) => (
      <circle key={i} cx={cx} cy={cy} r={r} fill={i % 2 ? C.leaf : C.leafDark} stroke={C.brown} strokeWidth={3} />
    ))}
    {fruit && [[-60, -150], [40, -190], [-10, -210], [70, -150]].map(([cx, cy], i) => (
      <ellipse key={i} cx={cx} cy={cy} rx={7} ry={10} fill={C.sun} stroke={C.brown} strokeWidth={1.8} />
    ))}
  </g>
)

export const Palm = ({ x, y, s = 1, className }: { x: number; y: number; s?: number; className?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-7 0 Q-3 -90 -5 -190 L5 -190 Q4 -90 8 0Z" fill="#A87848" stroke={C.brown} strokeWidth={2.5} />
    {[...Array(7)].map((_, i) => <path key={i} d={`M-6 ${-20 - i * 25} h12`} stroke={C.brown} strokeWidth={1.5} opacity={0.5} />)}
    <g className={className} style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }}>
      {[-80, -50, -20, 10, 40, 70, 100, 130, 160, 190, 220].map((a, i) => (
        <ellipse key={i} cx={0} cy={-36} rx={5} ry={38} fill={i % 2 ? C.leaf : C.leafDark} stroke={C.brown} strokeWidth={2} transform={`translate(0 -190) rotate(${a})`} />
      ))}
      <circle cx={0} cy={-190} r={7} fill="#7A5230" stroke={C.brown} strokeWidth={2} />
    </g>
  </g>
)

export const StiltHouse = ({ x, y, s = 1, roof = C.roof, wall = C.wood }: { x: number; y: number; s?: number; roof?: string; wall?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={C.brown} strokeWidth={2.5} strokeLinejoin="round">
    {[-52, -18, 18, 52].map((px) => <rect key={px} x={px - 4} y={-56} width={8} height={56} fill="#9A6B3E" />)}
    <path d="M-62 -92 H62 V-56 H-62Z" fill={wall} />
    {[-40, -20, 0, 20, 40].map((px) => <path key={px} d={`M${px} -92 V-56`} strokeWidth={1.4} opacity={0.5} />)}
    <rect x={-44} y={-84} width={26} height={22} rx={3} fill={C.skyLight} />
    <path d="M-31 -84 V-62" strokeWidth={1.6} />
    <rect x={14} y={-86} width={26} height={30} rx={3} fill="#7A5230" />
    <path d="M-76 -92 L-46 -140 H46 L76 -92Z" fill={roof} />
    {[-30, -12, 6, 24].map((px, i) => <path key={i} d={`M${px - 10 + i * 0} -136 L${px - 22} -96`} strokeWidth={1.3} opacity={0.55} />)}
    <path d="M62 -56 L88 0 M52 -56 L78 0 M60 -40 H79 M66 -26 H78" fill="none" stroke={C.brown} strokeWidth={2.5} />
  </g>
)

export const Bush = ({ x, y, s = 1, fill = C.leaf }: { x: number; y: number; s?: number; fill?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={fill} stroke={C.brown} strokeWidth={2.5}>
    <circle cx={-26} cy={-14} r={22} /><circle cx={0} cy={-26} r={28} /><circle cx={28} cy={-14} r={22} />
    <rect x={-48} y={-4} width={96} height={8} stroke="none" />
  </g>
)

export const Jar = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={C.brown} strokeWidth={3} strokeLinejoin="round">
    <path d="M-22 -92 Q-52 -60 -34 -8 Q0 8 34 -8 Q52 -60 22 -92Z" fill="#B8643A" />
    <ellipse cx={0} cy={-94} rx={24} ry={8} fill="#8A4A28" />
    <path d="M-34 -52 Q0 -40 34 -52" fill="none" strokeWidth={2} opacity={0.6} />
  </g>
)

export const Banana = ({ x, y, s = 1, className }: { x: number; y: number; s?: number; className?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-5 0 Q0 -50 -2 -100 L5 -100 Q4 -50 8 0Z" fill="#8FB98A" stroke={C.brown} strokeWidth={2.5} />
    <g className={className} style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }}>
      {[-70, -30, 20, 65, 110].map((a, i) => (
        <path key={i} d="M0 0 Q30 -26 78 -8 Q36 4 0 0Z" fill={i % 2 ? C.leaf : C.leafDark} stroke={C.brown} strokeWidth={2} transform={`translate(1 -100) rotate(${a - 40})`} />
      ))}
    </g>
  </g>
)

export const Grass = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={C.leafDark} strokeWidth={3} strokeLinecap="round" fill="none">
    <path d="M0 0 q-4 -16 -10 -22 M0 0 q1 -20 0 -28 M0 0 q6 -14 12 -20" />
  </g>
)

export const Flower = ({ x, y, s = 1, petal = C.sun, className }: { x: number; y: number; s?: number; petal?: string; className?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0 V-46" stroke={C.leafDark} strokeWidth={3.5} strokeLinecap="round" />
    <path d="M0 -20 q14 -6 20 -16 q-14 -2 -20 16Z" fill={C.leaf} stroke={C.brown} strokeWidth={1.5} />
    <g className={className} style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }}>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <ellipse key={a} cx={0} cy={-62} rx={5.5} ry={11} fill={petal} stroke={C.brown} strokeWidth={1.4} transform={`rotate(${a} 0 -48)`} />
      ))}
      <circle cx={0} cy={-48} r={8} fill="#7A5230" stroke={C.brown} strokeWidth={1.6} />
    </g>
  </g>
)

export const Bird = ({ x, y, s = 1, className }: { x: number; y: number; s?: number; className?: string }) => (
  <path className={className} d="M0 0 q8 -10 16 0 q8 -10 16 0" transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={C.brown} strokeWidth={2.5} strokeLinecap="round" />
)

export const Kite = ({ x, y, s = 1, color = C.coral, className }: { x: number; y: number; s?: number; color?: string; className?: string }) => (
  <g className={className} transform={`translate(${x} ${y}) scale(${s})`} style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }}>
    <path d="M0 -34 L22 0 L0 46 L-22 0Z" fill={color} stroke={C.brown} strokeWidth={2.5} strokeLinejoin="round" />
    <path d="M0 -34 V46 M-22 0 H22" stroke={C.brown} strokeWidth={1.6} />
    <path d="M0 46 q-10 18 2 30 q12 14 0 30 q-10 14 0 28" fill="none" stroke={C.brown} strokeWidth={2} strokeLinecap="round" />
    {[[-2, 68], [2, 98], [-2, 124]].map(([cx, cy], i) => <path key={i} d={`M${cx - 7} ${cy} l7 -5 l7 5 l-7 5z`} fill={i % 2 ? C.sun : C.sky} stroke={C.brown} strokeWidth={1.3} />)}
  </g>
)

export const Svg = ({ children, label, className, viewBox = '0 0 800 500' }: { children: ReactNode; label?: string; className?: string; viewBox?: string }) => (
  <svg viewBox={viewBox} className={className} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true} preserveAspectRatio="xMidYMid slice">
    {children}
  </svg>
)
