"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { SOUND_PACKS, type SoundPackId } from "@/lib/keyboard-sound";
import { cn } from "@/lib/utils";

interface SoundSwitcherProps {
  value: SoundPackId;
  enabled: boolean;
  onChange: (packId: SoundPackId) => void;
  onToggleEnabled: () => void;
  className?: string;
}

export function SoundSwitcher({
  value,
  enabled,
  onChange,
  onToggleEnabled,
  className,
}: SoundSwitcherProps) {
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
        "inline-flex items-center gap-1 p-1 rounded-full border border-white/12 bg-black/45 backdrop-blur-xl max-w-[92vw] overflow-x-auto no-scrollbar",
        className
      )}
    >
      <button
        type="button"
        onClick={onToggleEnabled}
        aria-label={enabled ? "Mute keyboard sound" : "Enable keyboard sound"}
        aria-pressed={!enabled}
        className={cn(
          "inline-flex shrink-0 items-center justify-center rounded-full px-2 py-1 text-xs font-medium transition-colors cursor-pointer select-none",
          enabled
            ? "text-zinc-200 hover:bg-white/10 hover:text-white"
            : "bg-white/15 text-zinc-400 hover:text-white"
        )}
      >
        {enabled ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" />
            <path d="M16 9a5 5 0 0 1 0 6" />
            <path d="M19.364 18.364a9 9 0 0 0 0-12.728" />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" />
            <line x1="22" x2="16" y1="9" y2="15" />
            <line x1="16" x2="22" y1="9" y2="15" />
          </svg>
        )}
      </button>

      <div className="h-3.5 w-px bg-white/15 shrink-0" aria-hidden="true" />

      <div
        ref={trackRef}
        role="group"
        aria-label="Keyboard sound packs"
        className="relative inline-flex items-center rounded-full w-fit h-fit"
      >
        <span
          aria-hidden="true"
          className={cn(
            "absolute h-full rounded-full transition-all duration-300 ease-[cubic-bezier(0.25,0.1,0.25,1)]",
            enabled
              ? "bg-white shadow-[0_2px_12px_rgba(255,255,255,0.22)]"
              : "bg-white/20"
          )}
          style={{
            left: `${indicator.left}px`,
            width: `${indicator.width}px`,
          }}
        />
        {SOUND_PACKS.map((pack) => {
          const isActive = pack.id === value;
          return (
            <button
              key={pack.id}
              ref={(el) => {
                btnRefs.current[pack.id] = el;
              }}
              type="button"
              aria-pressed={isActive}
              onClick={() => onChange(pack.id)}
              className={cn(
                "relative z-10 rounded-full px-3 py-1 text-xs font-medium transition-colors duration-300 cursor-pointer select-none whitespace-nowrap",
                isActive
                  ? enabled
                    ? "text-zinc-950"
                    : "text-zinc-200"
                  : "text-zinc-400 hover:text-white"
              )}
            >
              {pack.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
