import type { Metadata } from "next";
import { PreviewPlayground } from "@/components/preview/preview-playground";

export const metadata: Metadata = {
  title: "Preview — Keyb",
  description:
    "Interactive 84-key Keychron K2 mechanical keyboard preview with 6 color themes.",
};

export default function PreviewPage() {
  return <PreviewPlayground />;
}
