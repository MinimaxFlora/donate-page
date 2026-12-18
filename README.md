# Donate Page

一个高端、专业、响应式的开源赞助页面，支持微信支付与支付宝双收款码，通过 GitHub Pages 静态部署。

**在线访问：** https://pay.tatalvpai.vip/

## 特性

- Vue 3 + TypeScript + Vite + Naive UI，单页静态站点
- Tailwind CSS 4 + Naive UI，深浅色主题
- Lucide Vue Next 图标，Motion for Vue 动效
- Vue I18n 中英文完整切换
- Vue Router（首页 / 感谢页 / 404）与 Pinia 偏好持久化
- Zod 校验收款配置、金额与本地偏好
- Naive UI 组件库（Button、Card、Tag、Modal、InputNumber 等）
- ESLint + Prettier + vue-tsc 代码质量门禁
- Vitest 单元/组件测试与 Playwright 端到端测试
- pnpm 包管理，GitHub Actions 自动检查、构建并部署 Pages

## 收款码

真实收款码保留在原位置，替换同名文件即可：

```text
image/wechat.png   微信收款码
image/alipay.png   支付宝收款码
```

页面会直接展示二维码供扫码，也支持点击放大、保存图片。金额选择仅作提示，扫码后需在付款页面手动输入。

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
├── image/                       # 微信 / 支付宝收款码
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
