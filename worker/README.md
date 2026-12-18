# 易支付 V2 Worker

使用 ezfp.cn 新版 V2 接口（RSA / SHA256WithRSA），不使用旧版 V1 MD5
（`submit.php` / `mapi.php`）。官方文档：https://www.ezfp.cn/doc/index.html

- 下单：Worker 用商户私钥签名，前端表单 POST 到
  `https://www.ezfp.cn/api/pay/submit`（含秒级 `timestamp`、`sign_type=RSA`）。
- 通知：平台用平台私钥签名，Worker 用平台公钥验签，并核对 KV 中的
  订单金额与支付方式，重复通知幂等，成功返回 `success`。
- 商户私钥只保存在 Cloudflare Worker Secret，绝不能写入前端、仓库、
  GitHub Pages 或聊天记录。旧版 MD5 密钥 `EPAY_KEY` 不再使用。

## 密钥准备

在易支付商户后台「个人资料 → API 信息」点击，
保存商户私钥，并复制平台公钥。私钥只在生成时展示，丢失需重新生成。

## 部署

```bash
cd worker
npx wrangler login
npx wrangler secret put EPAY_MERCHANT_PRIVATE_KEY
npx wrangler secret put EPAY_PLATFORM_PUBLIC_KEY
npx wrangler deploy
```

在 Cloudflare 为 Worker 绑定自定义域名 `pay-api.tatalvpai.vip`，并绑定
KV namespace `ORDERS`。未绑定 KV 或未配置密钥时接口返回
`payment_not_configured`，不会生成订单。前端默认请求
`https://pay-api.tatalvpai.vip/api/create-order`，可用公开变量
`VITE_PAY_API_BASE` 覆盖。

已配置：pid `6677`、网关 `https://www.ezfp.cn`。

## 安全边界

- 前端只传支付方式与金额；订单号、商品名、回调地址、时间戳、签名
  全部由 Worker 生成，前端表单目标固定为 ezfp V2 地址。
- CORS 只允许 `https://pay.tatalvpai.vip`；金额与支付方式服务端校验。
- 异步通知只接受 `sign_type=RSA`，MD5 通知直接拒绝；同步跳转感谢页
  不作为支付成功依据。
- 建议在 Cloudflare 为 `/api/create-order` 配置 Rate Limiting 规则。
- 上线前用最小金额做一笔真实支付，核对通知到达与 KV 状态变为 paid。
