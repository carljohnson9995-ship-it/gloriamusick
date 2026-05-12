import { useState, useRef, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import {
  Search, Download, Music, Loader2, AlertCircle, X, Play, Pause,
  Clock, Mic2, ArrowLeft, Maximize2, ChevronDown, ExternalLink,
} from "lucide-react";
import { searchSongs, fetchSongDetails, fetchLyrics, formatDuration, bestDownloadLink, type Song, type LyricsData } from "../lib/api";

type Page = "search" | "results" | "player";

const trending = [
  { title: "Blinding Lights", artist: "The Weeknd", img: "https://c.saavncdn.com/679/Blinding-Lights-English-2019-20200107004641-500x500.jpg" },
  { title: "Shape of You", artist: "Ed Sheeran", img: "https://c.saavncdn.com/286/Shape-of-You-English-2017-20170306032030-500x500.jpg" },
  { title: "Faded", artist: "Alan Walker", img: "https://c.saavncdn.com/981/Faded-English-2015-20260508161540-500x500.jpg" },
  { title: "Let Me Love You", artist: "DJ Snake", img: "https://c.saavncdn.com/273/Encore-English-2016-20190419221937-500x500.jpg" },
  { title: "Senorita", artist: "Shawn Mendes", img: "https://c.saavncdn.com/518/Senorita-English-2019-20190620194230-500x500.jpg" },
  { title: "Believer", artist: "Imagine Dragons", img: "https://c.saavncdn.com/248/Evolve-English-2017-20180716230950-500x500.jpg" },
  { title: "Starboy", artist: "The Weeknd", img: "https://c.saavncdn.com/344/Starboy-English-2016-20190621042822-500x500.jpg" },
  { title: "Tum Hi Ho", artist: "Arijit Singh", img: "https://c.saavncdn.com/430/Aashiqui-2-Hindi-2013-500x500.jpg" },
];

const topAlbums = [
  { title: "After Hours", artist: "The Weeknd", img: "https://c.saavncdn.com/679/Blinding-Lights-English-2019-20200107004641-500x500.jpg" },
  { title: "÷ (Divide)", artist: "Ed Sheeran", img: "https://c.saavncdn.com/286/Shape-of-You-English-2017-20170306032030-500x500.jpg" },
  { title: "Evolve", artist: "Imagine Dragons", img: "https://c.saavncdn.com/248/Evolve-English-2017-20180716230950-500x500.jpg" },
  { title: "Encore", artist: "DJ Snake", img: "https://c.saavncdn.com/273/Encore-English-2016-20190419221937-500x500.jpg" },
];

export default function Converter() {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState<Page>("search");
  const [results, setResults] = useState<Song[]>([]);
  const [song, setSong] = useState<Song | null>(null);
  const [lyrics, setLyrics] = useState<LyricsData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [playing, setPlaying] = useState(false);
  const [ct, setCt] = useState(0);
  const [dur, setDur] = useState(0);
  const [fs, setFs] = useState(false);
  const [fsLyr, setFsLyr] = useState(false);
  const [tsX, setTsX] = useState(0);
  const [tsY, setTsY] = useState(0);
  const aRef = useRef<HTMLAudioElement | null>(null);
  const tRef = useRef<number>(0);
  const lRef = useRef<HTMLDivElement>(null);

  useEffect(() => () => { aRef.current?.pause(); cancelAnimationFrame(tRef.current); }, []);
  const tick = useCallback(() => { if (aRef.current && !aRef.current.paused) { setCt(aRef.current.currentTime); tRef.current = requestAnimationFrame(tick); } }, []);

  const doSearch = async () => {
    if (!query.trim()) { setError("Type a song name"); return; }
    setError(""); setLoading(true); aRef.current?.pause(); setPlaying(false);
    try { setResults(await searchSongs(query.trim())); setPage("results"); }
    catch (e: any) { setError(e.message); }
    setLoading(false);
  };

  const doSelect = async (s: Song) => {
    setError(""); setLyrics(null); setSong(null); aRef.current?.pause();
    setPlaying(false); setCt(0); setDur(0); setLoading(true);
    try {
      const details = await fetchSongDetails(s.id);
      const merged: Song = { ...s, ...details };
      setSong(merged); setPage("player");
      const url = bestDownloadLink(merged.downloadLinks) || merged.previewUrl;
      if (url) playUrl(url);
      fetchLyrics(merged.title, merged.artist).then(l => setLyrics(l)).catch(() => {});
    } catch (e: any) { setError(e.message); }
    setLoading(false);
  };

  const playUrl = (url: string) => {
    aRef.current?.pause(); cancelAnimationFrame(tRef.current);
    const a = new Audio(url);
    a.onloadedmetadata = () => setDur(a.duration);
    a.onplay = () => { setPlaying(true); tRef.current = requestAnimationFrame(tick); };
    a.onpause = () => setPlaying(false);
    a.onended = () => { setPlaying(false); setCt(0); };
    a.play().catch(() => {}); aRef.current = a;
  };

  const toggle = () => { if (!aRef.current) return; aRef.current.paused ? (aRef.current.play(), tRef.current = requestAnimationFrame(tick)) : aRef.current.pause(); };
  const seek = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => { if (!aRef.current || !dur) return; const r = e.currentTarget.getBoundingClientRect(); aRef.current.currentTime = (("touches" in e ? e.touches[0].clientX : e.clientX) - r.left) / r.width * dur; };
  const doDownload = () => { if (!song) return; const url = bestDownloadLink(song.downloadLinks) || song.previewUrl; if (url) window.location.href = url; };
  const goBack = () => { if (page === "player") { setPage("results"); aRef.current?.pause(); setPlaying(false); setFs(false); } else { setPage("search"); setResults([]); } };
  const reset = () => { setQuery(""); setPage("search"); setResults([]); setSong(null); setLyrics(null); setPlaying(false); setCt(0); setFs(false); setFsLyr(false); aRef.current?.pause(); };
  const getAL = (): number => { if (!lyrics?.synced.length) return -1; let idx = -1; for (let i = 0; i < lyrics.synced.length; i++) if (lyrics.synced[i].time <= ct) idx = i; return idx; };
  useEffect(() => { if (!lRef.current || !lyrics?.synced.length) return; const el = lRef.current.querySelector("[data-active='true']"); if (el) el.scrollIntoView({ behavior: "smooth", block: "center" }); }, [ct, lyrics]);
  const onTS = (e: React.TouchEvent) => { setTsX(e.touches[0].clientX); setTsY(e.touches[0].clientY); };
  const onTE = (e: React.TouchEvent) => { const dx = e.changedTouches[0].clientX - tsX; const dy = e.changedTouches[0].clientY - tsY; if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 60) setFsLyr(dx < 0); if (dy > 80 && Math.abs(dy) > Math.abs(dx)) setFs(false); };

  // ═══ FULLSCREEN ═══
  if (fs && song) {
    const al = getAL();
    return (
      <div className="fixed inset-0 z-50 bg-gray-950 flex flex-col" onTouchStart={onTS} onTouchEnd={onTE} style={{ touchAction: "none" }}>
        <div className="flex items-center justify-between px-4 py-3 shrink-0">
          <button onClick={() => setFs(false)} className="text-gray-400 p-2"><ChevronDown className="h-5 w-5" /></button>
          <p className="text-xs text-gray-500">{fsLyr ? "Lyrics" : "Now Playing"}</p>
          <button onClick={() => setFsLyr(!fsLyr)} className="text-gray-400 p-2"><Mic2 className="h-5 w-5" /></button>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center px-6 overflow-hidden">
          {!fsLyr ? (
            <div className="text-center">
              {song.image && (
                <img
                  src={song.image}
                  alt=""
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = "/placeholder-album.svg";
                  }}
                  className="w-64 h-64 sm:w-72 sm:h-72 rounded-2xl object-cover mx-auto shadow-2xl mb-6"
                />
              )}
              <h2 className="text-white text-xl font-bold truncate max-w-xs">{song.title}</h2>
              <p className="text-gray-400 text-sm mt-1">{song.artist}</p>
              {song.album && <p className="text-gray-600 text-xs mt-1">💿 {song.album}</p>}
            </div>
          ) : (
            <div ref={lRef} className="w-full max-h-full overflow-y-auto px-2" style={{ touchAction: "pan-y" }}>
              {lyrics?.synced.length ? lyrics.synced.map((l, i) => (
                <p key={i} data-active={i === al} className={`text-center py-1.5 transition-all duration-300 ${i === al ? "text-emerald-400 font-bold text-xl" : i < al ? "text-gray-700" : "text-gray-500"}`}>{l.text || "♪"}</p>
              )) : lyrics?.plain ? <pre className="text-base text-gray-400 whitespace-pre-wrap font-sans text-center">{lyrics.plain}</pre> : <p className="text-gray-600 text-center">No lyrics available</p>}
            </div>
          )}
        </div>
        <div className="flex justify-center gap-2 py-2 shrink-0">
          <div className={`h-1.5 rounded-full transition-all ${!fsLyr ? "bg-emerald-400 w-4" : "bg-gray-700 w-1.5"}`} />
          <div className={`h-1.5 rounded-full transition-all ${fsLyr ? "bg-emerald-400 w-4" : "bg-gray-700 w-1.5"}`} />
        </div>
        <div className="px-6 pb-8 shrink-0">
          <div className="h-1.5 bg-gray-800 rounded-full cursor-pointer mb-2" onClick={seek} style={{ touchAction: "none" }}>
            <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full" style={{ width: `${dur ? (ct / dur) * 100 : 0}%` }} />
          </div>
          <div className="flex justify-between text-[10px] text-gray-600 tabular-nums mb-4"><span>{formatDuration(Math.floor(ct))}</span><span>{formatDuration(Math.floor(dur))}</span></div>
          <div className="flex items-center justify-center gap-6">
            <button onClick={() => { if (aRef.current) aRef.current.currentTime = Math.max(0, aRef.current.currentTime - 10); }} className="text-gray-400 p-2 text-xs">-10s</button>
            <button onClick={toggle} className="h-16 w-16 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 flex items-center justify-center shadow-xl active:scale-90 transition-all">
              {playing ? <Pause className="h-7 w-7 text-white" /> : <Play className="h-7 w-7 text-white ml-1" />}
            </button>
            <button onClick={() => { if (aRef.current) aRef.current.currentTime = Math.min(dur, aRef.current.currentTime + 10); }} className="text-gray-400 p-2 text-xs">+10s</button>
          </div>
          <button onClick={doDownload} className="mt-4 w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-sm font-semibold active:scale-[0.97] transition-all flex items-center justify-center gap-2">
            <Download className="h-4 w-4" /> Download Song
          </button>
        </div>
      </div>
    );
  }

  // ═══ MAIN ═══
  return (
    <section className="relative min-h-screen overflow-y-auto flex flex-col items-center pb-8 px-4" style={{ touchAction: "pan-y", WebkitOverflowScrolling: "touch" }}>
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 overflow-hidden">
        <div className="absolute top-10 left-10 w-[500px] h-[500px] bg-emerald-600/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-[150px]" />
      </div>
      <div className="relative z-10 w-full max-w-lg mx-auto pt-6 overflow-y-visible">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          {page !== "search" ? <button onClick={goBack} className="flex items-center gap-2 text-gray-400 text-sm"><ArrowLeft className="h-4 w-4" /> Back</button> : <div />}
          <button onClick={reset} className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center"><Music className="h-4 w-4 text-white" /></div>
            <span className="text-lg font-bold text-white">Gloria<span className="text-emerald-400"> Music</span></span>
          </button>
          <div className="w-8" />
        </div>

        {/* Search */}
        <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-3 mb-4">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
              <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search song or artist..."
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-9 text-white placeholder-gray-600 focus:outline-none focus:border-emerald-500/50 text-sm"
                disabled={loading} onKeyDown={(e) => { if (e.key === "Enter") doSearch(); }} />
              {query && <button onClick={() => setQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 hover:text-white"><X className="h-4 w-4" /></button>}
            </div>
            <button onClick={doSearch} disabled={loading || !query.trim()} className="shrink-0 px-5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-sm font-medium disabled:opacity-50 active:scale-95 transition-all">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Search"}
            </button>
          </div>
        </div>

        {error && <div className="bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3 mb-4 flex items-start gap-2"><AlertCircle className="h-4 w-4 text-red-400 shrink-0 mt-0.5" /><span className="text-red-300 text-xs">{error}</span></div>}
        {loading && <div className="flex justify-center py-16"><Loader2 className="h-8 w-8 animate-spin text-emerald-400" /></div>}

        {/* ═══ HOME SCREEN ═══ */}
        {page === "search" && !loading && (
          <div>
            {/* Trending Now */}
            <h2 className="text-white text-sm font-semibold mb-3">🔥 Trending Now</h2>
            <div className="flex gap-3 overflow-x-auto pb-3 -mx-1 px-1" style={{ scrollSnapType: "x mandatory", WebkitOverflowScrolling: "touch" }}>
              {trending.map((t) => (
                <button key={t.title} onClick={() => { setQuery(`${t.title} ${t.artist}`); }} style={{ scrollSnapAlign: "start" }}
                  className="shrink-0 w-32 bg-white/[0.03] border border-white/5 rounded-xl overflow-hidden hover:border-emerald-500/30 transition-all group">
                  <img src={t.img} alt={t.title} className="w-full h-32 object-cover" />
                  <div className="p-2">
                    <p className="text-xs text-white font-medium truncate group-hover:text-emerald-300">{t.title}</p>
                    <p className="text-[10px] text-gray-500 truncate">{t.artist}</p>
                  </div>
                </button>
              ))}
            </div>

            {/* Popular Albums */}
            <h2 className="text-white text-sm font-semibold mb-3 mt-5">💿 Popular Albums</h2>
            <div className="grid grid-cols-2 gap-3 mb-5">
              {topAlbums.map((a) => (
                <button key={a.title} onClick={() => { setQuery(`${a.title} ${a.artist}`); }}
                  className="flex items-center gap-3 bg-white/[0.03] border border-white/5 rounded-xl p-2 hover:border-emerald-500/30 transition-all group text-left">
                  <img src={a.img} alt={a.title} className="w-14 h-14 rounded-lg object-cover shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs text-white font-medium truncate group-hover:text-emerald-300">{a.title}</p>
                    <p className="text-[10px] text-gray-500 truncate">{a.artist}</p>
                  </div>
                </button>
              ))}
            </div>

            {/* Quick Search */}
            <h2 className="text-white text-sm font-semibold mb-3">🔍 Quick Search</h2>
            <div className="flex flex-wrap gap-2 mb-6">
              {["Arijit Singh", "Dua Lipa", "BTS", "Taylor Swift", "Honey Singh", "Billie Eilish", "Pritam", "Drake"].map(s => (
                <button key={s} onClick={() => setQuery(s)} className="text-xs bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-white/5 rounded-full px-3 py-1.5 transition-all">{s}</button>
              ))}
            </div>
          </div>
        )}

        {/* ═══ RESULTS ═══ */}
        {page === "results" && !loading && results.length > 0 && (
          <motion.div className="space-y-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <p className="text-xs text-gray-500 mb-2">{results.length} songs</p>
            {results.map(s => (
              <button key={s.id} onClick={() => doSelect(s)} className="w-full flex items-center gap-3 bg-white/[0.03] hover:bg-white/[0.06] border border-white/5 hover:border-emerald-500/30 rounded-xl p-3 transition-all text-left group">
                <div className="relative w-14 h-14 rounded-lg overflow-hidden shrink-0 bg-gray-800">
                  {s.image && (
                    <img
                      src={s.image}
                      alt=""
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = "/placeholder-album.svg";
                      }}
                      className="w-full h-full object-cover"
                    />
                  )}
                  <div className="absolute bottom-0.5 right-0.5 bg-black/80 text-white text-[8px] px-1 py-0.5 rounded">{formatDuration(s.duration)}</div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white font-medium truncate group-hover:text-emerald-300">{s.title}</p>
                  <p className="text-[11px] text-gray-500 truncate">{s.artist}</p>
                  {s.album && <p className="text-[9px] text-gray-600 truncate max-w-[150px]">💿 {s.album}</p>}
                </div>
                <Play className="h-4 w-4 text-gray-600 group-hover:text-emerald-400 shrink-0" />
              </button>
            ))}
          </motion.div>
        )}

        {/* ═══ PLAYER ═══ */}
        {page === "player" && song && (
          <motion.div className="space-y-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-4 text-center">
              <button onClick={() => setFs(true)} className="relative mx-auto mb-4 group">
                {song.image && (
                  <img
                    src={song.image}
                    alt=""
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "/placeholder-album.svg";
                    }}
                    className="w-48 h-48 rounded-xl object-cover shadow-xl"
                  />
                )}
                <div className="absolute inset-0 rounded-xl bg-black/0 group-hover:bg-black/30 flex items-center justify-center transition-all"><Maximize2 className="h-6 w-6 text-white opacity-0 group-hover:opacity-100" /></div>
              </button>
              <h2 className="text-white text-lg font-semibold">{song.title}</h2>
              <p className="text-gray-500 text-sm">{song.artist}</p>
              <div className="flex items-center justify-center gap-3 mt-1 text-[11px] text-gray-600">
                <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{formatDuration(song.duration)}</span>
                {song.album && <span>💿 {song.album}</span>}
              </div>
              {(song.previewUrl || bestDownloadLink(song.downloadLinks)) ? (
                <>
                  <div className="mt-4 px-2">
                    <div className="h-1.5 bg-gray-800 rounded-full cursor-pointer" onClick={seek} style={{ touchAction: "none" }}>
                      <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full" style={{ width: `${dur ? (ct / dur) * 100 : 0}%` }} />
                    </div>
                    <div className="flex justify-between mt-1 text-[10px] text-gray-600 tabular-nums"><span>{formatDuration(Math.floor(ct))}</span><span>{formatDuration(Math.floor(dur))}</span></div>
                  </div>
                  <div className="flex items-center justify-center gap-4 mt-3">
                    <button onClick={toggle} className="h-14 w-14 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 flex items-center justify-center shadow-xl active:scale-90 transition-all">
                      {playing ? <Pause className="h-6 w-6 text-white" /> : <Play className="h-6 w-6 text-white ml-0.5" />}
                    </button>
                    <button onClick={() => setFs(true)} className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center text-gray-400 hover:text-white"><Maximize2 className="h-4 w-4" /></button>
                  </div>
                </>
              ) : <p className="mt-4 text-xs text-gray-500">No audio available</p>}
            </div>

            {lyrics && (
              <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xs text-emerald-400 font-medium flex items-center gap-1.5"><Mic2 className="h-3.5 w-3.5" /> Lyrics</h3>
                  <a href={lyrics.geniusUrl} target="_blank" rel="noopener noreferrer" className="text-[10px] text-yellow-400 hover:text-yellow-300 flex items-center gap-1">Genius <ExternalLink className="h-3 w-3" /></a>
                </div>
                {lyrics.synced.length > 0 || lyrics.plain ? (
                  <div ref={lRef} className="max-h-52 overflow-y-auto space-y-0.5" style={{ touchAction: "pan-y", overscrollBehavior: "contain" }}>
                    {lyrics.synced.length > 0 ? lyrics.synced.map((l, i) => {
                      const a = getAL();
                      return <p key={i} data-active={i === a} className={`text-sm py-0.5 transition-all duration-300 ${i === a ? "text-emerald-400 font-semibold text-base" : i < a ? "text-gray-600" : "text-gray-400"}`}>{l.text || "♪"}</p>;
                    }) : <pre className="text-sm text-gray-400 whitespace-pre-wrap font-sans">{lyrics.plain}</pre>}
                  </div>
                ) : <p className="text-xs text-gray-500 text-center py-4">No lyrics available</p>}
              </div>
            )}

            {/* Download button — only full song, no preview */}
            <button onClick={doDownload} className="w-full flex items-center gap-4 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 rounded-2xl px-5 py-4 transition-all active:scale-[0.97] shadow-lg shadow-emerald-500/20">
              <div className="h-12 w-12 rounded-xl bg-white/20 flex items-center justify-center shrink-0"><Download className="h-6 w-6 text-white" /></div>
              <div className="flex-1 text-left">
                <p className="text-base font-bold text-white">Download Song</p>
                <p className="text-[11px] text-white/60">Opens in browser player</p>
              </div>
              <Music className="h-5 w-5 text-white/60 shrink-0" />
            </button>

            <a href={song.permaUrl} target="_blank" rel="noopener noreferrer" className="w-full flex items-center gap-3 bg-blue-500/10 hover:bg-blue-500/15 border border-blue-500/20 rounded-xl px-4 py-3 transition-all">
              <Music className="h-4 w-4 text-blue-400 shrink-0" />
              <span className="text-sm text-white flex-1">Open Song Source</span>
              <ExternalLink className="h-3.5 w-3.5 text-gray-600" />
            </a>

            <button onClick={reset} className="w-full py-2.5 rounded-xl text-sm text-gray-400 bg-white/5 hover:bg-white/10 border border-white/5 flex items-center justify-center gap-2"><Search className="h-3.5 w-3.5" /> New Search</button>
          </motion.div>
        )}

        {/* Footer */}
        <div className="mt-8 text-center space-y-1">
          <p className="text-[10px] text-gray-600">Gloria Music © 2026</p>
          <p className="text-[10px] text-gray-700">Download music from everywhere</p>
        </div>
      </div>
    </section>
  );
}
