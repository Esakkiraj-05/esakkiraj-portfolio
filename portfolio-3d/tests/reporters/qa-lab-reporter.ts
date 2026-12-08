import fs from 'node:fs';
import path from 'node:path';
import type {
  FullConfig,
  FullResult,
  Reporter,
  Suite,
  TestCase,
  TestResult,
} from '@playwright/test/reporter';

const FILE_TO_CATEGORY: Record<string, string> = {
  'smoke.spec.ts': 'smoke',
  'navigation.spec.ts': 'navigation',
  'links.spec.ts': 'external-links',
  'resume.spec.ts': 'resume',
  'contact.spec.ts': 'contact',
  'responsive.spec.ts': 'responsive',
  'accessibility.spec.ts': 'accessibility',
};

interface CategoryState {
  passed: boolean;
  failed: boolean;
  browsers: Set<string>;
  durationMs: number;
}

class QaLabReporter implements Reporter {
  private categories = new Map<string, CategoryState>();
  private allBrowsers = new Set<string>();
  private startTime = 0;

  onBegin(_config: FullConfig, _suite: Suite): void {
    this.startTime = Date.now();
  }

  onTestEnd(test: TestCase, result: TestResult): void {
    const fileName = path.basename(test.location.file);
    const categoryId = FILE_TO_CATEGORY[fileName];
    if (!categoryId) return;

    const projectName = test.parent.project()?.name ?? 'chromium';
    this.allBrowsers.add(projectName);

    const existing = this.categories.get(categoryId) ?? {
      passed: false,
      failed: false,
      browsers: new Set<string>(),
      durationMs: 0,
    };

    existing.browsers.add(projectName);
    existing.durationMs += result.duration;

    if (result.status === 'passed') {
      existing.passed = true;
    } else if (result.status !== 'skipped') {
      existing.failed = true;
    }

    this.categories.set(categoryId, existing);
  }

  onEnd(result: FullResult): void {
    const serializedCategories: Record<
      string,
      { status: 'passed' | 'failed' | 'skipped'; browsers: string[]; durationMs: number }
    > = {};

    for (const [categoryId, state] of this.categories.entries()) {
      serializedCategories[categoryId] = {
        status: state.failed ? 'failed' : state.passed ? 'passed' : 'skipped',
        browsers: Array.from(state.browsers),
        durationMs: Math.round(state.durationMs),
      };
    }

    const payload = {
      available: this.categories.size > 0,
      generatedAt: new Date().toISOString(),
      browsers: Array.from(this.allBrowsers),
      status: result.status === 'passed' ? 'passed' : 'failed',
      durationMs: Date.now() - this.startTime,
      categories: serializedCategories,
    };

    const outputPath = path.resolve(process.cwd(), 'src/data/qa-results.json');
    fs.writeFileSync(outputPath, `${JSON.stringify(payload, null, 2)}\n`, 'utf-8');
  }
}

export default QaLabReporter;
