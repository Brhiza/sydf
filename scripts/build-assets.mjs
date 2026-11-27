#!/usr/bin/env node
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = join(__dirname, '..');
const assetsPublicDir = join(rootDir, 'assets/public');
const skinsConfigPath = join(rootDir, 'assets/skins.json');
const outDir = join(rootDir, 'assets-dist');
const manifestOnly = process.argv.includes('--manifest-only');

function collectFiles(dir) {
  const files = [];
  if (!existsSync(dir)) return files;
  const walk = (cur) => {
    for (const name of readdirSync(cur)) {
      if (name.startsWith('.')) continue;
      const full = join(cur, name);
      if (statSync(full).isDirectory()) walk(full);
      else files.push(full);
    }
  };
  walk(dir);
  files.sort();
  return files;
}

function buildPackageEntry(baseDir, relDir) {
  const files = collectFiles(join(baseDir, relDir)).map((fullPath) => {
    const content = readFileSync(fullPath);
    if (content.byteLength === 0) {
      throw new Error(`发现空文件：${fullPath}`);
    }
    return {
      path: `/${relative(baseDir, fullPath).split(sep).join('/')}`,
      bytes: content.byteLength,
      hash: createHash('sha256').update(content).digest('hex').slice(0, 20),
    };
  });
  const fingerprint = createHash('sha256')
    .update(files.map((f) => `${f.path}:${f.hash}`).join('\n'))
    .digest('hex')
    .slice(0, 20);
  return {
    fingerprint,
    bytes: files.reduce((sum, f) => sum + f.bytes, 0),
    files,
  };
}

const packages = {};
const themesDir = join(assetsPublicDir, 'divination-themes');
if (existsSync(themesDir)) {
  for (const name of readdirSync(themesDir).sort()) {
    if (statSync(join(themesDir, name)).isDirectory()) {
      packages[`theme:${name}`] = buildPackageEntry(assetsPublicDir, `divination-themes/${name}`);
    }
  }
}

const tarotDir = join(assetsPublicDir, 'card-decks/tarot');
if (existsSync(tarotDir)) {
  for (const name of readdirSync(tarotDir).sort()) {
    if (statSync(join(tarotDir, name)).isDirectory()) {
      packages[`deck:${name}`] = buildPackageEntry(assetsPublicDir, `card-decks/tarot/${name}`);
    }
  }
}

const lenormandDir = join(assetsPublicDir, 'card-decks/lenormand');
if (existsSync(lenormandDir)) {
  for (const name of readdirSync(lenormandDir).sort()) {
    if (statSync(join(lenormandDir, name)).isDirectory()) {
      packages[`deck:lenormand-${name}`] = buildPackageEntry(
        assetsPublicDir,
        `card-decks/lenormand/${name}`,
      );
    }
  }
}

const skinsMeta = existsSync(skinsConfigPath)
  ? JSON.parse(readFileSync(skinsConfigPath, 'utf8'))
  : {};

const manifest = {
  version: 1,
  ...(Array.isArray(skinsMeta.skins) ? { skins: skinsMeta.skins } : {}),
  ...(skinsMeta.packageLabels && typeof skinsMeta.packageLabels === 'object'
    ? { packageLabels: skinsMeta.packageLabels }
    : {}),
  packages,
};
const manifestJson = JSON.stringify(manifest, null, 2) + '\n';
const headersText = `/*
  Access-Control-Allow-Origin: *
  Access-Control-Allow-Methods: GET, HEAD, OPTIONS

/theme-assets-manifest.json
  Cache-Control: no-cache

/divination-themes/*
  Cache-Control: public, max-age=31536000, immutable

/card-decks/*
  Cache-Control: public, max-age=31536000, immutable
`;

writeFileSync(join(assetsPublicDir, 'theme-assets-manifest.json'), manifestJson, 'utf8');
writeFileSync(join(assetsPublicDir, '_headers'), headersText, 'utf8');

if (!manifestOnly) {
  rmSync(outDir, { recursive: true, force: true });
  mkdirSync(outDir, { recursive: true });
  cpSync(assetsPublicDir, outDir, { recursive: true });
}

const pkgNames = Object.keys(packages);
console.log(`已生成资源清单：共 ${pkgNames.length} 个资源包（${pkgNames.join(', ')}）`);
