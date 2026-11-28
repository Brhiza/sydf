# 时月东方 · 静态皮肤与牌组资源仓

本仓库配合开源主仓 [Brhiza/mingyu](https://github.com/Brhiza/mingyu)（重构期在 `v2` 分支同步，后续切为默认主分支）使用，零第三方依赖、不承载业务代码，专门负责托管以下 12 个静态视觉资源包（通过 Cloudflare Pages 分发至 `https://assets.sydf.cc`）：

## 1. 视觉皮肤（6 套）

> 皮肤目录 ID 与前台展示名解耦：界面改名（如将 `mo`/`xian` 从旧名调整为“东 / 方”）不改动文件路径，不影响已有用户本地缓存。

| 目录 ID | 前台展示名 | 说明 |
| :--- | :--- | :--- |
| `shi` | 时 | 粉黛暖调皮肤（含品牌图、横幅及配套牌面） |
| `yue` | 月 | 淡紫清雅皮肤（默认定制皮肤） |
| `mo` | 东 | 暖棕雅韵皮肤（旧内部名称曾为“墨”） |
| `xian` | 方 | 青玉沉静皮肤（旧内部名称曾为“仙”） |
| `shanhaijing` | 山海经 | 山海博物志风格皮肤 |
| `lan-yu` | 大肥鱼 | 蔚蓝轻快风格皮肤 |

## 2. 扩展牌组（6 套）

- 塔罗牌组：`danjie-leopard`（蛋姐的豹）、`doubao`（豆包塔罗）、`pleasant-goat`（喜羊羊与灰太狼）、`gg-bond`（猪猪侠）、`sacred-milk-dragon`（神圣奶龙）
- 雷诺曼牌组：`lenormand-danjie-leopard`（蛋姐的豹 · 雷诺曼牌组）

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
