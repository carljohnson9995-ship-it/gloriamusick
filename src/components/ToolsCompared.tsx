import { useState } from "react";
import { motion } from "framer-motion";
import {
  Trophy,
  Smartphone,
  Monitor,
  Globe,
  Terminal,
  Star,
  Check,
  X,
  Shield,
  Zap,
  Crown,
} from "lucide-react";

type Tab = "mobile" | "web" | "desktop" | "dev";

const tabs: { id: Tab; label: string; icon: typeof Smartphone }[] = [
  { id: "mobile", label: "Mobile", icon: Smartphone },
  { id: "web", label: "Web-Based", icon: Globe },
  { id: "desktop", label: "Desktop", icon: Monitor },
  { id: "dev", label: "Developer", icon: Terminal },
];

const tools: Record<
  Tab,
  {
    name: string;
    badge?: string;
    description: string;
    pros: string[];
    cons: string[];
    difficulty: string;
    rating: number;
  }[]
> = {
  mobile: [
    {
      name: "Seal (Android)",
      badge: "🏆 Best Pick",
      description:
        "100% free, open-source app built on yt-dlp. Just share a video link to it and download instantly.",
      pros: [
        "Zero ads, completely free",
        "Uses yt-dlp engine (same as pros)",
        "Works with every major platform",
        "Clean Material You design",
      ],
      cons: ["Android only", "Requires manual APK updates sometimes"],
      difficulty: "Easy",
      rating: 5,
    },
    {
      name: "NewPipe",
      description:
        "Privacy-focused YouTube client for Android with built-in download. Doesn't use Google APIs.",
      pros: [
        "No Google account needed",
        "Background playback",
        "Subscriptions without login",
      ],
      cons: ["YouTube/SoundCloud only", "No TikTok or Instagram"],
      difficulty: "Easy",
      rating: 4,
    },
  ],
  web: [
    {
      name: "VidsSave",
      badge: "⚡ Fastest",
      description:
        "Top-rated zero-install web converter for 2026. Paste a link and download. Works on iPhone & Android browsers.",
      pros: [
        "No installation required",
        "Works on all devices & browsers",
        "Fast processing speeds",
      ],
      cons: [
        "Aggressive ads (use uBlock Origin!)",
        "Fake download buttons can trick you",
        "File quality sometimes limited",
      ],
      difficulty: "Easy",
      rating: 4,
    },
    {
      name: "SnapInsta",
      description:
        "Optimized specifically for Instagram Reels and TikTok downloads. Mobile-browser friendly.",
      pros: [
        "Best for Reels & TikToks",
        "Optimized for mobile browsers",
        "Fast for short-form content",
      ],
      cons: [
        "Limited platform support",
        "Ad-heavy interface",
      ],
      difficulty: "Easy",
      rating: 3,
    },
  ],
  desktop: [
    {
      name: "4K Video Downloader Plus",
      badge: "🖥️ Best Desktop",
      description:
        "Dedicated app with AI-powered Smart Mode for subtitles and AV1 codec support. Handles entire playlists.",
      pros: [
        "Handles 4K/8K resolution",
        "Downloads entire playlists & channels",
        "AI auto-attaches subtitles",
        "Supports modern AV1 codecs",
      ],
      cons: ["Paid (free tier is limited)", "Heavier install"],
      difficulty: "Medium",
      rating: 4,
    },
  ],
  dev: [
    {
      name: "yt-dlp (CLI)",
      badge: "👑 Gold Standard",
      description:
        "The open-source command-line tool that powers almost every converter website and app behind the scenes.",
      pros: [
        "Supports 1,700+ websites",
        "Updated daily by the community",
        "Highest possible quality (8K/HDR)",
        "Total privacy — runs locally",
        "Completely free forever",
      ],
      cons: [
        "Requires command line knowledge",
        "No GUI (but Seal wraps it)",
      ],
      difficulty: "Hard",
      rating: 5,
    },
  ],
};

