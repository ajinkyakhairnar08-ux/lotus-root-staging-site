/**
 * "The page has hydrated" signal. <HydrationReady /> (rendered inside every page, see
 * app/(main)/template.tsx) calls markReady() from an effect, which React only runs once the page's
 * server HTML has been hydrated. LrFx waits for it, so GSAP never edits server-rendered markup
 * that React has not yet adopted (which caused "Hydration failed" warnings).
 */
let ready = false;
const waiting = new Set<() => void>();

export function markReady() {
  ready = true;
  waiting.forEach((fn) => fn());
  waiting.clear();
}

export function resetReady() {
  ready = false;
}

/** Calls `fn` once the page is hydrated (immediately if it already is). Returns a cancel function. */
export function whenReady(fn: () => void): () => void {
  if (ready) {
    fn();
    return () => {};
  }
  waiting.add(fn);
  return () => { waiting.delete(fn); };
}
