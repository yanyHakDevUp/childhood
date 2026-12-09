import { BookHeart, HeartHandshake, Mic, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { GameIllustration } from '../components/illustrations/GameIllustration'
import { Notice } from '../components/ui/Notice'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'

const pillars = [
  { icon: BookHeart, title: 'ថែរក្សាហ្គេម', text: 'កត់ត្រារបៀបលេង ច្បាប់ និងឧបករណ៍នៃហ្គេមប្រពៃណីខ្មែរ មុនពេលវាត្រូវភ្លេចបន្តិចម្តងៗ។', color: '#F28C66' },
  { icon: Mic, title: 'ប្រវត្តិផ្ទាល់មាត់', text: 'ស្តាប់ និងថតសំឡេងរឿងរ៉ាវរបស់ជីដូនជីតា មាតាបិតា និងមនុស្សគ្រប់វ័យ ជាភាសាខ្មែរពិតប្រាកដ។', color: '#F5C84C' },
  { icon: HeartHandshake, title: 'ភ្ជាប់ជំនាន់', text: 'បើកឱកាសឱ្យចាស់ទុំ និងកូនចៅអង្គុយលេង និងនិយាយគ្នាអំពីកុមារភាពរបស់ពួកគេ។', color: '#79A98A' },
  { icon: ShieldCheck, title: 'សុវត្ថិភាព និងការគោរព', text: 'យើងមិនបង្ហាញព័ត៌មានផ្ទាល់ខ្លួនរបស់កុមារ ហើយរឿង និងរូបថតថ្មីទាំងអស់ត្រូវពិនិត្យមុនបង្ហាញជាសាធារណៈ។', color: '#779BC6' },
]

export default function About() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <SectionHeading as="h1" eyebrow="អំពីយើង" title="ហេតុអ្វីបានជាកាលនៅក្មេង?" text="ព្រោះហ្គេមតូចៗ ដូចជាលោតកៅស៊ូ គប់ឃ្លី និងបិទពួន គឺជាផ្នែកមួយនៃអនុស្សាវរីយ៍នឹងការចង់ចាំដល់ល្អដែលរស់នៅក្នុងសំណើច និងចិត្តរបស់មនុស្ស។" />
      <Reveal>
        <div className="paper mb-12 overflow-hidden">
          <div className="aspect-[21/9]"><GameIllustration kind="street-ball" label="កុមារលេងបាល់តាមផ្លូវក្នុងភូមិ" className="h-full w-full" /></div>
          <div className="space-y-4 p-6 text-lg leading-[2.1] sm:p-10">
            <p>នៅពេលសង្គមផ្លាស់ប្តូរ ហ្គេមកុមារភាពជាច្រើនអាចត្រូវបានលែងលេងបន្តិចម្តងៗ ហើយរឿងរ៉ាវដែលមនុស្សចាស់ចងចាំ ក៏អាចបាត់បង់ទៅជាមួយពេលវេលា។</p>
            <p>គម្រោងនេះចង់បង្កើតទីលានឌីជីថលដ៏កក់ក្តៅមួយ ដែលជាកន្លែងសម្រាប់នឹកឃើញ ស្តាប់ លេង និងចែករំលែក។ យើងចង់ឱ្យកុមារបានស្គាល់ហ្គេមរបស់ជីដូនជីតា ហើយមនុស្សធំបានត្រឡប់ទៅរកអារម្មណ៍កាលនៅក្មេងម្តងទៀត។</p>
          </div>
        </div>
      </Reveal>

      <ul className="grid gap-6 sm:grid-cols-2">
        {pillars.map((p, i) => (
          <li key={p.title}>
            <Reveal delay={i * 0.06} className="h-full">
              <div className="paper flex h-full gap-4 p-6">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-[2.5px] border-brown" style={{ background: p.color }} aria-hidden="true"><p.icon className="h-7 w-7 text-ink" /></span>
                <div><h2 className="text-xl">{p.title}</h2><p className="mt-1 leading-[1.95]">{p.text}</p></div>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>

      <section className="mt-14 space-y-6" aria-labelledby="honest-title">
        <h2 id="honest-title" className="text-3xl">ភាពស្មោះត្រង់អំពីខ្លឹមសារ</h2>
        <Notice tone="sun">
          រឿង ច្បាប់ហ្គេម និងអនុស្សាវរីយ៍នៅលើគេហទំព័រពេលនេះ ជាខ្លឹមសារគំរូ (illustrative) សរសេរឡើងដើម្បីបង្ហាញទម្រង់ប៉ុណ្ណោះ។ វាមិនមែនជាប្រវត្តិសាស្ត្រដែលបានផ្ទៀងផ្ទាត់ទេ ហើយរបៀបលេងពិតអាចខុសគ្នាតាមភូមិ និងតាមគ្រួសារ។ យើងកំពុងស្វែងរកអ្នកចូលរួមពិតប្រាកដ ដើម្បីបំពេញ និងកែតម្រូវ។
        </Notice>
        <Notice tone="sky">
          សំឡេងអានរឿងទាំងអស់ត្រូវបានបង្កើតដោយ AI (សំឡេងខ្មែរ Microsoft Neural) ពីអត្ថបទរឿងគំរូ មិនមែនជាការថតដោយមនុស្សពិតប្រាកដទេ។ យើងនឹងជំនួសដោយសំឡេងអ្នកចូលរួមពិតនៅពេលមាន។ តន្ត្រី និងបរិយាកាសជាសំឡេងដែលបង្កើតដោយកម្មវិធី។</Notice>
      </section>

      <div className="mt-12 text-center">
        <p className="text-xl">មានរឿងចង់ចែករំលែក? យើងចង់ស្តាប់អ្នក។</p>
        <div className="mt-5 flex flex-wrap justify-center gap-4">
          <Link to="/memories#share" className="btn btn-coral">ចែករំលែកអនុស្សាវរីយ៍</Link>
          <Link to="/games" className="btn btn-paper">រុករកហ្គេម</Link>
        </div>
      </div>
    </div>
  )
}
