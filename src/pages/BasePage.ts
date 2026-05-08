import { Page, expect } from '@playwright/test';

/**
 * BasePage
 * ----------------------------------------------------------------
 * ทำให้แก้ logic เหล่านี้ที่เดียว ใช้ได้ทุกหน้า
 */
export class BasePage {
  // protected = subclass เข้าถึงได้ แต่ test เข้าถึงไม่ได้
  // readonly = ตั้งค่าได้ครั้งเดียวใน constructor เปลี่ยนทีหลังไม่ได้
  constructor(protected readonly page: Page) {}

  /**
   */
  async goto(path: string = '/'): Promise<void> {
    await this.page.goto(path);
  }

  /**
   * ตรวจสอบว่า URL ปัจจุบันตรงกับที่คาดหวัง
   */
  async expectUrl(urlPart: string | RegExp): Promise<void> {
    await expect(this.page).toHaveURL(urlPart);
  }

  /**
   * คืนค่า title ของหน้าเว็บปัจจุบัน
   */
  async getTitle(): Promise<string> {
    return this.page.title();
  }
}
