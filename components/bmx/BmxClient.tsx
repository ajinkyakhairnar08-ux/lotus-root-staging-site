"use client";

import { useEffect } from "react";
import { ArrowUp, Phone, WhatsappLogo } from "@phosphor-icons/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

// Motion + chrome for the Brainmine-design pages. Follows the design file's rules:
// the hero fits one screen (--fit), every property has one owner, loops pause off-screen,
// pointer effects are fine-pointer only, and reduced motion shows the final state.

declare global { interface Window { dataLayer?: Record<string, unknown>[] } }

const WHATSAPP = "https://wa.me/447833818001";
const PHONE = "tel:+447833818001";

const EASE: Record<string, string> = { out: "power3.out", soft: "sine.out", expo: "expo.out", io: "power2.inOut", back: "back.out(1.6)" };

type From = gsap.TweenVars;
const ENTER: Record<string, { from: From; to?: From }> = {
  "fade-up": { from: { y: 40, autoAlpha: 0 } },
  "fade-down": { from: { y: -24, autoAlpha: 0 } },
  "fade-left": { from: { x: -56, autoAlpha: 0 } },
  "fade-right": { from: { x: 56, autoAlpha: 0 } },
  "scale-up": { from: { scale: 0.92, y: 28, autoAlpha: 0 } },
  pop: { from: { scale: 0.6, autoAlpha: 0 }, to: { ease: "back.out(1.7)" } },
  "flip-up": { from: { rotationX: -35, y: 24, autoAlpha: 0, transformOrigin: "50% 0%", transformPerspective: 900 } },
  "clip-up": { from: { clipPath: "inset(100% 0% 0% 0%)", autoAlpha: 1 }, to: { clipPath: "inset(0% 0% 0% 0%)", ease: "expo.out" } },
  "clip-center": { from: { clipPath: "inset(0% 50% 0% 50%)", autoAlpha: 1 }, to: { clipPath: "inset(0% 0% 0% 0%)", ease: "expo.out" } },
  "clip-round": { from: { clipPath: "inset(10% 10% 10% 10% round 28px)", scale: 0.96, autoAlpha: 1 }, to: { clipPath: "inset(0% 0% 0% 0% round 24px)", scale: 1, ease: "expo.out" } },
  "tilt-in": { from: { rotationX: 40, y: 40, autoAlpha: 0, transformOrigin: "50% 100%", transformPerspective: 900 } },
  "rise-rotate": { from: { y: 50, rotation: -3, autoAlpha: 0 } },
  "skew-up": { from: { y: 60, skewY: 4, autoAlpha: 0 } },
  "blur-in": { from: { y: 24, filter: "blur(10px)", autoAlpha: 0 }, to: { filter: "blur(0px)" } },
  "clip-circle": { from: { clipPath: "circle(0% at 50% 50%)", autoAlpha: 1 }, to: { clipPath: "circle(75% at 50% 50%)", ease: "expo.out" } },
  "clip-left": { from: { clipPath: "inset(0% 100% 0% 0%)", autoAlpha: 1 }, to: { clipPath: "inset(0% 0% 0% 0%)", ease: "expo.out" } },
  "clip-right": { from: { clipPath: "inset(0% 0% 0% 100%)", autoAlpha: 1 }, to: { clipPath: "inset(0% 0% 0% 0%)", ease: "expo.out" } },
  "swing-in": { from: { rotationY: -50, x: -20, autoAlpha: 0, transformOrigin: "0% 50%", transformPerspective: 900 } },
  "zoom-out": { from: { scale: 1.1, autoAlpha: 0 } },
};

