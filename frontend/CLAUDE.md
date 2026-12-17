# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- **Dev server:** `npm run dev` (Vite, serves at http://localhost:5173)
- **Type-check:** `npx tsc -b`
- **Production build:** `npm run build` (runs tsc then vite build, outputs to `dist/`)
- **Preview prod build:** `npm run preview`

No test framework is configured yet.

## Environment

The app requires a `.env` file (see `.env.example`). The key variable is `VITE_WEBHOOK_PATH` — the n8n webhook path (without leading slash). The Vite dev server will refuse to start if this is missing.

n8n must be running locally on port 5678 for the API proxy to work. Without it, generate requests will fail with "failed to fetch".

## Architecture

Single-page AI Virtual Try-On app: users upload a person photo and a garment photo, POST them to an n8n webhook, and display the returned image.

### State & Data Flow

All app state lives in `App.tsx` via `useState` hooks — no Context or external state library. `App.tsx` owns `image1`, `image2`, `resultUrl`, `status` (idle/loading/success/error), and `errorMessage`, passing them down as props.

### API Integration

`src/services/api.ts` — single `generateLook()` function that POSTs `multipart/form-data` to the n8n webhook. The webhook URL is proxied: requests to `/api/generate` are forwarded to `http://localhost:5678/{VITE_WEBHOOK_PATH}` via the Vite dev server proxy configured in `vite.config.ts`. The endpoint constant is in `src/constants.ts`.

The n8n webhook returns a binary image blob. The API has a 90-second `AbortController` timeout.

### Custom Hook

`src/hooks/useImageUpload.ts` — reusable hook for drag-and-drop + click-to-upload. Manages preview URLs via `URL.createObjectURL`/`revokeObjectURL`, drag state with an enter/leave counter to prevent child-element flicker, and syncs with parent file state (so external resets clear the preview).

### Component Organization

- `components/layout/` — static/presentational page chrome (UtilityStrip, MainHeader, SubNav, HeroStrip)
- `components/studio/` — interactive workspace (UploadCard, ResultCard, GenerateButton, Workspace grid)

Both upload cards use the same `UploadCard` component with different labels/callbacks.

## Styling

- **Tailwind CSS v4** via the `@tailwindcss/vite` plugin — no PostCSS config file needed
- Custom theme tokens defined in `src/index.css` under `@theme` (brand colors, fonts)
- Google Fonts loaded in `index.html`: Playfair Display (serif headlines) + Inter (sans-serif UI)
- Icons are inline SVGs with 1.5px stroke weight — no icon library
