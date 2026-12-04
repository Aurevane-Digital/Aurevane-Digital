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

export type FrameCacheListener = (
  snapshot: FrameCacheSnapshot,
  loadedIndex?: number
) => void;

function getMobileWorkFrameUrl(index: number): string {
  const clamped = Math.max(0, Math.min(MOBILE_FRAME_COUNT - 1, Math.round(index)));
  return `/frames-mobile/f_${String(clamped).padStart(3, '0')}.webp`;
}

function scheduleWhenIdle(task: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const win = window as Window & {
    requestIdleCallback?: (cb: () => void, options?: { timeout: number }) => number;
    cancelIdleCallback?: (handle: number) => void;
  };
  if (typeof win.requestIdleCallback === 'function') {
    const id = win.requestIdleCallback(task, { timeout: 1200 });
    return () => {
      win.cancelIdleCallback?.(id);
    };
  }
  const timer = window.setTimeout(task, 50);
  return () => {
    window.clearTimeout(timer);
  };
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
  private boosted = false;
  private inFlight = new Set<number>();
  private listeners = new Set<FrameCacheListener>();
  private cancelIdleTask: (() => void) | null = null;
  private startRemainingCallback: (() => void) | null = null;

  public hasStarted(): boolean {
    return this.started;
  }

  public isFrameReady(index: number): boolean {
    const img = this.frames[index];
    return Boolean(img && img.complete && img.naturalWidth > 0);
  }

  public getFrameUrl(index: number): string {
    if (!this.started && typeof window !== 'undefined') {
      const mobileViewport = window.innerWidth < 768;
      return mobileViewport ? getMobileWorkFrameUrl(index) : getWorkFrameUrl(index);
    }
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

  private notify(loadedIndex?: number): void {
    const snapshot = this.getSnapshot();
    this.listeners.forEach((cb) => cb(snapshot, loadedIndex));
  }

  private attemptLoadImage(
    url: string,
    priority: 'high' | 'auto' | 'low'
  ): Promise<HTMLImageElement | null> {
    return new Promise((resolve) => {
      const img = new Image();
      img.decoding = 'async';
      (img as HTMLImageElement & { fetchPriority?: string }).fetchPriority = priority;
      img.setAttribute('fetchpriority', priority);

      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = url;
    });
  }

  private async loadFrame(
    index: number,
    isFirstPass: boolean,
    priorityOverride?: 'high' | 'auto' | 'low'
  ): Promise<void> {
    if (typeof window === 'undefined') return;
    if (index < 0 || index >= this.totalCount) return;
    if (this.isFrameReady(index) || this.inFlight.has(index)) return;

    this.inFlight.add(index);
    const priority: 'high' | 'auto' | 'low' =
      priorityOverride || (index === 0 ? 'high' : this.boosted ? 'auto' : 'low');

    try {
      const url = this.getFrameUrl(index);
      let img = await this.attemptLoadImage(url, priority);

      // Retry once on transient failure
      if (!img) {
        img = await this.attemptLoadImage(url, priority);
      }

      let loaded = false;
      if (img) {
        if (typeof img.decode === 'function') {
          try {
            await img.decode();
          } catch {
            // Ignore individual decode rejection when image is already complete
          }
        }

        if (img.complete && img.naturalWidth > 0 && !this.frames[index]) {
          this.frames[index] = img;
          this.loadedCount += 1;
          loaded = true;
        }
      }

      this.settledCount += 1;
      if (isFirstPass) {
        this.firstPassLoaded += 1;
      }
      this.notify(loaded ? index : undefined);
    } finally {
      this.inFlight.delete(index);
    }
  }

  private async runPass(
    indices: number[],
    concurrency: number,
    isFirstPass: boolean
  ): Promise<void> {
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

  /**
   * Immediately prioritize loading a specific cache index (e.g., when user scrubs quickly).
   */
  public prioritizeFrame(index: number): void {
    if (typeof window === 'undefined') return;
    if (!this.started) {
      this.startPreload();
    }
    const clamped = Math.max(0, Math.min(this.totalCount - 1, Math.round(index)));
    if (this.isFrameReady(clamped) || this.inFlight.has(clamped)) return;
    void this.loadFrame(clamped, false, 'high');
  }

  /**
   * Called when WorkShowcase mounts so remaining passes run immediately
   * without waiting for idle callback timeouts.
   */
  public boostPriority(): void {
    if (this.boosted) return;
    this.boosted = true;
    if (this.cancelIdleTask) {
      this.cancelIdleTask();
      this.cancelIdleTask = null;
    }
    if (this.startRemainingCallback) {
      const fn = this.startRemainingCallback;
      this.startRemainingCallback = null;
      fn();
    }
  }

  public startPreload(): void {
    if (this.started || typeof window === 'undefined') return;
    this.started = true;

    this.isMobile = window.innerWidth < 768;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      this.totalCount = 1;
      this.frames = new Array<HTMLImageElement>(1);
      this.firstPassTotal = 1;
      this.notify();
      void this.loadFrame(0, true, 'high').then(() => {
        this.firstPassReady = true;
        this.isComplete = true;
        this.notify(0);
      });
      return;
    }

    this.totalCount = this.isMobile ? MOBILE_FRAME_COUNT : TOTAL_WORK_FRAMES;
    this.frames = new Array<HTMLImageElement>(this.totalCount);

    const concurrency = this.isMobile ? 4 : 6;

    // Prioritize key anchor frames across the timeline first, then coarse-to-fine passes:
    // Pass 1: anchors + every 8th -> Pass 2: every 4th -> Pass 3: every 2nd -> Pass 4: remaining
    const anchorStep = Math.floor((this.totalCount - 1) / 4);
    const anchors = [
      0,
      anchorStep,
      anchorStep * 2,
      anchorStep * 3,
      this.totalCount - 1,
    ];
    const anchorSet = new Set(anchors);

    const pass1: number[] = [...anchors];
    const pass2: number[] = [];
    const pass3: number[] = [];
    const pass4: number[] = [];

    for (let i = 0; i < this.totalCount; i++) {
      if (anchorSet.has(i)) continue;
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

    const remainingIndices = [...pass2, ...pass3, ...pass4];
    let remainingStarted = false;

    const runRemaining = () => {
      if (remainingStarted) return;
      remainingStarted = true;
      this.startRemainingCallback = null;
      this.cancelIdleTask = null;

      if (remainingIndices.length === 0) {
        this.isComplete = true;
        this.notify();
        return;
      }

      void this.runPass(remainingIndices, concurrency, false).then(() => {
        this.isComplete = true;
        this.notify();
      });
    };

    // Pass 1 starts immediately; remaining frames start as soon as the main thread is idle
    // (or immediately if the user is already viewing the Our Work showcase).
    void this.runPass(pass1, concurrency, true).then(() => {
      this.firstPassReady = true;
      this.notify();

      if (this.boosted) {
        runRemaining();
      } else {
        this.startRemainingCallback = runRemaining;
        this.cancelIdleTask = scheduleWhenIdle(runRemaining);
      }
    });
  }
}

export const frameCache = new FrameCache();

export function startPreload(): void {
  frameCache.startPreload();
}
