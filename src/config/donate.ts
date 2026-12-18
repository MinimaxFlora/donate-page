import { z } from 'zod'
import alipayQr from '../../image/alipay.png'
import wechatQr from '../../image/wechat.png'

export const paymentMethodSchema = z.object({
  id: z.enum(['wechat', 'alipay']),
  qrImage: z.string().min(1),
  downloadName: z.string().regex(/^[a-z]+\.png$/),
  accent: z.string().regex(/^#[0-9a-f]{6}$/i),
})

export type PaymentMethod = z.infer<typeof paymentMethodSchema>

export const paymentMethods: PaymentMethod[] = z.array(paymentMethodSchema).parse([
  {
    id: 'wechat',
    qrImage: wechatQr,
    downloadName: 'wechat.png',
    accent: '#07c160',
  },
  {
    id: 'alipay',
    qrImage: alipayQr,
    downloadName: 'alipay.png',
    accent: '#1677ff',
  },
])

export const amountSchema = z
  .number()
  .positive()
  .max(100000)
  .refine((value) => Number(value.toFixed(2)) === value)

export const suggestedAmounts = [6.66, 9.9, 18.8, 28.8, 66.6, 99.9] as const
