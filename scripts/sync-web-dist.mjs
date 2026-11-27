#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, rmSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const sydfRoot = resolve(__dirname, '..');
const mingyuDir = resolve(process.env.MINGYU_SOURCE_DIR || join(sydfRoot, '../mingyuv2/v2-next'));
const targetWebDist = join(sydfRoot, 'web-dist');

if (!existsSync(join(mingyuDir, 'vite.config.ts'))) {
  throw new Error(`未找到主仓目录：${mingyuDir}（可通过 MINGYU_SOURCE_DIR 指定）`);
}

const buildEnv = {
  ...process.env,
  VITE_APP_NAME: process.env.VITE_APP_NAME || '时月东方',
  VITE_APP_ORIGIN: process.env.VITE_APP_ORIGIN || 'https://sydf.cc',
  VITE_ASSET_ORIGIN: process.env.VITE_ASSET_ORIGIN || 'https://assets.sydf.cc',
  VITE_DEFAULT_THEME: process.env.VITE_DEFAULT_THEME || 'yue',
};

const viteBin = join(mingyuDir, 'node_modules/.bin/vite');
if (!existsSync(viteBin)) {
  throw new Error(`主仓未安装依赖：缺少 ${viteBin}`);
}

execFileSync(viteBin, ['build'], { cwd: mingyuDir, env: buildEnv, stdio: 'inherit' });

const builtDist = join(mingyuDir, 'dist-independent');
rmSync(targetWebDist, { recursive: true, force: true });
cpSync(builtDist, targetWebDist, { recursive: true });
console.log(`已同步时月东方构建产物到 ${targetWebDist}`);
