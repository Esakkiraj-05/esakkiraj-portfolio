import { test as base, expect } from '@playwright/test';
import { PortfolioPage } from '../pages/PortfolioPage';

interface PortfolioFixtures {
  portfolioPage: PortfolioPage;
}

export const test = base.extend<PortfolioFixtures>({
  portfolioPage: async ({ page }, use) => {
    const portfolioPage = new PortfolioPage(page);
    await portfolioPage.goto();
    await use(portfolioPage);
  },
});

export { expect };
