import { test, expect } from '../fixtures/portfolio.fixture';

test.describe('Homepage Smoke', () => {
  test('renders hero identity, verified chips, and SEO metadata without page errors', async ({
    page,
    portfolioPage,
  }) => {
    const pageErrors: string[] = [];
    const consoleErrors: string[] = [];

    page.on('pageerror', (err) => pageErrors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });

    await portfolioPage.goto();

    await expect(page).toHaveTitle('Esakkiraj S — QA Engineer');
    await expect(portfolioPage.heroHeading).toHaveText('Esakkiraj S');
    await expect(
      portfolioPage.heroSection
        .getByText('QA Engineer | Manual, Automation & API Testing')
        .first()
    ).toBeVisible();

    for (const chip of [
      '10,000+ test cases',
      '400+ defects',
      '2 production apps',
      'Android · iOS · Web',
    ]) {
      await expect(portfolioPage.heroSection.getByText(chip)).toBeVisible();
    }

    const canonical = page.locator('link[rel="canonical"]');
    await expect(canonical).toHaveAttribute('href', 'https://esakkiraj-portfolio.vercel.app');

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });
});
