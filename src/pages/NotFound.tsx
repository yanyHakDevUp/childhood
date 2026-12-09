import { Link } from 'react-router-dom'
import { GameIllustration } from '../components/illustrations/GameIllustration'

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center">
      <div className="paper mx-auto mb-8 aspect-[16/9] max-w-md overflow-hidden"><GameIllustration kind="hide-seek" className="h-full w-full" /></div>
      <h1 className="text-4xl">រកទំព័រនេះមិនឃើញទេ</h1>
      <p className="mt-3 text-lg">ទំព័រនេះប្រហែលជាកំពុងពួនបិទភ្នែក! សូមត្រឡប់ទៅទំព័រដើម ឬស្វែងរកហ្គេមផ្សេង។</p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link to="/" className="btn btn-coral">ទំព័រដើម</Link>
        <Link to="/games" className="btn btn-paper">ហ្គេមកុមារភាព</Link>
      </div>
    </div>
  )
}
