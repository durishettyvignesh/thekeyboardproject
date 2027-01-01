"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  KEYBOARD_THEME_LIST,
  type KeyboardThemeName,
} from "@/lib/keyboard-themes";
import { cn } from "@/lib/utils";

interface ThemeSwitcherProps {
  value: KeyboardThemeName;
  onChange: (theme: KeyboardThemeName) => void;
  className?: string;
}

export function ThemeSwitcher({
  value,
  onChange,
  className,
}: ThemeSwitcherProps) {
  const [indicator, setIndicator] = useState<{ left: number; width: number }>({
    left: 0,
    width: 60,
  });

  const trackRef = useRef<HTMLDivElement | null>(null);
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const updateIndicator = useCallback(() => {
    const activeBtn = btnRefs.current[value];
    const trackEl = trackRef.current;
    if (!activeBtn || !trackEl) return;
    const btnRect = activeBtn.getBoundingClientRect();
    const trackRect = trackEl.getBoundingClientRect();
    setIndicator({
      left: btnRect.left - trackRect.left,
      width: btnRect.width,
    });
  }, [value]);

  useLayoutEffect(() => {
    updateIndicator();
  }, [updateIndicator]);

  useEffect(() => {
    window.addEventListener("resize", updateIndicator);
    return () => window.removeEventListener("resize", updateIndicator);
  }, [updateIndicator]);

  return (
    <div
      className={cn(
        "relative p-1 rounded-full border border-white/12 bg-black/45 backdrop-blur-xl max-w-[92vw] overflow-x-auto no-scrollbar inline-flex items-center",
        className
      )}
    >
      <div
        ref={trackRef}
        role="group"
        aria-label="Keyboard themes"
        className="relative inline-flex items-center rounded-full w-fit h-fit"
      >
        <span
          aria-hidden="true"
          className="absolute h-full rounded-full bg-white shadow-[0_2px_12px_rgba(255,255,255,0.22)] transition-all duration-300 ease-[cubic-bezier(0.25,0.1,0.25,1)]"
          style={{
            left: `${indicator.left}px`,
            width: `${indicator.width}px`,
          }}
        />
        {KEYBOARD_THEME_LIST.map((themeItem) => {
          const isActive = themeItem.id === value;
          return (
            <button
              key={themeItem.id}
              ref={(el) => {
                btnRefs.current[themeItem.id] = el;
              }}
              type="button"
              aria-pressed={isActive}
              onClick={() => onChange(themeItem.id)}
              className={cn(
                "relative z-10 rounded-full px-3 py-1 text-xs font-medium transition-colors duration-300 cursor-pointer select-none whitespace-nowrap",
                isActive ? "text-zinc-950" : "text-zinc-400 hover:text-white"
              )}
            >
              {themeItem.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
