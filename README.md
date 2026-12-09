# កាលនៅក្មេង — Our Cambodian Childhood

An interactive, Khmer-first memory book of traditional Cambodian children's games.
React + Vite + TypeScript, Tailwind CSS v4, Framer Motion, React Router, Lucide icons. No backend yet.

## Install & run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the build
```

Requires Node 20+. Fonts (Kantumruy Pro, Nunito) load from Google Fonts; system fallbacks are set.

## Routes

| Path | Page |
|---|---|
| `/` | Home: hero, welcome audio, game discovery, popular games, stories, day timeline, "តើអ្នកចាំបានប៉ុន្មាន?", community memories |
| `/games` | Library: search, category filters, featured games (`?q=`, `?cat=`) |
| `/games/:id` | Immersive story page: narration player, story, how to play, rules, memories, related games |
| `/stories` | Story index |
| `/memories` | Memory wall + submission form (`#share`) |
| `/quiz` | Memory quiz with points, streaks and a result screen |
| `/about` | Purpose, honesty notes |

## Structure

```
src/
  types/        interfaces: Game, Story, AudioConfig, MemoryEntry, QuizQuestion…
  data/         all mock content + audioConfig.ts (kept out of the UI)
  services/     api.ts — async data layer (swap for Laravel here)
  context/      AudioContext — three independent channels + saved preferences
  audio/        synth.ts (generated music/ambience), narration.ts (file or Khmer TTS)
  components/   layout, audio, games, memories, home, illustrations (inline SVG art), ui
  pages/        route components
```

All illustrations are inline SVG React components, so there are no image URLs that can break.

## Audio

Three channels, each with its own play/pause, volume and mute. Narration also has seek and speed (0.75–1.5×).
Preferences persist in `localStorage`. **Nothing plays until the user clicks.**

**Narration is AI-generated, not human.** Each story has an MP3 in `public/audio/` made with Microsoft's neural Khmer voice (`km-KH-SreymomNeural`); the ice-cream story uses several prosody settings for the children, Mom and the seller. The UI labels it as AI voice. No real human recordings, and no real recordings of the ice-cream seller's call, footsteps or children playing, ship with the project.

- **Music / ambience** use a small generated WebAudio soundscape (pentatonic plucks; wind + birds) unless you set a real file. The seller's call is deliberately *not* synthesised, because it would be an invented sound presented as authentic.
- If an `mp3` is removed from the config, narration falls back to the browser's Khmer voice when the device has one.

Replace a voice with a real recording: put files in `public/audio/` and set `src` in [`src/data/audioConfig.ts`](src/data/audioConfig.ts), e.g. `'rubber-jump': { src: '/audio/rubber-jump.mp3' }`.

## Replacing sample content

Every story, rule set and memory is **illustrative**, labelled as such in the UI, and not verified Cambodian history.
The rules for លោតអន្ទាក់, បាយឡុកបាយឡ and ឈូស in particular are placeholders and must be checked by people who actually played them. Edit `src/data/*.ts`.

## Future Laravel API

`src/services/api.ts` already returns promises. Set `VITE_API_BASE_URL` (see `.env.example`) and replace each mock body with `http('/games')` etc. Suggested endpoints are listed at the top of that file.

## Safety & moderation

- Submitted memories are stored on the visitor's device only, shown as "កំពុងរង់ចាំត្រួតពិនិត្យ" (pending).
- The form blocks obvious emails, phone numbers and links (`src/lib/safety.ts`). This is a courtesy check only; **real moderation must run server-side** before any story, photo or voice clip is public.
- Photos are downscaled in the browser; voice clips are not persisted until a backend exists.

## Accessibility

Skip link, keyboard-operable nav/tabs/players, visible focus rings, labelled audio controls, `aria-live` feedback in the quiz, and `prefers-reduced-motion` respected (Framer Motion `reducedMotion="user"` + CSS).
