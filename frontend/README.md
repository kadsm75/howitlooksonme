# How It Looks On Me

AI-powered virtual try-on app. Upload a photo of yourself and a garment, and see how it looks on you.

## Prerequisites

- **Node.js** (v18+)
- **n8n** running locally on port 5678 with a webhook workflow configured to accept two images and return a try-on result image

## Getting Started

```bash
# Install dependencies
npm install

# Create your environment file
cp .env.example .env
# Edit .env and set VITE_WEBHOOK_PATH to your n8n webhook path

# Start the dev server
npm run dev
```

The app will be available at **http://localhost:5173**.

## Environment Variables

| Variable | Description | Example |
|---|---|---|
| `VITE_WEBHOOK_PATH` | n8n webhook endpoint path (no leading slash) | `webhook/7d95519c-f46f-44af-aa3d-c8f95e215a8a` |

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build locally |

## Tech Stack

- **React 19** with TypeScript
- **Vite 6** (dev server + bundler)
- **Tailwind CSS v4** (via `@tailwindcss/vite` plugin)
- **n8n** webhook for AI try-on processing

## How It Works

1. Upload a person photo (your photo)
2. Upload a garment photo (the clothing item)
3. Click **Generate** to send both images to the n8n webhook
4. The AI processes the images and returns a composite result
5. View and download the generated look

## Project Structure

```
src/
  App.tsx                  # Root component, owns all app state
  constants.ts             # API endpoint and file validation constants
  types.ts                 # Shared TypeScript types
  services/
    api.ts                 # generateLook() — POST images to n8n webhook
  hooks/
    useImageUpload.ts      # Drag-and-drop + click-to-upload hook
  components/
    layout/                # Page chrome (header, nav, hero)
    studio/                # Interactive workspace (upload cards, result, generate button)
```
