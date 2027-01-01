# Asset and Media Inventory — Keyb

**Policy Compliance:** No proprietary external files or remote runtime hotlinks are used. All visual UI icons use clean vector SVG paths matching the observed open-source Tabler and Lucide icons; fonts load cleanly via `next/font/google` (`Manrope`, `JetBrains Mono`); and the mechanical audio sprite (`public/sounds/sound.ogg`) and brand icon/OG graphics are generated locally so the recreated site operates 100% independently offline and online.

---

## 1. Visual & Raster Assets

| Asset | Reference Observation | Recreation Strategy | Path |
|---|---|---|---|
| `<img>` DOM elements | `0` bitmap images on `/` or `/preview` | Pure CSS/SVG architecture maintained | — |
| `<video>` / `<canvas>` | `0` elements on `/` or `/preview` | Pure CSS/SVG architecture maintained | — |
| Brand Favicon / Touch Icon (`logo.png`, `favicon.ico`) | Referenced in `<head>` (`/logo.png`, `/favicon.ico`) | Custom minimalist vector-derived keycap favicon & SVG icon | `src/app/icon.svg` |
| Open Graph Image (`og.png`) | `1200×600` social preview card in metadata | Local Next.js dynamic/static OG metadata representation | `src/app/opengraph-image.tsx` |

---

## 2. Typography Assets (`next/font/google`)

1. **`Manrope`** (Weights `200–800`, Latin subset, `display: swap`) — body, headings, labels, keycap legends.
2. **`JetBrains Mono`** (Weights `100–800`, Latin subset, `display: swap`) — code blocks, inline code pills, API type definitions, CLI tabs.

---

## 3. SVG Icon Inventory

### A. Keyboard Tabler Icons (`21` instances across `20` unique icons, `viewBox="0 0 24 24"`, `stroke="currentColor"`, `strokeWidth="2"`)
| Key (`aria-label`) | Icon Name | Size Class | Usage |
|---|---|---|---|
| `F1` | `brightness-down` | `size-[10px]` | Paired above `F1` label |
| `F2` | `brightness-up` | `size-[10px]` | Paired above `F2` label |
| `F3` | `layout-dashboard` | `size-[10px]` | Paired above `F3` label |
| `F4` | `search` | `size-[10px]` | Paired above `F4` label |
| `F5` | `microphone` | `size-[10px]` | Paired above `F5` label |
| `F6` | `moon` | `size-[10px]` | Paired above `F6` label |
| `F7` | `player-track-prev` | `size-[10px]` | Paired above `F7` label |
| `F8` | `player-skip-forward` | `size-[10px]` | Paired above `F8` label |
| `F9` | `player-track-next` | `size-[10px]` | Paired above `F9` label |
| `F10` | `volume-3` | `size-[10px]` | Paired above `F10` label |
| `F11` | `volume-2` | `size-[10px]` | Paired above `F11` label |
| `F12` | `volume` | `size-[10px]` | Paired above `F12` label |
| `F13` | `frame` | `size-[10px]` | Single icon (screen capture key) |
| `F14` | `bulb` | `size-[12px]` | Single icon (backlight key) |
| `Backspace` | `arrow-narrow-left` | `size-[12px]` | Single icon |
| `ArrowUp` | `chevron-up` | `size-[12px]` | Single icon |
| `MetaLeft`, `MetaRight` | `command` | `size-[12px]` | Single icon (`2` keys) |
| `ArrowLeft` | `chevron-left` | `size-[12px]` | Single icon |
| `ArrowDown` | `chevron-down` | `size-[12px]` | Single icon |
| `ArrowRight` | `chevron-right` | `size-[12px]` | Single icon |

### B. UI & Navigation Icons (`9` instances on `/`, `1` on `/preview`)
| Component | Icon | Size | Notes |
|---|---|---|---|
| Preview Expand (`/` Sec 1) | `lucide-maximize` | `12×12px` | Corner expand brackets |
| Installation Tablist | Shadcn 3×3 Grid (`fill="currentColor"`) | `16×16px` | 8-square geometric grid |
| Copy Button (`6` instances on `/`) | `lucide-copy` / `lucide-check` | `12×12px` | `strokeWidth="2"` idle, `strokeWidth="3"` copied |
| Back Button (`/preview`) | `lucide-arrow-left` | `12×12px` | Paired left of `Back` |

---

## 4. Audio Sprite Asset (`public/sounds/sound.ogg`)

- **Reference Specification:** `soundUrl = "/sounds/sound.ogg"` fetched once per mounted `<Keyboard />` when `enableSound` is `true`, decoded with `AudioContext.decodeAudioData`, and triggered via sliced `AudioBufferSourceNode.start(0, offsetSec, durationSec)` on both `"down"` and `"up"` phases.
- **Recreation Approach (Independent Local Synthesis):**
  - Rather than redistributing the reference site's binary file or hotlinking an external server, we will synthesize a genuine local multi-slice mechanical switch audio sprite at `public/sounds/sound.ogg` (plus ensure clean Web Audio fallback if browser audio policy suspends until first gesture).
  - Acoustic slices generated per key profile:
    - **Standard Alpha Keys (Down & Up):** Crisp tactile bottom-out thock (`160 Hz` damped body resonance + `2.4 kHz` stem click transient) and lighter `3.1 kHz` top-out upstroke tick.
    - **Spacebar (`Space`):** Deeper, slightly wider `115 Hz` stabilizer cavity thock + subtle stabilizer wire shimmer.
    - **Large Keys (`Enter`, `Backspace`, `ShiftLeft`, `CapsLock`, `Tab`):** Mid-weight `135 Hz` bottom-out with tighter resonant decay.
    - **Function / Arrow / Modifier Keys:** Tight crisp `185 Hz` tactile switch click.
