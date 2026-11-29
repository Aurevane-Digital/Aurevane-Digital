import React, { useEffect, useLayoutEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShowcaseSite, WorkPanel } from './WorkPanel';
import { TOTAL_WORK_FRAMES } from '../utils/frames';
import { frameCache, FrameCacheSnapshot, MOBILE_FRAME_COUNT } from '../lib/frameCache';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/**
 * ============================================================================
 * CENTRAL WORK PROJECTS CONFIGURATION OBJECT
 * ============================================================================
 *
 * Sequence has 181 frames on desktop (f_000.webp through f_180.webp)
 * and 60 frames on mobile (/frames-mobile/f_000.webp through f_059.webp).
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

const SCROLL_DISTANCE = '+=450%';
const FADE_IN_FRAMES = 10;
const FADE_OUT_FRAMES = 10;

/**
 * Calculates smooth opacity & vertical translation for project text overlays
 * based on current timeline frame position (0..180).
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

  // Fade-in window
  if (!isFirst && frame < startFrame + FADE_IN_FRAMES) {
    const progress = Math.max(0, Math.min(1, (frame - startFrame) / FADE_IN_FRAMES));
    const eased = 1 - Math.pow(1 - progress, 3);
    return { opacity: eased, y: 28 * (1 - eased) };
  }

  // Fade-out window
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

function isLoadedImage(img: HTMLImageElement | undefined): img is HTMLImageElement {
  return Boolean(img && img.complete && img.naturalWidth > 0);
}

/**
 * Finds the requested frame in frameCache.frames, or falls back to the closest
 * already-loaded frame by index distance so the canvas is never blank.
 */
function findClosestLoadedFrame(
  targetIndex: number,
  totalCount: number
): { img: HTMLImageElement; index: number } | undefined {
  const clamped = Math.max(0, Math.min(totalCount - 1, Math.round(targetIndex)));
  const frames = frameCache.frames;

  const exact = frames[clamped];
  if (isLoadedImage(exact)) {
    return { img: exact, index: clamped };
  }

  const maxOffset = Math.max(clamped, totalCount - 1 - clamped);
  for (let offset = 1; offset <= maxOffset; offset++) {
    const backIdx = clamped - offset;
    if (backIdx >= 0) {
      const backImg = frames[backIdx];
      if (isLoadedImage(backImg)) {
        return { img: backImg, index: backIdx };
      }
    }

    const aheadIdx = clamped + offset;
    if (aheadIdx < totalCount) {
      const aheadImg = frames[aheadIdx];
      if (isLoadedImage(aheadImg)) {
        return { img: aheadImg, index: aheadIdx };
      }
    }
  }

  return undefined;
}

