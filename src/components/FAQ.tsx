import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";

const faqs = [
  {
    q: "Is it legal to download videos from YouTube/TikTok?",
    a: "Downloading copyrighted content typically violates the platform's Terms of Service, though the legality varies by country. Downloading your own content, public domain, or Creative Commons-licensed material is generally fine. Always respect creators' rights.",
  },
  {
    q: "What is yt-dlp and why does everyone use it?",
    a: "yt-dlp is an open-source command-line tool that can extract video/audio from over 1,700 websites. It's the \"engine\" behind almost every video converter app and website. It's maintained by a large community and updated daily to keep up with platform changes.",
  },
  {
    q: "What is FFmpeg and why is it needed?",
    a: "FFmpeg is a free, open-source multimedia processing tool. Platforms like YouTube store high-quality video and audio as separate streams. FFmpeg merges them into a single file, and can also convert between formats (e.g., video to MP3), compress files, and handle modern codecs like AV1.",
  },
  {
    q: "Are online converter websites safe to use?",
    a: "Many free web converters survive on aggressive ads, fake download buttons, and sometimes browser-hijacking scripts. Always use a reputable ad-blocker like uBlock Origin. For safety, desktop apps like Seal (Android) or yt-dlp (CLI) are much safer alternatives.",
  },
  {
    q: "Why do some converters only offer 720p max?",
    a: "Platforms like YouTube serve 1080p+ video and audio as separate streams (using DASH/HLS manifests). Cheap converter websites skip the FFmpeg merging step to save server resources, so they can only offer the lower-quality combined streams (usually 720p or below).",
  },
  {
    q: "What's the difference between Seal and NewPipe?",
    a: "Seal is a universal downloader (works with YouTube, TikTok, Instagram, Twitter, etc.) built on yt-dlp. NewPipe is specifically a YouTube/SoundCloud client focused on privacy — it lets you watch and download YouTube without a Google account, but doesn't support other platforms.",
  },
  {
    q: "Can I run yt-dlp on my phone?",
    a: "Yes! On Android, you can use Termux (a terminal emulator) to install Python and yt-dlp directly. Or, much easier, just use the Seal app which wraps yt-dlp in a beautiful Material You interface. On iPhone, web-based tools like VidsSave are your best option.",
  },
  {
    q: "How do converter websites make money?",
    a: "Primarily through advertising — often aggressive pop-ups, interstitial ads, and fake download buttons that lead to ad pages. Some also install browser extensions or use crypto-mining scripts. This is why ad-free, open-source alternatives like Seal and yt-dlp are recommended.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="relative bg-gray-950 py-24 sm:py-32">
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-1/3 h-[300px] w-[300px] rounded-full bg-violet-600/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-violet-400 mb-3 tracking-wider uppercase">
            <HelpCircle className="h-4 w-4" />
            Common Questions
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            FAQ
          </h2>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              className="rounded-xl border border-white/5 bg-white/[0.02] overflow-hidden hover:border-white/10 transition-all"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="flex w-full items-center justify-between px-6 py-4 text-left"
              >
                <span className="text-sm font-medium text-white pr-4">
                  {faq.q}
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-gray-500 transition-transform duration-300 ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-4 text-sm text-gray-400 leading-relaxed">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
