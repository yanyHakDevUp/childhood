import { Image as ImageIcon, Send, ShieldCheck, Trash2 } from 'lucide-react'
import { useId, useState, type FormEvent } from 'react'
import { games } from '../../data/games'
import { downscaleImage } from '../../lib/image'
import { findPersonalInfo } from '../../lib/safety'
import type { MemoryEntry } from '../../types'
import { memoriesApi } from '../../services/api'
import { Notice } from '../ui/Notice'
import { VoiceInput } from './VoiceInput'

const Field = ({ id, label, hint, required, group, children }: { id: string; label: string; hint?: string; required?: boolean; group?: boolean; children: React.ReactNode }) => {
  const Tag = group ? 'p' : 'label'
  return (
  <div role={group ? 'group' : undefined} aria-label={group ? label : undefined}>
    <Tag {...(group ? {} : { htmlFor: id })} className="mb-1 block font-bold text-ink">{label}{required && <span className="text-coral-deep" aria-hidden="true"> *</span>}{!required && <span className="font-normal opacity-75"> (ស្រេចចិត្ត)</span>}</Tag>
    {children}
    {hint && <p id={`${id}-hint`} className="mt-1 text-sm leading-[1.7] opacity-80">{hint}</p>}
  </div>
  )
}

export function MemoryForm({ onSubmitted }: { onSubmitted: (m: MemoryEntry) => void }) {
  const uid = useId()
  const [f, setF] = useState({ author: '', gameName: '', place: '', friends: '', text: '' })
  const [photo, setPhoto] = useState<string | undefined>()
  const [voice, setVoice] = useState(false)
  const [consent, setConsent] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [busy, setBusy] = useState(false)
  const [photoErr, setPhotoErr] = useState('')
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF((p) => ({ ...p, [k]: e.target.value }))

  const pickPhoto = async (file?: File) => {
    setPhotoErr('')
    if (!file) return
    if (!file.type.startsWith('image/')) return setPhotoErr('សូមជ្រើសរើសឯកសាររូបភាពប៉ុណ្ណោះ។')
    if (file.size > 12 * 1024 * 1024) return setPhotoErr('រូបភាពធំពេក (អតិបរមា ១២ មេកាបៃ)។')
    try { setPhoto(await downscaleImage(file)) } catch { setPhotoErr('មិនអាចបើករូបភាពនេះបានទេ។') }
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const err: Record<string, string> = {}
    if (f.text.trim().length < 20) err.text = 'សូមសរសេររឿងឱ្យបានយ៉ាងតិច ២០ តួអក្សរ។'
    if (!f.gameName.trim()) err.gameName = 'សូមបញ្ចូលឈ្មោះហ្គេម។'
    if (!f.place.trim()) err.place = 'សូមប្រាប់ថាអ្នកលេងនៅឯណា។'
    const pii = findPersonalInfo(f.text, f.friends, f.place, f.author)
    if (pii) err.text = `សូមកុំបញ្ចូល${pii} ឬព័ត៌មានផ្ទាល់ខ្លួនរបស់កុមារ។ ប្រើឈ្មោះហៅក្រៅជំនួស។`
    if (!consent) err.consent = 'សូមបញ្ជាក់ថាអ្នកយល់ព្រមមុននឹងផ្ញើ។'
    setErrors(err)
    if (Object.keys(err).length) {
      document.getElementById(`${uid}-${Object.keys(err)[0]}`)?.focus()
      return
    }
    setBusy(true)
    const entry = await memoriesApi.submit({
      author: f.author.trim() || 'អ្នកចូលរួមអនាមិក', gameName: f.gameName.trim(), place: f.place.trim(),
      friends: f.friends.trim() || undefined, text: f.text.trim(), photo, hasVoice: voice,
    })
    setBusy(false)
    setF({ author: '', gameName: '', place: '', friends: '', text: '' }); setPhoto(undefined); setVoice(false); setConsent(false)
    onSubmitted(entry)
  }

  const err = (k: string) => errors[k] && <p id={`${uid}-${k}-err`} role="alert" className="mt-1 text-sm font-bold text-coral-deep">{errors[k]}</p>
  const aria = (k: string, hint?: boolean) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': [errors[k] && `${uid}-${k}-err`, hint && `${uid}-${k}-hint`].filter(Boolean).join(' ') || undefined })

  return (
    <form onSubmit={submit} noValidate className="paper space-y-6 p-6 sm:p-9" aria-labelledby={`${uid}-title`}>
      <h2 id={`${uid}-title`} className="text-3xl">ចែករំលែកអនុស្សាវរីយ៍របស់អ្នក</h2>
      <Notice tone="sky">
        <span className="flex items-start gap-2"><ShieldCheck className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
          រឿង និងរូបថតទាំងអស់នឹងត្រូវពិនិត្យមុនបង្ហាញជាសាធារណៈ។ សូមកុំបញ្ចូលឈ្មោះពេញ អាសយដ្ឋាន លេខទូរស័ព្ទ ឬរូបថតដែលបង្ហាញមុខកុមារ ដោយគ្មានការអនុញ្ញាតពីអាណាព្យាបាល។
          បច្ចុប្បន្ននេះ គេហទំព័រមិនទាន់មានម៉ាស៊ីនមេទេ ដូច្នេះអនុស្សាវរីយ៍របស់អ្នកនឹងរក្សាទុកតែលើឧបករណ៍នេះប៉ុណ្ណោះ។
        </span>
      </Notice>

      <Field id={`${uid}-text`} label="រឿងអនុស្សាវរីយ៍របស់អ្នក" required>
        <textarea id={`${uid}-text`} className="field min-h-40" rows={6} maxLength={900} value={f.text} onChange={set('text')} placeholder="ឧទាហរណ៍៖ ពេលរសៀលមួយ យើងនាំគ្នាលេង…" {...aria('text')} />
        <div className="flex justify-between"><span>{err('text')}</span><span className="text-sm tabular-nums opacity-70">{f.text.length}/900</span></div>
      </Field>

      <div className="grid gap-6 md:grid-cols-2">
        <Field id={`${uid}-gameName`} label="ឈ្មោះហ្គេម" required>
          <input id={`${uid}-gameName`} list={`${uid}-games`} className="field" maxLength={60} value={f.gameName} onChange={set('gameName')} placeholder="ឧទាហរណ៍៖ លោតកៅស៊ូ" {...aria('gameName')} />
          <datalist id={`${uid}-games`}>{games.map((g) => <option key={g.id} value={g.name} />)}</datalist>
          {err('gameName')}
        </Field>
        <Field id={`${uid}-place`} label="កន្លែងដែលអ្នកលេង" required>
          <input id={`${uid}-place`} className="field" maxLength={80} value={f.place} onChange={set('place')} placeholder="ឧទាហរណ៍៖ ក្រោមដើមស្វាយ ក្នុងភូមិ" {...aria('place')} />
          {err('place')}
        </Field>
        <Field id={`${uid}-author`} label="ឈ្មោះហៅក្រៅរបស់អ្នក" hint="ប្រើឈ្មោះហៅក្រៅ ឬឈ្មោះខ្លី មិនចាំបាច់ជាឈ្មោះពេញទេ។">
          <input id={`${uid}-author`} className="field" maxLength={40} value={f.author} onChange={set('author')} placeholder="ឧទាហរណ៍៖ បងស្រី មួយ" aria-describedby={`${uid}-author-hint`} />
        </Field>
        <Field id={`${uid}-friends`} label="ឈ្មោះ ឬឈ្មោះហៅក្រៅរបស់មិត្តភក្តិ" hint="សូមប្រើតែឈ្មោះហៅក្រៅ ហើយកុំបញ្ចូលព័ត៌មានផ្ទាល់ខ្លួនរបស់កុមារ។">
          <input id={`${uid}-friends`} className="field" maxLength={80} value={f.friends} onChange={set('friends')} placeholder="ឧទាហរណ៍៖ មិត្តជិតខាង" aria-describedby={`${uid}-friends-hint`} />
        </Field>
      </div>

      <Field id={`${uid}-photo`} label="រូបថតចាស់" hint="រូបភាពនឹងត្រូវបង្រួមទំហំ។ សូមបង្ហោះតែរូបដែលអ្នកមានសិទ្ធិចែករំលែក។">
        <div className="flex flex-wrap items-center gap-4">
          <label className="btn btn-sm btn-paper cursor-pointer">
            <ImageIcon className="h-4 w-4" aria-hidden="true" />ជ្រើសរើសរូបថត
            <input id={`${uid}-photo`} type="file" accept="image/*" className="sr-only" onChange={(e) => { void pickPhoto(e.target.files?.[0]); e.target.value = '' }} aria-describedby={`${uid}-photo-hint`} />
          </label>
          {photo && (
            <>
              <img src={photo} alt="រូបថតដែលអ្នកបានជ្រើសរើស" className="h-20 w-28 rounded-lg border-2 border-brown object-cover" />
              <button type="button" className="btn btn-sm btn-paper" onClick={() => setPhoto(undefined)}><Trash2 className="h-4 w-4" aria-hidden="true" />លុប</button>
            </>
          )}
        </div>
        {photoErr && <p role="alert" className="mt-1 text-sm font-bold text-coral-deep">{photoErr}</p>}
      </Field>

      <Field id={`${uid}-voice`} group label="សំឡេងអនុស្សាវរីយ៍ជាភាសាខ្មែរ" hint="ថត ឬបង្ហោះសំឡេងរឿងរបស់អ្នក (មិនលើសពី ២ នាទី)។ សំឡេងមិនត្រូវបានរក្សាទុកទេ រហូតដល់មានម៉ាស៊ីនមេ។">
        <VoiceInput onChange={setVoice} />
      </Field>

      <div>
        <label className="flex cursor-pointer items-start gap-3">
          <input id={`${uid}-consent`} type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-2 h-6 w-6 shrink-0 accent-[var(--color-coral-deep)]" {...aria('consent')} />
          <span className="leading-[1.9]">ខ្ញុំយល់ព្រមឱ្យអនុស្សាវរីយ៍នេះត្រូវបានពិនិត្យមុនបង្ហាញ ហើយខ្ញុំមិនបានបញ្ចូលព័ត៌មានផ្ទាល់ខ្លួនរបស់កុមារទេ។</span>
        </label>
        {err('consent')}
      </div>

      <button type="submit" className="btn btn-coral w-full text-lg sm:w-auto" disabled={busy}>
        <Send className="h-5 w-5" aria-hidden="true" />{busy ? 'កំពុងផ្ញើ…' : 'ផ្ញើអនុស្សាវរីយ៍'}
      </button>
    </form>
  )
}
