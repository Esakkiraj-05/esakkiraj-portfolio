import React from 'react';
import { FolderGit2, ShieldCheck, ExternalLink, Clock } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/content';

export const Projects: React.FC = () => {
  return (
    <div className="w-full space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {PORTFOLIO_DATA.academicProjects.map((project) => (
          <article
            key={project.id}
            className="p-6 sm:p-8 rounded-3xl bg-slate-900/95 border border-slate-800 hover:border-theme-primary/40 transition-all duration-300  shadow-xl flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="px-3 py-1 rounded-full bg-theme-primary/15 border border-theme-primary/30 text-theme-primary font-mono text-xs font-bold uppercase">
                  {project.category}
                </span>
                <span className="font-mono text-xs text-slate-400">
                  {project.id}
                </span>
              </div>

              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center text-theme-primary shrink-0 mt-0.5">
                  <FolderGit2 className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold font-display text-white leading-snug">
                  {project.title}
                </h3>
              </div>

              <div className="space-y-4 text-xs sm:text-sm text-slate-300 font-sans">
                <div>
                  <span className="block font-mono text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    Purpose
                  </span>
                  <p className="leading-relaxed">{project.purpose}</p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-950/75 border border-slate-800">
                  <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-300 mb-1.5">
                    <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                    <span>What I Tested</span>
                  </div>
                  <p className="leading-relaxed text-slate-200">{project.whatITested}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-[11px] font-mono text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-theme-primary hover:underline"
                >
                  <span>View Repository</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* Clearly Marked Future Automation Projects Slot */}
      <div
        id="automation-projects-upcoming"
        className="p-6 sm:p-8 rounded-3xl bg-slate-900/90 border border-dashed border-slate-700  flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
      >
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-2xl bg-theme-primary/10 border border-theme-primary/30 flex items-center justify-center text-theme-primary shrink-0">
            <Clock className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <h3 className="text-base sm:text-lg font-bold font-display text-white">
                Automation Projects
              </h3>
              <span className="px-2.5 py-0.5 rounded-full bg-slate-800 border border-slate-700 text-[11px] font-mono text-slate-300">
                Upcoming Slot
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 font-sans max-w-2xl">
              Reserved for upcoming standalone Playwright, Appium, and Postman API automation repositories. In the meantime, inspect the live Playwright + TypeScript suite running against this portfolio in the{' '}
              <a href="#qa-lab" className="text-theme-primary hover:underline font-mono font-semibold">
                QA Lab
              </a>{' '}
              section above.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
