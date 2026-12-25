import Image from "next/image";
import Link from "next/link";
import type { Store } from "../lib/types";
import { money } from "../lib/format";
import { LIP_SHADES } from "../lib/shades-data";
import { ShadeWall } from "./shade-wall";
import { ProductCard } from "./product";
import { Newsletter } from "./forms";
import { Parallax, Reveal } from "./ui";

/* Velvetine — colour, considered.
   Boutique pacing: one product as a jewel, editorial space, the shade
   library as a quiet service below — never a colour wall shouting first. */

export function StoreHome({ store }: { store: Store }) {
  const b = `/${store.slug}`;
  const lipstick = store.products.find(p => p.slug === "velvet-matte-lipstick")!;
  const best = ["velvet-matte-lipstick", "second-skin-foundation", "flush-cloud-blush", "dressing-room-palette"]
    .map(slug => store.products.find(p => p.slug === slug)!).filter(Boolean);

  return (
    <div className="vv">
      {/* Hero — edge to edge: porcelain copy, one lipstick, the headline crossing into the light */}
      <section className="vv-hero">
        <div className="vv-hero-copy">
          <p className="vv-kicker vv-rise d1">Velvetine · Matte lip studio</p>
          <h1 className="vv-h1">
            <span className="vv-line"><span>Colour,</span></span>{" "}
            <span className="vv-line vv-line-2"><span><em>considered.</em></span></span>
          </h1>
          <p className="vv-hero-sub vv-rise d2">
            Velvet matte lipstick in twenty-four shades, each matched to your
            tone and undertone — not to a trend cycle.
          </p>
          <div className="vv-hero-ctas vv-rise d3">
            <Link className="vv-btn solid" href={`${b}/products/velvet-matte-lipstick`}>Shop the lipstick</Link>
            <a className="vv-textlink" href="#shade-wall">Find your shade</a>
          </div>
          <ul className="vv-hero-proof vv-rise d4">
            <li>24 shades</li>
            <li>12-hour wear</li>
            <li>30-day shade exchange</li>
          </ul>
        </div>
        <figure className="vv-hero-media">
          <Parallax>
            <Image src="/img/lx-hero.webp" alt="Velvet Matte Lipstick in rosewood plum, standing in soft window light on ivory stone" fill priority sizes="(max-width:900px) 100vw, 60vw" />
          </Parallax>
          <figcaption className="vv-hero-caption">N°12 Rosewood</figcaption>
        </figure>
      </section>

      {/* Bestsellers — one lead, three in its orbit */}
      <section className="section wrap vv-best">
        <div className="section-head">
          <div><p className="vv-kicker">The collection</p><h2 className="vv-h2">Most worn, <em>most loved.</em></h2></div>
          <Link className="link-arrow" href={`${b}/shop`}>Shop all ten</Link>
        </div>
        <div className="vv-best-grid">{best.map((p, i) => (
          <ProductCard key={p.slug} store={store} product={p} delay={i * 90} editorial
            sizes={i === 0 ? "(max-width:1080px) 100vw, 50vw" : "(max-width:1080px) 50vw, 25vw"} />
        ))}</div>
      </section>

      {/* Editorial moment — the studio statement, full bleed */}
      <section className="vv-editorial" aria-label="From the Velvetine studio">
        <Parallax amount={0.07}>
          <Image src="/img/lx-lips.webp" alt="Close view of lips wearing muted rosewood Velvet Matte lipstick" fill sizes="100vw" />
        </Parallax>
        <div className="wrap vv-editorial-copy">
          <Reveal>
            <p className="vv-editorial-line">We would rather make one perfect red than twelve almost-reds.</p>
            <p className="vv-editorial-sub">And rather tell you a shade will not suit you than sell it to you twice.</p>
            <p className="vv-editorial-sign">The Velvetine studio</p>
          </Reveal>
        </div>
      </section>

      {/* Shade library — quiet service, below the product */}
      <ShadeWall price={lipstick.price} />

      {/* Finishes — editorial trio */}
      <section className="section wrap" aria-label="Shop by finish">
        <div className="section-head">
          <div><p className="vv-kicker">Textures</p><h2 className="vv-h2">Three finishes, <em>worn your way.</em></h2></div>
        </div>
        <div className="vv-finishes">
          <Reveal><Link className="vv-finish" href={`${b}/collections/lips`}>
            <span className="vv-finish-media"><Image src="/img/vv-lipstick.webp" alt="Three Velvet Matte lipsticks standing in warm light" fill sizes="(max-width:900px) 100vw, 33vw" /></span>
            <span className="vv-finish-copy"><small>Finish 01</small><strong>Velvet matte</strong><span>One swipe, opaque, cushioned — never cracking. From {money(32)}.</span><em>Shop lips</em></span>
          </Link></Reveal>
          <Reveal delay={80}><Link className="vv-finish" href={`${b}/products/glasshouse-lip-gloss`}>
            <span className="vv-finish-media"><Image src="/img/vv-gloss.webp" alt="Glasshouse lip gloss in rose and honey tints" fill sizes="(max-width:900px) 100vw, 33vw" /></span>
            <span className="vv-finish-copy"><small>Finish 02</small><strong>Glass gloss</strong><span>Wet-look shine, zero stickiness, a sheer tint. {money(24)}.</span><em>Shop gloss</em></span>
          </Link></Reveal>
          <Reveal delay={160}><Link className="vv-finish" href={`${b}/products/flush-cloud-blush`}>
            <span className="vv-finish-media"><Image src="/img/vv-blush.webp" alt="Flush Cloud cream blush in a soft apricot-rose" fill sizes="(max-width:900px) 100vw, 33vw" /></span>
            <span className="vv-finish-copy"><small>Finish 03</small><strong>Cloud flush</strong><span>Whipped cream-to-powder blush that melts in. {money(28)}.</span><em>Shop blush</em></span>
          </Link></Reveal>
        </div>
      </section>

      {/* Undertone guide */}
      <section className="vv-undertone">
        <div className="wrap vv-undertone-grid">
          <div className="vv-undertone-media">
            <Image loading="eager" src="/img/vv-swatch-arm.webp" alt="Lipstick swatch stripes on three forearms of different skin tones" fill sizes="(max-width:900px) 100vw, 46vw" />
          </div>
          <div>
            <p className="vv-kicker">The shade consultation</p>
            <h2 className="vv-h2">Depth is half.<br /><em>Undertone is the rest.</em></h2>
            <ol className="vv-steps">
              <li><b>Find your depth</b><span>Fair to rich — try the shade library above until the stripe sits on skin like yours. Foundation depths run 10–40, in warm, cool and olive.</span></li>
              <li><b>Name your undertone</b><span>Warm is golden, cool is pink-blue, olive is muted green-grey. Foundations turning orange on you? You&rsquo;re probably olive.</span></li>
              <li><b>Check in daylight</b><span>Paint three jawline stripes — warm, cool, olive — and walk to a window. The one that disappears is yours.</span></li>
            </ol>
            <p className="vv-undertone-links">
              <Link href={`${b}/journal/find-your-undertone`}>The full undertone guide</Link>
              <Link href={`${b}/products/second-skin-foundation`}>Second Skin Foundation, 24 matches</Link>
            </p>
            <p className="vv-sample-note">Every foundation order includes a sample vial of your shade — try it first, keep the bottle sealed and returnable if it&rsquo;s wrong.</p>
          </div>
        </div>
      </section>

      {/* Formula — the one dark room */}
      <section className="vv-formula">
        <div className="wrap">
          <p className="vv-kicker light">Inside the formula</p>
          <h2 className="vv-h2 light">Made like paint.<br /><em>Worn like skin.</em></h2>
          <div className="vv-formula-grid">
            <div><h3>A gel, not a wax</h3><p>Velvet Matte suspends colour in a conditioning gel with jojoba esters, so it glides like a balm and sets to soft-focus velvet. Removes cleanly with any oil cleanser.</p></div>
            <div><h3>A film that moves</h3><p>Second Skin&rsquo;s flexible film and squalane base move with your face instead of settling into it — medium coverage that builds to full, tested in daylight and flash.</p></div>
            <div><h3>Textures that transform</h3><p>Flush Cloud whips, then sets to powder; Lash Architecture wraps each lash in a tube that rinses off with warm water. The craft is always in the texture.</p></div>
          </div>
          <div className="vv-formula-media">
            <Image loading="eager" src="/img/lx-texture.webp" alt="Smooth cream blush texture in a single muted dusty-rose tone" fill sizes="92vw" />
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
          <div><p className="vv-kicker">The Dressing Room Letter</p><h2 className="vv-h2">Notes on <em>colour.</em></h2></div>
          <Link className="link-arrow" href={`${b}/journal`}>All stories</Link>
        </div>
        <div className="grid-3 vv-journal">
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
