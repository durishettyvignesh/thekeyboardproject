# Reference Website Analysis — Keyb (`https://keyb.vercel.app/`)

**Inspection Date:** 2026-12-31  
**Reference URL:** `https://keyb.vercel.app/` (routes inspected: `/` and `/preview`)  
**Methodology:** Live browser inspection across four viewports (`1440×900`, `1280×800`, `768×1024`, `390×844`), DOM/attribute inspection, stylesheet extraction (`/_next/static/chunks/4bf4d66412e25fad.css`), network observation, interactive state testing (keyboard pointer/keydown press physics, tabs, copy buttons, theme switching), and screenshot inspection.

> Throughout this document, **Observed Facts** are distinguished from **Inferences / Implementation Notes**.

---

## 1. Website Structure & Routes

- **Observed Facts:**
  - The site consists of two public routes served over Next.js App Router (`<html lang="en" class="light">`):
    1. `/` — Minimalist single-column component showcase and documentation page (`576px` max-width centered column).
    2. `/preview` — Full-screen interactive keyboard playground featuring all 84 keys unclipped, a `Back` navigation pill, a 6-theme switcher (`Classic`, `Mint`, `Royal`, `Dolch`, `Sand`, `Scarlet`), and the footer.
  - Neither route includes a persistent top `<header>` or `<nav>` bar.
  - Both routes share the `made by @himanhacks` `<footer>` (`https://x.com/himanhacks`).
  - Browser console recorded `0` runtime JS errors. One network `404` was observed on `/`: `GET /sounds/sound.ogg?_rsc=1r34m`, caused by Next.js `<Link href="/sounds/sound.ogg">` attempting an RSC prefetch on a static audio asset.

---

## 2. Page-by-Page Breakdown

### Route `/` (Homepage / Documentation)

Layout container: `min-h-screen p-5 py-10 md:py-20` wrapping `<main class="w-full max-w-xl mx-auto space-y-10 md:space-y-20">`.

1. **Section 0 — Hero Header** (`div.space-y-1`, `576 × 72px` on desktop)
   - `<h1>` (`text-lg font-medium`): `Keyb`
   - `<p>` (`text-sm text-neutral-800`): `A Keychron K2 inspired keyboard component with optional haptics and mechanical sound effects.`
2. **Section 1 — Interactive Preview & Code Card** (`rounded-xl overflow-hidden border border-neutral-200`, `576 × 714.8px` on desktop)
   - **Top Preview Pane** (`p-10 md:p-20 relative bg-white overflow-hidden border-b flex items-start justify-start`, `574.4 × 466px`):
     - Renders `<Keyboard theme="classic" enableHaptics enableSound />` (`828.8 × 305.2px`) inside `inline-block mx-auto`.
     - Because the card is `576px` wide and `overflow-hidden` with `p-10 md:p-20`, the keyboard intentionally clips on the right (on desktop showing `esc`–`F9`, `Q`–`O`, `A`–`K`, `Z`–`,`, and the left half of `Space`).
     - Top-right `absolute top-2 right-2` expand button (`24 × 24px`, outline icon button with `lucide-maximize`) links to `/preview`.
   - **Bottom Code Pane** (`relative bg-neutral-50`, `574.4 × 247.2px`):
     - Shiki `github-light` 10-line TSX example with `.code-with-lines` right-aligned line numbers (`1`–`10`) and a `24 × 24px` `Copy` button top-right.
     - Horizontal scrolling activates via `overflow-x-auto` when lines exceed container width (e.g., line 6 at `787.6px`).
3. **Section 2 — Installation** (`div.space-y-7`, `576 × 371.2px` on desktop)
   - `<h2>` (`text-lg font-medium`): `Installation`
   - **Step 1**: `1. Run the following command` + tabbed CLI card (`rounded-xl bg-neutral-50 border overflow-hidden relative`):
     - Header bar (`px-4 shadow-[inset_0_-1px_0_0] shadow-border`) with shadcn 3×3 grid icon (`16×16px`), 4 tabs (`pnpm`, `yarn`, `npm`, `bun`), animated `2px` (`h-0.5`) black underline indicator, and top-right `Copy` button.
     - Tabpanel shows Shiki-highlighted CLI command for each package manager (`pnpm dlx shadcn@latest add ...`, `yarn shadcn@latest add ...`, `npx shadcn@latest add ...`, `bunx --bun shadcn@latest add ...`).
   - **Step 2**: `2. Download the sound.ogg and place it in your public/sounds/ folder, or just run below commands:`
     - `sound.ogg` is an underlined medium link to `/sounds/sound.ogg`.
     - `public/sounds/` is styled as an inline monospace pill (`bg-neutral-200/60 rounded-md px-2 font-mono`).
     - Below: 2-line Shiki bash block (`mkdir -p public/sounds` and `curl -L https://keyb.himan.me/sounds/sound.ogg -o public/sounds/sound.ogg`) with a `Copy` button.
