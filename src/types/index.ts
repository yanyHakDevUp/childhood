export type CategoryId = 'active' | 'skill' | 'pretend' | 'nature' | 'moment'

export interface Category {
  id: CategoryId
  label: string
  emoji: string
}

export type IllustrationKey =
  | 'rubber-jump' | 'hide-seek' | 'marbles' | 'trap-hop'
  | 'play-cook' | 'street-ball' | 'slide-sandal' | 'animals' | 'ice-cream'

export interface GameMemory {
  id: string
  author: string
  place: string
  text: string
}

export interface Game {
  id: string
  name: string
  subtitle: string
  description: string
  category: CategoryId
  featured: boolean
  popularity: number
  illustration: IllustrationKey
  accent: string
  players: string
  equipment: string[]
  steps: string[]
  rules: string[]
  memories: GameMemory[]
  related: string[]
}

export interface Story {
  id: string
  gameId: string
  title: string
  mood: string
  readingMinutes: number
  paragraphs: string[]
  /** true until an authentic contributor supplies / verifies the story */
  illustrative: boolean
  /** extra caveat shown under the story */
  note?: string
}

export type AudioChannelId = 'music' | 'ambience' | 'narration'

export interface ChannelConfig {
  label: string
  description: string
  /** URL of a real audio file. Leave undefined to use the built-in generated sound (music/ambience). */
  src?: string
}

export interface NarrationMeta {
  /** URL of a real Khmer recording; when undefined the browser's Khmer voice is used if available. */
  src?: string
  recordedBy?: string
}

export interface AudioConfig {
  channels: Record<Exclude<AudioChannelId, 'narration'>, ChannelConfig> & { narration: ChannelConfig }
  narrations: Record<string, NarrationMeta>
}

export interface NarrationTrack {
  id: string
  title: string
  text: string
  src?: string
}

export interface MemoryEntry {
  id: string
  author: string
  gameName: string
  place: string
  friends?: string
  text: string
  photo?: string
  hasVoice?: boolean
  sample: boolean
  status: 'published' | 'pending'
  tilt: number
}

export interface QuizQuestion {
  id: string
  gameId: string
  prompt: string
  options: string[]
  answer: number
  hint: string
}

export interface TimelineStop {
  id: string
  time: string
  title: string
  text: string
  gameIds: string[]
  icon: 'sunrise' | 'school' | 'sun' | 'sunset' | 'moon'
}
