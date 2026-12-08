# 时月东方 · 静态皮肤资源仓

本仓库配合开源主仓 [Brhiza/mingyu](https://github.com/Brhiza/mingyu) 使用，零第三方依赖、不承载业务代码，静态视觉皮肤资源通过 Cloudflare Workers 静态资源（`wrangler.jsonc`）分发至 `https://assets.sydf.cc`。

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
| `gpt` | 大白龙 | 冰晶霜银与星辰堇紫配色，含浅色和深色主题、站点图标、横幅及配套牌面 |
| `claude` | 克劳德 | 赤陶橘红与太阳花金配色，融入中世纪书房、骑士与手抄本意象 |
| `linguang` | 粼光 | 柔光水彩彩铅手绘风，翠绿小蝴蝶为主角，含浅深主题、图标、横幅与全套无字满幅牌面 |

所有皮肤均随主题包一体提供配色、图标与塔罗/雷诺曼/神谕卡牌面，切换主题皮肤即自动切换配套牌面，不再单独托管独立牌组。

每套皮肤另含 24 张古弗萨克卢恩符文牌。资源位于 `divination-themes/<皮肤 ID>/cards/runes/01.webp` 至 `24.webp`，按命语的符文编号排列，统一为 360 × 540 WebP。

每套皮肤还包含 45 张紫微牌插画，统一为 360 × 540 WebP。以下路径相对于 `divination-themes/<皮肤 ID>/cards/ziwei-cards/`。

| 路径 | 内容 |
| :--- | :--- |
| `01.webp` 至 `28.webp` | 按命语编号排列的 14 主星、8 吉辅与 6 煞曜 |
| `sihua/{lu,quan,ke,ji}.webp` | 可复用的化禄、化权、化科、化忌插画，随占时四化结果选取 |
| `combinations/<组合 ID>.webp` | 13 个经典星曜组合的插画，按命语的组合 ID 命名 |

组合插画涵盖杀破狼、机月同梁、紫府同会、日月并明、府相朝垣、禄马交驰、左右同辅、昌曲文曜、魁钺贵助、火贪、铃贪、羊陀夹压和空劫耗散。同一组合 ID 的变体共用一张插画。

「大白龙」为非商业二次创作。角色原设出自 ZipZipPipe（胖次狐），插画参考 lmy414 整理的设定图。78 张塔罗、36 张雷诺曼和 60 张甲子神谕卡均按各自牌意重新构图，每张牌面都有大白龙，采用无字满幅插画。[白龙娘设定图](https://github.com/lmy414/ai-chan-sheets/tree/main/%E8%AE%BE%E5%AE%9A%E5%9B%BE/02_GPT%E5%A8%98_%E7%99%BD%E9%BE%99%E5%A8%98) · [参考素材版权与授权](https://github.com/lmy414/ai-chan-sheets/blob/main/%E7%89%88%E6%9D%83%E4%B8%8E%E6%8E%88%E6%9D%83.md)

「克劳德」是以 ZipZipPipe（胖次狐）的 Claude 娘原设为基础、参考 lmy414 整理的设定图绘制的非商业二次创作。皮肤包含浅深配色、头像、横幅、共用牌背，以及 78 张塔罗、36 张雷诺曼和 60 张甲子神谕卡。三套牌面均为无边框、无文字的满幅画芯。[Claude 娘设定图](https://github.com/lmy414/ai-chan-sheets/tree/main/%E8%AE%BE%E5%AE%9A%E5%9B%BE/11_Claude%E5%A8%98_Anthropic) · [参考素材版权与授权](https://github.com/lmy414/ai-chan-sheets/blob/main/%E7%89%88%E6%9D%83%E4%B8%8E%E6%8E%88%E6%9D%83.md)

「粼光」视觉风格参考自开源大六壬应用 [粼光](https://github.com/Brhiza/linguang) 与柔光水彩彩铅手绘绘本画风，每张牌面均以翠绿小蝴蝶为主角演绎对应牌意，采用无边框、无文字满幅画芯；包含浅色与深色主题、头像、横幅、共用牌背，以及 78 张塔罗、36 张雷诺曼、60 张甲子神谕卡、24 张古弗萨克卢恩符文牌与 45 张紫微牌插画。

> 说明：默认基础牌面「蛋姐的豹」（塔罗/雷诺曼）与起卦仪式道具已直接内置于开源主仓 `Brhiza/mingyu`，当未启用皮肤时自动使用默认内置牌面。

> 网页端（`sydf.cc`）直接基于 `Brhiza/mingyu` 部署到 **Cloudflare Workers（免费额度即可运行）**，本仓不维护 Docker 自部署或套壳客户端。自定义环境变量与远程资源站规范详见主仓 [品牌与皮肤自定义指南](https://github.com/Brhiza/mingyu/blob/HEAD/docs/CUSTOMIZATION.md)。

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
# 生成静态资源哈希清单与跨域头（输出至 assets/public，供 wrangler.jsonc 静态资源部署）
node scripts/build-assets.mjs --manifest-only

# 导出可独立部署的资源包到 assets-dist/
node scripts/build-assets.mjs
```
