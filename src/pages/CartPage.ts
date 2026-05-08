import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * หน้าตะกร้าสินค้า — user ตรวจสอบสินค้าที่เลือกก่อนไป checkout
 */
export class CartPage extends BasePage {
  private readonly cartItems: Locator;
  private readonly itemNames: Locator;
  private readonly checkoutButton: Locator;

  constructor(page: Page) {
    super(page);
    this.cartItems      = page.locator('[data-test="inventory-item"]');
    this.itemNames      = page.locator('[data-test="inventory-item-name"]');
    this.checkoutButton = page.locator('[data-test="checkout"]');
  }

  /**
   * คืน array ของชื่อสินค้าทั้งหมดในตะกร้า
   */
  async getItemNames(): Promise<string[]> {
    return this.itemNames.allTextContents();
  }

  /**
   * นับจำนวนสินค้าในตะกร้า (จากจำนวน element)
   */
  async getItemCount(): Promise<number> {
    return this.cartItems.count();
  }

  /**
   * คลิกปุ่ม Checkout เพื่อไปหน้า customer info
   */
  async clickCheckout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
