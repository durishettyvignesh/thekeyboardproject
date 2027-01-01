"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { CopyButton } from "@/components/docs/copy-button";
import { ShadcnGridIcon } from "@/components/icons/ui-icons";
import { cn } from "@/lib/utils";

export interface InstallTabItem {
  id: "pnpm" | "yarn" | "npm" | "bun";
  label: string;
  command: string;
  html: string;
}

interface InstallTabsProps {
  tabs: readonly InstallTabItem[];
}

export function InstallTabs({ tabs }: InstallTabsProps) {
  const [activeId, setActiveId] = useState<InstallTabItem["id"]>("pnpm");
  const [indicator, setIndicator] = useState<{ left: number; width: number }>({
    left: 24,
    width: 49.6,
  });

  const tablistRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const updateIndicator = useCallback(() => {
    const activeEl = tabRefs.current[activeId];
    const listEl = tablistRef.current;
    if (!activeEl || !listEl) return;
    const activeRect = activeEl.getBoundingClientRect();
    const listRect = listEl.getBoundingClientRect();
    setIndicator({
      left: activeRect.left - listRect.left,
      width: activeRect.width,
    });
  }, [activeId]);

  useLayoutEffect(() => {
    updateIndicator();
  }, [updateIndicator]);

  useEffect(() => {
    window.addEventListener("resize", updateIndicator);
    return () => window.removeEventListener("resize", updateIndicator);
  }, [updateIndicator]);

  const activeTab = tabs.find((tab) => tab.id === activeId) ?? tabs[0];

  return (
    <div className="relative overflow-hidden rounded-2xl bg-black/45 backdrop-blur-xl border border-white/10">
      <div
        data-orientation="horizontal"
        data-slot="tabs"
        className="flex flex-col gap-0"
      >
        <div className="px-4 border-b border-white/10 bg-white/[0.03]">
          <div
            ref={tablistRef}
            data-orientation="horizontal"
            role="tablist"
            aria-label="Package manager"
            data-slot="tabs-list"
            className="relative z-0 flex w-fit items-center justify-center text-zinc-400 h-10 rounded-none bg-transparent p-0 [&_svg]:me-2 [&_svg]:size-4 [&_svg]:text-zinc-500"
          >
            <ShadcnGridIcon className="shrink-0" />
            {tabs.map((tab) => {
              const isActive = tab.id === activeId;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[tab.id] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  data-active={isActive ? "" : undefined}
                  onClick={() => setActiveId(tab.id)}
                  className={cn(
                    "flex flex-1 shrink-0 items-center justify-center gap-2 text-xs font-medium whitespace-nowrap transition-[color,background-color] hover:text-white focus-visible:outline-1 focus-visible:outline-white/40 h-7 rounded-lg p-0 px-2.5 font-mono cursor-pointer",
                    isActive ? "text-white" : "text-zinc-400"
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
            <span
              aria-hidden="true"
              className="absolute bottom-0 left-0 -z-1 transition-[width,translate] duration-200 ease-in-out h-0.5 translate-y-0 rounded-none bg-white shadow-none"
              style={{
                width: `${indicator.width}px`,
                translate: `${indicator.left}px 0px`,
              }}
            />
          </div>
        </div>

        <div
          role="tabpanel"
          tabIndex={0}
          data-slot="tabs-content"
          className="flex-1 outline-none"
        >
          <div
            className="[&_pre]:overflow-x-auto [&_pre]:overscroll-x-contain [&_pre]:p-4 [&_pre]:pr-12 [&_pre]:bg-transparent! [&_pre]:m-0 [&_code]:font-mono [&_code]:text-[13px] [&_code]:leading-none **:font-mono"
            dangerouslySetInnerHTML={{ __html: activeTab.html }}
          />
        </div>
      </div>

      <CopyButton text={activeTab.command} className="z-10" />
    </div>
  );
}
