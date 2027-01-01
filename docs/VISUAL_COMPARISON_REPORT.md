# Visual Comparison Report — Reference vs Implementation

**Reference URL:** `https://keyb.vercel.app/`  
**Implementation URL:** `http://localhost:3100/` (`next start` production build)  
**Viewports Validated:** `1440×900` (Desktop), `1280×800` (Laptop), `768×1024` (Tablet), `390×844` (Mobile)

---

## 1. Visual & Geometric Comparison Matrix

### Homepage (`/`) — Desktop `1440×900`
| Element | Reference (`keyb.vercel.app`) | Implementation (`localhost:3100`) | Variance / Notes |
|---|---|---|---|
| `<main>` box | `576 × 2980.11px` (`x: 424.4, y: 80`) | `576 × 2979.31px` (`x: 424.4, y: 80`) | `0.8px` total vertical difference across ~3,000px (`0.03%`) |
| Hero (`Keyb` + subtitle) | `576 × 72px` (`x: 424.4, y: 80`) | `576 × 72px` (`x: 424.4, y: 80`) | Exact match (`0px` delta) |
| Section 1 (Preview + Code Card) | `576 × 714.8px` (`y: 232`) | `576 × 714.8px` (`y: 232`) | Exact match (`0px` delta) |
| Preview Pane & Keyboard Chassis | `574.4 × 466px`, chassis `828.8 × 305.2px` | `574.4 × 466px`, chassis `828.8 × 305.2px` | Exact match (`esc`–`F9` framing identical) |
| Code Pane | `574.4 × 247.2px` | `574.4 × 247.2px` | Exact match (`github-light` Shiki colors & `1–10` gutter) |
| Section 2 (`Installation`) | `576 × 371.2px` (`y: 1026.8`) | `576 × 370.4px` (`y: 1026.8`) | `0.8px` delta; tab widths (`49.6px`, `41.2px`) & offsets (`24px`, `73.6px`, `123.2px`, `164.4px`) match |
| Section 3 (`Usage`) | `576 × 183.2px` | `576 × 183.2px` | Exact match (`0px` delta) |
| Section 4 (`Event Callback Usage`) | `576 × 404.8px` | `576 × 404.8px` | Exact match (`0px` delta) |
| Section 5 (`API Reference`) | `576 × 486.2px` | `576 × 486.2px` | Exact match (`0px` delta) |
| Section 6 (`KeyboardInteractionEvent`) | `576 × 267.91px` | `576 × 267.91px` | Exact match (`0px` delta) |
| Footer (`made by @himanhacks`) | `576 × 15.99px` | `576 × 15.99px` | Exact match (`0.8px` vertical offset from Sec 2) |

### Homepage (`/`) — Mobile `390×844`
| Element | Reference | Implementation | Variance / Notes |
|---|---|---|---|
| `<main>` box | `335.2 × 3245.49px` (`x: 20, y: 40`) | `335.2 × 3276.66px` (`x: 20, y: 40`) | `~31px` delta in stacked single-column tables below fold |
| Hero | `335.2 × 72px` (`y: 40`) | `335.2 × 72px` (`y: 40`) | Exact match (`0px` delta) |
| Section 1 | `335.2 × 634.8px` (`y: 152`) | `335.2 × 634.8px` (`y: 152`) | Exact match (`esc`–`F4` visible, `F5` clipped, scrollbar identical) |
| Footer | `335.2 × 15.99px` | `335.2 × 15.99px` | Exact match |

### Subpage (`/preview`) Across Breakpoints
| Viewport | Reference Keyboard Box | Implementation Keyboard Box | Notes |
|---|---|---|---|
| `1440×900` (`lg:scale-100`) | `828.8 × 305.2px` | `828.8 × 305.2px` | All 84 keys unclipped, `← Back` + 6-theme switcher + footer centered |
| `1280×800` (`lg:scale-100`) | `828.8 × 305.2px` | `828.8 × 305.2px` | Identical |
| `768×1024` (`md:scale-80`) | `663.04 × 244.16px` | `663.04 × 244.16px` | Identical `80%` scaling |
| `390×844` (`scale-40`) | `331.52 × 122.08px` | `331.52 × 122.08px` | Identical `40%` fit with zero clipping |

---

## 2. Iterative Visual Fixes Performed During Validation
1. **Font Variable Scoping Fix (Initial Run → Final Run):**
   - *Issue Found:* Initial screenshot (`final_step_36.png`) revealed body and keycap text falling back to default browser serif because `next/font` CSS variables (`--font-manrope`, `--font-jetbrains-mono`) were attached to `<body>` rather than `<html>`, where Tailwind v4's `:root` `--font-sans`/`--font-mono` tokens resolve.
   - *Fix:* Moved `${manrope.variable} ${jetbrainsMono.variable}` to `<html>` in `src/app/layout.tsx` and bound `html`/`body` and `code`/`pre` explicitly in `src/app/globals.css`.
   - *Result:* Hero height aligned from `52px` to exact `72px` and all typography across `/` and `/preview` visually matched the reference.
2. **Subpixel Tab & Theme Pill Indicator Precision:**
   - *Fix:* Replaced integer `offsetLeft`/`offsetWidth` reads with `getBoundingClientRect()` deltas in `InstallTabs` and `ThemeSwitcher`, aligning `pnpm`/`yarn`/`npm`/`bun` underline offsets (`24px`, `73.6px`, `123.2px`, `164.4px`) to `0.1px` parity.

---

## 3. Archived Visual Evidence (`docs/screenshots/`)
- **Reference:**
  - `docs/screenshots/reference/home-desktop-top-1440.png`
  - `docs/screenshots/reference/home-desktop-mid-1440.png`
  - `docs/screenshots/reference/home-desktop-bottom-1440.png`
  - `docs/screenshots/reference/preview-desktop-1440.png`
  - `docs/screenshots/reference/home-mobile-390.png`
- **Implementation:**
  - `docs/screenshots/implementation/home-desktop-top-1440.png`
  - `docs/screenshots/implementation/preview-desktop-1440.png`
  - `docs/screenshots/implementation/home-mobile-390.png`
