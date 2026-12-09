import type { NarrationTrack } from '../types'

export type NarrationStatus = 'idle' | 'loading' | 'playing' | 'paused' | 'unavailable' | 'error'

export interface NarrationState {
  status: NarrationStatus
  trackId: string | null
  /** 0..1 */
  progress: number
  currentSec: number | null
  durationSec: number | null
  mode: 'file' | 'tts' | null
  message?: string
}

export const initialNarration: NarrationState = {
  status: 'idle', trackId: null, progress: 0, currentSec: null, durationSec: null, mode: null,
}

const synth = typeof window !== 'undefined' ? window.speechSynthesis : undefined

export function getKhmerVoice(): SpeechSynthesisVoice | null {
  if (!synth) return null
  const voices = synth.getVoices()
  return voices.find((v) => v.lang.toLowerCase().startsWith('km')) ?? null
}

export function onVoicesChanged(cb: () => void) {
  if (!synth) return () => {}
  synth.addEventListener('voiceschanged', cb)
  return () => synth.removeEventListener('voiceschanged', cb)
}

const splitSentences = (text: string) =>
  text.split(/(?<=[។៕!?])\s*/u).map((s) => s.trim()).filter(Boolean)

/**
 * Plays either a real recording (HTMLAudioElement) or the browser's Khmer voice.
 * It never claims to play something it cannot.
 */
export class NarrationController {
  private state: NarrationState = initialNarration
  private audio: HTMLAudioElement | null = null
  private track: NarrationTrack | null = null
  private sentences: string[] = []
  private offsets: number[] = []
  private total = 0
  private index = 0
  private token = 0
  private volume = 1
  private rate = 1
  private muted = false

  constructor(private emit: (s: NarrationState) => void) {}

  private set(patch: Partial<NarrationState>) {
    this.state = { ...this.state, ...patch }
    this.emit(this.state)
  }

  get current() { return this.state }

  canPlay(src?: string) { return !!src || !!getKhmerVoice() }

  setVolume(v: number, muted: boolean) {
    this.volume = v; this.muted = muted
    if (this.audio) { this.audio.volume = v; this.audio.muted = muted }
    else if (this.state.mode === 'tts' && this.state.status === 'playing') this.speak(this.index)
  }

  setRate(r: number) {
    this.rate = r
    if (this.audio) this.audio.playbackRate = r
    else if (this.state.mode === 'tts' && this.state.status === 'playing') this.speak(this.index)
  }

  play(track: NarrationTrack) {
    this.stop()
    this.track = track
    if (track.src) return this.playFile(track)
    const voice = getKhmerVoice()
    if (!voice || !synth) {
      this.set({ ...initialNarration, trackId: track.id, status: 'unavailable', message: 'ឧបករណ៍នេះគ្មានសំឡេងអានភាសាខ្មែរទេ ហើយក៏មិនទាន់មានសំឡេងថតពិតប្រាកដនៅឡើយ។' })
      return
    }
    this.sentences = splitSentences(track.text)
    let acc = 0
    this.offsets = this.sentences.map((s) => { const o = acc; acc += s.length; return o })
    this.total = acc || 1
    this.index = 0
    this.set({ ...initialNarration, trackId: track.id, status: 'playing', mode: 'tts' })
    this.speak(0)
  }

  private playFile(track: NarrationTrack) {
    const a = new Audio(track.src)
    a.preload = 'auto'
    a.volume = this.volume; a.muted = this.muted; a.playbackRate = this.rate
    this.audio = a
    this.set({ ...initialNarration, trackId: track.id, status: 'loading', mode: 'file' })
    a.addEventListener('loadedmetadata', () => this.set({ durationSec: isFinite(a.duration) ? a.duration : null }))
    a.addEventListener('timeupdate', () => this.set({ currentSec: a.currentTime, progress: a.duration ? a.currentTime / a.duration : 0 }))
    a.addEventListener('playing', () => this.set({ status: 'playing' }))
    a.addEventListener('pause', () => { if (!a.ended && this.audio === a) this.set({ status: 'paused' }) })
    a.addEventListener('ended', () => this.set({ status: 'idle', progress: 0, currentSec: 0 }))
    a.addEventListener('error', () => this.set({ status: 'error', message: 'មិនអាចបើកឯកសារសំឡេងបានទេ។ សូមពិនិត្យថាឯកសារមាននៅក្នុងថត public/audio។' }))
    a.play().catch(() => this.set({ status: 'error', message: 'មិនអាចចាក់សំឡេងបានទេ។' }))
  }

  private speak(i: number) {
    if (!synth || !this.track) return
    const my = ++this.token
    synth.cancel()
    if (i >= this.sentences.length) { this.set({ status: 'idle', progress: 0 }); return }
    this.index = i
    const u = new SpeechSynthesisUtterance(this.sentences[i])
    const voice = getKhmerVoice()
    if (voice) u.voice = voice
    u.lang = voice?.lang ?? 'km-KH'
    u.rate = this.rate
    u.volume = this.muted ? 0 : this.volume
    u.onboundary = (e) => {
      if (my !== this.token) return
      this.set({ progress: Math.min(1, (this.offsets[i] + e.charIndex) / this.total) })
    }
    u.onstart = () => { if (my === this.token) this.set({ progress: this.offsets[i] / this.total }) }
    u.onend = () => { if (my === this.token) i + 1 < this.sentences.length ? this.speak(i + 1) : this.set({ status: 'idle', progress: 0 }) }
    u.onerror = (e) => {
      if (my !== this.token || e.error === 'canceled' || e.error === 'interrupted') return
      this.set({ status: 'error', message: 'មានបញ្ហាក្នុងការអាន។ សូមព្យាយាមម្តងទៀត។' })
    }
    synth.speak(u)
  }

  pause() {
    if (this.state.status !== 'playing') return
    if (this.audio) this.audio.pause()
    else { this.token++; synth?.cancel(); this.set({ status: 'paused' }) }
  }

  resume() {
    if (this.state.status !== 'paused') return
    if (this.audio) void this.audio.play()
    else { this.set({ status: 'playing' }); this.speak(this.index) }
  }

  seek(fraction: number) {
    const f = Math.max(0, Math.min(1, fraction))
    if (this.audio && this.audio.duration) { this.audio.currentTime = f * this.audio.duration; return }
    if (this.state.mode === 'tts') {
      const target = f * this.total
      let i = 0
      this.offsets.forEach((o, k) => { if (o <= target) i = k })
      this.index = i
      this.set({ progress: this.offsets[i] / this.total })
      if (this.state.status === 'playing') this.speak(i)
    }
  }

  stop() {
    this.token++
    synth?.cancel()
    if (this.audio) { this.audio.pause(); this.audio.src = ''; this.audio = null }
    this.track = null
    this.state = initialNarration
    this.emit(this.state)
  }
}
