"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { whenReady } from "@/lib/lr/ready";

/**
 * Site-wide GSAP motion for the Lotus Roots design. It is driven by data attributes, so any
 * page can use it without its own script:
 *   data-reveal   fade-up on enter (batched, staggered)
 *   data-split    headline words slide up out of a mask
 *   data-scrub    statement whose words light up with scroll
 *   data-lr-count number counts up   (value = data-lr-count)
 *   data-parallax image drifts inside its frame
 *   .skill        cursor light on cards
 * plus panels (.sheet .cta-in footer.site) that grow into place and the footer wordmark.
 */
export default function LrFx() {
  const pathname = usePathname();

  useEffect(() => {
    let teardown: (() => void) | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    // GSAP edits server-rendered markup (inline styles, split words, counters), so it must not run
    // until React has hydrated the page (HydrationReady) and the window has loaded.
    let loaded = document.readyState === "complete";
    let hydrated = false;
    const go = () => { if (loaded && hydrated && timer === undefined) timer = setTimeout(() => { teardown = init(); }, 60); };
    const onLoadStart = () => { loaded = true; go(); };
    const cancelReady = whenReady(() => { hydrated = true; go(); });
    const init = (): (() => void) | undefined => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger, SplitText);
    const $$ = <T extends HTMLElement = HTMLElement>(s: string) => Array.from(document.querySelectorAll<T>(s));
    let dead = false;
    const cleanups: Array<() => void> = [];
    let splitCtx: gsap.Context | undefined;

    const ctx = gsap.context(() => {
      /* fade-up reveals; clearProps hands transforms back to CSS so hover effects keep working */
      const reveals = $$("[data-reveal]");
      reveals.forEach((el) => { el.style.transition = "none"; });
      gsap.set(reveals, { autoAlpha: 0, y: 44 });
      ScrollTrigger.batch(reveals, {
        start: "top 92%",
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            autoAlpha: 1, y: 0, duration: 1.1, ease: "expo.out", stagger: 0.09, overwrite: true,
            onComplete: () => batch.forEach((el) => { gsap.set(el, { clearProps: "transform,opacity,visibility" }); (el as HTMLElement).style.transition = ""; }),
          });
        },
      });

      /* counters */
      $$("[data-lr-count]").forEach((el) => {
        const end = parseFloat(el.dataset.lrCount || "0");
        const o = { v: 0 };
        el.textContent = "0";
        gsap.to(o, { v: end, duration: 2, ease: "power3.out", onUpdate: () => { el.textContent = String(Math.round(o.v)); }, scrollTrigger: { trigger: el, start: "top 92%", once: true } });
      });

      /* image parallax */
      $$("[data-parallax]").forEach((img) => {
        gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
      });

      /* panels grow into place, footer wordmark rises */
      $$(".sheet,.cta-in,footer.site").forEach((el) => {
        gsap.fromTo(el, { scale: 0.92 }, { scale: 1, ease: "none", transformOrigin: "50% 0%", scrollTrigger: { trigger: el, start: "top bottom", end: "top 35%", scrub: true } });
      });
      const wm = document.querySelector("[data-wordmark]");
      if (wm) gsap.from(wm, { yPercent: 60, ease: "none", scrollTrigger: { trigger: wm, start: "top bottom", end: "max", scrub: true } });

      /* cursor light on cards */
      $$(".skill").forEach((c) => {
        const move = (e: PointerEvent) => {
          const r = c.getBoundingClientRect();
          c.style.setProperty("--mx", `${e.clientX - r.left}px`);
          c.style.setProperty("--my", `${e.clientY - r.top}px`);
        };
        c.addEventListener("pointermove", move);
        cleanups.push(() => c.removeEventListener("pointermove", move));
      });
    });

    /* headline word reveals (after fonts, so line breaks are final) */
    document.fonts.ready.then(() => {
      if (dead) return;
      splitCtx = gsap.context(() => {
        $$("[data-split]").forEach((h) => {
          const s = SplitText.create(h, { type: "words", mask: "words" });
          s.masks.forEach((m) => { const e = m as HTMLElement; e.style.paddingBottom = ".14em"; e.style.marginBottom = "-.14em"; e.style.verticalAlign = "top"; });
          gsap.from(s.words, { yPercent: 115, duration: 1.1, ease: "expo.out", stagger: 0.055, scrollTrigger: { trigger: h, start: "top 90%", once: true } });
        });
        const st = document.querySelector<HTMLElement>("[data-scrub]");
        if (st) {
          const s = SplitText.create(st, { type: "words" });
          gsap.fromTo(s.words, { opacity: 0.14 }, { opacity: 1, ease: "none", stagger: 0.1, scrollTrigger: { trigger: st, start: "top 85%", end: "bottom 48%", scrub: true } });
        }
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      });
    });

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    return () => {
      dead = true;
      window.removeEventListener("load", onLoad);
      cleanups.forEach((c) => c());
      splitCtx?.revert();
      ctx.revert();
    };
    };
    if (!loaded) window.addEventListener("load", onLoadStart, { once: true });
    go();
    return () => { cancelReady(); clearTimeout(timer); window.removeEventListener("load", onLoadStart); teardown?.(); };
  }, [pathname]);

  return null;
}