// One motion set per page (data-fx on the page wrapper): the same markup animates differently.
type Fx = {
  remap: Record<string, string>;
  head: "lines" | "words" | "wordsmask" | "fade" | "skew" | "blur";
  h1: "lines" | "words" | "clip" | "blur" | "chars";
  photo: "zoom" | "parallax" | "tilt" | "rotate";
};
const FX: Record<string, Fx> = {
  f1: { remap: {}, head: "lines", h1: "lines", photo: "zoom" },
  f2: { remap: { "fade-up": "blur-in", "scale-up": "tilt-in", "clip-round": "clip-circle", "flip-up": "swing-in" }, head: "words", h1: "words", photo: "parallax" },
  f3: { remap: { "fade-up": "rise-rotate", "scale-up": "rise-rotate", "clip-round": "clip-left", "fade-down": "fade-left" }, head: "fade", h1: "clip", photo: "tilt" },
  f4: { remap: { "fade-up": "skew-up", "scale-up": "tilt-in", "clip-round": "zoom-out", "flip-up": "tilt-in" }, head: "skew", h1: "blur", photo: "parallax" },
  f5: { remap: { "fade-up": "fade-right", "scale-up": "swing-in", "clip-round": "clip-right", "fade-down": "pop" }, head: "wordsmask", h1: "chars", photo: "zoom" },
  f6: { remap: { "fade-up": "scale-up", "scale-up": "pop", "clip-round": "clip-up", "flip-up": "flip-up" }, head: "blur", h1: "words", photo: "rotate" },
};

function fit(hero: HTMLElement) {
  const desktop = window.innerWidth >= 1024;
  const min = parseFloat(hero.dataset.fitMin || "") || (window.innerHeight < 520 ? 0.7 : desktop ? 0.72 : 0.78);
  hero.style.setProperty("--fit", "1");
  const target = parseFloat(getComputedStyle(hero).minHeight);
  if (!target) return;
  let f = 1;
  for (let i = 0; i < 7; i++) {
    const h = hero.offsetHeight;
    if (h <= target + 1 || f <= min) break;
    f = Math.max(min, f * Math.pow(target / h, 0.9) - 0.005);
    hero.style.setProperty("--fit", f.toFixed(3));
  }
}

