# Detours Website — Claude Reference

Internal reference for AI assistants working on `detours-website`.  
Stack: **Next.js 16**, **React 19**, **Tailwind 4**, deployed on **Vercel**.

---

## Homepage architecture

### December 23 local redesign

The branch uses server-rendered StorySections with client islands for LoadExample and ContactForm. DemoSection is shared between the homepage and /contact. The desktop hero uses quarry-sunset.webp. The walkthrough shows sample data only. The shared navbar uses #demo on the homepage. No automatic submissions or customer logos. Preserve the three explicit sample controls and native anchor navigation.

The sections describing HomeEnhancer, the pinned yard background and the 3D handoff below document the previous design. Those components are retained for reference and are not mounted in this redesign.

### Interactive product walkthrough

HaulDemo is a local simulation shared by the home and app tour routes. Its illustrated map is schematic. FleetWidgets contains the user-initiated yard film, sample assistant tasks, five-day owner chart and time calculator. Nothing in these examples calls the live app. Use the existing yard clip on explicit play only. Keep the still visible until playback succeeds. Native CSS view timelines provide progressive scroll reveals. Keep reduced motion and small screens functional without a scroll library.

### Site-wide layouts on the redesign branch

All 13 sitemap routes share the light navigation, cream background and dark footer. FleetPages.tsx supplies Intro, NextStep, PolicyPage and the policy directory. Features and app tour use native disclosure controls. The two images cab-ticket.webp and fleet-road.webp are illustrations generated for the site. The mobile menu switches at 1024px. Keep the existing Stripe link fallback and contact action when styling pricing or trial links.

Marketing trial length comes from lib/trial.ts. The owner confirmed 14 days to match the account agreement. Other legal deadlines remain unchanged.

### Previous homepage architecture

| File | Role |
|------|------|
| `app/page.tsx` | Server entry — wraps story in `#home-story` |
| `components/story/StorySections.tsx` | **Server component** — all 6 act sections, copy, links, tickers |
| `components/story/HomeEnhancer.tsx` | **Client component** — Lenis + GSAP, mounts `SceneCanvas` after hydration |
| `components/story/Stagger.tsx` | Server-safe heading/reveal markup (`data-stagger`, `data-reveal`) |
| `components/three/SceneCanvas.tsx` | R3F fixed canvas, scroll-driven camera (`scrollBus.p`) |
| `components/three/scrollBus.ts` | Mutable `{ p }` plus `yardCover` / `sceneProgress` for the photo→3D handoff |

```tsx
// app/page.tsx pattern — do not collapse back into one "use client" file
<div id="home-story" className="relative">
  <HomeEnhancer />   {/* canvas + scroll JS */}
  <StorySections />  {/* visible SSR HTML */}
</div>
```

**Acts:** Hero → Dispatch → Live Tracking → POD/Invoice → AI Agents → Finale.

---

## CLS rules (critical)

Speed Insights hit **CLS 0.26** after the Jul 3 cinematic rewrite. Fixed in `9813fdc`.

### Do

- Keep story copy in `StorySections.tsx` (server-rendered).
- Use `adjustFontFallback: true` + explicit `fallback` on all `next/font/google` entries in `app/layout.tsx`.
- Use `min-h-svh` (not `dvh`) for viewport-height heroes.
- Preload JetBrains Mono (`preload: true`) — HUD labels and footer use it.
- Let `next/font` own `--font-*` variables — **never** override them in `globals.css` with plain `sans-serif` (see comment at top of `globals.css`).

### Do not

- **Do not re-add `app/loading.tsx`** with a tall placeholder (`minHeight: 60vh`). It caused a sitewide footer jump on hydration.
- **Do not make the whole homepage `"use client"`** — content ended up in `<div hidden id="S:0">` and visible `<main>` showed only "Loading".
- **Do not use `100dvh`** on heroes — mobile toolbar resize shifts the footer (fixed Jun 5 in `d750cf7`).

### Fonts (layout.tsx)

- Display: **Big Shoulders** → `--font-bigshoulders`
- Body: **Archivo** → `--font-archivo`
- Mono/HUD: **JetBrains Mono** → `--font-jetbrains`

### Buttons

- `.btn-primary` uses `#d35400` (not `#ff6a00`) for WCAG contrast on white text.

---

## Mobile headline wrap

Word-mask headings (`StaggerHeading`) need **real text spaces between mask spans**, not `&nbsp;` inside spans:

```tsx
// Stagger.tsx — space BETWEEN inline-block masks so lines wrap on 390px viewports
{wi < words.length - 1 ? " " : null}
```

HUD kickers use `flex-wrap` + normal spaces (not `&nbsp;//&nbsp;`).

Verify: 390px viewport, `doc.scrollWidth === 390`, `overflowing elements: 0`.

### Line-level spaces too (a11y + SEO)

`StaggerHeading` needs a space between **line** spans as well as between word
masks. Without it `textContent` collapses across the line break:

