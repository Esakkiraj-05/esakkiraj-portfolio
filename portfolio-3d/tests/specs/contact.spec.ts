import { test, expect } from '../fixtures/portfolio.fixture';

test.describe('Contact Form Validation', () => {
  test('negative: blocks empty submission with clear field errors', async ({ portfolioPage }) => {
    await portfolioPage.contactSubmitButton.scrollIntoViewIfNeeded();
    await portfolioPage.contactSubmitButton.click();

    await expect(portfolioPage.contactNameError).toBeVisible();
    await expect(portfolioPage.contactEmailError).toBeVisible();
    await expect(portfolioPage.contactMessageError).toBeVisible();
    await expect(portfolioPage.contactSuccessBanner).toBeHidden();
  });

  test('negative: rejects invalid email format and short message', async ({ portfolioPage }) => {
    await portfolioPage.fillAndSubmitContact({
      name: 'Recruiter Test',
      email: 'invalid-email',
      message: 'Too short',
    });

    await expect(portfolioPage.contactEmailError).toBeVisible();
    await expect(portfolioPage.contactMessageError).toBeVisible();
    await expect(portfolioPage.contactSuccessBanner).toBeHidden();
  });

  test('positive: submits valid form and shows confirmation', async ({ portfolioPage }) => {
    await portfolioPage.fillAndSubmitContact({
      name: 'QA Hiring Team',
      email: 'hiring@example.com',
      message: 'Interested in discussing an entry-level QA Engineer opportunity.',
    });

    await expect(portfolioPage.contactSuccessBanner).toBeVisible();
    await expect(portfolioPage.contactNameInput).toHaveValue('');
    await expect(portfolioPage.contactEmailInput).toHaveValue('');
    await expect(portfolioPage.contactMessageInput).toHaveValue('');
  });

  test('honeypot: drops bot submission when hidden field is filled', async ({ portfolioPage }) => {
    await portfolioPage.fillAndSubmitContact({
      name: 'Bot',
      email: 'bad',
      message: 'spam',
      website: 'https://spam.example.com',
    });

    await expect(portfolioPage.contactNameError).toBeHidden();
    await expect(portfolioPage.contactEmailError).toBeHidden();
    await expect(portfolioPage.contactMessageError).toBeHidden();
  });
});
