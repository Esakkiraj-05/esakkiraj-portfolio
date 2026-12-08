import React from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/content';

export const TestingProcess: React.FC = () => {
  return (
    <div className="w-full space-y-6">
      {/* Process Flow Ribbon */}
      <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs font-mono text-slate-200">
        {PORTFOLIO_DATA.approachSteps.map((step, idx) => (
          <React.Fragment key={step.step}>
            <span className="px-3 py-1 rounded-lg bg-slate-950 border border-slate-800 text-slate-100">
              <span className="text-theme-primary font-bold mr-1">0{step.step}.</span>
              {step.title}
            </span>
            {idx < PORTFOLIO_DATA.approachSteps.length - 1 && (
              <ArrowRight className="w-3.5 h-3.5 text-theme-primary hidden sm:inline" aria-hidden="true" />
            )}
          </React.Fragment>
        ))}
      </div>

      {/* 5 Step Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {PORTFOLIO_DATA.approachSteps.map((step) => (
          <div
            key={step.step}
            className="p-5 rounded-3xl bg-slate-900/95 border border-slate-800 hover:border-theme-primary/50 transition-all duration-300  group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="w-9 h-9 rounded-xl bg-theme-primary/15 border border-theme-primary/30 text-theme-primary font-mono text-sm font-bold flex items-center justify-center group-hover:scale-110 transition-transform">
                  0{step.step}
                </span>
                <span className="text-[11px] font-mono text-slate-400">
                  Step {step.step} of {PORTFOLIO_DATA.approachSteps.length}
                </span>
              </div>

              <h3 className="text-base font-bold font-display text-white mb-2 group-hover:text-theme-primary transition-colors">
                {step.title}
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed font-sans mb-4">
                {step.description}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-800/80">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block mb-2 font-bold">
                Outputs
              </span>
              <ul className="space-y-1.5">
                {step.artifacts.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-[11px] font-mono text-slate-200"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-theme-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
