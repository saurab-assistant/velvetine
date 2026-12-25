"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { Product, Store } from "../lib/types";
import { useCart } from "../lib/cart";
import { money, stars } from "../lib/format";
import { variantPrice } from "../lib/pricing";
import { Reveal } from "./ui";
import { LIP_SHADES, profileLine, useShade } from "../lib/shades";
import { ShadeDots } from "./shade-wall";

const needsChoice = (p: Product) =>
  p.variants.some(v => v.options.length > 1 && /size|shade|ring|fit|length/i.test(v.name));

export function ProductCard({ store, product, delay = 0, editorial = false, sizes = "(max-width:720px) 50vw, 33vw" }: {
  store: Store; product: Product; delay?: number;
  /** Home page treatment: name, one quiet line, price. */
  editorial?: boolean; sizes?: string;
}) {
  const { add, toggleWish, isWished, showToast } = useCart();
  const { profile } = useShade();
  const line = profileLine(product.slug, profile);
  const shadeVariant = product.variants.find(v => v.name === "Shade");
  const wished = isWished(product.slug);
  const [added, setAdded] = useState(false);
  const [choosing, setChoosing] = useState(false);
  const [sel, setSel] = useState<string[]>(product.variants.map(v => v.options[0]));
  const cardRef = useRef<HTMLElement>(null);
  const quickBtnRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const closeChoosing = () => { setChoosing(false); quickBtnRef.current?.focus(); };

  useEffect(() => {
    if (!choosing) return;
    sheetRef.current?.querySelector<HTMLElement>(".qc-opt.on, .qc-opt")?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") closeChoosing(); };
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("keydown", onKey); };
  }, [choosing]);

  const doAdd = (variant: string, price = product.price) => {
    add({ slug: product.slug, name: product.name, price, image: product.images[0], variant });
    setAdded(true); setChoosing(false);
    setTimeout(() => setAdded(false), 1600);
  };
  const defaultVariant = product.variants.map(v => `${v.name}: ${v.options[0]}`).join(" · ");
  const chosenVariant = product.variants.map((v, i) => `${v.name}: ${sel[i]}`).join(" · ");

  return (
    <Reveal delay={delay}>
      <article ref={cardRef} className={`card vv-card ${store.theme.card} ${editorial ? "vv-card-editorial" : ""}`}>
        <div className="card-img">
          <Link href={`/${store.slug}/products/${product.slug}`} aria-label={product.name}>
            <Image className="img-a" src={product.images[0]} alt={product.name} fill sizes={sizes} />
            {product.images[1] && <Image className="img-b" src={product.images[1]} alt="" fill sizes={sizes} aria-hidden="true" />}
          </Link>
          <button className={`wish ${wished ? "on" : ""}`} aria-label={wished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`} aria-pressed={wished}
            onClick={() => { toggleWish(product.slug); showToast(wished ? "Removed from wishlist" : "Saved to wishlist"); }}>
            <svg key={String(wished)} className="heart" width="18" height="18" viewBox="0 0 24 24" fill={wished ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true"><path d="M12 20.5C7 16.5 3.5 13.2 3.5 9.3 3.5 6.4 5.7 4.5 8.2 4.5c1.6 0 3 .8 3.8 2.1.8-1.3 2.2-2.1 3.8-2.1 2.5 0 4.7 1.9 4.7 4.8 0 3.9-3.5 7.2-8.5 11.2Z" /></svg>
          </button>
          {choosing && createPortal(
            <>
            <div className="sheet-overlay" onClick={closeChoosing} />
            <div ref={sheetRef} className="quick-choose" role="dialog" aria-modal="true" aria-label={`Choose options for ${product.name}`}>
              <div className="qc-head"><b>{product.name}</b><button className="icon-btn" aria-label="Close options" onClick={closeChoosing}>✕</button></div>
              {product.variants.map((v, vi) => (
                <div key={v.name} className="qc-group">
                  <span className="qc-label">{v.name}</span>
                  <div className="qc-opts">{v.options.map(o => (
                    <button key={o} className={`qc-opt ${sel[vi] === o ? "on" : ""}`} aria-pressed={sel[vi] === o}
                      onClick={() => setSel(sel.map((s, i) => i === vi ? o : s))}>{o}</button>
                  ))}</div>
                </div>
              ))}
              <button className="qc-add" onClick={() => doAdd(chosenVariant, variantPrice(product.price, product.variants, sel))}>Add to cart — {money(variantPrice(product.price, product.variants, sel))}</button>
            </div>
            </>,
            cardRef.current?.closest(".store") || document.body
          )}
          {(
            <button ref={quickBtnRef} className={`quick ${added ? "added" : ""}`} aria-live="polite" aria-haspopup={needsChoice(product) ? "dialog" : undefined}
              onClick={() => needsChoice(product) ? setChoosing(true) : doAdd(defaultVariant)}>
              {added ? "Added ✓" : needsChoice(product) ? "Choose options" : `Quick add — ${money(product.price)}`}
            </button>
          )}
        </div>
        <div className="card-body">
          <div>
            {editorial ? (<>
              <h3><Link href={`/${store.slug}/products/${product.slug}`}>{product.name}</Link></h3>
              <p className="vv-card-line">{product.short}</p>
            </>) : (<>
            {product.badge && <p className="vv-card-badge">{product.badge}</p>}
            <p className="cat">{store.collections.find(c => c.slug === product.collection)?.name || product.collection}{shadeVariant ? ` · ${shadeVariant.options.length} shades` : ""}</p>
            <h3><Link href={`/${store.slug}/products/${product.slug}`}>{product.name}</Link></h3>
            {product.slug === "velvet-matte-lipstick"
              ? <><ShadeDots shades={LIP_SHADES} label="24 lip shades in the shade library" /><p className="vv-card-shades">09 Magenta Mood · 22 Curtain Call · 08 Plum Noir +21</p></>
              : shadeVariant && <p className="vv-card-shades">{shadeVariant.options.slice(0, 3).join(" · ")}{shadeVariant.options.length > 3 ? ` +${shadeVariant.options.length - 3}` : ""}</p>}
            <p className="rating" aria-label={`Rated ${product.rating} of 5`}>{stars(product.rating)} <span>{product.rating} ({product.reviews})</span></p>
            </>)}
            {line && <p className="vv-profile-line">{line}</p>}
          </div>
          <p className="price">{!editorial && product.compareAt && <s>{money(product.compareAt)}</s>}{money(product.price)}</p>
        </div>
      </article>
    </Reveal>
  );
}

type Sort = "featured" | "price-asc" | "price-desc" | "rating" | "name";
export function ShopGrid({ store, products, showCollections = true }: { store: Store; products: Product[]; showCollections?: boolean }) {
  const { profile, shade } = useShade();
  const [facet, setFacet] = useState<string>("All");
  const [collection, setCollection] = useState<string>("All");
  const [sort, setSort] = useState<Sort>("featured");
  const [maxPrice, setMaxPrice] = useState<number>(Math.max(...products.map(p => p.price)));
  const [showFilters, setShowFilters] = useState(false);
  const cap = Math.max(...products.map(p => p.price));
  const min = Math.min(...products.map(p => p.price));

  const list = useMemo(() => {
    let l = products.filter(p =>
      (facet === "All" || p.tags.includes(facet)) &&
      (collection === "All" || p.collection === collection) &&
      p.price <= maxPrice);
    if (sort === "price-asc") l = [...l].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") l = [...l].sort((a, b) => b.price - a.price);
    if (sort === "rating") l = [...l].sort((a, b) => b.rating - a.rating);
    if (sort === "name") l = [...l].sort((a, b) => a.name.localeCompare(b.name));
    return l;
  }, [products, facet, collection, sort, maxPrice]);

  const reset = () => { setFacet("All"); setCollection("All"); setSort("featured"); setMaxPrice(cap); };
  const gridKey = `${facet}|${collection}|${sort}|${maxPrice >= cap ? "all" : maxPrice}`;
  return (
    <div>
      {profile.set && (
        <p className="vv-shop-profile" role="status">
          <span className="vv-add-dot" style={{ background: shade.hex }} aria-hidden="true" />
          Shopping for your shade — <b>{shade.no} {shade.name}</b>. Cards below are restated for your tone and undertone.
          <Link href={`/${store.slug}#shade-wall`}>Adjust in the shade library</Link>
        </p>
      )}
      <button className="vv-filter-toggle" aria-expanded={showFilters} onClick={() => setShowFilters(!showFilters)}>
        Filter &amp; sort {showFilters ? "−" : "+"}<span>{list.length} products</span>
      </button>
      <div className={`vv-shop-controls ${showFilters ? "open" : ""}`}>
      <div className="toolbar">
        <div className="chips" role="group" aria-label="Filter by type">
          {["All", ...store.filters.filter(f => products.some(p => p.tags.includes(f)))].map(f => (
            <button key={f} className={`chip ${facet === f ? "on" : ""}`} aria-pressed={facet === f} onClick={() => setFacet(f)}>{f}</button>
          ))}
        </div>
        <div className="vv-selects">
          {showCollections && (
            <label><span>Collection</span>
              <select className="select" value={collection} onChange={e => setCollection(e.target.value)} aria-label="Filter by collection">
                <option value="All">All collections</option>
                {store.collections.map(c => <option key={c.slug} value={c.slug}>{c.name}</option>)}
              </select></label>
          )}
          <label><span>Sort</span>
            <select className="select" value={sort} onChange={e => setSort(e.target.value as Sort)} aria-label="Sort products">
              <option value="featured">Featured</option><option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option><option value="rating">Top rated</option><option value="name">Name A–Z</option>
            </select></label>
        </div>
      </div>
      <div className="vv-shop-meta">
        <label className="vv-price-filter"><span>Up to {money(maxPrice)}</span>
          <input type="range" min={min} max={cap} step={Math.max(1, Math.round((cap - min) / 40))} value={maxPrice}
            onChange={e => setMaxPrice(Number(e.target.value))} aria-label="Maximum price" />
        </label>
        <span className="muted" role="status">{list.length} of {products.length} products</span>
        {(facet !== "All" || collection !== "All" || maxPrice < cap) && <button className="link-arrow" onClick={reset}>Clear filters</button>}
      </div>
      </div>
      {list.length === 0 ? (
        <div className="empty"><h3>Nothing matches those filters</h3><p>Try widening the price or clearing a filter.</p>
          <p style={{ marginTop: "1.4rem" }}><button className="btn" onClick={reset}>Clear all filters</button></p></div>
      ) : (
        <div className="grid-products vv-shop-grid grid-anim" key={gridKey}>{list.map((p, i) => <ProductCard key={p.slug} store={store} product={p} delay={Math.min(i, 7) * 45} />)}</div>
      )}
    </div>
  );
}
