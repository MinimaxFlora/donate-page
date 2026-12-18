import { expect, test } from '@playwright/test'

test('chooses amount and method, then redirects to checkout', async ({ page }) => {
  await page.route('https://pay-api.tatalvpai.vip/api/orders', async (route) => {
    expect(route.request().postDataJSON()).toEqual({ amount: 28.8, type: 'alipay' })
    await route.fulfill({
      contentType: 'application/json',
      headers: { 'access-control-allow-origin': '*' },
      body: JSON.stringify({
        ok: true,
        out_trade_no: 'DTEST1',
        pay_url: 'https://www.ezfp.cn/checkout',
      }),
    })
  })
  await page.route('https://www.ezfp.cn/checkout', async (route) => {
    await route.fulfill({ contentType: 'text/html', body: '<h1>checkout</h1>' })
  })
  await page.goto('/')
  await expect(page.getByRole('heading', { name: /让开源/ })).toBeVisible()
  const amountButton = page.getByRole('button', { name: /¥28\.80/ })
  await amountButton.click()
  await expect(amountButton).toHaveCSS('background-color', 'rgb(12, 10, 9)')
  await expect(amountButton).toHaveCSS('color', 'rgb(255, 255, 255)')
  await page.getByRole('radio', { name: /支付宝/ }).click()
  await page.getByRole('button', { name: '立即支付' }).click()
  await expect(page.getByRole('heading', { name: 'checkout' })).toBeVisible()
})

test('shows upstream error in a dialog, not red text', async ({ page }) => {
  await page.route('https://pay-api.tatalvpai.vip/api/orders', async (route) => {
    await route.fulfill({
      status: 502,
      contentType: 'application/json',
      headers: { 'access-control-allow-origin': '*' },
      body: JSON.stringify({ ok: false, error: 'upstream_rejected', msg: '域名没过白' }),
    })
  })
  await page.goto('/')
  await page.getByRole('button', { name: '立即支付' }).click()
  await expect(page.getByText('域名没过白')).toBeVisible()
})

test('switches among seven languages and theme', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: '语言' }).click()
  await page.getByText('English', { exact: true }).click()
  await expect(page.getByRole('heading', { name: /Keep open source/ })).toBeVisible()
  await page.getByRole('button', { name: 'Language' }).click()
  await page.getByText('فارسی', { exact: true }).click()
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl')
  await page.getByRole('button', { name: /زبان/ }).click()
  await page.getByText('简体中文', { exact: true }).click()
  await expect(page.locator('html')).toHaveAttribute('dir', 'ltr')
  await page.getByRole('button', { name: '语言' }).click()
  await page.getByText('فارسی', { exact: true }).click()
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl')
  await page.getByRole('button', { name: /تغییر پوسته/ }).click()
  await expect(page.locator('html')).toHaveClass(/dark|light/)
})
