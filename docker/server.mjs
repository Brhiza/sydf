import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const PORT = Number(process.env.PORT || 3000);
const WEB_DIR = resolve(process.env.SYDF_WEB_DIR || join(process.cwd(), 'web-dist'));
const WORKER_ENTRY = resolve(process.env.SYDF_WORKER_ENTRY || join(process.cwd(), 'worker-dist/worker.js'));

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.zip': 'application/zip',
};

let workerHandlerPromise = null;
async function getWorkerHandler() {
  if (!existsSync(WORKER_ENTRY)) return null;
  if (!workerHandlerPromise) {
    workerHandlerPromise = import(pathToFileURL(WORKER_ENTRY).href).then((mod) => mod.default);
  }
  return workerHandlerPromise;
}

function serveStatic(reqPath) {
  const cleanPath = normalize(decodeURIComponent(reqPath)).replace(/^(\.\.[/\\])+/, '');
  let target = join(WEB_DIR, cleanPath === '/' ? 'index.html' : cleanPath);
  if (existsSync(target) && statSync(target).isDirectory()) {
    target = join(target, 'index.html');
  }
  if (!existsSync(target) || !statSync(target).isFile()) {
    target = join(WEB_DIR, 'index.html');
  }
  if (!existsSync(target)) {
    return new Response('Not Found', { status: 404 });
  }
  const body = readFileSync(target);
  const contentType = MIME_TYPES[extname(target)] || 'application/octet-stream';
  return new Response(body, {
    status: 200,
    headers: { 'content-type': contentType },
  });
}

const server = createServer(async (req, res) => {
  try {
    const reqUrl = new URL(req.url || '/', `http://${req.headers.host || '127.0.0.1'}`);
    if (reqUrl.pathname === '/health') {
      const payload = JSON.stringify({
        ok: true,
        service: 'sydf',
        uptimeSeconds: Math.round(process.uptime()),
      });
      res.writeHead(200, { 'content-type': 'application/json; charset=utf-8' });
      res.end(payload);
      return;
    }

    const worker = await getWorkerHandler();
    const isApiOrMcp =
      reqUrl.pathname === '/api' ||
      reqUrl.pathname.startsWith('/api/') ||
      reqUrl.pathname === '/mcp' ||
      reqUrl.pathname.startsWith('/mcp/');

    if (worker && isApiOrMcp) {
      const chunks = [];
      for await (const chunk of req) chunks.push(chunk);
      const webReq = new Request(reqUrl.toString(), {
        method: req.method,
        headers: req.headers,
        body: req.method === 'GET' || req.method === 'HEAD' ? undefined : Buffer.concat(chunks),
      });
      const env = {
        ...process.env,
        ASSETS: {
          fetch: async (assetReq) => serveStatic(new URL(assetReq.url).pathname),
        },
      };
      const webRes = await worker.fetch(webReq, env);
      res.writeHead(webRes.status, Object.fromEntries(webRes.headers.entries()));
      if (webRes.body) {
        const reader = webRes.body.getReader();
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          res.write(Buffer.from(value));
        }
      }
      res.end();
      return;
    }

    const staticRes = serveStatic(reqUrl.pathname);
    res.writeHead(staticRes.status, Object.fromEntries(staticRes.headers.entries()));
    res.end(Buffer.from(await staticRes.arrayBuffer()));
  } catch (err) {
    res.writeHead(500, { 'content-type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ error: err instanceof Error ? err.message : '服务内部错误' }));
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`时月东方 Docker 服务已启动：http://0.0.0.0:${PORT}`);
});
