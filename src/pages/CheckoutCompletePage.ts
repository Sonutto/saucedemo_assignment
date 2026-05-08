import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**

 * หน้าสุดท้ายหลังสั่งซื้อสำเร็จ — แสดง "Thank you for your order!"
 */
export class CheckoutCompletePage extends BasePage {
  private readonly completeHeader: Locator;
  private readonly completeText: Locator;
  private readonly menuButton: Locator;
  private readonly logoutLink: Locator;

  constructor(page: Page) {
    super(page);
    this.completeHeader = page.locator('[data-test="complete-header"]');
    this.completeText   = page.locator('[data-test="complete-text"]');
    this.menuButton     = page.locator('#react-burger-menu-btn');
    this.logoutLink     = page.locator('#logout_sidebar_link');
  }

  /**
   * คืน Locator ของ header สำหรับ test assert
   */
  getConfirmationHeader(): Locator {
    return this.completeHeader;
  }

  /**
   * คืน Locator ของ confirmation text
   */
  getConfirmationText(): Locator {
    return this.completeText;
  }

  /**
   * Logout ผ่าน burger menu (เหมือน InventoryPage)
   */
  async logout(): Promise<void> {
    await this.menuButton.click();
    await this.logoutLink.click();
  }
}
