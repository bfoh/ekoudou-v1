import Image from "next/image";
import { Pill } from "@/components/Pill";
import { Reveal } from "@/components/Reveal";

export function ForAgents() {
  return (
    <section id="ekoudou" className="scroll-mt-24 bg-white py-12 md:py-24">
      <div className="fre-container">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[300px_1fr] md:gap-16">
          {/* Left: label + supporting image */}
          <div className="flex flex-col justify-between">
            <p className="fre-label text-bronze">Flagship Project</p>
            <Reveal className="mt-10 overflow-hidden md:mt-auto">
              <Image
                src="/images/fa-1-v2.jpg"
                alt="Ekoudou City site context"
                width={346}
                height={440}
                className="h-auto w-full max-w-[280px] object-cover"
              />
            </Reveal>
          </div>

          {/* Right: heading + masterplan image + paragraph + CTA */}
          <div>
            <Reveal
              as="h2"
              className="font-sans text-[clamp(2rem,4.6vw,3.5rem)] font-bold leading-[1.04] tracking-[-0.02em]"
            >
              Ekoudou City.{" "}
              <span className="fre-muted">Yaoundé, Cameroon.</span>
            </Reveal>

            <Reveal className="mt-10 overflow-hidden">
              <Image
                src="/images/fa-2-v2.jpg"
                alt="Aerial view of a mixed-use urban district"
                width={1400}
                height={987}
                className="h-auto w-full object-cover"
              />
            </Reveal>

            <Reveal
              as="p"
              className="mt-10 max-w-[860px] font-sans text-[clamp(1.25rem,2vw,1.6rem)] font-medium leading-[1.3] tracking-[-0.01em]"
            >
              Ekoudou City is a proposed mixed-use urban regeneration project in
              Yaoundé, transforming a former industrial asset into a major
              residential, commercial, hospitality and civic development.{" "}
              <span className="fre-muted">
                The concept brings together residential communities, commercial
                space, hospitality, public amenities and supporting
                infrastructure within a long-term urban regeneration vision.
              </span>
            </Reveal>

            <div className="mt-10">
              <Pill href="#contact" variant="dark">
                Register Your Interest
              </Pill>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
