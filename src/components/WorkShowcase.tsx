import React, { useEffect, useRef, useState, useCallback } from 'react';
import { ShowcaseSite, WorkPanel } from './WorkPanel';
import { getWorkFrameUrl, TOTAL_WORK_FRAMES } from '../utils/frames';

/**
 * ============================================================================
 * CENTRAL WORK PROJECTS CONFIGURATION OBJECT
 * ============================================================================
 *
 * Sequence has 181 frames: f_000.webp through f_180.webp (1920x1080 resolution).
 *
 * Verified keyframe positions from animation timeline:
 * - Frame 0: JUNK BOLT (Initial hold state)
 * - Frame 45: VISION EXCAVATION (Arrival hold state)
 * - Frame 90: JAMES IRON AND STEEL (Arrival hold state)
 * - Frame 135: ACTION ELECTRICAL (Arrival hold state)
 * - Frame 180: STORM SHIELD (Final hold state)
 *
 * Editable transition boundaries:
 * Adjust startFrame / endFrame to modify the transition windows for each title overlay.
 */
export interface WorkProjectItem extends ShowcaseSite {
  startFrame: number;
  endFrame: number;
  peakFrame: number;
}

export const WORK_PROJECTS: WorkProjectItem[] = [
  {
    id: 'junk-bolt',
    counter: '01 / 05',
    title: '01 — JUNK BOLT',
    category: 'Junk Removal & Hauling',
    description:
      'A bold, conversion-focused site for a hauling and junk removal crew. Clear pricing, one-tap calling, and a hero built to get the phone ringing.',
    url: 'https://junk-bolt.vercel.app/',
    startFrame: 0,
    endFrame: 38,
    peakFrame: 0,
    textSide: 'right',
    verticalPercent: 30,
  },
  {
    id: 'vision-excavation',
    counter: '02 / 05',
    title: '02 — VISION EXCAVATION',
    category: 'Excavation & Construction',
    description:
      'A rugged, cinematic site for residential and commercial earthworks, with quote requests and phone calls front and centre.',
    url: 'https://vision-excavation.vercel.app/',
    startFrame: 28,
    endFrame: 82,
    peakFrame: 45,
    textSide: 'left',
    verticalPercent: 40,
  },
  {
    id: 'james-iron-steel',
    counter: '03 / 05',
    title: '03 — JAMES IRON AND STEEL',
    category: 'Steel & Metal Services',
    description:
      'Seven decades of craft presented with a confident, premium look. Services, certifications and free estimates at a glance.',
    url: 'https://jamesironsteelinc.vercel.app/',
    startFrame: 72,
    endFrame: 127,
    peakFrame: 90,
    textSide: 'right',
    verticalPercent: 51,
  },
  {
    id: 'action-electrical',
    counter: '04 / 05',
    title: '04 — ACTION ELECTRICAL',
    category: 'Electrical Services',
    description:
      'A trust-first site for commercial contractors. Licences, 24/7 dispatch and safety standards upfront.',
    url: 'https://action-electrical.vercel.app/',
    startFrame: 117,
    endFrame: 172,
    peakFrame: 135,
    textSide: 'left',
    verticalPercent: 62,
  },
  {
    id: 'storm-shield-roofing',
    counter: '05 / 05',
    title: '05 — STORM SHIELD',
    category: 'Roofing & Exterior Services',
    description:
      'A premium, claims-focused site for a storm damage and insurance restoration roofer. Free inspections and estimates made easy to book.',
    url: 'https://storm-shield-roofing-restoration.vercel.app/',
    startFrame: 162,
    endFrame: 180,
    peakFrame: 180,
    textSide: 'right',
    verticalPercent: 73,
  },
];

// Backwards-compatible alias
export const SHOWCASE_SITES: ShowcaseSite[] = WORK_PROJECTS;

const FADE_IN_FRAMES = 10;
const FADE_OUT_FRAMES = 10;
const ANCHOR_FRAMES = [0, 45, 90, 135, 180];

type CachedFrame = ImageBitmap | HTMLImageElement;

function isBitmap(src: CachedFrame): src is ImageBitmap {
  return typeof ImageBitmap !== 'undefined' && src instanceof ImageBitmap;
}

function getSourceDimensions(src: CachedFrame): { width: number; height: number } {
  if (isBitmap(src)) {
    return { width: src.width, height: src.height };
  }
  return { width: src.naturalWidth || 1920, height: src.naturalHeight || 1080 };
}

