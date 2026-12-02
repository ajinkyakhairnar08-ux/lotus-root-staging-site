  # Brainmine — Site-Wide Design System Reference (v3: fit-to-screen hero, per-page hero graphics, GSAP motion engine)

This is the reusable brand/design system for **all Brainmine pages** (service pages, location pages, landing pages, etc.) — reverse-engineered from the SEO-Mumbai page, but written here as a general system, not tied to that page's specific content. Paste this whole doc into a new chat/prompt whenever you're building *any* new Brainmine page, and the output will stay visually consistent with the rest of the site.

**What's new in v3** (Sections 0 and 12–20): a hero that fits one screen on every device and shrinks its own type when the copy is long, a right-side animated graphic made with CSS/SVG only and a different design for each page niche, a data-attribute GSAP motion engine (69 tested primitives that combine into well over 1,000 safe variations), a 40-layout section library, rules against an "AI-generated" look, and a QA checklist. Every code block in Sections 12–16 was run in Chrome at 8 viewport sizes (1920×1080 down to 360×640, plus phone landscape) with zero console errors and no horizontal scroll.

---

## 0. Read Me First — instructions for the model building the page

You are building a production page for Brainmine (brainminetech.com). Follow this file exactly. Where this file gives code, **copy it verbatim** — it has been tested; rewriting it from memory is the #1 source of animation glitches.

**Priority order when rules seem to conflict:**
1. The page's own content (copy every line the user supplies, verbatim — never summarise, drop or invent claims).
2. Accessibility & readability (contrast, focus states, reduced motion, nothing clipped).
3. Hero rules (Section 12–14) and site-wide chrome (Sections 8–11).
4. Brand tokens & components (Sections 1–7).
5. Motion (Sections 15–16) — motion decorates the content; it never hides, delays or replaces it.

**Output contract**
- One standalone `.html` file. All page CSS is scoped through page classes (`.bmx-*`, or a page wrapper like `.bmx-page`) — no bare-tag selectors beyond the 2-line reset in Section 6.
- Load GSAP 3.13.0 + plugins from cdnjs (Section 15.1). Paste the Motion Engine (15.3), the Hero JS (12.5) and the signature file (14.2) verbatim, inline, before `</body>`.
- The hero is built from the scaffold in 13.6, with the central card and signature picked from Section 14 to match the page's niche. **Two pages must never ship the same hero composition** — change the recipe, the arrangement (A/B), the chip labels and the metric.
- Every section below the hero uses a layout from the Section 17 library. On a page, never use the same layout twice in a row; across a set of pages, vary the layouts so the pages don't look like copies of each other.
- Before you finish, run through the Section 19 QA checklist.

---

## 1. Overall Theme (Brainmine brand identity)

A **dark-and-light alternating "editorial tech" theme**: charcoal/near-black sections (hero + closing CTA) bracket a series of soft off-white/light-grey content sections. The accent is a single loud **lime-yellow-green**, used sparingly as punctuation (badges, one word in a headline, button fills, small dots/icons) against a mostly neutral black/white/grey palette. Cards are minimal — white or transparent with a thin grey hairline border and large 24px rounded corners, no color unless it's a highlighted/dark card. Typography is a bold grotesque sans for all headings/UI and a plain system sans for body copy, giving a confident, modern, slightly premium-agency feel.

**Vibe keywords:** confident, high-contrast, agency/SaaS, punchy lime accent, generous whitespace, big rounded pill buttons, subtle hover-lift micro-interactions.

This applies across the whole site regardless of the page's topic — an SEO service page, a location/city page, a portfolio page, or a general landing page should all share these same fonts, colors, component recipes, and section rhythm below. Only the copy, imagery, and number/order of content sections change per page.

---

## 2. Typography

### Font families
```css
--font-heading: 'Bricolage Grotesque', sans-serif;   /* all headings, buttons, big numbers, UI labels */
--font-body:    'Sequel Sans', 'Inter', sans-serif;   /* body copy — Sequel Sans is a paid font; Inter is the practical open-source stand-in */
```
Loaded via Google Fonts (add Inter instead of Sequel Sans if you want a free equivalent):
```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Bricolage+Grotesque:wght@300;400;500;700;800&display=swap" rel="stylesheet">
```
> Note: the original page also preloads **Libre Baskerville** (serif, italic weight) but it isn't actually applied anywhere in the visible styles — safe to drop unless you want to reintroduce a serif italic accent somewhere (e.g. a pull-quote).

### Type scale (desktop → mobile)

| Role | Size (desktop) | Size (mobile) | Weight | Family | Extra |
|---|---|---|---|---|---|
| H1 / Page hero title | `clamp(48px, 5.5vw, 80px)` | 28px | 700 | Heading | line-height 1.0, letter-spacing **-1.68px** |
| H2 / Hero subtitle (italic) | `clamp(28px, 3.5vw, 46px)` | 20px | 500 | Heading | italic, line-height 1.1, letter-spacing -1px |
| H2 / Section heading (any page) | 48px | 36px | 700 | Heading | line-height 58–60px |
| H3 / Card heading | 32px | — | 500–700 | Heading | line-height ~1.2 |
| H3 / Small card heading | 24px | — | 400–500 | Heading | — |
| Body / paragraph (large) | 18px | — | 400 | Body | line-height 28.8px (1.6) |
| Body / paragraph (standard) | 16px | — | 400 | Body | line-height 25.6px (1.6) |
| Body / small | 15px | — | 400 | Body | line-height 1.65 |
| Badge / eyebrow / pill label | 14px | — | 600 | Body | letter-spacing 0.7px, often uppercase-style tone |
| Button label | 20px | — | 500 | Heading | — |

These roles are content-agnostic — use the same H1/H2/H3/body sizes whether the page is about SEO, web design, a specific city/location, or a portfolio piece. Only the words change.

**General rules:**
- Headings almost always use the heading font at weight 700 (sometimes 500 for a lighter sub-heading).
- Negative letter-spacing on big display type (-1px to -1.68px) is what gives the "tight, confident" headline look — keep it on anything ≥40px.
- Body copy stays at 70–80% opacity of its base color rather than a separate grey (e.g. white text at `rgba(255,255,255,0.75)` on dark sections, dark text at `opacity:0.8` on light sections).

---

## 3. Color Palette

### Core neutrals
| Token | Hex | Usage |
|---|---|---|
| `--ink` | `#191C1D` | Primary dark background / primary dark text on light sections |
| `--ink-soft` | `#2E3132` | Gradient partner for dark sections |
| `--charcoal-alt` | `#1B1C1C` | Alternate near-black |
| `--body-text-muted` | `#464834` | Body copy on light backgrounds (olive-grey, not pure grey) |
| `--card-border` | `#C7C8AE` | Hairline border on all light cards |
| `--surface-white` | `#FFFFFF` / `#FFF` | Card backgrounds, section bg |
| `--surface-1` | `#F8F9FA` | Alternating section background (very light grey) |
| `--surface-2` | `#F3F4F5` | Alternating section background variant |
| `--surface-3` | `#EDEEEF` / `#EAEBEB` | Subtle inset surfaces |

### Lime accent family (the signature color)
| Token | Hex | Usage |
|---|---|---|
| `--lime-primary` | `#DAEE42` | **Main accent** — primary buttons, highlighted headline words, active dots, active card bg |
| `--lime-soft` | `#DDEBB3` | Light tint background for soft-accent panels |
| `--lime-mid` | `#AECA00` | Secondary accent — badges, icon fills |
| `--lime-deep` | `#C6D92C` | Badge fill variant |
| `--olive-dark` | `#535D00` | Text-on-lime (dark olive text sitting on light lime badge bg) |
| `--olive-darker` | `#1A1E00` | Text-on-lime for buttons (near-black olive) |
| `--olive-mid` | `#5A6400` / `#4F6600` | Supporting darker olive accents |
| `--green-cta` | `#007D4D` | One special "primary audit" CTA button (deep green, not lime) with a glow shadow |

### Usage pattern
- Dark sections (hero + final CTA) → background `linear-gradient(180deg, #191C1D 0%, #2E3132 100%)`, white text, lime word/badge accents.
- Light sections → alternate between `#FFFFFF`, `#F8F9FA`, `#F3F4F5` as you go down the page so sections stay visually distinct without hard borders.
- Lime (`#DAEE42`) is never used as a large background except on small pill badges, dots, or the primary rounded CTA button — it's a **punctuation color**, not a fill color.

---

## 4. Section Background Rhythm (applies to every page type)

Any Brainmine page — SEO page, other service page, location page, portfolio page, generic landing page — should alternate section backgrounds top to bottom to create rhythm without visible dividers. The **pattern**, not the specific section names, is what to reuse:

1. **Hero** (always dark) — gradient (`#191C1D → #2E3132`), fills exactly one screen (`100svh − header`) and auto-fits its content on every device — build it with **Section 12–14** (fit-to-screen layout + right-side animated graphic)
2. **Intro / overview** — `#F8F9FA`, padding `80px`
3. **Key differentiators / "why us"** — `#F3F4F5`, padding `80px`
4. **Core offering breakdown** (services, features, portfolio items, etc. — sticky/pinned works well here) — `#F8F9FA`, padding `80px`
5. **Process / how-it-works** — `#F8F9FA`, padding `120px 0`, centered content
6. **Supporting/contextual section** (e.g. location detail, case studies, stats) — `#F8F9FA`, padding `80px`
7. **FAQ or testimonials/social proof** — `#FFFFFF`, padding `120px 0`, centered
8. **Final CTA** (always dark) — gradient again (`#191C1D → #2E3132`), padding `80px 256px`, top border `1px solid rgba(255,255,255,0.05)`

**Rule of thumb for any page:** dark → light,light,light,light,light,light → dark. Bookend every page in the dark gradient (hero + final CTA), keep the whole middle in soft neutral light greys/white, and swap step 3–6 content in/out depending on what that specific page needs — the number of middle sections can flex, the dark bookends and alternating light greys should not.

---

## 5. Components

### Buttons

> **Rule: primary and secondary buttons always share one shape.** Whenever a primary and a secondary/outline button appear together (e.g. a hero or CTA button pair), they must use the **same border-radius, the same padding, and the same font-size** — only the fill/border treatment differs. Never mix a pill-shaped primary with a rectangular secondary in the same row; it reads as two different components instead of a matched pair. The pill (`border-radius: 9999px`) is the standard shape for both.

**Primary (lime pill)**
```css
padding: 22px 44px;
background-color: #DAEE42;
border: 2px solid #DAEE42;
border-radius: 9999px;
font: 500 20px 'Bricolage Grotesque', sans-serif;
color: #1A1E00;
transition: transform 0.3s cubic-bezier(0.175,0.885,0.32,1.275), box-shadow 0.3s ease;
```
Hover: `translateY(-4px)` + lime glow shadow (`0 12px 28px rgba(154,182,0,0.35)`)

**Secondary (outline pill, for dark sections — paired with the primary above)**
```css
padding: 22px 44px;
background: transparent;
border: 2px solid #FFFFFF;
border-radius: 9999px;
font: 500 20px 'Bricolage Grotesque', sans-serif;
color: #FFFFFF;
transition: transform 0.3s cubic-bezier(0.175,0.885,0.32,1.275), background-color 0.2s ease;
```
Hover: `translateY(-4px)` + `background-color: rgba(255,255,255,0.1)`

**Primary alt (deep green glow — used once, for a standout "audit/free tool" CTA, not paired with a secondary button)**
```css
height: 52px; padding: 0 24px;
background-color: #007D4D;
border: 2px solid #FFFFFF;
border-radius: 6px;
box-shadow: 0px 20px 20px rgba(0,125,77,0.13), 0px 0px 30px rgba(255,230,0,0.4);
```
Hover: `translateY(-4px)`
> This variant is a standalone accent CTA (its own distinct rectangular shape is intentional as a one-off), not a template for a primary/secondary pair — when it appears, don't add a matching rectangular "secondary" button next to it.

**Circular icon nav button**
```css
width: 48px; height: 48px; border-radius: 50%;
border: 1px solid #C7C8AE;
background: transparent;  /* or #DAEE42 when active/next */
```

### Badges / Pills
```css
/* dark-section badge */
padding: 6px 16px; background: rgba(255,255,255,0.05);
border: 1px solid rgba(255,255,255,0.1); border-radius: 9999px;

/* light-lime badge */
padding: 4px 12px; background-color: #C6D92C;
border-radius: 9999px; font: 600 14px; letter-spacing: 0.7px; color: #535D00;

/* mid-lime badge */
padding: 4px 12px; background-color: #AECA00;
border-radius: 9999px; font: 600 14px; color: #FFF;
```

### Cards
```css
/* standard light card */
background-color: #FFF;
border: 1px solid #C7C8AE;
border-radius: 24px;
padding: 48px;

/* highlighted dark card (for emphasis inside a bento grid) */
background-color: #191C1D;
border-radius: 24px;
padding: 48px;
color: #FFF;

/* carousel/media card */
border-radius: 16px;
border: 3px solid rgba(255,255,255,0.1);
box-shadow: 0 30px 60px -15px rgba(0,0,0,0.6);
```

### Border-radius scale
`4px` (tiny), `6px` (buttons), `8px`, `12px`, `16px` (media cards), `20px`, `24px` (standard cards), `32px` (large panels), `9999px` (pills/circles)

### Shadow scale
```css
--shadow-sm: 0px 4px 6px -1px rgba(0,0,0,0.1);
--shadow-md: 0px 10px 15px -3px rgba(0,0,0,0.1);
--shadow-lg: 0px 20px 25px -5px rgba(0,0,0,0.1);
--shadow-xl: 0px 25px 50px -12px rgba(0,0,0,0.25);
--shadow-card-dark: 0 30px 60px -15px rgba(0,0,0,0.6);
--glow-lime: 0 12px 28px rgba(154,182,0,0.45);
```

### Micro-interactions
- Buttons/cards lift on hover: `transform: translateY(-4px)` or `translateY(-3px) scale(1.03)`, transition `0.3s cubic-bezier(0.175,0.885,0.32,1.275)`.
- Scroll-triggered fade-up entrances (GSAP + ScrollTrigger): elements start `translateY(40px)` + opacity 0, animate to natural position.
- **Full motion system:** Sections 15–16 (Motion Engine + 69 presets). Inside the hero, the buttons use the fluid `.bmx-btn` version from 12.4 — same pill shape and padding ratio, sizes scale with the screen.

---

## 6. Global Reset (safe for header/footer to sit alongside)

Every Brainmine page should start with this minimal reset. It only removes spacing/box-model defaults the browser adds — it never sets a color, font, or position — so a shared header/footer dropped in above/below the page content is unaffected by it, and this reset won't reach into the header/footer's own markup either.

```css
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; padding: 0; }
```

Without the `body` margin reset, the browser's default ~8px body margin leaves a visible light-colored gap around the top/left/right of a full-bleed hero (and any other edge-to-edge section) — always include this reset on every page.

**Scoping rule:** beyond this two-line reset, never write CSS against bare tag selectors (`a`, `button`, `h1`–`h6`, `header`, `footer`, `nav`, etc.) at the page level. Style every element through an explicit, page-namespaced class (e.g. `.bmgd-btn`, `.bmgd-h1`) instead. This keeps a page's button/type/color system from leaking into a header or footer that gets wired in dynamically later, and keeps the header/footer's own styles from leaking into the page.

---

## 7. Ready-to-paste CSS variables block

```css
:root {
  /* fonts */
  --font-heading: 'Bricolage Grotesque', sans-serif;
  --font-body: 'Inter', sans-serif;

  /* neutrals */
  --ink: #191C1D;
  --ink-soft: #2E3132;
  --body-muted: #464834;
  --card-border: #C7C8AE;
  --surface-white: #FFFFFF;
  --surface-1: #F8F9FA;
  --surface-2: #F3F4F5;

  /* accent */
  --lime-primary: #DAEE42;
  --lime-soft: #DDEBB3;
  --lime-mid: #AECA00;
  --lime-deep: #C6D92C;
  --olive-dark: #535D00;
  --olive-darker: #1A1E00;
  --green-cta: #007D4D;

  /* radii */
  --radius-sm: 6px;
  --radius-md: 16px;
  --radius-lg: 24px;
  --radius-pill: 9999px;

  /* shadows */
  --shadow-md: 0px 10px 15px -3px rgba(0,0,0,0.1);
  --shadow-lg: 0px 25px 50px -12px rgba(0,0,0,0.25);
  --glow-lime: 0 12px 28px rgba(154,182,0,0.45);
}
```

---

## 8. Floating Contact Buttons (Call + WhatsApp) — site-wide, every page

Every page carries a persistent floating contact cluster, bottom-right, above the "back to top" button when both are visible together (see stacking order below). This is not optional per-page — include it on every Brainmine page.

**Desktop:** two stacked circular buttons (60px), bottom:30px, right:30px, gap 15px between them, z-index 9997. Call on top, WhatsApp below. Each has a ripple pulse behind it and a hover tooltip.

**Mobile (≤768px):** the same two buttons collapse into a full-width solid footer action bar (55px tall, dark green `#0a301a` background) pinned to the bottom of the viewport — icon + label side by side, Call and WhatsApp each taking 50% width, divided by a hairline.

```html
<style>
  .floating-buttons-container{position:fixed;bottom:30px;right:30px;display:flex;flex-direction:column;gap:15px;z-index:9997;}
  .floating-btn{width:60px;height:60px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff !important;font-size:26px;text-decoration:none;box-shadow:0 8px 24px rgba(0,0,0,0.15);transition:all .4s cubic-bezier(.175,.885,.32,1.275);position:relative;cursor:pointer;}
  .btn-tooltip{position:absolute;right:75px;background-color:#12191b;color:#fff;font-family:'Bricolage Grotesque',sans-serif;font-size:14px;font-weight:500;padding:6px 14px;border-radius:8px;opacity:0;visibility:hidden;white-space:nowrap;transition:all .3s ease;box-shadow:0 4px 12px rgba(0,0,0,0.1);}
  .btn-tooltip::after{content:"";position:absolute;top:50%;left:100%;transform:translateY(-50%);border-width:6px;border-style:solid;border-color:transparent transparent transparent #12191b;}
  .floating-btn:hover .btn-tooltip{opacity:1;visibility:visible;right:70px;}
  .float-whatsapp{background:linear-gradient(135deg,#25d366,#075e54);border:2px solid rgba(255,255,255,0.2);}
  .float-whatsapp::before{content:"";position:absolute;width:100%;height:100%;border-radius:50%;background-color:rgba(37,211,102,0.3);z-index:-1;animation:ripple-whatsapp 2s infinite;}
  .float-call{background:radial-gradient(circle at 50% 100%,#b0cb1f,#95c22a,#7bb734,#63ac3b,#4ca142,#369547,#20894a,#027d4c);border:2px solid #ffffff;}
  .float-call::before{content:"";position:absolute;width:100%;height:100%;border-radius:50%;background-color:rgba(176,203,31,0.3);z-index:-1;animation:ripple-call 2s infinite;animation-delay:.5s;}
  .floating-btn:hover{transform:scale(1.1) translateY(-5px);box-shadow:0 12px 30px rgba(0,0,0,0.25);color:#fff !important;}
  .floating-btn:active{transform:scale(.95);}
  @keyframes ripple-whatsapp{0%{transform:scale(1);opacity:1;}100%{transform:scale(1.5);opacity:0;}}
  @keyframes ripple-call{0%{transform:scale(1);opacity:1;}100%{transform:scale(1.5);opacity:0;}}
  .fb-btn-text{display:none;}
  @media (max-width:768px){
    .floating-buttons-container{position:fixed !important;bottom:0 !important;left:0 !important;right:0 !important;width:100vw !important;max-width:100% !important;margin:0 !important;padding:0 !important;height:55px !important;display:flex !important;flex-direction:row !important;gap:0 !important;z-index:9997 !important;background-color:#0a301a !important;border-top:1px solid rgba(255,255,255,0.1);box-shadow:0 -4px 12px rgba(0,0,0,0.2);box-sizing:border-box !important;}
    .floating-btn{flex:1 !important;width:auto !important;height:100% !important;border-radius:0 !important;box-shadow:none !important;background:transparent !important;border:none !important;font-size:13.5px !important;font-weight:700 !important;text-transform:uppercase;display:flex !important;align-items:center !important;justify-content:center !important;gap:8px !important;color:#fff !important;transition:background-color .3s ease !important;box-sizing:border-box !important;}
    .float-call{border-right:1px solid rgba(255,255,255,0.15) !important;}
    .floating-btn:active{background-color:rgba(255,255,255,0.1) !important;transform:none !important;}
    .floating-btn::before{display:none !important;}
    .btn-tooltip{display:none !important;}
    .fb-btn-text{display:inline-block !important;font-family:'Bricolage Grotesque',sans-serif;letter-spacing:.5px;}
  }
</style>
<div class="floating-buttons-container">
  <a href="tel:+918446477774" class="floating-btn float-call" aria-label="Call Us">
    <i class="fas fa-phone-alt fa-flip-horizontal"></i>
    <span class="fb-btn-text">CALL US</span>
    <span class="btn-tooltip">Call Us</span>
  </a>
  <a href="https://wa.me/918446477774?text=Hi%2C%20I%27m%20interested%20in%20your%20services."
     target="_blank" rel="noopener noreferrer" class="floating-btn float-whatsapp" aria-label="Chat on WhatsApp">
    <i class="fab fa-whatsapp"></i>
    <span class="fb-btn-text">WHATSAPP</span>
    <span class="btn-tooltip">WhatsApp</span>
  </a>
</div>
```
> Requires Font Awesome (`fas fa-phone-alt`, `fab fa-whatsapp`) loaded on the page. Swap the `tel:` number and `wa.me` link/prefilled message per client, keep everything else identical.

### "Back to top" button (pairs with the floating cluster)
A separate small lime circular button (60px, desktop; 46px, ≤560px) fades in once the user scrolls past 600px, sits **above** the floating Call/WhatsApp cluster at `bottom:180px; right:30px` (so all three stack vertically without overlapping on desktop), and scrolls smoothly to top on click.

```html
<style>
  #toTop{position:fixed;right:30px;bottom:180px;width:60px;height:60px;border-radius:50%;background:#AECA00;border:none;cursor:pointer;z-index:9999;display:flex;align-items:center;justify-content:center;box-shadow:0 12px 28px rgba(154,182,0,.45);opacity:0;pointer-events:none;transform:translateY(20px) scale(.8);transition:opacity .4s,transform .4s cubic-bezier(.34,1.56,.64,1);}
  #toTop.show{opacity:1;pointer-events:auto;transform:translateY(0) scale(1);}
  #toTop:hover{transform:translateY(-5px) scale(1.05);}
  #toTop svg{width:20px;height:20px;stroke:#1B1C1C;stroke-width:2.5;fill:none;stroke-linecap:round;stroke-linejoin:round;}
  @media (max-width:768px){#toTop{bottom:145px;right:16px;}}
  @media (max-width:560px){#toTop{width:46px;height:46px;}}
</style>
<button id="toTop" aria-label="Back to top"><svg viewBox="0 0 24 24"><path d="M12 19V5M5 12l7-7 7 7"/></svg></button>
<script>
(function(){
  var toTop=document.getElementById("toTop");
  function onScrollToTop(){var h=document.documentElement;toTop.classList.toggle("show",h.scrollTop>600);}
  window.addEventListener("scroll",onScrollToTop,{passive:true});
  onScrollToTop();
  toTop.addEventListener("click",function(){window.scrollTo({top:0,behavior:"smooth"});});
})();
</script>
```

### Stacking order on mobile
On mobile the floating Call/WhatsApp cluster becomes the full-width bottom bar (55px). The sticky audit-offer bar (Section 9) sits just above it (`bottom:55px`), and `#toTop` sits above both (`bottom:145px`). Keep this order — bar → sticky audit strip → back-to-top — whenever more than one of these is present on the same page.

