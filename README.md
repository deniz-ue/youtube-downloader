# YouTube Video & Audio Downloader

A minimalist, monochrome YouTube media downloader built with **Next.js (App Router)**, **Tailwind CSS**, and **shadcn/ui**. Features a clean Liquid Glass interface, persistent light/dark theme switching, and serverless stream resolution ready for Vercel deployment.

## Features

- **Direct MP4 & MP3 Extraction:** Resolve video streams (`720p`, `360p`) and audio streams (`320kbps`, `128kbps`) cleanly.
- **Liquid Glass UI:** Translucent monochrome layers, subtle ambient SVG wave animations, and zero visual clutter.
- **Persistent Theme Support:** Defaults to Light Mode, remembers user preference via `next-themes`, and supports quick toggling with the `D` keyboard shortcut.
- **Serverless Architecture:** Lightweight `/api/download` proxy route keeps API credentials hidden on the server without storing media files on disk.
- **SEO Ready:** Configured with OpenGraph/Twitter metadata, `robots.ts`, and dynamic `sitemap.ts`.

## Tech Stack

- **Framework:** Next.js (App Router, TypeScript)
- **Styling:** Tailwind CSS, shadcn/ui, Lucide Icons
- **Theming:** `next-themes`
- **Media Provider:** RapidAPI (`YTStream - Download YouTube Videos` or compatible endpoint)
- **Deployment:** Vercel

## Getting Started

### 1. Install Dependencies

```bash
npm install

```

### 2. Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
RAPIDAPI_KEY="your_rapidapi_key_here"
RAPIDAPI_HOST="ytstream-download-youtube-videos.p.rapidapi.com"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"

```

### 3. Run the Development Server

```bash
npm run dev

```

Open [http://localhost:3000](http://localhost:3000) in your browser to test the application locally.

## Deployment on Vercel

### Option A: Deploy via Vercel CLI (No GitHub Required)

1. Log in and link the project:
```bash
npx vercel login
npx vercel

```


2. Add `RAPIDAPI_KEY`, `RAPIDAPI_HOST`, and `NEXT_PUBLIC_SITE_URL` in your Vercel Project Dashboard under **Settings -> Environment Variables**.
3. Deploy to production:
```bash
npx vercel --prod

```



### Option B: Deploy via GitHub

1. Push the project to a public or private GitHub repository (ensure `.env.local` is ignored by `.gitignore`).
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Configure the environment variables listed above and click **Deploy**.

## Project Structure

```text
├── app/
│   ├── api/download/route.ts   # Serverless RapidAPI stream resolver
│   ├── layout.tsx              # Root layout & ThemeProvider wrapper
│   ├── page.tsx                # Main landing page & SEO metadata
│   ├── robots.ts               # Search engine crawler rules
│   └── sitemap.ts              # Dynamic XML sitemap generator
├── components/
│   ├── media-downloader.tsx    # Format/quality selector & download form
│   ├── theme-provider.tsx      # Light-default theme state & 'D' hotkey
│   ├── theme-toggle.tsx        # Glass theme toggle button
│   └── ui/                     # shadcn/ui primitives
└── .env.local                  # Local API credentials (untracked)

```

## Disclaimer

This project is intended for personal archiving, educational purposes, and downloading royalty-free or user-owned content. Users are responsible for complying with YouTube's Terms of Service and applicable copyright regulations.
