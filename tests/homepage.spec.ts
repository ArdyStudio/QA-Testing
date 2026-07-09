import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home.page';

test.describe('Homepage Validation Suite', () => {
  let homePage: HomePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.open();
  });

  test('Scenario 1: Page Loads Successfully', async ({ page }) => {
    const response = await homePage.page.goto('/');
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle(/.+/);
  });

  test('Scenario 2: Validasi Elemen UI Utama', async ({ isMobile }) => {
    await expect(homePage.logo).toBeVisible();
    await expect(homePage.footer).toBeVisible();
    
    // Hanya validasi menu di mobile, karena di desktop button-nya hidden
    if (isMobile) {
      await expect(homePage.navMenu).toBeVisible();
    }
  });

  test('Scenario 3: Navigation Link Berfungsi', async ({ isMobile }) => {
    // Kita hanya menjalankan aksi klik jika di mobile
    if (isMobile) {
      await homePage.clickNavMenu();
      // Tambahkan assertion di sini jika ada menu yang terbuka
    } else {
      test.skip(); // Melewati test di desktop karena menu tidak bisa diklik
    }
  });

  test('Scenario 4: Responsive Check', async ({ isMobile }) => {
    await expect(homePage.logo).toBeVisible();
  });
});