---

## 9. Free-Audit CTA System (site-wide lead-gen pattern)

Brainmine pages push a "free audit" (or equivalent free-consult/free-quote) offer through **two coordinated components**. Both should open the same lead-capture modal (`window.openModal()` or equivalent) — never link out to a separate page.

### 9a. Sticky bottom-left audit strip (persistent, appears once per page)
A single pill-shaped dark bar that slides in from the bottom-left once the user has scrolled ~700px and isn't near the page bottom (so it doesn't collide with the footer). Dismissible with an × close button. On mobile it becomes a full-width strip sitting just above the floating contact bar.

```html
<style>
  #stickyCtaBar{position:fixed;left:24px;bottom:26px;z-index:9998;display:flex;align-items:center;gap:14px;background:linear-gradient(135deg,#191C1D 0%,#2E3132 100%);border:1px solid rgba(255,255,255,0.1);border-radius:9999px;padding:10px 10px 10px 22px;box-shadow:0 20px 40px rgba(0,0,0,.35),0 0 30px rgba(218,238,66,.15);opacity:0;pointer-events:none;transform:translateY(20px);transition:opacity .4s,transform .4s cubic-bezier(.34,1.56,.64,1);max-width:calc(100% - 48px);}
  #stickyCtaBar.show{opacity:1;pointer-events:auto;transform:translateY(0);}
  #stickyCtaBar .sticky-cta-text{color:#FFF;font-size:14px;font-weight:500;font-family:'Bricolage Grotesque',sans-serif;white-space:nowrap;}
  #stickyCtaBar .sticky-cta-btn{height:40px;padding:0 20px;background:radial-gradient(circle at 50% 100%,#b0cb1f,#95c22a,#7bb734,#63ac3b,#4ca142,#369547,#20894a,#027d4c);border:2px solid #FFFFFF;border-radius:8px;font-size:14px;font-weight:700;font-family:'Bricolage Grotesque',sans-serif;color:#FFFFFF;cursor:pointer;white-space:nowrap;transition:transform .2s;}
  #stickyCtaBar .sticky-cta-btn:hover{transform:scale(1.05);}
  #stickyCtaBar .sticky-cta-close{width:24px;height:24px;border-radius:50%;border:none;background:rgba(255,255,255,0.08);color:rgba(255,255,255,0.6);cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;font-size:15px;line-height:1;}
  #stickyCtaBar .sticky-cta-close:hover{background:rgba(255,255,255,0.18);color:#FFF;}
  @media (max-width:768px){
    #stickyCtaBar{left:0;right:0;bottom:55px;width:100%;max-width:100%;border-radius:0;justify-content:space-between;padding:10px 12px;transform:translateY(100%);gap:8px;}
    #stickyCtaBar.show{transform:translateY(0);}
    #stickyCtaBar .sticky-cta-text{font-size:12px;white-space:normal;line-height:1.2;}
    #stickyCtaBar .sticky-cta-btn{padding:0 12px;font-size:12px;height:32px;}
    #stickyCtaBar .sticky-cta-close{width:20px;height:20px;font-size:14px;}
  }
</style>
<div id="stickyCtaBar" role="complementary" aria-label="Free audit call to action">
  <span class="sticky-cta-text">Get a free audit for your website</span>
  <button class="sticky-cta-btn" data-popup-trigger onclick="window.openModal && window.openModal()">Get Free Audit</button>
  <button class="sticky-cta-close" aria-label="Dismiss" onclick="document.getElementById('stickyCtaBar').style.display='none';">&times;</button>
</div>
<script>
(function(){
  var bar=document.getElementById('stickyCtaBar');
  if(!bar)return;
  function onScrollCta(){
    var scrolled=window.scrollY||document.documentElement.scrollTop;
    var doc=document.documentElement;
    var nearBottom=(scrolled+window.innerHeight)>(doc.scrollHeight-300);
    if(scrolled>700 && !nearBottom){bar.classList.add('show');}else{bar.classList.remove('show');}
  }
  window.addEventListener('scroll',onScrollCta,{passive:true});
  onScrollCta();
})();
</script>
```

### 9b. Mid-page audit banner (repeated block, dropped between content sections)
A full-width dark rounded banner (headline + subtext on the left, one green "Get Your Free Audit →" button on the right) that visually breaks up long stretches of light sections. It reuses the "Primary alt" deep-green button from Section 5 and the dark hero/CTA gradient from Section 3 — this is the same component appearing more than once down the page.

```html
<section style="width:100%;padding:40px 24px;background-color:#F8F9FA;display:flex;justify-content:center;position:relative;z-index:2;">
  <div class="animate-on-scroll fade-up" style="max-width:1040px;width:100%;background:linear-gradient(135deg,#191C1D 0%,#2E3132 100%);border:1px solid rgba(255,255,255,0.08);border-radius:20px;padding:36px 44px;display:flex;align-items:center;justify-content:space-between;gap:24px;flex-wrap:wrap;box-shadow:0 20px 40px rgba(0,0,0,0.15);">
    <div style="flex:1;min-width:240px;">
      <p style="color:#FFF;font-size:22px;font-weight:700;font-family:'Bricolage Grotesque',sans-serif;line-height:1.3;margin:0 0 6px 0;">
        See exactly what&rsquo;s holding your rankings back.</p>
      <p style="color:rgba(255,255,255,0.65);font-size:15px;line-height:1.5;margin:0;">Get a free, no-obligation audit from our team before you decide on anything.</p>
    </div>
    <button data-popup-trigger onclick="window.openModal && window.openModal()"
      style="flex-shrink:0;height:52px;padding:0 28px;background:radial-gradient(circle at 50% 100%,#b0cb1f,#95c22a,#7bb734,#63ac3b,#4ca142,#369547,#20894a,#027d4c);border:2px solid #FFFFFF;border-radius:8px;font-size:15px;font-family:'Bricolage Grotesque',sans-serif;font-weight:700;color:#FFFFFF;cursor:pointer;white-space:nowrap;transition:transform .2s;box-shadow:0 10px 25px rgba(2,125,76,0.35);"
      onmouseenter="this.style.transform='scale(1.04)'" onmouseleave="this.style.transform='scale(1)'">
      Get Your Free Audit →
    </button>
  </div>
</section>
```

> **Important fix — no separate/unwanted band behind the banner, and it must sit perfectly between the two sections it's placed between:** the outer `<section>` wrapper above must **never** carry its own hardcoded background color (e.g. `background-color:#F8F9FA`) that differs from the section immediately above and below it on the page. That mismatch is what creates a visible extra strip/band behind the dark rounded banner. Instead, this wrapper must always **inherit/match the background of whichever content section it's being inserted into** — either by setting its `background-color` to the exact same value as the surrounding section, or by making it `background:transparent` and letting it sit inside the existing section's padding rather than being its own independent full-width section. The dark rounded card (`border-radius:20px` div) is the only element that should visually stand out; the wrapper around it must be invisible/seamless against the page background so no separate section appears behind the black box. The banner must also be positioned exactly at the seam **between** the two adjacent sections — not floating with extra empty space above or below it, and not overlapping into either section's own content/padding — so it reads as a clean divider sitting flush between them, with equal, natural spacing on both sides.

**Placement rule (repeat count scales with page length):** don't just drop this once. Insert it as a full section-width break between existing content sections, never inside a section. Use this rule for every new page:

| Number of middle content sections (Section-Rhythm steps 2–7 in Section 4 above) | How many times to repeat the mid-page audit banner |
|---|---|
| 2–3 sections | **2** copies — e.g. after section 1 and after section 2/3 |
| 4–5 sections | **2** copies — spaced roughly a third and two-thirds down the page |
| More than 5 sections | **3** copies — spaced roughly every 2 sections so no more than ~2 content sections pass without one appearing |

Never place it as the very first or very last thing on the page (the hero and final CTA already own those slots) and never stack it back-to-back with no content section between two copies.

---

## 10. Top Scroll-Progress Indicator (every page)

A 4px lime gradient bar pinned to the very top edge of the viewport (`top:0`), width driven by scroll percentage, sitting above everything else on the page (`z-index:9999`, same layer as the back-to-top button). This is what shows as a thin green line under the browser chrome/header once the user starts scrolling.

```html
<style>
  #scrollIndicator{position:fixed;top:0;left:0;height:4px;width:0%;z-index:9999;background:linear-gradient(90deg,rgba(154,182,0,1),rgba(164,209,0,1));box-shadow:0 0 12px rgba(164,209,0,.7);transition:width .08s linear;}
</style>
<div id="scrollIndicator"></div>
<script>
(function(){
  var indicator=document.getElementById("scrollIndicator");
  function onIndicatorScroll(){
    var h=document.documentElement;
    var max=h.scrollHeight-h.clientHeight;
    var pct=max>0?(h.scrollTop/max)*100:0;
    indicator.style.width=pct+"%";
  }
  window.addEventListener("scroll",onIndicatorScroll,{passive:true});
  onIndicatorScroll();
})();
</script>
```
> Place this markup near the end of `<body>` (it doesn't matter where in the DOM since it's `position:fixed`), but keep the `<script>` right alongside it so the behavior always ships with the bar. Include on every page, not just long ones — it's a site-wide chrome element, not content-dependent.

---

## 11. Breadcrumb (nav + matching schema) — every page

Every page needs **two synchronized pieces**, and they must always agree with each other on the exact same trail (same names, same order, same URLs):

1. A visible breadcrumb `<nav>` inside the dark hero, top-left, above the eyebrow badge and H1.
2. A matching `BreadcrumbList` JSON-LD schema block in `<head>`.

### 11a. Visible breadcrumb (in hero, dark section)
Small (11px), left-aligned, white-at-80%-opacity links separated by a `/` at 40% opacity, with the **current page as the final, non-linked item in lime** (`#DAEE42`). Links brighten to lime on hover.

```html
<nav aria-label="breadcrumb"
  style="display:flex;flex-wrap:wrap;justify-content:flex-start;align-items:center;gap:6px;font-size:11px;font-weight:500;letter-spacing:0.5px;margin-bottom:4px;z-index:20;width:100%;text-align:left;">
  <a href="https://www.brainminetech.com/"
    style="color:rgba(255,255,255,0.8);text-decoration:none;transition:color 0.2s;"
    onmouseover="this.style.color='#DAEE42'" onmouseout="this.style.color='rgba(255,255,255,0.8)'">Home</a>
  <span style="color:rgba(255,255,255,0.4)">/</span>
  <a href="https://www.brainminetech.com/PARENT-CATEGORY.html"
    style="color:rgba(255,255,255,0.8);text-decoration:none;transition:color 0.2s;"
    onmouseover="this.style.color='#DAEE42'" onmouseout="this.style.color='rgba(255,255,255,0.8)'">Parent Category</a>
  <span style="color:rgba(255,255,255,0.4)">/</span>
  <span style="color:#DAEE42;">current page name</span>
</nav>
```
Add one more `<a>` + `<span>/</span>` pair per extra trail level (e.g. Home / Services / SEO / SEO Company in Pune) — the pattern is: every ancestor is a hover-lime link, the current page is always the last item, un-linked, already lime.

### 11b. Matching schema (in `<head>`)
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {"@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.brainminetech.com/"},
    {"@type": "ListItem", "position": 2, "name": "Parent Category", "item": "https://www.brainminetech.com/PARENT-CATEGORY.html"},
    {"@type": "ListItem", "position": 3, "name": "Current Page Name", "item": "https://www.brainminetech.com/current-page.html"}
  ]
}
</script>
```
**Rule:** `position` count and `name`/`item` values in the schema must exactly mirror the visible nav — same number of levels, same order, same final page. Never let the two drift (e.g. don't add a level to the visible breadcrumb without adding the matching `ListItem` to the schema, or vice versa).

---

---

## 12. Hero v3 — Fits One Screen on Every Device

### 12.1 What "fits" means (the rules the code enforces)

| Viewport | Layout | Hero height | Copy |
|---|---|---|---|
| Desktop ≥1024px | 2 columns: copy (≈52%) left, graphic stage (≈48%) right, both vertically centred | `100svh − header` | Left-aligned, max 660px wide |
| Tablet 768–1023px | Stacked: copy on top, stage below, centred | `100svh − header` | Centred |
| Phone ≤767px | Stacked, CTAs full-width (max 360px), stage below | `100svh − header − 55px` (the floating Call/WhatsApp bar) | Centred |
| Phone landscape (≤560px tall) | 2 columns again, height drives the stage size | `100svh − header` | Left-aligned |
| Large ≥1800px | Container widens to 1600px | `100svh − header` | Max 720px |

**When the content is too long:** the hero does **not** change layout and does **not** scroll inside itself. Every font size, gap and padding in the hero (and the stage size when stacked) is multiplied by a CSS variable `--fit`. `BMHero.fit()` measures the hero and lowers `--fit` from `1` toward a floor (0.72 desktop, 0.78 phone, 0.70 landscape) until it fits. The content stays centred because only the scale shrinks. If it still doesn't fit at the floor (e.g. a very long H1 on a 360×640 phone), the hero simply grows taller. **Nothing is ever clipped, overlapped or hidden.**

**Type is fluid on two axes.** Every size is `clamp(min, min(Xvw, Yvh), max)`, so a wide-but-short laptop (1366×640) gets smaller type than a tall monitor of the same width.

**Header height:** `--hdr` defaults to 80px. On load, and again whenever the header loader fires `bm:chrome-ready`, the hero JS reads the real header height from `[data-site-header]` (or `#site-header`, `header.site-header`, `body > header`).

### 12.2 Tested results (Chrome, all six recipes, zero console errors, zero horizontal scroll)

| Viewport | `--fit` | Fits one screen? |
|---|---|---|
| 1920×1080 | 1.00 | Yes |
| 1440×900 | 1.00 | Yes |
| 1366×640 (short laptop) | 1.00 | Yes (height-aware clamps did the work) |
| 1024×768 | 1.00 | Yes |
| 768×1024 | 0.98 | Yes |
| 390×844 (iPhone 12–15) | 0.79 | Yes (exactly, with the 55px bar accounted for) |
| 844×390 (phone landscape) | 0.70 | Yes |
| 360×640 (small Android) | 0.78 | Hero grows ~60–80px; nothing clipped |

### 12.3 `<head>` snippet (add before any stylesheet)

```html
<script>
  /* hide animated elements only when JS+GSAP will reveal them; un-hide if the CDN fails */
  document.documentElement.classList.add('bm-js');
  setTimeout(function(){ if(!window.gsap) document.documentElement.classList.remove('bm-js'); }, 3000);
</script>
```

### 12.4 Hero CSS (paste once; delete the recipe blocks your page doesn't use)

