/** Light client-side guard for children's privacy. Real moderation must happen server-side. */
const PATTERNS: [RegExp, string][] = [
  [/[\w.+-]+@[\w-]+\.[\w.]+/, 'អាសយដ្ឋានអ៊ីមែល'],
  [/(?:\+?\d[\s-]?){8,}/, 'លេខទូរស័ព្ទ'],
  [/[០-៩]{8,}/, 'លេខទូរស័ព្ទ'],
  [/https?:\/\/|www\./i, 'តំណភ្ជាប់គេហទំព័រ'],
]

export function findPersonalInfo(...texts: (string | undefined)[]): string | null {
  const joined = texts.filter(Boolean).join(' ')
  for (const [re, label] of PATTERNS) if (re.test(joined)) return label
  return null
}
