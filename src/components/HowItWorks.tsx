import { motion } from "framer-motion";
import { Search, Globe, Cpu, Download, ArrowRight } from "lucide-react";

const steps = [
  {
    icon: Search,
    phase: "Phase 1",
    title: "Scraping & Extraction",
    color: "from-violet-500 to-indigo-500",
    shadow: "shadow-violet-500/20",
    details: [
      "You paste a URL — the converter sees HTML/JS code",
      "Uses a scraper (like yt-dlp) to scan the webpage metadata",
      "Finds the direct CDN (Content Delivery Network) URL",
      "Simulates a real browser session to bypass protections",
      "Locates the 'hidden' link to the raw .mp4 or .mkv file",
    ],
  },
  {
    icon: Globe,
    phase: "Phase 2",
    title: "Fetching & Handshaking",
    color: "from-fuchsia-500 to-pink-500",
    shadow: "shadow-fuchsia-500/20",
    details: [
      "Converter requests the file from the platform's server",
      "Sends fake 'Headers' mimicking a real browser (e.g. Chrome on Mac)",
      "For HD+ video, finds the Manifest file (.m3u8 or .mpd)",
      "The manifest maps all quality levels & separate streams",
      "Audio and video are often stored as separate files",
    ],
  },
  {
    icon: Cpu,
    phase: "Phase 3",
    title: "Transcoding (FFmpeg)",
    color: "from-cyan-500 to-teal-500",
    shadow: "shadow-cyan-500/20",
    details: [
      "FFmpeg — the industry-standard engine — does the heavy lifting",
      "Merges separate audio + video streams into one file",
      "Strips video for MP3 if audio-only was requested",
      "Re-encodes or compresses to reduce file size",
      "Handles modern codecs like AV1, VP9, and Opus",
    ],
  },
  {
    icon: Download,
    phase: "Phase 4",
    title: "Delivery & Cleanup",
    color: "from-emerald-500 to-green-500",
    shadow: "shadow-emerald-500/20",
    details: [
      "Processed file is saved to a temporary server",
      "A temporary download link is generated for you",
      "You download from the converter's server, not the original platform",
      "File lives on their server for 20–60 minutes",
      "A cron job automatically deletes it to free space",
    ],
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative bg-gray-950 py-24 sm:py-32">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 h-[300px] w-[300px] rounded-full bg-violet-600/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block text-sm font-semibold text-violet-400 mb-3 tracking-wider uppercase">
            Under the Hood
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            How Link Converters Work
          </h2>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto text-lg">
            Every "link-to-video" converter acts as a middleman between you and the
            platform's servers. Here's the full technical breakdown.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              className={`group relative rounded-2xl border border-white/5 bg-white/[0.02] p-6 sm:p-8 hover:bg-white/[0.04] transition-all hover:border-white/10`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="flex items-start gap-4">
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${step.color} shadow-lg ${step.shadow}`}
                >
                  <step.icon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <span className="text-xs font-semibold tracking-wider text-gray-500 uppercase">
                    {step.phase}
                  </span>
                  <h3 className="text-xl font-bold text-white mt-0.5">
                    {step.title}
                  </h3>
                </div>
              </div>

              <ul className="mt-6 space-y-3">
                {step.details.map((d, j) => (
                  <li key={j} className="flex items-start gap-3 text-sm text-gray-400">
                    <ArrowRight className="h-4 w-4 mt-0.5 shrink-0 text-violet-400/60" />
                    {d}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
