export declare function collectAstrolabeRange(
  source: unknown,
  fetchPage: (input: any, signal?: AbortSignal) => Promise<any>,
  options?: { signal?: AbortSignal; onProgress?: (completed: number, total: number) => void; yieldControl?: () => Promise<void> },
): Promise<{ data: any; summary: { title: string; lines: string[] }; prompt: { text: string } }>;
export declare function collectQizhengRange(
  source: unknown,
  fetchPage: (input: any, signal?: AbortSignal) => Promise<any>,
  options?: { signal?: AbortSignal; onProgress?: (completed: number, total: number) => void; yieldControl?: () => Promise<void> },
): Promise<{ data: any; summary: { title: string; lines: string[] }; prompt: { text: string } }>;
export declare function astrolabeRange(input: any, context?: any): Promise<any>;
export declare function qizhengRange(input: any): Promise<any>;
