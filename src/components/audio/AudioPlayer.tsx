import { AlertCircle, Headphones, Pause, Play, Square } from 'lucide-react'
import { useEffect, useId } from 'react'
import { useAudio } from '../../context/AudioContext'
import { audioConfig } from '../../data/audioConfig'
import type { NarrationTrack } from '../../types'
import { ChannelRow } from './ChannelRow'

const SPEEDS = [0.75, 1, 1.25, 1.5]
const fmt = (s: number | null) => (s == null ? '--:--' : `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`)

function Equalizer({ active }: { active: boolean }) {
  return (
    <span className="flex h-6 items-end gap-[3px]" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <span key={i} className="w-[5px] origin-bottom rounded-full bg-brown" style={{ height: '100%', transform: active ? undefined : 'scaleY(.25)', animation: active ? `eq ${0.7 + i * 0.13}s ease-in-out ${i * 0.08}s infinite alternate` : undefined }} />
      ))}
      <style>{'@keyframes eq{from{transform:scaleY(.2)}to{transform:scaleY(1)}}'}</style>
    </span>
  )
}

/** Reusable Khmer narration player with independent music / ambience channels. */
export function AudioPlayer({ track }: { track: NarrationTrack }) {
  const a = useAudio()
  const id = useId()
  const mine = a.narration.trackId === track.id
  const st = mine ? a.narration : null
  const status = st?.status ?? 'idle'
  const playing = status === 'playing'
  const available = a.canNarrate(track.id)

  useEffect(() => () => { a.stopNarration() }, [track.id]) // eslint-disable-line react-hooks/exhaustive-deps

  const onMain = () => {
    if (playing) a.pauseNarration()
    else if (status === 'paused') a.resumeNarration()
    else a.playNarration(track)
  }
  const progress = st?.progress ?? 0

  return (
    <section aria-labelledby={`${id}-t`} className="paper relative p-5 sm:p-7">
      <div className="flex flex-wrap items-center gap-3">
        <Headphones className="h-6 w-6" aria-hidden="true" />
        <h2 id={`${id}-t`} className="text-xl">ស្តាប់រឿងជាភាសាខ្មែរ</h2>
        <span className="ml-auto"><Equalizer active={playing} /></span>
      </div>

      {!available && status !== 'unavailable' && (
        <p className="mt-3 flex gap-2 rounded-xl bg-sun/30 p-3 text-[0.95rem] leading-[1.8]" role="status">
          <AlertCircle className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
          មិនទាន់មានសំឡេងថតខ្មែរសម្រាប់រឿងនេះទេ ហើយឧបករណ៍របស់អ្នកក៏គ្មានសំឡេងអានភាសាខ្មែរដែរ។ អ្នកនៅតែអាចអានរឿងខាងក្រោម និងបើកតន្ត្រី ឬសំឡេងបរិយាកាសបាន។
        </p>
      )}

      <div className="mt-5 flex flex-wrap items-center gap-4">
        <button
          type="button" onClick={onMain} disabled={!available}
          className="btn btn-coral !h-16 !w-16 !min-h-16 !rounded-full !p-0"
          aria-label={playing ? `ផ្អាកការអាន ${track.title}` : `ចាក់ការអាន ${track.title}`}
        >
          {playing ? <Pause className="h-7 w-7" aria-hidden="true" /> : <Play className="ml-1 h-7 w-7" aria-hidden="true" />}
        </button>
        <button
          type="button" onClick={() => a.stopNarration()} disabled={!st || status === 'idle'}
          className="btn btn-sm btn-paper !h-12 !w-12 !min-h-12 !p-0" aria-label="បញ្ឈប់ការអាន"
        >
          <Square className="h-4 w-4" aria-hidden="true" />
        </button>
        <div className="min-w-[12rem] flex-1">
          <input
            type="range" min={0} max={1000} value={Math.round(progress * 1000)}
            disabled={!st || status === 'idle' || status === 'unavailable' || status === 'error'}
            onChange={(e) => a.seekNarration(Number(e.target.value) / 1000)}
            className="range" aria-label="ដំណើរការអាន" aria-valuetext={`${Math.round(progress * 100)} ភាគរយ`}
          />
          <div className="flex justify-between text-sm tabular-nums" aria-hidden="true">
            <span>{st?.mode === 'file' ? fmt(st.currentSec) : `${Math.round(progress * 100)}%`}</span>
            <span>{st?.mode === 'file' ? fmt(st.durationSec) : st?.mode === 'tts' ? 'សំឡេងកម្មវិធីរុករក' : ''}</span>
          </div>
        </div>
        <label className="flex items-center gap-2 text-sm font-semibold">
          ល្បឿន
          <select
            value={a.prefs.speed} onChange={(e) => a.setSpeed(Number(e.target.value))}
            className="field !w-auto !py-2" aria-label="ល្បឿនអាន"
          >
            {SPEEDS.map((s) => <option key={s} value={s}>{s}×</option>)}
          </select>
        </label>
      </div>

      <p className="mt-3 text-sm opacity-80">{audioConfig.narrations[track.id]?.recordedBy ?? 'សំឡេងអានដោយកម្មវិធីរុករក'} · បង្កើតដោយ AI មិនមែនមនុស្សពិតទេ</p>

      <p className="sr-only" aria-live="polite">
        {status === 'playing' ? 'កំពុងអាន' : status === 'paused' ? 'ផ្អាក' : ''}
      </p>
      {(status === 'unavailable' || status === 'error') && st?.message && (
        <p className="mt-3 flex gap-2 rounded-xl bg-coral/25 p-3 text-[0.95rem]" role="alert">
          <AlertCircle className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" />{st.message}
        </p>
      )}

      <div className="mt-6 grid gap-3 md:grid-cols-3">
        <ChannelRow channel="narration" compact />
        <ChannelRow channel="music" compact />
        <ChannelRow channel="ambience" compact />
      </div>
    </section>
  )
}
