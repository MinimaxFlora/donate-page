// 易支付 V2 (RSA) — https://www.ezfp.cn/doc/index.html
// V1 MD5 (submit.php/mapi.php) is intentionally not supported here.
const TYPES = { wechat: 'wxpay', wxpay: 'wxpay', alipay: 'alipay', usdt: 'usdt' }
const RSA = { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }

export function canonicalParams(params) {
  return Object.entries(params)
    .filter(
      ([name, value]) => name !== 'sign' && name !== 'sign_type' && value !== '' && value != null,
    )
    .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
    .map(([name, value]) => `${name}=${value}`)
    .join('&')
}

function pemToDer(pem) {
  const base64 = String(pem)
    .replace(/-----BEGIN [^-]+-----/g, '')
    .replace(/-----END [^-]+-----/g, '')
    .replace(/\s+/g, '')
  if (!/^[A-Za-z0-9+/]+={0,2}$/.test(base64)) throw new Error('invalid key encoding')
  const binary = atob(base64)
  return Uint8Array.from(binary, (char) => char.charCodeAt(0))
}

function bytesToBase64(bytes) {
  let binary = ''
  for (const byte of bytes) binary += String.fromCharCode(byte)
  return btoa(binary)
}

function base64ToBytes(base64) {
  const binary = atob(String(base64).replace(/\s+/g, ''))
  return Uint8Array.from(binary, (char) => char.charCodeAt(0))
}

async function importKey(pem, format, usages) {
  return crypto.subtle.importKey(format, pemToDer(pem), RSA, false, usages)
}

export async function signParams(params, merchantPrivateKey) {
  const key = await importKey(merchantPrivateKey, 'pkcs8', ['sign'])
  const signature = await crypto.subtle.sign(
    RSA.name,
    key,
    new TextEncoder().encode(canonicalParams(params)),
  )
  return bytesToBase64(new Uint8Array(signature))
}

export async function verifyParams(params, platformPublicKey) {
  if (!params.sign || params.sign_type !== 'RSA') return false
  try {
    const key = await importKey(platformPublicKey, 'spki', ['verify'])
    return await crypto.subtle.verify(
      RSA.name,
      key,
      base64ToBytes(params.sign),
      new TextEncoder().encode(canonicalParams(params)),
    )
  } catch {
    return false
  }
}

function json(body, status, origin) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      'x-content-type-options': 'nosniff',
      ...(origin ? { 'access-control-allow-origin': origin, vary: 'Origin' } : {}),
    },
  })
}

function configured(env) {
  return Boolean(
    env.EPAY_PID &&
    env.EPAY_MERCHANT_PRIVATE_KEY &&
    env.EPAY_PLATFORM_PUBLIC_KEY &&
    env.EPAY_GATEWAY &&
    env.ORDERS,
  )
}

function gateway(env) {
  const url = new URL(env.EPAY_GATEWAY)
  if (url.protocol !== 'https:') throw new Error('gateway must use https')
  return url.origin
}

function parseMoney(value, max) {
  const text = typeof value === 'number' ? String(value) : value
  if (typeof text !== 'string' || !/^\d+(\.\d{1,2})?$/.test(text)) return null
  const cents = Math.round(Number(text) * 100)
  if (!Number.isSafeInteger(cents) || cents < 1 || cents > Math.round(max * 100)) return null
  return (cents / 100).toFixed(2)
}

export async function handleRequest(request, env) {
  const url = new URL(request.url)
  const allowedOrigin = env.ALLOWED_ORIGIN || 'https://pay.tatalvpai.vip'
  const origin = request.headers.get('origin')

  if (url.pathname === '/health') {
    return json({ ok: true, configured: configured(env), api: 'epay-v2-rsa' }, 200)
  }

  if (url.pathname === '/api/create-order') {
    if (origin !== allowedOrigin) return json({ error: 'origin_not_allowed' }, 403)
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        status: 204,
        headers: {
          'access-control-allow-origin': allowedOrigin,
          'access-control-allow-methods': 'POST',
          'access-control-allow-headers': 'content-type',
          'access-control-max-age': '600',
          vary: 'Origin',
        },
      })
    }
    if (request.method !== 'POST') return json({ error: 'method_not_allowed' }, 405, allowedOrigin)
    if (!configured(env)) return json({ error: 'payment_not_configured' }, 503, allowedOrigin)
    if (!(request.headers.get('content-type') || '').includes('application/json')) {
      return json({ error: 'invalid_content_type' }, 415, allowedOrigin)
    }
    const text = await request.text()
    if (text.length > 1024) return json({ error: 'payload_too_large' }, 413, allowedOrigin)
    let body
    try {
      body = JSON.parse(text)
    } catch {
      return json({ error: 'invalid_json' }, 400, allowedOrigin)
    }
    const type = TYPES[body.type]
    const money = parseMoney(body.money, Number(env.MAX_AMOUNT || 1000))
    if (!type || !money) return json({ error: 'invalid_order' }, 400, allowedOrigin)

    const outTradeNo =
      `D${Date.now().toString(36)}${crypto.randomUUID().replaceAll('-', '').slice(0, 16)}`.toUpperCase()
    const fields = {
      pid: String(env.EPAY_PID),
      type,
      out_trade_no: outTradeNo,
      notify_url: `${url.origin}/api/notify`,
      return_url: env.RETURN_URL || 'https://pay.tatalvpai.vip/#/thanks',
      name: env.PRODUCT_NAME || '开源项目赞助',
      money,
      timestamp: String(Math.floor(Date.now() / 1000)),
    }
    try {
      fields.sign = await signParams(fields, env.EPAY_MERCHANT_PRIVATE_KEY)
    } catch {
      return json({ error: 'payment_not_configured' }, 503, allowedOrigin)
    }
    fields.sign_type = 'RSA'
    await env.ORDERS.put(outTradeNo, JSON.stringify({ money, type, status: 'pending' }), {
      expirationTtl: 86400,
    })
    return json({ action: `${gateway(env)}/api/pay/submit`, fields }, 200, allowedOrigin)
  }

  if (url.pathname === '/api/notify') {
    if (!configured(env)) return new Response('fail', { status: 503 })
    const params = Object.fromEntries(url.searchParams)
    if (request.method === 'POST') {
      const form = await request.formData().catch(() => null)
      if (form) for (const [name, value] of form) params[name] = String(value)
    }
    const money = parseMoney(params.money, Number(env.MAX_AMOUNT || 1000))
    const valid =
      params.sign_type === 'RSA' &&
      /^\d{10}$/.test(params.timestamp || '') &&
      String(params.pid) === String(env.EPAY_PID) &&
      params.trade_status === 'TRADE_SUCCESS' &&
      Boolean(params.trade_no) &&
      Boolean(money) &&
      (await verifyParams(params, env.EPAY_PLATFORM_PUBLIC_KEY))
    if (!valid) return new Response('fail', { status: 400 })

    const raw = await env.ORDERS.get(params.out_trade_no)
    if (!raw) return new Response('fail', { status: 400 })
    const order = JSON.parse(raw)
    if (order.money !== money || order.type !== params.type) {
      return new Response('fail', { status: 400 })
    }
    if (order.status !== 'paid') {
      await env.ORDERS.put(
        params.out_trade_no,
        JSON.stringify({ ...order, status: 'paid', trade_no: params.trade_no }),
        { expirationTtl: 2592000 },
      )
    }
    return new Response('success', {
      headers: { 'content-type': 'text/plain', 'cache-control': 'no-store' },
    })
  }

  return json({ error: 'not_found' }, 404)
}

export default {
  fetch: (request, env) => handleRequest(request, env),
}
