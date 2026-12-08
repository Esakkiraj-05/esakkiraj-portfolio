import React from 'react';
import { Award, GraduationCap, Calendar, CheckCircle2, Users } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/content';

export const CertificationsEducation: React.FC = () => {
  return (
    <div className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Left Column: Education */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-theme-primary/15 border border-theme-primary/30 flex items-center justify-center text-theme-primary">
              <GraduationCap className="w-4 h-4" aria-hidden="true" />
            </div>
            <h3 className="text-xl font-bold font-display text-theme-text">
              Education
            </h3>
          </div>

          <div className="space-y-4">
            {PORTFOLIO_DATA.education.map((edu, idx) => (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-slate-900/95 border border-slate-800 hover:border-theme-primary/40 transition-all "
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-mono text-theme-primary font-bold flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                    {edu.period}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-mono text-xs font-bold">
                    {edu.score}
                  </span>
                </div>

                <h4 className="text-base sm:text-lg font-bold font-display text-white">
                  {edu.degree}
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 font-sans mt-1">
                  {edu.institution}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Certifications & Activities */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-theme-primary/15 border border-theme-primary/30 flex items-center justify-center text-theme-primary">
              <Award className="w-4 h-4" aria-hidden="true" />
            </div>
            <h3 className="text-xl font-bold font-display text-theme-text">
              Certifications &amp; Activities
            </h3>
          </div>

          <div className="space-y-3">
            {PORTFOLIO_DATA.certifications.map((cert, idx) => (
              <div
                key={idx}
                className="p-4 sm:p-5 rounded-2xl bg-slate-900/95 border border-slate-800 hover:border-theme-primary/40 transition-all  flex items-start justify-between gap-3"
              >
                <div>
                  <div className="flex items-center gap-2">
                    {cert.kind === 'Certification' ? (
                      <CheckCircle2 className="w-4 h-4 text-theme-primary flex-shrink-0" aria-hidden="true" />
                    ) : (
                      <Users className="w-4 h-4 text-theme-primary flex-shrink-0" aria-hidden="true" />
                    )}
                    <h4 className="font-bold text-sm text-white font-sans">
                      {cert.title}
                    </h4>
                  </div>
                  <div className="text-xs text-slate-300 font-mono mt-1 ml-6">
                    {cert.issuer}
                  </div>
                </div>

                <span className="px-2.5 py-1 rounded-md bg-slate-950 border border-slate-800 text-[11px] font-mono text-slate-200 flex-shrink-0">
                  {cert.kind}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
