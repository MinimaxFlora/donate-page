import { expect, test } from '@playwright/test'

test('creates an order and redirects to checkout', async ({ page }) => {
  await page.route('https://pay-api.tatalvpai.vip/api/orders', async (route) => {
    expect(route.request().postDataJSON()).toEqual({ amount: 18.8, type: 'alipay' })
    await route.fulfill({
      contentType: 'application/json',
      headers: { 'access-control-allow-origin': '*' },
      body: JSON.stringify({
        ok: true,
        out_trade_no: 'DTEST1',
        trade_no: 'TTEST1',
        pay_type: 'alipay',
        pay_info: '',
        pay_url: 'https://www.ezfp.cn/checkout',
      }),
    })
  })
  await page.route('https://www.ezfp.cn/checkout', async (route) => {
    await route.fulfill({ contentType: 'text/html', body: '<h1>checkout</h1>' })
  })
  await page.goto('/')
  await expect(page.getByRole('heading', { name: /让开源/ })).toBeVisible()
  await expect(page.getByAltText(/QR/)).toHaveCount(0)
  await page.getByRole('button', { name: '¥18.80' }).click()
  await expect(page.getByText(/已选 ¥18\.80/)).toBeVisible()
  await page
    .locator('section#payment')
    .getByRole('button', { name: /立即赞助/ })
    .nth(1)
    .click()
  await expect(page.getByRole('heading', { name: 'checkout' })).toBeVisible()
})

test('switches language and theme', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Switch to English' }).click()
  await expect(page.getByRole('heading', { name: /Keep open source/ })).toBeVisible()
  await page.getByRole('button', { name: 'Toggle color theme' }).click()
  await expect(page.locator('html')).toHaveClass(/dark|light/)
})
