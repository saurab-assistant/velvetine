import Image from "next/image";
import Link from "next/link";
import type { Store } from "../lib/types";
import { money } from "../lib/format";
import { Newsletter } from "./forms";
import { FilmInit } from "./film";

/* Velvetine — glam colour. Subtraction first: one product per frame,
   poster type over satin and velvet, one quiet CTA per scene. */

const words = (text: string) =>
  text.split(" ").map((w, i) => (
    <span key={i} className="vt-word">{w} </span>
  ));

export function StoreHome({ store }: { store: Store }) {
  const b = `/${store.slug}`;
  const picks = ["velvet-matte-lipstick", "second-skin-foundation", "flush-cloud-blush", "dressing-room-palette"];
  const notes: Record<string, string> = {
    "velvet-matte-lipstick": "Curtain Call crimson · one swipe, opaque · 12-hour wear",
    "second-skin-foundation": "40 shades · warm, cool and olive · sample vial in every order",
    "flush-cloud-blush": "Whipped cream-to-powder · one tap sheer, two editorial",
    "dressing-room-palette": "12 pans — 7 matte, 4 satin, 1 shimmer · refills $9",
  };
  const best = picks.map(slug => store.products.find(p => p.slug === slug)!).filter(Boolean);
  return (
    <div className="vt">
      <FilmInit />

      {/* SCENE 1 — the entrance */}
      <section className="vt-hero">
        <div className="vt-hero-media">
          <Image className="vt-hero-img" src="/img/hero.webp" alt="Velvetine crimson lipstick on oxblood velvet with a pigment smear" fill priority sizes="100vw" />
          <div className="vt-hero-scrim" aria-hidden="true" />
        </div>
        <div className="vt-hero-copy">
          <p className="vt-eyebrow light vt-hero-fade">Velvetine — Colour, mixed backstage</p>
          <h1 className="vt-h1">
            <span className="vt-line"><span>Colour, at</span></span>
            <span className="vt-line"><span><em>full volume.</em></span></span>
          </h1>
          <span className="vt-smear" aria-hidden="true" />
          <p className="vt-hero-sub vt-hero-fade">Pigment loaded until one swipe is opaque,<br />then engineered to wear like it isn&rsquo;t there.</p>
          <p className="vt-cta vt-hero-fade">
            <Link href={`${b}/shop`}>Shop the colour</Link>
          </p>
        </div>
        <div className="vt-scrollcue vt-hero-fade" aria-hidden="true"><span>Scroll</span><i /></div>
      </section>

      {/* SCENE 2 — manifesto */}
      <section className="vt-manifesto">
        <p className="vt-manifesto-text">
          {words("Most makeup asks you to be quieter. Ours was mixed under stage lights — it expects an entrance.")}
        </p>
        <div className="vt-shadebar" aria-hidden="true">
          <i style={{ background: "#8f0f2e" }} /><i style={{ background: "#c21847" }} /><i style={{ background: "#e75480" }} /><i style={{ background: "#e07a4a" }} /><i style={{ background: "#7a2d5e" }} /><i style={{ background: "#3d1230" }} />
        </div>
        <div className="vt-numbers" data-vt-reveal>
          <div><strong>40</strong><span>Foundation shades across warm, cool and olive undertones</span></div>
          <div><strong>1</strong><span>Swipe to full opacity — that is the house rule</span></div>
          <div><strong>12h</strong><span>Wear-tested colour, through coffee, lunch and the commute</span></div>
          <div><strong>$22</strong><span>Lipstick refills for life — keep the case, replace the colour</span></div>
        </div>
      </section>

      {/* SCENE 3 — collection chapters */}
      <section aria-label="Collections">
        <Link className="vt-chapter vt-ch-lips" href={`${b}/collections/lips`}>
          <span className="vt-chapter-media">
            <Image className="vt-chapter-img" src="/img/lips.webp" alt="Three Velvetine lipsticks — crimson, fuchsia and terracotta — on magenta satin" fill sizes="100vw" />
          </span>
          <span className="vt-chapter-copy">
            <span className="vt-kicker">Collection</span>
            <span className="vt-chapter-title">Lips</span>
            <span className="vt-chapter-note">Matte, gloss and liner, mixed like paint · from $24</span>
            <span className="vt-go">View Lips →</span>
          </span>
        </Link>
        <Link className="vt-chapter vt-ch-complexion" href={`${b}/collections/complexion`}>
          <span className="vt-chapter-media">
            <Image className="vt-chapter-img" src="/img/complexion.webp" alt="Velvetine foundation bottle with three skin-tone swatches on apricot satin" fill sizes="100vw" />
          </span>
          <span className="vt-chapter-copy dark">
            <span className="vt-kicker">Collection</span>
            <span className="vt-chapter-title">Complexion</span>
            <span className="vt-chapter-note">Skin that still looks like skin · from $28</span>
            <span className="vt-go">View Complexion →</span>
          </span>
        </Link>
        <Link className="vt-chapter vt-ch-eyes" href={`${b}/collections/eyes`}>
          <span className="vt-chapter-media">
            <Image className="vt-chapter-img" src="/img/eyes.webp" alt="The Dressing Room Palette open on deep plum velvet" fill sizes="100vw" />
          </span>
          <span className="vt-chapter-copy">
            <span className="vt-kicker">Collection</span>
            <span className="vt-chapter-title">Eyes</span>
            <span className="vt-chapter-note">The palette our artists refuse to travel without · from $18</span>
            <span className="vt-go">View Eyes →</span>
          </span>
        </Link>
      </section>

      {/* SCENE 4 — the icons */}
      <section className="vt-pieces">
        <div data-vt-reveal>
          <p className="vt-eyebrow">Most worn</p>
          <h2 className="vt-h2">Four ways<br />to make an <em>entrance.</em></h2>
        </div>
        <div className="vt-pieces-grid">
          {best.map((p, i) => (
            <Link key={p.slug} className={`vt-piece ${i % 2 ? "offset" : ""}`} href={`${b}/products/${p.slug}`} data-vt-reveal>
              <span className="vt-piece-media">
                <Image className="vt-piece-img" src={p.images[0]} alt={p.name} fill sizes="(max-width:720px) 88vw, 42vw" />
              </span>
              <span className="vt-piece-meta"><span>{p.name}</span><span>{money(p.price)}</span></span>
              <span className="vt-piece-note">{notes[p.slug]}</span>
            </Link>
          ))}
        </div>
        <p className="vt-pieces-more" data-vt-reveal>
          <Link href={`${b}/shop`}>Shop all ten products</Link>
        </p>
      </section>

      {/* SCENE 5 — the formulation */}
      <section className="vt-formula">
        <p className="vt-eyebrow light" data-vt-reveal>The formulation</p>
        <h2 className="vt-h2 light" data-vt-reveal>Pigment first.<br /><em>Comfort engineered in.</em></h2>
        <div className="vt-formula-grid">
          <div data-vt-reveal><h3>A gel, not a wax</h3><p>Velvet Matte suspends its pigment in a conditioning gel, so it glides on like a balm and sets to soft-focus velvet — no tight, cracking finish by noon, and it removes cleanly with any oil cleanser.</p></div>
          <div data-vt-reveal><h3>A film that moves</h3><p>Second Skin&rsquo;s flexible film moves with your face instead of settling into it. Medium coverage builds to full by layering over itself, in 40 shades tested in daylight, flash and office light.</p></div>
          <div data-vt-reveal><h3>Textures that transform</h3><p>Flush Cloud starts whipped and sets to breathable powder; Lash Architecture wraps each lash in a polymer tube that rinses off with warm water. The trick is always in the texture.</p></div>
        </div>
        <blockquote className="vt-quote" data-vt-reveal>
          <p>&ldquo;The lipstick survived a wedding, two meals and a dance floor. I checked the mirror at midnight expecting a crime scene and found my mouth exactly as I left it.&rdquo;</p>
          <footer>Priya Nair · Verified buyer, Shade: Curtain Call</footer>
        </blockquote>
      </section>

      {/* SCENE 6 — the mixing table */}
      <section className="vt-chapter vt-atelier">
        <span className="vt-chapter-media">
          <Image className="vt-chapter-img" src="/img/atelier.webp" alt="Bowls of crimson and fuchsia pigment beside a mixing palette on oxblood velvet" fill sizes="100vw" />
        </span>
        <span className="vt-chapter-copy">
          <span className="vt-kicker">The studio</span>
          <span className="vt-chapter-title small">Started in a dressing room.<br />Finished in the lab.</span>
          <Link className="vt-go vt-atelier-link" href={`${b}/about`}>Our story →</Link>
        </span>
      </section>

      {/* SCENE 7 — the ritual, the shade */}
      <section className="vt-ritual">
        <p className="vt-eyebrow" data-vt-reveal>The ritual</p>
        <h2 className="vt-h2" data-vt-reveal>Five minutes.<br /><em>Full colour.</em></h2>
        <ol className="vt-steps">
          <li data-vt-reveal><span>01</span><div><h3>Press, don&rsquo;t rub</h3><p>A pea-sized amount of foundation pressed into the centre of the face, feathered to nothing at the edges. Most faces only need coverage in the middle third.</p></div></li>
          <li data-vt-reveal><span>02</span><div><h3>Blush, higher</h3><p>On top of the cheekbone, blended up toward the temple. That placement lifts the whole face and does the job people ask contour to do.</p></div></li>
          <li data-vt-reveal><span>03</span><div><h3>Brows frame it</h3><p>Brush them up, fill only the gaps, and stop. Two minutes here beats ten anywhere else — brows frame everything that follows.</p></div></li>
          <li data-vt-reveal><span>04</span><div><h3>Colour, last</h3><p>Mascara on the top lashes, then lipstick pressed in with a fingertip for day or straight from the bullet, blotted once, for evening opacity.</p></div></li>
        </ol>
        <div className="vt-care" data-vt-reveal>
          <div><h3>Finding your shade</h3><p>Skip the wrist-vein test. Paint three jawline stripes — warm, cool, olive — at your best-guess depth, then walk to a window. The stripe that disappears is your undertone. Every foundation order includes a sample vial, so the full bottle stays sealed and returnable if the shade is wrong.</p><Link href={`${b}/journal/find-your-undertone`}>Find your undertone →</Link></div>
          <div><h3>Making it last</h3><p>Primer first on long days: Canvas Grip anchors makeup for 12 hours without pilling under sunscreen. Final Curtain mist melts powder back into skin and revives the look at 4pm. Free shipping over $50, 15% off your first order with GLOW15.</p><Link href={`${b}/journal/red-lipstick-guide`}>Choose a red you&rsquo;ll actually wear →</Link></div>
        </div>
      </section>

      {/* CLOSING */}
      <section className="vt-closing">
        <h2 className="vt-closing-h">
          <span className="vt-closing-line"><span>Make an</span></span>
          <span className="vt-closing-line"><span><em>entrance.</em></span></span>
        </h2>
        <p className="vt-cta" data-vt-reveal>
          <Link href={`${b}/shop`}>Shop Velvetine</Link>
        </p>
        <div className="vt-newsletter" data-vt-reveal>
          <Newsletter store={store} />
        </div>
      </section>
    </div>
  );
}
