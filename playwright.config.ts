import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright Configuration
 * Docs: https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  // โฟลเดอร์ที่เก็บไฟล์ test ทั้งหมด
  testDir: './src/tests',

  // ถ้ามี .only() ใน test แต่เผลอ commit ขึ้นมา CI จะ fail (กัน human error)
  forbidOnly: !!process.env.CI,

  // ใน CI ให้ retry 2 ครั้ง ถ้า fail (กัน flaky test) — local ไม่ retry
  retries: process.env.CI ? 2 : 0,

  // จำนวน worker (parallel) — CI ใช้ 1 worker เพื่อความ stable
  workers: process.env.CI ? 1 : undefined,

  // Reporter: html ดูง่าย, list แสดงผลใน terminal แบบสรุป
  reporter: [['html', { open: 'never' }], ['list']],

  // ค่า default ที่ใช้ในทุก test
  use: {
    // ตั้ง baseURL ทำให้เรียก page.goto('/') ได้เลย ไม่ต้องพิมพ์ URL เต็ม
    baseURL: 'https://www.saucedemo.com',

    // เก็บ trace ไว้ดู debug ตอนที่ test fail แล้ว retry ครั้งแรก
    trace: 'on-first-retry',

    // เก็บ screenshot เฉพาะตอนที่ test fail
    screenshot: 'only-on-failure',

    // เก็บ video เฉพาะตอนที่ test fail
    video: 'retain-on-failure',

    // Timeout 10 วินาทีสำหรับ action เช่น click, fill (default = 0 คือไม่มี timeout)
    actionTimeout: 10_000,

    // Timeout 30 วินาทีสำหรับ navigation
    navigationTimeout: 30_000,
  },

  // รัน test กับหลาย browser ได้ — เริ่มจาก Chromium ก่อน
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    // เปิด comment ถ้าอยากรัน Firefox/WebKit ด้วย
    // { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    // { name: 'webkit',  use: { ...devices['Desktop Safari'] } },
  ],
});
