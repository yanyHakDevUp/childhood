import { SlidersHorizontal, Volume2, VolumeX } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useAudio } from '../../context/AudioContext'
import { ChannelRow } from './ChannelRow'

export function SoundPanel() {
  const a = useAudio()
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const anyOn = a.playing.music || a.playing.ambience || a.narration.status === 'playing'

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    const onDown = (e: MouseEvent) => { if (root.current && !root.current.contains(e.target as Node)) setOpen(false) }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onDown)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onDown) }
  }, [open])

  return (
    <div ref={root} className="relative">
      <button
        type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="sound-panel"
        className="btn btn-sm btn-sun !gap-2 !px-3" aria-label="ការកំណត់សំឡេង"
      >
        {anyOn ? <Volume2 className="h-5 w-5" aria-hidden="true" /> : <VolumeX className="h-5 w-5" aria-hidden="true" />}
        <span className="hidden sm:inline">សំឡេង</span>
        <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
      </button>
      {open && (
        <div id="sound-panel" role="dialog" aria-label="ការកំណត់សំឡេង" className="paper absolute right-0 z-50 mt-3 w-[min(92vw,24rem)] space-y-3 p-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg">សំឡេងបីឆានែល</h2>
            <button type="button" className="chip !min-h-10 text-sm" onClick={() => a.stopAll()}>បិទទាំងអស់</button>
          </div>
          <ChannelRow channel="narration" />
          <ChannelRow channel="music" />
          <ChannelRow channel="ambience" />
          <p className="text-xs leading-[1.8] opacity-80">
            តន្ត្រី និងបរិយាកាស ត្រូវបានបង្កើតដោយកម្មវិធី រហូតដល់មានសំឡេងថតពិតប្រាកដ។ ការកំណត់របស់អ្នកត្រូវបានចងចាំលើឧបករណ៍នេះ។
          </p>
        </div>
      )}
    </div>
  )
}
