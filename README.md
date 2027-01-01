<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/implementation/home-desktop-top-1440.png">
  <img alt="The Keyboard Project interface" src="docs/screenshots/implementation/home-desktop-top-1440.png" width="100%">
</picture>

# ⌨️ The Keyboard Project

**An expressive, browser-based mechanical keyboard experience**

[![Live Demo](https://img.shields.io/badge/Live-Demo-ff764f?style=for-the-badge&logo=vercel)](https://thekeyboardproject.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)

> Tap a key. Feel the motion. Hear the character.

</div>

## ✨ Experience

The Keyboard Project recreates an 84-key Keychron K2-inspired mechanical keyboard with a responsive, tactile interface and an intentionally cinematic presentation.

- **84 interactive keys** with physical and pointer input
- **6 keyboard themes** for rapid visual exploration
- **Mechanical sound packs** with low-latency Web Audio playback
- **Tactile press physics** and responsive key states
- **Fullscreen playground** for distraction-free use
- **Responsive presentation** across desktop and mobile
- **Local Eurostile typography** and a pixel-inspired animated title

## 🎨 Preview

<div align="center">

<img alt="The Keyboard Project preview playground" src="docs/screenshots/implementation/preview-desktop-1440.png" width="100%">

<img alt="The Keyboard Project on mobile" src="docs/screenshots/implementation/home-mobile-390.png" width="390">

</div>

## 🚀 Run Locally

```bash
# Clone the project
git clone https://github.com/durishettyvignesh/thekeyboardproject.git
cd thekeyboardproject

# Install dependencies
npm install

# Start the development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) for the showcase and [http://localhost:3000/preview](http://localhost:3000/preview) for the fullscreen keyboard.

## 🛠️ Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint checks |
| `npx tsc --noEmit` | Run TypeScript typechecking |

## 🧩 Project Structure

```text
src/
├── app/                     # Routes, metadata, and global styling
├── components/
│   ├── docs/                # Documentation and footer components
│   ├── preview/             # Interactive playground experience
│   ├── ui/                  # Keyboard and responsive scaling components
│   └── TechText.tsx         # Animated title component
├── lib/
│   ├── keyboard-data.ts     # 84-key layout
│   ├── keyboard-sound.ts    # Audio packs and playback engine
│   └── keyboard-themes.ts   # Keyboard visual themes
public/
├── fonts/                   # Locally hosted typography
└── sounds/                  # Keyboard sound assets
```

## 🎛️ Keyboard Controls

- Use any supported physical keyboard key to play the corresponding keyboard key.
- Click or press keys in the visual keyboard with pointer input.
- Press **Space** without scrolling the page.
- Switch themes and sound packs from the playground controls.
- Open `/preview` for a fullscreen experience.

## 🌐 Connect

- [LinkedIn](https://www.linkedin.com/in/vigneshdurishetty)
- [GitHub](https://github.com/durishettyvignesh)
- [Pinterest](https://in.pinterest.com/vigneshdurishetty/)
- [Medium](https://vigneshdurishetty.medium.com/)
- [Instagram](https://www.instagram.com/vigneshdurishetty/)

## 📚 Documentation

- [Reference analysis](docs/REFERENCE_WEBSITE_ANALYSIS.md)
- [Design system](docs/DESIGN_SYSTEM.md)
- [Asset inventory](docs/ASSET_INVENTORY.md)
- [Reconstruction plan](docs/RECONSTRUCTION_PLAN.md)
- [Visual comparison](docs/VISUAL_COMPARISON_REPORT.md)
- [QA and functional report](docs/QA_AND_FUNCTIONAL_REPORT.md)

---

<div align="center">

Built with curiosity and keys by **Vignesh Durishetty**

</div>
