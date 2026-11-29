export const TOTAL_WORK_FRAMES = 181;
export const MOBILE_FRAME_COUNT = 60;

/**
 * Returns the URL for the supplied WebP animation frames (f_000.webp to f_180.webp on desktop,
 * or 720px-wide f_000.webp to f_059.webp in /frames-mobile/ on mobile).
 */
export function getWorkFrameUrl(index: number, isMobile = false): string {
  const maxIndex = isMobile ? MOBILE_FRAME_COUNT - 1 : TOTAL_WORK_FRAMES - 1;
  const clamped = Math.max(0, Math.min(maxIndex, Math.round(index)));
  const folder = isMobile ? '/frames-mobile' : '/frames';
  return `${folder}/f_${String(clamped).padStart(3, '0')}.webp`;
}

export const FRAME_EXT = 'jpg';

/**
 * Legacy frame helper retained for case studies backwards compatibility.
 */
export function getFrameUrl(n: number): string {
  return `/frames/ezgif-frame-${String(n).padStart(3, '0')}.${FRAME_EXT}`;
}