4. **Section 3 — Usage** (`div.space-y-7`, `576 × 183.2px` on desktop)
   - `<h2>`: `Usage`
   - Two single-line Shiki code cards (`bg-neutral-50 border rounded-xl p-4`, no line numbers), each with a `Copy` button:
     1. `import { Keyboard } from "@/components/ui/keyboard"`
     2. `<Keyboard enableHaptics={true} enableSound={true} theme="mint" />`
5. **Section 4 — Event Callback Usage** (`div.space-y-7`, `576 × 404.8px` on desktop)
   - `<h2>`: `Event Callback Usage`
   - 15-line Shiki TSX code block with `.code-with-lines` line numbers (`1`–`15`) and a `Copy` button showing `onKeyEvent`.
6. **Section 5 — API Reference** (`div.space-y-7`, `576 × 486.2px` on desktop)
   - `<h2>`: `API Reference`
   - Rounded bordered table card (`rounded-xl border border-neutral-200 bg-neutral-50 overflow-hidden`) implemented with CSS Grid (`grid-cols-1 md:grid-cols-[1fr_1.25fr_0.9fr_1.7fr]`).
   - White header (`Prop`, `Type`, `Default`, `Description`) + 6 rows (`className`, `theme`, `enableHaptics`, `enableSound`, `soundUrl`, `onKeyEvent`).
7. **Section 6 — KeyboardInteractionEvent** (`div.space-y-7`, `576 × 267.91px` on desktop)
   - `<h2>`: `KeyboardInteractionEvent`
   - Rounded bordered table card (`grid-cols-1 md:grid-cols-[1fr_1fr_2fr]`) with white header (`Field`, `Type`, `Description`) + 3 rows (`code`, `phase`, `source`).
8. **Footer** (`mt-14 md:mt-20 text-xs text-neutral-500 text-center`)
   - `made by @himanhacks` (`@himanhacks` links to `https://x.com/himanhacks`).

### Route `/preview` (Fullscreen Interactive Playground)

Layout container: `min-h-screen flex gap-20 flex-col items-center justify-center overflow-hidden`.

1. **Floating Back Button** (`fixed top-20 w-full max-w-xl mx-auto px-5`):
   - `24px`-tall outline pill button (`← Back`) aligned to the left edge of the `576px` documentation column.
2. **Center Stack** (`flex flex-col items-center gap-14`):
   - Full unclipped 84-key `<Keyboard>` wrapped in responsive scaling classes (`inline-block scale-40 sm:scale-60 md:scale-80 lg:scale-100`).
   - 6-theme segmented pill switcher (`Classic`, `Mint`, `Royal`, `Dolch`, `Sand`, `Scarlet`) inside `rounded-full border border-neutral-200 p-1 max-w-[90vw] overflow-x-auto no-scrollbar` with an animated `bg-neutral-700` sliding pill behind the active label.
3. **Footer**: Same centered `made by @himanhacks` footer below.

---

## 3. Design Language

- **Observed Facts:**
  - Crisp, restrained Swiss/shadcn developer documentation aesthetic: pure white `#ffffff` canvas, `#fafafa` (`neutral-50`) code & table surfaces, `1px` `#e5e5e5` / `#e5e4e2` hairline borders, `12px` (`rounded-xl`) cards, and generous `80px` vertical breathing room on desktop.
  - The tactile, physical center-piece is an **84-key 75% Keychron K2-inspired mechanical keyboard** built entirely from layered HTML/CSS geometry and inline SVG icons—zero bitmap textures or WebGL canvases.
  - Every keycap achieves a 3D sculpted appearance via:
    - A `50px`-tall translucent outer key skirt (`rounded-[4px] rounded-t-[12px]`, `border-black/40`, `80%` opacity of cap hue).
    - Two diagonal bottom corner bevel lines (`h-px w-8 rotate-70` and `-rotate-70`, `bg-black/30`) that visibly flare out (`rotate-60` / `-rotate-60`) when pressed.
    - A `37px`-tall raised inner cap face (`rounded-[6px]`, `border border-t-0 border-black/40`) with top-aligned (`p-1`, `flex-col justify-between`) `9px` legends and `10px`/`12px` Tabler icons.

---

## 4. Typography & Color Observations

- **Fonts (Observed via `@font-face` and body classes):**
  - Primary sans-serif: `Manrope` (weights `200..800`, mapped to `--font-inter` / `--default-font-family`).
  - Monospace: `JetBrains Mono` (weights `100..800`, mapped to `--font-roboto-mono` / `--default-mono-font-family`), with ligatures active (`=>` renders as `⇒` in `API Reference`).
