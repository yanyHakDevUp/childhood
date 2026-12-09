import type { ReactNode } from 'react'
import type { IllustrationKey } from '../../types'
import { Banana, Bird, Bush, C, Cloud, Flower, Grass, Ground, Hills, Jar, Kid, Palm, StiltHouse, Sun, Svg, Tree } from './parts'

const Sky = ({ fill }: { fill: string }) => <rect width={800} height={500} fill={fill} />
const bandColors = [C.coral, C.sun, C.sky, C.leaf]

const scenes: Record<IllustrationKey, () => ReactNode> = {
  'rubber-jump': () => (
    <>
      <Sky fill="#FBE3A8" /><Sun cx={640} cy={96} r={34} />
      <Cloud x={90} y={60} s={1.1} /><Cloud x={420} y={110} s={0.7} />
      <Hills y={300} /><Palm x={730} y={330} s={0.7} /><StiltHouse x={560} y={330} s={0.8} />
      <Ground y={330} /><Tree x={130} y={380} s={1.15} fruit />
      <Bush x={720} y={400} s={0.8} />
      {/* band chain */}
      {[...Array(17)].map((_, i) => (
        <ellipse key={i} cx={262 + i * 17} cy={418 - Math.sin((i / 16) * Math.PI) * -4} rx={11} ry={4.5} fill="none" stroke={bandColors[i % 4]} strokeWidth={3.2} />
      ))}
      <Kid x={250} y={440} s={1.35} pose="hold" shirt={C.sky} pants={C.coral} girl />
      <Kid x={566} y={440} s={1.35} pose="hold" flip shirt={C.sun} pants={C.leaf} girl skin="#B67B4D" />
      <g className="animate-float" style={{ ['--r' as string]: '0deg' }}><Kid x={410} y={372} s={1.45} pose="jump" shirt={C.coral} pants={C.sky} skin="#C98E5E" girl /></g>
      <Kid x={690} y={455} s={1.1} pose="cheer" shirt={C.leaf} pants={C.sun} />
      <Kid x={80} y={470} s={1.0} pose="cheer" shirt={C.sun} pants={C.sky} />
      <Grass x={330} y={470} /><Grass x={500} y={480} />
    </>
  ),
  'hide-seek': () => (
    <>
      <Sky fill="#F7D9A6" /><Sun cx={150} cy={110} r={34} />
      <Cloud x={500} y={70} /><Hills y={310} fill="#B7D3BC" /><Palm x={720} y={340} s={0.8} />
      <Ground y={340} fill="#9FBF8E" />
      <Bush x={640} y={440} s={1.2} />
      {/* counting kid */}
      <Kid x={252} y={470} s={1.35} pose="count" back shirt={C.coral} pants={C.sky} />
      <Kid x={370} y={455} s={1.35} pose="stand" shirt={C.leaf} pants={C.sun} />
      <Tree x={330} y={455} s={1.8} />
      {/* peeking head behind the jar */}
      <circle cx={566} cy={372} r={15} fill="#B67B4D" stroke={C.brown} strokeWidth={2} />
      <path d="M551 372 A15 15 0 0 1 581 372 Q573 364 566 366 Q559 364 551 372Z" fill={C.ink} />
      <circle cx={561} cy={374} r={2} fill={C.ink} /><circle cx={572} cy={374} r={2} fill={C.ink} />
      <Jar x={566} y={470} s={1} />
      <Kid x={700} y={470} s={1.1} pose="run" shirt={C.sun} pants={C.coral} girl />
      {['១', '២', '៣'].map((t, i) => (
        <text key={t} x={150 + i * 34} y={190 - i * 20} fontSize={32} fontWeight={700} fill={C.coral} stroke={C.brown} strokeWidth={1} fontFamily="Kantumruy Pro, sans-serif">{t}</text>
      ))}
      <Grass x={90} y={480} /><Grass x={460} y={485} />
    </>
  ),
  marbles: () => (
    <>
      <Sky fill="#CFE0EE" /><Cloud x={110} y={50} /><Cloud x={560} y={80} s={0.8} />
      <Hills y={190} fill="#BCD8C0" />
      <Ground y={235} fill={C.soil} />
      <ellipse cx={400} cy={375} rx={250} ry={92} fill="#E5B97F" stroke="#8A6A3F" strokeWidth={4} strokeDasharray="14 10" />
      {[[330, 360, C.sky], [380, 392, C.coral], [430, 355, C.sun], [470, 385, C.leaf], [400, 350, '#fff'], [350, 405, C.sun], [445, 405, C.sky]].map(([x, y, f], i) => (
        <g key={i}><circle cx={x as number} cy={y as number} r={14} fill={f as string} stroke={C.brown} strokeWidth={2.5} /><circle cx={(x as number) - 4} cy={(y as number) - 4} r={4} fill="#fff" opacity={0.8} /></g>
      ))}
      {/* shooter marble & motion */}
      <circle cx={170} cy={410} r={14} fill={C.sky} stroke={C.brown} strokeWidth={2.5} /><circle cx={166} cy={406} r={4} fill="#fff" opacity={0.8} />
      <path d="M190 408 q50 -12 100 -8" stroke={C.brown} strokeWidth={3} strokeDasharray="4 10" fill="none" strokeLinecap="round" />
      <Kid x={110} y={430} s={1.5} pose="crouch" shirt={C.coral} pants={C.leaf} />
      <Kid x={690} y={440} s={1.5} pose="crouch" flip shirt={C.sun} pants={C.sky} girl skin="#B67B4D" />
      <path d="M215 410 l24 -14 M226 424 l30 -4" stroke={C.coral} strokeWidth={4} strokeLinecap="round" />
      <Flower x={40} y={300} s={0.7} /><Grass x={740} y={300} />
    </>
  ),
  'trap-hop': () => (
    <>
      <Sky fill="#FBE9B0" /><Sun cx={680} cy={90} r={30} /><Cloud x={100} y={80} />
      <Hills y={250} /><StiltHouse x={140} y={280} s={0.75} /><Palm x={690} y={290} s={0.7} />
      <Ground y={285} fill="#C9C98D" />
      {/* chalk boxes */}
      {[[300, 322, 200, 52], [280, 376, 240, 56], [260, 436, 135, 60], [405, 436, 135, 60]].map(([x, y, w, h], i) => (
        <rect key={i} x={x} y={y} width={w} height={h} fill="#E0DDAE" stroke="#fff" strokeWidth={4} rx={4} />
      ))}
      {[[350, 345], [372, 352], [394, 344]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} fill="#8A7B6B" stroke={C.brown} strokeWidth={2} />)}
      <g className="animate-float"><Kid x={335} y={470} s={1.5} pose="hop" shirt={C.coral} pants={C.sky} girl /></g>
      <Kid x={600} y={330} s={1.0} pose="reach" flip shirt={C.leaf} pants={C.sun} />
      <Kid x={120} y={470} s={1.1} pose="cheer" shirt={C.sun} pants={C.coral} />
      <Kid x={690} y={470} s={1.1} pose="cheer" shirt={C.sky} pants={C.leaf} girl />
      <Grass x={40} y={430} /><Grass x={760} y={400} />
    </>
  ),
  'play-cook': () => (
    <>
      <Sky fill="#F9E2AA" /><Sun cx={650} cy={90} r={30} /><Cloud x={80} y={70} s={0.9} />
      <Hills y={260} fill="#B4D2B9" /><StiltHouse x={560} y={300} s={0.9} />
      <Ground y={300} fill="#9FC091" />
      <Banana x={90} y={360} s={1.4} className="animate-sway" /><Banana x={730} y={370} s={1.1} className="animate-sway" />
      <ellipse cx={400} cy={430} rx={290} ry={62} fill={C.leaf} stroke={C.brown} strokeWidth={3} />
      <path d="M140 430 H660 M200 410 H600 M200 452 H600" stroke={C.leafDark} strokeWidth={2} opacity={0.45} />
      {/* coconut-shell bowls */}
      {[[300, 440], [400, 450], [500, 440]].map(([x, y], i) => (
        <g key={i}><path d={`M${x - 30} ${y - 10} A30 28 0 0 0 ${x + 30} ${y - 10}Z`} fill="#7A5230" stroke={C.brown} strokeWidth={2.5} />
          <ellipse cx={x} cy={y - 10} rx={30} ry={8} fill={['#E8C97F', '#D96B4C', '#8FC27E'][i]} stroke={C.brown} strokeWidth={2.5} /></g>
      ))}
      {/* clay pot with steam */}
      <path d="M580 420 Q570 380 596 372 H630 Q656 380 646 420Z" fill="#B8643A" stroke={C.brown} strokeWidth={3} />
      <path className="animate-float" d="M600 360 q-10 -16 0 -30 M622 360 q-10 -16 0 -30" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.9} />
      {[[250, 462, C.coral], [330, 470, C.sun], [470, 470, C.sky], [540, 462, C.coral]].map(([x, y, f], i) => <circle key={i} cx={x as number} cy={y as number} r={6} fill={f as string} stroke={C.brown} strokeWidth={1.8} />)}
      <Kid x={200} y={480} s={1.5} pose="sit" shirt={C.coral} pants={C.sun} girl />
      <Kid x={640} y={486} s={1.5} pose="sit" flip shirt={C.sky} pants={C.leaf} />
      <Kid x={405} y={410} s={1.1} pose="reach" shirt={C.sun} pants={C.coral} girl skin="#B67B4D" />
    </>
  ),
  'street-ball': () => (
    <>
      <Sky fill="#FADCA9" /><Sun cx={400} cy={150} r={44} /><Cloud x={80} y={50} /><Cloud x={600} y={80} s={0.8} />
      <Palm x={90} y={300} s={0.8} /><Palm x={715} y={300} s={0.8} />
      <rect y={300} width={800} height={200} fill="#B5CC9B" />
      <path d="M270 300 L-20 500 H820 L530 300Z" fill="#E3B075" stroke={C.brown} strokeWidth={3} />
      <path d="M400 300 L400 500" stroke="#C48E57" strokeWidth={5} strokeDasharray="18 22" />
      <StiltHouse x={140} y={380} s={1.1} roof={C.coral} /><StiltHouse x={660} y={380} s={1.1} roof="#8A6EA0" wall="#D9AE6F" />
      {/* sandal goals */}
      {[[300, 345], [345, 345], [460, 455], [525, 455]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${i % 2 ? 12 : -10})`}>
          <path d="M-14 0 Q-16 -16 -4 -22 Q10 -22 14 -8 Q16 4 0 6Z" fill={i < 2 ? C.sky : C.coral} stroke={C.brown} strokeWidth={2.2} />
        </g>
      ))}
      <path d="M200 330 Q330 150 460 300" fill="none" stroke={C.brown} strokeWidth={3} strokeDasharray="3 12" strokeLinecap="round" />
      <g className="animate-float"><circle cx={466} cy={290} r={20} fill="#fff" stroke={C.brown} strokeWidth={3} /><path d="M466 276 l10 8 -4 12 h-12 l-4 -12z" fill={C.brown} /></g>
      <Kid x={230} y={440} s={1.4} pose="run" shirt={C.sun} pants={C.coral} />
      <Kid x={520} y={420} s={1.2} pose="run" flip shirt={C.leaf} pants={C.sky} girl />
      <Kid x={380} y={480} s={1.5} pose="run" shirt={C.coral} pants={C.leaf} skin="#B67B4D" />
      {[[170, 470], [190, 486], [330, 495]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7 + i * 2} fill="#E8CFA0" opacity={0.65} />)}
    </>
  ),
  'slide-sandal': () => (
    <>
      <Sky fill="#F6D9A0" /><Sun cx={140} cy={95} r={32} /><Cloud x={480} y={60} /><Hills y={250} fill="#B8D2B8" />
      <Palm x={720} y={290} s={0.7} /><Ground y={280} fill={C.soil} />
      <path d="M60 360 H740" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.85} />
      <path d="M60 455 H740" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.85} />
      <text x={64} y={346} fontSize={20} fill={C.brown} fontWeight={700} fontFamily="Kantumruy Pro, sans-serif">ជួរចាប់ផ្តើម</text>
      <text x={64} y={488} fontSize={20} fill={C.brown} fontWeight={700} fontFamily="Kantumruy Pro, sans-serif">ជួរគោលដៅ</text>
      <circle cx={410} cy={365} r={34} fill="none" stroke={C.coral} strokeWidth={4} strokeDasharray="6 8" />
      {[[210, C.coral, 420], [330, C.sun, 400], [410, C.sky, 388], [520, C.leaf, 410]].map(([x, f, y], i) => (
        <g key={i}>
          <rect x={(x as number) - 26} y={(y as number) - 12} width={52} height={24} rx={4} fill={f as string} stroke={C.brown} strokeWidth={2.8} transform={`rotate(${i * 5 - 6} ${x} ${y})`} />
          <path d={`M${(x as number) - 90} ${(y as number)} h50`} stroke={C.brown} strokeWidth={2.5} strokeDasharray="4 9" strokeLinecap="round" opacity={0.5} />
        </g>
      ))}
      <Kid x={130} y={330} s={1.3} pose="crouch" shirt={C.coral} pants={C.sky} />
      <Kid x={250} y={335} s={1.3} pose="crouch" shirt={C.sun} pants={C.leaf} girl />
      <Kid x={640} y={470} s={1.4} pose="cheer" flip shirt={C.sky} pants={C.coral} girl />
      <Kid x={720} y={470} s={1.3} pose="stand" flip shirt={C.leaf} pants={C.sun} />
      <Grass x={50} y={420} /><Flower x={760} y={310} s={0.7} petal={C.coral} />
    </>
  ),
  'ice-cream': () => (
    <>
      <Sky fill="#FBD9A0" /><Sun cx={640} cy={110} r={40} /><Cloud x={120} y={60} s={1.1} /><Cloud x={420} y={100} s={0.7} />
      <Hills y={300} fill="#BBD7C0" /><Palm x={745} y={340} s={0.75} />
      <rect y={320} width={800} height={180} fill="#B5CC9B" />
      <path d="M0 400 H800 V500 H0Z" fill="#E3B075" /><path d="M0 400 H800" stroke={C.brown} strokeWidth={3} />
      <StiltHouse x={120} y={400} s={1.25} roof={C.coral} />
      {/* mom at the doorway */}
      <Kid x={218} y={412} s={1.55} pose="reach" shirt={C.leaf} pants="#8A6EA0" girl skin="#B67B4D" />
      <rect x={240} y={362} width={14} height={8} rx={1.5} fill="#A5CBAE" stroke={C.brown} strokeWidth={1.5} />
      {/* ice-cream cart */}
      <g transform="translate(590 450)" stroke={C.brown} strokeWidth={3} strokeLinejoin="round">
        <path d="M-70 -150 H70 Q74 -120 70 -118 H-70 Q-74 -120 -70 -150Z" fill="none" />
        <path d="M-84 -170 Q0 -240 84 -170Z" fill={C.coral} />
        {[-56, -28, 0, 28, 56].map((x, i) => <path key={i} d={`M${x} -178 L${x} -170`} />)}
        {[-60, -20, 20, 60].map((x, i) => <path key={i} d={`M${x - 20} -170 Q${x} -150 ${x + 20} -170`} fill={i % 2 ? '#FDF3D6' : C.sun} />)}
        <path d="M-60 -118 V-92 M60 -118 V-92" />
        <rect x={-78} y={-96} width={156} height={74} rx={8} fill={C.sky} />
        {[-60, -30, 0, 30, 60].map((x, i) => <rect key={i} x={x - 12} y={-96} width={24} height={74} fill={i % 2 ? '#FDF3D6' : C.sun} stroke="none" />)}
        <rect x={-78} y={-96} width={156} height={74} rx={8} fill="none" />
        <circle cx={-48} cy={-6} r={22} fill="#7A5230" /><circle cx={-48} cy={-6} r={8} fill={C.sun} />
        <circle cx={48} cy={-6} r={22} fill="#7A5230" /><circle cx={48} cy={-6} r={8} fill={C.sun} />
        <path d="M-78 -64 H-104 M-104 -64 L-120 -20" fill="none" />
      </g>
      {/* cone sign */}
      <g transform="translate(560 330)" stroke={C.brown} strokeWidth={2.5} strokeLinejoin="round">
        <path d="M-9 0 L9 0 L0 26Z" fill="#E3B075" /><circle cx={0} cy={-4} r={10} fill="#F6A6B8" /><circle cx={0} cy={-15} r={8} fill="#FDF3D6" />
      </g>
      {/* seller */}
      <Kid x={680} y={450} s={1.8} pose="stand" shirt="#FDF3D6" pants={C.brown} skin="#B67B4D" />
      <path d="M648 366 Q668 346 688 366Z" fill={C.sun} stroke={C.brown} strokeWidth={2.5} />
      {/* children running with money */}
      <g className="animate-float"><Kid x={340} y={462} s={1.4} pose="run" shirt={C.sun} pants={C.sky} /></g>
      <Kid x={440} y={478} s={1.3} pose="run" shirt={C.coral} pants={C.leaf} girl />
      <Kid x={268} y={486} s={1.2} pose="run" shirt={C.sky} pants={C.coral} skin="#B67B4D" />
      {[[372, 402], [470, 418], [298, 428]].map(([x, y], i) => <rect key={i} x={x - 11} y={y - 6} width={22} height={12} rx={2} fill="#A5CBAE" stroke={C.brown} strokeWidth={2} transform={`rotate(${i * 14 - 12} ${x} ${y})`} />)}
      <path d="M170 372 q40 -40 100 -22" fill="none" stroke={C.brown} strokeWidth={2} strokeDasharray="3 8" strokeLinecap="round" />
      <text x={290} y={336} fontSize={26} fontWeight={800} fill={C.coral} stroke={C.brown} strokeWidth={1} fontFamily="Kantumruy Pro, sans-serif" className="animate-float">ម៉ែ!</text>
      <text x={470} y={236} fontSize={30} fill={C.brown} className="animate-float">♪</text><text x={500} y={210} fontSize={24} fill={C.brown} className="animate-float">♫</text>
      <Grass x={50} y={470} /><Grass x={760} y={490} /><Bird x={300} y={80} className="animate-float" />
    </>
  ),
  animals: () => (
    <>
      <Sky fill="#F8E3AC" /><Sun cx={660} cy={90} r={32} /><Cloud x={90} y={70} s={1.1} /><Cloud x={400} y={110} s={0.7} />
      <Hills y={280} fill="#B6D3BA" /><StiltHouse x={140} y={320} s={0.85} />
      <Ground y={320} fill="#A4C594" />
      {/* bamboo fence */}
      {[...Array(14)].map((_, i) => <rect key={i} x={380 + i * 28} y={330} width={14} height={60} rx={5} fill="#D9B77A" stroke={C.brown} strokeWidth={2.2} />)}
      <path d="M376 350 H780 M376 372 H780" stroke={C.brown} strokeWidth={3} />
      <Banana x={720} y={330} s={0.9} className="animate-sway" />
      {/* hen */}
      <g transform="translate(470 450)">
        <ellipse cx={0} cy={-30} rx={52} ry={38} fill="#E9A15B" stroke={C.brown} strokeWidth={3} />
        <path d="M42 -50 Q70 -80 60 -30Z" fill={C.coral} stroke={C.brown} strokeWidth={2.5} />
        <circle cx={-44} cy={-62} r={20} fill="#E9A15B" stroke={C.brown} strokeWidth={3} />
        <path d="M-60 -64 l-18 6 l18 6z" fill={C.sun} stroke={C.brown} strokeWidth={2} />
        <path d="M-52 -84 q6 -12 12 0 q6 -12 12 0" fill={C.coral} stroke={C.brown} strokeWidth={2.2} />
        <circle cx={-48} cy={-65} r={2.6} fill={C.ink} />
        <path d="M-12 -8 V4 M10 -8 V4" stroke={C.brown} strokeWidth={4} strokeLinecap="round" />
      </g>
      {[[565, 470], [598, 480], [545, 492], [620, 458]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`} className={i % 2 ? 'animate-float' : ''}>
          <circle cx={0} cy={-12} r={12} fill={C.sun} stroke={C.brown} strokeWidth={2.4} /><circle cx={-8} cy={-24} r={8} fill={C.sun} stroke={C.brown} strokeWidth={2.4} />
          <path d="M-15 -25 l-8 3 l8 3z" fill={C.coral} /><circle cx={-10} cy={-26} r={1.4} fill={C.ink} />
        </g>
      ))}
      {/* puppy */}
      <g transform="translate(250 470)">
        <ellipse cx={0} cy={-26} rx={36} ry={26} fill="#B67B4D" stroke={C.brown} strokeWidth={3} />
        <circle cx={30} cy={-50} r={20} fill="#B67B4D" stroke={C.brown} strokeWidth={3} />
        <path d="M18 -62 q-14 4 -8 24 q10 -4 12 -14z" fill="#8A5A33" stroke={C.brown} strokeWidth={2.2} />
        <circle cx={38} cy={-54} r={2.6} fill={C.ink} /><circle cx={50} cy={-44} r={4} fill={C.ink} />
        <path d="M-34 -30 q-14 -14 -6 -26" fill="none" stroke={C.brown} strokeWidth={5} strokeLinecap="round" />
      </g>
      <Kid x={380} y={490} s={1.5} pose="sit" shirt={C.sky} pants={C.coral} girl />
      <Flower x={60} y={470} s={0.8} petal={C.coral} className="animate-sway" /><Grass x={700} y={490} />
      <Bird x={500} y={60} s={1} className="animate-float" />
    </>
  ),
}

export function GameIllustration({ kind, label, className }: { kind: IllustrationKey; label?: string; className?: string }) {
  return <Svg label={label} className={className}>{scenes[kind]()}</Svg>
}
