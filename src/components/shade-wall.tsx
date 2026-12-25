"use client";
import Link from "next/link";
import { PointerEvent, Ref, useMemo, useRef, useState } from "react";
import { useCart } from "../lib/cart";
import { money } from "../lib/format";
import {
  FAMILIES, LIP_SHADES, SKIN_TONES, UNDERTONES, Family, Shade,
  readsOn, shadeLabel, tileInk, undertoneMatch, useShade,
} from "../lib/shades";

/* The Shade Wall — Velvetine's signature. Pick a pigment, scrub it across
   skin tones, set your undertone; the choice persists and restates cards/PDP.
   Kept as a quiet consultation counter: slender tiles, one large name. */

export function ShadeWall({ price = 32 }: { price?: number }) {
  const { profile, update, shade } = useShade();
  const { add } = useCart();
  const [family, setFamily] = useState<"All shades" | Family>("All shades");
  const [added, setAdded] = useState(false);
  const stripRef = useRef<HTMLDivElement>(null);

  const tiles = useMemo(
    () => (family === "All shades" ? LIP_SHADES : LIP_SHADES.filter(s => s.family === family)),
    [family],
  );
  const tone = SKIN_TONES[profile.tone];
  const match = undertoneMatch(shade, profile.undertone);

  const scrubTo = (clientX: number) => {
    const el = stripRef.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const i = Math.min(SKIN_TONES.length - 1, Math.max(0, Math.floor(((clientX - r.left) / r.width) * SKIN_TONES.length)));
    if (i !== profile.tone) update({ tone: i });
  };

  const addShade = () => {
    add({
      slug: "velvet-matte-lipstick", name: "Velvet Matte Lipstick", price,
      image: "/img/lx-hero.webp",
      variant: `Shade: ${shadeLabel(shade)} · Size: Full size 3.5g`,
    });
    setAdded(true); setTimeout(() => setAdded(false), 1800);
  };

  return (
    <section className="vv-wall" id="shade-wall" aria-label="The shade library">
      <div className="wrap">
        <div className="vv-wall-head">
          <div>
            <p className="vv-kicker">The shade library</p>
            <h2 className="vv-h2">Twenty-four shades.<br /><em>One is yours.</em></h2>
          </div>
          <p className="vv-wall-intro">
            Choose a shade, then see it across skin tones. Set your undertone once —
            we&rsquo;ll remember it on every card and product page, so the shade you
            fall for here is the shade that arrives.
          </p>
        </div>

        <div className="vv-families" role="group" aria-label="Filter shades by family">
          {FAMILIES.map(f => (
            <button key={f} className={`vv-family ${family === f ? "on" : ""}`}
              aria-pressed={family === f} onClick={() => setFamily(f)}>
              {f !== "All shades" && (
                <span className="vv-family-dot" aria-hidden="true"
                  style={{ background: LIP_SHADES.find(s => s.family === f)?.hex }} />
              )}
              {f}
            </button>
          ))}
        </div>

        <div className="vv-wall-grid">
          <div className="vv-tiles" role="listbox" aria-label="Lip shades">
            {tiles.map(s => (
              <button key={s.no} role="option" aria-selected={s.no === shade.no}
                className={`vv-tile ${s.no === shade.no ? "on" : ""}`}
                style={{ background: s.hex, color: tileInk(s.hex) }}
                onClick={() => update({ shadeNo: s.no })}
                aria-label={`Shade ${shadeLabel(s)}, ${s.family}, ${s.undertone} undertone`}>
                <span className="vv-tile-no">{s.no}</span>
                <span className="vv-tile-name">{s.name}</span>
                {s.no === shade.no && <span className="vv-tile-check" aria-hidden="true">✓</span>}
              </button>
            ))}
          </div>

          <aside className="vv-preview" aria-live="polite">
            <div className="vv-preview-swatch" style={{ background: shade.hex }} aria-hidden="true" />
            <p className="vv-preview-no">N°{shade.no} <span>of {LIP_SHADES.length}</span></p>
            <h3 className="vv-preview-name">{shade.name}</h3>
            <p className="vv-preview-note">{shade.note}</p>
            <dl className="vv-preview-meta">
              <div><dt>Finish</dt><dd>{shade.finish}</dd></div>
              <div><dt>Wear</dt><dd>{shade.wear}</dd></div>
              <div><dt>Undertone</dt><dd className="cap">{shade.undertone}</dd></div>
              <div><dt>Family</dt><dd>{shade.family}</dd></div>
            </dl>

            <p className="vv-strip-label">
              On skin — <b>{tone.label}</b> <span>(foundation depth {tone.depth})</span>
            </p>
            <SkinBar tone={profile.tone} hex={shade.hex} onTone={i => update({ tone: i })} barRef={stripRef}
              onPointerDown={e => { (e.target as HTMLElement).setPointerCapture?.(e.pointerId); scrubTo(e.clientX); }}
              onPointerMove={e => { if (e.buttons) scrubTo(e.clientX); }} />
            <input className="vv-scrub" type="range" min={0} max={SKIN_TONES.length - 1} step={1}
              value={profile.tone} aria-label="Scrub shade across skin tones"
              onChange={e => update({ tone: Number(e.target.value) })} />
            <p className="vv-reads">{readsOn(shade, tone)}{match ? <> · <b>{match}.</b></> : null}</p>

            <div className="vv-undertones" role="group" aria-label="Your undertone">
              {UNDERTONES.map(u => (
                <button key={u.key} className={profile.undertone === u.key ? "on" : ""}
                  aria-pressed={profile.undertone === u.key} title={u.hint}
                  onClick={() => update({ undertone: u.key })}>{u.label}</button>
              ))}
            </div>
            <p className="vv-undertone-hint">
              {UNDERTONES.find(u => u.key === profile.undertone)?.hint}
            </p>

            <button className={`vv-add ${added ? "added" : ""}`} onClick={addShade} aria-live="polite">
              <span className="vv-add-dot" style={{ background: shade.hex }} aria-hidden="true" />
              {added ? "Added ✓" : `Add ${shadeLabel(shade)} — ${money(price)}`}
            </button>
            <p className="vv-preview-links">
              <Link href="/velvetine/products/velvet-matte-lipstick">Velvet Matte Lipstick details →</Link>
              <span>Shade-match exchange within 30 days, even opened.</span>
            </p>
          </aside>
        </div>
        <div className="vv-wall-sticky">
          <span className="vv-add-dot" style={{ background: shade.hex }} aria-hidden="true" />
          <span className="vv-wall-sticky-meta"><b>{shadeLabel(shade)}</b><small>on {tone.label} skin · {shade.finish.toLowerCase()}</small></span>
          <button onClick={addShade}>{added ? "Added ✓" : `Add — ${money(price)}`}</button>
        </div>
      </div>
    </section>
  );
}

