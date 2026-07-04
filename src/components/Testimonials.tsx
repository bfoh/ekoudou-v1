"use client";

import { useState } from "react";
import Image from "next/image";
import { QuoteIcon } from "@/components/icons";
import { cn } from "@/lib/utils";
import type { Testimonial } from "@/types/content";

const items: Testimonial[] = [
  {
    quote:
      "Fabrice Bodo is the Founder of Octagon Property Group Ltd. His background combines international relations, development studies, programme and project management, corporate social responsibility and environmental management.",
    name: "Fabrice Bodo",
    rating: 5,
  },
  {
    quote:
      "His work focuses on strategic development opportunities, investment-led project structuring and the role of real estate in long-term urban and economic transformation.",
    name: "Fabrice Bodo",
    rating: 5,
  },
  {
    quote:
      "Octagon was founded to originate and structure development opportunities that deliver lasting commercial, social and urban value — with Ekoudou City as its flagship expression.",
    name: "Fabrice Bodo",
    rating: 5,
  },
];

export function Testimonials() {
  const [active, setActive] = useState(0);
  const t = items[active];

  return (
    <section id="founder" className="scroll-mt-24 bg-[#f2f1ee] py-14 md:py-28">
      <div className="fre-container">
        <p className="fre-label mb-4 text-bronze">Founder</p>
        <h2 className="font-sans text-[clamp(2rem,5vw,3.5rem)] font-bold leading-[1.05] tracking-[-0.02em]">
          Meet the <span className="fre-muted">Founder.</span>
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-10 md:mt-16 md:grid-cols-2 md:gap-16">
          <div className="relative aspect-[976/688] w-full overflow-hidden">
            <Image
              src="/images/founder-v2.jpg"
              alt="Fabrice Bodo, Founder of Octagon Property Group Ltd"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-[center_25%]"
            />
          </div>

          <div>
            <div className="flex items-start justify-between border-t border-black/15 pt-6">
              <div className="flex gap-2.5">
                {items.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActive(i)}
                    aria-label={`Testimonial ${i + 1}`}
                    className={cn(
                      "flex h-11 w-11 items-center justify-center rounded-full border text-[15px] transition-colors",
                      i === active
                        ? "border-[#14181f] bg-[#14181f] text-white"
                        : "border-black/25 text-black/50 hover:border-black/50",
                    )}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
              <QuoteIcon className="h-8 w-8 text-[#14181f]" />
            </div>

            <blockquote
              key={active}
              className="mt-8 font-serif text-[clamp(1.35rem,2.2vw,1.9rem)] leading-[1.32] tracking-[-0.005em] text-[#14181f]"
            >
              &ldquo;{t.quote}&rdquo;
            </blockquote>

            <div className="mt-8 flex items-center gap-4">
              <span className="text-[13px] font-semibold uppercase tracking-wide text-[#14181f]">
                {t.name}
              </span>
              <span className="text-black/30">/</span>
              <span className="text-[13px] uppercase tracking-wide text-bronze">
                Founder
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
