import Image from "next/image";
import { Pill } from "@/components/Pill";
import { Reveal } from "@/components/Reveal";
import type { FeatureCard } from "@/types/content";

const cards: FeatureCard[] = [
  {
    title: "Residential Communities",
    description:
      "Homes and neighbourhoods designed for modern, connected living.",
    image: "/images/mortgage-services-v2.jpg",
    href: "#ekoudou",
  },
  {
    title: "Commercial & Hospitality",
    description: "Workspaces, retail and hospitality that bring districts to life.",
    image: "/images/property-management-v2.jpg",
    href: "#ekoudou",
  },
  {
    title: "Civic & Infrastructure",
    description:
      "Public amenities and supporting infrastructure for long-term growth.",
    image: "/images/development-v2.jpg",
    href: "#ekoudou",
  },
];

export function Features() {
  return (
    <section className="bg-[#14181f] text-white">
      <div className="fre-container pb-16 md:pb-32">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:items-end">
          <h2 className="font-sans text-[clamp(2.25rem,5vw,3.75rem)] font-bold leading-[1.02] tracking-[-0.02em]">
            A Complete{" "}
            <span className="fre-muted on-dark">Urban Vision</span>
          </h2>
          <div className="md:pb-2">
            <p className="max-w-[440px] text-[15px] font-medium leading-[1.5] text-white/75">
              Ekoudou City brings residential, commercial, hospitality and civic
              life together within one long-term masterplan — designed to deliver
              lasting value.
            </p>
            <div className="mt-6">
              <Pill href="#ekoudou" variant="light">
                Discover Ekoudou City
              </Pill>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-1.5 md:mt-16 md:grid-cols-3">
          {cards.map((card) => (
            <Reveal
              key={card.title}
              className="group relative aspect-[3/4] overflow-hidden md:aspect-auto md:h-[360px]"
            >
              <Image
                src={card.image}
                alt={card.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/40" />
              <div className="absolute inset-0 flex flex-col justify-between p-6">
                <h3 className="max-w-[240px] font-sans text-[clamp(1.35rem,2vw,1.75rem)] font-semibold leading-[1.1] tracking-[-0.01em] text-white">
                  {card.title}
                </h3>
                <div>
                  <Pill href={card.href} variant="outline" className="px-5 py-2.5 text-[14px]">
                    Learn More
                  </Pill>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
