// ============================================================
// Gloria Music — Public JioSaavn wrapper + LrcLib + Genius
// Search/details/download: jiosavan-azure.vercel.app
// Lyrics: LrcLib synced + Genius fallback
// ============================================================

export interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  image: string;
  duration: number;
  previewUrl: string;
  permaUrl: string;
  language: string;
  year: string;
  downloadLinks: string[];
}

export interface SyncedLine {
  time: number;
  text: string;
}

export interface LyricsData {
  synced: SyncedLine[];
  plain: string;
  geniusUrl: string;
}

const SAAVN = "https://jiosavan-azure.vercel.app/api";

export async function searchSongs(query: string): Promise<Song[]> {
  const resp = await fetch(`${SAAVN}/search?query=${encodeURIComponent(query)}`, {
    signal: AbortSignal.timeout(15000),
  });
  if (!resp.ok) throw new Error("JioSaavn search failed");
  const data = await resp.json();

  const top = data?.data?.topQuery?.results || [];
  const songs = data?.data?.songs?.results || [];
  const merged = [...top, ...songs];

  const seen = new Set<string>();
  const unique = merged.filter((s: any) => {
    if (!s?.id) return false;
    if (seen.has(s.id)) return false;
    seen.add(s.id);
    return true;
  });

  if (!unique.length) throw new Error("No songs found");

  return unique.slice(0, 20).map((s: any) => ({
    id: s.id,
    title: clean(s.title || s.name || ""),
    artist: clean(s.primaryArtists || s.singers || s.description || ""),
    album: clean(s.album || ""),
    image: pickImage(s.image),
    duration: Number(s.duration) || 0,
    previewUrl: "", // filled on detail fetch
    permaUrl: s.url || "",
    language: s.language || "",
    year: s.year || "",
    downloadLinks: [],
  }));
}

export async function fetchSongDetails(id: string): Promise<Partial<Song>> {
  const resp = await fetch(`${SAAVN}/songs/${id}`, {
    signal: AbortSignal.timeout(15000),
  });
  if (!resp.ok) throw new Error("Failed to load song details");
  const json = await resp.json();
  const raw = Array.isArray(json?.data) ? json.data[0] : json?.data;
  if (!raw) throw new Error("Song details unavailable");

  // Try multiple possible field names depending on wrapper version
  const links =
    raw.downloadLinks ||
    raw.download_links ||
    raw.downloadUrl ||
    raw.download_url ||
    raw.download_links_320 ||
    [];

  const normalizedLinks: string[] = Array.isArray(links)
    ? links
        .map((l: any) =>
          typeof l === "string"
            ? l
            : l?.url || l?.link || l?.downloadUrl || l?.download_url || l?.downloadLink || "",
        )
        .filter(Boolean)
    : [];

  const directMediaUrl =
    raw.media_url ||
    raw.mediaUrl ||
    raw.url ||
    raw.song_download_url ||
    "";

  const previewUrl =
    directMediaUrl ||
    raw.media_preview_url ||
    raw.mediaPreviewUrl ||
    raw.vlink ||
    normalizedLinks[0] ||
    "";

  return {
    title: clean(raw.song || raw.title || raw.name || ""),
    artist: clean(raw.primary_artists || raw.primaryArtists || raw.singers || ""),
    album: clean(raw.album || raw.album_name || raw.albumName || ""),
    image: pickImage(raw.image || raw.image_url || raw.imageUrl),
    duration: Number(raw.duration) || 0,
    previewUrl,
    permaUrl: raw.perma_url || raw.url || "",
    language: raw.language || "",
    year: raw.year || "",
    downloadLinks: normalizedLinks,
  };
}

export async function fetchLyrics(title: string, artist: string): Promise<LyricsData | null> {
  const geniusUrl = `https://genius.com/search?q=${encodeURIComponent(`${title} ${artist}`)}`;
  try {
    const r = await fetch(
      `https://lrclib.net/api/search?track_name=${encodeURIComponent(title)}&artist_name=${encodeURIComponent(artist)}`,
      { signal: AbortSignal.timeout(8000) },
    );
    if (!r.ok) return { synced: [], plain: "", geniusUrl };
    const arr = await r.json();
    if (!arr?.length) return { synced: [], plain: "", geniusUrl };
    return {
      synced: parseLrc(arr[0].syncedLyrics || ""),
      plain: arr[0].plainLyrics || "",
      geniusUrl,
    };
  } catch {
    return { synced: [], plain: "", geniusUrl };
  }
}

function parseLrc(lrc: string): SyncedLine[] {
  if (!lrc) return [];
  return lrc.split("\n").map((line) => {
    const m = line.match(/^\[(\d{2}):(\d{2})\.(\d{2,3})\]\s?(.*)/);
    if (!m) return null;
    return {
      time: parseInt(m[1]) * 60 + parseInt(m[2]) + parseInt(m[3]) / (m[3].length === 3 ? 1000 : 100),
      text: m[4],
    };
  }).filter(Boolean) as SyncedLine[];
}

function clean(str: string): string {
  const el = document.createElement("div");
  el.innerHTML = str;
  return el.textContent || el.innerText || str;
}

function pickImage(image: any): string {
  if (!image) return "";
  if (typeof image === "string") return image.replace("150x150", "500x500").replace("50x50", "500x500");
  if (Array.isArray(image)) {
    return image.find((i: any) => i.quality === "500x500")?.url || image.find((i: any) => i.quality === "150x150")?.url || image[0]?.url || "";
  }
  return image["500x500"] || image["150x150"] || "";
}

export function formatDuration(s: number): string {
  if (!s) return "0:00";
  return `${Math.floor(s / 60)}:${String(Math.floor(s) % 60).padStart(2, "0")}`;
}

export function bestDownloadLink(links: string[]): string {
  if (!links.length) return "";
  return links[links.length - 1] || links[0];
}
