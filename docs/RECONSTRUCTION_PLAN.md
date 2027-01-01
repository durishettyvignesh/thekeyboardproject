# Reconstruction Plan — Keyb (`https://keyb.vercel.app/`)

## 1. Technology Stack & Architecture Choice
- **Framework:** Next.js 16 (App Router) with React 19 + TypeScript (`strict: true`).
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`) with centralized CSS design tokens in `src/app/globals.css` (`:root` variables, `.code-with-lines`, `.no-scrollbar`, reduced-motion overrides).
- **Fonts:** `next/font/google` loading `Manrope` (`200..800`) and `JetBrains Mono` (`100..800`), mapped cleanly to `--font-sans` / `--font-mono` (and matching CSS token usage).
- **Syntax Highlighting:** `shiki` (`github-light` theme) rendered on the server at build/render time so every code block and CLI tab reproduces exact `github-light` token colors (`#032F62`, `#D73A49`, `#6F42C1`, `#E36209`, `#005CC5`, `#24292E`) without client-side hydration flash.
- **Audio & Haptics:** Native Web Audio API (`AudioContext.decodeAudioData` + sliced `AudioBufferSourceNode`) reading a locally synthesized `public/sounds/sound.ogg` audio sprite (with clean Web Audio procedural fallback so keystrokes always produce crisp mechanical sound even if OGG decoding is unavailable in a headless test browser), plus guarded `navigator.vibrate` haptic feedback.
- **Dependencies Kept Minimal:** `next`, `react`, `react-dom`, `shiki`, `clsx`, `tailwind-merge`, plus dev tooling (`typescript`, `eslint`, `eslint-config-next`, `@tailwindcss/postcss`, `tailwindcss`). Zero bloated UI component libraries needed.

---