/**
 * Calculates smooth opacity & vertical translation for project text overlays
 * based on current frame position.
 */
function getProjectOverlayState(
  project: WorkProjectItem,
  index: number,
  totalCount: number,
  frame: number
): { opacity: number; y: number } {
  const { startFrame, endFrame } = project;
  const isFirst = index === 0;
  const isLast = index === totalCount - 1;

  if (frame < startFrame || (!isLast && frame > endFrame)) {
    return { opacity: 0, y: frame < startFrame ? 28 : -28 };
  }

  if (!isFirst && frame < startFrame + FADE_IN_FRAMES) {
    const progress = Math.max(0, Math.min(1, (frame - startFrame) / FADE_IN_FRAMES));
    const eased = 1 - Math.pow(1 - progress, 3);
    return { opacity: eased, y: 28 * (1 - eased) };
  }

  if (!isLast && frame > endFrame - FADE_OUT_FRAMES) {
    const progress = Math.max(
      0,
      Math.min(1, (frame - (endFrame - FADE_OUT_FRAMES)) / FADE_OUT_FRAMES)
    );
    const eased = progress * progress;
    return { opacity: 1 - eased, y: -28 * eased };
  }

  return { opacity: 1, y: 0 };
}

export const WorkShowcase: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const canvasWrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Cached pre-decoded frames: frameIndex -> ImageBitmap | HTMLImageElement
  const framesMapRef = useRef<Map<number, CachedFrame>>(new Map());
  const inFlightRef = useRef<Set<number>>(new Set());

  const targetFrameRef = useRef<number>(0);
  const currentFrameRef = useRef<number>(0);
  const lastDrawnActualIndexRef = useRef<number>(-1);
  const canvasSizeRef = useRef<{ width: number; height: number; dpr: number }>({
    width: 0,
    height: 0,
    dpr: 1,
  });

  const [loadedCount, setLoadedCount] = useState<number>(0);
  const [totalToLoad, setTotalToLoad] = useState<number>(TOTAL_WORK_FRAMES);
  const [isFirstFrameReady, setIsFirstFrameReady] = useState<boolean>(false);

  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = () => setPrefersReducedMotion(mediaQuery.matches);
    handleChange();
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  /**
   * Sync canvas backing-store dimensions with its container using devicePixelRatio.
   */
  const syncCanvasSize = useCallback(() => {
    const canvas = canvasRef.current;
    const wrapper = canvasWrapperRef.current;
    if (!canvas || !wrapper) return false;

    const clientWidth = wrapper.clientWidth;
    const clientHeight = wrapper.clientHeight;
    if (clientWidth === 0 || clientHeight === 0) return false;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const prev = canvasSizeRef.current;

    if (prev.width === clientWidth && prev.height === clientHeight && prev.dpr === dpr) {
      return false;
    }

    canvasSizeRef.current = { width: clientWidth, height: clientHeight, dpr };
    canvas.width = Math.round(clientWidth * dpr);
    canvas.height = Math.round(clientHeight * dpr);
    return true;
  }, []);

  /**
   * Draw specific frame onto canvas with aspect-ratio preservation.
   * Tracks the ACTUAL frame index drawn so newly loaded frames replace fallbacks.
   */
  const drawFrame = useCallback(
    (desiredIndex: number, force = false) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d', { alpha: false });
      if (!ctx) return;

      syncCanvasSize();
      const { width: clientWidth, height: clientHeight, dpr } = canvasSizeRef.current;
      if (clientWidth === 0 || clientHeight === 0) return;

      let actualIndex = desiredIndex;
      let frameSource = framesMapRef.current.get(desiredIndex);

      if (!frameSource) {
        let minDiff = Infinity;
        let nearestIdx = -1;
        let nearestSrc: CachedFrame | undefined;
        framesMapRef.current.forEach((cached, idx) => {
          const diff = Math.abs(idx - desiredIndex);
          if (diff < minDiff) {
            minDiff = diff;
            nearestIdx = idx;
            nearestSrc = cached;
          }
        });
        if (!nearestSrc) return;
        frameSource = nearestSrc;
        actualIndex = nearestIdx;
      }

      if (!force && actualIndex === lastDrawnActualIndexRef.current) {
        return;
      }

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Warm canvas background fill
      ctx.fillStyle = '#FFF8F1';
      ctx.fillRect(0, 0, clientWidth, clientHeight);

      const { width: imgW, height: imgH } = getSourceDimensions(frameSource);
      const isMobile = clientWidth < 768;

      // Desktop: cover to fill cinematic monitor space; Mobile: contain
      const scale = isMobile
        ? Math.min(clientWidth / imgW, clientHeight / imgH)
        : Math.max(clientWidth / imgW, clientHeight / imgH);

      const drawW = imgW * scale;
      const drawH = imgH * scale;
      const drawX = (clientWidth - drawW) / 2;
      const drawY = (clientHeight - drawH) / 2;

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = isMobile ? 'medium' : 'high';
      ctx.drawImage(frameSource, drawX, drawY, drawW, drawH);
      ctx.restore();

      lastDrawnActualIndexRef.current = actualIndex;
    },
    [syncCanvasSize]
  );

  /**
   * Load and pre-decode a single frame off the main thread.
   * On mobile, downscales decoded ImageBitmap to max 960x540 to save ~75% RAM.
   */
  const loadAndDecodeFrame = useCallback(
    async (index: number, isMobile: boolean, isCancelledRef: { current: boolean }) => {
      if (framesMapRef.current.has(index) || inFlightRef.current.has(index)) {
        return;
      }
      inFlightRef.current.add(index);

      try {
        const url = getWorkFrameUrl(index);
        let decoded: CachedFrame | null = null;

        if (typeof createImageBitmap === 'function') {
          const res = await fetch(url, { priority: index === 0 ? 'high' : 'auto' } as RequestInit);
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const blob = await res.blob();
          if (isCancelledRef.current) return;

          if (isMobile) {
            try {
              decoded = await createImageBitmap(blob, {
                resizeWidth: 960,
                resizeHeight: 540,
                resizeQuality: 'medium',
              });
            } catch {
              decoded = await createImageBitmap(blob);
            }
          } else {
            decoded = await createImageBitmap(blob);
          }
        } else {
          decoded = await new Promise<HTMLImageElement>((resolve, reject) => {
            const img = new Image();
            img.decoding = 'async';
            img.src = url;
            img.onload = async () => {
              if (typeof img.decode === 'function') {
                try {
                  await img.decode();
                } catch {
                  // Ignore decode errors if image already loaded
                }
              }
              resolve(img);
            };
            img.onerror = () => reject(new Error(`Failed to load frame ${index}`));
          });
        }

        if (isCancelledRef.current) {
          if (decoded && isBitmap(decoded)) decoded.close();
          return;
        }

        if (decoded) {
          framesMapRef.current.set(index, decoded);
          setLoadedCount(framesMapRef.current.size);

          if (index === 0) {
            setIsFirstFrameReady(true);
            drawFrame(Math.round(currentFrameRef.current), true);
          } else {
            // If this newly loaded frame is closer to the target frame than what's drawn, redraw now
            const desired = Math.round(currentFrameRef.current);
            const currDist =
              lastDrawnActualIndexRef.current === -1
                ? Infinity
                : Math.abs(lastDrawnActualIndexRef.current - desired);
            const newDist = Math.abs(index - desired);
            if (newDist < currDist) {
              drawFrame(desired, true);
            }
          }
        }
      } catch {
        // Ignore transient network errors so other frames keep loading
      } finally {
        inFlightRef.current.delete(index);
      }
    },
    [drawFrame]
  );

  /**
   * Intelligent Preloader:
   * - Mobile (<768px): Loads frame 0, anchor frames, and every 2nd frame (~93 frames, ~180MB RAM).
   * - Desktop (>=768px): Loads all 181 frames.
   */
  useEffect(() => {
    if (prefersReducedMotion) return;

    const isCancelledRef = { current: false };
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

    const frameOrder: number[] = [];
    const seen = new Set<number>();

    const pushFrame = (idx: number) => {
      if (!seen.has(idx) && idx >= 0 && idx < TOTAL_WORK_FRAMES) {
        seen.add(idx);
        frameOrder.push(idx);
      }
    };

    // 1. Immediate hero frame & key project anchors
    pushFrame(0);
    ANCHOR_FRAMES.forEach(pushFrame);

    // 2. Step-2 pass for quick scrub coverage across the whole timeline
    for (let i = 0; i < TOTAL_WORK_FRAMES; i += 2) {
      pushFrame(i);
    }

    // 3. On desktop, fill in odd frames too
    if (!isMobile) {
      for (let i = 1; i < TOTAL_WORK_FRAMES; i += 2) {
        pushFrame(i);
      }
    }

    setTotalToLoad(frameOrder.length);

    const runPreload = async () => {
      // Load frame 0 immediately
      await loadAndDecodeFrame(frameOrder[0], isMobile, isCancelledRef);
      if (isCancelledRef.current) return;

      // Load anchors concurrently
      await Promise.all(
        ANCHOR_FRAMES.map((idx) => loadAndDecodeFrame(idx, isMobile, isCancelledRef))
      );
      if (isCancelledRef.current) return;

      // Batch remaining frames (smaller chunks on mobile to keep main thread & radio responsive)
      const chunkSize = isMobile ? 4 : 6;
      for (let i = 0; i < frameOrder.length; i += chunkSize) {
        if (isCancelledRef.current) break;
        const chunk = frameOrder.slice(i, i + chunkSize);
        await Promise.all(chunk.map((idx) => loadAndDecodeFrame(idx, isMobile, isCancelledRef)));
      }
    };

    runPreload();

    return () => {
      isCancelledRef.current = true;
      framesMapRef.current.forEach((src) => {
        if (isBitmap(src)) src.close();
      });
      framesMapRef.current.clear();
      inFlightRef.current.clear();
      lastDrawnActualIndexRef.current = -1;
    };
  }, [prefersReducedMotion, loadAndDecodeFrame]);

  /**
   * Observe canvas wrapper size changes without thrashing on mobile URL-bar height shifts
   */
  useEffect(() => {
    const wrapper = canvasWrapperRef.current;
    if (!wrapper || prefersReducedMotion) return;

    const ro = new ResizeObserver(() => {
      if (syncCanvasSize()) {
        drawFrame(Math.round(currentFrameRef.current), true);
      }
    });

    ro.observe(wrapper);
    return () => ro.disconnect();
  }, [prefersReducedMotion, syncCanvasSize, drawFrame]);

  /**
   * Native CSS Sticky + Passive Scroll + RequestAnimationFrame Loop
   * Eliminates GSAP pin-spacer jitter and mobile resize jumps completely.
   */
  useEffect(() => {
    if (prefersReducedMotion) return;

    const section = sectionRef.current;
    const stickyEl = stickyRef.current;
    if (!section || !stickyEl) return;

    let rafId = 0;
    let isCleanedUp = false;
    let isAnimating = false;
    const isMobile = window.innerWidth < 768;
    const lerpFactor = isMobile ? 0.35 : 0.22;
    const dummyCancelRef = { current: false };

    const updatePanels = (frame: number) => {
      WORK_PROJECTS.forEach((project, idx) => {
        const el = panelRefs.current[idx];
        if (!el) return;

        const { opacity, y } = getProjectOverlayState(project, idx, WORK_PROJECTS.length, frame);
        const isVisible = opacity > 0.005;
        const isInteractive = opacity > 0.15;

        el.style.opacity = opacity.toFixed(3);
        el.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
        el.style.visibility = isVisible ? 'visible' : 'hidden';
        el.style.pointerEvents = isInteractive ? 'auto' : 'none';
        el.setAttribute('aria-hidden', isInteractive ? 'false' : 'true');
      });
    };

    const computeScrollTarget = () => {
      const rect = section.getBoundingClientRect();
      const scrollableDistance = section.offsetHeight - stickyEl.offsetHeight;
      if (scrollableDistance <= 0) return 0;
      const progress = Math.max(0, Math.min(1, -rect.top / scrollableDistance));
      return Math.round(progress * (TOTAL_WORK_FRAMES - 1));
    };

    const tick = () => {
      if (isCleanedUp) return;

      const target = targetFrameRef.current;
      const current = currentFrameRef.current;
      const diff = target - current;

      if (Math.abs(diff) > 0.08) {
        currentFrameRef.current += diff * lerpFactor;
        const frameToDraw = Math.round(currentFrameRef.current);
        drawFrame(frameToDraw);
        updatePanels(frameToDraw);
        rafId = window.requestAnimationFrame(tick);
      } else {
        currentFrameRef.current = target;
        drawFrame(target);
        updatePanels(target);
        isAnimating = false;
      }
    };

    const startLoopIfNeeded = () => {
      if (!isAnimating && !isCleanedUp) {
        isAnimating = true;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onScroll = () => {
      const target = computeScrollTarget();
      targetFrameRef.current = target;

      // On mobile/desktop fast-scroll, prioritize loading the target frame immediately
      const snappedTarget = isMobile && target % 2 !== 0 ? Math.min(TOTAL_WORK_FRAMES - 1, target + 1) : target;
      if (!framesMapRef.current.has(snappedTarget) && !inFlightRef.current.has(snappedTarget)) {
        loadAndDecodeFrame(snappedTarget, isMobile, dummyCancelRef);
      }

      startLoopIfNeeded();
    };

    // Initialize at current scroll position
    const initialTarget = computeScrollTarget();
    targetFrameRef.current = initialTarget;
    currentFrameRef.current = initialTarget;
    updatePanels(initialTarget);
    drawFrame(initialTarget, true);

    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      isCleanedUp = true;
      dummyCancelRef.current = true;
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion, drawFrame, loadAndDecodeFrame]);

  // Reduced motion static fallback
  if (prefersReducedMotion) {
    return (
      <section
        id="work"
        aria-label="Client Website Showcase"
        className="w-full bg-[#FFF8F1] py-16 md:py-24 px-6 md:px-12 lg:px-16 border-t border-b border-[#D9D0C3]/50"
      >
        <div className="max-w-5xl mx-auto">
          <div className="w-full aspect-video rounded-sm overflow-hidden bg-[#FFF8F1] border border-[#D9D0C3]/60 mb-12">
            <img
              src={getWorkFrameUrl(0)}
              alt="Desktop monitor showcase preview"
              className="w-full h-full object-contain bg-[#FFF8F1]"
            />
          </div>

          <div className="divide-y divide-[#D9D0C3]/60">
            {WORK_PROJECTS.map((site) => (
              <WorkPanel key={site.id} site={site} isStatic />
            ))}
          </div>
        </div>
      </section>
    );
  }

  const loadPercent = Math.min(100, Math.round((loadedCount / Math.max(1, totalToLoad)) * 100));

  return (
    <section
      id="work"
      ref={sectionRef}
      aria-label="Interactive Scroll-Driven Work Showcase"
      className="relative w-full bg-[#FFF8F1] h-[400svh] md:h-[500svh]"
    >
      <div
        ref={stickyRef}
        className="sticky top-0 w-full h-[100svh] bg-[#FFF8F1] overflow-hidden flex flex-col pt-20 md:pt-0 md:block"
      >
        {/* HTML Canvas Frame Sequence Container */}
        <div
          ref={canvasWrapperRef}
          className="w-full aspect-video shrink-0 md:aspect-auto md:absolute md:inset-0 md:h-full bg-[#FFF8F1] relative"
        >
          {/* Instant first-frame fallback before canvas decodes frame 0 */}
          {!isFirstFrameReady && (
            <img
              src={getWorkFrameUrl(0)}
              alt="Scroll-controlled sequence initial frame"
              className="absolute inset-0 w-full h-full object-contain md:object-cover object-center pointer-events-none select-none"
            />
          )}

          <canvas
            ref={canvasRef}
            className="w-full h-full block pointer-events-none select-none"
            aria-label="Scroll-controlled sequence of 5 contractor websites"
          />

          {/* Subtle preloading progress indicator */}
          {loadedCount < totalToLoad && (
            <div
              className={`absolute bottom-3 left-4 md:bottom-4 md:left-6 z-20 flex items-center gap-2.5 transition-opacity duration-700 pointer-events-none ${
                isFirstFrameReady ? 'opacity-40' : 'opacity-90'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#9E5249] animate-pulse" />
              <span className="text-[10px] uppercase font-mono tracking-widest text-[#59544E]">
                Loading Frames: {loadPercent}%
              </span>
            </div>
          )}
        </div>

        {/* Synchronized Project Title Overlays */}
        <div className="relative flex-1 w-full md:static md:w-auto md:h-full pointer-events-none">
          {WORK_PROJECTS.map((site, idx) => (
            <WorkPanel
              key={site.id}
              site={site}
              panelRef={(el) => {
                panelRefs.current[idx] = el;
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
