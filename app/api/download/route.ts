import { NextRequest, NextResponse } from "next/server"

const DEFAULT_HOST = "ytstream-download-youtube-videos.p.rapidapi.com"

const ALLOWED_HOSTS = new Set([
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
  "youtu.be",
  "music.youtube.com",
])

function extractVideoId(raw: string): string | null {
  try {
    const parsed = new URL(raw)
    const host = parsed.hostname.toLowerCase()
    if (!ALLOWED_HOSTS.has(host)) return null

    if (host === "youtu.be") {
      return parsed.pathname.slice(1).split("/")[0] || null
    }
    if (parsed.pathname.startsWith("/shorts/")) {
      return parsed.pathname.split("/")[2] || null
    }
    return parsed.searchParams.get("v")
  } catch {
    return null
  }
}

function normalizeHost(rawHost?: string): string {
  if (!rawHost) return DEFAULT_HOST
  const cleaned = rawHost
    .trim()
    .replace(/^https?:\/\//i, "")
    .replace(/\/+$/, "")
  return cleaned || DEFAULT_HOST
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const url = typeof body.url === "string" ? body.url.trim() : ""
    const format = body.format === "mp3" ? "mp3" : "mp4"
    const quality = typeof body.quality === "string" ? body.quality : "720"

    const videoId = extractVideoId(url)
    if (!videoId) {
      return NextResponse.json(
        { error: "Please enter a valid YouTube video URL." },
        { status: 400 }
      )
    }

    const apiKey = process.env.RAPIDAPI_KEY?.trim()
    const apiHost = normalizeHost(process.env.RAPIDAPI_HOST)

    if (!apiKey) {
      console.error("[/api/download] Missing RAPIDAPI_KEY")
      return NextResponse.json(
        { error: "API key is missing in .env.local." },
        { status: 500 }
      )
    }

    const endpoint = `https://${apiHost}/dl?id=${encodeURIComponent(videoId)}`
    const res = await fetch(endpoint, {
      method: "GET",
      headers: {
        "x-rapidapi-key": apiKey,
        "x-rapidapi-host": apiHost,
      },
    })

    const rawText = await res.text()
    let data: Record<string, unknown> | null = null

    try {
      data = JSON.parse(rawText) as Record<string, unknown>
    } catch {
      console.error(
        "[/api/download] Non-JSON response:",
        res.status,
        rawText.slice(0, 400)
      )
      return NextResponse.json(
        { error: `Upstream returned non-JSON (${res.status}).` },
        { status: 502 }
      )
    }

    if (!res.ok || !data || data.status === "fail") {
      console.error("[/api/download] Upstream error:", res.status, data)
      const msg =
        (typeof data?.error === "string" && data.error) ||
        (typeof data?.message === "string" && data.message) ||
        (typeof data?.msg === "string" && data.msg) ||
        `Upstream media service failed (${res.status}).`

      return NextResponse.json({ error: msg }, { status: 502 })
    }

    let directUrl: string | undefined =
      (typeof data.link === "string" && data.link) ||
      (typeof data.url === "string" && data.url) ||
      (typeof data.dlink === "string" && data.dlink) ||
      undefined

    const formats = Array.isArray(data.formats)
      ? (data.formats as Array<{ qualityLabel?: string; url?: string }>)
      : []

    if (!directUrl && formats.length > 0 && format === "mp4") {
      const matched =
        formats.find((f) => f.qualityLabel?.includes(quality) && f.url) ||
        formats.find((f) => Boolean(f.url))
      directUrl = matched?.url
    }

    const adaptiveFormats = Array.isArray(data.adaptiveFormats)
      ? (data.adaptiveFormats as Array<{ mimeType?: string; url?: string }>)
      : []

    if (!directUrl && format === "mp3" && adaptiveFormats.length > 0) {
      const audioStream = adaptiveFormats.find(
        (f) => f.mimeType?.startsWith("audio/") && f.url
      )
      directUrl = audioStream?.url
    }

    if (!directUrl) {
      console.error("[/api/download] No directUrl found. Keys:", Object.keys(data))
      return NextResponse.json(
        { error: "Could not resolve a direct stream for this video." },
        { status: 502 }
      )
    }

    const rawTitle = typeof data.title === "string" ? data.title : ""
    const safeTitle =
      rawTitle
        .replace(/[^\w\s-]/g, "")
        .trim()
        .replace(/\s+/g, "-")
        .slice(0, 70) || `kryne-${videoId}`

    return NextResponse.json({
      downloadUrl: directUrl,
      filename: `${safeTitle}.${format}`,
    })
  } catch (err) {
    console.error("[/api/download] Unhandled error:", err)
    return NextResponse.json(
      { error: "Service temporarily unavailable." },
      { status: 500 }
    )
  }
}