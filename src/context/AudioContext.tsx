import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { audioConfig } from '../data/audioConfig'
import { welcomeNarration } from '../data/welcome'
import { SynthEngine } from '../audio/synth'
import {
  NarrationController, getKhmerVoice, initialNarration, onVoicesChanged, type NarrationState,
} from '../audio/narration'
import { readStorage } from '../hooks/useLocalStorage'
import type { AudioChannelId, NarrationTrack } from '../types'

interface ChannelPrefs { volume: number; muted: boolean }
interface Prefs {
  music: ChannelPrefs; ambience: ChannelPrefs; narration: ChannelPrefs
  speed: number
}
const STORAGE_KEY = 'kal-audio-prefs-v1'
const defaults: Prefs = {
  music: { volume: 0.5, muted: false },
  ambience: { volume: 0.5, muted: false },
  narration: { volume: 1, muted: false },
  speed: 1,
}

interface AudioCtxValue {
  prefs: Prefs
  playing: { music: boolean; ambience: boolean }
  narration: NarrationState
  khmerVoice: boolean
  experienceStarted: boolean
  setVolume: (c: AudioChannelId, v: number) => void
  toggleMute: (c: AudioChannelId) => void
  setSpeed: (s: number) => void
  toggleLoop: (c: 'music' | 'ambience') => void
  startExperience: () => void
  stopAll: () => void
  canNarrate: (id: string) => boolean
  playNarration: (t: NarrationTrack) => void
  pauseNarration: () => void
  resumeNarration: () => void
  stopNarration: () => void
  seekNarration: (f: number) => void
}

const Ctx = createContext<AudioCtxValue | null>(null)

export function AudioProvider({ children }: { children: ReactNode }) {
  const [prefs, setPrefs] = useState<Prefs>(() => readStorage(STORAGE_KEY, defaults))
  const [playing, setPlaying] = useState({ music: false, ambience: false })
  const [narration, setNarration] = useState<NarrationState>(initialNarration)
  const [khmerVoice, setKhmerVoice] = useState(false)
  const [started, setStarted] = useState(false)

  const synth = useRef<SynthEngine | null>(null)
  const files = useRef<{ music?: HTMLAudioElement; ambience?: HTMLAudioElement }>({})
  const ctl = useRef<NarrationController | null>(null)
  const prefsRef = useRef(prefs)
  prefsRef.current = prefs

  if (!synth.current) synth.current = new SynthEngine()
  if (!ctl.current) ctl.current = new NarrationController(setNarration)

  useEffect(() => {
    const check = () => setKhmerVoice(!!getKhmerVoice())
    check()
    return onVoicesChanged(check)
  }, [])

  // persist preferences + push into engines
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs)) } catch { /* ignore */ }
    const eff = (c: ChannelPrefs) => (c.muted ? 0 : c.volume)
    synth.current?.setMusicVolume(eff(prefs.music))
    synth.current?.setAmbienceVolume(eff(prefs.ambience))
    for (const k of ['music', 'ambience'] as const) {
      const f = files.current[k]
      if (f) f.volume = eff(prefs[k])
    }
    ctl.current?.setVolume(prefs.narration.volume, prefs.narration.muted)
    ctl.current?.setRate(prefs.speed)
  }, [prefs])

  useEffect(() => () => { synth.current?.dispose(); ctl.current?.stop(); Object.values(files.current).forEach((f) => f?.pause()) }, [])

  const startLoop = useCallback((c: 'music' | 'ambience') => {
    const src = audioConfig.channels[c].src
    const p = prefsRef.current[c]
    if (src) {
      let el = files.current[c]
      if (!el) { el = new Audio(src); el.loop = true; files.current[c] = el }
      el.volume = p.muted ? 0 : p.volume
      el.play().catch(() => setPlaying((s) => ({ ...s, [c]: false })))
    } else if (SynthEngine.supported()) {
      if (c === 'music') synth.current!.startMusic(); else synth.current!.startAmbience()
      synth.current!.setMusicVolume(prefsRef.current.music.muted ? 0 : prefsRef.current.music.volume)
      synth.current!.setAmbienceVolume(prefsRef.current.ambience.muted ? 0 : prefsRef.current.ambience.volume)
    } else return
    setPlaying((s) => ({ ...s, [c]: true }))
  }, [])

  const stopLoop = useCallback((c: 'music' | 'ambience') => {
    files.current[c]?.pause()
    if (!audioConfig.channels[c].src) { if (c === 'music') synth.current?.stopMusic(); else synth.current?.stopAmbience() }
    setPlaying((s) => ({ ...s, [c]: false }))
  }, [])

  const value = useMemo<AudioCtxValue>(() => ({
    prefs, playing, narration, khmerVoice, experienceStarted: started,
    setVolume: (c, v) => setPrefs((p) => ({ ...p, [c]: { ...p[c], volume: v, muted: false } })),
    toggleMute: (c) => setPrefs((p) => ({ ...p, [c]: { ...p[c], muted: !p[c].muted } })),
    setSpeed: (speed) => setPrefs((p) => ({ ...p, speed })),
    toggleLoop: (c) => (playing[c] ? stopLoop(c) : startLoop(c)),
    startExperience: () => {
      setStarted(true)
      startLoop('music'); startLoop('ambience')
      if (ctl.current!.canPlay(audioConfig.narrations.welcome?.src)) ctl.current!.play({ ...welcomeNarration, src: audioConfig.narrations.welcome?.src })
    },
    stopAll: () => { stopLoop('music'); stopLoop('ambience'); ctl.current!.stop(); setStarted(false) },
    canNarrate: (id) => ctl.current!.canPlay(audioConfig.narrations[id]?.src),
    playNarration: (t) => ctl.current!.play({ ...t, src: t.src ?? audioConfig.narrations[t.id]?.src }),
    pauseNarration: () => ctl.current!.pause(),
    resumeNarration: () => ctl.current!.resume(),
    stopNarration: () => ctl.current!.stop(),
    seekNarration: (f) => ctl.current!.seek(f),
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }), [prefs, playing, narration, khmerVoice, started, startLoop, stopLoop])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useAudio() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useAudio must be used inside <AudioProvider>')
  return v
}
