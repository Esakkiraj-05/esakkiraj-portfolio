import React from 'react';
import { FileDown, FlaskConical, Linkedin, Github } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/content';
import { HeroScene } from '../3d/HeroScene';

interface HeroProps {
  themeColor: string;
  themeBg: string;
}

export const Hero: React.FC<HeroProps> = ({ themeColor, themeBg }) => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden"
    >
      {/* Background ambient lighting glow */}
      <div
        className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full pointer-events-none opacity-25 transition-colors duration-700"
        style={{ background: `radial-gradient(circle, ${themeColor} 0%, transparent 70%)` }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-[440px] h-[440px] rounded-full pointer-events-none opacity-20 transition-colors duration-700"
        style={{ background: `radial-gradient(circle, ${themeColor} 0%, transparent 70%)` }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Headline & Intro */}
          <div className="lg:col-span-6 space-y-6 text-left">
            {/* Location / Status Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/85 border border-slate-700/80 shadow-inner backdrop-blur-md text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
              <span className="text-slate-200 font-semibold">
                // {PORTFOLIO_DATA.personal.location}
              </span>
              <span className="text-theme-primary font-bold hidden sm:inline">
                · {PORTFOLIO_DATA.personal.status}
              </span>
            </div>

            {/* Name & Title */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-6xl xl:text-7xl font-black font-display tracking-tight text-theme-text leading-[1.05]">
                {PORTFOLIO_DATA.personal.name}
              </h1>
              <p className="text-lg sm:text-xl font-bold font-mono text-theme-primary">
                {PORTFOLIO_DATA.personal.role}
              </p>
            </div>

            {/* One honest value line */}
            <p className="text-base sm:text-lg text-theme-muted font-sans leading-relaxed max-w-xl">
              {PORTFOLIO_DATA.personal.valueLine}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={PORTFOLIO_DATA.personal.resumePath}
                download={PORTFOLIO_DATA.personal.resumeFileName}
                className="flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-theme-primary hover:bg-theme-primaryHover text-slate-950 font-mono text-xs sm:text-sm font-bold transition-all shadow-xl shadow-theme-primaryDim hover:scale-105 active:scale-95"
              >
                <FileDown className="w-4 h-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <a
                href="#qa-lab"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('qa-lab');
                }}
                className="flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-slate-900/90 hover:bg-slate-800 text-slate-100 hover:text-white font-mono text-xs sm:text-sm font-semibold transition-all border border-slate-700 hover:border-theme-primary/60 hover:scale-105 active:scale-95 shadow-lg backdrop-blur-md"
              >
                <FlaskConical className="w-4 h-4 text-theme-primary" aria-hidden="true" />
                <span>View QA Lab</span>
              </a>

              <a
                href={PORTFOLIO_DATA.personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-3.5 rounded-2xl bg-slate-900/85 hover:bg-slate-800 text-slate-200 hover:text-white font-mono text-xs sm:text-sm font-semibold transition-all border border-slate-700 hover:border-blue-400/60 shadow-lg"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4 text-blue-400" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <a
                href={PORTFOLIO_DATA.personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-3.5 rounded-2xl bg-slate-900/85 hover:bg-slate-800 text-slate-200 hover:text-white font-mono text-xs sm:text-sm font-semibold transition-all border border-slate-700 hover:border-purple-400/60 shadow-lg"
                aria-label="GitHub Profile"
              >
                <Github className="w-4 h-4 text-purple-400" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            </div>

            {/* Highlight Chips */}
            <div className="pt-5 border-t border-theme-border flex flex-wrap gap-2.5" aria-label="Key QA highlights">
              {PORTFOLIO_DATA.personal.heroChips.map((chip) => (
                <span
                  key={chip}
                  className="px-3.5 py-1.5 rounded-xl bg-slate-900/90 border border-slate-700/80 text-xs font-mono font-semibold text-slate-100 shadow-sm"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive 3D Physics Lanyard ID Card */}
          <div className="lg:col-span-6 flex items-center justify-center relative">
            <HeroScene themeColor={themeColor} themeBg={themeBg} />
          </div>
        </div>
      </div>
    </section>
  );
};
