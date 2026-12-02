"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

/**
 * Behaviour for the home page markup (components/lr/HomeSections.tsx): hero slider with a
 * clip-path wipe, services accordion, journey progress, stacked project cards and the
 * "service" prefill for the contact form. Generic reveals live in LrFx.
 */
export default function HomeClient() {
  useEffect(() => {
    let teardown: (() => void) | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    // Wait for React to finish hydrating the page before GSAP touches the DOM.
    const start = () => { timer = setTimeout(() => { teardown = init(); }, 250); };
    const init = (): (() => void) => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.registerPlugin(ScrollTrigger, SplitText);
    const $ = <T extends HTMLElement = HTMLElement>(s: string, c: ParentNode = document) => c.querySelector<T>(s);
    const $$ = <T extends HTMLElement = HTMLElement>(s: string, c: ParentNode = document) => Array.from(c.querySelectorAll<T>(s));
    const cleanups: Array<() => void> = [];
    const on = <K extends keyof DocumentEventMap>(t: Document | HTMLElement | Window, ev: string, fn: (e: never) => void, o?: AddEventListenerOptions) => {
      t.addEventListener(ev, fn as EventListener, o);
      cleanups.push(() => t.removeEventListener(ev, fn as EventListener, o));
    };

    /* ---------- accordion ---------- */
    const items = $$(".acc .item");
    const openItem = (item: HTMLElement, open: boolean) => {
      items.forEach((it) => {
        const isOn = it === item && open;
        it.classList.toggle("open", isOn);
        $("button", it)?.setAttribute("aria-expanded", String(isOn));
      });
    };
    items.forEach((it) => on($("button", it) as HTMLElement, "click", () => openItem(it, !it.classList.contains("open"))));
    let refreshT: ReturnType<typeof setTimeout>;
    const acc = $(".acc");
    if (acc) {
      on(acc, "transitionend", ((e: TransitionEvent) => {
        if (e.propertyName !== "grid-template-rows") return;
        clearTimeout(refreshT);
        refreshT = setTimeout(() => ScrollTrigger.refresh(), 60);
      }) as never);
    }
    cleanups.push(() => clearTimeout(refreshT));

    /* ---------- links to a service open its row; data-service pre-selects the form ---------- */
    on(document, "click", ((e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[data-service]");
      if (a) {
        const sel = $<HTMLSelectElement>("#f-service");
        if (sel) sel.value = a.dataset.service || "";
      }
    }) as never);

    /* ---------- journey progress ---------- */
    const steps = $$(".step");
    const navSteps = $$(".steps-nav li");
    const setStep = (i: number) => {
      steps.forEach((s, k) => s.classList.toggle("on", k === i));
      navSteps.forEach((s, k) => s.classList.toggle("on", k === i));
    };

    /* ---------- hero slider ---------- */
    const hero = $(".hero[data-home-hero]");
    const bgs = $$(".slide-bg", hero || document);
    const copies = $$(".slide-copy", hero || document);
    const dots = $$(".dots button", hero || document);
    let index = 0;
    let progress: gsap.core.Tween | null = null;
    let heroSeen = true;
    let hover = false;
    const ctx = gsap.context(() => {
      steps.forEach((s, i) => ScrollTrigger.create({ trigger: s, start: "top 55%", end: "bottom 55%", onToggle: (t) => { if (t.isActive) setStep(i); } }));
      if (!hero || !bgs.length) return;
      copies.forEach((c, i) => { c.inert = i !== 0; });

      const splits = reduced ? [] : copies.map((c) => SplitText.create($(".title", c) as HTMLElement, { type: "words", mask: "words", wordsClass: "w" }));
      if (!reduced) splits.forEach((s) => s.masks.forEach((m) => { const e = m as HTMLElement; e.style.paddingBottom = ".12em"; e.style.marginBottom = "-.12em"; e.style.verticalAlign = "top"; }));
      const parts = (i: number) => [$(".eyebrow", copies[i]), $(".lead", copies[i])];
      const enter = (i: number, delay = 0) =>
        gsap.timeline({ delay })
          .fromTo(splits[i].words, { yPercent: 115 }, { yPercent: 0, duration: 1.1, ease: "expo.out", stagger: 0.04 }, 0)
          .fromTo(parts(i), { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.18 }, 0.15);
      const zoom = (i: number) => gsap.fromTo($("img", bgs[i]), { scale: 1.14 }, { scale: 1, duration: 7.5, ease: "power2.out", overwrite: "auto" });
      const syncPlay = () => { if (progress) progress.paused(hover || !heroSeen || document.hidden); };
      const autoplay = () => {
        progress?.kill();
        gsap.set($$(".dots i", hero), { scaleX: 0 });
        const fill = $("i", dots[index]);
        if (reduced) { gsap.set(fill, { scaleX: 1 }); return; }
        progress = gsap.fromTo(fill, { scaleX: 0 }, { scaleX: 1, duration: 6.5, ease: "none", onComplete: () => go(index + 1) });
        syncPlay();
      };
      const go = (n: number) => {
        n = (n + bgs.length) % bgs.length;
        if (n === index) return;
        const old = index;
        index = n;
        dots.forEach((d, i) => d.setAttribute("aria-current", String(i === n)));
        copies.forEach((c, i) => { c.inert = i !== n; });
        bgs.forEach((b, i) => { gsap.killTweensOf(b); b.style.zIndex = i === n ? "2" : i === old ? "1" : "0"; if (i !== n && i !== old) gsap.set(b, { autoAlpha: 0 }); });
        if (reduced) {
          bgs[old].style.cssText = "opacity:0;visibility:hidden";
          bgs[n].style.cssText = "opacity:1;visibility:visible";
          copies[old].style.visibility = "hidden";
          copies[n].style.visibility = "visible";
        } else {
          gsap.set(bgs[old], { autoAlpha: 1, clipPath: "inset(0% 0% 0% 0% round 0px)" });
          gsap.fromTo(bgs[n], { autoAlpha: 1, clipPath: "inset(0% 0% 0% 100% round 28px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1.25, ease: "expo.inOut", onComplete: () => { gsap.set(bgs[old], { autoAlpha: 0 }); } });
          zoom(n);
          copies.forEach((c, i) => { if (i !== n && i !== old) { gsap.killTweensOf(c); gsap.set(c, { autoAlpha: 0 }); } });
          gsap.to(copies[old], { autoAlpha: 0, y: -18, duration: 0.4, ease: "power2.in", overwrite: true });
          gsap.killTweensOf(copies[n]);
          gsap.set(copies[n], { autoAlpha: 1, y: 0 });
          enter(n, 0.4);
        }
        autoplay();
      };
      dots.forEach((d, i) => on(d, "click", () => go(i)));
      $$(".actions,.dots", hero).forEach((el) => {
        on(el, "pointerenter", () => { hover = true; syncPlay(); });
        on(el, "pointerleave", () => { hover = false; syncPlay(); });
        on(el, "focusin", () => { hover = true; syncPlay(); });
        on(el, "focusout", () => { hover = false; syncPlay(); });
      });
      on(document, "visibilitychange", syncPlay);
      const io = new IntersectionObserver((en) => { heroSeen = en[0].isIntersecting; syncPlay(); }, { threshold: 0.2 });
      io.observe(hero);
      cleanups.push(() => io.disconnect());
      const stage = $(".stage", hero) as HTMLElement;
      let touch: [number, number] | null = null;
      on(stage, "touchstart", ((e: TouchEvent) => { touch = [e.touches[0].clientX, e.touches[0].clientY]; }) as never, { passive: true });
      on(stage, "touchend", ((e: TouchEvent) => {
        if (!touch) return;
        const dx = e.changedTouches[0].clientX - touch[0];
        const dy = e.changedTouches[0].clientY - touch[1];
        if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) go(index + (dx < 0 ? 1 : -1));
        touch = null;
      }) as never, { passive: true });
      autoplay();

      if (reduced) return;

      /* intro */
      gsap.set(copies[0], { autoAlpha: 1 });
      gsap.set(splits[0].words, { yPercent: 115 });
      gsap.set(parts(0), { autoAlpha: 0 });
      gsap.timeline({ defaults: { ease: "expo.out" } })
        .from(stage, { clipPath: "inset(7% 5% 7% 5% round 48px)", duration: 1.5, clearProps: "clipPath" }, 0)
        .add(() => { zoom(0); }, 0)
        .add(enter(0), 0.3)
        .from(".bar>*", { y: -30, autoAlpha: 0, duration: 1, stagger: 0.08, clearProps: "transform,opacity,visibility" }, 0.45)
        .from(".hero .actions,.hero .dots", { y: 24, autoAlpha: 0, duration: 1, stagger: 0.08, clearProps: "transform,opacity,visibility" }, 0.7)
        .from(".hero .feature", { x: 50, autoAlpha: 0, duration: 1.2, clearProps: "transform,opacity,visibility" }, 0.9);

      /* hero recedes as the page scrolls over it */
      gsap.to(stage, { scale: 0.93, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
      gsap.to(".hero .slides", { yPercent: 12, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
      gsap.to(".hero .copy", { y: -60, autoAlpha: 0.2, ease: "none", scrollTrigger: { trigger: hero, start: "40% top", end: "bottom top", scrub: true } });

      /* stacked project cards */
      const cards = $$(".project");
      gsap.matchMedia().add("(min-height:561px)", () => {
        cards.forEach((card, i) => {
          gsap.fromTo($(".shot img", card), { scale: 1.2 }, { scale: 1, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "top 15%", scrub: true } });
          const next = cards[i + 1];
          if (!next) return;
          gsap.to($(".project-in", card), { scale: 0.93 - (cards.length - 2 - i) * 0.025, ease: "none", scrollTrigger: { trigger: next, start: "top bottom", end: "top 120px", scrub: true } });
        });
      });
      gsap.to(".rail i", { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".steps", start: "top 60%", end: "bottom 60%", scrub: true } });
    });

    return () => {
      cleanups.forEach((c) => c());
      progress?.kill();
      ctx.revert();
    };
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => { clearTimeout(timer); window.removeEventListener("load", start); teardown?.(); };
  }, []);

  return null;
}
