import { z } from 'zod'

export const paymentMethodSchema = z.object({
  id: z.enum(['wechat', 'alipay', 'usdt']),
  apiType: z.enum(['wxpay', 'alipay', 'usdt']),
  accent: z.string().regex(/^#[0-9a-f]{6}$/i),
})

export type PaymentMethod = z.infer<typeof paymentMethodSchema>

export const paymentMethods: PaymentMethod[] = z.array(paymentMethodSchema).parse([
  { id: 'wechat', apiType: 'wxpay', accent: '#07c160' },
  { id: 'alipay', apiType: 'alipay', accent: '#1677ff' },
  { id: 'usdt', apiType: 'usdt', accent: '#26a17b' },
])

export const amountSchema = z
  .number()
  .min(1)
  .max(1000)
  .refine((value) => Number(value.toFixed(2)) === value)

export const suggestedAmounts = [6.66, 9.9, 18.8, 28.8, 66.6, 99.9] as const

export const payApiBase = (
  import.meta.env.VITE_PAY_API_BASE || 'https://pay-api.tatalvpai.vip'
).replace(/\/$/, '')

const httpsUrlSchema = z
  .string()
  .url()
  .refine((value) => new URL(value).protocol === 'https:')

export const createOrderResponseSchema = z
  .object({
    ok: z.literal(true).optional(),
    out_trade_no: z.string().min(1),
    trade_no: z.string().nullish(),
    pay_type: z.string().nullish(),
    pay_info: z.string().nullish(),
    pay_url: httpsUrlSchema.nullish(),
  })
  .refine(
    (order) =>
      Boolean(order.pay_url) ||
      (order.pay_info ? httpsUrlSchema.safeParse(order.pay_info).success : false),
    { message: 'missing payment url' },
  )
