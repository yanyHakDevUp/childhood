import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Discovery } from '../components/home/Discovery'
import { StoryCard } from '../components/home/FeaturedStories'
import { Hero } from '../components/home/Hero'
import { MemoryCheck } from '../components/home/MemoryCheck'
import { Timeline } from '../components/home/Timeline'
import { WelcomeAudio } from '../components/home/WelcomeAudio'
import { GameCard } from '../components/games/GameCard'
import { MemoryCard } from '../components/memories/MemoryCard'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Loading } from '../components/ui/Loading'
import { useAsync } from '../hooks/useAsync'
import { gamesApi, memoriesApi, storiesApi, timelineApi } from '../services/api'
import { Spark } from '../components/illustrations/Doodles'

export default function Home() {
  const g = useAsync(() => gamesApi.list(), [])
  const s = useAsync(() => storiesApi.list(), [])
  const t = useAsync(() => timelineApi.list(), [])
  const m = useAsync(() => memoriesApi.list(), [])
  const games = g.data ?? []
  const popular = [...games].sort((a, b) => b.popularity - a.popularity).slice(0, 4)

  return (
    <>
      <Hero />
      <WelcomeAudio />
      {!g.data ? <Loading /> : <Discovery games={games} />}

      <section className="bg-paper/70 py-20" aria-labelledby="pop-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading eyebrow="ពេញនិយម" title={<span id="pop-title">ហ្គេមដែលគេចងចាំច្រើនជាងគេ</span>} text="ហ្គេមទាំងនេះបានបង្កើតសំណើច និងអនុស្សាវរីយ៍ឱ្យក្មេងៗរាប់មិនអស់។" />
          <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {popular.map((game, i) => <li key={game.id}><Reveal delay={i * 0.07} className="h-full"><GameCard game={game} index={i} rank={i + 1} /></Reveal></li>)}
          </ul>
          <div className="mt-10 text-center"><Link to="/games" className="btn btn-sun">មើលហ្គេមទាំងអស់ <ArrowRight className="h-5 w-5" aria-hidden="true" /></Link></div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6" aria-labelledby="stories-title">
        <SectionHeading eyebrow="រឿងរ៉ាវអតីតកាល" title={<span id="stories-title">រឿងកុមារភាពដែលចង់ឱ្យអ្នកស្តាប់</span>} text="រឿងសរសេរជាសំឡេងរបស់អ្នកដែលកំពុងនឹកដល់មិត្តភក្តិ។ ពេលនេះជារឿងគំរូ រង់ចាំរឿងពិតពីអ្នកចូលរួម។" />
        <ul className="grid gap-8 md:grid-cols-3">
          {(s.data ?? []).slice(0, 3).map((st, i) => <li key={st.id}><StoryCard story={st} delay={i * 0.08} /></li>)}
        </ul>
        <div className="mt-8"><Link to="/stories" className="inline-flex min-h-11 items-center font-bold text-coral-deep underline underline-offset-4 hover:text-ink">អានរឿងទាំងអស់ →</Link></div>
      </section>

      <section className="relative overflow-hidden border-y-[2.5px] border-brown bg-leaf/35 py-20" aria-labelledby="tl-title">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHeading align="center" eyebrow="ពេលវេលា" title={<span id="tl-title">មួយថ្ងៃនៃកុមារភាព</span>} text="ចុចលើពេលវេលានីមួយៗ ដើម្បីនឹកឃើញថ្ងៃមួយក្នុងភូមិ។" />
          {t.data ? <Timeline stops={t.data} /> : <Loading />}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-20 sm:px-6" aria-labelledby="check-title">
        <SectionHeading align="center" eyebrow="សាកល្បងខ្លួនឯង" title={<span id="check-title">តើអ្នកចាំបានប៉ុន្មាន?</span>} />
        <Reveal><div className="paper relative p-6 sm:p-10">
          <Spark className="absolute -right-3 -top-3 animate-float" />
          {g.data && <MemoryCheck games={games} />}
        </div></Reveal>
      </section>

      <section className="bg-sun/30 py-20" aria-labelledby="community-title">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading eyebrow="សហគមន៍" title={<span id="community-title">អនុស្សាវរីយ៍ពីអ្នកដទៃ</span>} text="ទំព័រនីមួយៗដូចទំព័រអាល់ប៊ុមចាស់ មានរូបភាព និងសំណេរដៃតូចៗ។" />
          <ul className="grid gap-10 pt-4 sm:grid-cols-2 lg:grid-cols-3">
            {(m.data ?? []).filter((x) => x.status === 'published').slice(0, 3).map((x, i) => <li key={x.id}><Reveal delay={i * 0.08} className="h-full"><MemoryCard m={x} /></Reveal></li>)}
          </ul>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <Link to="/memories" className="btn btn-coral">ចែករំលែកអនុស្សាវរីយ៍របស់អ្នក</Link>
            <Link to="/quiz" className="btn btn-paper">លេងតេស្តអនុស្សាវរីយ៍</Link>
          </div>
        </div>
      </section>
    </>
  )
}
