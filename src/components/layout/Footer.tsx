import { Heart } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Logo } from './Logo'
import { navItems } from './nav'

export function Footer() {
  return (
    <footer className="relative z-10 mt-24 border-t-[2.5px] border-brown bg-brown text-paper">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xl text-lg leading-[1.95]">
            ហ្គេម សំណើច និងរឿងរ៉ាវតូចៗនៃកុមារភាព គឺជាផ្នែកមួយនៃអនុស្សាវរីយ៍នឹងការចង់ចាំដល់ល្អ។ សូមជួយគ្នារក្សាទុក ដើម្បីឱ្យកូនចៅជំនាន់ក្រោយបានស្គាល់ និងលេងវាតទៅទៀត។
          </p>
          <p className="mt-4 flex items-center gap-2 text-sm text-paper/80">
            ធ្វើឡើងដោយក្តីស្រឡាញ់ <Heart className="h-4 w-4 fill-coral text-coral" aria-hidden="true" />
          </p>
        </div>
        <nav aria-label="តំណភ្ជាប់បាតទំព័រ">
          <ul className="grid gap-1">
            {navItems.map((n) => (
              <li key={n.to}><Link to={n.to} className="inline-block min-h-11 py-2 text-lg underline-offset-4 hover:text-sun hover:underline">{n.label}</Link></li>
            ))}
            <li><Link to="/quiz" className="inline-block min-h-11 py-2 text-lg underline-offset-4 hover:text-sun hover:underline">តើអ្នកចាំបានប៉ុន្មាន?</Link></li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-paper/20 px-4 py-5 text-center text-sm leading-[1.9] text-paper/80">
        រឿង និងអនុស្សាវរីយ៍គំរូនៅលើគេហទំព័រនេះ គឺជាខ្លឹមសារបង្ហាញ (illustrative) មិនមែនជាប្រវត្តិសាស្ត្រដែលបានផ្ទៀងផ្ទាត់ឡើយ។ យើងមិនបង្ហាញព័ត៌មានផ្ទាល់ខ្លួនរបស់កុមារទេ ហើយរឿង និងរូបថតថ្មីទាំងអស់នឹងត្រូវពិនិត្យមុនបង្ហាញជាសាធារណៈ។
      </div>
    </footer>
  )
}
