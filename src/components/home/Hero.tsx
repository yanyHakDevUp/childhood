import { motion } from 'framer-motion'
import { ArrowRight, Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Spark, Star, Sticker } from '../illustrations/Doodles'
import { VillageHero } from '../illustrations/VillageHero'

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#FBE0A6]" aria-labelledby="hero-title">
      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-6 pt-12 sm:px-6 sm:pt-16 lg:pt-20">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-3xl">
          <Sticker color="#79A98A" rotate={-3} className="mb-5">🌻 បណ្ណសារអនុស្សាវរីយ៍កុមារភាពខ្មែរ</Sticker>
          <h1 id="hero-title" className="text-[2rem] font-extrabold leading-[1.5] min-[400px]:text-[2.4rem] sm:text-6xl sm:leading-[1.4] lg:text-7xl">
            នឹកឃើញ<span className="squiggle">កាលនៅក្មេង</span>ទេ?
          </h1>
          <p className="mt-5 max-w-2xl text-xl leading-[1.9] sm:text-2xl">
            ថ្ងៃដែលយើងរត់លេងជាមួយមិត្តភក្តិ មិនចង់ឱ្យថ្ងៃលិចឡើយ។
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link to="/games" className="btn btn-coral w-full text-lg sm:w-auto">ត្រឡប់ទៅកុមារភាព <ArrowRight className="h-5 w-5" aria-hidden="true" /></Link>
            <Link to="/games?focus=search" className="btn btn-paper w-full text-lg sm:w-auto"><Search className="h-5 w-5" aria-hidden="true" />ស្វែងរកហ្គេមដែលធ្លាប់លេង</Link>
          </div>
        </motion.div>
        <Star className="absolute right-[8%] top-10 hidden animate-float sm:block" size={46} />
        <Spark className="absolute right-[26%] top-24 hidden animate-float-slow sm:block" />
        <Star className="absolute right-[18%] top-48 hidden animate-float-slow lg:block" color="#F28C66" size={32} />
      </div>
      <VillageHero className="relative z-0 -mt-4 h-[260px] w-full min-[400px]:h-[300px] sm:h-[clamp(380px,50vw,700px)]" />
    </section>
  )
}
