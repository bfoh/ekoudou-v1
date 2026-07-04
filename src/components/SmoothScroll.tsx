"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/** Initialises Lenis smooth scroll site-wide (adds `.lenis` classes to <html>). */
export function SmoothScroll() {
  useEffect(() => {
    // Native scrolling is smoother on touch devices — skip Lenis there.
    const isTouch =
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(max-width: 768px)").matches;
    if (isTouch) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);
  return null;
}
