import { Zap, Code2, ExternalLink, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-zinc-950">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <div className="flex flex-col gap-3">
            <a href="#" className="flex items-center gap-2 text-white">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent">
                <Zap size={16} className="text-white" />
              </div>
              <span className="font-bold tracking-tight">FitAI</span>
            </a>
            <p className="max-w-xs text-sm text-zinc-500">
              Персональный тренер в кармане, powered by GPT-4o
            </p>
          </div>

          <div className="flex items-center gap-5">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-sm text-zinc-500 transition-colors hover:text-zinc-300"
            >
              <Code2 size={15} />
              GitHub
            </a>
            <a
              href="#"
              className="flex items-center gap-1.5 text-sm text-zinc-500 transition-colors hover:text-zinc-300"
            >
              <ExternalLink size={15} />
              Privacy Policy
            </a>
            <a
              href="mailto:hi@fitai.app"
              className="flex items-center gap-1.5 text-sm text-zinc-500 transition-colors hover:text-zinc-300"
            >
              <Mail size={15} />
              Contact
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-zinc-800 pt-6 text-center text-xs text-zinc-600">
          © {new Date().getFullYear()} FitAI. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
