# 时月东方 · 资源与安卓发行仓

本仓库配合开源主仓 [Brhiza/mingyu](https://github.com/Brhiza/mingyu)（后续将成为默认主分支，目前重构期在 `v2` 分支同步测试）使用，不承载核心排盘或业务代码，专门负责以下两项发行与定制内容：

1. **静态资源 CDN（`assets/public/`）**：6 套视觉皮肤（`shi` / `yue` / `mo` / `xian` / `shanhaijing` / `lan-yu`）、定制牌组与自动生成的哈希清单（`theme-assets-manifest.json`），托管至 Cloudflare Pages（`https://assets.sydf.cc`），供网页端与安卓端按需拉取并持久缓存。
2. **Android 客户端工程（`android/`）**：Capacitor 包装工程，沿用包名 `cc.sydf.app`，构建时自动拉取 `mingyu` 源码并注入「时月东方」品牌环境变量打包，产物通过 GitHub Releases 发布（国内站点 `dl.sydf.cc` 提供加速分发）。

> 网页端（`sydf.cc` / `next.sydf.cc`）直接部署在 **Cloudflare Workers（免费额度即可运行）**，不再维护 Docker 自部署。自定义环境变量与远程资源站规范可参考主仓 [品牌与皮肤自定义指南](https://github.com/Brhiza/mingyu/blob/HEAD/docs/CUSTOMIZATION.md)。

## 构建「时月东方」站点时的主要环境变量

| 变量名 | 建议值 |
| :--- | :--- |
| `VITE_APP_NAME` | `时月东方` |
| `VITE_APP_ORIGIN` | `https://sydf.cc` |
| `VITE_ASSET_ORIGIN` | `https://assets.sydf.cc` |
| `VITE_DEFAULT_THEME` | `yue` |
| `VITE_MERIT_BOX_URL` | `https://lk.sydf.cc/` |
| `VITE_CUSTOM_EDITION` | `true` |

## 常用命令

```bash
# 1. 生成静态资源哈希清单与跨域头（Cloudflare Pages 输出目录设为 assets/public）
node scripts/build-assets.mjs --manifest-only

# 2. 从本地命语主仓同步“时月东方”前端产物至 web-dist/
node scripts/sync-web-dist.mjs

# 3. 同步安卓工程并构建调试包
npm run build:android
cd android && ./gradlew assembleDebug
```
