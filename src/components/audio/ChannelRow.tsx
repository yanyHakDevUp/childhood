import { Bird, Music2, Pause, Play, Volume2, VolumeX, Mic } from 'lucide-react'
import { useAudio } from '../../context/AudioContext'
import { audioConfig } from '../../data/audioConfig'
import type { AudioChannelId } from '../../types'

const icons = { music: Music2, ambience: Bird, narration: Mic }

interface Props { channel: AudioChannelId; compact?: boolean }

/** One independent audio channel: on/off (loops), volume, mute. */
export function ChannelRow({ channel, compact }: Props) {
  const a = useAudio()
  const cfg = audioConfig.channels[channel]
  const p = a.prefs[channel]
  const Icon = icons[channel]
  const isLoop = channel !== 'narration'
  const on = isLoop ? a.playing[channel] : a.narration.status === 'playing'
  const pct = Math.round((p.muted ? 0 : p.volume) * 100)

  return (
    <div className={`rounded-2xl border-2 border-brown/70 bg-paper ${compact ? 'p-3' : 'p-4'}`}>
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-brown bg-sun" aria-hidden="true">
          <Icon className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-bold leading-snug text-ink">{cfg.label}</p>
          {!compact && <p className="text-sm leading-snug opacity-80">{cfg.description}</p>}
        </div>
        {isLoop && (
          <button
            type="button" className="btn btn-sm btn-coral !min-h-11 !min-w-11 !p-0"
            onClick={() => a.toggleLoop(channel)} aria-pressed={on}
            aria-label={`${on ? 'ផ្អាក' : 'ចាក់'}${cfg.label}`}
          >
            {on ? <Pause className="h-5 w-5" aria-hidden="true" /> : <Play className="h-5 w-5" aria-hidden="true" />}
          </button>
        )}
      </div>
      <div className="mt-3 flex items-center gap-3">
        <button
          type="button" onClick={() => a.toggleMute(channel)}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-brown bg-cream hover:bg-sun"
          aria-pressed={p.muted} aria-label={`${p.muted ? 'បើកសំឡេង' : 'បិទសំឡេង'}${cfg.label}`}
        >
          {p.muted || p.volume === 0 ? <VolumeX className="h-5 w-5" aria-hidden="true" /> : <Volume2 className="h-5 w-5" aria-hidden="true" />}
        </button>
        <input
          type="range" min={0} max={1} step={0.05} value={p.muted ? 0 : p.volume}
          onChange={(e) => a.setVolume(channel, Number(e.target.value))}
          className="range" aria-label={`កម្រិតសំឡេង ${cfg.label}`} aria-valuetext={`${pct} ភាគរយ`}
        />
        <span className="w-10 text-right text-sm tabular-nums" aria-hidden="true">{pct}%</span>
      </div>
    </div>
  )
}
