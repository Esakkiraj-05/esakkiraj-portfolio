import { test, expect } from '../fixtures/portfolio.fixture';

const VIEWPORTS = [
  { name: 'small-mobile-320', width: 320, height: 568 },
  { name: 'mobile-375', width: 375, height: 812 },
  { name: 'desktop-1280', width: 1280, height: 800 },
];

test.describe('Responsive Layout', () => {
  for (const vp of VIEWPORTS) {
    test(`no horizontal overflow and core CTAs visible at ${vp.name}`, async ({
      page,
      portfolioPage,
    }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await portfolioPage.goto();

      await expect(portfolioPage.heroHeading).toBeVisible();
      await expect(portfolioPage.viewQaLabLink).toBeVisible();

      const overflowPx = await portfolioPage.getHorizontalOverflowPx();
      expect(overflowPx).toBeLessThanOrEqual(0);
    });
  }
});
