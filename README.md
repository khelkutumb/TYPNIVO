# Typnivo

A free, local-first typing practice and typing test platform for worldwide learners, with dedicated language and examination-practice routes for Indian students.

## Technology

- React 19, TypeScript, React Router 7 and Vite
- Tailwind CSS 4
- Vitest for unit tests
- Cloudflare Pages for static hosting and delivery
- Browser local storage for theme preference, typing history, personal records and exam-practice history

The core product does not require an application server, database, user account, Cloudflare Worker or object storage. Supabase authentication is not currently enabled. All typing exercises work without registration.

## Main experiences

- **Typing test:** timed typing sessions with language search, passage types, difficulty, optional exam simulation, a distraction-free focus mode and durations from 15 seconds to 10 minutes.
- **Typing practice:** an untimed workspace for language and exercise-based practice.
- **Lessons:** step-by-step typing guidance and exercises.
- **Games:** a short falling-words speed/accuracy game and an error drill based on characters missed in locally saved tests.
- **Exam practice:** independent school-subject practice plus CPCT- and SSC-oriented typing routes. These are simulations, not official examination software.
- **My progress:** local personal records, recent sessions, an SVG performance chart and JSON history export.
- **Support and information:** About, Contact, Help, FAQ, Report a Problem, Feedback, Privacy, Cookie Policy, Terms and Disclaimer.

## Project structure

- `src/pages` — route-level page components, loaded lazily
- `src/components` — reusable navigation, page introductions, route guides and recent-session UI
- `src/layouts` — shared site layout
- `src/hooks` — shared UI hooks such as theme preference
- `src/engine` — reserved for future UI-independent typing-engine extraction; current calculations remain in `src/lib/typing.ts`
- `src/lib` — typing calculations, content, SEO helpers, route tests and local product constants
- `src/data` — route registry and game content
- `site-routes.json` — source of truth for all public routes and their SEO text
- `public/_headers` — Cloudflare Pages security and browser-policy headers
- `scripts/prerender.mjs` — generates route-specific HTML and the production sitemap

## Local development

Requires Node.js 22.12 or newer.

```bash
npm install
npm run dev
npm run lint
npm run typecheck
npm test
npm run build
npm run preview
```

## Product and privacy principles

- Core practice and testing work without sign-in.
- Typing content is processed in the browser.
- Typing and exam history stay in the current browser's local storage and do not sync between devices.
- Users can export their local history from My Progress.
- Hindi, Japanese, Korean and other non-Latin input depends on the keyboard or IME configured on the user's device. Typnivo measures committed Unicode text.
- No advertising, leaderboard submissions or cloud-based user tracking are required for core functionality.
- CPCT, SSC and school-exam experiences are independent practice simulations, not official exam software.

## Deployment

Deploy the static `dist` output to Cloudflare Pages. The sitemap generator accepts an optional `SITE_URL` environment variable; the default public URL is `https://typnivo.pages.dev`. No Worker or R2 bucket is required for the current feature set.
