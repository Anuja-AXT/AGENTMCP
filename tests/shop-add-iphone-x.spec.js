const { test, expect } = require('@playwright/test');

test('login and add iphone X to cart then verify checkout', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

  await page.fill('#username', 'rahulshettyacademy');
  await page.fill('#password', 'Learning@830$3mK2');
  await page.check('#terms');
  await page.click('#signInBtn');

  await page.waitForURL('**/shop');

  const iphoneCard = page.locator('.card.h-100', { hasText: 'iphone X' });
  await expect(iphoneCard).toBeVisible();
  await iphoneCard.locator('button', { hasText: 'Add' }).click();

  const checkoutLink = page.locator('a', { hasText: 'Checkout' });
  await expect(checkoutLink).toContainText('Checkout ( 1 )');
  await checkoutLink.click();

  const checkoutProduct = page.locator('.media-body h4.media-heading >> text=iphone X');
  await expect(checkoutProduct).toBeVisible();
});
