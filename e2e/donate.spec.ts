import { expect, test } from '@playwright/test'

test('shows both QR codes and opens the enlarged dialog', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: /让开源/ })).toBeVisible()
  await expect(page.getByAltText('微信支付 QR')).toBeVisible()
  await expect(page.getByAltText('支付宝 QR')).toBeVisible()

  await page.getByRole('button', { name: '¥18.80' }).click()
  await expect(page.getByText(/已选 ¥18\.80/)).toBeVisible()
  await page.getByRole('button', { name: '放大查看 微信支付' }).click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await expect(page.getByText(/本次心意 ¥18\.80/)).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toBeHidden()
})

test('switches language and theme', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Switch to English' }).click()
  await expect(page.getByRole('heading', { name: /Keep open source/ })).toBeVisible()
  await page.getByRole('button', { name: 'Toggle color theme' }).click()
  await expect(page.locator('html')).toHaveClass(/dark|light/)
})
