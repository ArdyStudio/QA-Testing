import { Page, Locator, expect } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly logo: Locator;
  readonly navMenu: Locator;
  readonly footer: Locator;

  constructor(page: Page) {
    this.page = page;
    this.logo = page.locator('header img').first();
    // Locator spesifik berdasarkan aria-label
    this.navMenu = page.getByLabel('Menu'); 
    this.footer = page.locator('footer');
  }

  async open() {
    await this.page.goto('/');
  }

  // Method ini akan mencoba klik hanya jika elemen terlihat
  async clickNavMenu() {
    if (await this.navMenu.isVisible()) {
      await this.navMenu.click();
    } else {
      console.log('Menu disembunyikan (Desktop view), tidak perlu klik.');
    }
  }
}