import type { MemoryEntry } from '../types'

/** Sample (illustrative) wall entries. Real entries will come from a moderated API. */
export const sampleMemories: MemoryEntry[] = [
  { id: 'w1', author: 'បងស្រី មួយ', gameName: 'លោតកៅស៊ូ', place: 'ក្រោមដើមស្វាយ ខាងផ្ទះ', friends: 'មិត្តភក្តិក្នុងភូមិ', text: 'ខ្ញុំចាំសំឡេងកៅស៊ូប៉ះដីពេលយើងលោត។ វាដូចជាបទភ្លេងតូចមួយ ដែលខ្ញុំនៅតែឮក្នុងក្បាលរហូតមកដល់សព្វថ្ងៃ។', sample: true, status: 'published', tilt: -2 },
  { id: 'w2', author: 'ពូ សុភា', gameName: 'បិទពួន', place: 'ភូមិស្រែ ជាប់បឹងតូច', text: 'យើងលេងបិទពួនរហូតដល់ងងឹត។ ពេលនោះគ្មានភ្លើងអគ្គិសនីទេ មានតែពន្លឺព្រះច័ន្ទ និងសំឡេងកណ្តូបយំ។', sample: true, status: 'published', tilt: 2.5 },
  { id: 'w3', author: 'អ្នកមីង ស្រីពៅ', gameName: 'គប់ឃ្លី', place: 'ទីធ្លាក្បែរផ្ទះយាយ', friends: 'បងប្រុសៗ', text: 'ខ្ញុំជាក្មេងស្រីម្នាក់គត់ដែលលេងឃ្លីជាមួយបងប្រុស។ ពេលខ្ញុំឈ្នះ ពួកគេធ្វើមុខក្រញូវ តែនៅតែសើចជាមួយខ្ញុំ។', sample: true, status: 'published', tilt: -1.5 },
  { id: 'w4', author: 'បងប្រុស សុវណ្ណ', gameName: 'លេងបាល់តាមផ្លូវ', place: 'ផ្លូវដីក្នុងភូមិ', text: 'បាល់របស់យើងហែកហូរអស់ហើយ តែយើងនៅតែទាត់ដោយក្តីរីករាយ។ ម្ចាស់បាល់ជាអ្នកកំណត់ច្បាប់ជានិច្ច។', sample: true, status: 'published', tilt: 1.5 },
  { id: 'w5', author: 'អ្នកមីង បូផា', gameName: 'លេងកូនសត្វ', place: 'ខាងក្រោយផ្ទះ', text: 'ម្តាយមាន់ដើរនាំកូនប្រាំពីរក្បាល ហើយខ្ញុំដើរតាមក្រោយដូចជាម្តាយតូច។ ខ្ញុំដាក់ឈ្មោះឱ្យពួកវាទាំងអស់។', sample: true, status: 'published', tilt: -3 },
  { id: 'w6', author: 'អ្នកមីង ស្រីល័ក្ខ', gameName: 'បាយឡុកបាយឡ', place: 'ក្រោមផ្ទះ', friends: 'មិត្តស្រីជិតខាង', text: 'ខ្ញុំជាអ្នកធ្វើម្ហូបជានិច្ច។ មិត្តៗនាំគ្នាសរសើរថា ម្ហូបរបស់ខ្ញុំឆ្ងាញ់ជាងគេក្នុងភូមិ ទោះវាធ្វើពីស្លឹកឈើក៏ដោយ។', sample: true, status: 'published', tilt: 2 },
]
