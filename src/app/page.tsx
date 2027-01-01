import { StudioExperience } from "@/components/preview/studio-experience";
import { CodeBlock } from "@/components/docs/code-block";
import { InstallTabs, type InstallTabItem } from "@/components/docs/install-tabs";
import { ApiTable, type ApiRow } from "@/components/docs/api-table";
import { Footer } from "@/components/docs/footer";
import { highlightCode } from "@/lib/shiki";

const INSTALL_COMMANDS = [
  {
    id: "pnpm",
    label: "pnpm",
    command: "pnpm add clsx tailwind-merge",
  },
  {
    id: "yarn",
    label: "yarn",
    command: "yarn add clsx tailwind-merge",
  },
  {
    id: "npm",
    label: "npm",
    command: "npm install clsx tailwind-merge",
  },
  {
    id: "bun",
    label: "bun",
    command: "bun add clsx tailwind-merge",
  },
] as const;

const SOUND_SNIPPET = `mkdir -p public/sounds
# Place sound-1.mp3, sound-2.mp3, and sound-3.mp3 in public/sounds/`;

const USAGE_SNIPPET = `import { Keyboard } from "@/components/ui/keyboard";

export default function Page() {
  return (
    <Keyboard
      theme="classic"
      soundUrl="/sounds/sound-1.mp3"
      enableHaptics
      enableSound
    />
  );
}`;

const API_REFERENCE_ROWS: readonly ApiRow[] = [
  {
    name: "className",
    type: "string",
    defaultValue: "undefined",
    description: "Adds classes to the root keyboard container.",
  },
  {
    name: "theme",
    type: '"classic" | "mint" | "royal" | "dolch" | "sand" | "scarlet"',
    defaultValue: '"classic"',
    description: "Selects one of the built-in keycap themes.",
  },
  {
    name: "enableHaptics",
    type: "boolean",
    defaultValue: "true",
    description: "Turns haptic feedback on supported devices on or off.",
  },
  {
    name: "enableSound",
    type: "boolean",
    defaultValue: "true",
    description: "Turns mechanical key sound playback on or off.",
  },
  {
    name: "soundUrl",
    type: "string",
    defaultValue: '"/sounds/sound-1.mp3"',
    description: "Path to the keyboard audio recording or sprite file.",
  },
  {
    name: "onKeyEvent",
    type: "(event: KeyboardInteractionEvent) => void",
    defaultValue: "undefined",
    description: "Fires on every key down/up from physical or pointer input.",
  },
];

export default async function HomePage() {
  const installTabs: InstallTabItem[] = await Promise.all(
    INSTALL_COMMANDS.map(async (item) => ({
      ...item,
      html: await highlightCode(item.command, "bash"),
    }))
  );

  const docsSlot = (
    <div className="space-y-12">
      <div className="space-y-4">
        <h2 className="text-base font-medium text-white">Installation</h2>
        <InstallTabs tabs={installTabs} />
        <p className="text-xs text-zinc-400 leading-relaxed">
          Download the sound files (
          <a
            className="text-zinc-200 underline decoration-white/30 underline-offset-4 hover:text-white"
            href="/sounds/sound-1.mp3"
            download="sound-1.mp3"
          >
            sound-1.mp3
          </a>
          ,{" "}
          <a
            className="text-zinc-200 underline decoration-white/30 underline-offset-4 hover:text-white"
            href="/sounds/sound-2.mp3"
            download="sound-2.mp3"
          >
            sound-2.mp3
          </a>
          ,{" "}
          <a
            className="text-zinc-200 underline decoration-white/30 underline-offset-4 hover:text-white"
            href="/sounds/sound-3.mp3"
            download="sound-3.mp3"
          >
            sound-3.mp3
          </a>
          ) into{" "}
          <code className="bg-white/10 rounded px-1.5 py-0.5 text-zinc-200 font-mono text-[11px]">
            public/sounds/
          </code>
          .
        </p>
        <CodeBlock code={SOUND_SNIPPET} lang="bash" />
      </div>

      <div className="space-y-4">
        <h2 className="text-base font-medium text-white">Usage</h2>
        <CodeBlock code={USAGE_SNIPPET} lang="tsx" showLineNumbers />
      </div>

      <div className="space-y-4">
        <h2 className="text-base font-medium text-white">API Reference</h2>
        <ApiTable
          columns={["Prop", "Type", "Default", "Description"]}
          rows={API_REFERENCE_ROWS}
          variant="props"
        />
      </div>
    </div>
  );

  return <StudioExperience docsSlot={docsSlot} footerSlot={<Footer />} />;
}
