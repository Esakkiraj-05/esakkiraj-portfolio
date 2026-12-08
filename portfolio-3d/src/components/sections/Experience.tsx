import React from 'react';
import { Calendar, MapPin, CheckCircle2, Smartphone, Receipt } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/content';

export const Experience: React.FC = () => {
  return (
    <div className="w-full max-w-5xl mx-auto">
      <div className="relative pl-6 sm:pl-10 border-l-2 border-slate-800 space-y-12">
        {PORTFOLIO_DATA.experience.map((exp, idx) => (
          <div key={idx} className="relative group">
            {/* Timeline Pin Indicator */}
            <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-slate-950 border-2 border-theme-primary flex items-center justify-center">
              <span className="w-1.5 h-1.5 rounded-full bg-theme-primary group-hover:scale-150 transition-transform" />
            </div>

            {/* Experience Card */}
            <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/95 border border-slate-800 group-hover:border-theme-primary/40 transition-all duration-300  shadow-xl">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 mb-5 border-b border-slate-800">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-xl sm:text-2xl font-bold font-display text-white">
                      {exp.role}
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-mono text-[11px] font-bold">
                      {exp.status}
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-theme-primary font-mono mt-1">
                    {exp.company}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-300">
                  <span className="flex items-center gap-1.5 bg-slate-950 px-3 py-1 rounded-full border border-slate-800">
                    <Calendar className="w-3.5 h-3.5 text-theme-primary" aria-hidden="true" />
                    {exp.period}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                    {exp.location}
                  </span>
                </div>
              </div>

              {/* Production Apps Sub-Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {exp.apps.map((app, aIdx) => (
                  <div
                    key={app.name}
                    className="p-5 rounded-2xl bg-slate-950/75 border border-slate-800 hover:border-theme-primary/40 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-theme-primary/15 border border-theme-primary/30 flex items-center justify-center text-theme-primary shrink-0">
                          {aIdx === 0 ? (
                            <Smartphone className="w-4 h-4" aria-hidden="true" />
                          ) : (
                            <Receipt className="w-4 h-4" aria-hidden="true" />
                          )}
                        </div>
                        <div>
                          <h4 className="text-sm sm:text-base font-bold font-display text-white">
                            {app.name}
                          </h4>
                          <span className="text-[11px] font-mono text-slate-400">
                            {app.platform}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-3">
                      <span className="px-2.5 py-1 rounded-lg bg-theme-primary/15 border border-theme-primary/30 text-theme-primary font-mono text-xs font-bold">
                        {app.testCases}
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-slate-200 font-mono text-xs font-semibold">
                        {app.defects}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                      {app.scope}
                    </p>
                  </div>
                ))}
              </div>

              {/* Highlights */}
              <ul className="space-y-2.5 mb-6">
                {exp.highlights.map((h, hIdx) => (
                  <li
                    key={hIdx}
                    className="flex items-start gap-3 text-xs sm:text-sm text-slate-300 leading-relaxed font-sans"
                  >
                    <CheckCircle2 className="w-4 h-4 text-theme-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              {/* Tech Badges */}
              <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-800/80">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-[11px] font-mono text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
