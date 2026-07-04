"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Pill } from "@/components/Pill";
import back from "../../public/images/back-v2.jpg";
import cloud from "../../public/images/cloud.png";

const clamp01 = (n: number) => Math.min(Math.max(n, 0), 1);

// Shared type for the animated OCTAGON wordmark (both stages must match).
const WORDMARK = "Octagon";
const wordmarkBase =
  "select-none font-sans font-bold uppercase leading-[0.9] text-center";
const wordmarkSize = {
  fontSize: "clamp(3.75rem, 16vw, 12rem)",
  letterSpacing: "-0.03em",
} as const;

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [p, setP] = useState(0); // 0..1 scroll progress through section

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const scrolled = Math.min(Math.max(-rect.top, 0), total);
      setP(total > 0 ? scrolled / total : 0);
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

  // Stage 1 — outline draws in (0→0.26) then fades (0.28→0.6)
  const logoDraw = clamp01(p / 0.26);
  const logoOpacity =
    p < 0.28 ? clamp01((p - 0.06) / 0.22) : clamp01(1 - (p - 0.28) / 0.32);
  // Stage 2 — the OCTAGON wordmark fills with a city image (0.28→0.6)
  const composite = clamp01((p - 0.28) / 0.32);
  // Exit — hero softly blurs & recedes as the next section scrolls over it
  const exit = clamp01((p - 0.86) / 0.14);

  return (
    <section ref={sectionRef} className="relative h-[230vh] md:h-[300vh]">
      <div
        className="sticky top-0 h-screen w-full overflow-hidden"
        style={{ opacity: 1 - exit * 0.35 }}
      >
        {/* African skyline background — the hero image, slowly drifting in */}
        <Image
          src={back}
          alt="Modern African city skyline at golden hour"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_62%]"
          style={{ transform: `scale(${1.06 + p * 0.14})` }}
        />

        {/* Clouds */}
        <Image
          src={cloud}
          alt=""
          width={475}
          height={201}
          priority
          className="pointer-events-none absolute left-[-4%] top-[24%] w-[38vw] max-w-[560px] opacity-90"
          style={{
            transform: `translateX(${-p * 26}vw)`,
            opacity: 0.9 - p * 0.5,
          }}
        />
        <Image
          src={cloud}
          alt=""
          width={475}
          height={201}
          priority
          className="pointer-events-none absolute right-[-6%] top-[14%] w-[34vw] max-w-[520px] -scale-x-100 opacity-90"
          style={{
            transform: `translateX(${p * 26}vw) scaleX(-1)`,
            opacity: 0.9 - p * 0.5,
          }}
        />

        {/* Stage 2/3: OCTAGON wordmark filled with an architectural image via
            background-clip; the fill pans + zooms with scroll. */}
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center px-4"
          style={{ opacity: composite }}
        >
          <span
            className={`${wordmarkBase} text-transparent`}
            style={{
              ...wordmarkSize,
              backgroundImage: "url(/images/buy-v2.jpg)",
              backgroundSize: `${140 + p * 30}% auto`,
              backgroundPosition: `center ${60 - p * 40}%`,
              backgroundRepeat: "no-repeat",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
            }}
          >
            {WORDMARK}
          </span>
        </div>

        {/* Stage 1: outlined OCTAGON wordmark — strokes/wipes in over the house */}
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center px-4"
          style={{ opacity: logoOpacity }}
        >
          <span
            className={wordmarkBase}
            style={{
              ...wordmarkSize,
              color: "transparent",
              WebkitTextStroke: "1.5px rgba(255,255,255,0.95)",
              clipPath: `inset(0 ${100 - logoDraw * 100}% 0 0)`,
              filter: "drop-shadow(0 1px 18px rgba(0,0,0,0.25))",
            }}
          >
            {WORDMARK}
          </span>
        </div>

        {/* Soft scrim to lift the dark headline/subheading off the busy skyline */}
        <div
          className="pointer-events-none absolute inset-x-0 top-[16%] mx-auto h-[58%] max-w-[1300px]"
          style={{
            opacity: Math.max(0, 1 - p / 0.28),
            background:
              "radial-gradient(56% 56% at 50% 46%, rgba(244,243,240,0.94), rgba(244,243,240,0.55) 46%, transparent 72%)",
            filter: "blur(14px)",
          }}
        />

        {/* Content */}
        <div
          className="absolute inset-x-0 top-[26%] flex flex-col items-center px-5 text-center"
          style={{
            transform: `translateY(${-p * 80}px)`,
            opacity: Math.max(0, 1 - p / 0.28),
          }}
        >
          <h1
            className="max-w-[1120px] font-sans font-bold leading-[1.02] tracking-[-0.02em] text-transparent"
            style={{
              fontSize: "clamp(2.25rem, 5.6vw, 5rem)",
              backgroundImage:
                "linear-gradient(100deg, rgba(20,24,31,0.55), #14181f 32%, #14181f 62%, rgba(20,24,31,0.42))",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
            }}
          >
            Strategic Real Estate Development &amp; Urban Regeneration
          </h1>
          <p
            className="mt-6 max-w-[720px] text-[clamp(1rem,1.6vw,1.375rem)] font-semibold leading-[1.4] tracking-[-0.01em] text-[#14181f]"
            style={{ textShadow: "0 1px 16px rgba(244,243,240,0.95)" }}
          >
            Octagon Property Group Ltd is a UK-based project development company
            focused on strategic real estate, mixed-use development{" "}
            <span className="text-[#14181f]/70">
              and urban regeneration opportunities in Africa.
            </span>
          </p>
          <div className="mt-9">
            <Pill href="#ekoudou" variant="dark">
              Explore Ekoudou City
            </Pill>
          </div>
        </div>

      </div>
    </section>
  );
}
