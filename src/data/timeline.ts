import type { TimelineStop } from '../types'

/** A day in a village childhood. Illustrative sequence, not documented history. */
export const timeline: TimelineStop[] = [
  { id: 'morning', time: 'ព្រឹកព្រលឹម', icon: 'sunrise', title: 'សំឡេងមាន់រងាវ', text: 'ក្លិនបាយក្តៅៗ ក្លិនផ្សែងអុស និងសំឡេងមាន់រងាវប្រាប់ថ្ងៃថ្មីចាប់ផ្តើម។ ក្មេងៗលេងជាមួយកូនសត្វមុនទៅសាលា។', gameIds: ['animals'] },
  { id: 'school', time: 'មុនចូលរៀន', icon: 'school', title: 'ទីធ្លាសាលារៀន', text: 'មុនកណ្តឹងសាលាបន្លឺ យើងលេងគប់ឃ្លីជាមួយមិត្តតិចតួច រួចរត់ចូលជួរនៅពេលឮសំឡេងគ្រូ។', gameIds: ['marbles'] },
  { id: 'noon', time: 'រសៀលក្តៅ', icon: 'sun', title: 'ក្រោមម្លប់ដើមឈើ', text: 'ពេលមនុស្សធំដេកសម្រាក ក្មេងៗលួចទៅលេងបាយឡុកបាយឡ ឬលោតអន្ទាក់ក្រោមម្លប់ដើមស្វាយ។', gameIds: ['play-cook', 'trap-hop'] },
  { id: 'afternoon', time: 'ល្ងាចព្រះអាទិត្យទន់', icon: 'sunset', title: 'ម៉ោងនៃការលេងឱ្យអស់ចិត្ត', text: 'ពេលពន្លឺទន់ជាងមុន ក្មេងៗចេញមកពេញផ្លូវ លោតកៅស៊ូ ទាត់បាល់ និងលេងបិទពួនរហូតដល់ថ្ងៃលិច។', gameIds: ['rubber-jump', 'street-ball', 'ice-cream'] },
  { id: 'night', time: 'ពេលយប់', icon: 'moon', title: 'រឿងនិទានមុនដេក', text: 'ក្រោយញ៉ាំបាយ ក្មេងៗអង្គុយស្តាប់យាយតាប្រាប់រឿងនិទាន ហើយងងុយដេកក្រោមពន្លឺចង្កៀង។', gameIds: ['slide-sandal'] },
]
