"use client";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { useCart } from "../lib/cart";
import { money } from "../lib/format";
import {
  FAMILIES, LIP_SHADES, SKIN_TONES, UNDERTONES, Family, Shade,
  readsOn, shadeLabel, tileInk, undertoneMatch, useShade,
} from "../lib/shades";

/* The Shade Wall — Velvetine's signature. Pick a pigment, scrub it across
   skin tones, set your undertone; the choice persists and restates cards/PDP.
   Brand-led: big Syne shade names, pigment as the interface, quiet chrome. */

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
      image: "/img/vv-lipstick.webp",
      variant: `Shade: ${shadeLabel(shade)} · Size: Full size 3.5g`,
    });
    setAdded(true); setTimeout(() => setAdded(false), 1800);
  };

  return (
    <section className="vv-wall" id="shade-wall" aria-label="The Shade Wall">
      <div className="wrap">
        <div className="vv-wall-head">
          <div>
            <p className="vv-kicker light">The Shade Wall</p>
            <h2 className="vv-h2 light">Twenty-four pigments.<br />One is <em>yours.</em></h2>
          </div>
          <p className="vv-wall-intro">
            Tap a shade, then scrub it across skin tones. Set your undertone once —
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
            <div className="vv-preview-swatch" style={{ background: shade.hex }} aria-hidden="true">
              <span className="vv-preview-no">{shade.no} / 24</span>
            </div>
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
            <div className="vv-strip" ref={stripRef}
              onPointerDown={e => { (e.target as HTMLElement).setPointerCapture?.(e.pointerId); scrubTo(e.clientX); }}
              onPointerMove={e => { if (e.buttons) scrubTo(e.clientX); }}>
              {SKIN_TONES.map((t, i) => (
                <button key={t.label} className={`vv-tone ${i === profile.tone ? "on" : ""}`}
                  style={{ background: t.hex }} aria-pressed={i === profile.tone}
                  aria-label={`Skin tone ${t.label}`}
                  onClick={() => update({ tone: i })}>
                  <i style={{ background: shade.hex }} aria-hidden="true" />
                </button>
              ))}
            </div>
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

export function ShadeDots({ shades, label }: { shades: Shade[]; label: string }) {
  return (
    <span className="vv-dots" role="img" aria-label={label}>
      {shades.slice(0, 8).map(s => <i key={s.no} style={{ background: s.hex, color: tileInk(s.hex) }} aria-hidden="true" />)}
      {shades.length > 8 && <em>+{shades.length - 8}</em>}
    </span>
  );
}
