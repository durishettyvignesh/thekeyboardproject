"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { KEYBOARD_ROWS, type KeyDefinition } from "@/lib/keyboard-data";
import {
  getKeyColorSet,
  type KeyboardThemeName,
} from "@/lib/keyboard-themes";
import {
  DEFAULT_SOUND_URL,
  KeyboardSoundEngine,
  SOUND_PACKS,
} from "@/lib/keyboard-sound";
import { triggerHapticFeedback } from "@/lib/haptics";
import { TablerKeyIcon } from "@/components/icons/tabler-key-icons";
import { cn } from "@/lib/utils";

export interface KeyboardInteractionEvent {
  code: string;
  phase: "down" | "up";
  source: "physical" | "pointer";
}

export interface KeyboardProps {
  className?: string;
  theme?: KeyboardThemeName;
  enableHaptics?: boolean;
  enableSound?: boolean;
  soundUrl?: string;
  onKeyEvent?: (event: KeyboardInteractionEvent) => void;
}

const VALID_KEY_CODES = new Set(
  KEYBOARD_ROWS.flatMap((row) => row.map((key) => key.code))
);

export function Keyboard({
  className,
  theme = "classic",
  enableHaptics = true,
  enableSound = true,
  soundUrl = DEFAULT_SOUND_URL,
  onKeyEvent,
}: KeyboardProps) {
  const [pressedCodes, setPressedCodes] = useState<ReadonlySet<string>>(
    () => new Set()
  );

  const rootRef = useRef<HTMLDivElement | null>(null);
  const soundEngineRef = useRef<KeyboardSoundEngine | null>(null);
  const physicalActiveRef = useRef<Set<string>>(new Set());
  const pointerActiveRef = useRef<Set<string>>(new Set());
  const onKeyEventRef = useRef(onKeyEvent);
  const enableHapticsRef = useRef(enableHaptics);
  const enableSoundRef = useRef(enableSound);

  useEffect(() => {
    onKeyEventRef.current = onKeyEvent;
  }, [onKeyEvent]);

  useEffect(() => {
    enableHapticsRef.current = enableHaptics;
  }, [enableHaptics]);

  useEffect(() => {
    enableSoundRef.current = enableSound;
  }, [enableSound]);

  useEffect(() => {
    if (!enableSound) return;
    if (!soundEngineRef.current) {
      soundEngineRef.current = new KeyboardSoundEngine();
    }
    const engine = soundEngineRef.current;
    if (soundUrl) {
      engine.setActiveUrl(soundUrl);
      if (SOUND_PACKS.some((pack) => pack.url === soundUrl)) {
        engine.preloadAll(SOUND_PACKS.map((pack) => pack.url));
      }
    }
  }, [enableSound, soundUrl]);

  useEffect(() => {
    return () => {
      soundEngineRef.current?.dispose();
      soundEngineRef.current = null;
    };
  }, []);

  const syncPressedState = useCallback(() => {
    const merged = new Set<string>();
    physicalActiveRef.current.forEach((code) => merged.add(code));
    pointerActiveRef.current.forEach((code) => merged.add(code));
    setPressedCodes(merged);
  }, []);

  const emitInteraction = useCallback(
    (code: string, phase: "down" | "up", source: "physical" | "pointer") => {
      if (enableSoundRef.current && soundEngineRef.current) {
        soundEngineRef.current.play(code, phase);
      }
      if (phase === "down" && enableHapticsRef.current) {
        triggerHapticFeedback();
      }
      onKeyEventRef.current?.({ code, phase, source });
    },
    []
  );

  useEffect(() => {
    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.repeat) return;
      const code = event.code;
      if (!VALID_KEY_CODES.has(code)) return;

      if (
        code === "Space" &&
        rootRef.current &&
        document.activeElement instanceof HTMLElement &&
        rootRef.current.contains(document.activeElement)
      ) {
        event.preventDefault();
      }

      if (!physicalActiveRef.current.has(code)) {
        physicalActiveRef.current.add(code);
        syncPressedState();
        emitInteraction(code, "down", "physical");
      }
    };

    const handleKeyUp = (event: globalThis.KeyboardEvent) => {
      const code = event.code;
      if (!VALID_KEY_CODES.has(code)) return;

      if (physicalActiveRef.current.has(code)) {
        physicalActiveRef.current.delete(code);
        syncPressedState();
        emitInteraction(code, "up", "physical");
      }
    };

    const handleWindowBlur = () => {
      if (
        physicalActiveRef.current.size === 0 &&
        pointerActiveRef.current.size === 0
      ) {
        return;
      }
      physicalActiveRef.current.clear();
      pointerActiveRef.current.clear();
      setPressedCodes(new Set());
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    window.addEventListener("blur", handleWindowBlur);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      window.removeEventListener("blur", handleWindowBlur);
    };
  }, [emitInteraction, syncPressedState]);

  const handlePointerDown = useCallback(
    (code: string) => {
      if (!pointerActiveRef.current.has(code)) {
        pointerActiveRef.current.add(code);
        syncPressedState();
        emitInteraction(code, "down", "pointer");
      }
    },
    [emitInteraction, syncPressedState]
  );

  const handlePointerRelease = useCallback(
    (code: string) => {
      if (pointerActiveRef.current.has(code)) {
        pointerActiveRef.current.delete(code);
        syncPressedState();
        emitInteraction(code, "up", "pointer");
      }
    },
    [emitInteraction, syncPressedState]
  );

  const rows = useMemo(() => KEYBOARD_ROWS, []);

  return (
    <div
      ref={rootRef}
      data-theme={theme}
      className={cn(
        "bg-[#121215]/90 border-2 border-black/90 p-3 rounded-[16px] w-fit h-fit shadow-[0_28px_70px_rgba(0,0,0,0.62),inset_0_1px_0_rgba(255,255,255,0.14)]",
        className
      )}
    >
      <div className="bg-black/85 border border-black rounded-[5px] rounded-t-[8px] h-[278px]">
        <div className="-space-y-1 -translate-y-1 rounded-[5px] overflow-hidden">
          {rows.map((row, rowIndex) => (
            <div key={rowIndex} className="flex">
              {row.map((keyDef) => (
                <KeyboardKey
                  key={keyDef.code}
                  keyDef={keyDef}
                  theme={theme}
                  isPressed={pressedCodes.has(keyDef.code)}
                  onPointerDown={handlePointerDown}
                  onPointerRelease={handlePointerRelease}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

interface KeyboardKeyProps {
  keyDef: KeyDefinition;
  theme: KeyboardThemeName;
  isPressed: boolean;
  onPointerDown: (code: string) => void;
  onPointerRelease: (code: string) => void;
}

function KeyboardKey({
  keyDef,
  theme,
  isPressed,
  onPointerDown,
  onPointerRelease,
}: KeyboardKeyProps) {
  const colors = getKeyColorSet(theme, keyDef.code);

  return (
    <button
      type="button"
      aria-label={keyDef.code}
      aria-pressed={isPressed}
      onPointerDown={(e) => {
        if (e.button !== 0 && e.pointerType === "mouse") return;
        onPointerDown(keyDef.code);
      }}
      onPointerUp={() => onPointerRelease(keyDef.code)}
      onPointerCancel={() => onPointerRelease(keyDef.code)}
      onPointerLeave={() => onPointerRelease(keyDef.code)}
      className="flex items-end cursor-pointer touch-none appearance-none border-0 bg-transparent p-0 text-left focus:outline-none"
      style={{ height: 50, width: keyDef.width }}
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-[4px] rounded-t-[12px] border border-black/40 flex items-start justify-center transition-all duration-100",
          isPressed ? "h-[45px]" : "h-[50px]"
        )}
        style={{
          width: keyDef.width,
          backgroundColor: colors.outer,
        }}
      >
        <div
          className="relative z-10 h-[37px] rounded-[6px] border border-t-0 border-black/40 transition-all duration-100 text-[9px] font-medium flex flex-col items-center justify-between p-1 gap-0.5 select-none"
          style={{
            width: keyDef.width - 13,
            backgroundColor: colors.cap,
            color: colors.text,
          }}
        >
          {keyDef.icon ? (
            <TablerKeyIcon name={keyDef.icon} size={keyDef.iconSize} />
          ) : null}
          {keyDef.label !== undefined ? <span>{keyDef.label}</span> : null}
          {keyDef.subLabel !== undefined ? (
            <span>{keyDef.subLabel}</span>
          ) : null}
        </div>
        <div
          className={cn(
            "absolute z-0 bottom-0 right-0 h-px w-8 translate-x-3.5 bg-black/30 transition-all duration-100",
            isPressed ? "rotate-60" : "rotate-70"
          )}
        />
        <div
          className={cn(
            "absolute z-0 bottom-0 left-0 h-px w-8 -translate-x-3.5 bg-black/30 transition-all duration-100",
            isPressed ? "-rotate-60" : "-rotate-70"
          )}
        />
      </div>
    </button>
  );
}
