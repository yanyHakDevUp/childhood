import { Bird, Bush, C, Cloud, Flower, Grass, Hills, Kid, Kite, Palm, StiltHouse, Sun, Tree } from './parts'

/** Hand-drawn Cambodian village playground: big tree, swing, kites, rubber-band jumpers, afternoon sun. */
export function VillageHero({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1200 640" className={className} role="img" aria-label="ទិដ្ឋភាពគំនូរភូមិខ្មែរ មានកុមារកំពុងលេងក្រោមដើមឈើធំ ពេលរសៀល" preserveAspectRatio="xMidYMax slice">
      <rect width={1200} height={640} fill="#FBE0A6" />
      <rect y={0} width={1200} height={170} fill="#FCEBC0" opacity={0.7} />
      <Sun cx={930} cy={190} r={58} />
      <g className="animate-drift" style={{ animationDuration: '90s' }}><Cloud x={40} y={60} s={1.6} /></g>
      <g className="animate-drift" style={{ animationDuration: '120s', animationDelay: '-50s' }}><Cloud x={300} y={130} s={1.1} /></g>
      <g className="animate-drift" style={{ animationDuration: '100s', animationDelay: '-20s' }}><Cloud x={700} y={50} s={1.3} /></g>
      <Kite x={250} y={150} s={1.3} color={C.coral} className="animate-wiggle" />
      <Kite x={1040} y={90} s={1} color={C.sky} className="animate-wiggle" />
      <Bird x={560} y={120} className="animate-float" /><Bird x={620} y={150} s={0.8} className="animate-float" />
      <g transform="scale(1.5 1)"><Hills y={430} fill="#BBD7C0" fill2="#98C0A3" /></g>
      {/* rice paddy */}
      <rect x={0} y={470} width={1200} height={170} fill="#B2CC8E" />
      {[...Array(9)].map((_, i) => <path key={i} d={`M0 ${480 + i * 20} H1200`} stroke="#8DB26F" strokeWidth={3} opacity={0.55} />)}
      <Palm x={90} y={470} s={1.3} className="animate-sway" /><Palm x={170} y={480} s={0.95} className="animate-sway" />
      <Palm x={1120} y={470} s={1.2} className="animate-sway" />
      <StiltHouse x={880} y={500} s={1.15} /><StiltHouse x={1030} y={490} s={0.85} roof="#9A5A8C" />
      <rect y={540} width={1200} height={100} fill="#A4C58F" /><path d="M0 540 H1200" stroke={C.brown} strokeWidth={3} />
      {/* big tree + swing */}
      <Tree x={360} y={560} s={2.1} fruit />
      <path d="M300 280 V420 M350 280 V420" stroke={C.brown} strokeWidth={3} />
      <g className="animate-sway" style={{ transformBox: 'fill-box', transformOrigin: '50% 0%' }}>
        <path d="M300 280 V440 M352 280 V440" stroke={C.brown} strokeWidth={3} />
        <rect x={292} y={436} width={68} height={10} rx={4} fill="#9A6B3E" stroke={C.brown} strokeWidth={2.5} />
        <Kid x={326} y={438} s={0.95} pose="hold" shirt={C.sun} pants={C.coral} girl />
      </g>
      {/* rubber-band game */}
      {[...Array(14)].map((_, i) => <ellipse key={i} cx={640 + i * 17} cy={575} rx={10} ry={4.5} fill="none" stroke={[C.coral, C.sun, C.sky, C.leaf][i % 4]} strokeWidth={3} />)}
      <Kid x={632} y={600} s={1.25} pose="hold" shirt={C.sky} pants={C.coral} girl />
      <Kid x={876} y={600} s={1.25} pose="hold" flip shirt={C.leaf} pants={C.sun} skin="#B67B4D" />
      <g className="animate-float"><Kid x={756} y={540} s={1.35} pose="jump" shirt={C.coral} pants={C.sky} girl /></g>
      <Kid x={520} y={610} s={1.2} pose="cheer" shirt={C.sun} pants={C.sky} />
      <Kid x={960} y={615} s={1.2} pose="run" shirt={C.coral} pants={C.leaf} />
      <Kid x={190} y={620} s={1.15} pose="run" flip shirt={C.sky} pants={C.sun} />
      <Bush x={60} y={610} s={0.9} /><Bush x={1150} y={620} s={0.8} />
      <Flower x={430} y={628} s={0.9} className="animate-sway" /><Flower x={1000} y={632} s={0.8} petal={C.coral} className="animate-sway" />
      <Grass x={280} y={630} /><Grass x={560} y={632} /><Grass x={720} y={634} />
    </svg>
  )
}
