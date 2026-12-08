import React from 'react';
import { ShieldCheck, ArrowUp, FileDown } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/content';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full border-t border-slate-800/80 bg-slate-950/90 backdrop-blur-xl py-10 px-4 sm:px-6 lg:px-8 font-mono text-xs text-slate-300">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand info */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-theme-primary/15 border border-theme-primary/40 flex items-center justify-center text-theme-primary shrink-0">
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
          </div>
          <div>
            <div className="font-display font-bold text-white text-sm">
              {PORTFOLIO_DATA.personal.name}
            </div>
            <div className="text-xs text-slate-400">
              {PORTFOLIO_DATA.personal.role}
            </div>
          </div>
        </div>

        {/* Copyright & Links */}
        <div className="text-center text-slate-400 text-xs space-y-1">
          <div>© 2026 {PORTFOLIO_DATA.personal.name}. All rights reserved.</div>
          <div className="flex items-center justify-center gap-4 text-[11px]">
            <a
              href={PORTFOLIO_DATA.personal.resumePath}
              download={PORTFOLIO_DATA.personal.resumeFileName}
              className="inline-flex items-center gap-1 text-slate-300 hover:text-theme-primary transition-colors"
            >
              <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
            <a
              href={PORTFOLIO_DATA.personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 hover:text-theme-primary transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={PORTFOLIO_DATA.personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 hover:text-theme-primary transition-colors"
            >
              GitHub
            </a>
          </div>
        </div>

        {/* Back to top button */}
        <button
          type="button"
          onClick={scrollToTop}
          className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-slate-600 text-slate-200 hover:text-white transition-all group"
        >
          <span>Back to Top</span>
          <ArrowUp className="w-3.5 h-3.5 text-theme-primary group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
};
