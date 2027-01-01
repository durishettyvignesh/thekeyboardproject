import { CopyButton } from "@/components/docs/copy-button";
import { highlightCode } from "@/lib/shiki";
import { cn } from "@/lib/utils";

interface CodeBlockProps {
  code: string;
  lang: "tsx" | "bash";
  showLineNumbers?: boolean;
  borderless?: boolean;
  className?: string;
}

export async function CodeBlock({
  code,
  lang,
  showLineNumbers = false,
  borderless = false,
  className,
}: CodeBlockProps) {
  const html = await highlightCode(code, lang);

  return (
    <div
      className={cn(
        "relative bg-black/45 backdrop-blur-xl",
        !borderless && "rounded-2xl border border-white/10",
        className
      )}
    >
      <div
        className={cn(
          "overflow-x-auto text-[13px] p-4 pr-12 font-mono **:font-mono [&_pre]:bg-transparent! [&_pre]:m-0 leading-relaxed",
          showLineNumbers && "code-with-lines",
          !borderless && "rounded-2xl"
        )}
        dangerouslySetInnerHTML={{ __html: html }}
      />
      <CopyButton text={code} />
    </div>
  );
}