export default function ToolsCompared() {
  const [activeTab, setActiveTab] = useState<Tab>("mobile");

  return (
    <section id="tools" className="relative bg-gray-950 py-24 sm:py-32">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[400px] rounded-full bg-cyan-600/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 mb-3 tracking-wider uppercase">
            <Trophy className="h-4 w-4" />
            Best of 2026
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Tools Compared
          </h2>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto text-lg">
            Which tool is best for you? Pick your platform and find out.
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex rounded-xl border border-white/10 bg-white/5 p-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-all ${
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-lg"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <tab.icon className="h-4 w-4" />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Cards */}
        <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
          {tools[activeTab].map((tool, i) => (
            <motion.div
              key={tool.name}
              className="rounded-2xl border border-white/5 bg-white/[0.02] p-6 sm:p-8 hover:border-white/10 transition-all"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: i * 0.1 }}
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white">{tool.name}</h3>
                  {tool.badge && (
                    <span className="mt-1 inline-block text-xs font-semibold text-amber-400">
                      {tool.badge}
                    </span>
                  )}
                </div>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, s) => (
                    <Star
                      key={s}
                      className={`h-4 w-4 ${
                        s < tool.rating
                          ? "fill-amber-400 text-amber-400"
                          : "text-gray-700"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <p className="mt-3 text-sm text-gray-400">{tool.description}</p>

              <div className="mt-5 flex items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                    tool.difficulty === "Easy"
                      ? "bg-emerald-500/10 text-emerald-400"
                      : tool.difficulty === "Medium"
                      ? "bg-amber-500/10 text-amber-400"
                      : "bg-rose-500/10 text-rose-400"
                  }`}
                >
                  {tool.difficulty === "Easy" ? (
                    <Zap className="h-3 w-3" />
                  ) : tool.difficulty === "Hard" ? (
                    <Terminal className="h-3 w-3" />
                  ) : (
                    <Shield className="h-3 w-3" />
                  )}
                  {tool.difficulty}
                </span>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <h4 className="text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-2">
                    Pros
                  </h4>
                  <ul className="space-y-1.5">
                    {tool.pros.map((p, j) => (
                      <li key={j} className="flex items-start gap-2 text-xs text-gray-400">
                        <Check className="h-3.5 w-3.5 mt-0.5 shrink-0 text-emerald-400" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-rose-400 uppercase tracking-wider mb-2">
                    Cons
                  </h4>
                  <ul className="space-y-1.5">
                    {tool.cons.map((c, j) => (
                      <li key={j} className="flex items-start gap-2 text-xs text-gray-400">
                        <X className="h-3.5 w-3.5 mt-0.5 shrink-0 text-rose-400" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quick reference */}
        <motion.div
          className="mt-16 rounded-2xl border border-white/5 bg-white/[0.02] overflow-hidden max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="border-b border-white/5 px-6 py-4">
            <h3 className="flex items-center gap-2 text-lg font-bold text-white">
              <Crown className="h-5 w-5 text-amber-400" />
              Quick Reference
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    If you want...
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Use this
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Difficulty
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {[
                  ["Mobile (Easy & Safe)", "Seal", "Easy"],
                  ["iPhone (No App)", "VidsSave", "Easy"],
                  ["Entire Playlists", "4K Video Downloader", "Medium"],
                  ["Highest Quality / No Ads", "yt-dlp", "Hard"],
                  ["Privacy / Open Source", "NewPipe / Seal", "Medium"],
                  ["Build It Yourself", "Python + yt-dlp", "Hard"],
                ].map(([need, tool, diff], i) => (
                  <tr key={i} className="hover:bg-white/[0.02] transition-colors">
                    <td className="px-6 py-3 text-gray-300">{need}</td>
                    <td className="px-6 py-3 font-semibold text-white">{tool}</td>
                    <td className="px-6 py-3">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          diff === "Easy"
                            ? "bg-emerald-500/10 text-emerald-400"
                            : diff === "Medium"
                            ? "bg-amber-500/10 text-amber-400"
                            : "bg-rose-500/10 text-rose-400"
                        }`}
                      >
                        {diff}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