export const WorkShowcase: React.FC = () => {
  const pinContainerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);

  const currentFrameRef = useRef<number>(0);
  const lastDrawnFrameRef = useRef<number>(-1);
  const lastDrawnActualIndexRef = useRef<number>(-1);
  const canvasSizeRef = useRef<{ w: number; h: number }>({ w: 0, h: 0 });
  const rafIdRef = useRef<number | null>(null);
  const pendingFrameRef = useRef<number | null>(null);
  const hasRefreshedOnCompleteRef = useRef<boolean>(false);
  const panelCacheRef = useRef<
    Array<{ opacity: string; y: string; vis: string; interactive: boolean }>
  >([]);

  const [cacheSnapshot, setCacheSnapshot] = useState<FrameCacheSnapshot>(() =>
    frameCache.getSnapshot()
  );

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

  const getCanvasContext = useCallback((): CanvasRenderingContext2D | null => {
    if (ctxRef.current) return ctxRef.current;
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const ctx =
      canvas.getContext('2d', { alpha: false, desynchronized: true }) ||
      canvas.getContext('2d', { alpha: false }) ||
      canvas.getContext('2d');
    ctxRef.current = ctx;
    return ctx;
  }, []);

  /**
   * Draw specific frame onto canvas (falling back to closest loaded frame by index distance).
   */
  const draw = useCallback(
    (frameIndex: number) => {
      const canvas = canvasRef.current;
      const ctx = getCanvasContext();
      if (!canvas || !ctx) return;

      const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
      const activeTotalCount = isMobile ? MOBILE_FRAME_COUNT : TOTAL_WORK_FRAMES;
      const resolved = findClosestLoadedFrame(frameIndex, activeTotalCount);
      if (!resolved) return;

      const clientWidth = canvas.clientWidth;
      const clientHeight = canvas.clientHeight;
      if (clientWidth <= 0 || clientHeight <= 0) return;

      const maxDpr = isMobile ? 1.5 : 2;
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      const rawW = clientWidth * dpr;
      const rawH = clientHeight * dpr;
      const maxDimScale = isMobile
        ? 1
        : Math.min(1, 2240 / Math.max(1, rawW), 1440 / Math.max(1, rawH));
      const targetW = Math.max(1, Math.round(rawW * maxDimScale));
      const targetH = Math.max(1, Math.round(rawH * maxDimScale));

      const sizeChanged =
        canvasSizeRef.current.w !== targetW || canvasSizeRef.current.h !== targetH;

      if (sizeChanged) {
        canvas.width = targetW;
        canvas.height = targetH;
        canvasSizeRef.current = { w: targetW, h: targetH };
      }

      if (!sizeChanged && resolved.index === lastDrawnActualIndexRef.current) {
        lastDrawnFrameRef.current = frameIndex;
        return;
      }

      const img = resolved.img;
      const imgW = img.naturalWidth || 1920;
      const imgH = img.naturalHeight || 1080;

      const scale = isMobile
        ? Math.min(targetW / imgW, targetH / imgH)
        : Math.max(targetW / imgW, targetH / imgH);

      const drawW = imgW * scale;
      const drawH = imgH * scale;
      const drawX = (targetW - drawW) / 2;
      const drawY = (targetH - drawH) / 2;

      if (drawX > 0.5 || drawY > 0.5) {
        ctx.fillStyle = '#FFF8F1';
        ctx.fillRect(0, 0, targetW, targetH);
      }

      ctx.drawImage(img, drawX, drawY, drawW, drawH);
      lastDrawnFrameRef.current = frameIndex;
      lastDrawnActualIndexRef.current = resolved.index;
    },
    [getCanvasContext]
  );

  const scheduleDraw = useCallback(
    (frameIndex: number) => {
      pendingFrameRef.current = frameIndex;
      if (rafIdRef.current !== null || typeof window === 'undefined') return;
      rafIdRef.current = window.requestAnimationFrame(() => {
        rafIdRef.current = null;
        const nextFrame = pendingFrameRef.current;
        if (nextFrame !== null) {
          pendingFrameRef.current = null;
          draw(nextFrame);
        }
      });
    },
    [draw]
  );

  // Subscribe to global frameCache and refresh ScrollTrigger once after all frames finish loading
  useEffect(() => {
    frameCache.startPreload();
    const initialSnapshot = frameCache.getSnapshot();
    setCacheSnapshot(initialSnapshot);

    if (initialSnapshot.isComplete) {
      hasRefreshedOnCompleteRef.current = true;
    }

    const unsubscribe = frameCache.subscribe((snapshot) => {
      setCacheSnapshot(snapshot);

      const activeRounded = Math.min(
        snapshot.totalCount - 1,
        Math.max(0, Math.round(currentFrameRef.current))
      );

      if (
        lastDrawnActualIndexRef.current === -1 ||
        lastDrawnActualIndexRef.current !== activeRounded
      ) {
        scheduleDraw(activeRounded);
      }

      if (snapshot.isComplete && !hasRefreshedOnCompleteRef.current) {
        hasRefreshedOnCompleteRef.current = true;
        ScrollTrigger.refresh();
      }
    });

    return () => {
      unsubscribe();
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };
  }, [scheduleDraw]);

  // Redraw active frame cleanly on resize
  useEffect(() => {
    const handleResize = () => {
      canvasSizeRef.current = { w: 0, h: 0 };
      scheduleDraw(Math.round(currentFrameRef.current));
      ScrollTrigger.refresh();
    };

    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, [scheduleDraw]);

  /**
   * GSAP ScrollTrigger Scroll-Controlled Frame Pinning
   * Uses useLayoutEffect + inner pin container so GSAP's .pin-spacer never
   * reparents React's root <section> node (prevents NotFoundError: removeChild on route change).
   */
  useIsomorphicLayoutEffect(() => {
    if (prefersReducedMotion) return;

    const pinContainer = pinContainerRef.current;
    const canvas = canvasRef.current;
    if (!pinContainer || !canvas) return;

    const isMobile = window.innerWidth < 768;
    const activeFrameCount = isMobile ? MOBILE_FRAME_COUNT : TOTAL_WORK_FRAMES;

    const updatePanels = (timelineFrame: number) => {
      for (let idx = 0; idx < WORK_PROJECTS.length; idx++) {
        const el = panelRefs.current[idx];
        if (!el) continue;

        const { opacity, y } = getProjectOverlayState(
          WORK_PROJECTS[idx],
          idx,
          WORK_PROJECTS.length,
          timelineFrame
        );
        const isVisible = opacity > 0.005;
        const isInteractive = opacity > 0.15;
        const opStr = opacity <= 0.005 ? '0' : opacity.toFixed(3);
        const yStr = y.toFixed(2);
        const visStr = isVisible ? 'visible' : 'hidden';

        const prev = panelCacheRef.current[idx];
        if (prev && prev.vis === 'hidden' && visStr === 'hidden') {
          continue;
        }
        if (prev && prev.opacity === opStr && prev.y === yStr && prev.vis === visStr) {
          continue;
        }

        el.style.opacity = opStr;
        el.style.transform = `translate3d(0, ${yStr}px, 0)`;
        el.style.visibility = visStr;
        if (!prev || prev.interactive !== isInteractive) {
          el.style.pointerEvents = isInteractive ? 'auto' : 'none';
          el.setAttribute('aria-hidden', isInteractive ? 'false' : 'true');
        }
        panelCacheRef.current[idx] = {
          opacity: opStr,
          y: yStr,
          vis: visStr,
          interactive: isInteractive,
        };
      }
    };

    panelCacheRef.current = [];
    const scrubProxy = { frame: 0 };

    const ctx = gsap.context(() => {
      gsap.to(scrubProxy, {
        frame: activeFrameCount - 1,
        ease: 'none',
        scrollTrigger: {
          trigger: pinContainer,
          start: 'top top',
          end: SCROLL_DISTANCE,
          pin: true,
          scrub: 0.45,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          refreshPriority: 1,
        },
        onUpdate: () => {
          currentFrameRef.current = scrubProxy.frame;
          const frameToDraw = Math.min(
            activeFrameCount - 1,
            Math.max(0, Math.round(scrubProxy.frame))
          );

          if (frameToDraw !== lastDrawnFrameRef.current) {
            scheduleDraw(frameToDraw);
          }

          const overlayTimelineFrame =
            isMobile && activeFrameCount > 1
              ? (scrubProxy.frame / (activeFrameCount - 1)) * (TOTAL_WORK_FRAMES - 1)
              : scrubProxy.frame;
          updatePanels(overlayTimelineFrame);
        },
      });
    }, pinContainer);

    ScrollTrigger.refresh();
    updatePanels(0);
    scheduleDraw(0);

    return () => {
      ctx.revert();
    };
  }, [prefersReducedMotion, scheduleDraw]);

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
              src={frameCache.getFrameUrl(0)}
              alt="Desktop monitor showcase showcasing five custom contractor website designs"
              width={1920}
              height={1080}
              loading="lazy"
              decoding="async"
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

  const firstPassPct = Math.min(
    100,
    Math.round((cacheSnapshot.firstPassLoaded / Math.max(1, cacheSnapshot.firstPassTotal)) * 100)
  );

  return (
    <section
      id="work"
      aria-label="Interactive Scroll-Driven Work Showcase"
      className="relative w-full"
    >
      <div
        ref={pinContainerRef}
        className="relative w-full h-screen bg-[#FFF8F1] overflow-hidden flex flex-col pt-20 md:pt-0 md:block"
      >
        {/* HTML Canvas Frame Sequence Container */}
        <div className="w-full aspect-video shrink-0 md:aspect-auto md:absolute md:inset-0 md:h-full bg-[#FFF8F1] relative">
          <canvas
            ref={canvasRef}
            className="w-full h-full block pointer-events-none select-none"
            aria-label="Scroll-controlled sequence of 5 contractor websites"
          />

          {/* Subtle progress bar shown only until the first coarse pass is ready */}
          {!cacheSnapshot.firstPassReady && (
            <div className="absolute bottom-4 left-6 z-20 flex flex-col gap-1.5 pointer-events-none opacity-85">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#9E5249] animate-pulse" />
                <span className="text-[10px] uppercase font-mono tracking-widest text-[#59544E]">
                  Loading Showcase {firstPassPct}%
                </span>
              </div>
              <div className="w-36 h-[2px] bg-[#D9D0C3] overflow-hidden rounded-full">
                <div
                  className="h-full bg-[#9E5249] transition-all duration-150"
                  style={{ width: `${firstPassPct}%` }}
                />
              </div>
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
