import { test, expect } from '../fixtures/portfolio.fixture';

test.describe('Resume Download', () => {
  test('all resume links reference esakkiraj_QA_resume.pdf and return HTTP 200 PDF', async ({
    request,
    portfolioPage,
  }) => {
    const linkCount = await portfolioPage.resumeLinks.count();
    expect(linkCount).toBeGreaterThanOrEqual(3);

    for (let i = 0; i < linkCount; i++) {
      const link = portfolioPage.resumeLinks.nth(i);
      await expect(link).toHaveAttribute('href', '/esakkiraj_QA_resume.pdf');
      await expect(link).toHaveAttribute('download', 'esakkiraj_QA_resume.pdf');
    }

    const response = await request.get('/esakkiraj_QA_resume.pdf');
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/pdf');

    const body = await response.body();
    expect(body.subarray(0, 5).toString('utf8')).toBe('%PDF-');
  });
});