```css
/* ===== Brainmine Hero v3 — fit-to-screen hero + right-side graphic stage ===== */
.bmx-hero{
  --fit:1;
  --hero-h:calc(100vh - var(--hdr,80px) - var(--bar,0px));
  --pad-y:clamp(28px,6vh,84px);
  --pad-x:clamp(16px,5vw,96px);
  position:relative;isolation:isolate;overflow:clip;
  display:flex;align-items:center;
  min-height:var(--hero-h);
  padding:calc(var(--pad-y) * var(--fit)) var(--pad-x);
  background:linear-gradient(180deg,#191C1D 0%,#2E3132 100%);
  color:#fff;
}
@supports (height:100svh){
  .bmx-hero{--hero-h:calc(100svh - var(--hdr,80px) - var(--bar,0px));--pad-y:clamp(28px,6svh,84px)}
}

/* ---------- background (behind everything, never over the copy) ---------- */
.bmx-hero__bg{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden}
.bmx-hero__blob{position:absolute;border-radius:50%}
.bmx-hero__blob--a{width:64vmax;height:64vmax;right:-20vmax;top:-24vmax;background:radial-gradient(closest-side,rgba(218,238,66,.15),rgba(218,238,66,.05) 55%,transparent 72%)}
.bmx-hero__blob--b{width:56vmax;height:56vmax;left:-22vmax;bottom:-32vmax;background:radial-gradient(closest-side,rgba(0,125,77,.22),rgba(0,125,77,.06) 55%,transparent 72%)}
.bmx-hero__grid{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.04) 1px,transparent 1px);background-size:64px 64px;-webkit-mask-image:radial-gradient(ellipse 60% 70% at 74% 50%,#000 0%,transparent 72%);mask-image:radial-gradient(ellipse 60% 70% at 74% 50%,#000 0%,transparent 72%)}
.bmx-hero__grain{position:absolute;inset:0;opacity:.06;mix-blend-mode:overlay;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
.bmx-hero__spot{position:absolute;left:0;top:0;width:640px;height:640px;margin:-320px 0 0 -320px;border-radius:50%;background:radial-gradient(closest-side,rgba(218,238,66,.08),transparent);opacity:0}
/* readability scrim: keeps the copy side calm no matter what the graphic does */
.bmx-hero__bg::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(25,28,29,.8) 0%,rgba(25,28,29,.35) 42%,rgba(25,28,29,0) 64%)}

/* ---------- layout ---------- */
.bmx-hero__inner{position:relative;z-index:2;width:100%;max-width:1480px;margin-inline:auto;display:grid;grid-template-columns:minmax(0,1.04fr) minmax(0,.96fr);align-items:center;gap:clamp(24px,4vw,72px)}
.bmx-hero__copy{position:relative;z-index:3;min-width:0;max-width:660px;display:flex;flex-direction:column;align-items:flex-start;gap:calc(clamp(10px,1.9vh,22px) * var(--fit))}
.bmx-hero__vis{position:relative;z-index:1;min-width:0;display:grid;place-items:center}

/* ---------- copy type (fluid by width AND height, then multiplied by --fit) ---------- */
.bmx-crumb{display:flex;flex-wrap:wrap;align-items:center;gap:6px;font:500 11px/1.4 var(--font-body,'Inter',sans-serif);letter-spacing:.5px}
.bmx-crumb a{color:rgba(255,255,255,.8);text-decoration:none;transition:color .2s}
.bmx-crumb a:hover{color:#DAEE42}
.bmx-crumb__sep{color:rgba(255,255,255,.4)}
.bmx-crumb__now{color:#DAEE42}
.bmx-badge{display:inline-flex;align-items:center;gap:8px;padding:6px 16px;border-radius:9999px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);font:600 calc(clamp(12px,1.9vh,14px) * var(--fit))/1.3 var(--font-body,'Inter',sans-serif);letter-spacing:.7px;color:#fff}
.bmx-badge::before{content:"";width:7px;height:7px;border-radius:50%;background:#DAEE42;box-shadow:0 0 0 4px rgba(218,238,66,.18)}
.bmx-h1{margin:0;font-family:var(--font-heading,'Bricolage Grotesque',sans-serif);font-weight:700;font-size:calc(clamp(30px,min(5.1vw,8.4vh),78px) * var(--fit));line-height:1.02;letter-spacing:-.022em;text-wrap:balance}
.bmx-hl{color:#DAEE42}
.bmx-sub{margin:0;font-family:var(--font-heading,'Bricolage Grotesque',sans-serif);font-style:italic;font-weight:500;font-size:calc(clamp(18px,min(2.6vw,4.4vh),42px) * var(--fit));line-height:1.12;letter-spacing:-.02em;color:rgba(255,255,255,.92)}
.bmx-lead{margin:0;max-width:56ch;font-family:var(--font-body,'Inter',sans-serif);font-size:calc(clamp(15px,min(1.15vw,2.25vh),18px) * var(--fit));line-height:1.6;color:rgba(255,255,255,.75)}
.bmx-cta-row{display:flex;flex-wrap:wrap;gap:calc(14px * var(--fit));margin-top:calc(6px * var(--fit))}
.bmx-btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;padding:calc(clamp(13px,2vh,22px) * var(--fit)) calc(clamp(24px,2.8vw,44px) * var(--fit));border-radius:9999px;border:2px solid #DAEE42;font:500 calc(clamp(15px,min(1.2vw,2.3vh),20px) * var(--fit))/1.1 var(--font-heading,'Bricolage Grotesque',sans-serif);text-decoration:none;cursor:pointer;transition:transform .3s cubic-bezier(.175,.885,.32,1.275),box-shadow .3s ease,background-color .2s ease}
.bmx-btn--primary{background:#DAEE42;color:#1A1E00}
.bmx-btn--primary:hover{transform:translateY(-4px);box-shadow:0 12px 28px rgba(154,182,0,.35)}
.bmx-btn--ghost{background:transparent;border-color:#fff;color:#fff}
.bmx-btn--ghost:hover{transform:translateY(-4px);background:rgba(255,255,255,.1)}
.bmx-trust{display:flex;flex-wrap:wrap;gap:calc(10px * var(--fit)) calc(28px * var(--fit));margin:calc(4px * var(--fit)) 0 0;padding:0;list-style:none}
.bmx-trust li{display:flex;flex-direction:column;gap:2px}
.bmx-trust b{font:700 calc(clamp(18px,min(1.7vw,3.2vh),28px) * var(--fit))/1 var(--font-heading,'Bricolage Grotesque',sans-serif);letter-spacing:-.02em}
.bmx-trust span{font:400 calc(clamp(11px,1.7vh,13px) * var(--fit))/1.3 var(--font-body,'Inter',sans-serif);color:rgba(255,255,255,.6)}

/* ---------- graphic stage: square, centred in the right column, everything inside scales with cqi ---------- */
.bmx-stage{position:relative;width:min(100%,620px,calc(var(--hero-h) * .8));aspect-ratio:1/1;container-type:inline-size;margin-inline:auto;font-family:var(--font-body,'Inter',sans-serif)}
.bmx-stage *,.bmx-stage *::before,.bmx-stage *::after{box-sizing:border-box}
.bmx-layer{position:absolute;inset:0}
.bmx-node{position:absolute;left:var(--x);top:var(--y);width:var(--w,auto);z-index:var(--z,3)}
.bmx-p{position:absolute;left:var(--l);top:var(--t);width:var(--w);height:var(--h)}

.bmx-glow{position:absolute;inset:16%;border-radius:50%;background:radial-gradient(closest-side,rgba(218,238,66,.2),rgba(218,238,66,.05) 60%,transparent)}
.bmx-ring{position:absolute;left:50%;top:50%;width:var(--d);aspect-ratio:1/1;margin:calc(var(--d) / -2) 0 0 calc(var(--d) / -2);border-radius:50%}
.bmx-ring--outer{--d:94%;border:1px dashed rgba(255,255,255,.1)}
.bmx-ring--inner{--d:68%;border:1px solid rgba(218,238,66,.14)}
.bmx-ring--arc{--d:68%;background:conic-gradient(from 0deg,transparent 0 68%,rgba(218,238,66,.6) 90%,transparent 100%);-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 2px),#000 calc(100% - 1.5px));mask:radial-gradient(farthest-side,transparent calc(100% - 2px),#000 calc(100% - 1.5px))}

.bmx-links{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.bmx-links path{fill:none;stroke:rgba(218,238,66,.5);stroke-width:1.4;stroke-linecap:round;stroke-dasharray:2 6}
.bmx-links circle{fill:#DAEE42}
.bmx-links .bmx-ping{fill:none;stroke:#DAEE42;stroke-width:1}

.bmx-particles i{position:absolute;left:var(--l);top:var(--t);width:var(--s);height:var(--s);border-radius:50%;background:rgba(218,238,66,.75)}
.bmx-particles i:nth-child(3n){background:rgba(255,255,255,.55)}

.bmx-chip{display:inline-flex;align-items:center;gap:.55em;white-space:nowrap;padding:.66em 1.1em;border-radius:999px;font:600 clamp(9px,2.9cqi,15px)/1 var(--font-heading,'Bricolage Grotesque',sans-serif);letter-spacing:.01em;color:#fff;background:linear-gradient(180deg,rgba(52,57,58,.96),rgba(36,40,41,.96));border:1px solid rgba(255,255,255,.13);box-shadow:0 2cqi 5cqi -2cqi rgba(0,0,0,.65),inset 0 1px 0 rgba(255,255,255,.07)}
.bmx-chip__dot{width:.5em;height:.5em;border-radius:50%;background:#DAEE42;box-shadow:0 0 0 .25em rgba(218,238,66,.18)}
.bmx-chip__devs{display:inline-flex;gap:.3em;margin-left:.2em;padding-left:.6em;border-left:1px solid rgba(255,255,255,.14)}
.bmx-chip__devs svg{width:1.1em;height:1.1em;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;opacity:.4}

.bmx-tile{width:100%;aspect-ratio:1/1;border-radius:24%;display:grid;place-items:center;background:#DAEE42;color:#1A1E00;box-shadow:0 2.4cqi 6cqi -2cqi rgba(154,182,0,.6),inset 0 -.6cqi 0 rgba(0,0,0,.08)}
.bmx-tile svg{width:48%;height:48%;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}

.bmx-metric{display:flex;align-items:center;gap:2cqi;padding:2.4cqi 2.8cqi;border-radius:3.4cqi;background:#F8F9FA;color:#191C1D;box-shadow:0 3cqi 7cqi -2cqi rgba(0,0,0,.6)}
.bmx-gauge{width:8.6cqi;height:8.6cqi;flex:none;transform:rotate(-90deg)}
.bmx-gauge circle{fill:none;stroke-width:4.5}
.bmx-gauge__bg{stroke:#E4E6D6}
.bmx-gauge__val{stroke:#AECA00;stroke-linecap:round;stroke-dasharray:100;stroke-dashoffset:var(--off,2)}
.bmx-metric>div{min-width:0}
.bmx-metric__num{display:block;font:700 5.6cqi/1 var(--font-heading,'Bricolage Grotesque',sans-serif);letter-spacing:-.03em;font-variant-numeric:tabular-nums}
.bmx-metric__lbl{display:block;margin-top:.6cqi;font-size:2.05cqi;line-height:1.2;color:#464834}

/* ---------- central card shell (all recipes share this footprint: 66% x 51.2% of the stage) ---------- */
.bmx-card{position:relative;width:100%;aspect-ratio:330/256;border-radius:4cqi;overflow:hidden;background:linear-gradient(180deg,#25292a 0%,#1c1f20 100%);border:1px solid rgba(255,255,255,.1);box-shadow:0 5cqi 10cqi -4cqi rgba(0,0,0,.75),inset 0 1px 0 rgba(255,255,255,.06);color:#fff}
.bmx-card__bar{position:absolute;left:0;right:0;top:0;height:12%;display:flex;align-items:center;gap:1.3cqi;padding:0 3.4cqi;background:rgba(255,255,255,.03);border-bottom:1px solid rgba(255,255,255,.07)}
.bmx-card__bar>i{flex:none;width:1.6cqi;height:1.6cqi;border-radius:50%;background:rgba(255,255,255,.2)}
.bmx-card__bar>i:first-child{background:#DAEE42}
.bmx-card__url{margin-left:1.6cqi;height:4.6cqi;line-height:4.6cqi;padding:0 2.2cqi;border-radius:99px;background:rgba(255,255,255,.06);font-size:2.2cqi;color:rgba(255,255,255,.55);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:62%}
.bmx-card__body{position:absolute;left:0;right:0;bottom:0;top:12%}
.bmx-card svg{display:block}

/* recipe: web-design */
.bmx-wd-grid{background:repeating-linear-gradient(90deg,rgba(218,238,66,.16) 0 1px,transparent 1px 16.666%);box-shadow:inset 0 0 0 1px rgba(218,238,66,.18);opacity:0}
.bmx-wd-sk{border-radius:99px;background:rgba(255,255,255,.85);transform-origin:0 50%}
.bmx-wd-sk--eyebrow{background:rgba(218,238,66,.55)}
.bmx-wd-sk--p{background:rgba(255,255,255,.22)}
.bmx-wd-cta{display:grid;place-items:center;border-radius:99px;background:#DAEE42;color:#1A1E00;font:600 2cqi/1 var(--font-heading,'Bricolage Grotesque',sans-serif);white-space:nowrap}
.bmx-wd-ripple{position:absolute;inset:0;border-radius:inherit;border:1px solid #DAEE42;opacity:0}
.bmx-wd-media{border-radius:3cqi;overflow:hidden;background:linear-gradient(160deg,rgba(218,238,66,.18),rgba(0,125,77,.18));border:1px solid rgba(255,255,255,.08)}
.bmx-wd-media svg{position:absolute;inset:0;width:100%;height:100%}
.bmx-wd-tiles{display:flex}
.bmx-wd-tiles>i{flex:1;padding:0 .9cqi}
.bmx-wd-tiles>i::before,.bmx-wd-hl::before{content:"";display:block;height:100%;border-radius:2.2cqi;background:rgba(255,255,255,.06)}
.bmx-wd-hl{position:absolute;left:0;top:0;width:33.333%;height:100%;padding:0 .9cqi;z-index:1}
.bmx-wd-hl::before{background:#DAEE42;box-shadow:0 0 3cqi rgba(218,238,66,.35)}
.bmx-cur-track{z-index:5;pointer-events:none}
.bmx-cur{position:absolute;left:0;top:0;width:5.2cqi;height:5.2cqi;filter:drop-shadow(0 .6cqi 1cqi rgba(0,0,0,.5))}
.bmx-cur path{fill:#fff;stroke:#191C1D;stroke-width:1.5;stroke-linejoin:round}

/* recipe: seo */
.bmx-seo-q{flex:1;display:flex;align-items:center;gap:1.4cqi;height:4.8cqi;padding:0 2.2cqi;border-radius:99px;background:rgba(255,255,255,.07);font-size:2.3cqi;color:rgba(255,255,255,.8);white-space:nowrap;overflow:hidden}
.bmx-seo-q svg{width:2.6cqi;height:2.6cqi;flex:none;fill:none;stroke:#DAEE42;stroke-width:2.4;stroke-linecap:round}
.bmx-caret{display:inline-block;width:1px;height:1.1em;background:#DAEE42;vertical-align:middle}
.bmx-seo-row{position:absolute;left:0;top:0;width:100%;height:25%;padding:.9cqi 0}
.bmx-seo-in{height:100%;display:flex;align-items:center;gap:2cqi;padding:0 2.4cqi;border-radius:2cqi;background:rgba(255,255,255,.035)}
.bmx-seo-fav{flex:none;width:4cqi;height:4cqi;border-radius:50%;background:rgba(255,255,255,.14)}
.bmx-seo-lines{flex:1;min-width:0;display:flex;flex-direction:column;gap:.7cqi}
.bmx-seo-lines i{display:block;height:1.6cqi;border-radius:99px;background:rgba(255,255,255,.28)}
.bmx-seo-lines i+i{width:55%;height:1.2cqi;background:rgba(255,255,255,.12)}
.bmx-seo-row.is-mine .bmx-seo-in{background:rgba(218,238,66,.1);box-shadow:inset 0 0 0 1px rgba(218,238,66,.5)}
.bmx-seo-row.is-mine .bmx-seo-fav{background:#DAEE42}
.bmx-seo-title{font:600 2.3cqi/1.2 var(--font-heading,'Bricolage Grotesque',sans-serif);white-space:nowrap}
.bmx-seo-url{font-size:1.8cqi;color:#AECA00}
.bmx-seo-rank{flex:none;min-width:7cqi;padding:.8cqi 1.4cqi;border-radius:99px;background:#DAEE42;color:#1A1E00;font:700 2.2cqi/1 var(--font-heading,'Bricolage Grotesque',sans-serif);text-align:center}
.bmx-seo-stats{display:flex;gap:2cqi}
.bmx-seo-stats span{flex:1;padding:1.2cqi 1.6cqi;border-radius:1.8cqi;background:rgba(255,255,255,.05);font-size:1.8cqi;color:rgba(255,255,255,.55);white-space:nowrap}
.bmx-seo-stats b{display:block;font:700 2.8cqi/1.1 var(--font-heading,'Bricolage Grotesque',sans-serif);color:#fff}

/* recipe: ads */
.bmx-live{margin-left:auto;display:inline-flex;align-items:center;gap:1cqi;font-size:2cqi;color:#DAEE42}
.bmx-live i{width:1.4cqi;height:1.4cqi;border-radius:50%;background:#DAEE42}
.bmx-ads-kpis{display:flex;gap:2cqi}
.bmx-ads-kpis span{flex:1;font-size:1.9cqi;color:rgba(255,255,255,.55)}
.bmx-ads-kpis b{display:block;margin-top:.6cqi;font:700 4.2cqi/1 var(--font-heading,'Bricolage Grotesque',sans-serif);color:#fff;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.bmx-ads-kpis span:first-child b{color:#DAEE42}
.bmx-ads-chart{border-top:1px solid rgba(255,255,255,.06);background:repeating-linear-gradient(0deg,transparent 0 calc(33.33% - 1px),rgba(255,255,255,.06) calc(33.33% - 1px) 33.33%)}
.bmx-ads-bars{position:absolute;inset:0 2% 0 2%;display:flex;align-items:flex-end;gap:2.2%}
.bmx-ads-bars i{flex:1;height:100%;border-radius:1cqi 1cqi 0 0;background:linear-gradient(180deg,rgba(218,238,66,.75),rgba(218,238,66,.12));transform-origin:50% 100%}
.bmx-ads-bars i:nth-child(odd){background:linear-gradient(180deg,rgba(255,255,255,.35),rgba(255,255,255,.05))}
.bmx-ads-line{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.bmx-ads-line path{fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1;stroke-dashoffset:0}

/* recipe: whatsapp / chat */
.bmx-wa-av{flex:none;width:4.6cqi;height:4.6cqi;border-radius:50%;display:grid;place-items:center;background:#DAEE42;color:#1A1E00;font:700 2.6cqi/1 var(--font-heading,'Bricolage Grotesque',sans-serif)}
.bmx-wa-name{font:600 2.3cqi/1.1 var(--font-heading,'Bricolage Grotesque',sans-serif)}
.bmx-wa-name small{display:block;font:400 1.7cqi/1.2 var(--font-body,'Inter',sans-serif);color:#AECA00}
.bmx-wa-chat{display:flex;flex-direction:column;gap:1.5cqi;padding:3cqi 3.2cqi;background-image:radial-gradient(rgba(255,255,255,.05) 1px,transparent 1.2px);background-size:3.2cqi 3.2cqi}
.bmx-wa-b{max-width:72%;padding:1.5cqi 2.2cqi;border-radius:2.4cqi;font-size:2.1cqi;line-height:1.35;background:rgba(255,255,255,.08)}
.bmx-wa-b.is-in{align-self:flex-start;border-bottom-left-radius:.6cqi;transform-origin:0 100%}
.bmx-wa-b.is-out{align-self:flex-end;border-bottom-right-radius:.6cqi;background:rgba(218,238,66,.16);box-shadow:inset 0 0 0 1px rgba(218,238,66,.28);transform-origin:100% 100%}
.bmx-wa-stack{display:grid;align-self:flex-start;max-width:72%}
.bmx-wa-stack>*{grid-area:1/1;max-width:100%}
.bmx-wa-typing{display:flex;align-items:center;gap:.8cqi;padding:2.2cqi 2.4cqi;border-radius:2.4cqi 2.4cqi 2.4cqi .6cqi;background:rgba(255,255,255,.08)}
.bmx-wa-typing i{width:1.3cqi;height:1.3cqi;border-radius:50%;background:rgba(255,255,255,.6)}
.bmx-wa-prod{display:flex;align-items:center;gap:1.8cqi}
.bmx-wa-thumb{flex:none;width:6.4cqi;height:6.4cqi;border-radius:1.6cqi;background:linear-gradient(135deg,#DAEE42,#007D4D)}
.bmx-wa-prod b{display:block;font:600 2.1cqi/1.2 var(--font-heading,'Bricolage Grotesque',sans-serif)}
.bmx-card .bmx-wa-ticks{display:inline-block;width:2.6cqi;height:2.6cqi;margin-left:.6cqi;vertical-align:-.5cqi;fill:none;stroke:rgba(255,255,255,.45);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}

/* recipe: local / map */
.bmx-map-svg{position:absolute;inset:0;width:100%;height:100%}
.bmx-map-pin{z-index:3;transform-origin:50% 100%}
.bmx-map-pin svg{width:100%;height:auto;fill:#DAEE42;stroke:#1A1E00;stroke-width:1.4;filter:drop-shadow(0 1cqi 1.2cqi rgba(0,0,0,.55))}
.bmx-map-shadow{z-index:2;border-radius:50%;background:rgba(0,0,0,.45)}
.bmx-map-list{z-index:4;display:flex;align-items:center;gap:1.6cqi;padding:1.6cqi 2cqi;border-radius:2.2cqi;background:#F8F9FA;color:#191C1D;box-shadow:0 2cqi 4cqi -1cqi rgba(0,0,0,.5)}
.bmx-map-meta{min-width:0}
.bmx-map-list b{display:block;font:700 2.2cqi/1.15 var(--font-heading,'Bricolage Grotesque',sans-serif);white-space:nowrap}
.bmx-map-meta span{display:block;font-size:1.7cqi;color:#464834;white-space:nowrap}
.bmx-card .bmx-star{display:inline-block;width:2.2cqi;height:2.2cqi;fill:#AECA00;stroke:none;vertical-align:-.3cqi}
.bmx-map-top{margin-left:auto;padding:.7cqi 1.3cqi;border-radius:99px;background:#191C1D;color:#DAEE42;font:700 1.8cqi/1 var(--font-heading,'Bricolage Grotesque',sans-serif);white-space:nowrap}

/* recipe: ai / chatgpt ads */
.bmx-ai-body{display:flex;flex-direction:column;gap:2.4cqi;padding:4cqi}
.bmx-ai-q{display:flex;justify-content:flex-end}
.bmx-ai-q span{display:inline-block;padding:1.5cqi 2.4cqi;border-radius:2.4cqi 2.4cqi .6cqi 2.4cqi;background:rgba(255,255,255,.1);font-size:2.1cqi;white-space:nowrap;clip-path:inset(0 0 0 0)}
.bmx-ai-a{display:flex;gap:2cqi}
.bmx-ai-av{flex:none;width:5cqi;height:5cqi;border-radius:50%;display:grid;place-items:center;background:rgba(218,238,66,.15);box-shadow:inset 0 0 0 1px rgba(218,238,66,.45)}
.bmx-ai-av svg{width:58%;height:58%;fill:none;stroke:#DAEE42;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.bmx-ai-lines{flex:1;display:flex;flex-direction:column;gap:1.2cqi;padding-top:.6cqi}
.bmx-ai-lines i{display:block;height:1.5cqi;border-radius:99px;background:rgba(255,255,255,.22);transform-origin:0 50%}
.bmx-ai-ad{border-radius:2.4cqi;padding:2cqi 2.4cqi;background:linear-gradient(135deg,rgba(218,238,66,.14),rgba(218,238,66,.04));box-shadow:inset 0 0 0 1px rgba(218,238,66,.45);display:flex;align-items:center;gap:2cqi}
.bmx-ai-ad small{display:block;font-size:1.6cqi;letter-spacing:.06em;text-transform:uppercase;color:#AECA00}
.bmx-ai-ad b{display:block;margin-top:.4cqi;font:600 2.3cqi/1.2 var(--font-heading,'Bricolage Grotesque',sans-serif)}
.bmx-ai-ad em{margin-left:auto;flex:none;padding:1cqi 2cqi;border-radius:99px;background:#DAEE42;color:#1A1E00;font:600 1.9cqi/1 var(--font-heading,'Bricolage Grotesque',sans-serif);font-style:normal}

/* ---------- JS-on initial states (only when GSAP is present; reduced motion shows everything) ---------- */
.bm-js .bmx-stage,.bm-js .bmx-hero__copy [data-hi]{visibility:hidden}
@media (prefers-reduced-motion:reduce){.bm-js .bmx-stage,.bm-js .bmx-hero__copy [data-hi]{visibility:visible!important}}

/* ---------- responsive ---------- */
@media (min-width:1800px){.bmx-hero__inner{max-width:1600px}.bmx-hero__copy{max-width:720px}}
@media (min-width:1024px) and (max-height:720px){.bmx-hero{--pad-y:clamp(20px,4vh,40px)}}
@media (max-width:1023px){
  .bmx-hero{--pad-y:clamp(24px,4.5vh,52px)}
  .bmx-hero__bg::after{background:linear-gradient(180deg,rgba(25,28,29,.75) 0%,rgba(25,28,29,.3) 55%,rgba(25,28,29,0) 100%)}
  .bmx-hero__grid{-webkit-mask-image:radial-gradient(ellipse 80% 50% at 50% 78%,#000 0%,transparent 75%);mask-image:radial-gradient(ellipse 80% 50% at 50% 78%,#000 0%,transparent 75%)}
  .bmx-hero__inner{grid-template-columns:minmax(0,1fr);justify-items:center;text-align:center;gap:calc(clamp(18px,3vh,36px) * var(--fit))}
  .bmx-hero__copy{align-items:center;max-width:680px}
  .bmx-crumb,.bmx-cta-row,.bmx-trust{justify-content:center}
  .bmx-trust li{align-items:center}
  .bmx-hero__vis{width:100%}
  .bmx-stage{width:calc(min(76vw,440px,38vh) * var(--fit))}
  .bmx-h1{font-size:calc(clamp(30px,6.4vw,54px) * var(--fit))}
  .bmx-sub{font-size:calc(clamp(18px,3.4vw,30px) * var(--fit))}
  .bmx-lead{font-size:calc(clamp(15px,2vw,17px) * var(--fit))}
}
@supports (height:100svh){@media (max-width:1023px){.bmx-stage{width:calc(min(76vw,440px,38svh) * var(--fit))}}}
@media (max-width:767px){
  :root{--bar:55px}
  .bmx-h1{font-size:calc(clamp(28px,8.2vw,40px) * var(--fit));letter-spacing:-.02em}
  .bmx-sub{font-size:calc(clamp(18px,5.2vw,24px) * var(--fit))}
  .bmx-cta-row{flex-direction:column;align-items:stretch;width:100%;max-width:360px}
  .bmx-btn{width:100%}
  .bmx-stage{width:calc(min(86vw,370px,37vh) * var(--fit))}
}
@supports (height:100svh){@media (max-width:767px){.bmx-stage{width:calc(min(86vw,370px,37svh) * var(--fit))}}}
@media (max-width:380px){.bmx-trust{gap:8px 18px}.bmx-particles i:nth-child(n+7){display:none}}
/* phones / small tablets in landscape: go back to two columns, height drives the stage */
@media (max-width:1023px) and (orientation:landscape) and (max-height:560px){
  .bmx-hero__inner{grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);text-align:left;justify-items:stretch}
  .bmx-hero__copy{align-items:flex-start}
  .bmx-crumb,.bmx-cta-row,.bmx-trust{justify-content:flex-start}
  .bmx-trust li{align-items:flex-start}
  .bmx-cta-row{flex-direction:row;max-width:none;width:auto}
  .bmx-btn{width:auto}
  .bmx-h1{font-size:calc(clamp(24px,4.4vw,38px) * var(--fit))}
  .bmx-stage{width:min(42vw,calc(var(--hero-h) * .86))}
}
```

### 12.5 Hero JS (paste verbatim, after the GSAP scripts)

