import Image from "next/image";
import { Pill } from "@/components/Pill";
import { Reveal } from "@/components/Reveal";
import { ArrowIcon } from "@/components/icons";
import type { ServiceRow } from "@/types/content";

const rows: ServiceRow[] = [
  {
    index: "1",
    word: "Develop",
    image: "/images/buy-v2.jpg",
    description:
      "Mixed-use urban development bringing together residential communities, commercial space, hospitality and civic amenities within a single long-term vision.",
  },
  {
    index: "2",
    word: "Regenerate",
    image: "/images/sell-v2.jpg",
    description:
      "Urban regeneration and strategic asset repositioning — transforming underused industrial land into thriving, connected and future-ready districts.",
  },
  {
    index: "3",
    word: "Invest",
    image: "/images/rent-v2.jpg",
    description:
      "Investment-led development opportunities across Africa, structured for institutional partners, banks, advisers and public-sector stakeholders.",
  },
];

export function Services() {
  return (
    <section id="focus" className="scroll-mt-24 bg-[#14181f] text-white">
      <div className="fre-container pt-16 md:pt-32">
        <p className="fre-label mb-6 text-bronze">Our Focus</p>
        <Reveal
          as="h2"
          className="font-sans text-[clamp(2.25rem,5.5vw,4.25rem)] font-bold leading-[1.02] tracking-[-0.02em]"
        >
          Where We
          <br />
          Create Value
        </Reveal>
      </div>

      {/* Full-bleed rows — hover reveals a dim, slowly-zooming background image */}
      <div className="mt-14 md:mt-20">
        {rows.map((row) => (
          <div
            key={row.word}
            className="group relative flex items-center overflow-hidden border-t border-white/12 lg:h-[clamp(200px,21vw,300px)]"
          >
            {/* Background image (hidden until hover) */}
            <div className="pointer-events-none absolute inset-0 scale-105 opacity-0 transition-[opacity,transform] duration-[1500ms] ease-out group-hover:scale-110 group-hover:opacity-40">
              <Image
                src={row.image}
                alt=""
                fill
                sizes="100vw"
                className="object-cover"
              />
            </div>

            <div className="fre-container relative z-10 flex h-full flex-col gap-4 py-9 lg:flex-row lg:items-center lg:gap-10 lg:py-0">
              {/* number + giant word (grouped on mobile, split on desktop) */}
              <div className="flex items-center gap-4 lg:contents">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/30 text-[13px] lg:order-1">
                  {row.index}
                </span>
                <div className="flex flex-1 items-center justify-between lg:order-3 lg:pl-8">
                  <span
                    className="select-none whitespace-nowrap font-sans font-normal leading-[0.95] text-white"
                    style={{
                      fontSize: "clamp(2.75rem, 7.5vw, 108px)",
                      letterSpacing: "-0.04em",
                    }}
                  >
                    {row.word}
                  </span>
                  <ArrowIcon
                    className="hidden w-[clamp(48px,9vw,150px)] shrink-0 -translate-x-[18px] text-white opacity-0 transition-[opacity,transform] duration-500 group-hover:translate-x-0 group-hover:opacity-100 lg:block"
                    style={{ height: "auto" }}
                  />
                </div>
              </div>
              <p className="text-[15px] font-medium leading-[1.45] text-white/85 lg:order-2 lg:max-w-[320px] lg:shrink-0">
                {row.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="fre-container flex flex-col gap-8 pt-16 pb-24 md:flex-row md:items-center md:justify-between md:pb-32">
        <p className="max-w-[460px] font-sans text-[clamp(1.25rem,2vw,1.6rem)] font-medium leading-[1.3] tracking-[-0.01em] text-white/70">
          From strategic land and asset repositioning to public-private
          development, we structure opportunities built to last.
        </p>
        <Pill href="#ekoudou" variant="light">
          Explore Ekoudou City
        </Pill>
      </div>
    </section>
  );
}
