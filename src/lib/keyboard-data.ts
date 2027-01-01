export type TablerKeyIconName =
  | "brightness-down"
  | "brightness-up"
  | "layout-dashboard"
  | "search"
  | "microphone"
  | "moon"
  | "player-track-prev"
  | "player-skip-forward"
  | "player-track-next"
  | "volume-3"
  | "volume-2"
  | "volume"
  | "frame"
  | "bulb"
  | "arrow-narrow-left"
  | "chevron-up"
  | "command"
  | "chevron-left"
  | "chevron-down"
  | "chevron-right";

export interface KeyDefinition {
  code: string;
  width: number;
  label?: string;
  subLabel?: string;
  icon?: TablerKeyIconName;
  iconSize?: 10 | 12;
}

/**
 * 84-key Keychron K2 (75%) layout across 6 rows.
 * Each row totals exactly 800px in width.
 */
export const KEYBOARD_ROWS: readonly (readonly KeyDefinition[])[] = [
  // Row 1 — Function row (16 keys = 800px)
  [
    { code: "Escape", width: 50, label: "esc" },
    { code: "F1", width: 50, icon: "brightness-down", iconSize: 10, subLabel: "F1" },
    { code: "F2", width: 50, icon: "brightness-up", iconSize: 10, subLabel: "F2" },
    { code: "F3", width: 50, icon: "layout-dashboard", iconSize: 10, subLabel: "F3" },
    { code: "F4", width: 50, icon: "search", iconSize: 10, subLabel: "F4" },
    { code: "F5", width: 50, icon: "microphone", iconSize: 10, subLabel: "F5" },
    { code: "F6", width: 50, icon: "moon", iconSize: 10, subLabel: "F6" },
    { code: "F7", width: 50, icon: "player-track-prev", iconSize: 10, subLabel: "F7" },
    { code: "F8", width: 50, icon: "player-skip-forward", iconSize: 10, subLabel: "F8" },
    { code: "F9", width: 50, icon: "player-track-next", iconSize: 10, subLabel: "F9" },
    { code: "F10", width: 50, icon: "volume-3", iconSize: 10, subLabel: "F10" },
    { code: "F11", width: 50, icon: "volume-2", iconSize: 10, subLabel: "F11" },
    { code: "F12", width: 50, icon: "volume", iconSize: 10, subLabel: "F12" },
    { code: "F13", width: 50, icon: "frame", iconSize: 10 },
    { code: "Delete", width: 50, label: "del" },
    { code: "F14", width: 50, icon: "bulb", iconSize: 12 },
  ],
  // Row 2 — Number row (15 keys = 800px)
  [
    { code: "Backquote", width: 50, label: "~", subLabel: "`" },
    { code: "Digit1", width: 50, label: "!", subLabel: "1" },
    { code: "Digit2", width: 50, label: "@", subLabel: "2" },
    { code: "Digit3", width: 50, label: "#", subLabel: "3" },
    { code: "Digit4", width: 50, label: "$", subLabel: "4" },
    { code: "Digit5", width: 50, label: "%", subLabel: "5" },
    { code: "Digit6", width: 50, label: "^", subLabel: "6" },
    { code: "Digit7", width: 50, label: "&", subLabel: "7" },
    { code: "Digit8", width: 50, label: "*", subLabel: "8" },
    { code: "Digit9", width: 50, label: "(", subLabel: "9" },
    { code: "Digit0", width: 50, label: ")", subLabel: "0" },
    { code: "Minus", width: 50, label: "_", subLabel: "-" },
    { code: "Equal", width: 50, label: "+", subLabel: "=" },
    { code: "Backspace", width: 100, icon: "arrow-narrow-left", iconSize: 12 },
    { code: "PageUp", width: 50, label: "pgup" },
  ],
  // Row 3 — QWERTY row (15 keys = 800px)
  [
    { code: "Tab", width: 75, label: "tab" },
    { code: "KeyQ", width: 50, label: "Q" },
    { code: "KeyW", width: 50, label: "W" },
    { code: "KeyE", width: 50, label: "E" },
    { code: "KeyR", width: 50, label: "R" },
    { code: "KeyT", width: 50, label: "T" },
    { code: "KeyY", width: 50, label: "Y" },
    { code: "KeyU", width: 50, label: "U" },
    { code: "KeyI", width: 50, label: "I" },
    { code: "KeyO", width: 50, label: "O" },
    { code: "KeyP", width: 50, label: "P" },
    { code: "BracketLeft", width: 50, label: "{", subLabel: "[" },
    { code: "BracketRight", width: 50, label: "}", subLabel: "]" },
    { code: "Backslash", width: 75, label: "|", subLabel: "\\" },
    { code: "PageDown", width: 50, label: "pgdn" },
  ],
  // Row 4 — Home row (14 keys = 800px)
  [
    { code: "CapsLock", width: 100, label: "caps lock" },
    { code: "KeyA", width: 50, label: "A" },
    { code: "KeyS", width: 50, label: "S" },
    { code: "KeyD", width: 50, label: "D" },
    { code: "KeyF", width: 50, label: "F" },
    { code: "KeyG", width: 50, label: "G" },
    { code: "KeyH", width: 50, label: "H" },
    { code: "KeyJ", width: 50, label: "J" },
    { code: "KeyK", width: 50, label: "K" },
    { code: "KeyL", width: 50, label: "L" },
    { code: "Semicolon", width: 50, label: ":", subLabel: ";" },
    { code: "Quote", width: 50, label: "\"", subLabel: "'" },
    { code: "Enter", width: 100, label: "return" },
    { code: "Home", width: 50, label: "home" },
  ],
  // Row 5 — Bottom alpha row (14 keys = 800px)
  [
    { code: "ShiftLeft", width: 123, label: "shift" },
    { code: "KeyZ", width: 50, label: "Z" },
    { code: "KeyX", width: 50, label: "X" },
    { code: "KeyC", width: 50, label: "C" },
    { code: "KeyV", width: 50, label: "V" },
    { code: "KeyB", width: 50, label: "B" },
    { code: "KeyN", width: 50, label: "N" },
    { code: "KeyM", width: 50, label: "M" },
    { code: "Comma", width: 50, label: "<", subLabel: "," },
    { code: "Period", width: 50, label: ">", subLabel: "." },
    { code: "Slash", width: 50, label: "?", subLabel: "/" },
    { code: "ShiftRight", width: 77, label: "shift" },
    { code: "ArrowUp", width: 50, icon: "chevron-up", iconSize: 12 },
    { code: "End", width: 50, label: "end" },
  ],
  // Row 6 — Spacebar & bottom modifiers (10 keys = 800px)
  [
    { code: "ControlLeft", width: 62, label: "ctrl" },
    { code: "AltLeft", width: 62, label: "option" },
    { code: "MetaLeft", width: 62, icon: "command", iconSize: 12 },
    { code: "Space", width: 314 },
    { code: "MetaRight", width: 50, icon: "command", iconSize: 12 },
    { code: "Fn", width: 50, label: "fn" },
    { code: "ControlRight", width: 50, label: "ctrl" },
    { code: "ArrowLeft", width: 50, icon: "chevron-left", iconSize: 12 },
    { code: "ArrowDown", width: 50, icon: "chevron-down", iconSize: 12 },
    { code: "ArrowRight", width: 50, icon: "chevron-right", iconSize: 12 },
  ],
];