```js
/*! Brainmine Hero v3 — fit-to-screen, intro, interactive graphic stage, per-page signatures.
    Needs gsap 3.13 + ScrollTrigger (SplitText optional). Markup contract: see "Hero graphic scaffold". */
(function () {
  'use strict';
  var doc = document.documentElement;
  var BMHero = window.BMHero = window.BMHero || {};
  BMHero.signatures = BMHero.signatures || {};

  /* deterministic random so a page looks identical on every load (no layout lottery) */
  function seeded(str) {
    var h = 1779033703 ^ str.length;
    for (var i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; }
    return function () {
      h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909);
      return ((h ^= h >>> 16) >>> 0) / 4294967296;
    };
  }
  BMHero.seeded = seeded;

  /* ---------- header height -> --hdr (header/footer are injected later on Brainmine pages) ---------- */
  function syncHeader() {
    var h = document.querySelector('[data-site-header], #site-header, header.site-header, body > header');
    var px = h ? Math.round(h.getBoundingClientRect().height) : 0;
    if (px && h.getBoundingClientRect().top < 5) doc.style.setProperty('--hdr', px + 'px');
  }

  /* ---------- fit: shrink type/spacing (never the layout) until the hero fits one screen ---------- */
  function fit(hero) {
    var desktop = window.innerWidth >= 1024;
    var min = parseFloat(hero.dataset.fitMin) || (window.innerHeight < 520 ? 0.7 : desktop ? 0.72 : 0.78);
    hero.style.setProperty('--fit', '1');
    var target = parseFloat(getComputedStyle(hero).minHeight);
    if (!target) return;
    var f = 1;
    for (var i = 0; i < 7; i++) {
      var h = hero.offsetHeight;
      if (h <= target + 1 || f <= min) break;
      f = Math.max(min, f * Math.pow(target / h, 0.9) - 0.005);
      hero.style.setProperty('--fit', f.toFixed(3));
    }
    /* still too tall at the floor? the hero simply grows — content is never clipped */
    hero.classList.toggle('is-overflow', hero.offsetHeight > target + 1);
  }
  BMHero.fit = fit;

  function fixMask(line) {
    var m = line.parentElement;
    if (m && m !== line) { m.style.paddingBottom = '.12em'; m.style.marginBottom = '-.12em'; }
  }

  /* ---------- intro: copy first, stage builds itself alongside ---------- */
  function intro(hero, g) {
    var tl = g.timeline({ defaults: { ease: 'power3.out', duration: .8 } });
    tl.fromTo(hero.querySelectorAll('.bmx-hero__blob'), { autoAlpha: 0, scale: .85 }, { autoAlpha: 1, scale: 1, duration: 1.8, ease: 'power2.out' }, 0);

    hero.querySelectorAll('.bmx-hero__copy [data-hi]').forEach(function (el, i) {
      var at = i === 0 ? .1 : '-=0.6';
      if (el.classList.contains('bmx-h1') && window.SplitText) {
        g.set(el, { autoAlpha: 1 });
        var split = SplitText.create(el, { type: 'lines', mask: 'lines' });
        split.lines.forEach(fixMask);
        tl.fromTo(split.lines, { yPercent: 108 }, {
          yPercent: 0, duration: 1.05, ease: 'expo.out', stagger: .09,
          onComplete: function () { split.revert(); }
        }, at);
      } else {
        tl.fromTo(el, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, clearProps: 'transform' }, at);
      }
    });

    var stage = hero.querySelector('[data-stage]');
    if (stage) {
      var q = g.utils.selector(stage);
      tl.fromTo(q('.bmx-ring, .bmx-glow'), { autoAlpha: 0, scale: .82 }, { autoAlpha: 1, scale: 1, duration: 1.4, ease: 'expo.out', stagger: .08 }, .15)
        .fromTo(q('.bmx-card'), { autoAlpha: 0, yPercent: 8, scale: .94 }, { autoAlpha: 1, yPercent: 0, scale: 1, duration: 1.1, ease: 'expo.out' }, .3)
        .fromTo(q('.bmx-float'), { autoAlpha: 0, scale: .7 }, { autoAlpha: 1, scale: 1, duration: .7, ease: 'back.out(1.7)', stagger: .1 }, .7)
        .fromTo(q('.bmx-links'), { autoAlpha: 0 }, { autoAlpha: 1, duration: .8 }, 1)
        .fromTo(q('.bmx-particles > i'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1, stagger: { amount: .6 } }, .9);
      q('.bmx-gauge__val').forEach(function (c) {
        var v = parseFloat(c.getAttribute('data-val')) || 90;
        tl.fromTo(c, { strokeDashoffset: 100 }, { strokeDashoffset: 100 - v, duration: 1.6, ease: 'power2.out' }, 1);
      });
      q('[data-count]').forEach(function (el) {
        var end = parseFloat(el.getAttribute('data-count')), dec = (el.getAttribute('data-count').split('.')[1] || '').length;
        var pre = el.getAttribute('data-pre') || '', suf = el.getAttribute('data-suf') || '', o = { v: 0 };
        tl.to(o, { v: end, duration: 1.6, ease: 'power2.out', onUpdate: function () { el.textContent = pre + o.v.toFixed(dec) + suf; } }, 1);
      });
      var sig = BMHero.signatures[stage.dataset.graphic];
      if (sig && sig.intro) sig.intro(stage, g, tl);
      g.set(stage, { visibility: 'visible' });
    }
    return tl;
  }

  /* ---------- ambient loops (small amplitudes, unsynchronised durations) ---------- */
  function ambient(hero, g) {
    var loops = [], stage = hero.querySelector('[data-stage]');
    if (!stage) return loops;
    var q = g.utils.selector(stage), rnd = seeded(stage.dataset.graphic || 'bm');
    q('[data-float]').forEach(function (el) {
      var amp = parseFloat(el.getAttribute('data-float')) || 7;
      loops.push(g.to(el, { y: -amp, duration: 3.2 + rnd() * 2.2, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: rnd() * 1.2 }));
    });
    q('.bmx-ring--arc').forEach(function (el) { loops.push(g.to(el, { rotation: 360, duration: 16, ease: 'none', repeat: -1 })); });
    q('.bmx-ring--outer').forEach(function (el) { loops.push(g.to(el, { rotation: -360, duration: 90, ease: 'none', repeat: -1 })); });
    q('.bmx-glow').forEach(function (el) { loops.push(g.to(el, { scale: 1.08, autoAlpha: .75, duration: 5, ease: 'sine.inOut', yoyo: true, repeat: -1 })); });
    /* dash period is 8 (2 + 6): offset -16 loops seamlessly */
    q('.bmx-links path').forEach(function (el) { loops.push(g.fromTo(el, { strokeDashoffset: 0 }, { strokeDashoffset: -16, duration: 1.4, ease: 'none', repeat: -1 })); });
    q('.bmx-links .bmx-ping').forEach(function (el, i) {
      loops.push(g.fromTo(el, { scale: 1, autoAlpha: .8, transformOrigin: '50% 50%' }, { scale: 2.8, autoAlpha: 0, duration: 2, ease: 'power1.out', repeat: -1, delay: i * .55 }));
    });
    q('.bmx-particles > i').forEach(function (el) {
      loops.push(g.to(el, { y: (rnd() - .5) * 26, x: (rnd() - .5) * 12, autoAlpha: .25 + rnd() * .5, duration: 3 + rnd() * 4, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: rnd() * 2 }));
    });
    var devs = q('.bmx-chip__devs svg');
    if (devs.length) {
      var dt = g.timeline({ repeat: -1 });
      devs.forEach(function (d) { dt.to(d, { opacity: 1, color: '#DAEE42', duration: .3 }).to(d, { opacity: .4, color: '#FFFFFF', duration: .3 }, '+=0.9'); });
      loops.push(dt);
    }
    q('.bmx-live i').forEach(function (el) { loops.push(g.to(el, { scale: .55, autoAlpha: .45, duration: .9, ease: 'sine.inOut', repeat: -1, yoyo: true })); });
    q('.bmx-caret').forEach(function (el) { loops.push(g.to(el, { opacity: 0, duration: .5, ease: 'steps(1)', repeat: -1, yoyo: true })); });
    var sig = BMHero.signatures[stage.dataset.graphic];
    if (sig && sig.loop) { var t = sig.loop(stage, g); if (t) loops.push.apply(loops, [].concat(t)); }
    return loops;
  }

  /* pause every loop while the hero is off screen — zero cost when the user is reading below */
  function watch(hero, loops) {
    var st = ScrollTrigger.create({
      trigger: hero, start: 'top bottom', end: 'bottom top',
      onToggle: function (s) { loops.forEach(function (t) { s.isActive ? t.resume() : t.pause(); }); }
    });
    if (!st.isActive) loops.forEach(function (t) { t.pause(); });
  }

  /* ---------- pointer parallax (fine pointers only) ---------- */
  function pointer(hero, g) {
    var stage = hero.querySelector('[data-stage]');
    if (!stage) return;
    var nodes = [].map.call(stage.querySelectorAll('[data-depth]'), function (n) {
      return { d: parseFloat(n.getAttribute('data-depth')) || 0, x: g.quickTo(n, 'x', { duration: .9, ease: 'power3' }), y: g.quickTo(n, 'y', { duration: .9, ease: 'power3' }) };
    });
    var card = stage.querySelector('[data-tilt]');
    var rx = card && g.quickTo(card, 'rotationX', { duration: .9, ease: 'power3' });
    var ry = card && g.quickTo(card, 'rotationY', { duration: .9, ease: 'power3' });
    if (card) g.set(card, { transformPerspective: 1000 });
    var spot = hero.querySelector('.bmx-hero__spot');
    var sx = spot && g.quickTo(spot, 'x', { duration: .6, ease: 'power3' });
    var sy = spot && g.quickTo(spot, 'y', { duration: .6, ease: 'power3' });
    var rect = null, amp = 20;
    function measure() { rect = hero.getBoundingClientRect(); amp = stage.offsetWidth / 600 * 22; }
    function move(e) {
      if (!rect) measure();
      var nx = (e.clientX - rect.left) / rect.width * 2 - 1, ny = (e.clientY - rect.top) / rect.height * 2 - 1;
      nodes.forEach(function (n) { n.x(nx * n.d * amp); n.y(ny * n.d * amp); });
      if (rx) { rx(-ny * 6); ry(nx * 8); }
      if (sx) { sx(e.clientX - rect.left); sy(e.clientY - rect.top); }
    }
    function enter() { measure(); if (spot) g.to(spot, { opacity: 1, duration: .6, overwrite: 'auto' }); }
    function leave() {
      nodes.forEach(function (n) { n.x(0); n.y(0); });
      if (rx) { rx(0); ry(0); }
      if (spot) g.to(spot, { opacity: 0, duration: .6, overwrite: 'auto' });
    }
    function dirty() { rect = null; }
    hero.addEventListener('pointerenter', enter);
    hero.addEventListener('pointermove', move);
    hero.addEventListener('pointerleave', leave);
    window.addEventListener('scroll', dirty, { passive: true });
    window.addEventListener('resize', dirty);
    return function () {
      hero.removeEventListener('pointerenter', enter);
      hero.removeEventListener('pointermove', move);
      hero.removeEventListener('pointerleave', leave);
      window.removeEventListener('scroll', dirty);
      window.removeEventListener('resize', dirty);
    };
  }

  /* ---------- init ---------- */
  var heroes = [];
  function refit(force) {
    heroes.forEach(fit);
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  }

  function start() {
    heroes = [].slice.call(document.querySelectorAll('[data-hero]'));
    if (!heroes.length) return;
    syncHeader();
    heroes.forEach(fit);
    var g = window.gsap;
    if (!g || !window.ScrollTrigger) { doc.classList.remove('bm-js'); return; }
    g.registerPlugin(ScrollTrigger);
    if (window.SplitText) g.registerPlugin(SplitText);
    var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

    heroes.forEach(function (hero) {
      var stage = hero.querySelector('[data-stage]');
      if (reduce) { g.set(hero.querySelectorAll('[data-hi]'), { autoAlpha: 1 }); if (stage) g.set(stage, { visibility: 'visible' }); return; }
      var tl = intro(hero, g);
      tl.call(function () { var loops = ambient(hero, g); watch(hero, loops); });
      var mm = g.matchMedia();
      mm.add('(hover: hover) and (pointer: fine)', function () { return pointer(hero, g); });
      if (stage) {
        /* touch: the depth layers drift on scroll instead of following a pointer */
        mm.add('(hover: none)', function () {
          g.to(stage.querySelectorAll('[data-depth]'), {
            y: function (i, el) { return -parseFloat(el.getAttribute('data-depth')) * 36; }, ease: 'none',
            scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: .6 }
          });
        });
        mm.add('(min-width: 1024px)', function () {
          g.to(stage, { yPercent: -6, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: .6 } });
        });
      }
    });

    /* refit when width changes (or a real height change: rotation) — ignores mobile URL-bar jitter */
    var lastW = window.innerWidth, lastH = window.innerHeight, timer;
    window.addEventListener('resize', function () {
      clearTimeout(timer);
      timer = setTimeout(function () {
        var w = window.innerWidth, h = window.innerHeight;
        var touch = matchMedia('(hover: none)').matches;
        if (w === lastW && (touch ? Math.abs(h - lastH) < 160 : h === lastH)) return;
        lastW = w; lastH = h; refit();
      }, 120);
    });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { refit(); });
    window.addEventListener('load', function () { syncHeader(); refit(); });
    document.addEventListener('bm:chrome-ready', function () { syncHeader(); refit(); });
  }

  /* wait for webfonts (max 700ms) so lines are split with the real font, then run */
  function boot() {
    var fonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    Promise.race([fonts, new Promise(function (r) { setTimeout(r, 700); })]).then(start);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
```

### 12.6 Integration notes (the things that break heroes in real pages)

- **Header loader:** add `data-site-header` to the injected header's root element. Once it's in the DOM, call `document.dispatchEvent(new Event('bm:chrome-ready'))`. The hero then re-reads `--hdr`, refits itself, and refreshes every ScrollTrigger.
- **Never put the hero inside an element that has `transform`, `filter`, `perspective` or `overflow:hidden`.** Those break `position:sticky`, ScrollTrigger pins and `100svh` sizing. Use `overflow-x:clip` on page wrappers, never `overflow-x:hidden`.
- **Don't set a fixed `height` on the hero.** It uses `min-height`, so the content can always win.
- **Breadcrumb:** the visible trail lives in the hero (`.bmx-crumb`), and the `BreadcrumbList` schema must mirror it (Section 11).
- **One H1 per page.** It's the hero `.bmx-h1`. Wrap the highlighted word(s) in `<span class="bmx-hl">` (lime). Use one highlight per H1, never more.
- **Hero copy length guide** (the fit system handles overflow, but these lengths look best): H1 6–12 words, italic sub ≤ 14 words, lead ≤ 45 words, 2 CTAs with labels of ≤ 4 words, a trust row of exactly 3 items. If the client's supplied copy is longer, **keep it verbatim** and let `--fit` handle it. Never cut content.

---

## 13. Hero Graphic Composition System (right-side, CSS/SVG only)

### 13.1 The brief (mandatory for every hero)

