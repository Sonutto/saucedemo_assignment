import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { CustomerInfo } from '../data/customers';

/**

 * Checkout ขั้นตอนที่ 1: ใส่ข้อมูลลูกค้า (ชื่อ-นามสกุล-รหัสไปรษณีย์)
 */
export class CheckoutInfoPage extends BasePage {
  private readonly firstNameInput: Locator;
  private readonly lastNameInput: Locator;
  private readonly postalCodeInput: Locator;
  private readonly continueButton: Locator;

  constructor(page: Page) {
    super(page);
    this.firstNameInput  = page.locator('[data-test="firstName"]');
    this.lastNameInput   = page.locator('[data-test="lastName"]');
    this.postalCodeInput = page.locator('[data-test="postalCode"]');
    this.continueButton  = page.locator('[data-test="continue"]');
  }

  /**
   * กรอกข้อมูลลูกค้าทั้ง 3 fields
   */
  async fillCustomerInfo(info: CustomerInfo): Promise<void> {
    await this.firstNameInput.fill(info.firstName);
    await this.lastNameInput.fill(info.lastName);
    await this.postalCodeInput.fill(info.postalCode);
  }

  /**
   * กดปุ่ม Continue เพื่อไปขั้นตอนถัดไป (overview)
   */
  async continue(): Promise<void> {
    await this.continueButton.click();
  }
}
