"use client";

import type { AuraThemeConfig } from "@/lib/aura-themes";
import { cn } from "@/lib/utils";

interface StudioBackdropProps {
  aura: AuraThemeConfig;
  className?: string;
}

/**
 * Calm atmospheric dark-core aura gradient backdrop.
 */
export function StudioBackdrop({ aura, className }: StudioBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#0a0a0c]",
        className
      )}
    >
      <div
        className="absolute -inset-[10%] animate-aura-drift transition-all duration-700"
        style={{ background: aura.backdropGradient }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(95% 85% at 50% 50%, transparent 45%, rgba(6, 6, 8, 0.72) 100%)",
        }}
      />
    </div>
  );
}
