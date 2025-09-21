const { test, expect } = require('@playwright/test');

const SITE_URL = 'file:///Users/hidemasa/Downloads/codex_cli/index.html';
const SUCCESS_MESSAGE = 'お問い合わせを受け付けました。ありがとうございました！';

test('contact form submits successfully', async ({ page }) => {
  await page.goto(SITE_URL);

  const form = page.locator('.contact-form');
  await form.locator('input[name="name"]').fill('ヘッドレス 太郎');
  await form.locator('input[name="email"]').fill('headless@example.com');
  await form.locator('textarea[name="message"]').fill('Playwrightヘッドレステストによる送信です。');
  await form.locator('button[type="submit"]').click();

  const status = form.locator('.form-status');
  await expect(status).toHaveText(SUCCESS_MESSAGE);
  await expect(form.locator('input[name="name"]').first()).toHaveValue('');
  await expect(form.locator('input[name="email"]').first()).toHaveValue('');
  await expect(form.locator('textarea[name="message"]').first()).toHaveValue('');
});
