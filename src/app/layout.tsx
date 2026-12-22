import type { Metadata } from "next";
import { DM_Serif_Display, DM_Sans } from "next/font/google";
import "./globals.css";

const dmserif = DM_Serif_Display({ subsets: ["latin"], weight: ["400"], style: ["normal", "italic"], variable: "--f-dmserif", display: "swap" });
const dm = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--f-dm", display: "swap" });

const vars = [dmserif, dm].map(f => f.variable).join(" ");

export const metadata: Metadata = { title: "Ten Stores — E-commerce Portfolio", description: "Ten original full e-commerce stores across jewellery, fashion, beauty, home and more." };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className={vars}>{children}</body></html>;
}
