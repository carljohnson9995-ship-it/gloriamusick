import { useState } from "react";
import { motion } from "framer-motion";
import { Copy, Check, Terminal, Sparkles } from "lucide-react";

const prompts = [
  {
    id: "basic",
    label: "Basic Converter",
    prompt: `Act as a Full-Stack Developer. Write a Python script using the yt-dlp library and FFmpeg to create a video link converter.

Requirements:
• It must take a URL input from the user.
• It should extract the direct video link and the manifest.
• It should offer two options: 'Best Video + Audio (MP4)' or 'Audio Only (MP3)'.
• Use FFmpeg to merge the audio and video streams if they are separate.
• Include a simple 'Download' function that saves the file to a local folder called /downloads/.
• Explain how to run this on a local machine or a basic server.`,
  },
  {
    id: "universal",
    label: "Universal (Seal-like)",
    prompt: `Act as an expert Python Developer. Create a Universal Link-to-Video/Audio Converter similar to the Seal Android app.

Technical Requirements:
• Use the yt-dlp library as the core engine for extracting media from 1,700+ sites.
• Use FFmpeg to handle the merging of separate video and audio streams (for 1080p+ quality).
• Provide a choice for the user: 'Download High-Quality MP4' or 'Extract MP3 Audio'.
• If downloading audio, ensure it embeds the video's thumbnail and metadata (title/artist) into the file using the mutagen library.
• Make it 'Universal' by allowing it to accept any URL and automatically detecting the best format.
• Provide the final code with a simple CLI (Command Line Interface) for easy use on mobile (via Termux) or PC.`,
  },
  {
    id: "web",
    label: "Full Web App",
    prompt: `Act as a Senior Full-Stack Developer. Build a complete web-based Video & Audio Link Converter with a modern UI.

Frontend Requirements:
• React + Tailwind CSS for a clean, responsive UI.
• URL input field with real-time validation.
• Format selection (MP4 720p, 1080p, 4K, MP3, WAV).
• Progress bar showing download/conversion status.
• Dark mode by default with a sleek, modern design.

Backend Requirements:
• Python Flask or FastAPI backend.
• Use yt-dlp for URL extraction and metadata parsing.
• Use FFmpeg for stream merging, transcoding, and format conversion.
• Queue system with Redis for handling multiple concurrent requests.
• Temporary file storage with automatic cleanup (cron job after 30 min).
• Rate limiting to prevent abuse.

Deployment:
• Docker Compose setup for easy deployment.
• Nginx reverse proxy configuration.
• Environment variables for all configurable values.
• README with complete setup instructions.`,
  },
];

export default function DevPrompt() {
  const [active, setActive] = useState("universal");
  const [copied, setCopied] = useState(false);

  const current = prompts.find((p) => p.id === active)!;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(current.prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="prompt" className="relative bg-gray-900 py-24 sm:py-32">
      <div className="absolute inset-0">
        <div className="absolute top-0 right-1/4 h-[300px] w-[300px] rounded-full bg-emerald-600/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-400 mb-3 tracking-wider uppercase">
            <Sparkles className="h-4 w-4" />
            Build Your Own
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            AI Prompt Templates
          </h2>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto text-lg">
            Copy-paste these prompts into any AI to generate the code for your own
            link converter. Three levels of complexity to choose from.
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex rounded-xl border border-white/10 bg-white/5 p-1">
            {prompts.map((p) => (
              <button
                key={p.id}
                onClick={() => setActive(p.id)}
                className={`rounded-lg px-4 py-2.5 text-sm font-medium transition-all ${
                  active === p.id
                    ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Prompt display */}
        <motion.div
          className="rounded-2xl border border-white/10 bg-gray-950 overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          key={active}
          transition={{ duration: 0.3 }}
        >
          <div className="flex items-center justify-between border-b border-white/10 px-6 py-3">
            <div className="flex items-center gap-3">
              <Terminal className="h-4 w-4 text-emerald-400" />
              <span className="text-sm font-medium text-gray-300">
                {current.label}
              </span>
            </div>
            <button
              onClick={handleCopy}
              className="flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium text-gray-400 hover:text-white hover:bg-white/10 transition-all"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy Prompt
                </>
              )}
            </button>
          </div>
          <pre className="p-6 text-sm text-gray-300 whitespace-pre-wrap leading-relaxed font-mono overflow-x-auto">
            {current.prompt}
          </pre>
        </motion.div>

        <p className="mt-6 text-center text-xs text-gray-500">
          💡 Tip: Paste these prompts into ChatGPT, Claude, or Gemini to generate
          working code instantly.
        </p>
      </div>
    </section>
  );
}
