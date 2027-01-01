import type { Metadata } from "next";
import { Instrument_Serif, JetBrains_Mono, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: "Keyb",
  description:
    "A minimal Keychron K2-inspired mechanical keyboard with real recorded sounds and optional haptics. Made by Vignesh Durishetty.",
  authors: [
    { name: "Vignesh Durishetty", url: "https://durishettyvignesh.github.io/" },
  ],
  creator: "Vignesh Durishetty",
  keywords: [
    "keyb",
    "keyboard component",
    "mechanical keyboard component",
    "Keychron K2",
    "react keyboard component",
    "mechanical sound effects",
    "Vignesh Durishetty",
  ],
  openGraph: {
    title: "Keyb",
    description:
      "A minimal Keychron K2-inspired mechanical keyboard with real recorded sounds and haptics.",
    siteName: "Keyb",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Keyb",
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
      className={`dark ${manrope.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased bg-[#0a0a0c] text-[#f4f4f5] overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
