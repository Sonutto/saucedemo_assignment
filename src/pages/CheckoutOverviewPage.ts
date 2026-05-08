import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Type สำหรับสรุปราคา
 */
export interface PriceSummary {
  subtotal: number;
  tax: number;
  total: number;
}

/**
 * CheckoutOverviewPage
 */
export class CheckoutOverviewPage extends BasePage {
  private readonly itemPrices: Locator;
  private readonly subtotalLabel: Locator;
  private readonly taxLabel: Locator;
  private readonly totalLabel: Locator;
  private readonly finishButton: Locator;

  constructor(page: Page) {
    super(page);
    this.itemPrices    = page.locator('[data-test="inventory-item-price"]');
    this.subtotalLabel = page.locator('[data-test="subtotal-label"]');
    this.taxLabel      = page.locator('[data-test="tax-label"]');
    this.totalLabel    = page.locator('[data-test="total-label"]');
    this.finishButton  = page.locator('[data-test="finish"]');
  }

  /**
   * Helper: ดึงตัวเลขราคาออกจาก text 
   */
  private async extractPrice(locator: Locator): Promise<number> {
    const text = await locator.textContent() ?? '';
    const match = text.match(/\$([\d.]+)/);
    if (!match) {
      throw new Error(`Cannot extract price from text: "${text}"`);
    }
    return parseFloat(match[1]);
  }

  /**
   * อ่าน subtotal, tax, total จากหน้าเว็บ คืนเป็น object
   */
  async getPriceSummary(): Promise<PriceSummary> {
    const [subtotal, tax, total] = await Promise.all([
      this.extractPrice(this.subtotalLabel),
      this.extractPrice(this.taxLabel),
      this.extractPrice(this.totalLabel),
    ]);
    return { subtotal, tax, total };
  }

  /**
   * คำนวณ subtotal จากการรวมราคาสินค้าทุกชิ้นในตะกร้า
   */
  async sumItemPrices(): Promise<number> {
    const count = await this.itemPrices.count();
    let sum = 0;
    for (let i = 0; i < count; i++) {
      sum += await this.extractPrice(this.itemPrices.nth(i));
    }
    return sum;
  }

  /**
   * กดปุ่ม Finish เพื่อยืนยันคำสั่งซื้อ
   */
  async finish(): Promise<void> {
    await this.finishButton.click();
  }
}
