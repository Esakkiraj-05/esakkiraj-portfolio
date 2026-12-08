import { test, expect } from '../fixtures/portfolio.fixture';

test.describe('Navigation & Anchor Links', () => {
  test('all section anchor links resolve to existing sections', async ({
    page,
    portfolioPage,
  }) => {
    const sectionIds = [
      'hero',
      'about',
      'skills',
      'qa-lab',
      'experience',
      'projects',
      'approach',
      'education',
      'contact',
    ];

    for (const id of sectionIds) {
      await expect(page.locator(`section#${id}`)).toBeAttached();
    }

    await portfolioPage.viewQaLabLink.click();
    await expect(page.locator('section#qa-lab')).toBeInViewport({ ratio: 0.1 });
  });

  test('mobile navigation menu toggles and navigates to Experience', async ({
    page,
    portfolioPage,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await portfolioPage.goto();

    await portfolioPage.mobileMenuButton.click();
    const experienceDrawerLink = page.getByRole('link', { name: '// Experience' });
    await expect(experienceDrawerLink).toBeVisible();
    await experienceDrawerLink.click();

    await expect(page.locator('section#experience')).toBeInViewport({ ratio: 0.1 });
  });
});
