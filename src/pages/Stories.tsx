import { StoryCard } from '../components/home/FeaturedStories'
import { Loading } from '../components/ui/Loading'
import { Notice } from '../components/ui/Notice'
import { SectionHeading } from '../components/ui/SectionHeading'
import { useAsync } from '../hooks/useAsync'
import { storiesApi } from '../services/api'
import { Link } from 'react-router-dom'

export default function Stories() {
  const { data, loading } = useAsync(() => storiesApi.list(), [])
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <SectionHeading as="h1" eyebrow="រឿងរ៉ាវអតីតកាល" title="រឿងកុមារភាព" text="រឿងខ្លីៗដែលសរសេរដូចជាមនុស្សម្នាក់កំពុងនឹកដល់មិត្តភក្តិ សំណើច និងពេលរសៀលដែលមិនចង់ឱ្យចប់។" />
      <div className="mb-10 max-w-3xl">
        <Notice tone="sun">រឿងទាំងអស់ខាងក្រោមជារឿងគំរូ (illustrative) មិនមែនជាប្រវត្តិសាស្ត្រដែលបានផ្ទៀងផ្ទាត់ទេ។ ពេលមានអ្នកចូលរួមពិតប្រាកដ យើងនឹងជំនួសដោយរឿងពិត។ <Link to="/memories#share" className="font-bold underline underline-offset-4">ចែករំលែករឿងរបស់អ្នក</Link></Notice>
      </div>
      {loading ? <Loading /> : (
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {(data ?? []).map((s, i) => <li key={s.id}><StoryCard story={s} delay={(i % 3) * 0.07} /></li>)}
        </ul>
      )}
    </div>
  )
}
