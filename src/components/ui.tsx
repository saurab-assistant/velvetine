"use client";
import { useEffect, useRef, useState, ReactNode } from "react";
import Link from "next/link";

export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [armed, setArmed] = useState(false);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    // Content is visible by default (no-JS safe). Only hide-then-reveal
    // elements that start below the fold once JS is running, and never
    // when motion is reduced or the observer is unavailable.
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.96) return;
    setArmed(true);
    const show = () => setShown(true);
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { show(); io.disconnect(); } }, { threshold: 0, rootMargin: "320px 0px 320px 0px" });
    io.observe(el);
    // Fast scrolls and anchor jumps can skip observer frames; a passive
    // scroll check guarantees nothing is ever left blank.
    let raf = 0;
    const check = () => { raf = 0; if (el.getBoundingClientRect().top < window.innerHeight + 320) show(); };
    const queue = () => { if (!raf) raf = requestAnimationFrame(check); };
    window.addEventListener("scroll", queue, { passive: true });
    const poll = setInterval(check, 700);
    window.addEventListener("resize", queue);
    // Keyboard focus can land inside before the scroll settles.
    el.addEventListener("focusin", show);
    return () => { io.disconnect(); clearInterval(poll); cancelAnimationFrame(raf); window.removeEventListener("scroll", queue); window.removeEventListener("resize", queue); el.removeEventListener("focusin", show); };
  }, []);
  return <div ref={ref} className={`${armed ? "reveal" : ""} ${shown ? "in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

/** Slow drift for full-bleed imagery. Transform only; the layer is overscanned
    in CSS (.vv-parallax) so an edge can never show. Off for reduced motion. */
export function Parallax({ children, amount = 0.05 }: { children: ReactNode; amount?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; const frame = el?.parentElement;
    if (!el || !frame || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const paint = () => {
      raf = 0;
      const r = frame.getBoundingClientRect(); const vh = window.innerHeight;
      if (r.bottom < 0 || r.top > vh) return;
      const p = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2)));
      el.style.transform = `translate3d(0,${(-p * amount * r.height).toFixed(1)}px,0)`;
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(paint); };
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    queue();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", queue); window.removeEventListener("resize", queue); };
  }, [amount]);
  return <div ref={ref} className="vv-parallax">{children}</div>;
}

export function Marquee({ items }: { items: string[] }) {
  const [paused, setPaused] = useState(false);
  const row = [...items, ...items, ...items, ...items];
  return (
    <div className={`marquee ${paused ? "paused" : ""}`}>
      <div className="marquee-track" aria-hidden="true">{row.map((t, i) => <span key={i}>{t} ✦</span>)}</div>
      <button className="marquee-pause" onClick={() => setPaused(!paused)} aria-label={paused ? "Play scrolling banner" : "Pause scrolling banner"}>{paused ? "▶" : "❚❚"}</button>
    </div>
  );
}

export function SectionHead({ eyebrow, title, href, linkText }: { eyebrow: string; title: string; href?: string; linkText?: string }) {
  return (
    <Reveal><div className="section-head">
      <div><p className="eyebrow">{eyebrow}</p><h2 className="display">{title}</h2></div>
      {href && <Link className="link-arrow" href={href}>{linkText || "View all"} <span aria-hidden="true">→</span></Link>}
    </div></Reveal>
  );
}

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 900);
    window.addEventListener("scroll", on, { passive: true }); on();
    return () => window.removeEventListener("scroll", on);
  }, []);
  if (!show) return null;
  return <button className="to-top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>↑</button>;
}
