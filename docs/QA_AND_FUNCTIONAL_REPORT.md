# QA, Architecture, Functional Testing & Limitations Report

## 1. Component & Architecture Summary
- `src/app/layout.tsx` — Root HTML (`className="light"`), Google Font loaders (`Manrope`, `JetBrains Mono`), SEO/OpenGraph metadata (`metadataBase` configured).
- `src/app/globals.css` — Centralized Tailwind v4 `@theme inline` tokens, `:root` semantic colors, `.code-with-lines` counter styles, `.no-scrollbar`, and `@media (prefers-reduced-motion: reduce)` support.
- `src/app/page.tsx` — Server-rendered showcase & documentation page (`/`) with pre-highlighted Shiki code blocks (`github-light`), interactive `<Keyboard />`, `<InstallTabs />`, `<ApiTable />`, and `<Footer />`.
- `src/app/preview/page.tsx` + `src/components/preview/preview-playground.tsx` — Fullscreen 84-key playground (`/preview`) with `<ThemeSwitcher />` and `← Back` navigation.
- `src/components/ui/keyboard.tsx` — Self-contained 84-key mechanical keyboard component supporting `className`, `theme`, `enableHaptics`, `enableSound`, `soundUrl`, `onKeyEvent`, multi-key simultaneous physical/pointer presses, and `100ms` sculpted keycap travel.
- `src/lib/keyboard-data.ts` & `src/lib/keyboard-themes.ts` — Pure data specification for all 84 keys and 6 color themes (`classic`, `mint`, `royal`, `dolch`, `sand`, `scarlet`).
- `src/lib/keyboard-sound.ts` & `src/lib/haptics.ts` — Web Audio sprite decoder/player (`public/sounds/sound.ogg`, 12,253 bytes local Ogg Vorbis) with procedural fallback and guarded `navigator.vibrate`.
- `src/components/icons/tabler-key-icons.tsx` & `src/components/icons/ui-icons.tsx` — 20 unique crisp SVG keyboard icons and 5 UI icons.

---

## 2. Build, Type & Lint Verification
| Check | Command | Outcome | Notes |
|---|---|---|---|
| TypeScript | `npx tsc --noEmit` | **PASS** (exit 0) | Strict mode enabled, 0 errors |
| ESLint | `npm run lint` | **PASS** (exit 0) | `eslint-config-next` core-web-vitals + TypeScript, 0 warnings/errors |
| Production Build | `npm run build` | **PASS** (exit 0) | Static prerendering for `/`, `/preview`, `/icon.svg`, `/opengraph-image`, 0 warnings |

---

## 3. Functional & Browser Testing Results (`http://localhost:3100`)
| Test Case | Expected Behavior | Observed Result |
|---|---|---|
| Console & Network Audit | `0` console errors; `/sounds/sound.ogg` HTTP `200`; `0` 404s | **PASS** (`0` console errors, `0` failed requests, `/sounds/sound.ogg` `200 OK`) |
| Pointer Key Press (`KeyA`) | Housing `h-[50px]` → `h-[45px]`, bevel lines `rotate-70` → `rotate-60`, revert on release | **PASS** |
| Physical Keyboard (`KeyS`, `ShiftLeft`+`KeyD`) | Single and simultaneous multi-key press/release tracked cleanly | **PASS** |
| Installation Tabs (`pnpm`/`yarn`/`npm`/`bun`) | Command text swaps and sliding `2px` underline updates smoothly | **PASS** (`24px`, `73.6px`, `123.2px`, `164.4px`) |
| Copy Button | Copies snippet and toggles `lucide-copy` to `lucide-check` | **PASS** |
| Route Navigation (`/` ↔ `/preview`) | Expand link opens `/preview`; `← Back` returns to `/` (without invalid nested `<button>` inside `<a>`) | **PASS** |
| 6-Theme Switcher (`/preview`) | All 6 palettes (`Classic`, `Mint`, `Royal`, `Dolch`, `Sand`, `Scarlet`) update keycaps and slide active pill | **PASS** |
| Responsive Viewports (`1440`, `1280`, `768`, `390`) | Zero unwanted horizontal page overflow; `/preview` scales `100%` / `80%` / `40%` | **PASS** |

---

## 4. Remaining Limitations & Deliberate Differences
1. **Synthesized Local Audio Sprite (`public/sounds/sound.ogg`):** Rather than redistributing the reference site's proprietary audio binary or hotlinking `keyb.vercel.app`, we synthesized an original 8-slice Ogg Vorbis mechanical switch audio sprite (`48kHz`, `1.64s`, `12,253` bytes) stored locally. The acoustic timbre approximates a tactile mechanical keyboard rather than duplicating the exact recorded hardware sample from the reference site.
2. **Physical Hardware Haptics:** `navigator.vibrate(25)` executes cleanly on supporting mobile browsers (e.g., Android Chrome) and safely no-ops on desktop browsers and iOS Safari without `navigator.vibrate`.
3. **Reference Bugs Intentionally Fixed:**
   - Removed invalid nested interactive markup (`<a href="/preview"><button>`) by styling Next.js `<Link>` directly.
   - Used a standard `<a href="/sounds/sound.ogg" download="sound.ogg">` instead of Next.js `<Link>` to eliminate the reference site's `GET /sounds/sound.ogg?_rsc=... 404` network error.
4. **Documentation CLI Example URLs:** The Installation code snippets display the upstream registry/curl command strings (`https://keyb.himan.me/...`) faithfully as reference documentation copy; the recreated site itself runs 100% self-contained with local assets.
