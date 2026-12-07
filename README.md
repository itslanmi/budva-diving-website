# Budva Diving Center — Official One-Page Booking Website

Responsive one-page booking platform for **Budva Diving Center (Dive in Montenegro, Est. 1994)** built with **React**, **TypeScript**, and **Vite**, featuring modular content data, TrekkSoft booking modal integration, and a pluggable **Google Reviews API** architecture.

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite 6
- **Styling:** Semantic CSS with design tokens (`Montserrat` headings + `Inter` body)
- **Icons:** [Lucide](https://lucide.dev) via `lucide-react` (ISC). WhatsApp logo from [Simple Icons](https://simpleicons.org) (CC0)
- **Booking Integration:** Modular TrekkSoft modal & URL builder (`src/services/bookingService.ts`)
- **Reviews Integration:** Pluggable Google Places API (New) proxy (`api/reviews.ts`) + typed client adapter (`src/services/reviewsService.ts`) with static fallback
- **CI:** GitHub Actions workflow (`.github/workflows/ci.yml`) running TypeScript checks and production builds

## Project Structure

```text
budva-diving-website/
├── .github/
│   └── workflows/
│       └── ci.yml                 # CI pipeline (typecheck + build)
├── api/
│   └── reviews.ts                 # Serverless Google Places API proxy template
├── public/
│   ├── _headers                   # Cache rules (Netlify / Cloudflare Pages)
│   └── images/
│       ├── hero/                  # Hero background (1920 desktop + 900 mobile)
│       ├── activities/            # Web-optimized activity & PADI course photos
│       ├── brand/                 # Budva Diving Center logo & PADI 5-Star badge
│       └── dive-sites/            # Web-optimized Budva dive site photos
├── src/
│   ├── components/
│   │   ├── common/                # BookingModal, Carousel, Icons
│   │   ├── layout/                # TopTrustBar, Header, FooterSection
│   │   └── sections/              # Hero, Experiences, WhyUs, Reviews, DiveSites, FAQ
│   ├── data/                      # Structured site config, courses, dive sites, FAQ, fallback reviews
│   ├── hooks/                     # useGoogleReviews hook
│   ├── services/                  # reviewsService & bookingService
│   ├── styles/                    # tokens.css & global.css
│   └── types/                     # TypeScript interfaces
├── .env.example                   # Environment template for API & booking keys
├── index.html
├── LICENSE
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Editing content (no code knowledge needed)

| To change… | Edit this file |
| --- | --- |
| Phone, WhatsApp, email, address, hours, parking, map, hero image | `src/data/siteConfig.ts` (values marked `TODO` are placeholders to confirm) |
| Activity cards (text, price, badge, image, tabs) | `src/data/experiences.ts` |
| Dive sites (name, depth, license badges, image) | `src/data/diveSites.ts` |
| "Why Us" pillars | `src/data/trustPillars.ts` |
| FAQ | `src/data/faq.ts` |
| Reviews shown on the page | `src/data/fallbackReviews.ts` (currently sample text — replace with real reviews) |
| Colors, fonts, radius | `src/styles/tokens.css` |

Images: put web-sized JPGs (about 1200 px wide, under 200 KB) in `public/images/...` and reference them as `/images/...`.

Icons: don't type emojis into the text. Each detail line on an activity card is written as `{ icon: 'duration', label: '3 Hours' }`. The available icon names are `duration`, `schedule`, `boat`, `group`, `depth`, `certification`, `safety` and `bottom-time`, and the editor flags any other name. Set `starred: true` on a badge to put a star in front of it. The icons come from [Lucide](https://lucide.dev) (ISC licence), and the names are mapped to pictures in `src/components/common/Icons.tsx`.

## Hosting

`npm run build` creates a static `dist/` folder. Upload it to any static host (Netlify, Cloudflare Pages, Vercel, GitHub Pages, or plain cPanel/FTP). The site expects to live at the domain root (e.g. `https://book.budvadiving.com/`), not in a sub-folder.

## Hero video (optional)

The hero uses a light image by default so the page loads fast. The original 13 MB video is intentionally not used. To add a video:

- 1280×720 (720p), H.264 MP4, no audio track, 8–15 s seamless loop, 24–30 fps
- Target **1.5–3 MB** (about 1.5 Mbps); optionally also a WebM/AV1 version under 1.5 MB
- Example: `ffmpeg -i in.mp4 -vf scale=1280:-2 -an -c:v libx264 -crf 28 -preset slow -movflags +faststart hero.mp4`
- Put it in `public/video/hero.mp4` and set `VITE_HERO_VIDEO_URL=/video/hero.mp4`

It is only loaded on desktop-size screens, never in data-saver mode or with reduced-motion settings; phones keep the image.

## Getting Started

```bash
npm install
npm run dev
```

### Available Scripts

- `npm run dev` — Start local Vite development server
- `npm run typecheck` — Run strict TypeScript type-checking (`tsc -b --noEmit`)
- `npm run build` — Type-check and build production bundle into `dist/`
- `npm run preview` — Preview the production build locally

## Connecting Google Reviews API (Optional)

Out of the box, the Reviews section displays curated verified guest reviews from `src/data/fallbackReviews.ts` without requiring any API keys or network calls.

To enable live Google Reviews later (without exposing your API key in the browser):

1. Deploy with a serverless backend (e.g., Vercel, Netlify, or an Express endpoint) exposing `api/reviews.ts` at `/api/reviews`.
2. Set the server-side environment variables:
   - `GOOGLE_PLACES_API_KEY`
   - `GOOGLE_PLACE_ID`
3. Set the frontend environment variable in `.env`:
   - `VITE_REVIEWS_API_URL=/api/reviews`

## Connecting TrekkSoft Live Checkout (Optional)

Set `VITE_TREKKSOFT_MERCHANT_URL` in `.env` to redirect modal submissions directly to your live TrekkSoft checkout gateway. Each card's `trekksoftItemId` (in `src/data/experiences.ts`) must match the real TrekkSoft product ID. Until the URL is set the modal shows a preview message.

## Author & License

Published by **Milan Momcilovic ([@itslanmi](https://github.com/itslanmi))** under the [MIT License](./LICENSE).
