/**
 * Fetch songs from public APIs (no backend required).
 * Prefers Audius API for full-length tracks; falls back to iTunes (30s previews).
 */

const AUDIUS_BASE = "https://api.audius.co";
const ITUNES_BASE = "https://itunes.apple.com/search";

function formatDurationFromSeconds(seconds) {
  if (!seconds || seconds <= 0) return "0:00";
  const m = Math.floor(Number(seconds) / 60);
  const s = Math.floor(Number(seconds) % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function formatDurationFromMs(ms) {
  if (!ms || ms <= 0) return "0:00";
  const totalSeconds = Math.floor(ms / 1000);
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function mapAudiusTrack(track) {
  const durationSec = track.duration || 0;
  return {
    id: `audius-${track.id}`,
    _id: `audius-${track.id}`,
    name: track.title || "Unknown",
    artist_name: track.user?.name || "Unknown",
    releasedate: track.release_date ? track.release_date.slice(0, 10) : "",
    duration: formatDurationFromSeconds(durationSec),
    durationSeconds: durationSec,
    cover: track.artwork?.["480x480"] || track.artwork?.["150x150"] || "",
    audioUrl: `${AUDIUS_BASE}/v1/tracks/${track.id}/stream`,
  };
}

function mapItunesTrack(track, index) {
  const durationMs = track.trackTimeMillis || 0;
  const durationSeconds = Math.floor(durationMs / 1000);
  return {
    id: `itunes-${track.trackId || index}`,
    _id: `itunes-${track.trackId || index}`,
    name: track.trackName || "Unknown",
    artist_name: track.artistName || "Unknown",
    releasedate: track.releaseDate ? track.releaseDate.slice(0, 10) : "",
    duration: formatDurationFromMs(durationMs),
    durationSeconds,
    cover: track.artworkUrl100?.replace("100x100", "300x300") || "",
    audioUrl: track.previewUrl || "",
  };
}

async function fetchFromAudius(search, limit) {
  const url = new URL(`${AUDIUS_BASE}/v1/tracks/search`);
  url.searchParams.set("query", search);
  url.searchParams.set("limit", String(Math.min(limit, 50)));
  const res = await fetch(url.toString());
  if (!res.ok) return null;
  const data = await res.json();
  const list = data.data || [];
  if (list.length === 0 && (search === "music" || !search)) {
    const trendUrl = `${AUDIUS_BASE}/v1/tracks/trending?limit=${limit}`;
    const trendRes = await fetch(trendUrl);
    if (!trendRes.ok) return null;
    const trendData = await trendRes.json();
    return (trendData.data || []).map(mapAudiusTrack);
  }
  return list.map(mapAudiusTrack);
}

async function fetchFromItunes(search, limit) {
  const url = new URL(ITUNES_BASE);
  url.searchParams.set("term", search);
  url.searchParams.set("media", "music");
  url.searchParams.set("limit", String(Math.min(limit, 50)));
  const res = await fetch(url.toString());
  if (!res.ok) throw new Error("Failed to fetch songs");
  const data = await res.json();
  return (data.results || []).filter((t) => t.previewUrl).map(mapItunesTrack);
}

/**
 * Fetch songs: try Audius (full-length) first, then iTunes (30s previews).
 * @param {Object} params - { search: string (optional), limit: number (default 25) }
 * @returns {Promise<{ songs: Array }>}
 */
export async function fetchSongsFromPublicApi(params = {}) {
  const { search = "music", limit = 25 } = params;
  const term = (search || "music").trim() || "music";

  try {
    const audiusSongs = await fetchFromAudius(term, limit);
    if (audiusSongs && audiusSongs.length > 0) {
      return { songs: audiusSongs };
    }
  } catch (_) {}

  const itunesSongs = await fetchFromItunes(term, limit);
  return { songs: itunesSongs };
}
