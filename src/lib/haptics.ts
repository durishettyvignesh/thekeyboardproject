export function triggerHapticFeedback(): void {
  if (typeof window === "undefined") return;

  try {
    if (
      typeof navigator !== "undefined" &&
      typeof navigator.vibrate === "function"
    ) {
      navigator.vibrate(25);
    }
  } catch {
    // Ignore unsupported or blocked vibration calls in restricted contexts.
  }
}
