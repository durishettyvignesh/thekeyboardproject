export type KeyboardThemeName =
  | "classic"
  | "mint"
  | "royal"
  | "dolch"
  | "sand"
  | "scarlet";

export type KeyRole = "alpha" | "modifier" | "accent";

export interface KeyColorSet {
  cap: string;
  outer: string;
  text: string;
}

export interface KeyboardThemeConfig {
  id: KeyboardThemeName;
  label: string;
  colors: Record<KeyRole, KeyColorSet>;
  accents: ReadonlySet<string>;
  modifiers: ReadonlySet<string>;
}

const BASE_MODIFIERS = [
  "F5",
  "F6",
  "F7",
  "F8",
  "F9",
  "F13",
  "Delete",
  "F14",
  "Backspace",
  "PageUp",
  "Tab",
  "PageDown",
  "CapsLock",
  "Home",
  "ShiftLeft",
  "ShiftRight",
  "End",
  "ControlLeft",
  "AltLeft",
  "MetaLeft",
  "MetaRight",
  "Fn",
  "ControlRight",
] as const;

const ARROW_KEYS = ["ArrowUp", "ArrowLeft", "ArrowDown", "ArrowRight"] as const;

export const KEYBOARD_THEMES: Record<KeyboardThemeName, KeyboardThemeConfig> = {
  classic: {
    id: "classic",
    label: "Classic",
    colors: {
      alpha: {
        cap: "rgb(245, 245, 245)",
        outer: "rgba(245, 245, 245, 0.8)",
        text: "rgba(0, 0, 0, 0.7)",
      },
      modifier: {
        cap: "rgb(115, 115, 115)",
        outer: "rgba(115, 115, 115, 0.8)",
        text: "rgba(255, 255, 255, 0.7)",
      },
      accent: {
        cap: "rgb(245, 118, 68)",
        outer: "rgba(245, 118, 68, 0.8)",
        text: "rgba(0, 0, 0, 0.5)",
      },
    },
    accents: new Set(["Escape"]),
    modifiers: new Set([...BASE_MODIFIERS, "Backslash", "Enter"]),
  },
  mint: {
    id: "mint",
    label: "Mint",
    colors: {
      alpha: {
        cap: "rgb(238, 238, 238)",
        outer: "rgba(238, 238, 238, 0.8)",
        text: "rgb(68, 123, 130)",
      },
      modifier: {
        cap: "rgb(68, 123, 130)",
        outer: "rgba(68, 123, 130, 0.8)",
        text: "rgba(255, 255, 255, 0.7)",
      },
      accent: {
        cap: "rgb(134, 200, 172)",
        outer: "rgba(134, 200, 172, 0.8)",
        text: "rgba(255, 255, 255, 0.7)",
      },
    },
    accents: new Set(["Escape", "Enter", ...ARROW_KEYS]),
    modifiers: new Set(BASE_MODIFIERS),
  },
  royal: {
    id: "royal",
    label: "Royal",
    colors: {
      alpha: {
        cap: "rgb(50, 73, 116)",
        outer: "rgba(50, 73, 116, 0.8)",
        text: "rgba(255, 255, 255, 0.7)",
      },
      modifier: {
        cap: "rgb(58, 59, 53)",
        outer: "rgba(58, 59, 53, 0.8)",
        text: "rgba(255, 255, 255, 0.7)",
      },
      accent: {
        cap: "rgb(228, 212, 64)",
        outer: "rgba(228, 212, 64, 0.8)",
        text: "rgba(0, 0, 0, 0.7)",
      },
    },
    accents: new Set(["Escape", "Enter", ...ARROW_KEYS]),
    modifiers: new Set(BASE_MODIFIERS),
  },
  dolch: {
    id: "dolch",
    label: "Dolch",
    colors: {
      alpha: {
        cap: "rgb(79, 94, 120)",
        outer: "rgba(79, 94, 120, 0.8)",
        text: "rgba(255, 255, 255, 0.7)",
      },
      modifier: {
        cap: "rgb(62, 59, 76)",
        outer: "rgba(62, 59, 76, 0.8)",
        text: "rgba(255, 255, 255, 0.7)",
      },
      accent: {
        cap: "rgb(215, 62, 66)",
        outer: "rgba(215, 62, 66, 0.8)",
        text: "rgba(0, 0, 0, 0.7)",
      },
    },
    accents: new Set(["Escape", "Enter", "Space"]),
    modifiers: new Set([...BASE_MODIFIERS, "Backquote", "Backslash"]),
  },
  sand: {
    id: "sand",
    label: "Sand",
    colors: {
      alpha: {
        cap: "rgb(239, 239, 239)",
        outer: "rgba(239, 239, 239, 0.8)",
        text: "rgba(0, 0, 0, 0.7)",
      },
      modifier: {
        cap: "rgb(137, 61, 54)",
        outer: "rgba(137, 61, 54, 0.8)",
        text: "rgba(255, 255, 255, 0.7)",
      },
      accent: {
        cap: "rgb(201, 78, 65)",
        outer: "rgba(201, 78, 65, 0.8)",
        text: "rgba(255, 255, 255, 0.7)",
      },
    },
    accents: new Set(["Escape", "Enter"]),
    modifiers: new Set(BASE_MODIFIERS),
  },
  scarlet: {
    id: "scarlet",
    label: "Scarlet",
    colors: {
      alpha: {
        cap: "rgb(228, 215, 215)",
        outer: "rgba(228, 215, 215, 0.8)",
        text: "rgb(143, 66, 70)",
      },
      modifier: {
        cap: "rgb(213, 134, 138)",
        outer: "rgba(213, 134, 138, 0.8)",
        text: "rgba(255, 255, 255, 0.7)",
      },
      accent: {
        cap: "rgb(225, 225, 225)",
        outer: "rgba(225, 225, 225, 0.8)",
        text: "rgb(143, 66, 70)",
      },
    },
    accents: new Set(["Escape", "Enter"]),
    modifiers: new Set(BASE_MODIFIERS),
  },
};

export const KEYBOARD_THEME_LIST: readonly KeyboardThemeConfig[] = [
  KEYBOARD_THEMES.classic,
  KEYBOARD_THEMES.mint,
  KEYBOARD_THEMES.royal,
  KEYBOARD_THEMES.dolch,
  KEYBOARD_THEMES.sand,
  KEYBOARD_THEMES.scarlet,
];

export function getKeyColorSet(
  theme: KeyboardThemeName,
  code: string
): KeyColorSet {
  const config = KEYBOARD_THEMES[theme] ?? KEYBOARD_THEMES.classic;
  if (config.accents.has(code)) {
    return config.colors.accent;
  }
  if (config.modifiers.has(code)) {
    return config.colors.modifier;
  }
  return config.colors.alpha;
}
