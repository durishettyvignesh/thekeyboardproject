import type { TablerKeyIconName } from "@/lib/keyboard-data";
import { cn } from "@/lib/utils";

interface TablerKeyIconProps {
  name: TablerKeyIconName;
  size?: 10 | 12;
}

export function TablerKeyIcon({ name, size = 10 }: TablerKeyIconProps) {
  const className = cn(
    "tabler-icon",
    `tabler-icon-${name}`,
    size === 10 ? "size-[10px]" : "size-[12px]"
  );

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {renderPaths(name)}
    </svg>
  );
}

function renderPaths(name: TablerKeyIconName) {
  switch (name) {
    case "brightness-down":
      return (
        <>
          <path d="M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" />
          <path d="M12 5l0 .01" />
          <path d="M17 7l0 .01" />
          <path d="M19 12l0 .01" />
          <path d="M17 17l0 .01" />
          <path d="M12 19l0 .01" />
          <path d="M7 17l0 .01" />
          <path d="M5 12l0 .01" />
          <path d="M7 7l0 .01" />
        </>
      );
    case "brightness-up":
      return (
        <>
          <path d="M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" />
          <path d="M12 5l0 -2" />
          <path d="M17 7l1.4 -1.4" />
          <path d="M19 12l2 0" />
          <path d="M17 17l1.4 1.4" />
          <path d="M12 19l0 2" />
          <path d="M7 17l-1.4 1.4" />
          <path d="M6 12l-2 0" />
          <path d="M7 7l-1.4 -1.4" />
        </>
      );
    case "layout-dashboard":
      return (
        <>
          <path d="M5 4h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-6a1 1 0 0 1 1 -1" />
          <path d="M5 16h4a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-2a1 1 0 0 1 1 -1" />
          <path d="M15 12h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-6a1 1 0 0 1 1 -1" />
          <path d="M15 4h4a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-2a1 1 0 0 1 1 -1" />
        </>
      );
    case "search":
      return (
        <>
          <path d="M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" />
          <path d="M21 21l-6 -6" />
        </>
      );
    case "microphone":
      return (
        <>
          <path d="M9 5a3 3 0 0 1 3 -3a3 3 0 0 1 3 3v5a3 3 0 0 1 -3 3a3 3 0 0 1 -3 -3l0 -5" />
          <path d="M5 10a7 7 0 0 0 14 0" />
          <path d="M8 21l8 0" />
          <path d="M12 17l0 4" />
        </>
      );
    case "moon":
      return (
        <path d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454l0 .008" />
      );
    case "player-track-prev":
      return (
        <>
          <path d="M21 5v14l-8 -7l8 -7" />
          <path d="M10 5v14l-8 -7l8 -7" />
        </>
      );
    case "player-skip-forward":
      return (
        <>
          <path d="M4 5v14l12 -7l-12 -7" />
          <path d="M20 5l0 14" />
        </>
      );
    case "player-track-next":
      return (
        <>
          <path d="M3 5v14l8 -7l-8 -7" />
          <path d="M14 5v14l8 -7l-8 -7" />
        </>
      );
    case "volume-3":
      return (
        <>
          <path d="M6 15h-2a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h2l3.5 -4.5a.8 .8 0 0 1 1.5 .5v14a.8 .8 0 0 1 -1.5 .5l-3.5 -4.5" />
          <path d="M16 10l4 4m0 -4l-4 4" />
        </>
      );
    case "volume-2":
      return (
        <>
          <path d="M15 8a5 5 0 0 1 0 8" />
          <path d="M6 15h-2a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h2l3.5 -4.5a.8 .8 0 0 1 1.5 .5v14a.8 .8 0 0 1 -1.5 .5l-3.5 -4.5" />
        </>
      );
    case "volume":
      return (
        <>
          <path d="M15 8a5 5 0 0 1 0 8" />
          <path d="M17.7 5a9 9 0 0 1 0 14" />
          <path d="M6 15h-2a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h2l3.5 -4.5a.8 .8 0 0 1 1.5 .5v14a.8 .8 0 0 1 -1.5 .5l-3.5 -4.5" />
        </>
      );
    case "frame":
      return (
        <>
          <path d="M4 7l16 0" />
          <path d="M4 17l16 0" />
          <path d="M7 4l0 16" />
          <path d="M17 4l0 16" />
        </>
      );
    case "bulb":
      return (
        <>
          <path d="M3 12h1m8 -9v1m8 8h1m-15.4 -6.4l.7 .7m12.1 -.7l-.7 .7" />
          <path d="M9 16a5 5 0 1 1 6 0a3.5 3.5 0 0 0 -1 3a2 2 0 0 1 -4 0a3.5 3.5 0 0 0 -1 -3" />
          <path d="M9.7 17l4.6 0" />
        </>
      );
    case "arrow-narrow-left":
      return (
        <>
          <path d="M5 12l14 0" />
          <path d="M5 12l4 4" />
          <path d="M5 12l4 -4" />
        </>
      );
    case "chevron-up":
      return <path d="M6 15l6 -6l6 6" />;
    case "command":
      return (
        <path d="M7 9a2 2 0 1 1 2 -2v10a2 2 0 1 1 -2 -2h10a2 2 0 1 1 -2 2v-10a2 2 0 1 1 2 2h-10" />
      );
    case "chevron-left":
      return <path d="M15 6l-6 6l6 6" />;
    case "chevron-down":
      return <path d="M6 9l6 6l6 -6" />;
    case "chevron-right":
      return <path d="M9 6l6 6l-6 6" />;
  }
}