/** One continuous run of skin, fair to rich, with the shade drawn across it
    and a hairline at the chosen tone. Each tone is still its own button. */
export function SkinBar({ tone, hex, onTone, barRef, small = false, onPointerDown, onPointerMove }: {
  tone: number; hex: string; onTone: (i: number) => void; barRef?: Ref<HTMLDivElement>; small?: boolean;
  onPointerDown?: (e: PointerEvent<HTMLDivElement>) => void; onPointerMove?: (e: PointerEvent<HTMLDivElement>) => void;
}) {
  const at = (i: number) => `${((i + 0.5) / SKIN_TONES.length) * 100}%`;
  return (
    <div className={`vv-strip ${small ? "vv-strip-sm" : ""}`} ref={barRef} role="group" aria-label="Your skin tone"
      style={{ background: `linear-gradient(90deg, ${SKIN_TONES.map((t, i) => `${t.hex} ${at(i)}`).join(", ")})` }}
      onPointerDown={onPointerDown} onPointerMove={onPointerMove}>
      <span className="vv-strip-shade" style={{ background: hex }} aria-hidden="true" />
      <span className="vv-strip-mark" style={{ left: at(tone) }} aria-hidden="true" />
      {SKIN_TONES.map((t, i) => (
        <button key={t.label} type="button" className={`vv-tone ${i === tone ? "on" : ""}`} aria-pressed={i === tone}
          aria-label={`Skin tone ${t.label}`} onClick={() => onTone(i)} />
      ))}
    </div>
  );
}

export function ShadeDots({ shades, label }: { shades: Shade[]; label: string }) {
  return (
    <span className="vv-dots" role="img" aria-label={label}>
      {shades.slice(0, 8).map(s => <i key={s.no} style={{ background: s.hex, color: tileInk(s.hex) }} aria-hidden="true" />)}
      {shades.length > 8 && <em>+{shades.length - 8}</em>}
    </span>
  );
}
