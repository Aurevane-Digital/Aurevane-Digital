import { getWorkFrameUrl, TOTAL_WORK_FRAMES } from '../utils/frames';

export const MOBILE_FRAME_COUNT = 60;

export interface FrameCacheSnapshot {
  loadedCount: number;
  settledCount: number;
  totalCount: number;
  firstPassLoaded: number;
  firstPassTotal: number;
  firstPassReady: boolean;
  isComplete: boolean;
  isMobile: boolean;
}

export type FrameCacheListener = (snapshot: FrameCacheSnapshot) => void;

function getMobileWorkFrameUrl(index: number): string {
  const clamped = Math.max(0, Math.min(MOBILE_FRAME_COUNT - 1, Math.round(index)));
  return `/frames-mobile/f_${String(clamped).padStart(3, '0')}.webp`;
}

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
  public frames: HTMLImageElement[] = [];
  public loadedCount = 0;
  public settledCount = 0;
  public totalCount = TOTAL_WORK_FRAMES;
  public firstPassLoaded = 0;
  public firstPassTotal = 0;
  public firstPassReady = false;
  public isComplete = false;
  public isMobile = false;

  private started = false;
  private listeners = new Set<FrameCacheListener>();

  public getFrameUrl(index: number): string {
    return this.isMobile ? getMobileWorkFrameUrl(index) : getWorkFrameUrl(index);
  }

  public getSnapshot(): FrameCacheSnapshot {
    return {
      loadedCount: this.loadedCount,
      settledCount: this.settledCount,
      totalCount: this.totalCount,
      firstPassLoaded: this.firstPassLoaded,
      firstPassTotal: this.firstPassTotal,
      firstPassReady: this.firstPassReady,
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

  private attemptLoadImage(url: string): Promise<HTMLImageElement | null> {
    return new Promise((resolve) => {
      const img = new Image();
      img.decoding = 'async';
      (img as HTMLImageElement & { fetchPriority?: string }).fetchPriority = 'low';
      img.setAttribute('fetchpriority', 'low');

      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = url;
    });
  }

  private async loadFrame(index: number, isFirstPass: boolean): Promise<void> {
    if (typeof window === 'undefined') return;

    const url = this.getFrameUrl(index);
    let img = await this.attemptLoadImage(url);

    // Retry once on failure, then skip
    if (!img) {
      img = await this.attemptLoadImage(url);
    }

    if (img) {
      if (!this.isMobile && typeof img.decode === 'function') {
        try {
          await img.decode();
        } catch {
          // Ignore individual decode failure on desktop
        }
      }

      if (img.complete && img.naturalWidth > 0) {
        this.frames[index] = img;
        this.loadedCount += 1;
      }
    }

    this.settledCount += 1;
    if (isFirstPass) {
      this.firstPassLoaded += 1;
    }
    this.notify();
  }

  private async runPass(indices: number[], concurrency: number, isFirstPass: boolean): Promise<void> {
    let cursor = 0;
    const workerCount = Math.min(concurrency, indices.length);

    const worker = async () => {
      while (cursor < indices.length) {
        const idx = indices[cursor];
        cursor += 1;
        await this.loadFrame(idx, isFirstPass);
      }
    };

    const workers: Promise<void>[] = [];
    for (let w = 0; w < workerCount; w++) {
      workers.push(worker());
    }
    await Promise.all(workers);
  }

  public startPreload(): void {
    if (this.started || typeof window === 'undefined') return;
    this.started = true;

    this.isMobile = window.innerWidth < 768;
    this.totalCount = this.isMobile ? MOBILE_FRAME_COUNT : TOTAL_WORK_FRAMES;
    this.frames = new Array<HTMLImageElement>(this.totalCount);

    const concurrency = this.isMobile ? 4 : 6;

    // Coarse-to-fine passes: every 8th -> every 4th -> every 2nd -> remaining
    const pass1: number[] = [];
    const pass2: number[] = [];
    const pass3: number[] = [];
    const pass4: number[] = [];

    for (let i = 0; i < this.totalCount; i++) {
      if (i % 8 === 0) {
        pass1.push(i);
      } else if (i % 4 === 0) {
        pass2.push(i);
      } else if (i % 2 === 0) {
        pass3.push(i);
      } else {
        pass4.push(i);
      }
    }

    this.firstPassTotal = pass1.length;
    this.notify();

    const runIdlePasses = (remainingPasses: number[][], passIdx: number) => {
      if (passIdx >= remainingPasses.length) {
        this.isComplete = true;
        this.notify();
        return;
      }

      const indices = remainingPasses[passIdx];
      if (indices.length === 0) {
        runIdlePasses(remainingPasses, passIdx + 1);
        return;
      }

      scheduleWhenIdle(() => {
        void this.runPass(indices, concurrency, false).then(() => {
          runIdlePasses(remainingPasses, passIdx + 1);
        });
      });
    };

    // Pass 1 starts immediately; subsequent passes run in requestIdleCallback
    void this.runPass(pass1, concurrency, true).then(() => {
      this.firstPassReady = true;
      this.notify();
      runIdlePasses([pass2, pass3, pass4], 0);
    });
  }
}

export const frameCache = new FrameCache();

export function startPreload(): void {
  frameCache.startPreload();
}
