import type { RangeWorkerRequest, RangeWorkerResponse } from '../workers/rangeScan.worker';
import { createV2RuntimeContext } from './mingyuV2';

export interface RangeScanOptions {
  signal?: AbortSignal;
  onProgress?: (completed: number, total: number) => void;
}

let workerSeq = 0;

export async function runRangeScanInBackground(
  kind: 'astrolabe-range' | 'qizheng-range',
  payload: unknown,
  options: RangeScanOptions = {},
): Promise<{ data: any; summary: { title: string; lines: string[] }; prompt: { text: string } }> {
  const runOnMainThread = async () => {
    const { astrolabeRange, collectAstrolabeRange, collectQizhengRange, qizhengRange } = await import('mingyu-v2/range');
    const runtimeContext = createV2RuntimeContext();
    return kind === 'astrolabe-range'
      ? collectAstrolabeRange(payload, async (page) => (await astrolabeRange(page, runtimeContext)).data, {
          signal: options.signal,
          onProgress: options.onProgress,
        })
      : collectQizhengRange(payload, async (page) => (await qizhengRange(page)).data, {
          signal: options.signal,
          onProgress: options.onProgress,
        });
  };

  if (typeof Worker !== 'undefined' && typeof window !== 'undefined') {
    return new Promise((resolve, reject) => {
      let worker: Worker;
      try {
        worker = new Worker(new URL('../workers/rangeScan.worker.ts', import.meta.url), { type: 'module' });
      } catch {
        void runOnMainThread().then(resolve, reject);
        return;
      }

      const id = ++workerSeq;
      const cleanup = () => {
        options.signal?.removeEventListener('abort', onAbort);
        worker.terminate();
      };
      const onAbort = () => {
        cleanup();
        reject(new Error('范围扫描已取消。'));
      };
      if (options.signal?.aborted) {
        onAbort();
        return;
      }
      options.signal?.addEventListener('abort', onAbort, { once: true });

      worker.onmessage = (ev: MessageEvent<RangeWorkerResponse>) => {
        const msg = ev.data;
        if (!msg || msg.id !== id) return;
        if (msg.type === 'progress') {
          options.onProgress?.(msg.completed, msg.total);
          return;
        }
        cleanup();
        if (msg.type === 'error') {
          reject(new Error(msg.error));
          return;
        }
        resolve(msg.result as { data: any; summary: { title: string; lines: string[] }; prompt: { text: string } });
      };
      worker.onerror = () => {
        cleanup();
        void runOnMainThread().then(resolve, reject);
      };

      const message: RangeWorkerRequest = { id, kind, payload };
      worker.postMessage(message);
    });
  }

  return runOnMainThread();
}
