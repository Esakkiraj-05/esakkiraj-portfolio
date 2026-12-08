import type { Locator, Page } from '@playwright/test';

export class PortfolioPage {
  readonly page: Page;
  readonly skipLink: Locator;
  readonly mainContent: Locator;
  readonly heroSection: Locator;
  readonly heroHeading: Locator;
  readonly viewQaLabLink: Locator;
  readonly resumeLinks: Locator;
  readonly desktopNavLinks: Locator;
  readonly mobileMenuButton: Locator;
  readonly contactNameInput: Locator;
  readonly contactEmailInput: Locator;
  readonly contactMessageInput: Locator;
  readonly contactHoneypotInput: Locator;
  readonly contactSubmitButton: Locator;
  readonly contactSuccessBanner: Locator;
  readonly contactNameError: Locator;
  readonly contactEmailError: Locator;
  readonly contactMessageError: Locator;

  constructor(page: Page) {
    this.page = page;
    this.skipLink = page.locator('a.skip-link');
    this.mainContent = page.locator('main#main-content');
    this.heroSection = page.locator('section#hero');
    this.heroHeading = page.locator('h1');
    this.viewQaLabLink = page.locator('section#hero a[href="#qa-lab"]');
    this.resumeLinks = page.locator('a[href$="esakkiraj_QA_resume.pdf"]');
    this.desktopNavLinks = page.locator('header nav a[href^="#"]');
    this.mobileMenuButton = page.locator('button[aria-label*="navigation menu"]');
    this.contactNameInput = page.locator('#contact-name');
    this.contactEmailInput = page.locator('#contact-email');
    this.contactMessageInput = page.locator('#contact-message');
    this.contactHoneypotInput = page.locator('#contact-website');
    this.contactSubmitButton = page.locator('section#contact button[type="submit"]');
    this.contactSuccessBanner = page.getByTestId('contact-success');
    this.contactNameError = page.locator('#contact-name-error');
    this.contactEmailError = page.locator('#contact-email-error');
    this.contactMessageError = page.locator('#contact-message-error');
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
    await this.mainContent.waitFor({ state: 'visible' });
  }

  async fillAndSubmitContact(data: {
    name: string;
    email: string;
    message: string;
    website?: string;
  }): Promise<void> {
    await this.contactNameInput.scrollIntoViewIfNeeded();
    await this.contactNameInput.fill(data.name);
    await this.contactEmailInput.fill(data.email);
    await this.contactMessageInput.fill(data.message);

    if (data.website !== undefined) {
      await this.contactHoneypotInput.evaluate((el, val) => {
        const input = el as HTMLInputElement;
        const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')?.set;
        setter?.call(input, val);
        input.dispatchEvent(new Event('input', { bubbles: true }));
      }, data.website);
    }

    await this.contactSubmitButton.click();
  }

  async getHorizontalOverflowPx(): Promise<number> {
    return this.page.evaluate(() => {
      return document.documentElement.scrollWidth - document.documentElement.clientWidth;
    });
  }
}
