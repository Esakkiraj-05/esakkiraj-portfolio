import React from 'react';
import { ShieldCheck, MapPin, Briefcase } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/content';

export const AboutMe: React.FC = () => {
  const { personal } = PORTFOLIO_DATA;

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Honest Entry-Level Bio */}
        <div className="lg:col-span-7 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-theme-primary/15 border border-theme-primary/30 text-theme-primary font-mono text-xs font-bold uppercase">
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            <span>Quality Assurance Focus</span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-extrabold font-display text-theme-text tracking-tight leading-tight">
            Manual Precision, Automation Curiosity &amp; Practical Defect Reporting.
          </h3>

          <div className="space-y-3 text-sm sm:text-base text-theme-muted leading-relaxed font-sans">
            {personal.aboutParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="pt-2 flex flex-wrap gap-4 text-xs font-mono text-theme-muted">
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-theme-primary" aria-hidden="true" />
              <span>{personal.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Briefcase className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
              <span>{personal.availability}</span>
            </div>
          </div>
        </div>

        {/* Right Column: Verified Highlights Grid */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-4">
          {personal.aboutHighlights.map((item) => (
            <div
              key={item.label}
              className="p-5 sm:p-6 rounded-3xl bg-slate-900/95 border border-slate-800 hover:border-theme-primary/50 transition-all duration-300  group text-center"
            >
              <div className="text-2xl sm:text-3xl font-extrabold font-mono text-white group-hover:text-theme-primary transition-colors mb-1">
                {item.value}
              </div>
              <div className="text-xs font-bold font-display text-slate-200">
                {item.label}
              </div>
              <div className="text-[11px] font-mono text-slate-400 mt-1">
                {item.detail}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