## 2. Pages & Routing Structure
1. **`/` (`src/app/page.tsx`)** — Server-rendered documentation & live showcase page:
   - Hero section (`Keyb` + subtitle).
   - Section 1: Interactive Preview (`<Keyboard theme="classic" enableHaptics enableSound />` clipped cleanly inside `overflow-hidden` card + top-right expand link to `/preview`) & 10-line Shiki TSX snippet with line numbers and `CopyButton`.
   - Section 2: `Installation` with 4-tab CLI switcher (`pnpm`, `yarn`, `npm`, `bun`), static audio download link `<a href="/sounds/sound.ogg" download>` (fixing the reference's Next.js `<Link>` 404 prefetch issue), inline `public/sounds/` badge, and 2-line bash curl block.
   - Section 3: `Usage` with two single-line Shiki code blocks and copy buttons.
   - Section 4: `Event Callback Usage` with 15-line Shiki TSX snippet (`code-with-lines`) and copy button.
   - Section 5: `API Reference` 4-column responsive grid table (`className`, `theme`, `enableHaptics`, `enableSound`, `soundUrl`, `onKeyEvent`).
   - Section 6: `KeyboardInteractionEvent` 3-column responsive grid table (`code`, `phase`, `source`).
   - Shared `<Footer />`.
2. **`/preview` (`src/app/preview/page.tsx`)** — Fullscreen interactive playground (`PreviewPlayground` client component):
   - Fixed top-left `← Back` outline pill `<Link href="/">`.
   - Responsive scaled 84-key `<Keyboard />` (`scale-40 sm:scale-60 md:scale-80 lg:scale-100`).
   - 6-theme segmented pill switcher (`Classic`, `Mint`, `Royal`, `Dolch`, `Sand`, `Scarlet`) with animated sliding dark pill indicator (`bg-neutral-700`).
   - Shared `<Footer />`.

---

## 3. Component & Data Module Breakdown
- `src/lib/keyboard-data.ts`: Complete strongly-typed 84-key 6-row Keychron K2 layout specification (`code`, `width`, `label` / `subLabel` / `iconName`, plus role classification).
- `src/lib/keyboard-themes.ts`: All 6 verified theme palettes (`classic`, `mint`, `royal`, `dolch`, `sand`, `scarlet`) with exact `cap`, `outer`, and `text` colors and theme-specific key-group assignments (`Backslash`, `Backquote`, `Space`, `Enter`, `Escape`, Arrows).
- `src/lib/keyboard-sound.ts`: Audio sprite loader/cache (`AudioContext` + `decodeAudioData` on `soundUrl`), key-specific sprite slice map for `"down"` and `"up"` phases, and procedural Web Audio fallback synthesizer.
- `src/lib/haptics.ts`: Safe haptic feedback helper (`navigator.vibrate(25)` guarded for browser support).
- `src/lib/shiki.ts`: Server-side `shiki` singleton highlighter (`github-light`) for TSX and Bash snippets.
- `src/components/icons/tabler-key-icons.tsx`: All 20 unique crisp `24×24` Tabler SVG icons (`size-[10px]` / `size-[12px]`) mapped by key icon name.
- `src/components/icons/ui-icons.tsx`: Maximize, ArrowLeft, Copy, Check, and Shadcn 3×3 Grid SVG icons.
- `src/components/ui/keyboard.tsx`: Reusable `<Keyboard />` client component supporting `className`, `theme`, `enableHaptics`, `enableSound`, `soundUrl`, and `onKeyEvent` with physical keyboard listener (`keydown` / `keyup` / `blur`), pointer/touch handling (`pointerdown` / `pointerup` / `pointercancel` / `pointerleave`), `100ms` CSS key travel (`h-[50px]` → `h-[45px]`, `rotate-70` → `rotate-60`), and non-hijacking `Space` / `Arrow` key handling.
- `src/components/docs/copy-button.tsx`: `24 × 24px` `bg-secondary` copy button with clipboard API + blurred scale check transition.
- `src/components/docs/code-block.tsx`: Reusable Shiki code block supporting optional `.code-with-lines` and floating `CopyButton`.
- `src/components/docs/install-tabs.tsx`: Interactive 4-tab package-manager switcher (`pnpm`, `yarn`, `npm`, `bun`) with sliding `2px` bottom indicator measured dynamically via refs + `CopyButton`.
- `src/components/docs/api-table.tsx`: Reusable responsive bordered grid table component for `API Reference` and `KeyboardInteractionEvent`.
- `src/components/docs/footer.tsx`: Shared `made by @himanhacks` footer.
- `src/components/preview/theme-switcher.tsx`: 6-theme segmented pill bar with dynamically measured sliding indicator (`300ms cubic-bezier(0.25, 0.1, 0.25, 1)`).

---

## 4. Technical Challenges & Mitigations
1. **3D Keycap Sculpted Geometry:** Exact alignment of `h-[278px]` inner bezel, `-space-y-1 -translate-y-1` row overlap, `W - 13` cap widths, `border-t-0 border-black/40`, and `rotate-70`/`rotate-60` diagonal skirt lines.
2. **Physical + Pointer Multi-Key State:** Track active pressed keys in a `Set<string>` (keyed by `KeyboardEvent.code`) so physical and pointer inputs never conflict, release cleanly on `window.blur`, and avoid duplicate firing on key auto-repeat (`e.repeat`).
3. **Standalone Audio Sprite (`public/sounds/sound.ogg`):** Generate a clean local multi-slice mechanical switch `.ogg` sprite (using Node.js OGG/WAV synthesis or bundled PCM-to-Vorbis/Opus encoding) so `/sounds/sound.ogg` serves HTTP 200 locally with zero external dependencies.
4. **Accessibility Fixes Over Reference:** Style `<Link href="/preview">` and `<Link href="/">` directly as buttons rather than nesting `<button>` inside `<a>`, and use `<a href="/sounds/sound.ogg" download>` instead of `<Link>` to eliminate the `?_rsc=` 404 request.

---

## 5. Verification & Packaging Plan
- Visual comparison at `1440×900`, `1280×800`, `768×1024`, and `390×844` across `/` and `/preview` (all 6 themes).
- Functional verification of key press physics, multi-key press, `onKeyEvent`, install tabs, copy buttons, navigation, and zero console/network errors.
- Clean `tsc --noEmit`, `npm run lint`, and `npm run build`.
- Create a clean, share-ready `.zip` archive containing the entire project source, generated audio/assets, documentation, and screenshots (excluding heavy reproducible `node_modules` and `.next` cache, with clear `README.md` setup instructions).
