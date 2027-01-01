"use client";

import { useState } from "react";
import Link from "next/link";
import { Keyboard } from "@/components/ui/keyboard";
import { ScaledKeyboard } from "@/components/ui/scaled-keyboard";
import { StudioBackdrop } from "@/components/preview/studio-backdrop";
import { ThemeSwitcher } from "@/components/preview/theme-switcher";
import { SoundSwitcher } from "@/components/preview/sound-switcher";
import { AuraSwitcher } from "@/components/preview/aura-switcher";
import { MaximizeIcon } from "@/components/icons/ui-icons";
import TechText from "@/components/TechText";
import { AURA_THEMES, type AuraId } from "@/lib/aura-themes";
import type { KeyboardThemeName } from "@/lib/keyboard-themes";
import { SOUND_PACKS, type SoundPackId } from "@/lib/keyboard-sound";

interface StudioExperienceProps {
  docsSlot: React.ReactNode;
  footerSlot: React.ReactNode;
}

export function StudioExperience({
  docsSlot,
  footerSlot,
}: StudioExperienceProps) {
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
    <div className="relative min-h-screen overflow-x-clip">
      <StudioBackdrop aura={aura} />

      <div className="relative z-10 px-4 sm:px-6 py-8 md:py-12">
        <main className="max-w-4xl mx-auto space-y-16 md:space-y-24">
          {/* Hero */}
          <div className="flex flex-col items-center text-center gap-3">
            <div
              role="heading"
              aria-level={1}
              className="h-32 sm:h-36 w-full max-w-5xl"
            >
              <TechText
                text="The Keyboard Project"
                fontFamily='"Press Start 2P"'
                fontSize={72}
                fontWeight={500}
                color="#ffffff"
                accentColor="#ff764f"
                labels={false}
                guides={false}
                intro="assemble"
              />
            </div>
            <p className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.22em] text-zinc-400">
              <span aria-hidden="true" className="h-px w-8 bg-zinc-700" />
              by Vignesh Durishetty
              <span aria-hidden="true" className="h-px w-8 bg-zinc-700" />
            </p>
            <p className="text-sm text-zinc-400 max-w-md">
              A minimal Keychron K2-inspired mechanical keyboard with real
              recorded sounds and optional haptics.
            </p>
          </div>

          {/* Interactive Keyboard Card */}
          <section className="relative rounded-[24px] studio-glass p-5 sm:p-8 md:p-10 space-y-7">
            <Link
              href="/preview"
              aria-label="Open fullscreen keyboard preview"
              className="absolute top-3.5 right-3.5 inline-flex items-center justify-center size-7 rounded-lg border border-white/12 bg-white/5 text-zinc-300 hover:bg-white/12 hover:text-white transition-colors"
            >
              <MaximizeIcon className="size-3.5" />
            </Link>

            <div className="relative pt-2 flex items-center justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[72%] h-[66%] rounded-full blur-3xl transition-colors duration-700"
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

            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
              <SoundSwitcher
                value={soundPack}
                enabled={soundEnabled}
                onChange={handleSelectPack}
                onToggleEnabled={() => setSoundEnabled((prev) => !prev)}
              />
              <ThemeSwitcher value={theme} onChange={setTheme} />
              <AuraSwitcher value={auraId} onChange={setAuraId} />
            </div>
          </section>

          {/* Documentation */}
          <section className="max-w-2xl mx-auto space-y-14">{docsSlot}</section>
        </main>

        {footerSlot}
      </div>
    </div>
  );
}
