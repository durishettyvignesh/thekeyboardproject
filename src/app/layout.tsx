import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const eurostile = localFont({
  src: "../../public/fonts/EurostileExtendedBlack.ttf",
  variable: "--font-eurostile",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://thekeyboardproject.vercel.app"
  ),
  title: "thekeyboardproject",
  description:
    "A minimal Keychron K2-inspired mechanical keyboard with real recorded sounds and optional haptics. Made by Vignesh Durishetty.",
  authors: [
    { name: "Vignesh Durishetty", url: "https://durishettyvignesh.github.io/" },
  ],
  creator: "Vignesh Durishetty",
  keywords: [
    "thekeyboardproject",
    "keyboard component",
    "mechanical keyboard component",
    "Keychron K2",
    "react keyboard component",
    "mechanical sound effects",
    "Vignesh Durishetty",
  ],
  openGraph: {
    title: "thekeyboardproject",
    description:
      "A minimal Keychron K2-inspired mechanical keyboard with real recorded sounds and haptics.",
    siteName: "thekeyboardproject",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "thekeyboardproject",
    description:
      "A minimal Keychron K2-inspired mechanical keyboard with real recorded sounds and haptics.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${eurostile.variable}`}
    >
      <head>
        <link rel="preload" href="/sounds/sound-1.mp3" as="fetch" crossOrigin="anonymous" />
      </head>
      <body className="font-sans antialiased bg-[#0a0a0c] text-[#f4f4f5] overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