```
"THE OPERATING SYSTEMFOR AGGREGATE FLEETS"   // before
"THE OPERATING SYSTEM FOR AGGREGATE FLEETS"  // after
```

`innerText` is layout-aware so the bug is invisible in the browser, but
`textContent` is what screen readers and SERP/social snippet scrapers consume.
The line spans are `block`, so the extra text node is discarded in block layout —
**zero visual change**. Fixed Aug 15 2026; applies to every `StaggerHeading`
site-wide, not just the homepage `h1`.

```tsx
// Stagger.tsx — wrap the line span in a Fragment keyed by li, then:
{li < lines.length - 1 ? " " : null}
```

Verify with the DOM, not curl — words live in separate mask spans, so
`"SYSTEM FOR"` is **never** contiguous in raw HTML (same reason
`"OPERATING SYSTEM"` isn't; see Verification commands):

```js
document.querySelector("h1").textContent.includes("SYSTEM FOR")  // true
```

---

## Hydration crash — `useSyncExternalStore` snapshot rule (critical)

Jul 3 incident: homepage rendered fine on the server, then crashed to `app/error.tsx`
("We hit a bump") after hydration. Fixed in `41b6391`.

**Cause:** `HomeEnhancer`'s `readClientEnv()` built a **new object on every call**.
`useSyncExternalStore` compares snapshots by reference, so React saw a "changed"
store every render → infinite re-render loop → error boundary.

**Rule:** any `getSnapshot` passed to `useSyncExternalStore` must return a
**referentially stable** value. In `HomeEnhancer.tsx` this is done with a
module-level `clientEnvCache` (computed once, reused) plus a constant
`SERVER_ENV` object for the server snapshot. Do not inline object literals in
`getSnapshot`, and keep primitives (like `useIsClient`'s `() => true`) as-is —
primitives compare by value and are safe.

**Symptom to recognize:** server HTML correct, client shows the error page with a
`Ref: …` digest, no build error. Check the browser console for
"maximum update depth" / getSnapshot warnings.

---

## 3D scene (R3F) — after the yard, not under it

`SceneCanvas` mounts from `HomeEnhancer` with `next/dynamic` (`ssr: false`) on the tick after hydration. It stays under the fixed yard (`z-index: 1`) until scroll progress leaves the hero.

`yardCover(p)` holds the photo and the `.story-rest` cream veil (`--story-veil`) at full opacity through `0.07`, then fades them out by `0.16`. `sceneProgress(p)` keeps the camera on the opening pose until that fade finishes, then maps the rest of the page onto the flight. The grid is the 3D ground you enter. It must not be visible while the truck photo is up.

- Do not GSAP-pin the hero. Pinning crashed hydration (`insertBefore` → “We hit a bump”).
- Do not put `.blueprint-grid` behind the yard photo.
- **`Truck.tsx` was removed** — do not re-add.

### Reduced motion

- `HomeEnhancer`: skips Lenis/GSAP when `prefers-reduced-motion: reduce`.
- CSS: decorative animations gated in `@media (prefers-reduced-motion: no-preference)` in `globals.css`.
- `HeroYardVideo` does not set `src` under reduced motion (poster only).

---

## Dependencies (homepage only)

```
@react-three/fiber  @react-three/drei  three
gsap  lenis  lucide-react
```

`next.config.ts` → `optimizePackageImports: ["lucide-react", "gsap"]`.

---

## Deleted / obsolete (do not restore without reason)

| Removed | Why |
|---------|-----|
| `app/loading.tsx` | CLS regression |
| `components/story/HomeExperience.tsx` | Split → `StorySections` + `HomeEnhancer` |
| `components/three/Truck.tsx` | Built but never mounted in scene |
| `HeroWidgets`, `HeroCopy`, `Tesseract`, `StatCounter`, `StepNumber` | Old homepage; zero imports |

---

## Skip link (app/layout.tsx)

First focusable element in `<body>`, targeting `<main id="main">`. Uses Tailwind's
`sr-only` / `focus:not-sr-only` — do **not** hand-roll a clip-path class or add
anything to `globals.css` for it.

**Gotcha:** it must outrank the navbar. `Navbar` is `sticky top-0 z-50` and comes
*after* the link in DOM order, so at an equal `z-50` the header paints over the
focused link and hides it inside its 64px band. Verified with
`document.elementFromPoint` at the link's center returning `HEADER`. Use
`focus:z-[60]`.

---

## Other pages

- Inner pages use `AnimatedSection` (IntersectionObserver + CSS `.reveal`) — not GSAP.
- Legal: `privacy`, `terms`, `account-agreement`, `driver-disclosure`.
- Marketing: `features`, `fleet-owners`, `pricing`, `ai-automation`, `screens`, `about`, `contact`.
- Navbar/Footer: light glass theme, brand orange `#ff6a00` (logo/accent; buttons use `#d35400`).

---

## Commit timeline (homepage + CLS)

| Commit | Date | Summary |
|--------|------|---------|
| Local demo | Dec 23, 2026 | Glass product menu, interactive trip, owner totals, agent examples and calculator. |
| Local redesign | Dec 23, 2026 | Quarry hero, interactive sample load, inline demo form, contact layout and shared navigation and footer. |
| `3a7f412` | Aug 15 | Mobile menu collapses to 0px — killed the phantom click strip |
| *(this branch)* | Aug 15 | QA fixes: heading line spaces, fuel surcharge cell, 44px tap target, skip link |
| `41b6391` | Jul 3 | Hydration crash fix: cache `useSyncExternalStore` snapshot |
| `5c6a9a2` | Jul 3 | react-hooks lint cleanup (introduced the `useSyncExternalStore` switch) |
| `c8719a7` | Jul 3 | Cinematic 3D scroll homepage rewrite |
| `c78ce5f` | Jul 3 | Mobile headline wrap fix |
| `9813fdc` | Jul 3 | CLS fix: SSR split, fonts, drop loading, cleanup |
| `d750cf7` | Jun 5 | Prior CLS fix: `svh`, font fallback hygiene |

---

## Verification commands

```bash
npm run build          # must pass; no Big Shoulders font override warning
npm run test:e2e       # build + Playwright regressions (SSR, click-strip, overflow, a11y)
npm run storybook      # isolate Navbar / Footer / GlassCard / FeatureCard / StaggerHeading
npm run build-storybook
npm run dev            # local preview

# Manual SSR check still valid (production server):
npm run build && npm run start -- -p 3456
curl -s http://localhost:3456/ | grep -c "OPERATING"  # expect ≥1 (headline is per-word mask spans — "OPERATING SYSTEM" is never contiguous in HTML)
curl -s http://localhost:3456/ | grep "Loading"                # expect no match in <main>
```

### 2026 design infra (no redesign)

| Tool | Role |
|------|------|
| Playwright (`e2e/`) | Encodes AGENTS.md gates: SSR story copy, mobile-menu click-strip at 390/768/1440/1920, 390px overflow, skip link + 44×44 toggle |
| Storybook (`.storybook/`) | Same `globals.css` + brand fonts; stories for `Navbar`, `Footer`, `GlassCard`, `FeatureCard`, `StaggerHeading` only — **not** WebGL/`HomeEnhancer` |
| Tailwind v4 | Every custom rule in `globals.css` lives in `@layer base` or `@layer components` (keyframes may stay unlayered) |

After homepage / CSS / Navbar changes: `npm run build && npm run test:e2e`.

### Homepage WebGL load (P1)

`HomeEnhancer` mounts `SceneCanvas` behind the yard and fades the photo off after the hero. Do not pin the hero, and do not show the grid while the yard photo is opaque.

### Homepage hero yard video

The prior design used the following setup.

The homepage opens on a **fixed** live-bottom yard (`/media/yard-sideload.mp4`, poster `/media/yard-sideload.jpg`) rendered once in `StorySections` (`YardBackdrop`). Tractor + rounded aluminum live-bottom, loader **beside the mid-body on the right** dumping into the tub (not the rear). On desktop the MP4 loops, then `HomeEnhancer` fades that yard into the R3F scene via `yardCover` / `sceneProgress`. On phones (`pointer: coarse` or ≤767px): **poster still only** (video `display:none` + `src` stripped), **no WebGL**, **no Lenis** (native scroll), yard stays up the whole page. Instagram/iOS autoplay vs cream-wash contrast was a lose-lose (Nov 4 2026) — do not reintroduce the mobile yard loop without a real device proof. Desktop MP4 must stay silent Baseline H.264 (`-an`). Do not GSAP-pin the hero. Reduced motion never mounts the canvas.

### CSP (enforcing)

`next.config.ts` sends `Content-Security-Policy` (enforcing) with `frame-ancestors 'self'` and `X-Frame-Options: SAMEORIGIN`. If a third-party script breaks, widen the matching directive — do not drop `frame-ancestors`.

### Contact form abuse controls

`sendContactEmail` already has:

- Honeypot field (`website`) — bots that fill it get a fake success  
- In-memory IP rate limit — 5 submissions / hour / IP  
- Header/body sanitization — strips CR/LF/control chars; `replyTo` set to the submitter email  

**Cloudflare Turnstile is optional and deferred.** The form is not being spammed yet. Do **not** push the owner to sign up at https://dash.cloudflare.com or add Turnstile keys unless spam volume becomes a problem. When that happens:

1. Create a free Turnstile widget (hostname `detours-app.com`)  
2. Set Vercel env: `NEXT_PUBLIC_TURNSTILE_SITE_KEY` + `TURNSTILE_SECRET_KEY`  
3. Redeploy — the widget and server verify path are already wired in `ContactForm` / `lib/turnstile.ts`

Without keys, Turnstile is skipped (server warning in production only); honeypot + rate limit still run.

---

## Site URL

- Production: `https://detours-app.com` (`NEXT_PUBLIC_SITE_URL`)
- App Store CTA: `https://apps.apple.com/app/id6769499953`

---

*Updated Dec 23, 2026. See the local redesign note above for the current branch.*
