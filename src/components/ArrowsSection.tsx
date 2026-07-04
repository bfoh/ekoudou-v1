"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Reveal } from "@/components/Reveal";

const clamp01 = (n: number) => Math.min(Math.max(n, 0), 1);

// Right-pointing chevron mask (viewBox 346x440) — same shape as the source.
const chevronMask =
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 346 440"><path fill="#000" d="M183.98 440 346 220 183.98 0H0l162.02 220L0 440h183.98Z"/></svg>`,
  )}")`;

const images = [
  "/images/agents-1-v2.jpg",
  "/images/agents-2-v2.jpg",
  "/images/agents-3-v2.jpg",
  "/images/agents-4-v2.jpg",
];

export function ArrowsSection() {
  const rowRef = useRef<HTMLDivElement>(null);
  const [q, setQ] = useState(0); // 0..1 progress as the section scrolls through

  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      const top = el.getBoundingClientRect().top;
      const vh = window.innerHeight;
      // start when the row nears mid-viewport, finish as it exits upward
      setQ(clamp01((vh * 0.55 - top) / (vh * 0.7)));
      raf = 0;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="bg-white py-12 md:py-24">
      <div className="fre-container">
        <Reveal
          as="h2"
          className="text-center font-sans text-[clamp(2rem,5vw,3.5rem)] font-bold leading-[1.05] tracking-[-0.02em]"
        >
          This isn’t just <span className="fre-muted">about buildings.</span>
        </Reveal>

        <div
          ref={rowRef}
          className="mx-auto mt-10 flex w-full max-w-[1240px] justify-center md:mt-14"
        >
          {images.map((src, i) => {
            // Arrow 0 is static; arrows 1..3 ramp 0.8→1 staggered left→right.
            const t = i === 0 ? 1 : clamp01((q - (i - 1) * 0.25) / 0.5);
            const scale = 0.8 + 0.2 * t;
            const tx = -10 * (1 - t); // % of own width (≈ -26px at 260px)
            return (
              <div
                key={i}
                className="relative aspect-[346/440] w-[21%] shrink-0"
                style={{
                  marginLeft: i === 0 ? 0 : "-4.05%",
                  transform: `translateX(${tx}%) scale(${scale})`,
                  transformOrigin: "center",
                  WebkitMaskImage: chevronMask,
                  maskImage: chevronMask,
                  WebkitMaskSize: "100% 100%",
                  maskSize: "100% 100%",
                  WebkitMaskRepeat: "no-repeat",
                  maskRepeat: "no-repeat",
                }}
              >
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes="25vw"
                  className="object-cover"
                />
              </div>
            );
          })}
        </div>

        <Reveal
          as="p"
          className="mx-auto mt-12 max-w-[620px] text-center font-sans text-[clamp(1.25rem,2.2vw,1.75rem)] font-medium leading-[1.3] tracking-[-0.01em] md:mt-16"
        >
          It’s about transformation. Opportunity. Long-term value. We turn
          underused assets into thriving districts.{" "}
          <span className="fre-muted">
            Homes, workplaces, hospitality and civic life — designed to move
            cities forward.
          </span>
        </Reveal>
      </div>
    </section>
  );
}
