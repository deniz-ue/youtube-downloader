import { Metadata } from "next"
import Link from "next/link"
import { ThemeToggle } from "@/components/theme-toggle"
import { MediaDownloader } from "@/components/media-downloader"

function resolveMetadataBase(): URL {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    "https://youtube-downloadder.vercel.app/"

  const withProtocol = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`

  try {
    return new URL(withProtocol)
  } catch {
    return new URL("https://youtube-downloadder.vercel.app/")
  }
}

export const metadata: Metadata = {
  metadataBase: resolveMetadataBase(),
  title: "YouTube Video Downloader — Free MP4 & MP3 Download Online",
  description:
    "Download YouTube videos to MP4 and extract MP3 audio online for free. Fast video downloader supporting 720p, 360p, and high-bitrate audio links with zero clutter.",
  keywords: [
    "youtube video downloader",
    "youtube download",
    "download youtube video",
    "youtube to mp4",
    "youtube to mp3",
    "free video downloader",
    "online mp4 downloader",
    "online mp3 converter",
    "save youtube video",
    "youtube shorts download",
  ],
  openGraph: {
    title: "YouTube Video Downloader — Free MP4 & MP3 Download Online",
    description:
      "Download YouTube videos to MP4 and MP3 online quickly with clean direct stream links.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "YouTube Video Downloader — Free MP4 & MP3 Download",
    description:
      "Fast online YouTube video downloader and audio extractor for MP4 and MP3.",
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function Page() {
  return (
    <div className="relative flex min-h-svh flex-col justify-between overflow-hidden bg-background text-foreground transition-colors duration-300">
      <style>{`
        @keyframes kryne-drift-a {
          0% { transform: translate3d(0, 0, 0) rotate(-10deg) scale(1); }
          100% { transform: translate3d(4%, 3%, 0) rotate(-5deg) scale(1.07); }
        }
        @keyframes kryne-drift-b {
          0% { transform: translate3d(0, 0, 0) rotate(18deg) scale(1); }
          100% { transform: translate3d(-5%, -3%, 0) rotate(13deg) scale(1.06); }
        }
        @keyframes kryne-lines-a {
          0% { transform: translate3d(0, 0, 0) scale(1); }
          100% { transform: translate3d(-2%, 1.5%, 0) scale(1.03); }
        }
        @keyframes kryne-lines-b {
          0% { transform: translate3d(0, 0, 0) scale(1); }
          100% { transform: translate3d(2%, -1.5%, 0) scale(1.02); }
        }
        @media (prefers-reduced-motion: reduce) {
          .kryne-anim { animation: none !important; }
        }
      `}</style>

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden text-foreground"
      >
        <div
          style={{ animation: "kryne-drift-a 24s ease-in-out infinite alternate" }}
          className="kryne-anim absolute -top-[30%] -left-[20%] h-[65vh] w-[75vw] rounded-full bg-foreground/[0.045] blur-3xl will-change-transform"
        />
        <div
          style={{ animation: "kryne-drift-b 28s ease-in-out infinite alternate" }}
          className="kryne-anim absolute -bottom-[25%] -right-[20%] h-[70vh] w-[65vw] rounded-full bg-foreground/[0.045] blur-3xl will-change-transform"
        />

        <svg
          style={{ animation: "kryne-lines-a 20s ease-in-out infinite alternate" }}
          className="kryne-anim absolute inset-0 h-full w-full opacity-25 dark:opacity-20 will-change-transform"
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="fadeLineA" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0" />
              <stop offset="25%" stopColor="currentColor" stopOpacity="0.65" />
              <stop offset="50%" stopColor="currentColor" stopOpacity="1" />
              <stop offset="75%" stopColor="currentColor" stopOpacity="0.65" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="fadeLineB" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0" />
              <stop offset="50%" stopColor="currentColor" stopOpacity="0.75" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
            </linearGradient>
          </defs>

          <path
            d="M-160 700 C 220 460, 540 860, 920 540 C 1190 310, 1360 120, 1600 180"
            stroke="url(#fadeLineA)"
            strokeWidth="1.2"
          />
          <path
            d="M-160 728 C 230 488, 550 888, 930 568 C 1200 338, 1370 148, 1600 208"
            stroke="url(#fadeLineA)"
            strokeWidth="1"
            opacity="0.85"
          />
          <path
            d="M-160 756 C 240 516, 560 916, 940 596 C 1210 366, 1380 176, 1600 236"
            stroke="url(#fadeLineA)"
            strokeWidth="0.9"
            opacity="0.7"
          />
          <path
            d="M-160 784 C 250 544, 570 944, 950 624 C 1220 394, 1390 204, 1600 264"
            stroke="url(#fadeLineA)"
            strokeWidth="0.8"
            opacity="0.55"
          />
          <path
            d="M-160 812 C 260 572, 580 972, 960 652 C 1230 422, 1400 232, 1600 292"
            stroke="url(#fadeLineA)"
            strokeWidth="0.7"
            opacity="0.4"
          />
          <path
            d="M-160 840 C 270 600, 590 1000, 970 680 C 1240 450, 1410 260, 1600 320"
            stroke="url(#fadeLineA)"
            strokeWidth="0.6"
            opacity="0.25"
          />

          <path
            d="M-180 220 C 200 40, 580 430, 1000 210 C 1260 80, 1420 -20, 1620 60"
            stroke="url(#fadeLineB)"
            strokeWidth="1.1"
          />
          <path
            d="M-180 250 C 210 70, 590 460, 1010 240 C 1270 110, 1430 10, 1620 90"
            stroke="url(#fadeLineB)"
            strokeWidth="0.9"
            opacity="0.75"
          />
          <path
            d="M-180 280 C 220 100, 600 490, 1020 270 C 1280 140, 1440 40, 1620 120"
            stroke="url(#fadeLineB)"
            strokeWidth="0.8"
            opacity="0.55"
          />
          <path
            d="M-180 310 C 230 130, 610 520, 1030 300 C 1290 170, 1450 70, 1620 150"
            stroke="url(#fadeLineB)"
            strokeWidth="0.6"
            opacity="0.35"
          />
        </svg>

        <svg
          style={{ animation: "kryne-lines-b 26s ease-in-out infinite alternate" }}
          className="kryne-anim absolute inset-0 h-full w-full opacity-20 dark:opacity-15 will-change-transform"
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <line
            x1="-100"
            y1="920"
            x2="1540"
            y2="-20"
            stroke="url(#fadeLineA)"
            strokeWidth="0.7"
            opacity="0.5"
          />
          <line
            x1="-100"
            y1="960"
            x2="1540"
            y2="20"
            stroke="url(#fadeLineA)"
            strokeWidth="0.5"
            strokeDasharray="4 10"
            opacity="0.35"
          />
          <line
            x1="-100"
            y1="-40"
            x2="1540"
            y2="940"
            stroke="url(#fadeLineB)"
            strokeWidth="0.6"
            opacity="0.35"
          />
          <path
            d="M-120 520 C 360 390, 980 610, 1560 370"
            stroke="url(#fadeLineA)"
            strokeWidth="0.75"
            strokeDasharray="3 9"
            opacity="0.45"
          />
        </svg>

        <svg className="absolute inset-0 h-full w-full opacity-[0.035] mix-blend-overlay">
          <filter id="kryne-noise">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.8"
              numOctaves="3"
              stitchTiles="stitch"
            />
          </filter>
          <rect width="100%" height="100%" filter="url(#kryne-noise)" />
        </svg>
      </div>

      <header className="fixed inset-x-0 top-0 z-50">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -bottom-8 bg-gradient-to-b from-background/85 via-background/40 to-transparent backdrop-blur-xl [-webkit-mask-image:linear-gradient(to_bottom,black_45%,transparent_100%)] [mask-image:linear-gradient(to_bottom,black_45%,transparent_100%)]"
        />

        <nav
          aria-label="Primary"
          className="relative z-10 mx-auto flex w-full max-w-4xl items-center justify-between px-4 py-5 sm:px-6"
        >
          <Link href="/" className="text-sm font-bold tracking-tight">
            YT Download
          </Link>

          <div className="flex items-center gap-4 sm:gap-5 text-xs font-medium">
            <Link href="#tos" className="opacity-70 transition hover:opacity-100">
              ToS
            </Link>
            <Link href="#terms" className="opacity-70 transition hover:opacity-100">
              Terms
            </Link>
            <ThemeToggle />
          </div>
        </nav>
      </header>

      <main className="relative z-10 mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-4 pt-24 pb-16 text-center sm:px-6">
        <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight sm:text-6xl">
          YouTube Video Downloader
        </h1>

        <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
          Paste a YouTube link to download videos in{" "}
          <span className="font-medium text-foreground">MP4</span> or extract audio in{" "}
          <span className="font-medium text-foreground">MP3</span> format instantly.
        </p>

        <MediaDownloader />

        <p className="mt-3 max-w-sm text-[11px] leading-relaxed text-muted-foreground/80">
          Download personal or royalty-free YouTube video and audio files only. Read our{" "}
          <Link
            href="#terms"
            className="underline underline-offset-2 transition hover:text-foreground"
          >
            Terms of Use
          </Link>
          .
        </p>
      </main>

      <footer id="terms" className="relative z-10 w-full px-4 pb-5 sm:px-6 sm:pb-6">
        <div
          id="tos"
          className="mx-auto flex w-full max-w-4xl flex-col items-center justify-between gap-2 border-t border-foreground/10 pt-4 text-xs text-muted-foreground sm:flex-row"
        >
          <p>YouTube Video &amp; MP3 Download</p>

          <div className="flex items-center gap-5">
            <Link href="#tos" className="transition hover:text-foreground">
              ToS
            </Link>
            <Link href="#terms" className="transition hover:text-foreground">
              Terms
            </Link>
            <Link href="#privacy" className="transition hover:text-foreground">
              Privacy
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
