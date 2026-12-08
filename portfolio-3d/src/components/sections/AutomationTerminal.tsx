import React, { useState } from 'react';
import { Terminal, CheckCircle2, XCircle, Clock, FileCode2 } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/content';
import qaResultsJson from '../../data/qa-results.json';

interface CategoryResult {
  status: 'passed' | 'failed' | 'skipped' | 'unknown';
  browsers: string[];
  durationMs: number;
}

interface QaResults {
  available: boolean;
  generatedAt: string | null;
  browsers: string[];
  status?: string;
  durationMs?: number;
  categories: Record<string, CategoryResult>;
}

const qaResults = qaResultsJson as QaResults;

export const AutomationTerminal: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'runner' | 'structure'>('runner');

  const structureLines = [
    'playwright.config.ts              # Chromium, Firefox, WebKit + HTML/JSON reporters',
    'tests/fixtures/portfolio.fixture.ts # Shared PortfolioPage POM fixture',
    'tests/pages/PortfolioPage.ts      # Page Object Model locators & actions',
    'tests/reporters/qa-lab-reporter.ts # Syncs latest run status to QA Lab',
    'tests/specs/smoke.spec.ts         # Homepage hero & console error checks',
    'tests/specs/navigation.spec.ts    # Navbar & anchor link scrolling',
    'tests/specs/links.spec.ts         # External links & contact href checks',
    'tests/specs/resume.spec.ts        # esakkiraj_QA_resume.pdf HTTP 200 check',
    'tests/specs/contact.spec.ts       # Form validation (positive, negative, honeypot)',
    'tests/specs/responsive.spec.ts    # 320px, 375px & desktop overflow checks',
    'tests/specs/accessibility.spec.ts # Skip link, landmarks, labels & alt text',
    '.github/workflows/playwright.yml  # CI pipeline saving HTML report on push',
  ];

  return (
    <div className="w-full rounded-2xl bg-slate-950 border border-slate-800 shadow-2xl overflow-hidden font-mono">
      {/* Terminal Title Bar */}
      <div className="px-4 py-3 bg-slate-900 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" aria-hidden="true" />
          <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" aria-hidden="true" />
          <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" aria-hidden="true" />
          <span className="ml-2 text-xs text-slate-300 font-semibold flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-theme-primary" aria-hidden="true" />
            <span>qa-lab — playwright</span>
          </span>
        </div>

        {/* Tab Switcher */}
        <div className="flex rounded-lg bg-slate-800/90 p-0.5 border border-slate-700/70">
          <button
            type="button"
            onClick={() => setActiveTab('runner')}
            className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all ${
              activeTab === 'runner'
                ? 'bg-theme-primary text-slate-950 shadow-sm'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Test Suites
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('structure')}
            className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all ${
              activeTab === 'structure'
                ? 'bg-theme-primary text-slate-950 shadow-sm'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            POM &amp; Fixtures
          </button>
        </div>
      </div>

      {/* Terminal Body */}
      <div className="p-5 sm:p-6 text-xs sm:text-[13px] leading-relaxed text-slate-200 bg-[#080C14] overflow-x-auto">
        <div className="text-slate-400 mb-4 flex flex-wrap items-center gap-2">
          <span className="text-theme-primary font-bold">esakkiraj@portfolio</span>
          <span>:</span>
          <span className="text-cyan-300">~/portfolio-3d</span>
          <span>$</span>
          <span className="text-white font-semibold">
            {activeTab === 'runner' ? 'npx playwright test' : 'tree tests/'}
          </span>
        </div>

        {activeTab === 'runner' ? (
          <div className="space-y-2.5">
            {PORTFOLIO_DATA.qaLabCategories.map((cat) => {
              const res = qaResults.available ? qaResults.categories[cat.id] : undefined;
              const isPassed = res?.status === 'passed';
              const isFailed = res?.status === 'failed';

              return (
                <div
                  key={cat.id}
                  className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-900/60 border border-slate-800/80"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    {isFailed ? (
                      <XCircle className="w-4 h-4 text-rose-400 shrink-0" aria-hidden="true" />
                    ) : isPassed ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                    ) : (
                      <FileCode2 className="w-4 h-4 text-theme-primary shrink-0" aria-hidden="true" />
                    )}
                    <span className="text-slate-100 font-semibold truncate">{cat.specFile}</span>
                    <span className="text-slate-400 hidden sm:inline">— {cat.title}</span>
                  </div>

                  {qaResults.available && res && (
                    <div className="flex items-center gap-2 text-[11px]">
                      <span
                        className={`px-2 py-0.5 rounded font-bold uppercase ${
                          isPassed
                            ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                            : 'bg-rose-500/15 text-rose-300 border border-rose-500/30'
                        }`}
                      >
                        {res.status}
                      </span>
                      <span className="text-slate-300 flex items-center gap-1 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                        <Clock className="w-3 h-3 text-theme-primary" aria-hidden="true" />
                        {(res.durationMs / 1000).toFixed(2)}s
                      </span>
                    </div>
                  )}
                </div>
              );
            })}

            {qaResults.available && qaResults.status && (
              <div className="mt-4 pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span
                  className={`px-2.5 py-1 rounded font-bold border ${
                    qaResults.status === 'passed'
                      ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                      : 'bg-rose-500/15 text-rose-300 border-rose-500/30'
                  }`}
                >
                  Latest Run: {qaResults.status.toUpperCase()} ({qaResults.browsers.join(' · ')})
                </span>
                {qaResults.durationMs !== undefined && (
                  <span className="text-slate-400">
                    Total duration: {(qaResults.durationMs / 1000).toFixed(2)}s
                  </span>
                )}
              </div>
            )}
          </div>
        ) : (
          <pre className="text-xs text-slate-200 leading-6 whitespace-pre overflow-x-auto">
            {structureLines.join('\n')}
          </pre>
        )}
      </div>
    </div>
  );
};
