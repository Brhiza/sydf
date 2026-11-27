# 时月东方 · 资源与多端发行仓

本仓库配合开源主仓 [Brhiza/mingyu](https://github.com/Brhiza/mingyu) 使用，专门承载：

1. **静态资源 CDN（`assets/public/`）**：6 套视觉皮肤、塔罗与雷诺曼牌组、仪式素材与自动生成的哈希清单（`theme-assets-manifest.json`），托管至 Cloudflare Pages（`assets.sydf.cc`），主站与安卓端按需加载并持久缓存。
2. **Android 客户端工程（`android/`）**：Capacitor 包装工程，沿用包名 `cc.sydf.app`，构建时从主仓拉取带“时月东方”品牌配置的产物打包。
3. **Docker 自托管（`docker/`）**：Node 24 原生服务 + Compose 编排，同时提供网页工作台、`/api/*`、`/mcp`、`/health` 与可选站内内置 AI 开关。

## 常用命令

```bash
# 1. 生成静态资源哈希清单与跨域头（Cloudflare Pages 输出目录设为 assets/public）
node scripts/build-assets.mjs --manifest-only

# 2. 从本地主仓同步“时月东方”前端产物至 web-dist/
node scripts/sync-web-dist.mjs

# 3. 同步安卓工程并构建调试包
npm run build:android
cd android && ./gradlew assembleDebug

# 4. Docker Compose 自托管
cd docker
cp .env.example .env
docker compose up -d --build
```
