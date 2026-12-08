import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../../data/content';

interface FallbackCardProps {
  themeColor: string;
  themeBg: string;
}

export const FallbackCard: React.FC<FallbackCardProps> = ({ themeColor, themeBg }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="relative w-full h-[540px] flex items-center justify-center p-4">
      {/* Lanyard Strap visualization */}
      <div
        className="absolute top-0 w-8 h-28 -translate-y-8 z-0 rounded-b shadow-lg"
        style={{ backgroundColor: themeColor }}
      >
        <div className="w-full h-full flex items-center justify-center">
          <span className="text-[9px] font-mono font-bold text-white uppercase tracking-wider rotate-90 select-none">
            QA ENGINEER
          </span>
        </div>
      </div>

      {/* Metal clip */}
      <div className="absolute top-16 z-20 w-12 h-6 bg-slate-300 rounded-sm border border-slate-400 shadow-md flex items-center justify-center">
        <div className="w-6 h-2 bg-slate-600 rounded-full" />
      </div>

      {/* 3D Flip Card Container */}
      <div
        onClick={() => setIsFlipped(!isFlipped)}
        className="relative z-10 w-[300px] sm:w-[340px] h-[480px] sm:h-[510px] cursor-pointer [perspective:1000px] group select-none"
      >
        <div
          className={`w-full h-full duration-700 [transform-style:preserve-3d] transition-transform rounded-2xl shadow-2xl border border-white/10 ${isFlipped ? '[transform:rotateY(180deg)]' : ''
            }`}
        >
          {/* FRONT */}
          <div
            className="absolute inset-0 w-full h-full rounded-2xl [backface-visibility:hidden] p-6 flex flex-col justify-between overflow-hidden shadow-2xl"
            style={{ backgroundColor: themeBg || '#0F172A' }}
          >
            {/* Header band */}
            <div
              className="absolute top-0 inset-x-0 h-16 flex items-center justify-center px-4"
              style={{ backgroundColor: themeColor }}
            >
              <span className="font-mono text-xs font-bold text-slate-950 tracking-widest uppercase">
                QA ENGINEER • CREDENTIAL
              </span>
            </div>

            {/* Photo / Avatar */}
            <div className="mt-14 flex flex-col items-center">
              <div
                className="w-28 h-28 rounded-2xl p-1 shadow-lg mb-3"
                style={{ backgroundColor: themeColor }}
              >
                <img
                  src="/photo.jpg"
                  alt={PORTFOLIO_DATA.personal.name}
                  className="w-full h-full object-cover rounded-xl"
                  onError={(e) => {
                    // Fallback to initials if image not found
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
              </div>

              <div className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-[11px] font-mono font-bold">
                ● OPEN TO WORK
              </div>

              <h3 className="text-xl font-bold font-display text-white mt-2">
                {PORTFOLIO_DATA.personal.name}
              </h3>
              <p className="text-xs font-mono font-semibold text-center" style={{ color: themeColor }}>
                {PORTFOLIO_DATA.personal.role}
              </p>
            </div>

            {/* Chips */}
            <div className="flex flex-wrap gap-1.5 justify-center">
              {['Playwright', 'Appium', 'Postman', 'Jira'].map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[11px] font-mono text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Barcode & ID */}
            <div className="border-t border-white/10 pt-3">
              <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 mb-1.5">
                <span>ID: QA-2026</span>
                <span>CLICK TO FLIP ↻</span>
              </div>
              <div className="h-9 w-full bg-white rounded p-1 flex items-center justify-between overflow-hidden">
                <div className="w-full h-full bg-[repeating-linear-gradient(90deg,#000,#000_2px,transparent_2px,transparent_5px)]" />
              </div>
            </div>
          </div>

          {/* BACK */}
          <div
            className="absolute inset-0 w-full h-full rounded-2xl [backface-visibility:hidden] [transform:rotateY(180deg)] p-6 flex flex-col justify-between overflow-hidden shadow-2xl bg-[#090D16]"
          >
            <div
              className="absolute top-0 inset-x-0 h-12 flex items-center justify-center px-4"
              style={{ backgroundColor: themeColor }}
            >
              <span className="font-mono text-xs font-bold text-white tracking-widest uppercase">
                FOUND A BUG? REACH OUT
              </span>
            </div>

            <div className="mt-12 text-center">
              <div className="w-36 h-36 mx-auto bg-white p-2 rounded-xl shadow-md mb-2 flex items-center justify-center">
                <div className="w-full h-full bg-[repeating-linear-gradient(45deg,#000,#000_4px,transparent_4px,transparent_8px)] rounded" />
              </div>
              <p className="text-[11px] font-mono text-slate-400">
                Scan or Click to Connect
              </p>
            </div>

            <div className="space-y-2 text-xs font-mono">
              <div className="p-2 rounded bg-white/5 border border-white/10 flex justify-between">
                <span className="text-slate-400">Email</span>
                <span className="text-white truncate ml-2">{PORTFOLIO_DATA.personal.email}</span>
              </div>
              <div className="p-2 rounded bg-white/5 border border-white/10 flex justify-between">
                <span className="text-slate-400">LinkedIn</span>
                <span className="text-white">/in/esakkiraj05</span>
              </div>
              <div className="p-2 rounded bg-white/5 border border-white/10 flex justify-between">
                <span className="text-slate-400">GitHub</span>
                <span className="text-white">/Esakkiraj-05</span>
              </div>
            </div>

            <p className="text-center text-[10px] font-mono text-slate-500">
              Click anywhere to flip front ↺
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
