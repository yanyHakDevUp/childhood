/**
 * Generated soundscape (WebAudio). Used only when no real audio file is configured.
 * The AudioContext is created lazily and ONLY from a user gesture, so nothing autoplays.
 */
type Ctx = AudioContext

const PENTATONIC = [0, 2, 4, 7, 9] // major pentatonic
const ROOTS = [60, 57, 55, 62] // C, A, G, D progression (MIDI)
const mtof = (m: number) => 440 * Math.pow(2, (m - 69) / 12)

export class SynthEngine {
  private ctx: Ctx | null = null
  private musicGain: GainNode | null = null
  private ambGain: GainNode | null = null
  private musicTimer: number | null = null
  private birdTimer: number | null = null
  private ambNodes: AudioNode[] = []
  private nextNoteTime = 0
  private step = 0
  private musicVol = 0.6
  private ambVol = 0.6

  private ensure(): Ctx {
    if (!this.ctx) {
      const C = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      this.ctx = new C()
      this.musicGain = this.ctx.createGain()
      this.ambGain = this.ctx.createGain()
      this.musicGain.gain.value = this.musicVol * 0.5
      this.ambGain.gain.value = this.ambVol * 0.7
      this.musicGain.connect(this.ctx.destination)
      this.ambGain.connect(this.ctx.destination)
    }
    if (this.ctx.state === 'suspended') void this.ctx.resume()
    return this.ctx
  }

  static supported() {
    return typeof window !== 'undefined' && !!(window.AudioContext || (window as unknown as { webkitAudioContext?: unknown }).webkitAudioContext)
  }

  setMusicVolume(v: number) {
    this.musicVol = v
    if (this.ctx && this.musicGain) this.musicGain.gain.setTargetAtTime(v * 0.5, this.ctx.currentTime, 0.05)
  }
  setAmbienceVolume(v: number) {
    this.ambVol = v
    if (this.ctx && this.ambGain) this.ambGain.gain.setTargetAtTime(v * 0.7, this.ctx.currentTime, 0.05)
  }

  /* ------------------------------ music ------------------------------ */
  startMusic() {
    const ctx = this.ensure()
    if (this.musicTimer) return
    this.nextNoteTime = ctx.currentTime + 0.1
    this.step = 0
    const beat = 60 / 68
    const tick = () => {
      while (this.nextNoteTime < ctx.currentTime + 0.6) {
        this.scheduleStep(this.step, this.nextNoteTime, beat)
        this.nextNoteTime += beat / 2
        this.step++
      }
    }
    tick()
    this.musicTimer = window.setInterval(tick, 150)
  }

  private scheduleStep(step: number, t: number, beat: number) {
    if (!this.ctx || !this.musicGain) return
    const bar = Math.floor(step / 8) % ROOTS.length
    const root = ROOTS[bar]
    if (step % 8 === 0) this.pad(root - 12, t, beat * 4)
    if (step % 8 === 0 || step % 8 === 4) this.pluck(root - 12 + 12, t, 0.5, 1.4)
    // gentle, sparse melody
    if (Math.random() < 0.55) {
      const note = root + 12 + PENTATONIC[Math.floor(Math.random() * PENTATONIC.length)] + (Math.random() < 0.25 ? 12 : 0)
      this.pluck(note, t + (Math.random() < 0.3 ? beat / 4 : 0), 0.35, 1.6)
    }
  }

  private pluck(midi: number, t: number, vol: number, dur: number) {
    if (!this.ctx || !this.musicGain) return
    const o = this.ctx.createOscillator()
    const o2 = this.ctx.createOscillator()
    const g = this.ctx.createGain()
    o.type = 'triangle'
    o2.type = 'sine'
    o.frequency.value = mtof(midi)
    o2.frequency.value = mtof(midi) * 2
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(vol * 0.5, t + 0.012)
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
    o.connect(g)
    o2.connect(g)
    g.connect(this.musicGain)
    o.start(t); o2.start(t)
    o.stop(t + dur + 0.05); o2.stop(t + dur + 0.05)
  }

  private pad(midi: number, t: number, dur: number) {
    if (!this.ctx || !this.musicGain) return
    ;[0, 7, 12].forEach((iv) => {
      const o = this.ctx!.createOscillator()
      const g = this.ctx!.createGain()
      o.type = 'sine'
      o.frequency.value = mtof(midi + iv)
      g.gain.setValueAtTime(0.0001, t)
      g.gain.linearRampToValueAtTime(0.08, t + dur * 0.4)
      g.gain.linearRampToValueAtTime(0.0001, t + dur)
      o.connect(g); g.connect(this.musicGain!)
      o.start(t); o.stop(t + dur + 0.1)
    })
  }

  stopMusic() {
    if (this.musicTimer) { clearInterval(this.musicTimer); this.musicTimer = null }
  }

  /* ----------------------------- ambience ----------------------------- */
  startAmbience() {
    const ctx = this.ensure()
    if (this.ambNodes.length) return
    // wind: looped noise through a slowly modulated band-pass
    const len = ctx.sampleRate * 2
    const buf = ctx.createBuffer(1, len, ctx.sampleRate)
    const d = buf.getChannelData(0)
    let last = 0
    for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5 }
    const src = ctx.createBufferSource()
    src.buffer = buf; src.loop = true
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 520; bp.Q.value = 0.6
    const wg = ctx.createGain(); wg.gain.value = 0.5
    const lfo = ctx.createOscillator(); lfo.frequency.value = 0.12
    const lg = ctx.createGain(); lg.gain.value = 0.25
    lfo.connect(lg); lg.connect(wg.gain)
    src.connect(bp); bp.connect(wg); wg.connect(this.ambGain!)
    src.start(); lfo.start()
    this.ambNodes = [src, lfo, bp, wg, lg]
    const bird = () => {
      this.chirp()
      this.birdTimer = window.setTimeout(bird, 1800 + Math.random() * 4500)
    }
    this.birdTimer = window.setTimeout(bird, 900)
  }

  private chirp() {
    if (!this.ctx || !this.ambGain) return
    const ctx = this.ctx
    const base = 2200 + Math.random() * 1600
    const n = 2 + Math.floor(Math.random() * 3)
    for (let i = 0; i < n; i++) {
      const t = ctx.currentTime + i * 0.13
      const o = ctx.createOscillator(); const g = ctx.createGain()
      o.type = 'sine'
      o.frequency.setValueAtTime(base, t)
      o.frequency.exponentialRampToValueAtTime(base * (1.2 + Math.random() * 0.4), t + 0.09)
      g.gain.setValueAtTime(0.0001, t)
      g.gain.exponentialRampToValueAtTime(0.06, t + 0.02)
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.11)
      o.connect(g); g.connect(this.ambGain)
      o.start(t); o.stop(t + 0.14)
    }
  }

  stopAmbience() {
    if (this.birdTimer) { clearTimeout(this.birdTimer); this.birdTimer = null }
    this.ambNodes.forEach((n) => {
      try { (n as AudioScheduledSourceNode).stop?.() } catch { /* already stopped */ }
      n.disconnect()
    })
    this.ambNodes = []
  }

  dispose() { this.stopMusic(); this.stopAmbience(); void this.ctx?.close(); this.ctx = null }
}
