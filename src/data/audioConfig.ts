import type { AudioConfig, NarrationMeta } from '../types'

/**
 * AUDIO CONFIGURATION
 * -------------------
 *  • narrations : Khmer voiceover generated with AI text-to-speech (Microsoft neural voice
 *    km-KH-SreymomNeural) from the story text. Files live in /public/audio. To replace one with
 *    a real human recording, overwrite the mp3 (or change `src`) and update `voice`.
 *    If `src` is removed, the browser's Khmer voice is used when the device has one.
 *  • music / ambience : with no `src`, a small generated soundscape (WebAudio) is used.
 */
const AI_VOICE = 'សំឡេង AI (Microsoft Neural · km-KH-Sreymom)'
const ai = (id: string): NarrationMeta => ({ src: `/audio/${id}.mp3`, recordedBy: AI_VOICE })

export const audioConfig: AudioConfig = {
  channels: {
    narration: { label: 'សំឡេងអានរឿង', description: 'អានរឿងជាភាសាខ្មែរដោយសំឡេង AI' },
    music: { label: 'តន្ត្រីស្រទន់', description: 'ភ្លេងឧបករណ៍ទន់ៗ ដែលបង្កើតដោយកម្មវិធី', src: undefined },
    ambience: { label: 'បរិយាកាសភូមិ', description: 'សំឡេងខ្យល់ និងបក្សីស្រាលៗ', src: undefined },
  },
  narrations: {
    welcome: ai('welcome'),
    'rubber-jump': ai('rubber-jump'),
    'hide-seek': ai('hide-seek'),
    marbles: ai('marbles'),
    'trap-hop': ai('trap-hop'),
    'play-cook': ai('play-cook'),
    'street-ball': ai('street-ball'),
    'slide-sandal': ai('slide-sandal'),
    animals: ai('animals'),
    'ice-cream': ai('ice-cream'),
  },
}
