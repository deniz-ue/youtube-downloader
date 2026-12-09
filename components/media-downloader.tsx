"use client"

import { useState } from "react"
import { Download, Loader2, Music, Video } from "lucide-react"
import { Button } from "@/components/ui/button"

const liquidGlassButton =
  "relative h-auto overflow-hidden rounded-full border border-foreground/15 bg-gradient-to-b from-foreground/15 via-foreground/5 to-transparent text-sm font-medium text-foreground shadow-[inset_0_1px_0_0_rgba(255,255,255,0.45)] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.3)] backdrop-blur-xl transition duration-300 hover:border-foreground/30 hover:bg-transparent hover:from-foreground/20 hover:via-foreground/10 active:from-foreground/25 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"

export function MediaDownloader() {
  const [url, setUrl] = useState("")
  const [format, setFormat] = useState<"mp4" | "mp3">("mp4")
  const [quality, setQuality] = useState("720")
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState<string | null>(null)

  const handleFormatChange = (nextFormat: "mp4" | "mp3") => {
    setFormat(nextFormat)
    setQuality(nextFormat === "mp4" ? "720" : "320")
    setStatus(null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!url.trim() || loading) return

    setLoading(true)
    setStatus("Resolving direct stream...")

    try {
      const res = await fetch("/api/download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, format, quality }),
      })

      const data = await res.json().catch(() => null)

      if (!res.ok || !data?.downloadUrl) {
        throw new Error(data?.error || "Download failed.")
      }

      const a = document.createElement("a")
      a.href = data.downloadUrl
      a.download = data.filename || `youtube-media.${format}`
      a.target = "_blank"
      a.rel = "noopener noreferrer"
      document.body.appendChild(a)
      a.click()
      a.remove()

      setStatus("Stream ready. Download started.")
      setUrl("")
    } catch (err) {
      setStatus(err instanceof Error ? err.message : "Something went wrong.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mt-8 flex w-full max-w-lg flex-col items-center">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <div className="inline-flex items-center rounded-full border border-foreground/15 bg-background/45 p-1 backdrop-blur-xl transition-colors duration-300">
          <button
            type="button"
            onClick={() => handleFormatChange("mp4")}
            className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition duration-300 cursor-pointer ${
              format === "mp4"
                ? "bg-foreground/15 text-foreground shadow-[inset_0_1px_0_0_rgba(255,255,255,0.3)]"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Video className="h-3.5 w-3.5" />
            MP4
          </button>
          <button
            type="button"
            onClick={() => handleFormatChange("mp3")}
            className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition duration-300 cursor-pointer ${
              format === "mp3"
                ? "bg-foreground/15 text-foreground shadow-[inset_0_1px_0_0_rgba(255,255,255,0.3)]"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Music className="h-3.5 w-3.5" />
            MP3
          </button>
        </div>

        <div className="inline-flex items-center rounded-full border border-foreground/15 bg-background/45 p-1 backdrop-blur-xl transition-colors duration-300">
          {(format === "mp4"
            ? [
                { label: "720p", value: "720" },
                { label: "360p", value: "360" },
              ]
            : [
                { label: "320kbps", value: "320" },
                { label: "128kbps", value: "128" },
              ]
          ).map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setQuality(opt.value)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition duration-300 cursor-pointer ${
                quality === opt.value
                  ? "bg-foreground/15 text-foreground shadow-[inset_0_1px_0_0_rgba(255,255,255,0.3)]"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-3.5 flex w-full flex-col gap-2.5 transition-colors duration-300 sm:flex-row sm:items-center sm:rounded-full sm:border sm:border-foreground/15 sm:bg-background/45 sm:p-1.5 sm:backdrop-blur-xl"
      >
        <input
          type="url"
          name="url"
          required
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          disabled={loading}
          placeholder="https://youtube.com/watch?v=..."
          className="min-w-0 flex-1 rounded-full border border-foreground/15 bg-background/45 px-5 py-3 text-base text-foreground transition-colors duration-300 placeholder:text-muted-foreground focus:outline-none disabled:opacity-50 sm:border-0 sm:bg-transparent sm:py-2 sm:text-sm"
        />

        <Button
          type="submit"
          variant="ghost"
          disabled={loading}
          className={`${liquidGlassButton} shrink-0 px-7 py-3 sm:py-2.5`}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 top-0 h-[1px] bg-gradient-to-r from-transparent via-foreground/40 to-transparent"
          />
          <span className="relative z-10 flex items-center justify-center gap-2">
            {loading ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                <span>Preparing</span>
              </>
            ) : (
              <>
                <Download className="h-3.5 w-3.5" />
                <span>Download {format.toUpperCase()}</span>
              </>
            )}
          </span>
        </Button>
      </form>

      {status && (
        <p
          role="status"
          aria-live="polite"
          className="mt-3 text-xs font-medium text-foreground/85"
        >
          {status}
        </p>
      )}
    </div>
  )
}