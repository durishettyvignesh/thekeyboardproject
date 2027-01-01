"use client";

import { AURA_THEME_LIST, type AuraId } from "@/lib/aura-themes";
import { cn } from "@/lib/utils";

interface AuraSwitcherProps {
  value: AuraId;
  onChange: (aura: AuraId) => void;
  className?: string;
}

/**
 * Miniature squircle aura swatch strip inspired by luminous dark-core UI gradients.
 */
export function AuraSwitcher({ value, onChange, className }: AuraSwitcherProps) {
  return (
    <div
      role="group"
      aria-label="Ambient aura gradients"
      className={cn(
        "inline-flex items-center gap-1.5 p-1.5 rounded-full border border-white/12 bg-black/45 backdrop-blur-xl",
        className
      )}
    >
      {AURA_THEME_LIST.map((aura) => {
        const isActive = aura.id === value;
        return (
          <button
            key={aura.id}
            type="button"
            title={`${aura.label} aura`}
            aria-label={`${aura.label} aura gradient`}
            aria-pressed={isActive}
            onClick={() => onChange(aura.id)}
            className={cn(
              "relative w-6 h-6 rounded-[8px] border transition-all duration-300 cursor-pointer shrink-0",
              isActive
                ? "scale-110 border-white/80 shadow-[0_0_14px_rgba(255,255,255,0.28)]"
                : "border-white/15 opacity-75 hover:opacity-100 hover:scale-105"
            )}
            style={{ background: aura.swatchGradient }}
          />
        );
      })}
    </div>
  );
}
