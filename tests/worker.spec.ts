// @ts-expect-error plain JS worker entry
import { canonicalParams, handleRequest, signParams, verifyParams } from '../worker/src/index.js'
import { generateKeyPairSync } from 'node:crypto'
import { describe, expect, it } from 'vitest'

const merchant = generateKeyPairSync('rsa', { modulusLength: 2048 })
const platform = generateKeyPairSync('rsa', { modulusLength: 2048 })
const merchantPrivateKey = merchant.privateKey.export({ type: 'pkcs8', format: 'pem' }).toString()
const merchantPublicKey = merchant.publicKey.export({ type: 'spki', format: 'pem' }).toString()
const platformPrivateKey = platform.privateKey.export({ type: 'pkcs8', format: 'pem' }).toString()
const platformPublicKey = platform.publicKey.export({ type: 'spki', format: 'pem' }).toString()

function kv() {
  const store = new Map<string, string>()
  return {
    store,
    get: async (key: string) => store.get(key) ?? null,
    put: async (key: string, value: string) => void store.set(key, value),
  }
}

const env = {
  EPAY_PID: '6677',
  EPAY_MERCHANT_PRIVATE_KEY: merchantPrivateKey,
  EPAY_PLATFORM_PUBLIC_KEY: platformPublicKey,
  EPAY_GATEWAY: 'https://www.ezfp.cn',
  ALLOWED_ORIGIN: 'https://pay.tatalvpai.vip',
  ORDERS: kv(),
}

describe('epay v2 worker', () => {
  it('canonicalizes and RSA signs with merchant private key', async () => {
    const params = { pid: '6677', money: '18.80', type: 'alipay', timestamp: '1730900000' }
    expect(canonicalParams({ ...params, sign: 'x', sign_type: 'RSA', empty: '' })).toBe(
      'money=18.80&pid=6677&timestamp=1730900000&type=alipay',
    )
    const sign = await signParams(params, merchantPrivateKey)
    expect(await verifyParams({ ...params, sign, sign_type: 'RSA' }, merchantPublicKey)).toBe(true)
    expect(
      await verifyParams({ ...params, money: '0.01', sign, sign_type: 'RSA' }, merchantPublicKey),
    ).toBe(false)
    expect(await verifyParams({ ...params, sign, sign_type: 'MD5' }, merchantPublicKey)).toBe(false)
  })

  it('creates V2 signed order without exposing private key', async () => {
    const response = await handleRequest(
      new Request('https://pay-api.tatalvpai.vip/api/create-order', {
        method: 'POST',
        headers: { origin: env.ALLOWED_ORIGIN, 'content-type': 'application/json' },
        body: JSON.stringify({ type: 'alipay', money: 18.8 }),
      }),
      env,
    )
    expect(response.status).toBe(200)
    const body = await response.json()
    expect(body.action).toBe('https://www.ezfp.cn/api/pay/submit')
    expect(body.fields.pid).toBe('6677')
    expect(body.fields.sign_type).toBe('RSA')
    expect(body.fields.timestamp).toMatch(/^\d{10}$/)
    expect(JSON.stringify(body)).not.toContain('PRIVATE KEY')
    expect(await verifyParams(body.fields, merchantPublicKey)).toBe(true)
    expect(env.ORDERS.store.get(body.fields.out_trade_no)).toContain('"status":"pending"')
  })

  it('rejects foreign origin, bad amount, and unconfigured payment', async () => {
    const foreign = await handleRequest(
      new Request('https://pay-api.tatalvpai.vip/api/create-order', {
        method: 'POST',
        headers: { origin: 'https://evil.example', 'content-type': 'application/json' },
        body: '{}',
      }),
      env,
    )
    expect(foreign.status).toBe(403)
    const badAmount = await handleRequest(
      new Request('https://pay-api.tatalvpai.vip/api/create-order', {
        method: 'POST',
        headers: { origin: env.ALLOWED_ORIGIN, 'content-type': 'application/json' },
        body: JSON.stringify({ type: 'alipay', money: '1.001' }),
      }),
      env,
    )
    expect(badAmount.status).toBe(400)
    const unconfigured = await handleRequest(
      new Request('https://pay-api.tatalvpai.vip/api/create-order', {
        method: 'POST',
        headers: { origin: env.ALLOWED_ORIGIN, 'content-type': 'application/json' },
        body: JSON.stringify({ type: 'alipay', money: 1 }),
      }),
      { ...env, EPAY_MERCHANT_PRIVATE_KEY: '' },
    )
    expect(unconfigured.status).toBe(503)
  })

  it('verifies notify with platform public key and KV amount', async () => {
    const orders = kv()
    await orders.put('D1', JSON.stringify({ money: '18.80', type: 'alipay', status: 'pending' }))
    const params = {
      pid: '6677',
      trade_no: 'T1',
      type: 'alipay',
      out_trade_no: 'D1',
      money: '18.80',
      trade_status: 'TRADE_SUCCESS',
      timestamp: String(Math.floor(Date.now() / 1000)),
    }
    const sign = await signParams(params, platformPrivateKey)
    const notify = (query: Record<string, string>) =>
      handleRequest(
        new Request(`https://pay-api.tatalvpai.vip/api/notify?${new URLSearchParams(query)}`),
        { ...env, ORDERS: orders },
      )
    const ok = await notify({ ...params, sign, sign_type: 'RSA' })
    expect(await ok.text()).toBe('success')
    expect(orders.store.get('D1')).toContain('"status":"paid"')
    // Idempotent replay and tampered / MD5 notifications.
    expect(await (await notify({ ...params, sign, sign_type: 'RSA' })).text()).toBe('success')
    expect((await notify({ ...params, money: '0.01', sign, sign_type: 'RSA' })).status).toBe(400)
    expect((await notify({ ...params, sign, sign_type: 'MD5' })).status).toBe(400)
  })
})
