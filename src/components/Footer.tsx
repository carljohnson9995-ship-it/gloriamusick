import { Download, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-950 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col items-center gap-6">
          <a href="#" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500">
              <Download className="h-4 w-4 text-white" />
            </div>
            <span className="text-lg font-bold text-white tracking-tight">
              Link<span className="text-violet-400">Grab</span>
            </span>
          </a>

          <p className="text-sm text-gray-500 text-center max-w-md">
            An educational resource about how video &amp; audio link converters work.
            Built from a conversation with Gemini AI.
          </p>

          <div className="flex items-center gap-6 text-sm text-gray-500">
            <a href="#how-it-works" className="hover:text-white transition-colors">
              How It Works
            </a>
            <a href="#tools" className="hover:text-white transition-colors">
              Tools
            </a>
            <a href="#prompt" className="hover:text-white transition-colors">
              Prompts
            </a>
            <a href="#faq" className="hover:text-white transition-colors">
              FAQ
            </a>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-gray-600">
            <span>Made with</span>
            <Heart className="h-3 w-3 fill-rose-500 text-rose-500" />
            <span>using React & Tailwind CSS</span>
          </div>

          <p className="text-xs text-gray-700">
            ⚠️ Downloading copyrighted content may violate Terms of Service. Use responsibly.
          </p>
        </div>
      </div>
    </footer>
  );
}
