import { Headphones, Pause, Play, Power } from 'lucide-react'
import { Reveal } from '../ui/Reveal'
import { useAudio } from '../../context/AudioContext'

export function WelcomeAudio() {
  const a = useAudio()
  const talking = a.narration.trackId === 'welcome' && a.narration.status === 'playing'
  const anyOn = a.experienceStarted
  return (
    <section className="relative z-10 mx-auto -mt-2 max-w-5xl px-4 sm:px-6" aria-labelledby="welcome-title">
      <Reveal>
        <div className="paper relative grid gap-6 p-6 sm:p-8 md:grid-cols-[auto_1fr_auto] md:items-center">
          <span className="flex h-20 w-20 items-center justify-center rounded-full border-[2.5px] border-brown bg-sky shadow-[4px_4px_0_0_var(--color-brown)]" aria-hidden="true">
            <Headphones className="h-10 w-10 text-ink" />
          </span>
          <div>
            <h2 id="welcome-title" className="text-2xl">បទពិសោធន៍សំឡេងស្វាគមន៍</h2>
            <p className="mt-1 leading-[1.9]">
              ចុចប៊ូតុងដើម្បីបើកតន្ត្រីទន់ៗ សំឡេងបក្សី និងខ្យល់ភូមិ ព្រមទាំងសារស្វាគមន៍ជាភាសាខ្មែរ។ យើងមិនចាក់សំឡេងដោយខ្លួនឯងទេ ហើយអ្នកអាចបិទបានគ្រប់ពេល។
            </p>
            <p className="mt-2 text-sm leading-[1.8] opacity-80">សារស្វាគមន៍អានដោយសំឡេង AI ភាសាខ្មែរ (មិនមែនមនុស្សពិតទេ)។</p>
          </div>
          {anyOn ? (
            <div className="flex flex-wrap gap-3">
              {a.narration.trackId === 'welcome' && a.narration.status !== 'idle' && a.narration.status !== 'unavailable' && (
                <button type="button" className="btn btn-sun" onClick={() => (talking ? a.pauseNarration() : a.resumeNarration())}>
                  {talking ? <Pause className="h-5 w-5" aria-hidden="true" /> : <Play className="h-5 w-5" aria-hidden="true" />}
                  {talking ? 'ផ្អាកសារស្វាគមន៍' : 'បន្តសារស្វាគមន៍'}
                </button>
              )}
              <button type="button" className="btn btn-paper" onClick={() => a.stopAll()}><Power className="h-5 w-5" aria-hidden="true" />បិទសំឡេង</button>
            </div>
          ) : (
            <button type="button" className="btn btn-coral text-lg" onClick={() => a.startExperience()}>
              <Play className="h-5 w-5" aria-hidden="true" />ចាប់ផ្តើមបទពិសោធន៍
            </button>
          )}
        </div>
      </Reveal>
    </section>
  )
}
