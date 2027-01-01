# Design System Specification — Keyb

All tokens are extracted from direct observation of `https://keyb.vercel.app/` and implemented via centralized CSS variables (`src/app/globals.css`) and TypeScript theme definitions (`src/lib/keyboard-themes.ts`) with zero arbitrary hardcoded values scattered through components.

---

## 1. Color Palette

### Core UI Tokens (`:root` Light Mode)
| Token | Hex / Value | Usage |
|---|---|---|
| `--background` | `#ffffff` | Page canvas, preview pane, table header rows, outline button fill |
| `--foreground` | `#0a0a0a` | Primary headings (`h1`, `h2`), active tab underline indicator |
| `--card` / `--popover` | `#ffffff` | Card surface baseline |
| `--primary` | `#161b20` | Primary emphasis |
| `--primary-foreground` | `#f9f8f7` | Inverse text on primary |
| `--secondary` | `#f4f3f1` | `Copy` button background (`80%` on hover) |
| `--secondary-foreground` | `#161b20` | `Copy` button icon color |
| `--muted` / `--accent` | `#f4f3f1` | Outline button hover surface (`Back`, `Maximize`) |
| `--muted-foreground` | `#646a70` | Inactive tab text, shadcn grid icon |
| `--border` / `--input` | `#e5e4e2` | Outline button borders, tablist bottom divider |
| `--ring` | `#a0a5ab` | `focus-visible` focus ring |
| `--destructive` | `#e40014` | Error/invalid token |

### Neutral Surface & Text Scale
| Token | Value | Usage |
|---|---|---|
| `neutral-50` | `#fafafa` | Code card background, API table body rows |
| `neutral-200` | `#e5e5e5` | Card borders, table dividers, theme switcher track border, `::selection` |
| `neutral-200/60` | `rgba(229, 229, 229, 0.6)` | Inline code pill (`public/sounds/`) |
| `neutral-500` | `#737373` | Footer copy, code block line numbers |
| `neutral-600` | `#525252` | Inactive theme pill text |
| `neutral-700` | `#404040` | Active theme sliding pill fill, table headers/cells |
| `neutral-800` | `#262626` | Body prose (`text-sm`), `/preview` `Back` label, footer hover |
| `neutral-900` | `#171717` | Table prop names, theme pill hover text |

### Shiki `github-light` Syntax Palette
| Token Role | Hex |
|---|---|
| Keywords, JSX `< > /> =`, `type`, `=>` | `#D73A49` |
| Function names, CLI binaries (`Page`, `log`, `pnpm`, `yarn`, `npx`, `bunx`, `mkdir`, `curl`) | `#6F42C1` |
| Strings & URL/flag string values | `#032F62` |
| JSX component names & boolean attributes (`Keyboard`, `enableHaptics`, `enableSound`) | `#E36209` |
| CLI flags (`-p`, `-L`, `-o`, `--bun`) | `#005CC5` |
| Default identifiers, punctuation, prop names | `#24292E` |

