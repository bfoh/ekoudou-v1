import { Pill } from "@/components/Pill";
import { Reveal } from "@/components/Reveal";
import type { StepItem } from "@/types/content";

const steps: StepItem[] = [
  {
    index: "01",
    lead: "Originate.",
    rest: "We identify strategic assets and development opportunities with long-term potential.",
  },
  {
    index: "02",
    lead: "Structure.",
    rest: "We shape the commercial model, engage stakeholders and de-risk delivery.",
  },
  {
    index: "03",
    lead: "Deliver.",
    rest: "We drive disciplined execution — from vision to viable, investable development.",
  },
];

export function RewiredSteps() {
  return (
    <section className="bg-white py-14 md:py-28">
      <div className="fre-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-stretch lg:gap-16">
          <div className="flex flex-col">
            <h2 className="font-sans text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.02] tracking-[-0.02em]">
              Development,
              <br />
              <span className="fre-muted">Redefined.</span>
            </h2>
            <div className="mt-8">
              <Pill href="#focus" variant="dark">
                Explore Our Focus
              </Pill>
            </div>

            <Reveal className="mt-10 overflow-hidden rounded-2xl md:mt-12">
              <video
                className="aspect-[16/10] w-full object-cover"
                src="/videos/focus.mp4"
                poster="/images/focus-poster.jpg"
                autoPlay
                muted
                loop
                playsInline
              />
            </Reveal>
          </div>

          <div className="flex flex-col">
            <p className="fre-label mb-2">Steps:</p>
            <ul className="flex flex-1 flex-col lg:justify-between">
              {steps.map((s) => (
                <Reveal
                  as="li"
                  key={s.index}
                  className="flex items-start gap-6 border-t border-black/12 py-7"
                >
                  <span className="mt-2 shrink-0 text-[13px] font-medium text-[#9a9a9a]">
                    {s.index}
                  </span>
                  <p className="font-sans text-[clamp(1.35rem,2.4vw,1.9rem)] font-medium leading-[1.2] tracking-[-0.01em]">
                    {s.lead} <span className="fre-muted">{s.rest}</span>
                  </p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
