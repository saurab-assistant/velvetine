import type { Metadata } from "next";
import { Syne, Instrument_Sans } from "next/font/google";
import "./globals.css";

const syne = Syne({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--f-syne", display: "swap" });
const instrument = Instrument_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--f-instrument", display: "swap" });

const vars = [syne, instrument].map(f => f.variable).join(" ");

export const metadata: Metadata = {
  title: "Velvetine — Pigment is the point",
  description: "Twenty-four lip shades on one wall, matched to your skin tone and undertone. Velvet matte colour mixed backstage.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className={vars}>{children}</body></html>;
}
