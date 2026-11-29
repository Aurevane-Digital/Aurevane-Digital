import { getWorkFrameUrl, TOTAL_WORK_FRAMES } from '../utils/frames';

export interface FrameCacheSnapshot {
  loadedCount: number;
  totalToLoad: number;
  totalFrames: number;
  firstBatchSize: number;
  firstBatchReady: boolean;
  isComplete: boolean;
  isMobile: boolean;
}

export type FrameCacheListener = (snapshot: FrameCacheSnapshot) => void;

const FIRST_BATCH_TARGET = 20;
const CONCURRENT_BATCH_SIZE = 6;

function scheduleWhenIdle(task: () => void): void {
  if (typeof window === 'undefined') return;
  const win = window as Window & {
    requestIdleCallback?: (cb: () => void, options?: { timeout: number }) => number;
  };
  if (typeof win.requestIdleCallback === 'function') {
    win.requestIdleCallback(task, { timeout: 1500 });
  } else {
    window.setTimeout(task, 50);
  }
}

class FrameCache {
  public frames: HTMLImageElement[] = new Array<HTMLImageElement>(TOTAL_WORK_FRAMES);
  public loadedCount = 0;
  public totalFrames = TOTAL_WORK_FRAMES;
  public totalToLoad = TOTAL_WORK_FRAMES;
  public firstBatchSize = FIRST_BATCH_TARGET;
  public firstBatchReady = false;
  public isComplete = false;
  public isMobile = false;

  private started = false;
  private listeners = new Set<FrameCacheListener>();

  public getSnapshot(): FrameCacheSnapshot {
    return {
      loadedCount: this.loadedCount,
      totalToLoad: this.totalToLoad,
      totalFrames: this.totalFrames,
      firstBatchSize: this.firstBatchSize,
      firstBatchReady: this.firstBatchReady,
      isComplete: this.isComplete,
      isMobile: this.isMobile,
    };
  }

  public subscribe(cb: FrameCacheListener): () => void {
    this.listeners.add(cb);
    return () => {
      this.listeners.delete(cb);
    };
  }

  private notify(): void {
    const snapshot = this.getSnapshot();
    this.listeners.forEach((cb) => cb(snapshot));
  }

  private async loadFrame(index: number): Promise<void> {
    if (typeof window === 'undefined') return;

    const existing = this.frames[index];
    if (existing && existing.complete && existing.naturalWidth > 0) {
      return;
    }

    const img = new Image();
    img.decoding = 'async';
    (img as HTMLImageElement & { fetchPriority?: string }).fetchPriority = 'low';
    img.setAttribute('fetchpriority', 'low');

    await new Promise<void>((resolve) => {
      img.onload = () => resolve();
      img.onerror = () => resolve();
      img.src = getWorkFrameUrl(index);
    });

    try {
      if (typeof img.decode === 'function') {
        await img.decode();
      }
    } catch {
      // Ignore individual decode failure so remaining frames continue loading
    }

    if (img.complete && img.naturalWidth > 0) {
      this.frames[index] = img;
    }

    this.loadedCount += 1;
    if (!this.firstBatchReady && this.loadedCount >= this.firstBatchSize) {
      this.firstBatchReady = true;
    }
    this.notify();
  }

  private async loadRemainingInBatches(indices: number[]): Promise<void> {
    for (let i = 0; i < indices.length; i += CONCURRENT_BATCH_SIZE) {
      const batch = indices.slice(i, i + CONCURRENT_BATCH_SIZE);
      await Promise.all(batch.map((idx) => this.loadFrame(idx)));
    }
    this.firstBatchReady = true;
    this.isComplete = true;
    this.notify();
  }

  public startPreload(): void {
    if (this.started || typeof window === 'undefined') return;
    this.started = true;

    this.isMobile = window.innerWidth < 768;
    const step = this.isMobile ? 2 : 1;

    const targetIndices: number[] = [];
    for (let i = 0; i < TOTAL_WORK_FRAMES; i += step) {
      targetIndices.push(i);
    }

    this.totalToLoad = targetIndices.length;
    this.firstBatchSize = Math.min(FIRST_BATCH_TARGET, targetIndices.length);

    const firstBatch = targetIndices.slice(0, this.firstBatchSize);
    const remaining = targetIndices.slice(this.firstBatchSize);

    void (async () => {
      await Promise.all(firstBatch.map((idx) => this.loadFrame(idx)));
      this.firstBatchReady = true;

      if (remaining.length === 0) {
        this.isComplete = true;
        this.notify();
        return;
      }

      this.notify();

      scheduleWhenIdle(() => {
        void this.loadRemainingInBatches(remaining);
      });
    })();
  }
}

export const frameCache = new FrameCache();

export function startPreload(): void {
  frameCache.startPreload();
}
