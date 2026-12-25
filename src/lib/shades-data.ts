
/* Velvetine shade system — single source of truth.
   Wall tiles, product-card restatement and PDP selectors all read from here,
   so a shade name/number/undertone can never disagree between surfaces. */

export type Undertone = "warm" | "cool" | "olive" | "neutral";
export type Family = "Berries" | "Plums" | "Roses" | "Nudes" | "Reds" | "Deeps";

export interface Shade {
  no: string; name: string; hex: string; family: Family;
  undertone: Exclude<Undertone, "neutral">; finish: string; wear: string;
  note: string; // how it reads, in plain words
}

export const LIP_SHADES: Shade[] = [
  { no: "01", name: "Velvet Crush", hex: "#8E0E3B", family: "Berries", undertone: "cool", finish: "Velvet matte", wear: "12h", note: "Deep raspberry that reads polished, never purple." },
  { no: "02", name: "Cherry Veil", hex: "#B3123F", family: "Reds", undertone: "cool", finish: "Velvet matte", wear: "12h", note: "Blue-red cherry; makes teeth look whiter by contrast." },
  { no: "03", name: "Berry Riot", hex: "#7E1030", family: "Berries", undertone: "cool", finish: "Velvet matte", wear: "12h", note: "Crushed blackberry with a wine-dark edge." },
  { no: "04", name: "Wine Cellar", hex: "#5C1226", family: "Deeps", undertone: "cool", finish: "Velvet matte", wear: "12h", note: "Bordeaux depth for evening; blot once for daytime stain." },
  { no: "05", name: "Black Fig", hex: "#38101F", family: "Deeps", undertone: "cool", finish: "Velvet matte", wear: "12h", note: "Near-black plum. The boldest thing we make." },
  { no: "06", name: "Pulp Fiction", hex: "#D90452", family: "Reds", undertone: "warm", finish: "Velvet matte", wear: "12h", note: "High-voltage fuchsia-red; warm skin lights it up." },
  { no: "07", name: "Orchid Haze", hex: "#A4136B", family: "Plums", undertone: "cool", finish: "Velvet matte", wear: "12h", note: "Orchid magenta with a blue undertow." },
  { no: "08", name: "Plum Noir", hex: "#4A154B", family: "Plums", undertone: "cool", finish: "Velvet matte", wear: "12h", note: "Bruised plum, cool and deliberate." },
  { no: "09", name: "Magenta Mood", hex: "#A4133C", family: "Berries", undertone: "cool", finish: "Velvet matte", wear: "12h", note: "Our signature magenta — bold, luminous, unapologetic." },
  { no: "10", name: "Rebel Rose", hex: "#C2435E", family: "Roses", undertone: "warm", finish: "Velvet matte", wear: "12h", note: "Rose with heat in it; the everyday red for warm skin." },
  { no: "11", name: "Petal Push", hex: "#D97B8C", family: "Roses", undertone: "cool", finish: "Velvet matte", wear: "12h", note: "Soft petal pink that never turns chalky on deep skin." },
  { no: "12", name: "Rosewood", hex: "#9C5B5B", family: "Roses", undertone: "olive", finish: "Velvet matte", wear: "12h", note: "Muted rosewood; olive skin's most flattering neutral." },
  { no: "13", name: "Coral Kiss", hex: "#E4573D", family: "Reds", undertone: "warm", finish: "Velvet matte", wear: "12h", note: "Poppy coral-red, unbeatable in daylight." },
  { no: "14", name: "Pink Noise", hex: "#E75480", family: "Roses", undertone: "warm", finish: "Velvet matte", wear: "12h", note: "Electric pink with a warm, playful base." },
  { no: "15", name: "Mauve Drama", hex: "#8E5A6B", family: "Plums", undertone: "olive", finish: "Velvet matte", wear: "12h", note: "Greyed mauve that reads expensive on olive and cool skin." },
  { no: "16", name: "Soft Focus", hex: "#C98A7D", family: "Nudes", undertone: "warm", finish: "Velvet matte", wear: "12h", note: "Warm nude with enough pigment to hold its shape." },
  { no: "17", name: "Nude Attitude", hex: "#A9714B", family: "Nudes", undertone: "warm", finish: "Velvet matte", wear: "12h", note: "Caramel nude mixed for medium and tan skin." },
  { no: "18", name: "Bare Silk", hex: "#D9A88F", family: "Nudes", undertone: "olive", finish: "Velvet matte", wear: "12h", note: "Pale silk nude; press in with a fingertip for a stain." },
  { no: "19", name: "Toffee Talk", hex: "#9A5B33", family: "Nudes", undertone: "warm", finish: "Velvet matte", wear: "12h", note: "Toffee brown that warms deep skin without ashiness." },
  { no: "20", name: "Espresso", hex: "#5A3421", family: "Deeps", undertone: "warm", finish: "Velvet matte", wear: "12h", note: "Rich espresso brown; a nude on deep skin, drama on fair." },
  { no: "21", name: "Smoked Plum", hex: "#5E2440", family: "Plums", undertone: "olive", finish: "Velvet matte", wear: "12h", note: "Smoked plum with a muted, olive-friendly grey base." },
  { no: "22", name: "Curtain Call", hex: "#A31621", family: "Reds", undertone: "olive", finish: "Velvet matte", wear: "12h", note: "The founding true red — between blue and orange, flatters most skin." },
  { no: "23", name: "Fig Jam", hex: "#7B2D43", family: "Berries", undertone: "warm", finish: "Velvet matte", wear: "12h", note: "Fig-jam berry with warmth; forgiving on every undertone." },
  { no: "24", name: "Terracotta", hex: "#B4552D", family: "Reds", undertone: "warm", finish: "Velvet matte", wear: "12h", note: "Baked-clay terracotta for golden and warm skin." },
];

