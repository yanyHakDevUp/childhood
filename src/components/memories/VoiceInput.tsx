import { Mic, Square, Trash2, Upload } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

const MAX_SEC = 120

export function VoiceInput({ onChange }: { onChange: (has: boolean) => void }) {
  const [url, setUrl] = useState<string | null>(null)
  const [recording, setRecording] = useState(false)
  const [sec, setSec] = useState(0)
  const [error, setError] = useState('')
  const rec = useRef<MediaRecorder | null>(null)
  const stream = useRef<MediaStream | null>(null)
  const chunks = useRef<Blob[]>([])
  const timer = useRef<number | null>(null)
  const supported = typeof navigator !== 'undefined' && !!navigator.mediaDevices?.getUserMedia && typeof MediaRecorder !== 'undefined'

  const cleanup = () => {
    if (timer.current) clearInterval(timer.current)
    stream.current?.getTracks().forEach((t) => t.stop())
    stream.current = null
  }
  useEffect(() => () => { cleanup(); if (url) URL.revokeObjectURL(url) }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const setBlob = (blob: Blob) => {
    if (url) URL.revokeObjectURL(url)
    setUrl(URL.createObjectURL(blob)); onChange(true)
  }

  const start = async () => {
    setError('')
    try {
      const s = await navigator.mediaDevices.getUserMedia({ audio: true })
      stream.current = s
      const r = new MediaRecorder(s)
      chunks.current = []
      r.ondataavailable = (e) => e.data.size && chunks.current.push(e.data)
      r.onstop = () => { setBlob(new Blob(chunks.current, { type: r.mimeType || 'audio/webm' })); cleanup(); setRecording(false) }
      rec.current = r; r.start(); setRecording(true); setSec(0)
      timer.current = window.setInterval(() => setSec((x) => { if (x + 1 >= MAX_SEC) rec.current?.stop(); return x + 1 }), 1000)
    } catch (e) {
      cleanup()
      setError((e as DOMException).name === 'NotAllowedError'
        ? 'អ្នកមិនបានអនុញ្ញាតឱ្យប្រើមីក្រូហ្វូនទេ។ សូមអនុញ្ញាតក្នុងការកំណត់កម្មវិធីរុករក ឬបង្ហោះឯកសារសំឡេងជំនួស។'
        : 'រកមិនឃើញមីក្រូហ្វូន ឬមិនអាចថតបានទេ។ សូមសាកល្បងបង្ហោះឯកសារសំឡេងជំនួស។')
    }
  }

  const upload = (f?: File) => {
    if (!f) return
    if (!f.type.startsWith('audio/')) return setError('សូមជ្រើសរើសឯកសារសំឡេងប៉ុណ្ណោះ។')
    if (f.size > 15 * 1024 * 1024) return setError('ឯកសារសំឡេងធំពេក (អតិបរមា ១៥ មេកាបៃ)។')
    setError(''); setBlob(f)
  }

  const clear = () => { if (url) URL.revokeObjectURL(url); setUrl(null); onChange(false) }

  return (
    <div className="rounded-2xl border-2 border-dashed border-brown/60 bg-cream/60 p-4">
      <div className="flex flex-wrap gap-3">
        {supported && !recording && <button type="button" className="btn btn-sm btn-coral" onClick={start}><Mic className="h-4 w-4" aria-hidden="true" />ថតសំឡេង</button>}
        {recording && <button type="button" className="btn btn-sm btn-coral" onClick={() => rec.current?.stop()}><Square className="h-4 w-4" aria-hidden="true" />បញ្ឈប់ ({sec} វិនាទី)</button>}
        <label className="btn btn-sm btn-paper cursor-pointer">
          <Upload className="h-4 w-4" aria-hidden="true" />បង្ហោះឯកសារសំឡេង
          <input type="file" accept="audio/*" className="sr-only" onChange={(e) => { upload(e.target.files?.[0]); e.target.value = '' }} />
        </label>
        {url && <button type="button" className="btn btn-sm btn-paper" onClick={clear}><Trash2 className="h-4 w-4" aria-hidden="true" />លុបសំឡេង</button>}
      </div>
      {recording && <p className="mt-3 flex items-center gap-2" role="status"><span className="h-3 w-3 animate-pulse rounded-full bg-coral-deep" aria-hidden="true" />កំពុងថត… សូមនិយាយជាភាសាខ្មែរ</p>}
      {!supported && <p className="mt-3 text-sm">កម្មវិធីរុករកនេះមិនគាំទ្រការថតសំឡេងទេ សូមបង្ហោះឯកសារជំនួស។</p>}
      {url && <audio controls src={url} className="mt-3 w-full" aria-label="ស្តាប់សំឡេងដែលអ្នកបានថត" />}
      {error && <p role="alert" className="mt-3 text-sm font-semibold text-coral-deep">{error}</p>}
    </div>
  )
}
