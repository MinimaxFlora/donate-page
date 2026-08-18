# 💛 Donate Page

一个简洁美观的开源打赏页面，通过 **GitHub Pages** 免费部署，支持**微信支付**与**支付宝**双收款码。

纯 HTML / CSS / JS，无任何外部依赖，开箱即用。

## ✨ 特性

- 🎨 现代渐变 + 毛玻璃卡片设计，深浅色主题自动适配系统
- 📱 完全响应式，手机 / 平板 / 桌面均完美展示
- 🖼️ 点击卡片弹出收款码大图，支持一键保存 / 长按识别
- ⚡ 零依赖、零构建，推送即部署
- 🌙 尊重 `prefers-reduced-motion`，弱动画偏好自动降级

## 🚀 快速开始

### 1. 部署到 GitHub Pages

```bash
# 克隆本仓库
git clone https://github.com/MinimaxFlora/donate-page.git
cd donate-page

# 放入你的收款码图片（保持文件名一致）
#   image/wechat.png   ← 微信收款码
#   image/alipay.png   ← 支付宝收款码

git add .
git commit -m "添加收款码"
git push origin main
```

推送后 GitHub Actions 会自动部署，页面地址为：

```
https://<你的用户名>.github.io/donate-page/
```

> 也可以在仓库 **Settings → Pages** 查看部署状态与地址。

### 2. 自定义

| 想要修改 | 位置 |
| --- | --- |
| 收款码图片 | `image/wechat.png`、`image/alipay.png`（保持文件名不变即可） |
| 标题 / 副标题 / 文案 | `index.html` 的 hero 区块 |
| 收款方式名称 | `assets/js/main.js` 顶部的 `QRCODES` 配置 |
| 主题颜色 | `assets/css/style.css` 顶部的 `--wechat` / `--alipay` 变量 |

## 📁 目录结构

```
donate-page/
├── index.html               # 页面主体
├── assets/
│   ├── css/style.css        # 样式（深浅色主题）
│   └── js/main.js           # 交互（弹窗 / 图片处理）
├── image/                   # ★ 收款码图片放这里
│   ├── wechat.png           # 微信收款码（占位）
│   └── alipay.png           # 支付宝收款码（占位）
└── .github/workflows/pages.yml  # Pages 自动部署
```

## 📄 许可

MIT License — 自由使用、修改与分享。

---

用 ❤ 维护开源，感谢每一位支持者。