> Add professional, animated background graphics on the right side of the hero section — no images, only CSS/SVG-based visuals (gradients, shapes, particles, or abstract patterns) that relate to the page's content/niche. Hero content is on the left side — leave it untouched.
>
> Position the graphic composition centered within the right half of the hero section (not pushed to the far edge) — it should sit balanced in the middle of the available right-side space, with even breathing room on all sides.
> Make the graphics more detailed and rich — not empty/sparse. Add layered elements: a central UI/code mockup card, floating tags/labels (like "UX/UI", "Frontend", "Responsive"), small icons (cursor, code brackets, layout grid lines), connecting dotted lines between elements, floating dots/particles, and 1–2 glowing circular/ring accents in the background for depth. Combine 4–6 elements total so the composition feels full and intentional, not scattered or overcrowded.
> Add a subtle hero section background that matches the overall theme — slightly blurred, soft gradient or abstract feel, premium but simple and clean (not overdone or busy).
> Content on the left must remain fully clear and readable — no blur or overlay should affect the text/CTA visibility (proper contrast and z-index).
> Design should look like a high-budget, professional website — unique, modern, detailed, but still clean (avoid clutter or excessive effects).
> Make the right-side graphics interactive — respond to mouse movement/hover (e.g., parallax, subtle shape reactions) for an engaging feel.
> Keep animations smooth, polished, and subtle — impressive but not distracting, and glitch-free.
> Do NOT change the hero section's existing content, text, layout, or alignment on the left.
> Ensure the right-side graphic composition doesn't overlap or squeeze the left-side content.
> Fully responsive — adapts smoothly across desktop, tablet, and mobile without breaking layout (recenter/resize the composition, don't just crop it).
> Keep it lightweight and performant — no lag, even with blur, detail, and interactivity combined.
>
> **Goal:** a clean, premium hero section — a well-centered, detailed, interactive animated graphic composition on the right (not sparse or off-center), matching the theme, with fully intact, clearly visible content on the left. **Each page gets a different composition** that matches its niche (Section 14).

### 13.2 Anatomy — 6 foreground elements + 4 ambient layers

| # | Element | Class | Count | Depth (`data-depth`) | z | Role |
|---|---|---|---|---|---|---|
| 1 | Central mockup card | `.bmx-card` in `.bmx-node` | 1 | 0.40 | 3 | Tells the niche story; carries the signature loop |
| 2–4 | Floating chips/tags | `.bmx-chip` in `.bmx-float` | 3 | 0.75–0.95 | 4 | The service's 3 key words |
| 5 | Icon tile (lime) | `.bmx-tile` | 1 | 1.00 | 5 | One Lucide icon for the niche, overlapping the card's right edge |
| 6 | Metric card (light) | `.bmx-metric` | 1 | 0.70 | 5 | Gauge + one result number; overlaps the card's bottom-right corner |
| A | Glow + rings | `.bmx-glow`, `.bmx-ring--outer/inner/arc` | 1+3 | 0.15 | 1 | Depth; the arc ring slowly orbits |
| B | Dotted connectors | `svg.bmx-links` | 3 paths | 0.40 (same as card) | 2 | Card → node dots near each chip; dash flows; nodes ping |
| C | Particles | `.bmx-particles > i` | 12 | −0.35 (moves opposite) | 1 | Fine dust; deterministic positions |
| D | Hero background | `.bmx-hero__bg` | — | — | 0 | Blobs, masked grid, grain, cursor spotlight, readability scrim |

Element budget: **exactly 6 foreground elements.** If a page needs a 7th idea, swap it in for a chip; don't add it on top.

### 13.3 Coordinate system and safe area

- The stage is a **square** (`aspect-ratio:1`) with `container-type:inline-size`. Everything inside is positioned in **% of the stage** and sized in **`cqi`** (1cqi = 1% of the stage width). The whole composition therefore scales as one unit from 620px down to ~185px, and nothing is ever cropped.
- The connector SVG uses `viewBox="0 0 500 500"`. Stage % × 5 = SVG units. For example, the card's top edge at `--y:22%` sits at y=110.
- **Safe area:** keep every node between 3% and 97% on both axes. The hero clips at its edges, so anything outside that band gets cut off on phones.
- **Card footprint (all recipes):** `--x:17%; --y:22%; --w:66%`, `aspect-ratio:330/256`, so the card spans 17–83% horizontally and 22–73.2% vertically. Keeping this footprint identical across recipes means the connectors and chips always line up.
- Stage size: `min(100%, 620px, (100svh − header) × 0.8)` on desktop. When stacked: `min(76vw, 440px, 38svh) × --fit` on tablets and `min(86vw, 370px, 37svh) × --fit` on phones.

### 13.4 Transform ownership — the rule that prevents 90% of GSAP glitches

**Each property on each element has exactly one owner.** Never let CSS transitions and GSAP touch the same property on the same element, and never let two GSAP systems animate the same property.

| Element | Owner | Properties |
|---|---|---|
| `.bmx-node[data-depth]` | pointer parallax (desktop) **or** scroll drift (touch) | `x`, `y` |
| `.bmx-float` | intro (once) + float loop | intro: `scale`, `autoAlpha` · loop: `y` |
| `.bmx-card[data-tilt]` | intro + pointer tilt | intro: `yPercent`, `scale`, `autoAlpha` · tilt: `rotationX`, `rotationY` |
| `.bmx-stage` | desktop scroll | `yPercent` |
| `.bmx-chip`, `.bmx-btn` | CSS `:hover` | `transform` via CSS only. GSAP never touches it |
| `[data-bm-fx="magnetic"]` | engine | `x`, `y`. Put it on a **wrapper `<span>`**, never on a `.bmx-btn` that has a CSS hover transform |

Other glitch rules for the stage:
- **Never centre an element with `transform: translate(-50%,-50%)`** if GSAP animates it. GSAP bakes the -50% into pixels, and the element drifts on resize. Use `margin`, `inset`, or GSAP's own `xPercent/yPercent`.
- **Connectors end on a node dot**, not on the chip, because the chip floats on a different depth. A 4–8px gap between the dot and the chip reads as depth instead of misalignment.
- **No `backdrop-filter` on anything that moves**, and no animated `filter`/`box-shadow`. Fake the glass look with a semi-opaque gradient (`.bmx-chip`).
- **Loops must reset themselves** with explicit `.set()` values at the end of each cycle. Use `repeatRefresh` only for random values. Never use `Math.random()` for positions; use `BMHero.seeded()` so the layout is the same on every load.

### 13.5 Arrangements and variation axes (so no two pages match)

**Arrangement A** (default, as coded in 13.6): chips top-left, top-right, bottom-left; tile on the right edge; metric bottom-right.

**Arrangement B** (mirrored). Use it on alternate pages. The card node stays the same. Replace the other node styles and the three connector paths with:

| Node | Arrangement B style |
|---|---|
| Chip 1 | `left:auto; right:6%; top:10%` |
| Chip 2 | `--x:11%; --y:8%` |
| Chip 3 | `left:auto; right:4%; top:80%` |
| Icon tile | `--x:9.5%; --y:34%; --w:11.5%` |
| Metric | `--x:5%; --y:64%; --w:35%` |

```html
<path d="M350 110 C350 96 388 100 406 92"/><circle cx="406" cy="92" r="3.2"/><circle class="bmx-ping" cx="406" cy="92" r="3.2"/>
<path d="M150 110 C150 96 128 92 118 84"/><circle cx="118" cy="84" r="3.2"/><circle class="bmx-ping" cx="118" cy="84" r="3.2"/>
<path d="M380 366 C380 380 396 384 402 392"/><circle cx="402" cy="392" r="3.2"/><circle class="bmx-ping" cx="402" cy="392" r="3.2"/>
```

**Variation axes.** Change at least 3 per page: recipe/central card · arrangement A/B · chip words · tile icon · metric number and label · card microcopy (URL, query, names) · which chip gets the device icons · signature tempo (±20%) · `data-graphic` seed (changes particle drift).

### 13.6 Full hero markup (web-design recipe, arrangement A) — the scaffold for every page

Swap the `.bmx-card` contents, the chip words, the tile icon, the metric and `data-graphic` to make any other recipe from Section 14. Keep the rest identical.

```html
<section class="bmx-hero" data-hero>
  <div class="bmx-hero__bg" aria-hidden="true">
    <span class="bmx-hero__blob bmx-hero__blob--a"></span>
    <span class="bmx-hero__blob bmx-hero__blob--b"></span>
    <span class="bmx-hero__grid"></span>
    <span class="bmx-hero__grain"></span>
    <span class="bmx-hero__spot"></span>
  </div>
  <div class="bmx-hero__inner">
    <div class="bmx-hero__copy">
      <nav class="bmx-crumb" aria-label="breadcrumb" data-hi>
        <a href="https://www.brainminetech.com/">Home</a><span class="bmx-crumb__sep">/</span>
        <a href="https://www.brainminetech.com/services.html">Services</a><span class="bmx-crumb__sep">/</span>
        <span class="bmx-crumb__now">Website Design</span>
      </nav>
      <span class="bmx-badge" data-hi>Website Design Company in Pune</span>
      <h1 class="bmx-h1" data-hi>Websites that look sharp and <span class="bmx-hl">sell harder</span></h1>
      <p class="bmx-sub" data-hi>Designed, built and launched in weeks.</p>
      <p class="bmx-lead" data-hi>We plan, design and run it end to end, then report on the numbers that matter to your business: leads, sales and cost per result.</p>
      <div class="bmx-cta-row" data-hi>
        <a class="bmx-btn bmx-btn--primary" href="#" data-popup-trigger onclick="window.openModal && window.openModal(); return false;">Get a Free Audit</a>
        <a class="bmx-btn bmx-btn--ghost" href="#work">See Our Work</a>
      </div>
      <ul class="bmx-trust" data-hi>
        <li><b>250+</b><span>projects delivered</span></li>
        <li><b>4.9/5</b><span>client rating</span></li>
        <li><b>12 yrs</b><span>in business</span></li>
      </ul>
    </div>
    <div class="bmx-hero__vis" aria-hidden="true">
      <div class="bmx-stage" data-stage data-graphic="web-design">
        <div class="bmx-layer" data-depth="0.15" style="z-index:1">
          <span class="bmx-glow"></span>
          <span class="bmx-ring bmx-ring--outer"></span>
          <span class="bmx-ring bmx-ring--inner"></span>
          <span class="bmx-ring bmx-ring--arc"></span>
        </div>
        <div class="bmx-layer bmx-particles" data-depth="-0.35" style="z-index:1"><i style="--l:10%;--t:30%;--s:0.9%"></i><i style="--l:22%;--t:6%;--s:0.7%"></i><i style="--l:30%;--t:93%;--s:0.8%"></i><i style="--l:48%;--t:4%;--s:1.1%"></i><i style="--l:58%;--t:95%;--s:0.7%"></i><i style="--l:92%;--t:26%;--s:0.9%"></i><i style="--l:95%;--t:62%;--s:0.7%"></i><i style="--l:3%;--t:60%;--s:1.0%"></i><i style="--l:40%;--t:78%;--s:0.6%"></i><i style="--l:88%;--t:90%;--s:0.8%"></i><i style="--l:70%;--t:2%;--s:0.6%"></i><i style="--l:14%;--t:72%;--s:0.7%"></i></div>
        <div class="bmx-layer" data-depth="0.4" style="z-index:2">
          <svg class="bmx-links" viewBox="0 0 500 500">
            <path d="M150 110 C150 96 112 100 94 92"/><circle cx="94" cy="92" r="3.2"/><circle class="bmx-ping" cx="94" cy="92" r="3.2"/>
            <path d="M350 110 C350 96 372 92 382 84"/><circle cx="382" cy="84" r="3.2"/><circle class="bmx-ping" cx="382" cy="84" r="3.2"/>
            <path d="M120 366 C120 380 104 384 98 392"/><circle cx="98" cy="392" r="3.2"/><circle class="bmx-ping" cx="98" cy="392" r="3.2"/>
          </svg>
        </div>
        <div class="bmx-node" data-depth="0.4" style="--x:17%;--y:22%;--w:66%;--z:3">
          <div class="bmx-card" data-tilt>
          <div class="bmx-card__bar"><i></i><i></i><i></i><span class="bmx-card__url">yourbrand.com/launch</span></div>
          <div class="bmx-card__body">
            <span class="bmx-p bmx-wd-grid" style="--l:0;--t:0;--w:100%;--h:100%"></span>
            <span class="bmx-p bmx-wd-sk bmx-wd-sk--eyebrow" style="--l:7%;--t:9%;--w:16%;--h:4.4%"></span>
            <span class="bmx-p bmx-wd-sk bmx-wd-sk--h" style="--l:7%;--t:18%;--w:42%;--h:7.5%"></span>
            <span class="bmx-p bmx-wd-sk bmx-wd-sk--h" style="--l:7%;--t:28.5%;--w:30%;--h:7.5%"></span>
            <span class="bmx-p bmx-wd-sk bmx-wd-sk--p" style="--l:7%;--t:41%;--w:44%;--h:3%"></span>
            <span class="bmx-p bmx-wd-sk bmx-wd-sk--p" style="--l:7%;--t:47%;--w:36%;--h:3%"></span>
            <span class="bmx-p bmx-wd-cta" style="--l:7%;--t:56%;--w:21%;--h:9.5%">Get started<i class="bmx-wd-ripple"></i></span>
            <span class="bmx-p bmx-wd-media" style="--l:57%;--t:9%;--w:36%;--h:56.5%">
              <svg viewBox="0 0 119 127" preserveAspectRatio="none"><defs><linearGradient id="bmxWdA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#DAEE42" stop-opacity=".45"/><stop offset="1" stop-color="#DAEE42" stop-opacity="0"/></linearGradient></defs><path d="M0 99 L20 81 L40 89 L60 56 L79 64 L99 33 L119 38 L119 127 L0 127Z" fill="url(#bmxWdA)"/><path d="M0 99 L20 81 L40 89 L60 56 L79 64 L99 33 L119 38" fill="none" stroke="#DAEE42" stroke-width="2"/></svg>
            </span>
            <span class="bmx-p bmx-wd-tiles" style="--l:5.5%;--t:73%;--w:89%;--h:19%"><b class="bmx-wd-hl"></b><i></i><i></i><i></i></span>
            <span class="bmx-p bmx-cur-track" style="--l:0;--t:0;--w:100%;--h:100%"><svg class="bmx-cur" viewBox="0 0 24 24"><path d="M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z"/></svg></span>
          </div>
          </div>
        </div>
        <div class="bmx-node" data-depth="0.85" style="--x:6%;--y:10%;--z:4"><div class="bmx-float" data-float="7"><span class="bmx-chip"><i class="bmx-chip__dot"></i>UX/UI</span></div></div>
        <div class="bmx-node" data-depth="0.95" style="--x:66%;--y:8%;--z:4"><div class="bmx-float" data-float="9"><span class="bmx-chip"><i class="bmx-chip__dot"></i>Frontend</span></div></div>
        <div class="bmx-node" data-depth="0.75" style="--x:4%;--y:80%;--z:4"><div class="bmx-float" data-float="6"><span class="bmx-chip"><i class="bmx-chip__dot"></i>Responsive<span class="bmx-chip__devs"><svg viewBox="0 0 24 24"><rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8M12 17v4"/></svg><svg viewBox="0 0 24 24"><rect width="16" height="20" x="4" y="2" rx="2"/><path d="M12 18h.01"/></svg><svg viewBox="0 0 24 24"><rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/></svg></span></span></div></div>
        <div class="bmx-node" data-depth="1" style="--x:79%;--y:34%;--w:11.5%;--z:5"><div class="bmx-float" data-float="8"><span class="bmx-tile"><svg viewBox="0 0 24 24"><path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/></svg></span></div></div>
        <div class="bmx-node" data-depth="0.7" style="--x:60%;--y:64%;--w:35%;--z:5"><div class="bmx-float" data-float="6">
          <div class="bmx-metric">
            <svg class="bmx-gauge" viewBox="0 0 40 40"><circle class="bmx-gauge__bg" cx="20" cy="20" r="16"/><circle class="bmx-gauge__val" cx="20" cy="20" r="16" pathLength="100" data-val="98" style="--off:2"/></svg>
            <div><b class="bmx-metric__num" data-count="98" data-pre="" data-suf="">98</b><span class="bmx-metric__lbl">Performance</span></div>
          </div>
        </div></div>
      </div>
    </div>
  </div>
</section>
```

### 13.7 Background layer spec (already in 13.6/12.4)

- Base: `linear-gradient(180deg,#191C1D,#2E3132)`. Same as every dark Brainmine section.
- Two pre-blurred radial blobs (lime top-right at 15%, deep green bottom-left at 22%). They are *gradients*, not `filter:blur`, so they cost nothing to animate.
- A 64px hairline grid at 4% white, masked to fade out around the stage area.
- SVG grain at 6% (`mix-blend-mode:overlay`). This is what makes it read "premium", not "flat template".
- A cursor spotlight (640px radial gradient moved with `transform` only).
- **Readability scrim:** a left-to-right dark fade on desktop (top-to-bottom when stacked) that sits under the copy. The copy column is always `z-index:3`, above everything, and has no blur, no overlay and no transform after the intro.

### 13.8 Performance budget (hero)

- ≤ 45 animated nodes in total. Only `transform`, `opacity`, `clip-path` and `stroke-dashoffset` are animated.
- All loops pause when the hero leaves the viewport (`watch()` in 12.5), so the hero costs nothing while the user reads the page below.
- Pointer parallax uses `gsap.quickTo` (one tween per property, reused). There's no `getBoundingClientRect` call in `pointermove` except after a scroll or resize.
- Touch devices get no pointer listeners. The depth layers drift gently on scroll instead.
- `prefers-reduced-motion`: everything is shown in its final state, with no loops and no parallax.

---

## 14. Per-Page Hero Recipes (different graphics for different pages)

### 14.1 Six coded recipes (tested). Pick by niche, then customise per 13.5.

Each recipe = `data-graphic` value + `.bmx-card` contents + chips + tile icon + metric. The CSS is in 12.4 and the motion is in 14.2.

| `data-graphic` | Use for | Chips | Tile (Lucide) | Metric (gauge %, number, label) | Signature loop |
|---|---|---|---|---|---|
| `web-design` | Web design, web dev, landing pages, UI/UX, WordPress | UX/UI · Frontend · Responsive (+device icons) | `code-xml` | 98 · "98" · Performance | Skeleton builds; cursor clicks the CTA; ripple; layout grid flashes; headline bars re-flow; lime highlight hops across tiles |
| `seo` | SEO, technical SEO, e-com SEO, ASO | Keywords · Backlinks · Technical SEO | `search` | 86 · "+312%" · Organic traffic | Your result climbs #4 → #3 → #2 → #1; rank pill pops each step; resets with a fade |
| `ads` | Google Ads, PPC, Meta/LinkedIn/YouTube ads, media buying, programmatic | Search Ads · Retargeting · Smart Bidding | `target` | 72 · "−38%" · Cost per lead | Bars re-bid (random heights); trend line draws; ROAS ticks 4.8x → 5.2x → 4.6x → 5.6x |
| `chat` | WhatsApp, SMS/RCS, chatbots, email, social DMs | Broadcasts · Chatbot · Catalog | `message-circle` | 98 · "98%" · Open rate | First exchange stays; ticks turn lime; typing dots; reply; catalog card pops; second ticks; resets |
| `local` | Local SEO, Google Business Profile, every city/location page, ORM | Map Pack · Reviews · Near me | `map-pin` | 96 · "4.9" · Average rating | Pin drops with a bounce; radar rings ping; rival pins dim; listing card shows "Top 3" |
| `ai` | ChatGPT ads, AI SEO/AEO/GEO, AI services, automation | Prompt Ads · Intent Match · AI Answers | `sparkles` | 92 · "92%" · Intent match | Prompt types in (steps ease); answer lines stream; "Sponsored" card slides in; CTA pulses; answer re-streams |

**Card contents for the other five recipes.** Each goes inside `<div class="bmx-card" data-tilt>…</div>` in place of the web-design card:

`data-graphic="seo"`
```html
<div class="bmx-card__bar"><span class="bmx-seo-q"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>best seo company in pune<i class="bmx-caret"></i></span></div>
<div class="bmx-card__body">
  <div class="bmx-p" style="--l:5%;--t:5%;--w:90%;--h:68%">
    <div class="bmx-seo-row"><div class="bmx-seo-in"><i class="bmx-seo-fav"></i><span class="bmx-seo-lines"><i></i><i></i></span></div></div>
    <div class="bmx-seo-row"><div class="bmx-seo-in"><i class="bmx-seo-fav"></i><span class="bmx-seo-lines"><i></i><i></i></span></div></div>
    <div class="bmx-seo-row"><div class="bmx-seo-in"><i class="bmx-seo-fav"></i><span class="bmx-seo-lines"><i></i><i></i></span></div></div>
    <div class="bmx-seo-row is-mine"><div class="bmx-seo-in"><i class="bmx-seo-fav"></i><span class="bmx-seo-lines"><span class="bmx-seo-title">Your Brand: SEO that ranks</span><span class="bmx-seo-url">yourbrand.com</span></span><b class="bmx-seo-rank">#4</b></div></div>
  </div>
  <div class="bmx-p bmx-seo-stats" style="--l:5%;--t:77%;--w:90%;--h:18%"><span><b>7.4%</b>CTR</span><span><b>+312%</b>Clicks</span><span><b>48k</b>Impressions</span></div>
</div>
```

`data-graphic="ads"`
```html
<div class="bmx-card__bar"><i></i><i></i><i></i><span class="bmx-card__url">Campaign · Search</span><span class="bmx-live"><i></i>Live</span></div>
<div class="bmx-card__body">
  <div class="bmx-p bmx-ads-kpis" style="--l:6%;--t:7%;--w:88%;--h:20%"><span>ROAS<b data-roas>4.8x</b></span><span>Avg. CPC<b>₹12.4</b></span><span>Conversions<b>1,284</b></span></div>
  <div class="bmx-p bmx-ads-chart" style="--l:6%;--t:34%;--w:88%;--h:58%">
    <div class="bmx-ads-bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
    <svg class="bmx-ads-line" viewBox="0 0 290 130" preserveAspectRatio="none"><path pathLength="1" d="M6 91 L41 81 L75 86 L110 62 L145 68 L180 44 L215 49 L249 26 L284 18"/></svg>
  </div>
</div>
```

`data-graphic="chat"`
```html
<div class="bmx-card__bar"><span class="bmx-wa-av">B</span><span class="bmx-wa-name">Your Brand Store<small>online</small></span><span class="bmx-live"><i></i>Verified</span></div>
<div class="bmx-card__body bmx-wa-chat">
  <div class="bmx-wa-b is-in">Hi! Is the summer sale still on?</div>
  <div class="bmx-wa-b is-out">Yes, 30% off till Sunday. Want the catalog?<svg class="bmx-wa-ticks" viewBox="0 0 24 24"><path d="M18 6 7 17l-5-5"/><path d="m22 10-7.5 7.5L13 16"/></svg></div>
  <div class="bmx-wa-stack"><div class="bmx-wa-typing"><i></i><i></i><i></i></div><div class="bmx-wa-b is-in">Yes please!</div></div>
  <div class="bmx-wa-b is-out"><span class="bmx-wa-prod"><i class="bmx-wa-thumb"></i><span><b>Summer Catalog</b>24 items · from ₹499</span></span><svg class="bmx-wa-ticks" viewBox="0 0 24 24"><path d="M18 6 7 17l-5-5"/><path d="m22 10-7.5 7.5L13 16"/></svg></div>
</div>
```

`data-graphic="local"` (for a city page, change the query to "<service> near me" or "<service> in <city>" and the listing name to the client)
```html
<div class="bmx-card__bar"><span class="bmx-seo-q"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>dentist near me<i class="bmx-caret"></i></span></div>
<div class="bmx-card__body">
  <svg class="bmx-map-svg" viewBox="0 0 330 225" preserveAspectRatio="xMidYMid slice">
    <rect width="330" height="225" fill="#1f2324"/>
    <rect x="196" y="16" width="96" height="62" rx="8" fill="rgba(0,125,77,.22)"/>
    <g fill="rgba(255,255,255,.035)"><rect x="12" y="12" width="120" height="70" rx="6"/><rect x="12" y="108" width="54" height="60" rx="6"/><rect x="170" y="110" width="78" height="44" rx="6"/><rect x="272" y="104" width="50" height="110" rx="6"/><rect x="80" y="178" width="66" height="40" rx="6"/></g>
    <path d="M-10 168 C 80 132, 160 208, 340 150" stroke="rgba(0,125,77,.45)" stroke-width="10" fill="none"/>
    <g stroke="rgba(255,255,255,.12)" fill="none"><path d="M0 95 H330" stroke-width="6"/><path d="M150 0 V225" stroke-width="6"/><path d="M0 24 L330 214" stroke-width="3"/><path d="M262 0 V225" stroke-width="3"/></g>
    <circle cx="150" cy="95" r="80" fill="rgba(218,238,66,.05)" stroke="rgba(218,238,66,.28)" stroke-dasharray="3 5"/>
    <circle class="bmx-map-ring" cx="150" cy="95" r="80" fill="none" stroke="#DAEE42" stroke-width="1.5"/>
    <circle class="bmx-map-ring" cx="150" cy="95" r="80" fill="none" stroke="#DAEE42" stroke-width="1.5"/>
    <g fill="#9aa0a2"><circle class="bmx-map-rival" cx="70" cy="58" r="4.5"/><circle class="bmx-map-rival" cx="232" cy="132" r="4.5"/><circle class="bmx-map-rival" cx="96" cy="140" r="4.5"/><circle class="bmx-map-rival" cx="210" cy="60" r="4.5"/><circle class="bmx-map-rival" cx="300" cy="186" r="4.5"/></g>
  </svg>
  <span class="bmx-p bmx-map-shadow" style="--l:42.95%;--t:41.1%;--w:5%;--h:2.2%"></span>
  <span class="bmx-p bmx-map-pin" style="--l:40.9%;--t:30%;--w:9%;--h:auto"><svg viewBox="0 0 24 24"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3" fill="#1A1E00"/></svg></span>
  <div class="bmx-p bmx-map-list" style="--l:5%;--t:70%;--w:56%;--h:auto"><div class="bmx-map-meta"><b>Your Clinic</b><span>4.9 <svg class="bmx-star" viewBox="0 0 24 24"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/></svg> · Open now</span></div><em class="bmx-map-top">Top 3</em></div>
</div>
```

`data-graphic="ai"`
```html
<div class="bmx-card__bar"><i></i><i></i><i></i><span class="bmx-card__url">Assistant · Sponsored results</span></div>
<div class="bmx-card__body bmx-ai-body">
  <div class="bmx-ai-q"><span>Best CRM for a 20-person sales team?</span></div>
  <div class="bmx-ai-a"><span class="bmx-ai-av"><svg viewBox="0 0 24 24"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/></svg></span><span class="bmx-ai-lines"><i></i><i></i><i></i><i></i></span></div>
  <div class="bmx-ai-ad"><span><small>Sponsored</small><b>YourBrand CRM, built for growing teams</b></span><em>Try free</em></div>
</div>
```

Metric markup. Set `data-val` (gauge %), `style="--off:{100−val}"` (the no-JS fallback), and `data-count`/`data-pre`/`data-suf`:
```html
<svg class="bmx-gauge" viewBox="0 0 40 40"><circle class="bmx-gauge__bg" cx="20" cy="20" r="16"/><circle class="bmx-gauge__val" cx="20" cy="20" r="16" pathLength="100" data-val="86" style="--off:14"/></svg>
<div><b class="bmx-metric__num" data-count="312" data-pre="+" data-suf="%">+312%</b><span class="bmx-metric__lbl">Organic traffic</span></div>
```

Lucide inner markup for the tiles used above (`viewBox="0 0 24 24"`; the CSS sets the stroke):

| Icon | Inner SVG |
|---|---|
| code-xml | `<path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/>` |
| search | `<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>` |
| target | `<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>` |
| message-circle | `<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>` |
| map-pin | `<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>` |
| sparkles | `<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/>` |

For any other icon, copy the inner markup from `lucide-static@0.460.0`. The icon must match the meaning of its label, and must not repeat inside the same section.

### 14.2 Signature motions (paste verbatim after the Hero JS)

```js
/*! Brainmine Hero v3 — signature motions. One per page niche; each returns a self-resetting loop. */
(function () {
  'use strict';
  var S = (window.BMHero = window.BMHero || {}).signatures = window.BMHero.signatures || {};

  /* web-design: skeleton builds, cursor clicks the CTA, layout grid flashes, highlight hops tiles */
  S['web-design'] = {
    intro: function (stage, g, tl) {
      tl.fromTo(stage.querySelectorAll('.bmx-wd-sk'), { scaleX: 0 }, { scaleX: 1, duration: .7, ease: 'power3.inOut', stagger: .07 }, .6)
        .fromTo(stage.querySelectorAll('.bmx-wd-cta, .bmx-wd-media, .bmx-wd-tiles'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: .6, stagger: .08 }, .9);
    },
    loop: function (stage, g) {
      var q = g.utils.selector(stage);
      var track = q('.bmx-cur-track')[0], cta = q('.bmx-wd-cta')[0], hl = q('.bmx-wd-hl')[0];
      g.set(track, { xPercent: 80, yPercent: 84 });
      var tl = g.timeline({ repeat: -1, repeatDelay: .4, defaults: { ease: 'power2.inOut' } });
      tl.to(track, { xPercent: 14, yPercent: 58, duration: 1.3 }, .6)
        .to(cta, { scale: .92, duration: .12, ease: 'power1.in' })
        .to(cta, { scale: 1, duration: .5, ease: 'back.out(3)' })
        .fromTo(q('.bmx-wd-ripple'), { scale: 1, opacity: .9 }, { scale: 1.7, opacity: 0, duration: .7, ease: 'power2.out' }, '<')
        .to(q('.bmx-wd-grid'), { opacity: 1, duration: .35 }, '<')
        .to(q('.bmx-wd-sk--h'), { scaleX: .72, duration: .45, stagger: .08 }, '<.15')
        .to(q('.bmx-wd-sk--h'), { scaleX: 1, duration: .6, stagger: .08, ease: 'power3.out' })
        .to(q('.bmx-wd-grid'), { opacity: 0, duration: .5 }, '+=.3')
        .to(track, { xPercent: 50, yPercent: 80, duration: 1.1 }, '<')
        .to(hl, { xPercent: 100, duration: .55, ease: 'power3.inOut' })
        .to(track, { xPercent: 82, duration: .9 }, '+=.2')
        .to(hl, { xPercent: 200, duration: .55, ease: 'power3.inOut' })
        .to(hl, { xPercent: 0, duration: .8, ease: 'power3.inOut' }, '+=.8')
        .to(track, { xPercent: 80, yPercent: 84, duration: .8 }, '<');
      return tl;
    }
  };

  /* seo: your result climbs #4 -> #1, rank badge pops on each step */
  S['seo'] = {
    intro: function (stage, g, tl) {
      var rows = [].slice.call(stage.querySelectorAll('.bmx-seo-row')), mine = stage.querySelector('.bmx-seo-row.is-mine');
      var order = rows.filter(function (r) { return r !== mine; }).concat([mine]);
      g.set(order, { yPercent: function (i) { return i * 100; } });
      tl.fromTo(order, { autoAlpha: 0, x: -12 }, { autoAlpha: 1, x: 0, duration: .5, stagger: .08 }, .8);
    },
    loop: function (stage, g) {
      var q = g.utils.selector(stage);
      var rows = q('.bmx-seo-row'), mine = q('.bmx-seo-row.is-mine')[0], rank = q('.bmx-seo-rank')[0];
      var start = rows.filter(function (r) { return r !== mine; }).concat([mine]);
      var order = start.slice();
      g.set(start, { yPercent: function (i) { return i * 100; } });
      function setRank(n) { rank.textContent = '#' + n; }
      var tl = g.timeline({ repeat: -1, defaults: { duration: .75, ease: 'power3.inOut' } });
      tl.call(setRank, [4], 0).to({}, { duration: 1 });
      for (var s = 3; s > 0; s--) {
        var up = order[s - 1];
        tl.to(mine, { yPercent: (s - 1) * 100 }, '+=0.6')
          .to(up, { yPercent: s * 100 }, '<')
          .call(setRank, [s], '<.35')
          .fromTo(rank, { scale: 1.35 }, { scale: 1, duration: .45, ease: 'back.out(3)' }, '<');
        order[s - 1] = mine; order[s] = up;
      }
      tl.to(rows, { autoAlpha: 0, duration: .35, stagger: .04 }, '+=1.8')
        .set(start, { yPercent: function (i) { return i * 100; } })
        .call(setRank, [4])
        .to(rows, { autoAlpha: 1, duration: .4, stagger: .05 });
      return tl;
    }
  };

  /* ads: bars re-bid, trend line draws, ROAS ticks between realistic values */
  S['ads'] = {
    intro: function (stage, g, tl) {
      tl.fromTo(stage.querySelectorAll('.bmx-ads-bars i'), { scaleY: 0 }, { scaleY: function (i) { return [.45, .62, .38, .74, .55, .82, .6, .9, .7][i % 9]; }, duration: .9, ease: 'power3.out', stagger: .05 }, .7)
        .fromTo(stage.querySelectorAll('.bmx-ads-line path'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.4, ease: 'power2.inOut' }, .9);
    },
    loop: function (stage, g) {
      var q = g.utils.selector(stage), roas = q('[data-roas]')[0];
      var bars = g.to(q('.bmx-ads-bars i'), { scaleY: 'random(0.3, 0.95)', duration: 1.1, ease: 'power2.inOut', repeat: -1, repeatRefresh: true, repeatDelay: 1.2, stagger: .06 });
      var o = { v: 4.8 }, tl = g.timeline({ repeat: -1 });
      [5.2, 4.6, 5.6, 4.8].forEach(function (v) {
        tl.to(o, { v: v, duration: 1, ease: 'power2.inOut', onUpdate: function () { roas.textContent = o.v.toFixed(1) + 'x'; } }, '+=1.6');
      });
      return [tl, bars];
    }
  };

  /* whatsapp / chat: first exchange stays on screen; reply, typing, catalog card and ticks loop */
  S['chat'] = {
    intro: function (stage, g, tl) {
      var b = stage.querySelectorAll('.bmx-wa-b');
      g.set([b[2], b[3], stage.querySelector('.bmx-wa-typing')], { autoAlpha: 0 });
      tl.fromTo([b[0], b[1]], { autoAlpha: 0, scale: .85 }, { autoAlpha: 1, scale: 1, duration: .5, ease: 'back.out(1.8)', stagger: .35 }, .9);
    },
    loop: function (stage, g) {
      var q = g.utils.selector(stage);
      var b = q('.bmx-wa-b'), typing = q('.bmx-wa-typing')[0], dots = q('.bmx-wa-typing i'), ticks = q('.bmx-wa-ticks');
      var later = [b[2], b[3]];
      g.set(later, { autoAlpha: 0, scale: .85 });
      g.set(typing, { autoAlpha: 0 });
      var pop = { autoAlpha: 1, scale: 1, duration: .45, ease: 'back.out(1.8)' };
      var tl = g.timeline({ repeat: -1 });
      tl.to(ticks[0], { stroke: '#DAEE42', duration: .3 }, .5)
        .to(typing, { autoAlpha: 1, duration: .25 }, '+=.3')
        .to(dots, { y: -4, duration: .3, ease: 'sine.inOut', stagger: { each: .12, repeat: 3, yoyo: true } }, '<')
        .to(typing, { autoAlpha: 0, duration: .2 })
        .to(b[2], pop, '<')
        .to(b[3], pop, '+=.6')
        .to(ticks[1], { stroke: '#DAEE42', duration: .3 }, '+=.5')
        .to(later, { autoAlpha: 0, scale: .9, duration: .4, stagger: .05 }, '+=2.4')
        .set(ticks, { stroke: 'rgba(255,255,255,.45)' });
      return tl;
    }
  };

  /* local: pin drops, radar pings, rivals dim, listing card rises with "Top 3" */
  S['local'] = {
    intro: function (stage, g, tl) {
      tl.fromTo(stage.querySelector('.bmx-map-pin'), { yPercent: -160, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 1, ease: 'bounce.out' }, .8)
        .fromTo(stage.querySelector('.bmx-map-shadow'), { scale: .2, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 1, ease: 'bounce.out' }, '<')
        .fromTo(stage.querySelector('.bmx-map-list'), { autoAlpha: 0, yPercent: 40 }, { autoAlpha: 1, yPercent: 0, duration: .7 }, 1.4);
    },
    loop: function (stage, g) {
      var q = g.utils.selector(stage);
      var rings = q('.bmx-map-ring'), rivals = q('.bmx-map-rival');
      var tl = g.timeline({ repeat: -1 });
      rings.forEach(function (r, i) {
        tl.fromTo(r, { scale: .2, opacity: .9, transformOrigin: '50% 50%' }, { scale: 1, opacity: 0, duration: 2.4, ease: 'power1.out' }, i * .8);
      });
      tl.to(rivals, { opacity: .25, duration: .6, stagger: .1 }, .4)
        .to(rivals, { opacity: .8, duration: .6, stagger: .1 }, 2.2)
        .to(q('.bmx-map-pin'), { yPercent: -14, duration: .25, ease: 'power2.out' }, 2.4)
        .to(q('.bmx-map-pin'), { yPercent: 0, duration: .5, ease: 'bounce.out' });
      return tl;
    }
  };

  /* ai / chatgpt ads: prompt types once in the intro; answer streams and the sponsored card loops */
  S['ai'] = {
    intro: function (stage, g, tl) {
      var prompt = stage.querySelector('.bmx-ai-q span'), n = (prompt.textContent || '').length || 30;
      g.set(stage.querySelectorAll('.bmx-ai-lines i'), { scaleX: 0 });
      g.set(stage.querySelector('.bmx-ai-ad'), { autoAlpha: 0, y: 12 });
      tl.fromTo(prompt, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: n * .035, ease: 'steps(' + n + ')' }, .9);
    },
    loop: function (stage, g) {
      var q = g.utils.selector(stage);
      var lines = q('.bmx-ai-lines i'), ad = q('.bmx-ai-ad')[0], av = q('.bmx-ai-av svg')[0];
      var tl = g.timeline({ repeat: -1 });
      tl.to(av, { rotation: 180, duration: .8, ease: 'power2.inOut', transformOrigin: '50% 50%' }, .3)
        .to(lines, { scaleX: function (i) { return [1, .86, .94, .6][i % 4]; }, duration: .5, ease: 'power2.out', stagger: .22 }, '<.2')
        .to(ad, { autoAlpha: 1, y: 0, duration: .6, ease: 'power3.out' }, '+=.2')
        .to(q('.bmx-ai-ad em'), { scale: 1.08, duration: .25, yoyo: true, repeat: 1, ease: 'power1.inOut' }, '+=.5')
        .to(lines, { scaleX: 0, duration: .45, ease: 'power2.in', stagger: .05 }, '+=2.4')
        .to(ad, { autoAlpha: 0, y: 12, duration: .4 }, '<')
        .set(av, { rotation: 0 });
      return tl;
    }
  };
})();
```

### 14.3 Recipe catalogue — 40 niches mapped to a composition

Start from the **base** recipe's markup and signature, then change the card internals and the loop as described. Keep the footprint, the scaffold and the transform-ownership rules.

| # | Page / niche | Base | Central card shows | Chips | Tile | Metric | Signature twist |
|---|---|---|---|---|---|---|---|
| 1 | Website design | web-design | Browser + page skeleton | UX/UI · Frontend · Responsive | code-xml | 98 Performance | As coded |
| 2 | Web development / custom software | web-design | Code editor: line numbers, coloured code bars | React · APIs · Cloud | terminal | 99.9% Uptime | Code lines build with `scaleX`; a "Build passed" toast slides in |
| 3 | E-commerce website | web-design | Product grid (2×2) + cart badge | Checkout · Payments · Inventory | shopping-cart | +64% Conversion | Highlight hops products; cart count ticks up |
| 4 | WordPress / CMS | web-design | Editor with block outlines | Gutenberg · Plugins · Speed | layout-template | 0.9s LCP | Blocks drag into place (`yPercent` swaps) |
| 5 | UI/UX design | web-design | Wireframe ↔ hi-fi toggle | Wireframes · Prototypes · Design system | pen-tool | +41% Task success | Grid overlay on → grey boxes fill with lime/ink |
| 6 | Mobile app development | web-design | Two phone screens inside the card | iOS · Android · Flutter | smartphone | 4.8 Store rating | Screens slide by `yPercent`; tab indicator moves |
| 7 | Landing page design | web-design | Hero + form card | A/B tests · Forms · Speed | mouse-pointer-click | 3.2x Leads | Cursor fills the form fields; "Submitted" tick |
| 8 | SEO services | seo | SERP with your row | Keywords · Backlinks · Technical SEO | search | +312% Organic | As coded |
| 9 | Technical SEO | seo | Audit checklist | Core Web Vitals · Schema · Indexing | gauge | 100 Health score | Items tick in sequence; error count drops to 0 |
| 10 | E-commerce SEO | seo | SERP with rich results (stars, price) | Rich results · Category pages · Feeds | tag | +190% Revenue | Stars fill on your row as it climbs |
| 11 | AI SEO / AEO / GEO | ai | AI answer citing yourbrand.com | AI Overviews · Citations · Entities | sparkles | 5x AI mentions | Your citation pill pulses lime as the answer streams |
| 12 | Content marketing | web-design | Document with headings writing | Blogs · Case studies · Briefs | pen-line | +180% Organic | Paragraph bars type in; heading gets a `mark` sweep |
| 13 | Local SEO | local | Map + pin + listing | Map Pack · Reviews · Near me | map-pin | 4.9 Rating | As coded |
| 14 | City / location page | local | Map with "<service> in <city>" | <City> · Map Pack · Near me | navigation | Top 3 in <city> | Rings ping from the city centre; area labels fade in |
| 15 | Google Business Profile | local | Profile card: posts, calls, directions | Posts · Calls · Q&A | store | +220% Calls | Call/direction counters tick |
| 16 | Online reputation management | local | Review stack with stars | Reviews · Replies · Monitoring | star | 4.8 Avg rating | Star rows fill; a negative review fades and is replaced |
| 17 | Google Ads / PPC | ads | Campaign dashboard | Search Ads · Retargeting · Smart Bidding | target | −38% CPL | As coded |
| 18 | Meta (Facebook/Instagram) ads | ads | Ad creative + audience rings | Reels · Lookalikes · Pixel | megaphone | −38% CPA | Creatives A/B swap; the winner gets a lime border |
| 19 | LinkedIn / B2B ads | ads | Lead-gen form card | ABM · Lead forms · Job titles | briefcase | ₹420 CPL | Form fields fill; the lead count ticks |
| 20 | YouTube / video ads | ads | Player + timeline + "Skip" | In-stream · Shorts · View rate | play | 62% View rate | Playhead moves; skip button counts down |
| 21 | Media buying | ads | Channel-mix donut | TV · OTT · Digital | chart-pie | ₹2.1Cr Managed | Donut segments rotate to a new mix (`strokeDashoffset`) |
| 22 | Programmatic advertising | ads | Auction rows with bids | RTB · DSP · Audiences | cpu | 12ms Bid time | Bid bars race; the top bar gets a "Won" badge |
| 23 | ChatGPT ads | ai | Prompt + answer + Sponsored | Prompt Ads · Intent Match · AI Answers | sparkles | 92% Intent | As coded |
| 24 | Marketing automation / CRM | ai | Workflow nodes + connectors | Workflows · Lead scoring · CRM | workflow | 12h Saved/week | Packets travel along node links (`strokeDashoffset`) |
| 25 | Social media marketing | chat | Post card + likes + comments | Instagram · LinkedIn · Calendar | heart | +230% Reach | Likes count up; comments pop |
| 26 | Influencer marketing | chat | Creator profile cards | Creators · UGC · Campaigns | users | 3.1M Reach | Cards fan out (`rotation` ±6) and the top one flips |
| 27 | WhatsApp marketing | chat | Business chat | Broadcasts · Chatbot · Catalog | message-circle | 98% Open rate | As coded |
| 28 | Email marketing | chat | Inbox list | Automation · Segments · Templates | mail | 48% Open rate | Your email slides to the top; an "Opened" tag appears |
| 29 | SMS / RCS marketing | chat | Rich message card | Bulk SMS · RCS · DLT | message-square | 98% Delivery | Delivery ticks; the carousel card swipes |
| 30 | Branding / logo design | web-design | Logo construction grid + swatches | Identity · Typography · Guidelines | palette | 120+ Brands | Circles/lines draw (`draw`); swatches pop |
| 31 | Graphic design / creatives | web-design | Artboards | Social creatives · Print · Ads | shapes | 48h Turnaround | Shapes snap to the grid |
| 32 | Video production / animation | ads | Edit timeline with clips | Explainers · Reels · Motion | clapperboard | 2.4M Views | Clips slide in; playhead scrubs |
| 33 | Analytics / GA4 / GTM | ads | Dashboard + event list | GA4 · GTM · Dashboards | chart-line | 100% Events tracked | Line draws; event rows tick green |
| 34 | CRO | web-design | Funnel bars | Heatmaps · A/B tests · UX fixes | funnel | +38% CVR | Funnel bars widen (`scaleX`) |
| 35 | App store optimisation | seo | Store search results | Keywords · Screenshots · Ratings | smartphone | #3 Category | Your app climbs (the seo loop) |
| 36 | Digital marketing (umbrella) / home | ads | Growth card with channel tiles orbiting | SEO · Ads · Social | rocket | +312% Leads | Channel tiles on an `orbit` loop with keep-upright |
| 37 | Portfolio / case study | web-design | Before/after card | <Industry> · <Service> · <Result> | briefcase | the case result | Divider sweeps before → after |
| 38 | About / company | local | Office map + team avatars | Since 20XX · <City> · <City> | building-2 | 250+ Projects | Avatars pop around the office pin |
| 39 | Contact | chat | Contact form card | Call · WhatsApp · Email | phone | < 2h Reply | Fields fill; a "Message sent" toast appears |
| 40 | Careers | web-design | Job cards | Remote · Growth · Learning | graduation-cap | 40+ Team | Job cards stack/shuffle |

### 14.4 Writing a new recipe (checklist)

1. Copy the 13.6 scaffold. Set a new `data-graphic="your-key"`.
2. Build the card body with **absolute % boxes** (`.bmx-p` with `--l --t --w --h`) and `cqi` font sizes. Never use px inside the stage.
3. Use realistic microcopy (₹ prices, specific % and counts, real-sounding queries) and **never lorem ipsum**. The card is `aria-hidden`, so it doesn't affect SEO.
4. Add `S['your-key'] = { intro(stage,g,tl){…}, loop(stage,g){ return tl; } }`:
   - `intro` adds to the shared timeline at a time ≥ 0.6s and sets any initial hidden states with `g.set` (so nothing flashes before the loop starts).
   - `loop` returns a `repeat:-1` timeline (or an array of them) that **ends exactly in its starting state**, using `.set()` for hard resets. Cycle length: 5–9s.
   - Animate only transform, opacity, clip-path and stroke-dashoffset. For counters, tween a plain object and write `textContent` in `onUpdate`.
   - Keep the card looking **populated at every frame**, so it never goes empty between cycles.
5. Test at 1440×900, 768×1024 and 390×844 (Section 19).

---

## 15. GSAP — Setup and the Glitch-Free Rules

### 15.1 Scripts (end of `<body>`, in this order)

GSAP 3.13 made every plugin free (SplitText, ScrambleText, MorphSVG, DrawSVG…). The engine only needs the four below.

```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/ScrollTrigger.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/SplitText.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/ScrambleTextPlugin.min.js"></script>
<!-- then, inline: Motion Engine (15.3) → Hero JS (12.5) → Hero signatures (14.2) -->
```

### 15.2 The 25 rules (each one prevents a real, common glitch)

1. **Animate only `transform`, `opacity`, `clip-path`, `stroke-dashoffset`** (plus a CSS variable for `mark`). Never animate `width/height/top/left/margin/padding/box-shadow/filter` on large elements.
2. **Hide-before-reveal without FOUC:** the `bm-js` class (12.3) hides `[data-bm]` targets in CSS, and GSAP reveals them with `autoAlpha`. If GSAP never loads, the class is removed after 3s and the content shows.
3. **Always `fromTo`** for entrances, so the start and end states are explicit and survive `ScrollTrigger.refresh()`.
4. **Entrances use `once:true`.** Content that has appeared never disappears again when the user scrolls back up, so it can't flicker.
5. **One owner per property per element** (13.4). CSS `:hover` transforms and GSAP transforms never share an element. Use a wrapper.
6. **Never centre with `translate(-50%,-50%)`** on GSAP-animated elements. Use inset/margins or `xPercent/yPercent`.
7. **`gsap.matchMedia()` for anything that differs by breakpoint** (pins, pointer effects). It reverts cleanly when you cross a breakpoint, so no stale pins or transforms are left behind.
8. **Pins are desktop-only** (`min-width:1024px`). Below that, the CSS fallback (native swipe, sticky stack or static panels) takes over.
9. **No `overflow:hidden` or `transform` on any ancestor of a pinned or sticky element.** Use `overflow:clip`.
10. **Refresh after the layout settles:** on `document.fonts.ready`, on `load`, and on `bm:chrome-ready` (after the header/footer are injected). The engine and the hero do this for you.
11. **`invalidateOnRefresh:true` + function values** for anything measured (horizontal distance, parallax range).
12. **`ScrollTrigger.config({ignoreMobileResize:true})`**, plus the hero's width-only refit, so the mobile URL bar showing or hiding never triggers a re-layout jump.
13. **SplitText after fonts** (or a 700ms cap). Use `autoSplit:true` + `onSplit` returning the tween so lines re-split correctly on resize. Mask wrappers get `padding-bottom:.12em` so descenders (g, y, p) are never clipped.
14. **Don't split the H1 permanently.** The hero splits it, animates it, then calls `split.revert()` so the DOM is clean and responsive afterwards.
15. **`quickTo` for pointer-driven motion.** Never create a new tween on every `pointermove`.
16. **Magnetic / tilt measure on `pointerenter`**, after subtracting the element's current x/y, never on every move. Otherwise the element chases its own transform and jitters.
17. **Pause loops off-screen** (IntersectionObserver / ScrollTrigger `onToggle`). This saves battery and avoids catch-up jumps.
18. **Loops reset with explicit `.set()`** at the end of each cycle. Random values only through `repeatRefresh` or the seeded RNG.
19. **Infinite tweens never go inside a finite parent timeline.** That makes the parent's duration infinite, and its `repeat` never fires. Return them side by side (as the `ads` signature does).
20. **Marquees:** duplicate the content once, mark the clone `aria-hidden`, use `margin-right` on items (not `gap`) so `-50%` lands exactly on the seam, and animate with CSS keyframes.
21. **Velocity effects** (skew) must return to 0 on `scrollEnd`, so they never freeze mid-skew.
22. **Respect `prefers-reduced-motion`:** show the final states, run no loops, no parallax and no pins. The engine and the hero do this.
23. **Accordions and height changes use CSS** (`grid-template-rows: 0fr → 1fr`), not GSAP height tweens. That's smoother, and it doesn't fight ScrollTrigger. Call `BM.refresh()` after the transition ends.
24. **Lazy images inside triggered sections:** give them `width`/`height` attributes (or `aspect-ratio`) so ScrollTrigger positions don't shift when they load.
25. **Never use `scroll-behavior:smooth` + pinned sections + `scrollTo` together** without `{behavior:'instant'}` for programmatic jumps. Bootstrap (the footer's CSS) sets smooth scrolling site-wide.

### 15.3 Motion Engine — CSS + JS (paste verbatim)

```css
/* ===== Brainmine Motion Engine v2 — initial states + helpers ===== */
.bm-js [data-bm],.bm-js [data-bm-group]>*,.bm-js [data-bm-batch]>*,.bm-js [data-bm-scroll="draw"]{visibility:hidden}
.bm-js [data-bm="mark"]{visibility:visible;--mk:0%}
@media (prefers-reduced-motion:reduce){
  .bm-js [data-bm],.bm-js [data-bm-group]>*,.bm-js [data-bm-batch]>*,.bm-js [data-bm-scroll="draw"]{visibility:visible!important}
  .bm-js [data-bm="mark"]{--mk:100%}
}
[data-bm="count"]{font-variant-numeric:tabular-nums}
[data-bm="mark"]{--mk:100%;background:linear-gradient(var(--mk-c,#DAEE42),var(--mk-c,#DAEE42)) no-repeat 0 90%/var(--mk) .34em;padding:0 .06em}

/* spotlight card: cursor-following soft light, no layout cost */
[data-bm-fx~="spotlight"]{position:relative;overflow:hidden;isolation:isolate}
[data-bm-fx~="spotlight"]::before{content:"";position:absolute;inset:0;z-index:-1;opacity:0;transition:opacity .4s;background:radial-gradient(420px circle at var(--sx,50%) var(--sy,50%),rgba(218,238,66,.16),transparent 60%)}
[data-bm-fx~="spotlight"]:hover::before{opacity:1}

/* marquee: use margin (not gap) so -50% lands exactly on the clone seam */
.bm-marquee{overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}
.bm-marquee__track{display:flex;width:max-content}
.bm-marquee__track>*{flex:none;margin-right:var(--mq-gap,56px)}

/* stack cards: sticky does the pinning; GSAP only scales the card underneath */
[data-bm-scroll="stack"]>*{position:sticky;top:calc(var(--hdr,80px) + 24px + var(--i,0) * 16px)}

/* horizontal track: the wrapper (.bm-hscroll, also the pin trigger) clips on desktop, swipes below 1024px */
.bm-hscroll{overflow:clip}
@media (max-width:1023px){
  .bm-hscroll{overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;scrollbar-width:none}
  .bm-hscroll [data-bm-scroll="horizontal"]>*{scroll-snap-align:start}
}

/* pin-steps panels cross-fade with CSS (GSAP only toggles .is-active) */
[data-step-panel]{transition:opacity .5s ease,transform .5s cubic-bezier(.2,.8,.2,1)}
[data-step-panel]:not(.is-active){opacity:0;transform:translateY(16px);pointer-events:none}
@media (max-width:1023px){[data-step-panel]:not(.is-active){opacity:1;transform:none;pointer-events:auto}}

/* marquee loop: pure CSS (compositor-only), content duplicated once in the HTML with aria-hidden */
.bm-marquee__track{animation:bm-mq var(--mq-dur,40s) linear infinite}
.bm-marquee--rev .bm-marquee__track{animation-direction:reverse}
.bm-marquee:hover .bm-marquee__track{animation-play-state:paused}
@keyframes bm-mq{to{transform:translateX(-50%)}}
@media (prefers-reduced-motion:reduce){.bm-marquee__track{animation:none}}
```

```js
/*! Brainmine Motion Engine v2 — data-attribute GSAP presets for every section below the hero.
    Needs gsap 3.13 + ScrollTrigger. Optional: SplitText, ScrambleTextPlugin. */
(function () {
  'use strict';
  var doc = document.documentElement;
  var g = window.gsap, ST = window.ScrollTrigger;
  if (!g || !ST) { doc.classList.remove('bm-js'); return; }
  g.registerPlugin(ST);
  var hasSplit = !!window.SplitText, hasScramble = !!window.ScrambleTextPlugin;
  if (hasSplit) g.registerPlugin(SplitText);
  if (hasScramble) g.registerPlugin(ScrambleTextPlugin);
  ST.config({ ignoreMobileResize: true });
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  var EASES = { out: 'power3.out', soft: 'power2.out', expo: 'expo.out', io: 'power2.inOut', back: 'back.out(1.6)', circ: 'circ.out', none: 'none' };
  function ease(v) { return EASES[v] || v || 'power3.out'; }
  function num(v, d) { v = parseFloat(v); return isNaN(v) ? d : v; }
  function opts(el) {
    var s = el.dataset;
    return { delay: num(s.bmDelay, 0), dur: num(s.bmDur, .9), dist: num(s.bmDist, 40), ease: ease(s.bmEase),
      start: s.bmStart || 'top 86%', stagger: num(s.bmStagger, .08), from: s.bmFrom || 'start', grid: s.bmGrid ? 'auto' : undefined };
  }
  function trig(el, o) { return { trigger: el, start: o.start, once: true }; }
  function hash(str) { var h = 0; for (var i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0; return Math.abs(h); }

  /* ---------- 1. ENTRANCES: [from, to] — transform/opacity/clip only ---------- */
  var IN = 'inset(0% 0% 0% 0%)';
  var ENTER = {
    'fade-up':     function (d) { return [{ autoAlpha: 0, y: d }, { autoAlpha: 1, y: 0 }]; },
    'fade-down':   function (d) { return [{ autoAlpha: 0, y: -d }, { autoAlpha: 1, y: 0 }]; },
    'fade-left':   function (d) { return [{ autoAlpha: 0, x: -d }, { autoAlpha: 1, x: 0 }]; },
    'fade-right':  function (d) { return [{ autoAlpha: 0, x: d }, { autoAlpha: 1, x: 0 }]; },
    'fade':        function () { return [{ autoAlpha: 0 }, { autoAlpha: 1 }]; },
    'scale-in':    function () { return [{ autoAlpha: 0, scale: .92 }, { autoAlpha: 1, scale: 1 }]; },
    'scale-up':    function (d) { return [{ autoAlpha: 0, scale: .9, y: d * .6 }, { autoAlpha: 1, scale: 1, y: 0 }]; },
    'zoom-out':    function () { return [{ autoAlpha: 0, scale: 1.08 }, { autoAlpha: 1, scale: 1 }]; },
    'pop':         function () { return [{ autoAlpha: 0, scale: .6 }, { autoAlpha: 1, scale: 1, ease: 'back.out(1.7)' }]; },
    'rise-rotate': function (d) { return [{ autoAlpha: 0, y: d * 1.4, rotation: -3 }, { autoAlpha: 1, y: 0, rotation: 0 }]; },
    'skew-up':     function (d) { return [{ autoAlpha: 0, y: d, skewY: 3 }, { autoAlpha: 1, y: 0, skewY: 0 }]; },
    'tilt-in':     function (d) { return [{ autoAlpha: 0, y: d, rotationX: -22, transformPerspective: 900, transformOrigin: '50% 100%' }, { autoAlpha: 1, y: 0, rotationX: 0 }]; },
    'flip-up':     function () { return [{ autoAlpha: 0, rotationX: 70, transformPerspective: 1000, transformOrigin: '50% 0%' }, { autoAlpha: 1, rotationX: 0 }]; },
    'swing-in':    function () { return [{ autoAlpha: 0, rotationY: -24, transformPerspective: 1000, transformOrigin: '0% 50%' }, { autoAlpha: 1, rotationY: 0 }]; },
    'blur-in':     function (d) { return [{ autoAlpha: 0, y: d * .4, filter: 'blur(8px)' }, { autoAlpha: 1, y: 0, filter: 'blur(0px)', clearProps: 'filter' }]; },
    'clip-up':     function () { return [{ autoAlpha: 1, clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: IN, ease: 'expo.out' }]; },
    'clip-down':   function () { return [{ autoAlpha: 1, clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: IN, ease: 'expo.out' }]; },
    'clip-left':   function () { return [{ autoAlpha: 1, clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: IN, ease: 'expo.out' }]; },
    'clip-right':  function () { return [{ autoAlpha: 1, clipPath: 'inset(0% 0% 0% 100%)' }, { clipPath: IN, ease: 'expo.out' }]; },
    'clip-center': function () { return [{ autoAlpha: 1, clipPath: 'inset(0% 50% 0% 50%)' }, { clipPath: IN, ease: 'expo.out' }]; },
    'clip-circle': function () { return [{ autoAlpha: 1, clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(75% at 50% 50%)', ease: 'power2.inOut' }]; },
    'clip-round':  function () { return [{ autoAlpha: 1, clipPath: 'inset(10% 10% 10% 10% round 32px)' }, { clipPath: 'inset(0% 0% 0% 0% round 24px)', ease: 'expo.out' }]; },
    'line-x':      function () { return [{ autoAlpha: 1, scaleX: 0, transformOrigin: '0% 50%' }, { scaleX: 1, ease: 'power2.inOut' }]; },
    'line-y':      function () { return [{ autoAlpha: 1, scaleY: 0, transformOrigin: '50% 0%' }, { scaleY: 1, ease: 'power2.inOut' }]; },
    'mark':        function () { return [{ autoAlpha: 1, '--mk': '0%' }, { '--mk': '100%', ease: 'power2.inOut' }]; }
  };
  /* tasteful pool used by data-bm="auto": the page seed picks, so pages differ but stay calm */
  var AUTO = ['fade-up', 'clip-up', 'scale-up', 'tilt-in', 'fade-left', 'rise-rotate', 'clip-round', 'blur-in'];
  var seed = hash(document.body.getAttribute('data-bm-seed') || location.pathname);
  function pickAuto(i) { return AUTO[(seed + i * 7) % AUTO.length]; }

  function enter(el, name, targets, o) {
    var p = (ENTER[name] || ENTER['fade-up'])(o.dist);
    var to = Object.assign({}, p[1], { duration: o.dur, delay: o.delay, ease: p[1].ease || o.ease, scrollTrigger: trig(el, o) });
    if (targets !== el) { g.set(el, { autoAlpha: 1 }); to.stagger = { each: o.stagger, from: o.from, grid: o.grid }; }
    return g.fromTo(targets, p[0], to);
  }

  /* ---------- 2. TEXT (SplitText; graceful fade-up fallback) ---------- */
  var TEXT = {
    'split-lines':        { type: 'lines', mask: 'lines', key: 'lines', from: { yPercent: 108 }, to: { yPercent: 0, duration: 1.05, ease: 'expo.out' }, each: .09 },
    'split-lines-fade':   { type: 'lines', key: 'lines', from: { autoAlpha: 0, y: 24 }, to: { autoAlpha: 1, y: 0, duration: .8 }, each: .1 },
    'split-words':        { type: 'words', key: 'words', from: { autoAlpha: 0, y: 18 }, to: { autoAlpha: 1, y: 0, duration: .6 }, each: .03 },
    'split-words-mask':   { type: 'words', mask: 'words', key: 'words', from: { yPercent: 110 }, to: { yPercent: 0, duration: .8, ease: 'expo.out' }, each: .04 },
    'split-chars':        { type: 'words,chars', key: 'chars', from: { autoAlpha: 0, yPercent: 60 }, to: { autoAlpha: 1, yPercent: 0, duration: .5 }, each: .015 },
    'split-chars-center': { type: 'words,chars', key: 'chars', from: { autoAlpha: 0, scale: .6 }, to: { autoAlpha: 1, scale: 1, duration: .5, ease: 'back.out(2)' }, each: .012, origin: 'center' },
    'split-chars-flip':   { type: 'words,chars', key: 'chars', from: { autoAlpha: 0, rotationX: -90, transformPerspective: 600, transformOrigin: '50% 50% -.4em' }, to: { autoAlpha: 1, rotationX: 0, duration: .7 }, each: .02 }
  };
  function fixMask(n) { var m = n.parentElement; if (m && m !== n) { m.style.paddingBottom = '.12em'; m.style.marginBottom = '-.12em'; } }
  function text(el, name, o) {
    var c = TEXT[name];
    if (!hasSplit || !c) return enter(el, 'fade-up', el, o);
    g.set(el, { autoAlpha: 1 });
    SplitText.create(el, {
      type: c.type, mask: c.mask, autoSplit: true,
      onSplit: function (self) {
        if (c.mask) self[c.key].forEach(fixMask);
        return g.fromTo(self[c.key], c.from, Object.assign({}, c.to, { delay: o.delay, stagger: { each: c.each, from: c.origin || o.from }, scrollTrigger: trig(el, o) }));
      }
    });
  }
  function count(el, o) {
    var raw = el.getAttribute('data-bm-to') || el.textContent, m = raw.match(/-?[\d,]*\.?\d+/);
    if (!m) return enter(el, 'fade-up', el, o);
    var end = parseFloat(m[0].replace(/,/g, '')), dec = (m[0].split('.')[1] || '').length, comma = m[0].indexOf(',') > -1;
    var pre = raw.slice(0, m.index), suf = raw.slice(m.index + m[0].length), obj = { v: 0 };
    var loc = el.getAttribute('data-bm-locale') || 'en-IN';
    function fmt(v) { var n = dec ? v.toFixed(dec) : Math.round(v); return pre + (comma ? Number(n).toLocaleString(loc, { minimumFractionDigits: dec }) : n) + suf; }
    el.setAttribute('aria-label', raw.trim());
    el.textContent = fmt(0);
    g.set(el, { autoAlpha: 1 });
    return g.to(obj, { v: end, duration: num(el.dataset.bmDur, 1.6), ease: 'power2.out', delay: o.delay, scrollTrigger: trig(el, o), onUpdate: function () { el.textContent = fmt(obj.v); } });
  }
  function scramble(el, o) {
    if (!hasScramble) return enter(el, 'fade', el, o);
    var t = el.textContent;
    g.set(el, { autoAlpha: 1 });
    return g.to(el, { duration: num(el.dataset.bmDur, 1.1), delay: o.delay, scrambleText: { text: t, chars: el.dataset.bmChars || 'upperCase', speed: .5, revealDelay: .15 }, scrollTrigger: trig(el, o) });
  }
  function drawIn(el, o) {
    var paths = el.querySelectorAll('path,line,polyline,polygon,circle,rect,ellipse');
    g.set(el, { autoAlpha: 1 });
    g.set(paths, { strokeDasharray: function (i, p) { return p.getTotalLength(); }, strokeDashoffset: function (i, p) { return p.getTotalLength(); } });
    return g.to(paths, { strokeDashoffset: 0, duration: o.dur * 1.6, ease: 'power2.inOut', stagger: o.stagger, delay: o.delay, scrollTrigger: trig(el, o) });
  }

  /* ---------- 3. SCROLL-LINKED (scrub) ---------- */
  function host(el) { return el.closest('[data-bm-trigger]') || el.parentElement; }
  var scrollEndHooks = [];
  ST.addEventListener('scrollEnd', function () { scrollEndHooks.forEach(function (f) { f(); }); });
  var SCROLL = {
    parallax: function (el) {
      var sp = num(el.dataset.bmSpeed, .15);
      return g.fromTo(el, { y: function () { return -sp * innerHeight * .5; } }, { y: function () { return sp * innerHeight * .5; }, ease: 'none',
        scrollTrigger: { trigger: host(el), start: 'top bottom', end: 'bottom top', scrub: .6, invalidateOnRefresh: true } });
    },
    zoom: function (el) { return g.fromTo(el, { scale: num(el.dataset.bmScale, 1.18) }, { scale: 1, ease: 'none', scrollTrigger: { trigger: host(el), start: 'top bottom', end: 'bottom top', scrub: .6 } }); },
    rotate: function (el) { return g.fromTo(el, { rotation: 0 }, { rotation: num(el.dataset.bmDeg, 90), ease: 'none', scrollTrigger: { trigger: host(el), start: 'top bottom', end: 'bottom top', scrub: .6 } }); },
    reveal: function (el) { return g.fromTo(el, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: IN, ease: 'none', scrollTrigger: { trigger: el, start: 'top 90%', end: 'top 40%', scrub: .6 } }); },
    'progress-y': function (el) { return g.fromTo(el, { scaleY: 0, transformOrigin: '50% 0%' }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: host(el), start: 'top 65%', end: 'bottom 65%', scrub: .4 } }); },
    'progress-x': function (el) { return g.fromTo(el, { scaleX: 0, transformOrigin: '0% 50%' }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: host(el), start: 'top 75%', end: 'bottom 50%', scrub: .4 } }); },
    draw: function (el) {
      var paths = el.querySelectorAll('path,line,polyline,polygon,circle,rect,ellipse');
      g.set(el, { autoAlpha: 1 });
      g.set(paths, { strokeDasharray: function (i, p) { return p.getTotalLength(); }, strokeDashoffset: function (i, p) { return p.getTotalLength(); } });
      return g.to(paths, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: .6 } });
    },
    skew: function (el) {
      var set = g.quickTo(el, 'skewY', { duration: .5, ease: 'power3' }), clamp = g.utils.clamp(-5, 5);
      scrollEndHooks.push(function () { set(0); });
      return ST.create({ trigger: el, start: 'top bottom', end: 'bottom top', onUpdate: function (s) { set(clamp(s.getVelocity() / -320)); } });
    },
    stack: function (el) {
      var cards = el.querySelectorAll(':scope > *');
      cards.forEach(function (c, i) {
        c.style.setProperty('--i', i);
        if (i === cards.length - 1) return;
        g.to(c, { scale: .94, transformOrigin: '50% 0%', ease: 'none',
          scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: function () { return 'top ' + (parseFloat(getComputedStyle(cards[i + 1]).top) || 100) + 'px'; }, scrub: true, invalidateOnRefresh: true } });
        var shade = c.querySelector('[data-shade]');
        if (shade) g.fromTo(shade, { opacity: 0 }, { opacity: .5, ease: 'none', scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top top', scrub: true } });
      });
    },
    bg: function (el) {
      return g.fromTo(el, { backgroundColor: el.dataset.bmFromColor || '#F8F9FA' }, { backgroundColor: el.dataset.bmToColor || '#191C1D', ease: 'none', scrollTrigger: { trigger: el, start: 'top 70%', end: 'top 20%', scrub: .6 } });
    }
  };
  /* desktop-only scroll recipes (pins). Below 1024px CSS gives a native swipe/stack fallback. */
  var SCROLL_DESKTOP = {
    horizontal: function (el) {
      var sec = host(el);
      function dist() { return Math.max(0, el.scrollWidth - sec.clientWidth); }
      return g.to(el, { x: function () { return -dist(); }, ease: 'none',
        scrollTrigger: { trigger: sec, start: 'top top', end: function () { return '+=' + dist(); }, pin: true, scrub: .8, anticipatePin: 1, invalidateOnRefresh: true } });
    },
    'pin-steps': function (el) {
      var steps = el.querySelectorAll('[data-step]'), panels = el.querySelectorAll('[data-step-panel]'), n = steps.length, cur = -1;
      function set(i) { if (i === cur) return; cur = i; steps.forEach(function (s, k) { s.classList.toggle('is-active', k === i); }); panels.forEach(function (p, k) { p.classList.toggle('is-active', k === i); }); }
      set(0);
      return ST.create({ trigger: el, start: 'top top', end: function () { return '+=' + innerHeight * n * .6; }, pin: true, anticipatePin: 1, invalidateOnRefresh: true,
        onUpdate: function (s) { set(Math.min(n - 1, Math.floor(s.progress * n))); } });
    },
    'pin-zoom': function (el) {
      var media = el.querySelector('[data-zoom-media]');
      return g.fromTo(media, { clipPath: 'inset(18% 22% 18% 22% round 32px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: '+=120%', pin: true, scrub: .6, anticipatePin: 1 } });
    }
  };

  /* ---------- 4. AMBIENT LOOPS (paused off-screen) ---------- */
  function rng(i) { var x = Math.sin(seed + i * 999) * 10000; return x - Math.floor(x); }
  var LOOP = {
    float:     function (el, i) { return g.to(el, { y: -num(el.dataset.bmAmp, 10), duration: 3 + rng(i) * 2, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: rng(i + 1) }); },
    'float-x': function (el, i) { return g.to(el, { x: num(el.dataset.bmAmp, 10), duration: 3.5 + rng(i) * 2, ease: 'sine.inOut', yoyo: true, repeat: -1 }); },
    sway:      function (el, i) { var a = num(el.dataset.bmAmp, 2); return g.fromTo(el, { rotation: -a }, { rotation: a, duration: 4 + rng(i) * 2, ease: 'sine.inOut', yoyo: true, repeat: -1 }); },
    spin:      function (el) { return g.to(el, { rotation: 360, duration: num(el.dataset.bmDur, 24), ease: 'none', repeat: -1 }); },
    'spin-rev':function (el) { return g.to(el, { rotation: -360, duration: num(el.dataset.bmDur, 30), ease: 'none', repeat: -1 }); },
    breathe:   function (el) { return g.to(el, { scale: num(el.dataset.bmAmp, 1.05), duration: 3.5, ease: 'sine.inOut', yoyo: true, repeat: -1 }); },
    pulse:     function (el) { return g.fromTo(el, { scale: 1, autoAlpha: .7 }, { scale: num(el.dataset.bmAmp, 1.9), autoAlpha: 0, duration: 2.2, ease: 'power1.out', repeat: -1 }); },
    blink:     function (el) { return g.to(el, { opacity: .25, duration: .9, ease: 'sine.inOut', yoyo: true, repeat: -1 }); },
    caret:     function (el) { return g.to(el, { opacity: 0, duration: .5, ease: 'steps(1)', yoyo: true, repeat: -1 }); },
    dash:      function (el) { return g.to(el.matches('path,line,circle,polyline') ? el : el.querySelectorAll('path,line,circle,polyline'), { strokeDashoffset: '-=' + num(el.dataset.bmLen, 24), duration: num(el.dataset.bmDur, 1.6), ease: 'none', repeat: -1 }); },
    shimmer:   function (el) { var s = el.querySelector('[data-shimmer]') || el; return g.fromTo(s, { xPercent: -120 }, { xPercent: 220, duration: 1.4, ease: 'power2.inOut', repeat: -1, repeatDelay: 2.6 }); },
    bars:      function (el) { return g.to(el.children, { scaleY: 'random(0.25, 1)', transformOrigin: '50% 100%', duration: 1, ease: 'power2.inOut', repeat: -1, repeatRefresh: true, repeatDelay: .6, stagger: .07 }); },
    drift:     function (el) { var a = num(el.dataset.bmAmp, 8); return g.to(el, { x: 'random(-' + a + ',' + a + ')', y: 'random(-' + a + ',' + a + ')', duration: 'random(3,5)', ease: 'sine.inOut', repeat: -1, repeatRefresh: true }); },
    wave:      function (el) { return g.to(el.children, { y: -num(el.dataset.bmAmp, 6), duration: .6, ease: 'sine.inOut', stagger: { each: .1, repeat: -1, yoyo: true } }); },
    orbit:     function (el) {
      var d = num(el.dataset.bmDur, 30), keep = el.querySelectorAll('[data-orbit-keep]');
      var tl = g.timeline({ repeat: -1 });
      tl.to(el, { rotation: 360, duration: d, ease: 'none' }, 0);
      if (keep.length) tl.to(keep, { rotation: -360, duration: d, ease: 'none' }, 0);
      return tl;
    },
    words:     function (el) {
      var list = (el.dataset.bmWords || el.textContent).split('|');
      el.textContent = '';
      el.style.display = 'inline-grid';
      el.style.verticalAlign = 'bottom';
      el.style.overflow = 'clip';
      var spans = list.map(function (w) { var s = document.createElement('span'); s.textContent = w; s.style.gridArea = '1/1'; el.appendChild(s); return s; });
      el.setAttribute('aria-label', list.join(', '));
      g.set(spans, { yPercent: 105 }); g.set(spans[0], { yPercent: 0 });
      var tl = g.timeline({ repeat: -1 });
      spans.forEach(function (s, i) {
        var next = spans[(i + 1) % spans.length];
        tl.to(s, { yPercent: -105, duration: .6, ease: 'power3.inOut' }, '+=1.8')
          .fromTo(next, { yPercent: 105 }, { yPercent: 0, duration: .6, ease: 'power3.inOut' }, '<');
      });
      return tl;
    }
  };

  /* ---------- 5. INTERACTION (fine pointer only; always on a wrapper the CSS does not transform) ---------- */
  var FX = {
    magnetic: function (el) {
      var s = num(el.dataset.bmStrength, .3), xT = g.quickTo(el, 'x', { duration: .6, ease: 'power3' }), yT = g.quickTo(el, 'y', { duration: .6, ease: 'power3' }), cx, cy;
      function en() { var r = el.getBoundingClientRect(); cx = r.left + r.width / 2 - g.getProperty(el, 'x'); cy = r.top + r.height / 2 - g.getProperty(el, 'y'); }
      function mv(e) { if (cx === undefined) en(); xT((e.clientX - cx) * s); yT((e.clientY - cy) * s); }
      function lv() { xT(0); yT(0); cx = undefined; }
      el.addEventListener('pointerenter', en); el.addEventListener('pointermove', mv); el.addEventListener('pointerleave', lv);
      return function () { el.removeEventListener('pointerenter', en); el.removeEventListener('pointermove', mv); el.removeEventListener('pointerleave', lv); };
    },
    tilt: function (el) {
      var m = num(el.dataset.bmTilt, 6), rx = g.quickTo(el, 'rotationX', { duration: .6, ease: 'power3' }), ry = g.quickTo(el, 'rotationY', { duration: .6, ease: 'power3' }), r;
      g.set(el, { transformPerspective: 900 });
      function en() { r = el.getBoundingClientRect(); }
      function mv(e) { if (!r) en(); rx(-((e.clientY - r.top) / r.height - .5) * 2 * m); ry(((e.clientX - r.left) / r.width - .5) * 2 * m); }
      function lv() { rx(0); ry(0); r = null; }
      el.addEventListener('pointerenter', en); el.addEventListener('pointermove', mv); el.addEventListener('pointerleave', lv);
      return function () { el.removeEventListener('pointerenter', en); el.removeEventListener('pointermove', mv); el.removeEventListener('pointerleave', lv); };
    },
    spotlight: function (el) {
      function mv(e) { var r = el.getBoundingClientRect(); el.style.setProperty('--sx', (e.clientX - r.left) + 'px'); el.style.setProperty('--sy', (e.clientY - r.top) + 'px'); }
      el.addEventListener('pointermove', mv);
      return function () { el.removeEventListener('pointermove', mv); };
    },
    press: function (el) {
      function d() { g.to(el, { scale: .97, duration: .15, overwrite: 'auto' }); }
      function u() { g.to(el, { scale: 1, duration: .4, ease: 'back.out(3)', overwrite: 'auto' }); }
      el.addEventListener('pointerdown', d); el.addEventListener('pointerup', u); el.addEventListener('pointerleave', u);
      return function () { el.removeEventListener('pointerdown', d); el.removeEventListener('pointerup', u); el.removeEventListener('pointerleave', u); };
    },
    nudge: function (el) {
      var t = el.querySelector('[data-nudge]'); if (!t) return;
      function en() { g.to(t, { x: num(el.dataset.bmAmp, 5), duration: .35, ease: 'power3.out', overwrite: 'auto' }); }
      function lv() { g.to(t, { x: 0, duration: .45, ease: 'power3.out', overwrite: 'auto' }); }
      el.addEventListener('pointerenter', en); el.addEventListener('pointerleave', lv);
      return function () { el.removeEventListener('pointerenter', en); el.removeEventListener('pointerleave', lv); };
    }
  };

  /* ---------- boot ---------- */
  function $(sel) { return [].slice.call(document.querySelectorAll(sel)); }
  function boot() {
    if (reduce) {
      g.set($('[data-bm], [data-bm-group] > *, [data-bm-batch] > *, [data-bm-scroll="draw"]'), { autoAlpha: 1 });
      return;
    }
    $('[data-bm]').forEach(function (el, i) {
      var name = el.dataset.bm, o = opts(el);
      if (name === 'auto') name = pickAuto(i);
      if (TEXT[name]) text(el, name, o);
      else if (name === 'count') count(el, o);
      else if (name === 'scramble') scramble(el, o);
      else if (name === 'draw') drawIn(el, o);
      else enter(el, name, el, o);
    });
    $('[data-bm-group]').forEach(function (el, i) {
      var name = el.dataset.bmGroup; if (name === 'auto') name = pickAuto(i + 3);
      enter(el, name, el.querySelectorAll(':scope > *'), opts(el));
    });
    $('[data-bm-batch]').forEach(function (el) {
      var o = opts(el), p = (ENTER[el.dataset.bmBatch] || ENTER['fade-up'])(o.dist), kids = el.querySelectorAll(':scope > *');
      g.set(el, { autoAlpha: 1 }); g.set(kids, p[0]);
      ST.batch(kids, { start: o.start, once: true, interval: .12,
        onEnter: function (b) { g.to(b, Object.assign({}, p[1], { duration: o.dur, ease: p[1].ease || o.ease, stagger: o.stagger, overwrite: true })); } });
    });
    $('[data-bm-scroll]').forEach(function (el) { var f = SCROLL[el.dataset.bmScroll]; if (f) f(el); });

    var mm = g.matchMedia();
    mm.add('(min-width: 1024px)', function () { $('[data-bm-scroll]').forEach(function (el) { var f = SCROLL_DESKTOP[el.dataset.bmScroll]; if (f) f(el); }); });
    mm.add('(hover: hover) and (pointer: fine)', function () {
      var undo = [];
      $('[data-bm-fx]').forEach(function (el) { el.dataset.bmFx.split(/\s+/).forEach(function (k) { if (FX[k]) { var u = FX[k](el); if (u) undo.push(u); } }); });
      return function () { undo.forEach(function (u) { u(); }); };
    });

    var loops = [];
    $('[data-bm-loop]').forEach(function (el, i) { var f = LOOP[el.dataset.bmLoop]; if (f) { var t = f(el, i); t.pause(); loops.push({ el: el, t: t }); } });
    if (loops.length && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { loops.forEach(function (l) { if (l.el === e.target) e.isIntersecting ? l.t.resume() : l.t.pause(); }); });
      }, { rootMargin: '80px' });
      loops.forEach(function (l) { io.observe(l.el); });
    } else loops.forEach(function (l) { l.t.resume(); });

    /* layout settles late on these pages (webfonts, injected header/footer, lazy images) */
    function refresh() { ST.refresh(); }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh);
    window.addEventListener('load', refresh);
    document.addEventListener('bm:chrome-ready', refresh);
  }
  window.BM = { ENTER: ENTER, TEXT: TEXT, SCROLL: SCROLL, SCROLL_DESKTOP: SCROLL_DESKTOP, LOOP: LOOP, FX: FX, refresh: function () { ST.refresh(); } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
```

---

## 16. Motion Preset Catalogue (69 primitives → 1,000+ safe variations)

Everything is declared in HTML. No per-page JS is needed.

### 16.1 Attributes

| Attribute | On | Values / default |
|---|---|---|
| `data-bm="<preset>"` | any element | an entrance, a text preset, `count`, `scramble`, `draw`, `mark`, or `auto` |
| `data-bm-group="<entrance>"` | a parent | animates its direct children with a stagger |
| `data-bm-batch="<entrance>"` | a parent (long grids) | children reveal row by row as they enter (`ScrollTrigger.batch`) |
| `data-bm-scroll="<preset>"` | any element | scroll-linked (scrub) presets, 16.4 |
| `data-bm-loop="<preset>"` | any element | ambient loops, 16.5 (auto-paused off-screen) |
| `data-bm-fx="<a> <b>"` | any element | pointer effects, 16.6 (fine pointers only) |
| `data-bm-delay` | with `data-bm*` | seconds, default `0` |
| `data-bm-dur` | — | seconds, default `.9` (tempos: `.6` brisk · `.9` standard · `1.2` luxurious) |
| `data-bm-dist` | — | px travel, default `40` (use 24 for small items, 60 for big panels) |
| `data-bm-ease` | — | `out` (power3, default) · `soft` · `expo` · `io` · `back` · `circ` · `none` · any GSAP ease string |
| `data-bm-start` | — | ScrollTrigger start, default `top 86%` |
| `data-bm-stagger` | groups | default `.08` |
| `data-bm-from` | groups | `start` · `center` · `end` · `edges` · `random` |
| `data-bm-grid` | groups | present = 2-D grid stagger (`grid:'auto'`) |
| `data-bm-speed` / `data-bm-scale` / `data-bm-deg` | scroll presets | parallax speed (default .15) / zoom start (1.18) / rotate end (90) |
| `data-bm-amp` | loops/fx | amplitude (px, deg or scale, depending on the preset) |
| `data-bm-words` | `words` loop | `SEO|Ads|Design` |
| `data-bm-trigger` | a section | makes it the trigger/pin host for its children's scroll presets |
| `data-bm-seed` | `<body>` | string that drives `auto` picks (defaults to the URL path) |

### 16.2 Entrances (25) — `data-bm`, `data-bm-group`, `data-bm-batch`

| Preset | Feel | Best on |
|---|---|---|
| `fade-up` | The default calm rise | Paragraphs, cards |
| `fade-down` | Drops in | Eyebrows/badges above a heading |
| `fade-left` / `fade-right` | Slides from a side | Zig-zag rows, split layouts |
| `fade` | Opacity only | Large backgrounds, dark bands |
| `scale-in` | Subtle grow | Icon tiles, logos |
| `scale-up` | Grow + rise | Bento tiles, pricing cards |
| `zoom-out` | Settles from 108% | Media panels, maps |
| `pop` | Springy (back ease) | Small chips, badges, dots only |
| `rise-rotate` | Rise with −3° tilt | Testimonial cards, sticky notes |
| `skew-up` | Rise with a skew settle | Big numbers, statement lines |
| `tilt-in` | 3-D hinge from the bottom edge | Feature cards, case studies |
| `flip-up` | 3-D flip from the top edge | FAQ items, list rows |
| `swing-in` | 3-D door swing | Side panels, step cards |
| `blur-in` | De-blur + rise (filter cleared after) | **Small** labels only |
| `clip-up` / `clip-down` | Wipe reveal vertically | Images, dark cards, banners |
| `clip-left` / `clip-right` | Wipe reveal horizontally | Timelines, progress panels |
| `clip-center` | Opens from the centre line | The mid-page audit banner, CTA bands |
| `clip-circle` | Iris open | Round media, avatars, map blocks |
| `clip-round` | Inset rounded frame expands | Hero-like media inside sections |
| `line-x` / `line-y` | Hairline draws | Dividers, timeline rails |
| `mark` | Lime highlighter sweeps under the text | 1–3 key words per page |

### 16.3 Text & data (10)

| Preset | Effect |
|---|---|
| `split-lines` | Lines rise from a mask (premium editorial). Use it for section H2s |
| `split-lines-fade` | Lines fade + rise without a mask (softer) |
| `split-words` | Word-by-word rise |
| `split-words-mask` | Words rise out of individual masks |
| `split-chars` | Character rise, for short display text only (≤ 4 words) |
| `split-chars-center` | Characters pop from the centre outwards |
| `split-chars-flip` | Characters flip in 3-D |
| `count` | Counts to the number in the text (`₹`, `+`, `%`, `x`, commas and decimals preserved; Indian digit grouping by default via `data-bm-locale`) |
| `scramble` | Letters decode (ScrambleText), for small uppercase labels/eyebrows |
| `draw` | SVG strokes draw in (any path/line/circle/rect inside) |

### 16.4 Scroll-linked (10 everywhere + 3 desktop pins)

| Preset | Effect | Notes |
|---|---|---|
| `parallax` | Moves slower/faster than scroll | `data-bm-speed` −.3….3 · decorative layers only |
| `zoom` | Media scales 1.18 → 1 while passing | Put it on the image *inside* a clipped frame |
| `rotate` | Rotates with scroll | Badges, rings, stamps |
| `reveal` | Clip wipe tied to scroll | Large images, statement panels |
| `progress-y` | Vertical rail fills | Timelines, sticky TOC |
| `progress-x` | Horizontal bar fills | Process headers |
| `draw` | Strokes draw with scroll | Route lines, connectors, diagrams |
| `skew` | Velocity skew (±5°), resets on stop | Marquees, image strips |
| `stack` | Sticky cards stack, the previous one scales to .94 | Children get `position:sticky` automatically; add `[data-shade]` for dimming |
| `bg` | Section background colour shifts | `data-bm-from-color` / `data-bm-to-color` |
| `horizontal` (≥1024) | Pins the section; the track scrolls sideways | Wrapper `.bm-hscroll[data-bm-trigger]`; native swipe on mobile |
| `pin-steps` (≥1024) | Pins; steps advance with scroll; panels cross-fade | `[data-step]` + `[data-step-panel]`; static below 1024 |
| `pin-zoom` (≥1024) | Pins; a framed media opens to full-bleed | Child `[data-zoom-media]` |

### 16.5 Ambient loops (16) — auto-paused off-screen

`float` · `float-x` · `sway` · `spin` · `spin-rev` · `breathe` · `pulse` (ping ring) · `blink` · `caret` · `dash` (stroke flow) · `shimmer` (child `[data-shimmer]` sweeps) · `bars` (children re-randomise heights) · `drift` (random wander) · `wave` (children bob in sequence) · `orbit` (rotates; children `[data-orbit-keep]` stay upright) · `words` (rotating word, width-stable via `inline-grid`).

### 16.6 Pointer effects (5) — fine pointers only, combinable

`magnetic` (put it on a wrapper span) · `tilt` (3-D card tilt, `data-bm-tilt` max degrees) · `spotlight` (lime light follows the cursor inside the card, CSS only) · `press` (scales to .97 on press) · `nudge` (child `[data-nudge]` slides on hover, for arrows).

### 16.7 How this reaches 1,000+ variations, and why they stay glitch-free

The variations come from **combining** small primitives. Each primitive was tested once, so every combination of them is safe. They are not 1,000 hand-written snippets, which would contradict each other and bloat the page.

- Reveals: 25 entrances × 5 stagger orders × 3 tempos × 2 distances = **750**
- Text: 10 presets × 3 tempos × 2 trigger points = **60**
- Scroll-linked: 13 presets × 3 intensities = **39**
- Loops: 16 presets × 3 amplitudes = **48**
- Pointer: 5 single + 10 pairs = **15**
- Hero compositions: 40 niche recipes × 2 arrangements = **80**
- Section layouts with paired motion (Section 17): 40 layouts × 3 tested motion pairings = **120**

That's **1,112 named, documented options**, before you even vary chip words, metrics, colours or microcopy.

`data-bm="auto"` / `data-bm-group="auto"` picks from a curated pool (`fade-up, clip-up, scale-up, tilt-in, fade-left, rise-rotate, clip-round, blur-in`) using the page seed. Each page gets its own consistent motion signature without anyone hand-picking it, and the same page always animates the same way.

### 16.8 Restraint rules (motion that looks expensive, not busy)

- **Tempo:** durations .6–1.2s; staggers .06–.12s; standard ease `power3.out`; reveals of large surfaces use `expo.out`. Use `back`/`bounce` only on chips, badges and the map pin.
- **Per viewport, at most:** 1 signature effect, 1 ambient loop below the hero, 1 pointer effect type. Don't mix three different entrance styles in one section.
- **Hierarchy:** the heading leads; its body and cards follow within 0.2–0.4s. Never animate the body before its heading.
- **Distance:** 24–60px. Anything above 80px feels like a slideshow.
- **Same element, same motion everywhere.** If H2s use `split-lines` on a page, every H2 on that page does.

---

## 17. Section Layout Library (40 layouts × tested motion pairings)

Mix these between the hero and the final CTA, following the rhythm in Section 4. On a set of pages, no two pages should share the same sequence of layouts.

| # | Layout | Structure | Use for | Motion pairing (attributes) |
|---|---|---|---|---|
| 1 | Split statement | 7/12 big statement left · paragraph + 3 stats right | Intro / overview | H2 `split-lines`; para `fade-up`; stats `count` |
| 2 | Bento 3×2 | 6 tiles, one dark tile spanning 2 rows | Why us / features | group `scale-up` + `data-bm-grid` + `data-bm-from="center"`; dark tile `data-bm-fx="tilt"` |
| 3 | Sticky title + card list | Left column sticky (heading + CTA), right column of cards | Services list | cards `data-bm-batch="fade-up"`; rail `progress-y` |
| 4 | Horizontal process | Pinned row of step cards (desktop), swipe (mobile) | Process 5–8 steps | `horizontal` on the track; step numbers `count` |
| 5 | Pin-steps | Step list left, panel right switches | How it works 3–5 steps | `pin-steps`; panel inner `fade-up` |
| 6 | Sticky stack | Full-width cards stacking | Packages / phases | `stack` with `[data-shade]` |
| 7 | Zig-zag rows | Media/illustration alternates left/right | Detailed services | odd rows `clip-left`, even rows `clip-right` |
| 8 | Vertical timeline | Centre rail, items alternate | Company history, process | rail `progress-y`; items `fade-left/right` |
| 9 | Stats band (dark) | 4 huge numbers with hairline dividers | Social proof | numbers `count`; dividers `line-y` |
| 10 | FAQ accordion | One open at a time; 2 columns on desktop | FAQ | group `flip-up`; CSS grid-rows open; `BM.refresh()` after toggle |
| 11 | Tabs with sliding indicator | Tab row, indicator, panels | Industries / platforms | panels `fade` on change; indicator moved with GSAP `x` + `scaleX` |
| 12 | Comparison table | Us vs typical agency, lime check column | Differentiators | rows `data-bm-batch="fade-up"`; check icons `draw` |
| 13 | Logo / tools marquee | 2 rows, opposite directions | Clients, tools | `.bm-marquee` (+ `--rev`), optional `skew` |
| 14 | Quote spotlight | One huge quote with a `mark` word + avatar row | Testimonial | `split-words-mask`; `mark` |
| 15 | Testimonial carousel | Scroll-snap cards + circular nav buttons | Reviews | group `rise-rotate`; buttons `press` |
| 16 | Case study cards | Media + overlaid result metric | Portfolio | media `clip-round`; metric `count`; card `tilt` |
| 17 | Icon feature grid | 4 columns, lime icon tiles | Deliverables | `data-bm-batch="scale-up"`; arrows `nudge` |
| 18 | Problem → Solution | Problems struck through, solutions ticked | Pain points | strike lines `line-x`; ticks `draw` |
| 19 | Packages / pricing | 3 cards, middle one dark + lime pill | Plans | group `scale-up` from `center`; CTA `magnetic` wrapper |
| 20 | Coverage map | SVG region with city dots + area list | Location pages | dots `pulse`; list `data-bm-batch="fade"` |
| 21 | Industries chip cloud | Wrapped pills | Industries served | group `pop` from `random`; 3 pills `float` |
| 22 | Before / after | Draggable divider (auto-hints once) | Results | container `zoom-out`; handle `pulse` |
| 23 | Orbit process | Steps on a circle around a core card | Methodology | ring `orbit` + `[data-orbit-keep]`; core `scale-in` |
| 24 | Word-rotator statement | "We grow ___" with rotating word | Mid-page punch | `words` loop; line `split-lines` |
| 25 | Deliverables checklist | 2 columns of ticks | What you get | group `fade-up`; ticks `draw` |
| 26 | Team strip | Initial-avatars + roles | About / trust | group `scale-in` from `edges` |
| 27 | Tech stack grid | Tool tiles with spotlight | Tools we use | `data-bm-batch="fade-up"`; `spotlight` |
| 28 | Long-form + sticky TOC | Article column + sticky table of contents + rail | SEO content blocks | rail `progress-y`; H2s `split-lines-fade` |
| 29 | Mid-page audit banner | Section 9b | Lead capture | `clip-center` |
| 30 | Mini dashboard | 3 tiny charts | Reporting / analytics | lines `draw`; bars `bars` loop |
| 31 | Explainer block | Video poster/placeholder + 3 bullets | Overview | poster `clip-round`; play `pulse` |
| 32 | FAQ + sticky contact | Accordion left, sticky contact card right | FAQ on long pages | accordion as #10; card `fade-left` |
| 33 | Outlined numbers | Huge stroke-only numbers left, text right | Why us (numbered) | numbers `skew-up`; text `fade-up` |
| 34 | Expanding service panels | Row of panels; the hovered one grows (CSS flex) | Service overview | group `fade-up`; hover is pure CSS |
| 35 | Awards / certifications | Badges row | Trust | group `scale-in`; badges `shimmer` |
| 36 | Pin-zoom statement | Statement over media that opens to full-bleed | Brand moment | `pin-zoom` |
| 37 | Sticky media swap | Text blocks scroll; the sticky media changes | Feature deep-dive | `pin-steps` (panels = media) |
| 38 | Mini-case grid | 6 small result cards | Results wall | `data-bm-batch="tilt-in"`; numbers `count` |
| 39 | Area / city link pills | Internal-link pills to location pages | Location silos | `data-bm-batch="fade"` |
| 40 | Final CTA (dark) | Headline + button pair + faint hero rings echo | Closing | H2 `split-lines`; buttons in `magnetic` wrappers; rings `spin` |

### 17.1 Markup patterns for the advanced layouts

```html
<!-- 4. Horizontal process: the wrapper is the trigger + pin host and the mobile swipe container -->
<section class="bm-hscroll" data-bm-trigger style="background:#F8F9FA;padding:120px 0">
  <div data-bm-scroll="horizontal" style="display:flex;gap:24px;width:max-content;padding:0 5vw">
    <article class="step-card">…</article><article class="step-card">…</article><!-- 5–8 cards, each ~min(420px,80vw) wide -->
  </div>
</section>

<!-- 5. Pin-steps -->
<section data-bm-scroll="pin-steps" style="min-height:100vh;display:grid;grid-template-columns:5fr 7fr;gap:48px;align-items:center">
  <ol><li data-step>Discover</li><li data-step>Plan</li><li data-step>Build</li><li data-step>Grow</li></ol>
  <div style="display:grid"><div data-step-panel style="grid-area:1/1">…</div><div data-step-panel style="grid-area:1/1">…</div><!-- one per step --></div>
</section>
<!-- style the active step: [data-step].is-active{color:#191C1D} [data-step]{color:#9a9c8c;transition:color .3s} -->

<!-- 6. Sticky stack -->
<div data-bm-scroll="stack" style="display:grid;gap:32px">
  <article class="stack-card" style="position:relative">…<span data-shade style="position:absolute;inset:0;background:#191C1D;opacity:0;border-radius:inherit;pointer-events:none"></span></article>
  <!-- 3–5 cards; each needs a background colour -->
</div>

<!-- 13. Marquee (duplicate the set once, the clone aria-hidden) -->
<div class="bm-marquee" style="--mq-dur:38s"><div class="bm-marquee__track">
  <span>Shopify</span><span>WordPress</span><span>GA4</span><span>HubSpot</span>
  <span aria-hidden="true">Shopify</span><span aria-hidden="true">WordPress</span><span aria-hidden="true">GA4</span><span aria-hidden="true">HubSpot</span>
</div></div>

<!-- 10. Accordion (one open at a time, CSS height animation) -->
<style>
  .bmx-faq__a{display:grid;grid-template-rows:0fr;transition:grid-template-rows .45s cubic-bezier(.2,.8,.2,1)}
  .bmx-faq__a>div{overflow:hidden}
  .bmx-faq.is-open .bmx-faq__a{grid-template-rows:1fr}
</style>
<script>
document.querySelectorAll('[data-faq-group]').forEach(function(group){
  group.addEventListener('click', function(e){
    var q = e.target.closest('.bmx-faq__q'); if(!q) return;
    var item = q.closest('.bmx-faq'), open = !item.classList.contains('is-open');
    group.querySelectorAll('.bmx-faq.is-open').forEach(function(i){ i.classList.remove('is-open'); i.querySelector('.bmx-faq__q').setAttribute('aria-expanded','false'); });
    if(open){ item.classList.add('is-open'); q.setAttribute('aria-expanded','true'); }
    setTimeout(function(){ window.BM && BM.refresh(); }, 480);
  });
});
</script>

<!-- 40. Magnetic CTA: the effect sits on the wrapper; the button keeps its own CSS hover -->
<span data-bm-fx="magnetic press" style="display:inline-block"><a class="bmx-btn bmx-btn--primary" href="#">Get a Free Audit</a></span>
```

---

## 18. Making It Look Hand-Crafted, Not "AI-Generated"

**Colour and light**
- Use only the Section 3 palette. **No purple/blue/pink gradients, no rainbow glows, no neon outlines.** The only glow is small and lime.
- Use dark gradients only on the hero, the dark tiles and the final CTA. Light sections stay flat neutral (#FFF / #F8F9FA / #F3F4F5).
- No frosted glass stacked over blurred blobs behind every card. Use glass (a semi-opaque gradient) on hero chips only.

**Layout**
- Use the "3 equal cards with icon + title + text" pattern at most **once** per page. Pick other layouts from Section 17.
- Use a 12-column grid with deliberate asymmetry (7/5, 5/7, 8/4), and keep it consistent within a section.
- Left-align body copy. Centre only short headings, CTAs and stats.
- Real spacing rhythm: sections 80–120px, card padding 32–48px, gaps 16/24/32. Don't use random values.

**Type**
- Negative tracking on display sizes, `text-wrap:balance` on headings, `text-wrap:pretty` on paragraphs, `font-variant-numeric:tabular-nums` on any changing number.
- Use one italic display line at most (the hero sub). Use the lime highlight on one word or phrase per heading, and at most 3 headings per page.

**Icons and graphics**
- Use Lucide stroke icons only (stroke 1.75–2.2), **never emoji**. Each icon must literally match its label ("Frontend Frameworks" gets `code-xml`, not a phone) and must not repeat within a section.
- Don't scatter sparkle icons everywhere. Use `sparkles` only on AI-related pages.
- Mockup microcopy must be specific: "₹12.4 CPC", "7.4% CTR", "best seo company in pune", "Summer Catalog · 24 items". Never "Lorem ipsum", "Feature 1" or "Your text here".

**Words the model writes** (labels, microcopy, alt text, aria labels; page body copy stays verbatim):
- Avoid "unlock", "elevate", "seamless", "cutting-edge", "game-changer", "supercharge", "revolutionize", "in today's digital landscape", "take it to the next level", "harness the power".
- Use plain, specific verbs and numbers instead.

**Motion**
- One signature per viewport (16.8). Ambient loops are slow (3–9s) and **unsynchronised** (varied durations), because synchronised bobbing looks robotic.
- No entrance on every single element. Text paragraphs can simply fade, which keeps the focus on the headings and data.
- Nothing loops in the reader's peripheral vision while they read long text, so no loops next to paragraphs over 60 words.

**Details that signal "high budget"**
- 1px hairlines (`rgba(255,255,255,.08)` on dark, `#C7C8AE` on light). A consistent radius scale (Section 5).
- Shadows from the scale only. Dark cards get deep soft shadows; light cards get almost none.
- Focus states: `outline:2px solid #DAEE42; outline-offset:3px` on every interactive element.
- Hover states on every card that links somewhere (lift −4px, as in Section 5).

---

## 19. QA Checklist (run before handing over)

**Viewports:** 1920×1080 · 1440×900 · 1366×640 · 1024×768 · 768×1024 · 390×844 · 360×640 · 844×390.

**Hero**
- [ ] `hero.offsetHeight === parseFloat(getComputedStyle(hero).minHeight)` at every size except tiny phones (where it may grow, but never clip)
- [ ] `document.documentElement.scrollWidth === innerWidth` (no horizontal scroll)
- [ ] The copy and stage rectangles don't overlap on desktop; the stage is centred in its column
- [ ] The left copy is readable during every frame of every loop
- [ ] The breadcrumb matches the BreadcrumbList schema; there is exactly one H1

**Motion**
- [ ] Zero console errors and warnings
- [ ] Hard-reload 3×: no flash of unstyled or then-hidden content
- [ ] Fast-scroll to the bottom and back: nothing stuck invisible, nothing re-animating
- [ ] Resize across 1024px both ways: pins revert, no leftover transforms, the hero refits
- [ ] Switch tabs for 30s and return: loops resume smoothly (no catch-up jumps)
- [ ] DevTools → Rendering → `prefers-reduced-motion: reduce`: everything visible, nothing moves
- [ ] Performance recording (6s on the hero): no long tasks > 50ms after load, CLS 0, the only animated properties are transform/opacity/clip-path/stroke-dashoffset

**Site-wide chrome** (Sections 8–11): floating Call/WhatsApp, back-to-top, sticky audit strip, 2–3 mid-page banners, scroll progress bar, breadcrumb + schema.

Automated check (Python + Playwright, `pip install playwright`, using the installed Chrome):
```python
from playwright.sync_api import sync_playwright
SIZES=[(1920,1080),(1440,900),(1366,640),(1024,768),(768,1024),(390,844),(360,640),(844,390)]
with sync_playwright() as p:
    b=p.chromium.launch(channel="chrome")
    for w,h in SIZES:
        ctx=b.new_context(viewport={"width":w,"height":h},is_mobile=w<1024,has_touch=w<1024)
        pg=ctx.new_page(); errs=[]
        pg.on("pageerror",lambda e:errs.append(str(e)))
        pg.on("console",lambda m:errs.append(m.text) if m.type in("error","warning") else None)
        pg.goto("file:///PATH/TO/page.html"); pg.wait_for_timeout(4000)
        r=pg.evaluate("""()=>{const h=document.querySelector('.bmx-hero');return{fit:getComputedStyle(h).getPropertyValue('--fit'),
          fits:h.offsetHeight<=parseFloat(getComputedStyle(h).minHeight)+1,hscroll:document.documentElement.scrollWidth>innerWidth}}""")
        print(w,h,r,errs); pg.screenshot(path=f"hero-{w}x{h}.png"); ctx.close()
    b.close()
```

---

## 20. Prompt Template (paste with this file)

```
Use the attached Brainmine design system (v3) exactly.
Build a standalone HTML page for: <PAGE NAME> — URL: https://www.brainminetech.com/<slug>.html
Niche: <niche>  →  hero recipe: <data-graphic from 14.1/14.3>, arrangement <A|B>
Hero chips: <3 words> · tile icon: <lucide name> · metric: <value + label>
Breadcrumb: Home / <Parent> / <Page>
Content (copy verbatim, every line): <paste>
Section layouts in order (from Section 17): <#, #, #, …>  (no repeats; mid-page audit banner per 9b)
Motion: H2s use <split-lines | split-lines-fade | split-words-mask>; body seed = "<slug>"
Run the Section 19 QA checklist and report the results.
```

---

## How to reuse this across the whole Brainmine project
Keep this file as your standing brand reference. For any new page — a different service, a different city/location, a portfolio page, a landing page for a campaign — paste this document with the Section 20 prompt template. Because the system is described independently of any single page's content, it produces a page that looks native to the site whatever the topic: same palette, type scale, component recipes and dark/light section rhythm, but **a different hero composition (Section 14) and a different section-layout sequence (Section 17)** for every page.

**Site-wide checklist — include on every page, not just the ones that ask for it:**
- [ ] Hero v3: fits one screen, `--fit` auto-scaling, centred copy column (Section 12)
- [ ] Right-side hero graphic: niche recipe + arrangement A/B, 6 foreground elements, interactive, CSS/SVG only (Sections 13–14)
- [ ] GSAP 3.13 + Motion Engine + Hero JS + signatures pasted verbatim; `bm-js` head snippet (Sections 12.3, 15)
- [ ] Section layouts from the library, no repeats in a row (Section 17)
- [ ] Floating Call + WhatsApp buttons (Section 8), with `#toTop` stacked above them
- [ ] Sticky bottom-left free-audit strip (Section 9a)
- [ ] Mid-page audit banner, repeated 2–3× per the placement table (Section 9b)
- [ ] Top scroll-progress indicator (Section 10)
- [ ] Breadcrumb nav in the hero + matching `BreadcrumbList` schema in `<head>` (Section 11)
- [ ] QA checklist passed (Section 19)
