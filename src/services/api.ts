/**
 * Data access layer.
 *
 * Every function is async and returns plain typed objects, exactly as a Laravel REST API would.
 * Today they resolve from local mock data. To integrate the backend later:
 *   1. set VITE_API_BASE_URL in .env
 *   2. replace each `mock…` body with `http<T>('/games')` (see helper below).
 * No page or component needs to change.
 *
 * Suggested Laravel endpoints:
 *   GET  /api/games            GET  /api/games/{id}
 *   GET  /api/stories          GET  /api/memories   (published only)
 *   POST /api/memories         (multipart: photo, voice) → status "pending" until moderated
 *   GET  /api/quiz
 */
import { games, getGameById } from '../data/games'
import { stories, getStoryByGame } from '../data/stories'
import { sampleMemories } from '../data/memories'
import { quizQuestions } from '../data/quiz'
import { timeline } from '../data/timeline'
import type { Game, MemoryEntry, QuizQuestion, Story, TimelineStop } from '../types'

export const API_BASE = import.meta.env.VITE_API_BASE_URL as string | undefined

// Reserved for the real backend.
export async function http<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, { headers: { Accept: 'application/json' }, ...init })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return res.json() as Promise<T>
}

const delay = <T,>(v: T) => Promise.resolve(v)

export const gamesApi = {
  list: (): Promise<Game[]> => delay(games),
  get: (id: string): Promise<Game | null> => delay(getGameById(id) ?? null),
}

export const storiesApi = {
  list: (): Promise<Story[]> => delay(stories),
  byGame: (gameId: string): Promise<Story | null> => delay(getStoryByGame(gameId) ?? null),
}

export const timelineApi = { list: (): Promise<TimelineStop[]> => delay(timeline) }
export const quizApi = { list: (): Promise<QuizQuestion[]> => delay(quizQuestions) }

const PENDING_KEY = 'kal-pending-memories-v1'

const loadPending = (): MemoryEntry[] => {
  try { return JSON.parse(localStorage.getItem(PENDING_KEY) ?? '[]') as MemoryEntry[] } catch { return [] }
}

export interface MemoryInput {
  author: string
  gameName: string
  place: string
  friends?: string
  text: string
  photo?: string
  hasVoice?: boolean
}

export const memoriesApi = {
  /** Published entries only, plus the visitor's own pending entries (stored on this device). */
  list: (): Promise<MemoryEntry[]> => delay([...loadPending(), ...sampleMemories]),
  /** Mock: stays on this device as "pending". The real API must queue it for moderation. */
  submit: (input: MemoryInput): Promise<MemoryEntry> => {
    const entry: MemoryEntry = {
      ...input,
      id: `local-${Date.now()}`,
      sample: false,
      status: 'pending',
      tilt: Math.round((Math.random() * 6 - 3) * 10) / 10,
    }
    const next = [entry, ...loadPending()].slice(0, 20)
    try { localStorage.setItem(PENDING_KEY, JSON.stringify(next)) } catch { /* quota */ }
    return delay(entry)
  },
}
