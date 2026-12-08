import React from 'react';
import {
  FlaskConical,
  CheckCircle2,
  XCircle,
  ExternalLink,
  GitBranch,
  Globe,
  Clock,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/content';
import qaResultsJson from '../../data/qa-results.json';
import { AutomationTerminal } from './AutomationTerminal';

interface CategoryResult {
  status: 'passed' | 'failed' | 'skipped' | 'unknown';
  browsers: string[];
  durationMs: number;
}

interface QaResults {
  available: boolean;
  generatedAt: string | null;
  browsers: string[];
  status?: 'passed' | 'failed';
  durationMs?: number;
  categories: Record<string, CategoryResult>;
}

const qaResults = qaResultsJson as QaResults;

export const QALab: React.FC = () => {
  const formattedDate = qaResults.generatedAt
    ? new Date(qaResults.generatedAt).toLocaleString('en-US', {
        dateStyle: 'medium',
        timeStyle: 'short',
      })
    : null;

  return (
    <div className="w-full space-y-8">
      {/* Top Overview & GitHub CTA */}
      <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/95 border border-slate-800  shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-theme-primary/15 border border-theme-primary/30 text-theme-primary font-mono text-xs font-bold uppercase">
              <FlaskConical className="w-4 h-4" aria-hidden="true" />
              <span>Playwright + TypeScript Suite</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold font-display text-white">
              Testing This Portfolio With Page Object Model &amp; Fixtures
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
              This portfolio includes a real Playwright + TypeScript test suite in{' '}
              <code className="px-1.5 py-0.5 rounded bg-slate-950 border border-slate-800 text-theme-primary font-mono text-xs">
                /tests
              </code>{' '}
              executing across Chromium, Firefox, and WebKit, with a GitHub Actions workflow that runs on every push and saves the HTML report.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={PORTFOLIO_DATA.personal.qaLabGithubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-theme-primary hover:bg-theme-primaryHover text-slate-950 font-mono text-xs font-bold transition-all shadow-lg shadow-theme-primaryDim hover:scale-105 active:scale-95"
            >
              <GitBranch className="w-4 h-4" aria-hidden="true" />
              <span>View Tests on GitHub</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Real Latest Run Results (Only shown when real report JSON is available) */}
        {qaResults.available && (
          <div className="mt-6 pt-5 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-bold border ${
                  qaResults.status === 'passed'
                    ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
                    : 'bg-rose-500/15 border-rose-500/30 text-rose-300'
                }`}
              >
                {qaResults.status === 'passed' ? (
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>Latest Run: {qaResults.status?.toUpperCase()}</span>
              </span>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950 border border-slate-800 text-slate-200">
                <Globe className="w-3.5 h-3.5 text-theme-primary" aria-hidden="true" />
                <span>{qaResults.browsers.join(' · ')}</span>
              </span>
            </div>

            {formattedDate && (
              <span className="inline-flex items-center gap-1.5 text-slate-400">
                <Clock className="w-3.5 h-3.5 text-theme-primary" aria-hidden="true" />
                <span>Last executed: {formattedDate}</span>
              </span>
            )}
          </div>
        )}
      </div>

      {/* 7 Test Category Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {PORTFOLIO_DATA.qaLabCategories.map((cat) => {
          const result = qaResults.available ? qaResults.categories[cat.id] : undefined;

          return (
            <div
              key={cat.id}
              className="p-6 rounded-3xl bg-slate-900/95 border border-slate-800 hover:border-theme-primary/40 transition-all duration-300  flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <span className="font-mono text-[11px] text-theme-primary font-bold">
                    {cat.specFile}
                  </span>

                  {qaResults.available && result && (
                    <span
                      className={`px-2 py-0.5 rounded-full font-mono text-[10px] font-bold uppercase border shrink-0 ${
                        result.status === 'passed'
                          ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
                          : 'bg-rose-500/15 border-rose-500/30 text-rose-300'
                      }`}
                    >
                      {result.status}
                    </span>
                  )}
                </div>

                <h4 className="text-base font-bold font-display text-white mb-2">
                  {cat.title}
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed font-sans mb-4">
                  {cat.description}
                </p>
              </div>

              <ul className="space-y-1.5 pt-3 border-t border-slate-800/80">
                {cat.assertions.map((assertion) => (
                  <li
                    key={assertion}
                    className="flex items-start gap-2 text-[11px] font-mono text-slate-200"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-theme-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{assertion}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      {/* Interactive Suite Terminal */}
      <AutomationTerminal />
    </div>
  );
};
