# Donate Page

一个高端、专业、响应式的开源赞助页面，通过易支付收银台支持微信支付与支付宝，前端由 GitHub Pages 部署，签名由 Cloudflare Worker 处理。

**在线访问：** https://pay.tatalvpai.vip/

## 特性

- Vue 3 + TypeScript + Vite + Naive UI，单页静态站点
- Tailwind CSS 4 + Naive UI，深浅色主题
- Lucide Vue Next 图标，Motion for Vue 动效
- Vue I18n 中英文完整切换
- Vue Router（首页 / 感谢页 / 404）与 Pinia 偏好持久化
- Zod 校验收款配置、金额与本地偏好
- Naive UI 组件库（Button、Card、Tag、InputNumber 等）
- ESLint + Prettier + vue-tsc 代码质量门禁
- Vitest 单元/组件测试与 Playwright 端到端测试
- pnpm 包管理，GitHub Actions 自动检查、构建并部署 Pages

## 易支付

- 商户 pid：`6677`；新版 V2 网关：`https://www.ezfp.cn/api/pay/submit`（RSA 签名）
- 商户 RSA 私钥只存 Cloudflare Worker Secret `EPAY_MERCHANT_PRIVATE_KEY`，绝不进入前端、仓库或 Pages 构建。
- Worker 位于 `worker/`，部署与安全边界见 [worker/README.md](worker/README.md)。
- 前端默认请求 `https://pay-api.tatalvpai.vip`，公开变量 `VITE_PAY_API_BASE` 可覆盖。
- 密钥未配置时页面提示支付暂未开通，不会生成订单。

## 本地开发

需要 Node.js 22.12+ 与 pnpm 10+。

```bash
pnpm install
pnpm dev
```

常用命令：

```bash
pnpm lint          # ESLint
pnpm format:check  # Prettier 检查
pnpm typecheck     # vue-tsc 类型检查
pnpm test          # Vitest
pnpm build         # 类型检查 + 生产构建
pnpm preview       # 预览生产构建
pnpm test:e2e      # Playwright（需先 pnpm build，并安装浏览器）
pnpm check         # lint + typecheck + test + build
```

## 目录结构

```text
donate-page/
├── .github/workflows/pages.yml  # 检查、构建与 Pages 部署
├── e2e/                         # Playwright 测试
├── worker/                      # 易支付签名与回调 Worker
├── public/                      # favicon 等静态资源
├── src/
│   ├── components/              # 业务组件（Naive UI）
│   ├── config/                  # Zod 收款配置
│   ├── i18n/                    # 中英文文案
│   ├── router/                  # Vue Router
│   ├── stores/                  # Pinia 状态
│   └── views/                   # 页面
└── tests/                       # Vitest 测试
```

## 部署

推送到 `main` 后，GitHub Actions 会依次执行 lint、格式检查、类型检查、单元测试与构建，全部通过后部署 `dist/` 到 GitHub Pages。仓库 **Settings → Pages → Source** 需设置为 **GitHub Actions**。

## License

MIT License — see [LICENSE](LICENSE).