export default function BmxClient({ slug }: { slug: string }) {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".bmx-page");
    if (!root) return;
    (window as unknown as { __bmx?: boolean }).__bmx = true;
    root.classList.add("bm-js");

    const cleanups: Array<() => void> = [];
    const hero = root.querySelector<HTMLElement>("[data-hero]");

    /* ---------- chrome: progress bar, back to top ---------- */
    // client-side navigation leaves the previous page's JSON-LD in the DOM: keep only this page's
    document.querySelectorAll<HTMLScriptElement>("script[data-bmx-ld]").forEach((el) => {
      if (el.dataset.bmxLd !== slug) el.remove();
    });
    const top = document.getElementById("bmx-top");
    const fab = document.getElementById("bmx-fab");
    const onScroll = () => {
      const h = document.documentElement;
      top?.classList.toggle("is-show", h.scrollTop > 600);
      // call / WhatsApp shortcuts: out of the way of the hero card and the footer
      const nearEnd = h.scrollTop + window.innerHeight > h.scrollHeight - 320;
      fab?.classList.toggle("is-show", h.scrollTop > window.innerHeight * 0.8 && !nearEnd);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    cleanups.push(() => window.removeEventListener("scroll", onScroll));
    const toTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
    top?.addEventListener("click", toTop);
    cleanups.push(() => top?.removeEventListener("click", toTop));

    /* ---------- any link to /contact inside the page opens the popup enquiry form ---------- */
    const onContact = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href="/contact"]');
      if (!a || !root.contains(a)) return;
      e.preventDefault();
      window.dispatchEvent(new CustomEvent("bmx:lead-open"));
    };
    root.addEventListener("click", onContact);
    cleanups.push(() => root.removeEventListener("click", onContact));

    /* ---------- FAQ accordion (one open at a time) ---------- */
    let refreshTimer: ReturnType<typeof setTimeout> | undefined;
    const onFaq = (e: Event) => {
      const q = (e.target as HTMLElement).closest<HTMLButtonElement>(".bmx-faq__q");
      if (!q) return;
      const item = q.closest<HTMLElement>(".bmx-faq")!;
      const open = !item.classList.contains("is-open");
      root.querySelectorAll<HTMLElement>(".bmx-faq.is-open").forEach((i) => {
        i.classList.remove("is-open");
        i.querySelector(".bmx-faq__q")?.setAttribute("aria-expanded", "false");
      });
      if (open) {
        item.classList.add("is-open");
        q.setAttribute("aria-expanded", "true");
      }
      clearTimeout(refreshTimer);
      refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 480);
    };
    root.addEventListener("click", onFaq);
    cleanups.push(() => { root.removeEventListener("click", onFaq); clearTimeout(refreshTimer); });

    /* ---------- header height -> --hdr (the site header is fixed) ---------- */
    const syncHeader = () => {
      const h = document.querySelector("header");
      const px = h ? Math.round(h.getBoundingClientRect().height) : 0;
      if (px) root.style.setProperty("--hdr", `${px}px`);
    };
    syncHeader();

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const refit = () => { syncHeader(); if (hero) fit(hero); ScrollTrigger.refresh(); };
    if (hero) fit(hero);

    let lastW = window.innerWidth, lastH = window.innerHeight, rt: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(rt);
      rt = setTimeout(() => {
        const w = window.innerWidth, h = window.innerHeight;
        const touch = window.matchMedia("(hover: none)").matches;
        if (w === lastW && (touch ? Math.abs(h - lastH) < 160 : h === lastH)) return;
        lastW = w; lastH = h; refit();
      }, 120);
    };
    window.addEventListener("resize", onResize);
    cleanups.push(() => { window.removeEventListener("resize", onResize); clearTimeout(rt); });

    if (reduce) {
      gsap.set(root.querySelectorAll("[data-hi]"), { autoAlpha: 1 });
      const stage = root.querySelector("[data-stage]");
      if (stage) gsap.set(stage, { autoAlpha: 1 });
      root.classList.remove("bm-js");
      return () => cleanups.forEach((c) => c());
    }

    gsap.registerPlugin(ScrollTrigger, SplitText);
    let ctx: gsap.Context | undefined;
    let cancelled = false;

    const start = () => {
      if (cancelled) return;
      ctx = gsap.context(() => {
        const FXC = FX[root.dataset.fx || "f1"] || FX.f1;
        const HERO = FX.f1; // the hero intro is the same on every page; only section motion varies
        const mask = (lines: Element[]) => lines.forEach((l) => {
          const m = l.parentElement;
          if (m && m !== l) { m.style.paddingBottom = ".12em"; m.style.marginBottom = "-.12em"; }
        });

        /* ---------- hero intro ---------- */
        if (hero) {
          const tl = gsap.timeline({ defaults: { ease: "power3.out", duration: 0.8 } });
          tl.fromTo(hero.querySelectorAll(".bmx-hero__blob"), { autoAlpha: 0, scale: 0.85 }, { autoAlpha: 1, scale: 1, duration: 1.8, ease: "power2.out" }, 0);
          hero.querySelectorAll<HTMLElement>(".bmx-hero__copy [data-hi]").forEach((el, i) => {
            const at = i === 0 ? 0.1 : "-=0.6";
            if (el.classList.contains("bmx-h1")) {
              gsap.set(el, { autoAlpha: 1 });
              if (HERO.h1 === "clip") {
                tl.fromTo(el, { clipPath: "inset(0% 100% 0% 0%)", x: -40 }, { clipPath: "inset(0% 0% 0% 0%)", x: 0, duration: 1.2, ease: "expo.out", clearProps: "clipPath,transform" }, at);
              } else if (HERO.h1 === "blur") {
                tl.fromTo(el, { filter: "blur(16px)", y: 30, autoAlpha: 0 }, { filter: "blur(0px)", y: 0, autoAlpha: 1, duration: 1.1, clearProps: "filter,transform" }, at);
              } else if (HERO.h1 === "chars") {
                const split = SplitText.create(el, { type: "chars,words" });
                tl.fromTo(split.chars, { autoAlpha: 0, y: 34, rotationX: -70, transformOrigin: "50% 100%" }, { autoAlpha: 1, y: 0, rotationX: 0, duration: 0.7, stagger: 0.016, ease: "back.out(1.5)", onComplete: () => split.revert() }, at);
              } else if (HERO.h1 === "words") {
                const split = SplitText.create(el, { type: "words", mask: "words" });
                tl.fromTo(split.words, { yPercent: 115 }, { yPercent: 0, duration: 1, ease: "expo.out", stagger: 0.07, onComplete: () => split.revert() }, at);
              } else {
                const split = SplitText.create(el, { type: "lines", mask: "lines" });
                mask(split.lines);
                tl.fromTo(split.lines, { yPercent: 108 }, { yPercent: 0, duration: 1.05, ease: "expo.out", stagger: 0.09, onComplete: () => split.revert() }, at);
              }
            } else {
              tl.fromTo(el, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, clearProps: "transform" }, at);
            }
          });
          const stage = hero.querySelector<HTMLElement>("[data-stage]");
          if (stage) {
            const q = gsap.utils.selector(stage);
            tl.fromTo(q(".bmx-shot__img"), { clipPath: "inset(0% 0% 100% 0% round 24px)" }, { clipPath: "inset(0% 0% 0% 0% round 24px)", duration: 1.2, ease: "expo.out", clearProps: "clipPath" }, 0.2)
              .fromTo(q(".bmx-shot__img img"), { scale: 1.18 }, { scale: 1, duration: 1.8, ease: "power3.out" }, 0.2)
              .fromTo(q(".bmx-shot__frame"), { autoAlpha: 0, scale: 0.94 }, { autoAlpha: 1, scale: 1, duration: 1, ease: "expo.out" }, 0.6)
              .fromTo(q(".bmx-shot__card"), { autoAlpha: 0, yPercent: 18 }, { autoAlpha: 1, yPercent: 0, duration: 0.9, ease: "power3.out" }, 0.75);
            q("[data-count]").forEach((el: Element) => {
              const end = parseFloat(el.getAttribute("data-count") || "0");
              const suf = el.getAttribute("data-suf") || "";
              const o = { v: 0 };
              tl.to(o, { v: end, duration: 1.4, ease: "power2.out", onUpdate: () => { el.textContent = Math.round(o.v) + suf; } }, 0.8);
            });
            gsap.set(stage, { visibility: "visible" });

            // gentle depth: pointer parallax on fine pointers, scroll drift on desktop
            const mm = gsap.matchMedia();
            mm.add("(hover: hover) and (pointer: fine)", () => {
              const nodes = Array.from(stage.querySelectorAll<HTMLElement>("[data-depth]")).map((n) => ({
                d: parseFloat(n.getAttribute("data-depth") || "0"),
                x: gsap.quickTo(n, "x", { duration: 0.9, ease: "power3" }),
                y: gsap.quickTo(n, "y", { duration: 0.9, ease: "power3" }),
              }));
              const move = (e: PointerEvent) => {
                const r = hero.getBoundingClientRect();
                const nx = ((e.clientX - r.left) / r.width) * 2 - 1, ny = ((e.clientY - r.top) / r.height) * 2 - 1;
                nodes.forEach((n) => { n.x(nx * n.d * 14); n.y(ny * n.d * 14); });
              };
              const leave = () => nodes.forEach((n) => { n.x(0); n.y(0); });
              hero.addEventListener("pointermove", move);
              hero.addEventListener("pointerleave", leave);
              return () => {
                hero.removeEventListener("pointermove", move);
                hero.removeEventListener("pointerleave", leave);
              };
            });
            mm.add("(min-width: 1024px)", () => {
              gsap.to(stage, { yPercent: -5, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 0.6 } });
            });
          }
        }

        /* ---------- scroll entrances ---------- */
        const opts = (el: Element) => ({
          delay: parseFloat(el.getAttribute("data-bm-delay") || "0"),
          dur: parseFloat(el.getAttribute("data-bm-dur") || "0.9"),
          dist: el.getAttribute("data-bm-dist"),
          start: el.getAttribute("data-bm-start") || "top 86%",
          ease: EASE[el.getAttribute("data-bm-ease") || "out"] || "power3.out",
        });
        const mk = (rawName: string, o: ReturnType<typeof opts>) => {
          const name = FXC.remap[rawName] || rawName;
          const p = ENTER[name] || ENTER["fade-up"];
          const from: From = { ...p.from };
          if (o.dist) {
            const d = parseFloat(o.dist);
            if ("y" in from) from.y = Math.sign(from.y as number) * d;
            if ("x" in from) from.x = Math.sign(from.x as number) * d;
          }
          return { from, to: { autoAlpha: 1, x: 0, y: 0, scale: 1, rotation: 0, rotationX: 0, rotationY: 0, skewY: 0, duration: o.dur, ease: o.ease, delay: o.delay, clearProps: "transform,opacity,visibility,clipPath,filter", ...p.to } as From };
        };

        root.querySelectorAll<HTMLElement>("[data-bm]").forEach((el) => {
          const name = el.getAttribute("data-bm") || "fade-up";
          if (name === "split-lines") return;
          const o = opts(el);
          const { from, to } = mk(name, o);
          gsap.fromTo(el, from, { ...to, scrollTrigger: { trigger: el, start: o.start, once: true } });
        });

        root.querySelectorAll<HTMLElement>("[data-bm-group]").forEach((g) => {
          const name = g.getAttribute("data-bm-group") || "fade-up";
          const o = opts(g);
          const { from, to } = mk(name, o);
          const kids = Array.from(g.children);
          if (!kids.length) return;
          const from_ = g.getAttribute("data-bm-from") as gsap.StaggerVars["from"] | null;
          gsap.fromTo(kids, from, {
            ...to,
            stagger: { each: parseFloat(g.getAttribute("data-bm-stagger") || "0.08"), from: from_ || "start" },
            scrollTrigger: { trigger: g, start: o.start, once: true },
          });
        });

        // section headings: one effect per page
        root.querySelectorAll<HTMLElement>('[data-bm="split-lines"]').forEach((h) => {
          gsap.set(h, { autoAlpha: 1 });
          const trig = { trigger: h, start: "top 88%", once: true };
          const m = FXC.head;
          if (m === "skew") {
            gsap.fromTo(h, { y: 60, skewY: 5, autoAlpha: 0 }, { y: 0, skewY: 0, autoAlpha: 1, duration: 1, ease: "expo.out", scrollTrigger: trig, clearProps: "transform" });
          } else if (m === "blur") {
            gsap.fromTo(h, { filter: "blur(14px)", y: 24, autoAlpha: 0 }, { filter: "blur(0px)", y: 0, autoAlpha: 1, duration: 1, ease: "power3.out", scrollTrigger: trig, clearProps: "filter,transform" });
          } else if (m === "words" || m === "wordsmask") {
            const split = SplitText.create(h, { type: "words", mask: "words" });
            gsap.fromTo(split.words, m === "words" ? { yPercent: 115 } : { yPercent: 125, rotation: 6 }, { yPercent: 0, rotation: 0, duration: 0.95, ease: "expo.out", stagger: 0.06, scrollTrigger: trig, onComplete: () => split.revert() });
          } else if (m === "fade") {
            const split = SplitText.create(h, { type: "lines" });
            gsap.fromTo(split.lines, { autoAlpha: 0, y: 34 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.12, scrollTrigger: trig, onComplete: () => split.revert() });
          } else {
            const split = SplitText.create(h, { type: "lines", mask: "lines" });
            mask(split.lines);
            gsap.fromTo(split.lines, { yPercent: 108 }, { yPercent: 0, duration: 1.0, ease: "expo.out", stagger: 0.09, scrollTrigger: trig, onComplete: () => split.revert() });
          }
        });

        // photos: scroll effect depends on the page's motion set
        root.querySelectorAll<HTMLElement>('[data-bm-scroll="zoom"]').forEach((img) => {
          const fig = img.parentElement!;
          const st = { trigger: fig, start: "top bottom", end: "bottom 30%", scrub: 0.5 };
          if (FXC.photo === "parallax") {
            gsap.set(img, { scale: 1.18 });
            gsap.fromTo(img, { yPercent: -7 }, { yPercent: 7, ease: "none", scrollTrigger: st });
          } else if (FXC.photo === "tilt") {
            gsap.fromTo(fig, { rotation: -2.2 }, { rotation: 2.2, ease: "none", scrollTrigger: st });
          } else if (FXC.photo === "rotate") {
            gsap.fromTo(fig, { rotation: 3, scale: 0.93 }, { rotation: 0, scale: 1, ease: "none", scrollTrigger: { ...st, end: "center 55%" } });
          } else {
            gsap.fromTo(img, { scale: 1.18 }, { scale: 1, ease: "none", scrollTrigger: st });
          }
        });

        // timeline rail fills with scroll
        root.querySelectorAll<HTMLElement>('[data-bm-scroll="progress-y"]').forEach((rail) => {
          const host = rail.closest<HTMLElement>(".bmx-steps") || rail;
          gsap.to(rail, { scaleY: 1, ease: "none", scrollTrigger: { trigger: host, start: "top 70%", end: "bottom 60%", scrub: 0.4 } });
        });

        /* ---------- auto-scrolling slider: endless loop, 1.6 s pause between slides ---------- */
        root.querySelectorAll<HTMLElement>(".bmx-steps--hsteps").forEach((track) => {
          const slides = Array.from(track.children) as HTMLElement[];
          const n = slides.length;
          if (n < 2) return;
          const addClones = () => slides.forEach((sl) => {
            const c = sl.cloneNode(true) as HTMLElement;
            c.removeAttribute("style");
            c.removeAttribute("data-bm");
            c.setAttribute("aria-hidden", "true");
            c.setAttribute("data-clone", "1");
            track.appendChild(c);
          });
          addClones();
          // enough clones that a full loop (n slides) can always be scrolled
          const unit = (slides[1].offsetLeft - slides[0].offsetLeft) || slides[0].offsetWidth;
          for (let g = 0; g < 4 && track.scrollWidth - track.clientWidth < (n + 1) * unit; g++) addClones();
          track.classList.add("is-auto");
          const dots = document.createElement("div");
          dots.className = "bmx-slider-dots";
          dots.setAttribute("aria-hidden", "true");
          dots.innerHTML = slides.map((_, k) => `<i${k === 0 ? ' class="is-on"' : ""}></i>`).join("");
          track.after(dots);

          const step = () => (slides[1].offsetLeft - slides[0].offsetLeft) || slides[0].offsetWidth;
          let i = 0, tween: gsap.core.Tween | null = null, call: gsap.core.Tween | null = null;
          let hold = false, visible = false, programmatic = false, resumeT: ReturnType<typeof setTimeout> | undefined;
          const mark = () => dots.querySelectorAll("i").forEach((d, k) => d.classList.toggle("is-on", k === ((i % n) + n) % n));
          const schedule = () => { call?.kill(); call = gsap.delayedCall(1.6, advance); };
          function advance() {
            if (hold || !visible || document.hidden) { schedule(); return; }
            i += 1;
            programmatic = true;
            tween = gsap.to(track, {
              scrollLeft: i * step(), duration: 0.8, ease: "power2.inOut", overwrite: true,
              onComplete: () => {
                if (i >= n) { track.scrollLeft = track.scrollLeft - n * step(); i -= n; }
                programmatic = false;
                mark();
                schedule();
              },
            });
            mark();
          }
          schedule();

          const pause = () => { hold = true; tween?.kill(); programmatic = false; clearTimeout(resumeT); };
          const resume = (after = 1600) => { clearTimeout(resumeT); resumeT = setTimeout(() => { hold = false; schedule(); }, after); };
          let settle: ReturnType<typeof setTimeout> | undefined;
          const onScroll = () => {
            if (programmatic) return;
            clearTimeout(settle);
            settle = setTimeout(() => {
              // after a manual swipe: snap to the nearest slide, keep the loop seamless
              let k = Math.round(track.scrollLeft / step());
              if (k >= n) { track.scrollLeft -= n * step(); k -= n; }
              i = k;
              programmatic = true;
              tween = gsap.to(track, { scrollLeft: k * step(), duration: 0.35, ease: "power2.out", overwrite: true, onComplete: () => { programmatic = false; mark(); } });
              resume();
            }, 140);
          };
          const onEnter = () => { if (window.matchMedia("(hover: hover)").matches) pause(); };
          const onLeave = () => { if (window.matchMedia("(hover: hover)").matches) resume(300); };
          track.addEventListener("pointerdown", pause);
          track.addEventListener("touchstart", pause, { passive: true });
          track.addEventListener("wheel", pause, { passive: true });
          track.addEventListener("scroll", onScroll, { passive: true });
          track.addEventListener("pointerenter", onEnter);
          track.addEventListener("pointerleave", onLeave);
          track.addEventListener("focusin", pause);
          track.addEventListener("focusout", () => resume(300));
          const io = new IntersectionObserver((e) => { visible = e[0].isIntersecting; }, { threshold: 0.25 });
          io.observe(track);
          cleanups.push(() => {
            io.disconnect(); call?.kill(); tween?.kill(); clearTimeout(resumeT); clearTimeout(settle);
            track.removeEventListener("pointerdown", pause);
            track.removeEventListener("touchstart", pause);
            track.removeEventListener("wheel", pause);
            track.removeEventListener("scroll", onScroll);
            track.removeEventListener("pointerenter", onEnter);
            track.removeEventListener("pointerleave", onLeave);
            track.removeEventListener("focusin", pause);
          });
        });

        /* ---------- pinned photo: the image holds in the middle of the screen while the long copy scrolls ---------- */
        const mmPin = gsap.matchMedia();
        mmPin.add("(min-width: 1024px)", () => {
          root.querySelectorAll<HTMLElement>(".bmx-zig").forEach((zig) => {
            const media = zig.querySelector<HTMLElement>(".bmx-zig__media");
            const copy = zig.querySelector<HTMLElement>(".bmx-zig__copy");
            if (!media || !copy) return;
            // only pin when the copy is clearly taller than the photo, otherwise centre the two columns
            const short = copy.offsetHeight < media.offsetHeight + 80;
            zig.classList.toggle("is-centered", short);
            if (short) return;
            // distance from the viewport top that centres the photo in the space below the header
            const top = () => {
              const hdr = parseFloat(root.style.getPropertyValue("--hdr")) || 80;
              return Math.round(hdr + Math.max(20, (window.innerHeight - hdr - media.offsetHeight) / 2));
            };
            ScrollTrigger.create({
              trigger: zig,
              start: () => `top ${top()}px`,
              end: () => `bottom ${top() + media.offsetHeight}px`,
              pin: media,
              pinSpacing: false,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            });
          });
        });

        /* ---------- conversion tracking (GA4 through GTM dataLayer) ---------- */
        const onTrack = (e: Event) => {
          const a = (e.target as HTMLElement).closest<HTMLAnchorElement>(".bmx-btn--primary, .bmx-fab a, .bmx-banner a");
          if (!a) return;
          (window.dataLayer = window.dataLayer || []).push({ event: "cta_click", cta_text: (a.textContent || "").trim().slice(0, 60), cta_url: a.getAttribute("href") || "", page_slug: slug });
        };
        root.addEventListener("click", onTrack);
        cleanups.push(() => root.removeEventListener("click", onTrack));

        // ambient loops below the hero
        root.querySelectorAll<HTMLElement>("[data-bm-loop]").forEach((el) => {
          const name = el.getAttribute("data-bm-loop");
          const t = gsap.to(el, { rotation: name === "spin-rev" ? -360 : 360, duration: name === "spin-rev" ? 70 : 90, ease: "none", repeat: -1 });
          ScrollTrigger.create({ trigger: el.parentElement!, start: "top bottom", end: "bottom top", onToggle: (s) => (s.isActive ? t.resume() : t.pause()) });
        });

        // magnetic CTAs (wrapper span, fine pointers only)
        const mmx = gsap.matchMedia();
        mmx.add("(hover: hover) and (pointer: fine)", () => {
          const offs: Array<() => void> = [];
          root.querySelectorAll<HTMLElement>('[data-bm-fx~="magnetic"]').forEach((el) => {
            const qx = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" });
            const qy = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });
            const mv = (e: PointerEvent) => {
              const r = el.getBoundingClientRect();
              qx((e.clientX - (r.left + r.width / 2)) * 0.22);
              qy((e.clientY - (r.top + r.height / 2)) * 0.28);
            };
            const lv = () => { qx(0); qy(0); };
            el.addEventListener("pointermove", mv);
            el.addEventListener("pointerleave", lv);
            offs.push(() => { el.removeEventListener("pointermove", mv); el.removeEventListener("pointerleave", lv); });
          });
          return () => offs.forEach((f) => f());
        });
      }, root);

      requestAnimationFrame(() => ScrollTrigger.refresh());
    };

    // wait for webfonts (max 700ms) so lines split with the real font
    const fonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    Promise.race([fonts, new Promise((r) => setTimeout(r, 700))]).then(start);
    const onLoad = () => refit();
    window.addEventListener("load", onLoad);
    document.fonts?.ready.then(() => { if (!cancelled) refit(); });

    return () => {
      cancelled = true;
      window.removeEventListener("load", onLoad);
      cleanups.forEach((c) => c());
      ctx?.revert();
      ScrollTrigger.getAll().forEach((t) => t.kill());
      root.classList.remove("bm-js");
    };
  }, [slug]);

  return (
    <>
      <button id="bmx-top" type="button" className="bmx-top" aria-label="Back to top">
        <ArrowUp weight="bold" aria-hidden="true" />
      </button>
      <div className="bmx-fab" id="bmx-fab">
        <a className="bmx-fab__call" href={PHONE} aria-label="Call us"><Phone weight="fill" aria-hidden="true" /></a>
        <a className="bmx-fab__wa" href={WHATSAPP} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"><WhatsappLogo weight="fill" aria-hidden="true" /></a>
      </div>
    </>
  );
}
