"use client";
import { useEffect } from "react";

/* Velvetine motion: Lenis inertia + GSAP ScrollTrigger, glam but weighted.
   Initial states are set from JS only, so no-JS / reduced-motion
   visitors get the complete static page, everything visible. */
export function FilmInit() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cleanup = () => {};
    let cancelled = false;
    (async () => {
      const [{ default: Lenis }, gsapMod, stMod] = await Promise.all([
        import("lenis"),
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      const gsap = gsapMod.default;
      const ScrollTrigger = stMod.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      const lenis = new Lenis({ duration: 1.25, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      const ctx = gsap.context(() => {
        /* hero entrance — curtain up */
        gsap.fromTo(".vt-hero-img", { scale: 1.24 }, { scale: 1.1, duration: 2.4, ease: "power2.out" });
        gsap.fromTo(".vt-line > span", { yPercent: 115 }, { yPercent: 0, duration: 1.4, ease: "expo.out", stagger: 0.13, delay: 0.25 });
        gsap.fromTo(".vt-hero-fade", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1.1, ease: "power3.out", stagger: 0.12, delay: 0.95 });
        gsap.fromTo(".vt-smear", { scaleX: 0 }, { scaleX: 1, duration: 1.6, ease: "expo.out", delay: 0.8 });

        /* hero exit — velvet keeps moving, type leaves slower */
        gsap.to(".vt-hero-img", {
          scale: 1.18, ease: "none",
          scrollTrigger: { trigger: ".vt-hero", start: "top top", end: "bottom top", scrub: true },
        });
        gsap.to(".vt-hero-copy", {
          yPercent: -16, opacity: 0.12, ease: "none",
          scrollTrigger: { trigger: ".vt-hero", start: "top top", end: "bottom top", scrub: true },
        });

        /* manifesto words come up to full pigment */
        gsap.fromTo(".vt-word", { opacity: 0.13 }, {
          opacity: 1, ease: "none", stagger: 0.06,
          scrollTrigger: { trigger: ".vt-manifesto", start: "top 78%", end: "center 42%", scrub: true },
        });

        /* shade strip: pigment bars wipe in with scroll */
        gsap.fromTo(".vt-shadebar i", { scaleX: 0 }, {
          scaleX: 1, ease: "none", stagger: 0.08,
          scrollTrigger: { trigger: ".vt-shadebar", start: "top 88%", end: "top 45%", scrub: true },
        });

        /* chapters: clip reveal + inner settle */
        document.querySelectorAll<HTMLElement>(".vt-chapter").forEach((el) => {
          const img = el.querySelector(".vt-chapter-img");
          gsap.fromTo(el, { clipPath: "inset(10% 5% 10% 5%)" }, {
            clipPath: "inset(0% 0% 0% 0%)", ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "top 16%", scrub: true },
          });
          if (img) gsap.fromTo(img, { scale: 1.2, yPercent: -4 }, {
            scale: 1.05, yPercent: 4, ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          });
          const title = el.querySelector(".vt-chapter-title");
          if (title) gsap.fromTo(title, { y: 70, opacity: 0 }, {
            y: 0, opacity: 1, duration: 1.4, ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 55%" },
          });
        });

        /* calm reveals */
        document.querySelectorAll<HTMLElement>("[data-vt-reveal]").forEach((el) => {
          gsap.fromTo(el, { y: 52, opacity: 0 }, {
            y: 0, opacity: 1, duration: 1.3, ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 86%" },
          });
        });

        /* product portraits drift at their own speed */
        document.querySelectorAll<HTMLElement>(".vt-piece-img").forEach((el, i) => {
          gsap.fromTo(el, { yPercent: i % 2 ? 4 : -3 }, {
            yPercent: i % 2 ? -3 : 4, ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          });
        });

        /* closing line rises */
        gsap.fromTo(".vt-closing-line > span", { yPercent: 115 }, {
          yPercent: 0, duration: 1.5, ease: "expo.out", stagger: 0.14,
          scrollTrigger: { trigger: ".vt-closing", start: "top 68%" },
        });
      });

      cleanup = () => { ctx.revert(); gsap.ticker.remove(tick); lenis.destroy(); };
    })();
    return () => { cancelled = true; cleanup(); };
  }, []);
  return null;
}
