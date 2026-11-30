# 时月东方 · 静态皮肤资源仓

本仓库配合开源主仓 [Brhiza/mingyu](https://github.com/Brhiza/mingyu)（重构期在 `v2` 分支同步，后续切为默认主分支）使用，零第三方依赖、不承载业务代码，静态视觉皮肤资源通过 Cloudflare Pages 分发至 `https://assets.sydf.cc`。

## 视觉皮肤

| 目录 ID | 前台展示名 | 说明 |
| :--- | :--- | :--- |
| `shi` | 时 | 粉黛暖调皮肤（含品牌图标及配套牌面） |
| `yue` | 月 | 淡紫清雅皮肤（默认定制皮肤） |
| `dong` | 东 | 暖棕雅韵皮肤 |
| `fang` | 方 | 青玉沉静皮肤 |
| `shanhaijing` | 山海经 | 山海博物志风格皮肤 |
| `sacred-milk-dragon` | 神圣奶龙 | 圣光奶金与翠绿眼眸配色皮肤 |
| `lan-yu` | 大肥鱼 | 蔚蓝轻快风格皮肤 |
| `doujie` | 豆姐 | 晴空天蓝与温润浅桃配色皮肤 |
| `gpt` | 白龙娘 | 冰晶霜银与星辰堇紫配色，含浅色和深色主题、站点图标、横幅及配套牌面 |
| `claude` | 克劳德 | 赤陶橘红与太阳花金配色，融入中世纪书房、骑士与手抄本意象 |

所有皮肤均随主题包一体提供配色、图标与塔罗/雷诺曼/神谕卡牌面，切换主题皮肤即自动切换配套牌面，不再单独托管独立牌组。

「白龙娘」为非商业二次创作。角色原设出自 ZipZipPipe（胖次狐），插画参考 lmy414 整理的设定图。78 张塔罗、36 张雷诺曼和 60 张甲子神谕卡均按各自牌意重新构图，每张牌面都有白龙娘，采用无字满幅插画。[白龙娘设定图](https://github.com/lmy414/ai-chan-sheets/tree/main/%E8%AE%BE%E5%AE%9A%E5%9B%BE/02_GPT%E5%A8%98_%E7%99%BD%E9%BE%99%E5%A8%98) · [参考素材版权与授权](https://github.com/lmy414/ai-chan-sheets/blob/main/%E7%89%88%E6%9D%83%E4%B8%8E%E6%8E%88%E6%9D%83.md)

「克劳德」是以 ZipZipPipe（胖次狐）的 Claude 娘原设为基础、参考 lmy414 整理的设定图绘制的非商业二次创作。皮肤包含浅深配色、头像、横幅、共用牌背，以及 78 张塔罗、36 张雷诺曼和 60 张甲子神谕卡。三套牌面均为无边框、无文字的满幅画芯。[Claude 娘设定图](https://github.com/lmy414/ai-chan-sheets/tree/main/%E8%AE%BE%E5%AE%9A%E5%9B%BE/11_Claude%E5%A8%98_Anthropic) · [参考素材版权与授权](https://github.com/lmy414/ai-chan-sheets/blob/main/%E7%89%88%E6%9D%83%E4%B8%8E%E6%8E%88%E6%9D%83.md)

> 说明：默认基础牌面「蛋姐的豹」（塔罗/雷诺曼）与起卦仪式道具已直接内置于开源主仓 `Brhiza/mingyu`，当未启用皮肤时自动使用默认内置牌面。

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
