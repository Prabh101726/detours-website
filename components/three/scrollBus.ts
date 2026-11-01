/**
 * Shared scroll-progress bus between the GSAP ScrollTrigger world (DOM) and
 * the R3F render loop. A plain mutable module object — no React state — so
 * the canvas can read it every frame with zero re-renders.
 * p: 0 → top of page, 1 → bottom of the homepage story.
 */
export const scrollBus = {
  p: 0,
};

/** Page progress where the yard photo starts giving way to the 3D world. */
export const YARD_HANDOFF_START = 0.07;
/** Page progress where the photo is gone and the camera path begins. */
export const YARD_HANDOFF_END = 0.16;

function smoothstep(x: number) {
  const t = Math.min(1, Math.max(0, x));
  return t * t * (3 - 2 * t);
}

/** 1 while the photoreal yard covers the viewport, 0 once the 3D scene is clear. */
export function yardCover(page: number) {
  if (page <= YARD_HANDOFF_START) return 1;
  if (page >= YARD_HANDOFF_END) return 0;
  return 1 - smoothstep((page - YARD_HANDOFF_START) / (YARD_HANDOFF_END - YARD_HANDOFF_START));
}

/**
 * Camera progress. Stays on the opening pose until the yard has faded,
 * then maps the rest of the page onto the full flight.
 */
export function sceneProgress(page: number) {
  if (page <= YARD_HANDOFF_END) return 0;
  return Math.min(1, (page - YARD_HANDOFF_END) / (1 - YARD_HANDOFF_END));
}
