import { test, expect } from '../fixtures/portfolio.fixture';

test.describe('External Links Integrity', () => {
  test('social and contact links have valid verified URLs and security attributes', async ({
    page,
    portfolioPage,
  }) => {
    void portfolioPage;
    const linkedinLinks = page.locator('a[href="https://www.linkedin.com/in/esakkiraj05"]');
    const githubLinks = page.locator('a[href="https://github.com/Esakkiraj-05"]');

    expect(await linkedinLinks.count()).toBeGreaterThanOrEqual(2);
    expect(await githubLinks.count()).toBeGreaterThanOrEqual(2);

    for (const locatorGroup of [linkedinLinks, githubLinks]) {
      const count = await locatorGroup.count();
      for (let i = 0; i < count; i++) {
        const link = locatorGroup.nth(i);
        await expect(link).toHaveAttribute('target', '_blank');
        const rel = await link.getAttribute('rel');
        expect(rel).toContain('noopener');
        expect(rel).toContain('noreferrer');
      }
    }

    const emailLink = page.locator('a[href="mailto:esakkirajraj2005@gmail.com"]').first();
    const phoneLink = page.locator('a[href="tel:+918220693770"]').first();
    await emailLink.scrollIntoViewIfNeeded();
    await expect(emailLink).toBeVisible();
    await phoneLink.scrollIntoViewIfNeeded();
    await expect(phoneLink).toBeVisible();
  });
});