- **Type Scale (Observed):**
  - `18px` (`text-lg`, `font-medium`, `500`): `h1` (`Keyb`), `h2` section headings.
  - `14px` (`text-sm`, line-height `1.4286`): prose, code blocks, CLI tabs.
  - `12px` (`text-xs`, line-height `1.3333`): API tables, footer, `/preview` `Back` & theme pills.
  - `9px` (`text-[9px]`, `font-medium`): keyboard keycap legends.
- **Colors (Observed):**
  - Page background `#ffffff`, primary text `#0a0a0a`, body copy `#262626`, muted text `#525252`–`#737373`, surface `#fafafa`, border `#e5e5e5` / `#e5e4e2`, secondary button `#f4f3f1`.
  - Shiki `github-light` syntax tokens: `#032F62` (strings/args), `#D73A49` (keywords/operators/JSX brackets), `#6F42C1` (functions/CLI binaries), `#E36209` (JSX component & boolean props), `#005CC5` (CLI flags), `#24292E` (identifiers/punctuation).
  - Six verified keyboard palettes (`classic`, `mint`, `royal`, `dolch`, `sand`, `scarlet`) with theme-specific key-group assignments (`Backslash` switches between Mod and Alpha depending on theme; `Dolch` makes `Backquote` Mod and `Space` Accent; `Mint` & `Royal` apply Accent to `Escape`, `Enter`, and Arrow keys; `Sand` & `Scarlet` apply Accent to `Escape` and `Enter`).

---

## 5. Component Inventory

1. **Keyboard (`<Keyboard />`)**: 84 interactive `<button>` keys across 6 `flex` rows (`16 + 15 + 15 + 14 + 14 + 10`) inside an `828.8 × 305.2px` outer chassis (`800 × 280px` overlapping rows container).
2. **CodeBlock**: Shiki-highlighted `<pre>` block with optional `.code-with-lines` CSS counter gutter, horizontal scroll (`overflow-x-auto`), and floating `CopyButton`.
3. **CopyButton**: `24 × 24px` `bg-secondary` icon button transitioning between `Copy` and `Check` icons with blurred scale pop animation.
4. **InstallTabs**: 4-tab CLI switcher (`pnpm`, `yarn`, `npm`, `bun`) with shadcn grid glyph, sliding `2px` bottom bar, Shiki-highlighted command panel, and integrated `CopyButton`.
5. **ApiGridTable**: Responsive bordered CSS-Grid card (`Prop`/`Type`/`Default`/`Description` and `Field`/`Type`/`Description`) collapsing to single-column stack on mobile.
6. **ThemeSwitcher** (`/preview`): Rounded segmented pill track with smooth `300ms` sliding dark pill indicator (`bg-neutral-700`).
7. **Navigation Controls**: Expand `Maximize` icon button (`/` → `/preview`) and fixed `Back` pill button (`/preview` → `/`).

---

## 6. Interaction & Animation Inventory

- **Key Press (Pointer & Physical Keyboard)**:
  - Pressing via pointer (`mousedown`/`pointerdown`) or physical keyboard (`keydown` matched by `KeyboardEvent.code`, e.g., `KeyA`, `Escape`, `Space`) depresses the key housing from `h-[50px]` to `h-[45px]` (`5px` vertical travel anchored via `flex items-end`) and shifts diagonal bevel lines from `rotate-70`/`-rotate-70` to `rotate-60`/`-rotate-60` over `100ms` (`transition-all duration-100`).
  - Simultaneous multi-key presses are supported independently; `CapsLock` has no sticky state or LED.
  - Fires `onKeyEvent({ code, phase: "down" | "up", source: "pointer" | "physical" })`.
- **Sound Playback (`enableSound`)**:
  - Fetches and decodes `soundUrl` (`"/sounds/sound.ogg"`) via Web Audio API `AudioContext.decodeAudioData`. Plays key-specific sprite slices on both `"down"` and `"up"` phases.
- **Haptics (`enableHaptics`)**:
  - Triggers short tactile feedback (`25ms` vibration via `navigator.vibrate` where supported).
- **UI Transitions**:
  - Installation tab indicator: `transition-[width,translate] duration-200 ease-in-out`.
  - Theme pill indicator: `transition-all duration-300 ease-[cubic-bezier(0.25,0.1,0.25,1)]`.
  - Copy icon swap: scale + blur pop transition (`lucide-copy` ↔ `lucide-check`).
  - Footer link: `transition-all ease-out duration-300` underline/color darken.
- **Unused Animation Token Observed**:
  - `@keyframes docs-enter` / `.docs-reveal` is present in CSS (`420ms cubic-bezier(.16, 1, .3, 1)`), though `0` DOM elements attach it in the live build.

---

## 7. Responsive Behaviour

