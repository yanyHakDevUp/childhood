import { CheckCircle2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Sunflower, Swirl } from '../components/illustrations/Doodles'
import { MemoryCard } from '../components/memories/MemoryCard'
import { MemoryForm } from '../components/memories/MemoryForm'
import { Loading } from '../components/ui/Loading'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { useAsync } from '../hooks/useAsync'
import { memoriesApi } from '../services/api'
import type { MemoryEntry } from '../types'

export default function Memories() {
  const { data, loading } = useAsync(() => memoriesApi.list(), [])
  const [added, setAdded] = useState<MemoryEntry[]>([])
  const [thanks, setThanks] = useState(false)
  const { hash } = useLocation()

  useEffect(() => {
    if (!loading && hash) document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
  }, [loading, hash])

  const entries = [...added, ...(data ?? [])]

  return (
    <div>
      <section className="relative overflow-hidden px-4 pb-6 pt-14 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <SectionHeading as="h1" eyebrow="ទំព័រអាល់ប៊ុម" title="អនុស្សាវរីយ៍ដែលមិនអាចបំភ្លេច" text="រូបថតចាស់ កំណត់ត្រាតូចៗ និងសំឡេងនៃកុមារភាព។ អនុស្សាវរីយ៍ខាងក្រោមជាឧទាហរណ៍ រង់ចាំរឿងពិតរបស់អ្នក។" />
        </div>
        <Sunflower className="absolute right-6 top-8 hidden animate-float sm:block" size={80} />
        <Swirl className="absolute right-40 top-24 hidden animate-float-slow lg:block" />
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6" aria-label="ជញ្ជាំងអនុស្សាវរីយ៍">
        {loading ? <Loading /> : (
          <ul className="gap-10 pt-4 md:columns-2 lg:columns-3">
            {entries.map((m, i) => (
              <li key={m.id} className="mb-10 break-inside-avoid">
                <Reveal delay={(i % 3) * 0.06}><MemoryCard m={m} /></Reveal>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section id="share" className="scroll-mt-24 border-t-[2.5px] border-brown bg-sky/20 px-4 py-16 sm:px-6" aria-label="ផ្ញើអនុស្សាវរីយ៍">
        <div className="mx-auto max-w-3xl">
          {thanks && (
            <div role="status" className="paper mb-8 flex gap-4 bg-leaf/40 p-6">
              <CheckCircle2 className="mt-1 h-7 w-7 shrink-0 text-leaf-deep" aria-hidden="true" />
              <div>
                <p className="text-xl font-bold text-ink">អរគុណដែលបានចែករំលែក!</p>
                <p className="leading-[1.9]">អនុស្សាវរីយ៍របស់អ្នកត្រូវបានរក្សាទុកលើឧបករណ៍នេះ ហើយមានស្លាក «កំពុងរង់ចាំត្រួតពិនិត្យ» នៅលើជញ្ជាំងខាងលើ។ នៅពេលមានម៉ាស៊ីនមេ អនុស្សាវរីយ៍នឹងត្រូវពិនិត្យមុនបង្ហាញជាសាធារណៈ។</p>
              </div>
            </div>
          )}
          <MemoryForm onSubmitted={(m) => { setAdded((a) => [m, ...a]); setThanks(true); window.scrollTo({ top: document.getElementById('share')!.offsetTop - 80, behavior: 'smooth' }) }} />
        </div>
      </section>
    </div>
  )
}