### Six Keyboard Color Themes (Verified Keycap Cap, Outer Skirt `80%`, and Legend Colors)
| Theme | Role | Cap RGB / Hex | Outer Skirt RGBA | Legend Color | Assigned Keys |
|---|---|---|---|---|---|
| **`classic`** | Accent | `#F57644` | `rgba(245, 118, 68, 0.8)` | `rgba(0, 0, 0, 0.5)` | `Escape` (1) |
| | Modifier | `#737373` | `rgba(115, 115, 115, 0.8)` | `rgba(255, 255, 255, 0.7)` | `F5`–`F9`, `F13`, `Delete`, `F14`, `Backspace`, `PageUp`, `Tab`, `Backslash`, `PageDown`, `CapsLock`, `Enter`, `Home`, `ShiftLeft`, `ShiftRight`, `End`, `ControlLeft`, `AltLeft`, `MetaLeft`, `MetaRight`, `Fn`, `ControlRight` (25) |
| | Alpha | `#F5F5F5` | `rgba(245, 245, 245, 0.8)` | `rgba(0, 0, 0, 0.7)` | Remaining 58 keys (incl. `Space`, Arrows) |
| **`mint`** | Accent | `#86C8AC` | `rgba(134, 200, 172, 0.8)` | `rgba(255, 255, 255, 0.7)` | `Escape`, `Enter`, `ArrowUp`, `ArrowLeft`, `ArrowDown`, `ArrowRight` (6) |
| | Modifier | `#447B82` | `rgba(68, 123, 130, 0.8)` | `rgba(255, 255, 255, 0.7)` | 23 mods (`Backslash` = Alpha) |
| | Alpha | `#EEEEEE` | `rgba(238, 238, 238, 0.8)` | `#447B82` | Remaining 55 keys |
| **`royal`** | Accent | `#E4D440` | `rgba(228, 212, 64, 0.8)` | `rgba(0, 0, 0, 0.7)` | `Escape`, `Enter`, `ArrowUp`, `ArrowLeft`, `ArrowDown`, `ArrowRight` (6) |
| | Modifier | `#3A3B35` | `rgba(58, 59, 53, 0.8)` | `rgba(255, 255, 255, 0.7)` | 23 mods |
| | Alpha | `#324974` | `rgba(50, 73, 116, 0.8)` | `rgba(255, 255, 255, 0.7)` | Remaining 55 keys |
| **`dolch`** | Accent | `#D73E42` | `rgba(215, 62, 66, 0.8)` | `rgba(0, 0, 0, 0.7)` | `Escape`, `Enter`, `Space` (3) |
| | Modifier | `#3E3B4C` | `rgba(62, 59, 76, 0.8)` | `rgba(255, 255, 255, 0.7)` | 24 mods (includes `Backquote` & `Backslash`) |
| | Alpha | `#4F5E78` | `rgba(79, 94, 120, 0.8)` | `rgba(255, 255, 255, 0.7)` | Remaining 57 keys |
| **`sand`** | Accent | `#C94E41` | `rgba(201, 78, 65, 0.8)` | `rgba(255, 255, 255, 0.7)` | `Escape`, `Enter` (2) |
| | Modifier | `#893D36` | `rgba(137, 61, 54, 0.8)` | `rgba(255, 255, 255, 0.7)` | 23 mods |
| | Alpha | `#EFEFEF` | `rgba(239, 239, 239, 0.8)` | `rgba(0, 0, 0, 0.7)` | Remaining 59 keys |
| **`scarlet`** | Accent | `#E1E1E1` | `rgba(225, 225, 225, 0.8)` | `#8F4246` | `Escape`, `Enter` (2) |
| | Modifier | `#D5868A` | `rgba(213, 134, 138, 0.8)` | `rgba(255, 255, 255, 0.7)` | 23 mods |
| | Alpha | `#E4D7D7` | `rgba(228, 215, 215, 0.8)` | `#8F4246` | Remaining 59 keys |

**Chassis & Keycap Depth Tokens:**
- Chassis fill: `rgba(0, 0, 0, 0.7)`, border `2px solid #000000`
- Inner bezel fill: `rgba(0, 0, 0, 0.8)`, border `1px solid #000000`
- Key border: `rgba(0, 0, 0, 0.4)` (`border-black/40`)
- Diagonal skirt crease lines: `rgba(0, 0, 0, 0.3)` (`bg-black/30`)

---

## 2. Typography Hierarchy & Font Families

- **Sans-serif (`--font-sans`):** `Manrope` (`200..800`), fallback `ui-sans-serif, system-ui, sans-serif`.
- **Monospace (`--font-mono`):** `JetBrains Mono` (`100..800`), fallback `ui-monospace, SFMono-Regular, Menlo, monospace` (with standard OpenType ligatures enabled so `=>` renders as `⇒` cleanly).

| Role | Size | Weight | Line Height | Font Family | Tracking / Notes |
|---|---|---|---|---|---|
| Page Title (`h1`) & Section Headings (`h2`) | `18px` (`1.125rem`) | `500` | `1.5556` (`28px`) | Manrope | Crisp medium hierarchy |
| Body Copy, Code Blocks, Tab Labels | `14px` (`0.875rem`) | `400` / `500` | `1.4286` (`20px`) | Manrope / JetBrains Mono | Tabular CLI tab uses `leading-none` (`1`) |
| API Table Headers / Cells, Footer, `/preview` UI | `12px` (`0.75rem`) | `400` / `500` | `1.3333` (`16px`) | Manrope / JetBrains Mono | Code cells in JetBrains Mono |
| Keycap Legends | `9px` | `500` | default tight | Manrope | Top-aligned inside key face |