| Viewport | Outer Padding & Gap | Main Width | Keyboard on `/` | API Tables | `/preview` Keyboard Scale |
|---|---|---|---|---|---|
| `1440×900` (Desktop) | `p-5 py-20`, `gap-20` (`80px`) | `576px` (`max-w-xl`) | Unscaled `828.8×305.2px`, clipped at right (`esc`–`F9`) | 4-col & 3-col grids | `lg:scale-100` (`828.8×305.2px`) |
| `1280×800` (Laptop) | `p-5 py-20`, `gap-20` (`80px`) | `576px` | Identical to `1440px`, narrower outer margins | 4-col & 3-col grids | `lg:scale-100` (`828.8×305.2px`) |
| `768×1024` (Tablet) | `p-5 py-20`, `gap-20` (`80px`) | `576px` (`>= 48rem`) | Identical to desktop (`md` active) | 4-col & 3-col grids | `md:scale-80` (`663.0×244.2px`) |
| `390×844` (Mobile) | `p-5 py-10`, `gap-10` (`40px`) | `335.2px` | `p-10` container (`386px` tall), clipped (`esc`–`F4`) | 1-col stacked rows | `scale-40` (`331.5×122.1px`, fits cleanly) |

---

## 8. Important Visual Details

- Keycap legends sit near the **top-center** of the `37px` face (`p-1 flex-col justify-between`), giving single-character keys (`Q`, `esc`, `tab`, `shift`) an authentic top-aligned keycap feel while dual-legend keys (`!`/`1`, `F1`+icon) span top and bottom.
- Inner bezel height (`h-[278px]`) combined with `-space-y-1 -translate-y-1` on the `280px` row stack creates a snug, shadow-recessed perimeter inside the `p-3` chassis.
- `border-black/40` and `bg-black/30` corner lines stay constant across all 6 themes (even dark `Royal` and `Dolch`), maintaining subtle depth without theme-specific overrides.
- Note an unusual CSS custom variable mapping on the reference site: Tailwind's `Manrope` variable is internally named `--font-inter` and `JetBrains Mono` is named `--font-roboto-mono` (likely an evolution artifact from an earlier font pairing).

---

## 9. Unavailable / Inaccessible Elements & Limitations

1. **Private Source Repository & Registry JSON**: We did not copy private source code or scrape `https://keyb.himan.me/r/keyboard.json`. Everything is engineered cleanly from observed DOM, CSS, and interaction specifications.
2. **Exact Key-by-Key Sprite Offsets inside Original `sound.ogg`**: The exact millisecond timestamp map of the author's audio file is internal to their bundle and the `.ogg` recording is an external binary asset. **Resolution**: We will generate an original, self-hosted mechanical keyboard audio sprite (`public/sounds/sound.ogg`) with distinct synthesized down/up acoustic profiles (alpha, modifier, spacebar, enter, backspace) and map all 84 keys cleanly so `soundUrl="/sounds/sound.ogg"` works 100% locally and offline.
3. **Device Hardware Vibration**: `navigator.vibrate()` is a hardware mobile feature (`web-haptics`); on desktop browsers it is a safe no-op/guarded call while remaining implemented accurately for supported touch/mobile browsers.
4. **Open Graph / Favicon Bitmaps (`og.png`, `logo.png`)**: Not directly visible inside `/` or `/preview` DOM (`<img>` count is `0`). **Resolution**: We will create clean local vector/SVG & generated icon/OG assets for standalone completeness.

---

## 10. Implementation Recommendations (Including Reference Bug Fixes)

1. **Fix Invalid Nested Interactive HTML (`/` Expand Control)**: Replace `<a href="/preview"><button>...</button></a>` (which triggers invalid interactive nesting and pointer hit warnings) with a single `<Link href="/preview" ...>` styled identically to the `24 × 24px` outline button. Same for `/preview`'s `<Link href="/">` `Back` pill.
2. **Fix Next.js Audio Prefetch 404**: Use a standard HTML `<a href="/sounds/sound.ogg" download="sound.ogg">` (instead of Next.js `<Link>`) in Section 2 Step 2 so Next.js never fires a failing `?_rsc=` prefetch request on the `.ogg` file.
3. **Respect `prefers-reduced-motion`**: Add a clean `@media (prefers-reduced-motion: reduce)` rule so transitions and indicator slides gracefully simplify for motion-sensitive users while keeping press state clear.
4. **Interactive Ergonomics & Accessibility**: Preserve `focus-visible` keyboard ring accessibility while matching pointer click's zero-outline `focus:outline-none` aesthetic, and allow pressing physical `Fn` / `Meta` / `Arrow` / `Escape` keys cleanly without triggering browser scroll hijacking on `Space` or `Arrow` keys when focused inside `/preview` or keyboard buttons.
