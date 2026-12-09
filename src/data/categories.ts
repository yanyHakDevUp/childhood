import type { Category } from '../types'

export const categories: Category[] = [
  { id: 'active', label: 'ហ្គេមរត់លោត', emoji: '🏃' },
  { id: 'skill', label: 'ហ្គេមជំនាញ', emoji: '🎯' },
  { id: 'pretend', label: 'ហ្គេមស្រមើស្រមៃ', emoji: '🍃' },
  { id: 'nature', label: 'ធម្មជាតិ និងសត្វ', emoji: '🐥' },
  { id: 'moment', label: 'ខណៈពេលនៃកុមារភាព', emoji: '🍦' },
]

export const categoryLabel = (id: string) => categories.find((c) => c.id === id)?.label ?? ''
