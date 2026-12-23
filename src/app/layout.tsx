import type { Metadata } from "next";
import { Cormorant_Garamond, Instrument_Sans } from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["300", "400", "500", "600"], style: ["normal", "italic"], variable: "--f-serif", display: "swap" });
const instrument = Instrument_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--f-instrument", display: "swap" });

const vars = [serif, instrument].map(f => f.variable).join(" ");

export const metadata: Metadata = {
  title: "Velvetine — Colour, considered",
  description: "Velvet matte lipstick and skin-true complexion, in twenty-four considered shades matched to your skin tone and undertone.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className={vars}>{children}</body></html>;
}
