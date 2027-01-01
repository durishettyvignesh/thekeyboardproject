import { cn } from "@/lib/utils";

export interface ApiRow {
  name: string;
  type: string;
  defaultValue?: string;
  description: string;
}

interface ApiTableProps {
  columns: readonly string[];
  rows: readonly ApiRow[];
  variant: "props" | "event";
}

export function ApiTable({ columns, rows, variant }: ApiTableProps) {
  const gridColsClass =
    variant === "props"
      ? "md:grid-cols-[1fr_1.35fr_0.95fr_1.7fr]"
      : "md:grid-cols-[1fr_1fr_2fr]";

  return (
    <div className="rounded-2xl border border-white/10 bg-black/35 backdrop-blur-xl overflow-hidden">
      <div
        className={cn(
          "grid grid-cols-1 gap-2 border-b border-white/10 bg-white/[0.04] px-4 py-3 text-[11px] font-mono uppercase tracking-wider text-zinc-400",
          gridColsClass
        )}
      >
        {columns.map((column) => (
          <p key={column}>{column}</p>
        ))}
      </div>
      {rows.map((row) => (
        <div
          key={row.name}
          className={cn(
            "grid grid-cols-1 gap-2 border-b border-white/8 px-4 py-3.5 text-xs text-zinc-300 last:border-b-0 hover:bg-white/[0.025] transition-colors",
            gridColsClass
          )}
        >
          <p>
            <code className="font-mono text-white font-medium">{row.name}</code>
          </p>
          <p>
            <code className="font-mono text-zinc-400 break-words">{row.type}</code>
          </p>
          {variant === "props" ? (
            <p>
              <code className="font-mono text-zinc-300">{row.defaultValue}</code>
            </p>
          ) : null}
          <p className="text-zinc-400 leading-relaxed">{row.description}</p>
        </div>
      ))}
    </div>
  );
}
