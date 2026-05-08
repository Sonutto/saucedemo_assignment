import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutInfoPage } from '../pages/CheckoutInfoPage';
import { CheckoutOverviewPage } from '../pages/CheckoutOverviewPage';
import { CheckoutCompletePage } from '../pages/CheckoutCompletePage';
import { users } from '../data/users';
import { customer } from '../data/customers';
import { productsToBuy } from '../data/products';


test.describe('Sauce Demo - End-to-End Purchase Journey', () => {

  test('User can complete a full purchase journey from login to logout', async ({ page }) => {

    const loginPage     = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage      = new CartPage(page);
    const checkoutInfo  = new CheckoutInfoPage(page);
    const overview      = new CheckoutOverviewPage(page);
    const complete      = new CheckoutCompletePage(page);

    // ════════════════════════════════════════════════════════════
    // STEP 1: Login
    // ════════════════════════════════════════════════════════════
    await test.step('1. Login with valid credentials', async () => {
      await loginPage.openAndLogin(users.standard);

      // Expected: ถูก redirect ไปหน้า inventory
      await inventoryPage.expectUrl(/inventory\.html/);
    });

    // ════════════════════════════════════════════════════════════
    // STEP 2: Add products to cart
    // ════════════════════════════════════════════════════════════
    await test.step('2. Add at least two products to the cart', async () => {
      await inventoryPage.addProductsToCart(productsToBuy);

      // Expected: cart badge แสดงจำนวนเท่ากับสินค้าที่เพิ่ม
      const cartCount = await inventoryPage.getCartCount();
      expect(cartCount).toBe(productsToBuy.length);
    });

    // ════════════════════════════════════════════════════════════
    // STEP 3: Review cart
    // ════════════════════════════════════════════════════════════
    await test.step('3. Review cart contents', async () => {
      await inventoryPage.openCart();
      await cartPage.expectUrl(/cart\.html/);

      // Expected: สินค้าในตะกร้าตรงกับที่เลือก
      const itemNames = await cartPage.getItemNames();
      expect(itemNames).toEqual(productsToBuy);
      expect(await cartPage.getItemCount()).toBe(productsToBuy.length);
    });

    // ════════════════════════════════════════════════════════════
    // STEP 4: Checkout - Customer Information
    // ════════════════════════════════════════════════════════════
    await test.step('4. Proceed to checkout and fill customer info', async () => {
      await cartPage.clickCheckout();
      await checkoutInfo.expectUrl(/checkout-step-one\.html/);

      await checkoutInfo.fillCustomerInfo(customer);
      await checkoutInfo.continue();

      // Expected: ไปถึงหน้า overview
      await overview.expectUrl(/checkout-step-two\.html/);
    });

    // ════════════════════════════════════════════════════════════
    // STEP 5: Verify Pricing
    // ════════════════════════════════════════════════════════════
    await test.step('5. Verify pricing is presented clearly and consistently', async () => {
      const { subtotal, tax, total } = await overview.getPriceSummary();
      const itemPricesSum = await overview.sumItemPrices();

      // Assert 1: subtotal = ผลรวมราคาสินค้าทุกชิ้น
      expect(subtotal).toBeCloseTo(itemPricesSum, 2);

      // Assert 2: tax > 0 (ต้องมี tax)
      expect(tax).toBeGreaterThan(0);

      // Assert 3: total = subtotal + tax (consistency check)
      expect(total).toBeCloseTo(subtotal + tax, 2);
    });

    // ════════════════════════════════════════════════════════════
    // STEP 6: Complete order
    // ════════════════════════════════════════════════════════════
    await test.step('6. Finalize the checkout', async () => {
      await overview.finish();
      await complete.expectUrl(/checkout-complete\.html/);

      // Expected: หน้า confirmation แสดง "Thank you for your order!"
      await expect(complete.getConfirmationHeader())
        .toHaveText('Thank you for your order!');
    });

    // ════════════════════════════════════════════════════════════
    // STEP 7: Logout
    // ════════════════════════════════════════════════════════════
    await test.step('7. Logout from the application', async () => {
      await complete.logout();

      await loginPage.expectUrl(/saucedemo\.com\/?$/);
    });
  });
});
