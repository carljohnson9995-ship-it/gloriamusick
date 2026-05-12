import { motion } from "framer-motion";
import { Code2, Wrench, Server, Database, Globe, FileVideo } from "lucide-react";

const stack = [
  {
    icon: Code2,
    component: "Backend Language",
    tool: "Python / Node.js / Go",
    desc: "Server-side logic that orchestrates the entire pipeline",
    color: "text-violet-400",
    bg: "bg-violet-500/10",
  },
  {
    icon: FileVideo,
    component: "Extraction Logic",
    tool: "yt-dlp",
    desc: "The gold standard for fetching video data from 1,700+ sites",
    color: "text-fuchsia-400",
    bg: "bg-fuchsia-500/10",
  },
  {
    icon: Wrench,
    component: "Processing Engine",
    tool: "FFmpeg",
    desc: "Handles merging, converting, and compressing media files",
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
  },
  {
    icon: Server,
    component: "Web Server",
    tool: "Nginx / Apache",
    desc: "Hosts and serves the processed files for download",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
  },
  {
    icon: Database,
    component: "Temp Storage",
    tool: "Redis / S3",
    desc: "Temporarily holds files before the user clicks 'Download'",
    color: "text-amber-400",
    bg: "bg-amber-500/10",
  },
  {
    icon: Globe,
    component: "CDN Delivery",
    tool: "Cloudflare / AWS",
    desc: "Ensures fast downloads regardless of user location",
    color: "text-rose-400",
    bg: "bg-rose-500/10",
  },
];

export default function TechStack() {
  return (
    <section className="relative bg-gray-900 py-24 sm:py-32">
      <div className="absolute inset-0">
        <div className="absolute bottom-0 right-1/4 h-[300px] w-[300px] rounded-full bg-fuchsia-600/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block text-sm font-semibold text-fuchsia-400 mb-3 tracking-wider uppercase">
            The Ingredients
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Tech Stack Behind Every Converter
          </h2>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto text-lg">
            If you were to build one yourself, these are the components you'd need.
          </p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stack.map((s, i) => (
            <motion.div
              key={i}
              className="rounded-2xl border border-white/5 bg-white/[0.02] p-6 hover:bg-white/[0.04] transition-all hover:border-white/10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <div className={`inline-flex h-10 w-10 items-center justify-center rounded-lg ${s.bg}`}>
                <s.icon className={`h-5 w-5 ${s.color}`} />
              </div>
              <h3 className="mt-4 text-sm font-medium text-gray-500 uppercase tracking-wider">
                {s.component}
              </h3>
              <p className="mt-1 text-lg font-bold text-white">{s.tool}</p>
              <p className="mt-2 text-sm text-gray-400">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
