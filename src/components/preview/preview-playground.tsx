"use client";

import { useState } from "react";
import Link from "next/link";
import { Keyboard } from "@/components/ui/keyboard";
import { ScaledKeyboard } from "@/components/ui/scaled-keyboard";
import { StudioBackdrop } from "@/components/preview/studio-backdrop";
import { ThemeSwitcher } from "@/components/preview/theme-switcher";
import { SoundSwitcher } from "@/components/preview/sound-switcher";
import { AuraSwitcher } from "@/components/preview/aura-switcher";
import { Footer } from "@/components/docs/footer";
import { ArrowLeftIcon } from "@/components/icons/ui-icons";
import { AURA_THEMES, type AuraId } from "@/lib/aura-themes";
import type { KeyboardThemeName } from "@/lib/keyboard-themes";
import { SOUND_PACKS, type SoundPackId } from "@/lib/keyboard-sound";

export function PreviewPlayground() {
  const [auraId, setAuraId] = useState<AuraId>("ember");
  const [theme, setTheme] = useState<KeyboardThemeName>("classic");
  const [soundPack, setSoundPack] = useState<SoundPackId>("sound-1");
  const [soundEnabled, setSoundEnabled] = useState(true);

  const aura = AURA_THEMES[auraId];
  const activePack =
    SOUND_PACKS.find((pack) => pack.id === soundPack) ?? SOUND_PACKS[0];

  const handleSelectPack = (nextPack: SoundPackId) => {
    setSoundPack(nextPack);
    setSoundEnabled(true);
  };

  return (
    <div className="relative min-h-screen overflow-x-clip flex flex-col justify-between">
      <StudioBackdrop aura={aura} />

      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 pt-6">
        <Link
          href="/"
          className="inline-flex shrink-0 items-center justify-center font-medium whitespace-nowrap transition-colors border border-white/12 bg-black/40 backdrop-blur-xl hover:bg-white/10 h-7 gap-1.5 px-3 text-xs rounded-full text-zinc-200 hover:text-white"
        >
          <ArrowLeftIcon />
          Back
        </Link>
      </div>

      <main className="relative z-10 flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 flex flex-col items-center justify-center gap-10 py-10">
        <div className="relative w-full flex items-center justify-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[68%] rounded-full blur-3xl transition-colors duration-700"
            style={{ background: aura.stageGlow }}
          />
          <div className="relative z-10 w-full">
            <ScaledKeyboard maxScale={1}>
              <Keyboard
                theme={theme}
                enableHaptics
                enableSound={soundEnabled}
                soundUrl={activePack.url}
              />
            </ScaledKeyboard>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <ThemeSwitcher value={theme} onChange={setTheme} />
          <SoundSwitcher
            value={soundPack}
            enabled={soundEnabled}
            onChange={handleSelectPack}
            onToggleEnabled={() => setSoundEnabled((prev) => !prev)}
          />
          <AuraSwitcher value={auraId} onChange={setAuraId} />
        </div>
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
