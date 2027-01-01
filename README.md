<div align="center">

<img src="https://thekeyboardproject.vercel.app/opengraph-image" alt="The Keyboard Project" width="100%">

# The Keyboard Project

### An interactive Keychron K2-inspired mechanical keyboard experience by **Vignesh Durishetty**

[![Visit Website](https://img.shields.io/badge/Visit-thekeyboardproject.vercel.app-ff764f?style=for-the-badge&logo=vercel&logoColor=white)](https://thekeyboardproject.vercel.app/)
[![GitHub](https://img.shields.io/badge/Developer-Vignesh_Durishetty-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/durishettyvignesh)

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

**Press a key. Feel the response. Hear the character.**

</div>

---

## About

**The Keyboard Project** is an interactive web experience and reusable React component built around a Keychron K2-inspired 84-key mechanical keyboard layout. It combines responsive key animations, tactile visual feedback, optional haptics, selectable keycap themes, atmospheric aura backdrops, real recorded mechanical sound packs, and a fullscreen playground.

Both physical keyboard presses and pointer/touch interactions work in real time. The layout scales smoothly across desktop and mobile while keeping themes, auras, and sound controls within easy reach.

<div align="center">

<a href="https://nextjs.org/" title="Next.js"><img src="https://cdn.simpleicons.org/nextdotjs/ffffff" alt="Next.js" width="40"></a>
&nbsp;&nbsp;
<a href="https://react.dev/" title="React"><img src="https://cdn.simpleicons.org/react/61DAFB" alt="React" width="40"></a>
&nbsp;&nbsp;
<a href="https://www.typescriptlang.org/" title="TypeScript"><img src="https://cdn.simpleicons.org/typescript/3178C6" alt="TypeScript" width="40"></a>
&nbsp;&nbsp;
<a href="https://tailwindcss.com/" title="Tailwind CSS"><img src="https://cdn.simpleicons.org/tailwindcss/06B6D4" alt="Tailwind CSS" width="40"></a>
&nbsp;&nbsp;
<a href="https://developer.mozilla.org/docs/Web/API/Web_Audio_API" title="Web Audio API"><img src="https://cdn.simpleicons.org/webaudio/FF764F" alt="Web Audio API" width="40"></a>

</div>

## Live Experience

Visit the production website: **[thekeyboardproject.vercel.app](https://thekeyboardproject.vercel.app/)**

- [Main showcase & docs](https://thekeyboardproject.vercel.app/)
- [Fullscreen keyboard playground](https://thekeyboardproject.vercel.app/preview)

## Features

- **84-key Keychron K2-inspired layout** with physical keyboard and pointer input support
- **Real-time pressed-key feedback** and optional **haptic vibration** on supported devices
- **6 keycap themes:** Classic, Mint, Royal, Dolch, Sand, Scarlet
- **6 atmospheric aura backdrops:** Ember, Cobalt, Aurora, Orchid, Emerald, Crimson
- **3 mechanical sound packs** (`Sound 1`, `Sound 2`, `Sound 3`) with a quick sound toggle
- **Low-latency Web Audio engine** with automatic keystroke transient slicing, per-key pitch shaping, and a procedural fallback while audio loads
- **Fullscreen playground** at `/preview`
- **Responsive desktop and mobile layouts** via `ScaledKeyboard`
- **Built-in component documentation** with Shiki-highlighted installation, usage, and props table
- **Custom typography:** locally hosted `Eurostile Extended Black` and animated `Press Start 2P` pixel-style `TechText` hero title

## Screenshots

<div align="center">

<img alt="The Keyboard Project showcase" src="docs/screenshots/implementation/current/home-desktop.png" width="100%">

<br>

<img alt="The Keyboard Project fullscreen playground" src="docs/screenshots/implementation/current/preview-desktop.png" width="100%">

<br>

<img alt="The Keyboard Project mobile view" src="docs/screenshots/implementation/current/home-mobile.png" width="390">

</div>

## Component Usage

```bash
npm install clsx tailwind-merge
```

Place `sound-1.mp3`, `sound-2.mp3`, and `sound-3.mp3` in `public/sounds/`, then render the keyboard component:

```tsx
import { Keyboard } from "@/components/ui/keyboard";

export default function Page() {
  return (
    <Keyboard
      theme="classic"
      soundUrl="/sounds/sound-1.mp3"
      enableHaptics
      enableSound
    />
  );
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string` | `undefined` | Adds classes to the root keyboard container. |
| `theme` | `"classic" \| "mint" \| "royal" \| "dolch" \| "sand" \| "scarlet"` | `"classic"` | Selects one of the built-in keycap themes. |
| `enableHaptics` | `boolean` | `true` | Turns haptic feedback on supported devices on or off. |
| `enableSound` | `boolean` | `true` | Turns mechanical key sound playback on or off. |
| `soundUrl` | `string` | `"/sounds/sound-1.mp3"` | Path to the keyboard audio recording or sprite file. |
| `onKeyEvent` | `(event: KeyboardInteractionEvent) => void` | `undefined` | Fires on every key down/up from physical or pointer input. |

## Tech Stack

- **Framework:** Next.js 16, React 19, TypeScript 5.9
- **Styling:** Tailwind CSS 4, `clsx`, `tailwind-merge`
- **Audio & Feedback:** Web Audio API, Vibration API (optional haptics)
- **Syntax Highlighting & Fonts:** Shiki, `@fontsource/press-start-2p`, local `EurostileExtendedBlack.ttf`

## Local Development

```bash`
# Clone the repository
git clone https://github.com/durishettyvignesh/thekeyboardproject.git

# Enter the project
cd thekeyboardproject

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Build the optimized production application |
| `npm run start` | Run the production build locally |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | Run TypeScript type checking |

## Project Structure

```text
src/
├── app/                     # App Router pages, layout, metadata, and OG image
├── components/
│   ├── docs/                # API table, code block, copy button, install tabs, footer
│   ├── icons/               # Keycap and UI icons
│   ├── preview/             # Studio showcase, playground, theme/sound/aura switchers
│   ├── ui/                  # Keyboard and ScaledKeyboard components
│   └── TechText.tsx         # Animated pixel-style hero title
├── lib/
│   ├── aura-themes.ts       # Atmospheric backdrop presets
│   ├── haptics.ts           # Optional vibration feedback helper
│   ├── keyboard-data.ts     # 84-key layout definition
│   ├── keyboard-sound.ts    # Web Audio engine, transient slicer, and sound packs
│   ├── keyboard-themes.ts   # Keycap color themes
│   ├── shiki.ts             # Syntax highlighting helper
│   └── utils.ts             # Class name utilities
public/
├── fonts/                   # Locally hosted Eurostile Extended Black font
└── sounds/                  # Mechanical keyboard recordings (sound-1..3.mp3, sound.ogg)
```

## Developer

**Vignesh Durishetty**

- [Portfolio](https://durishettyvignesh.github.io/)
- [Live Project](https://thekeyboardproject.vercel.app/)
- [GitHub](https://github.com/durishettyvignesh)
- [LinkedIn](https://www.linkedin.com/in/vigneshdurishetty)
- [Pinterest](https://in.pinterest.com/vigneshdurishetty/)
- [Medium](https://vigneshdurishetty.medium.com/)
- [Instagram](https://www.instagram.com/vigneshdurishetty/)

---

<div align="center">

**The Keyboard Project** — made by [Vignesh Durishetty](https://durishettyvignesh.github.io/)

</div>
