import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * InventoryPage
 * URL: /inventory.html
 * หน้าแสดงรายการสินค้า — user ดู, เลือก, และเพิ่มสินค้าใส่ตะกร้าจากที่นี่
 */
export class InventoryPage extends BasePage {
  private readonly cartBadge: Locator;
  private readonly cartLink: Locator;
  private readonly inventoryItems: Locator;
  private readonly menuButton: Locator;
  private readonly logoutLink: Locator;

  constructor(page: Page) {
    super(page);
    this.cartBadge      = page.locator('[data-test="shopping-cart-badge"]');
    this.cartLink       = page.locator('[data-test="shopping-cart-link"]');
    this.inventoryItems = page.locator('[data-test="inventory-item"]');
    this.menuButton     = page.locator('#react-burger-menu-btn');
    this.logoutLink     = page.locator('#logout_sidebar_link');
  }

  /**
   * เพิ่มสินค้า 1 ชิ้นใส่ตะกร้า (ตามชื่อสินค้า)
   */
  async addProductToCart(productName: string): Promise<void> {
    const slug = productName.toLowerCase().replace(/\s+/g, '-');
    await this.page.locator(`[data-test="add-to-cart-${slug}"]`).click();
  }

  /**
   * เพิ่มสินค้าหลายชิ้นใส่ตะกร้าทีละชิ้น
   */
  async addProductsToCart(productNames: string[]): Promise<void> {
    for (const name of productNames) {
      await this.addProductToCart(name);
    }
  }

  /**
   * อ่านจำนวนสินค้าในตะกร้าจาก badge
   */
  async getCartCount(): Promise<number> {
    // ถ้า badge ไม่แสดง = ไม่มีสินค้าในตะกร้า
    if (!(await this.cartBadge.isVisible())) {
      return 0;
    }
    const text = await this.cartBadge.textContent();
    return text ? parseInt(text, 10) : 0;
  }

  /**
   * เปิดหน้าตะกร้าสินค้า
   */
  async openCart(): Promise<void> {
    await this.cartLink.click();
  }

  /**
   * Logout ผ่าน burger menu
   */
  async logout(): Promise<void> {
    await this.menuButton.click();
    await this.logoutLink.click();
  }
}
