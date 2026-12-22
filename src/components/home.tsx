import Image from "next/image";
import Link from "next/link";
import type { Store } from "../lib/types";
import { money } from "../lib/format";
import { LIP_SHADES, SKIN_TONES } from "../lib/shades-data";
import { ShadeWall } from "./shade-wall";
import { ProductCard } from "./product";
import { Newsletter } from "./forms";
import { Reveal } from "./ui";

/* Velvetine — pigment is the point.
   Brand first (macro pigment, Syne, plum-black), shade tool as the
   centrepiece below it — never a lab dashboard. */

export function StoreHome({ store }: { store: Store }) {
  const b = `/${store.slug}`;
  const lipstick = store.products.find(p => p.slug === "velvet-matte-lipstick")!;
  const best = ["velvet-matte-lipstick", "second-skin-foundation", "flush-cloud-blush", "dressing-room-palette"]
    .map(slug => store.products.find(p => p.slug === slug)!).filter(Boolean);

  return (
    <div className="vv">
      {/* Brand hero — pigment macro, shade wall peeking below */}
      <section className="vv-hero">
        <div className="vv-hero-copy">
          <p className="vv-kicker light">Velvetine · Matte lip studio</p>
          <h1 className="vv-h1">Pigment<br />is the <em>point.</em></h1>
          <p className="vv-hero-sub">
            Twenty-four shades mixed backstage until one swipe is opaque —
            then matched to your skin tone and undertone, not a trend cycle.
          </p>
          <div className="vv-hero-ctas">
            <a className="vv-btn solid" href="#shade-wall">Find your shade</a>
            <Link className="vv-btn ghost-light" href={`${b}/collections/lips`}>Shop lips</Link>
          </div>
          <ul className="vv-hero-proof">
            <li><b>24</b> lip shades</li>
            <li><b>24</b> foundation matches</li>
            <li><b>12h</b> wear-tested</li>
            <li><b>30-day</b> shade exchange</li>
          </ul>
        </div>
        <div className="vv-hero-media">
          <Image src="/img/vv-hero.webp" alt="Magenta-plum Velvetine lipstick rising from crushed pigment on plum-black" fill priority sizes="(max-width:900px) 100vw, 52vw" />
          <p className="vv-hero-chip">
            <span style={{ background: "#A4133C" }} aria-hidden="true" />
            Pictured — 09 Magenta Mood · {money(lipstick.price)}
          </p>
        </div>
        <div className="vv-hero-tones" aria-hidden="true">
          {SKIN_TONES.map(t => <i key={t.label} style={{ background: t.hex }} />)}
        </div>
      </section>

      <ShadeWall price={lipstick.price} />

      {/* Finish bands */}
      <section className="vv-finishes" aria-label="Shop by finish">
        <Reveal><Link className="vv-finish matte" href={`${b}/collections/lips`}>
          <span className="vv-finish-media"><Image src="/img/vv-lips.webp" alt="Lips wearing rich magenta Velvet Matte lipstick" fill sizes="(max-width:900px) 100vw, 33vw" /></span>
          <span className="vv-finish-copy"><small>Finish 01</small><strong>Velvet matte</strong><span>One swipe, opaque, cushioned — never cracking. From {money(32)}.</span><em>Shop lips →</em></span>
        </Link></Reveal>
        <Reveal delay={80}><Link className="vv-finish gloss" href={`${b}/products/glasshouse-lip-gloss`}>
          <span className="vv-finish-media"><Image src="/img/vv-gloss.webp" alt="Glasshouse lip gloss gel texture in rose and honey tints" fill sizes="(max-width:900px) 100vw, 33vw" /></span>
          <span className="vv-finish-copy"><small>Finish 02</small><strong>Glass gloss</strong><span>Wet-look shine, zero stickiness, sheer tint. {money(24)}.</span><em>Shop gloss →</em></span>
        </Link></Reveal>
        <Reveal delay={160}><Link className="vv-finish cloud" href={`${b}/products/flush-cloud-blush`}>
          <span className="vv-finish-media"><Image src="/img/vv-blush.webp" alt="Flush Cloud cream blush pan in apricot-pink" fill sizes="(max-width:900px) 100vw, 33vw" /></span>
          <span className="vv-finish-copy"><small>Finish 03</small><strong>Cloud flush</strong><span>Whipped cream-to-powder blush that melts in. {money(28)}.</span><em>Shop blush →</em></span>
        </Link></Reveal>
      </section>

      {/* Bestsellers — shade-first cards */}
      <section className="section wrap vv-best">
        <div className="section-head">
          <div><p className="vv-kicker">Most worn</p><h2 className="vv-h2">The icons, <em>shade-first.</em></h2></div>
          <Link className="link-arrow" href={`${b}/shop`}>Shop all ten →</Link>
        </div>
        <div className="grid-products">{best.map((p, i) => <ProductCard key={p.slug} store={store} product={p} delay={i * 60} />)}</div>
      </section>

      {/* Undertone guide */}
      <section className="vv-undertone">
        <div className="wrap vv-undertone-grid">
          <div className="vv-undertone-media">
            <Image loading="eager" src="/img/vv-swatch-arm.webp" alt="Lipstick swatch stripes on three forearms of different skin tones" fill sizes="(max-width:900px) 100vw, 46vw" />
          </div>
          <div>
            <p className="vv-kicker">Shade science, plainly</p>
            <h2 className="vv-h2">Depth is half.<br /><em>Undertone is the rest.</em></h2>
            <ol className="vv-steps">
              <li><b>Find your depth</b><span>Fair to rich — scrub the wall above until the stripe sits on skin like yours. Foundation depths run 10–40, in warm, cool and olive.</span></li>
              <li><b>Name your undertone</b><span>Warm is golden, cool is pink-blue, olive is muted green-grey. Foundations turning orange on you? You&rsquo;re probably olive.</span></li>
              <li><b>Check in daylight</b><span>Paint three jawline stripes — warm, cool, olive — and walk to a window. The one that disappears is yours.</span></li>
            </ol>
            <p className="vv-undertone-links">
              <Link href={`${b}/journal/find-your-undertone`}>The full undertone guide →</Link>
              <Link href={`${b}/products/second-skin-foundation`}>Second Skin Foundation, 24 matches →</Link>
            </p>
            <p className="vv-sample-note">Every foundation order includes a sample vial of your shade — try it first, keep the bottle sealed and returnable if it&rsquo;s wrong.</p>
          </div>
        </div>
      </section>

      {/* Formula / texture */}
      <section className="vv-formula">
        <div className="wrap">
          <p className="vv-kicker light">Inside the pigment</p>
          <h2 className="vv-h2 light">Loaded like paint.<br /><em>Worn like skin.</em></h2>
          <div className="vv-formula-grid">
            <div><h3>A gel, not a wax</h3><p>Velvet Matte suspends pigment in a conditioning gel with jojoba esters, so it glides like a balm and sets to soft-focus velvet. Removes cleanly with any oil cleanser.</p></div>
            <div><h3>A film that moves</h3><p>Second Skin&rsquo;s flexible film and squalane base move with your face instead of settling into it — medium coverage that builds to full, tested in daylight and flash.</p></div>
            <div><h3>Textures that transform</h3><p>Flush Cloud whips then sets to powder; Lash Architecture wraps each lash in a tube that rinses off with warm water. The trick is always in the texture.</p></div>
          </div>
          <div className="vv-formula-media">
            <Image loading="eager" src="/img/vv-pigment.webp" alt="Magenta, berry, apricot and lilac pigment paste smeared on dark plum" fill sizes="92vw" />
            <p>{LIP_SHADES.length} shades · refillable cases · cruelty-free, mostly vegan — stated plainly on every product page.</p>
          </div>
          <div className="vv-quotes">
            {store.testimonials.map(t => (
              <figure key={t.name}><blockquote>“{t.quote}”</blockquote><figcaption>{t.name} · {t.role}</figcaption></figure>
            ))}
          </div>
        </div>
      </section>

      {/* Journal */}
      <section className="section wrap">
        <div className="section-head">
          <div><p className="vv-kicker">The Dressing Room Letter</p><h2 className="vv-h2">Colour, explained.</h2></div>
          <Link className="link-arrow" href={`${b}/journal`}>All stories →</Link>
        </div>
        <div className="grid-3">
          {store.articles.map((a, i) => (
            <Reveal key={a.slug} delay={i * 70}><article className="article-card">
              <Link href={`${b}/journal/${a.slug}`}><div className="card-img">
                <Image src={a.image} alt={a.title} fill sizes="(max-width:720px) 92vw, 33vw" /></div></Link>
              <p className="meta" style={{ marginTop: "1.1rem" }}>{a.date} · {a.readMins} min read</p>
              <h3><Link href={`${b}/journal/${a.slug}`}>{a.title}</Link></h3><p>{a.excerpt}</p>
            </article></Reveal>
          ))}
        </div>
      </section>

      <Newsletter store={store} />
    </div>
  );
}
