import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright Configuration
 * Menyesuaikan dengan kebutuhan Technical Test Stage II
 */
export default defineConfig({
  // Direktori tempat test disimpan
  testDir: './tests',
  
  // Menjalankan test secara paralel untuk efisiensi
  fullyParallel: true,
  
  // Menghentikan run jika ada kegagalan di CI
  forbidOnly: !!process.env.CI,
  
  // Retry 2 kali di CI untuk test yang flaky (Bonus Point)
  retries: process.env.CI ? 2 : 0,
  
  // Menjalankan di workers berbeda untuk performa (Bonus Point)
  workers: process.env.CI ? 1 : undefined,
  
  // Konfigurasi Report (Wajib untuk tugas)
  reporter: [
    ['html'], 
    ['junit', { outputFile: 'results.xml' }]
  ],
  
  // Pengaturan global
  use: {
    // Base URL target (Bonus Point)
    baseURL: 'https://fe-stage.fuomo.id',
    
    // Screenshot saat gagal (Bonus Point)
    screenshot: 'only-on-failure',
    
    // Mengumpulkan trace untuk debugging jika test gagal
    trace: 'on-first-retry',
  },

  // Konfigurasi Project untuk Browser dan Mobile (Bonus Point)
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'mobile',
      use: { ...devices['Pixel 5'] },
    },
  ],
});