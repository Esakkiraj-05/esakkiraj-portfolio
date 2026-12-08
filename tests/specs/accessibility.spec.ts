import { test, expect } from '../fixtures/portfolio.fixture';

test.describe('Basic Accessibility', () => {
  test('has skip link, semantic landmarks, single H1, and labeled form fields', async ({
    page,
    portfolioPage,
  }) => {
    await expect(portfolioPage.skipLink).toHaveAttribute('href', '#main-content');
    await portfolioPage.skipLink.focus();
    await expect(portfolioPage.skipLink).toBeFocused();

    await expect(page.locator('header')).toHaveCount(1);
    await expect(page.locator('main#main-content')).toHaveCount(1);
    await expect(page.locator('footer')).toHaveCount(1);
    await expect(page.locator('h1')).toHaveCount(1);

    await expect(page.locator('label[for="contact-name"]')).toBeVisible();
    await expect(page.locator('label[for="contact-email"]')).toBeVisible();
    await expect(page.locator('label[for="contact-message"]')).toBeVisible();

    const images = page.locator('img');
    const imgCount = await images.count();
    for (let i = 0; i < imgCount; i++) {
      const alt = await images.nth(i).getAttribute('alt');
      expect(alt?.trim().length ?? 0).toBeGreaterThan(0);
    }
  });
});
