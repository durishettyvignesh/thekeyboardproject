"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface ScaledKeyboardProps {
  children: React.ReactNode;
  className?: string;
  maxScale?: number;
}

const DEFAULT_NATURAL_WIDTH = 830;
const DEFAULT_NATURAL_HEIGHT = 306;

/**
 * Scales the fixed 830×306px mechanical keyboard smoothly to fit its container
 * width so all 84 keys remain fully visible by default at any viewport size.
 */
export function ScaledKeyboard({
  children,
  className,
  maxScale = 1,
}: ScaledKeyboardProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [size, setSize] = useState<{
    scale: number;
    naturalWidth: number;
    naturalHeight: number;
  }>({
    scale: 1,
    naturalWidth: DEFAULT_NATURAL_WIDTH,
    naturalHeight: DEFAULT_NATURAL_HEIGHT,
  });

  const measure = useCallback(() => {
    const container = containerRef.current;
    const content = contentRef.current;
    if (!container || !content) return;

    const availableWidth = container.clientWidth;
    const naturalWidth = content.offsetWidth || DEFAULT_NATURAL_WIDTH;
    const naturalHeight = content.offsetHeight || DEFAULT_NATURAL_HEIGHT;

    if (availableWidth <= 0 || naturalWidth <= 0) return;

    const nextScale = Math.min(maxScale, availableWidth / naturalWidth);
    setSize((prev) => {
      if (
        Math.abs(prev.scale - nextScale) < 0.002 &&
        prev.naturalWidth === naturalWidth &&
        prev.naturalHeight === naturalHeight
      ) {
        return prev;
      }
      return { scale: nextScale, naturalWidth, naturalHeight };
    });
  }, [maxScale]);

  useLayoutEffect(() => {
    measure();
    const container = containerRef.current;
    if (!container || typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", measure);
      return () => window.removeEventListener("resize", measure);
    }

    const observer = new ResizeObserver(() => measure());
    observer.observe(container);
    return () => observer.disconnect();
  }, [measure]);

  const scaledWidth = Math.round(size.naturalWidth * size.scale);
  const scaledHeight = Math.round(size.naturalHeight * size.scale);

  return (
    <div
      ref={containerRef}
      className={cn("w-full flex items-center justify-center", className)}
    >
      <div
        className="relative overflow-visible shrink-0"
        style={{
          width: `${scaledWidth}px`,
          height: `${scaledHeight}px`,
        }}
      >
        <div
          ref={contentRef}
          className="origin-top-left w-fit h-fit"
          style={{
            transform: `scale(${size.scale})`,
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
