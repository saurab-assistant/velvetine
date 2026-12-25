"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, ReactNode } from "react";
import { LIP_SHADES, Shade, SKIN_TONES, Undertone, shadeLabel } from "./shades-data";
export * from "./shades-data";

/* ---------- persisted shade profile ---------- */
export interface ShadeProfile { tone: number; undertone: Undertone; shadeNo: string; set: boolean }
const DEFAULT: ShadeProfile = { tone: 3, undertone: "neutral", shadeNo: "12", set: false };
const KEY = "velvetine-shade-profile";

interface Ctx { profile: ShadeProfile; update: (p: Partial<ShadeProfile>) => void; shade: Shade }
const ShadeCtx = createContext<Ctx | null>(null);
export const useShade = () => { const c = useContext(ShadeCtx); if (!c) throw new Error("shade"); return c; };

export function ShadeProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<ShadeProfile>(DEFAULT);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setProfile({ ...DEFAULT, ...JSON.parse(raw) });
    } catch {}
  }, []);
  const update = useCallback((p: Partial<ShadeProfile>) => {
    setProfile(prev => {
      const next = { ...prev, ...p, set: true };
      try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {}
      return next;
    });
  }, []);
  const value = useMemo<Ctx>(() => ({
    profile, update,
    shade: LIP_SHADES.find(s => s.no === profile.shadeNo) || LIP_SHADES[11],
  }), [profile, update]);
  return <ShadeCtx.Provider value={value}>{children}</ShadeCtx.Provider>;
}

/** Recommendation line a product card shows once a profile exists. */
export function profileLine(slug: string, profile: ShadeProfile): string | null {
  if (!profile.set) return null;
  const tone = SKIN_TONES[profile.tone];
  const shade = LIP_SHADES.find(s => s.no === profile.shadeNo);
  switch (slug) {
    case "velvet-matte-lipstick": return shade ? `Your shade — ${shadeLabel(shade)}` : null;
    case "second-skin-foundation": return `Start at depth ${tone.depth}${profile.undertone !== "neutral" ? ` · ${profile.undertone}` : ""}`;
    case "flush-cloud-blush": return profile.tone >= 5 ? "Berry Weather will show truest on your depth" : "First Blush, one tap, for your depth";
    case "glasshouse-lip-gloss": return shade ? `Layers over ${shade.name}` : null;
    case "dressing-room-palette": return profile.undertone === "cool" ? "Cool Dressing Room suits your undertone" : profile.undertone === "warm" ? "Warm Dressing Room suits your undertone" : "Rose Dressing Room suits your undertone";
    case "brow-sculpt-pencil": return profile.tone >= 6 ? "Espresso or Dark Brown for your depth" : profile.tone <= 1 ? "Ash Blonde or Taupe for your depth" : "Soft Brown for your depth";
    default: return null;
  }
}