---

## 3. Spacing, Container Widths & Grid Behaviour

- **Base spacing unit:** `4px` (`0.25rem`).
- **Documentation column:** `max-w-xl` (`576px` / `36rem`), centered with `mx-auto`.
- **Outer padding:** `p-5 py-10 md:py-20` (`20px` inline, `40px` mobile / `80px` desktop vertical).
- **Section rhythm:** `space-y-10 md:space-y-20` (`40px` mobile, `80px` desktop), internal section sub-gap `space-y-7` (`28px`), step gap `space-y-5` (`20px`).
- **Footer top margin:** `mt-14 md:mt-20` (`56px` mobile, `80px` desktop).
- **API Reference Grid:** `grid-cols-1 md:grid-cols-[1fr_1.25fr_0.9fr_1.7fr]` with `gap-2 p-3`.
- **KeyboardInteractionEvent Grid:** `grid-cols-1 md:grid-cols-[1fr_1fr_2fr]` with `gap-2 p-3`.
- **Keyboard Geometry:**
  - Chassis: `828.8 × 305.2px` (`p-3` = `12px`, `border-2`), inner bezel `h-[278px]`.
  - Row total width: `800px` per row across 6 rows (`h: 50px`, `-space-y-1` = `-4px` vertical overlap, `-translate-y-1`).
  - Key widths: `50px` (`1u`, cap `37px`), `62px` (`1.25u`, cap `49px`), `75px` (`1.5u`, cap `62px`), `77px` (`1.55u`, cap `64px`), `100px` (`2u`, cap `87px`), `123px` (`2.46u`, cap `110px`), `314px` (`Space`, cap `301px`). Cap width is consistently `keyWidth - 13px`.
  - Responsive `/preview` scale: `scale-40 sm:scale-60 md:scale-80 lg:scale-100` (`40%` < `640px`, `60%` ≥ `640px`, `80%` ≥ `768px`, `100%` ≥ `1024px`).

---

## 4. Radii, Shadows & Borders

| Element | Radius | Border / Shadow |
|---|---|---|
| Preview/Code Card, Installation Card, Usage Block, Table Card | `12px` (`rounded-xl`) | `1px solid #e5e5e5` |
| `Copy` & `Maximize` buttons, inline `public/sounds/` pill | `8px` (`rounded-md`) | `Maximize`: `border border-[#e5e4e2] shadow-xs`; `Copy`: borderless |
| `Back` pill button, Theme Switcher outer & sliding pill | `9999px` (`rounded-full`) | `Back`: `border border-[#e5e4e2] shadow-xs`; Switcher: `border border-neutral-200` |
| Keyboard Chassis | `16px` (`rounded-[16px]`) | `2px solid #000000` |
| Keyboard Inner Bezel | `5px` (`rounded-t-[8px]`) | `1px solid #000000` |
| Key Outer Skirt | `4px` (`rounded-t-[12px]`) | `1px solid rgba(0,0,0,0.4)` |
| Keycap Top Face | `6px` (`rounded-[6px]`) | `1px solid rgba(0,0,0,0.4)` (`border-t-0`) |

---

## 5. Animation & Interaction Principles

- **Keystroke Physics:** `100ms` (`transition-all duration-100`) downward key skirt compression (`h-[50px]` → `h-[45px]`) paired with bevel flare (`rotate-70`/`-rotate-70` → `rotate-60`/`-rotate-60`).
- **Tab Indicator:** `200ms ease-in-out` (`transition-[width,translate]`) tracking active tab `offsetLeft` and `offsetWidth`.
- **Theme Switcher Pill:** `300ms cubic-bezier(0.25, 0.1, 0.25, 1)` sliding dark highlight pill + `300ms` text color transition.
- **Copy Feedback:** Blurred scale swap (`lucide-copy` → `lucide-check` for `~1500ms`) with subtle opacity/scale micro-animation.
- **Reduced Motion:** `@media (prefers-reduced-motion: reduce)` disables or shortens movement animations while preserving immediate visual press feedback.