export const FAMILIES: ("All shades" | Family)[] = ["All shades", "Berries", "Plums", "Roses", "Nudes", "Reds", "Deeps"];

export interface SkinTone { label: string; hex: string; depth: string }
export const SKIN_TONES: SkinTone[] = [
  { label: "Fair", hex: "#F6DFCE", depth: "10–14" },
  { label: "Light", hex: "#EFD0B4", depth: "15–19" },
  { label: "Light-medium", hex: "#E3B98F", depth: "20–24" },
  { label: "Medium", hex: "#D29C6B", depth: "25–28" },
  { label: "Tan", hex: "#B97E4E", depth: "29–32" },
  { label: "Deep tan", hex: "#9A6238", depth: "33–36" },
  { label: "Deep", hex: "#7A4A28", depth: "37–39" },
  { label: "Rich", hex: "#5A341E", depth: "40" },
];

export const UNDERTONES: { key: Undertone; label: string; hint: string }[] = [
  { key: "warm", label: "Warm", hint: "Golden, peachy — gold jewellery flatters" },
  { key: "cool", label: "Cool", hint: "Pink or blue in the skin — silver flatters" },
  { key: "olive", label: "Olive", hint: "Muted green-grey; foundations turn orange" },
  { key: "neutral", label: "Not sure", hint: "We'll show shades that forgive every undertone" },
];

export const shadeLabel = (s: Shade) => `${s.no} ${s.name}`;

/** How a shade reads on a given tone — plain-language contrast guidance. */
export function readsOn(shade: Shade, tone: SkinTone): string {
  const lum = (hex: string) => {
    const c = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
      .map(v => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)));
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  };
  const d = lum(shade.hex) - lum(tone.hex);
  if (d < -0.28) return "Reads deep and dramatic — full evening contrast.";
  if (d < -0.12) return "Reads rich and defined against your skin.";
  if (d < 0.04) return "Sits close to your natural lip depth — polished, not loud.";
  if (d < 0.18) return "Reads brighter than your skin — a fresh, lifted pop.";
  return "Reads light and luminous; line the edge for definition.";
}

export function undertoneMatch(shade: Shade, u: Undertone): string | null {
  if (u === "neutral") return null;
  if (shade.undertone === u) return `Made for ${u} undertones`;
  if (u === "olive" && shade.undertone === "cool") return "Cool-based — olive skin: try the jawline test";
  return `Mixed ${shade.undertone} — contrast against ${u} skin`;
}


/** Ink colour that stays legible on a pigment tile. */
export function tileInk(hex: string): string {
  const c = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map(v => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)));
  const lum = 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  return lum > 0.18 ? "#12060C" : "#FFFFFF"; // crossover where both inks clear 4.5:1
}
