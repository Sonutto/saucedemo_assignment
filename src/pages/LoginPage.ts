import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { User } from '../data/users';

/**
 * หน้าแรก สำหรับ login ก่อนเข้าใช้งาน
 */
export class LoginPage extends BasePage {
  // ── Locators (private = test เรียกตรงไม่ได้) ──────
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  private readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page); // ส่ง page ต่อให้ BasePage constructor
    this.usernameInput = page.locator('[data-test="username"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.loginButton   = page.locator('[data-test="login-button"]');
    this.errorMessage  = page.locator('[data-test="error"]');
  }

  // ── Actions ──────────

  /**
   * เปิดหน้า login
   */
  async open(): Promise<void> {
    await this.goto('/');
  }

  /**
   * Login ด้วย user object
   */
  async login(user: User): Promise<void> {
    await this.usernameInput.fill(user.username);
    await this.passwordInput.fill(user.password);
    await this.loginButton.click();
  }

  /**
   * Combined action: เปิดหน้า + login ในขั้นตอนเดียว
   * ใช้บ่อยใน test ที่ login เป็นแค่ precondition
   */
  async openAndLogin(user: User): Promise<void> {
    await this.open();
    await this.login(user);
  }

  // ── Getters (return Locator ให้ test ใช้กับ expect()) ─

  /**
   * คืน Locator ของ error message สำหรับให้ test assert
   */
  getErrorMessage(): Locator {
    return this.errorMessage;
  }
}
