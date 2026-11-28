# 时月东方 · 静态皮肤与牌组资源仓

本仓库配合开源主仓 [Brhiza/mingyu](https://github.com/Brhiza/mingyu)（重构期在 `v2` 分支同步，后续切为默认主分支）使用，零第三方依赖、不承载业务代码，专门负责托管以下静态视觉资源：

- **静态资源 CDN（`assets/public/`）**：6 套视觉皮肤（`shi` / `yue` / `mo` / `xian` / `shanhaijing` / `lan-yu`）、定制牌组与自动生成的哈希清单（`theme-assets-manifest.json`），托管至 Cloudflare Pages（`https://assets.sydf.cc`），供网页端按需拉取并持久缓存。

> 网页端（`sydf.cc` / `next.sydf.cc`）直接基于 `Brhiza/mingyu` 部署到 **Cloudflare Workers（免费额度即可运行）**，本仓不维护 Docker 自部署或套壳客户端。自定义环境变量与远程资源站规范详见主仓 [品牌与皮肤自定义指南](https://github.com/Brhiza/mingyu/blob/HEAD/docs/CUSTOMIZATION.md)。

## 部署「时月东方」站点时的主要环境变量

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
# 生成静态资源哈希清单与跨域头（Cloudflare Pages 输出目录设为 assets/public）
node scripts/build-assets.mjs --manifest-only

# 导出可独立部署的资源包到 assets-dist/
node scripts/build-assets.mjs
```
