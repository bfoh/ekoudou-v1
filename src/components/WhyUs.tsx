import Image from "next/image";
import { Reveal } from "@/components/Reveal";

export function WhyUs() {
  return (
    <section id="about" className="scroll-mt-24 bg-white py-16 md:py-32">
      <div className="fre-container">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[220px_1fr]">
          <p className="fre-label pt-2 text-bronze">Who We Are</p>
          <Reveal
            as="h2"
            className="max-w-[940px] font-sans text-[clamp(1.75rem,3.4vw,3rem)] font-medium leading-[1.14] tracking-[-0.02em]"
          >
            Octagon Property Group Ltd was established to originate, structure and
            pursue strategic development opportunities capable of delivering
            long-term commercial, social and urban value.{" "}
            <span className="fre-muted">
              Our approach combines project vision, stakeholder engagement,
              commercial structuring and disciplined development strategy.
            </span>
          </Reveal>
        </div>

        <Reveal className="mt-14 aspect-[16/9] overflow-hidden md:mt-20">
          <Image
            src="/images/whoweare-v2.jpg"
            alt="Modern African city district"
            width={1408}
            height={768}
            className="fre-kenburns h-full w-full object-cover"
          />
        </Reveal>
      </div>
    </section>
  );
}
