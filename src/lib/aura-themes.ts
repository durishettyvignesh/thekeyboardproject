import type { KeyboardThemeName } from "@/lib/keyboard-themes";

export type AuraId =
  | "ember"
  | "cobalt"
  | "orchid"
  | "aurora"
  | "emerald"
  | "crimson";

export interface AuraThemeConfig {
  id: AuraId;
  label: string;
  pairedTheme: KeyboardThemeName;
  accentHex: string;
  /** Full-bleed atmospheric background gradient inspired by dark-core UI mesh gradients */
  backdropGradient: string;
  /** Squircle swatch gradient mimicking the luminous rounded-square reference tiles */
  swatchGradient: string;
  /** Subtle ambient glow beneath the 3D keyboard */
  stageGlow: string;
}

export const AURA_THEMES: Record<AuraId, AuraThemeConfig> = {
  ember: {
    id: "ember",
    label: "Ember",
    pairedTheme: "classic",
    accentHex: "#ff5c26",
    backdropGradient: [
      "radial-gradient(62% 52% at 50% -10%, rgba(10, 6, 5, 0.96) 0%, transparent 65%)",
      "radial-gradient(70% 60% at 18% 92%, rgba(255, 76, 26, 0.36) 0%, transparent 62%)",
      "radial-gradient(65% 55% at 86% 78%, rgba(255, 118, 52, 0.28) 0%, transparent 60%)",
      "radial-gradient(48% 44% at 52% 48%, rgba(14, 10, 9, 0.9) 0%, transparent 72%)",
      "linear-gradient(180deg, #0d0c0e 0%, #150e0c 52%, #0c0a0a 100%)",
    ].join(", "),
    swatchGradient:
      "radial-gradient(70% 55% at 50% 10%, #090605 0%, rgba(10,6,5,0.65) 35%, transparent 70%), radial-gradient(95% 85% at 50% 95%, #ff8248 0%, #f53d18 52%, #240905 100%)",
    stageGlow: "rgba(255, 86, 36, 0.32)",
  },
  cobalt: {
    id: "cobalt",
    label: "Cobalt",
    pairedTheme: "royal",
    accentHex: "#4f8cff",
    backdropGradient: [
      "radial-gradient(58% 42% at 50% 50%, rgba(76, 150, 255, 0.28) 0%, rgba(30, 64, 175, 0.14) 38%, transparent 70%)",
      "radial-gradient(60% 55% at 15% 15%, rgba(29, 78, 216, 0.28) 0%, transparent 62%)",
      "radial-gradient(62% 58% at 85% 85%, rgba(56, 189, 248, 0.22) 0%, transparent 64%)",
      "linear-gradient(180deg, #07090f 0%, #091020 50%, #07090f 100%)",
    ].join(", "),
    swatchGradient:
      "radial-gradient(70% 34% at 50% 50%, #9fd0ff 0%, #3b6dff 48%, #0a1026 92%)",
    stageGlow: "rgba(79, 140, 255, 0.34)",
  },
  aurora: {
    id: "aurora",
    label: "Aurora",
    pairedTheme: "dolch",
    accentHex: "#f472b6",
    backdropGradient: [
      "radial-gradient(55% 50% at 18% 22%, rgba(236, 102, 200, 0.28) 0%, transparent 62%)",
      "radial-gradient(58% 54% at 82% 76%, rgba(92, 188, 255, 0.28) 0%, transparent 62%)",
      "radial-gradient(50% 42% at 50% 50%, rgba(7, 10, 14, 0.88) 0%, transparent 74%)",
      "linear-gradient(135deg, #080c12 0%, #100b14 52%, #070b10 100%)",
    ].join(", "),
    swatchGradient:
      "radial-gradient(58% 58% at 24% 26%, #f084d8 0%, transparent 65%), radial-gradient(62% 62% at 78% 76%, #74c0ff 0%, transparent 68%), linear-gradient(135deg, #4db8ff 0%, #091114 48%, #091114 54%, #6ac8ff 100%)",
    stageGlow: "rgba(192, 132, 252, 0.28)",
  },
  orchid: {
    id: "orchid",
    label: "Orchid",
    pairedTheme: "scarlet",
    accentHex: "#d877f8",
    backdropGradient: [
      "radial-gradient(48% 46% at 50% 50%, rgba(12, 6, 18, 0.92) 0%, transparent 68%)",
      "radial-gradient(72% 60% at 16% 80%, rgba(192, 92, 240, 0.28) 0%, transparent 64%)",
      "radial-gradient(68% 58% at 85% 18%, rgba(238, 128, 224, 0.25) 0%, transparent 62%)",
      "linear-gradient(180deg, #0c0910 0%, #160d1e 52%, #0a080d 100%)",
    ].join(", "),
    swatchGradient:
      "radial-gradient(46% 52% at 50% 56%, #0b0510 0%, #3d1852 46%, #d97ef2 84%, #f4b8f8 100%)",
    stageGlow: "rgba(216, 119, 248, 0.28)",
  },
  emerald: {
    id: "emerald",
    label: "Emerald",
    pairedTheme: "mint",
    accentHex: "#4ade80",
    backdropGradient: [
      "radial-gradient(56% 48% at 50% 92%, rgba(74, 222, 128, 0.26) 0%, rgba(22, 163, 74, 0.14) 44%, transparent 72%)",
      "radial-gradient(58% 50% at 14% 18%, rgba(16, 185, 129, 0.16) 0%, transparent 62%)",
      "radial-gradient(52% 48% at 86% 24%, rgba(134, 239, 172, 0.14) 0%, transparent 62%)",
      "linear-gradient(180deg, #070c09 0%, #0a140f 55%, #060b08 100%)",
    ].join(", "),
    swatchGradient:
      "radial-gradient(62% 58% at 50% 92%, #7bf2a0 0%, #39b864 46%, #07140b 92%)",
    stageGlow: "rgba(74, 222, 128, 0.26)",
  },
  crimson: {
    id: "crimson",
    label: "Crimson",
    pairedTheme: "sand",
    accentHex: "#f43f5e",
    backdropGradient: [
      "radial-gradient(52% 46% at 50% 50%, rgba(12, 5, 7, 0.9) 0%, transparent 68%)",
      "radial-gradient(68% 58% at 80% 24%, rgba(244, 63, 94, 0.28) 0%, transparent 62%)",
      "radial-gradient(64% 58% at 22% 82%, rgba(225, 29, 72, 0.26) 0%, transparent 64%)",
      "linear-gradient(180deg, #0d0809 0%, #170a0d 52%, #0a0708 100%)",
    ].join(", "),
    swatchGradient:
      "radial-gradient(38% 38% at 50% 50%, #0e0406 0%, #ff2e5e 52%, #2a070d 84%, #91394a 100%)",
    stageGlow: "rgba(244, 63, 94, 0.3)",
  },
};

export const AURA_THEME_LIST: readonly AuraThemeConfig[] = [
  AURA_THEMES.ember,
  AURA_THEMES.cobalt,
  AURA_THEMES.aurora,
  AURA_THEMES.orchid,
  AURA_THEMES.emerald,
  AURA_THEMES.crimson,
];
