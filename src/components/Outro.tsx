import Image from "next/image";
import { Pill } from "@/components/Pill";
import { Reveal } from "@/components/Reveal";

export function Outro() {
  return (
    <section id="contact" className="scroll-mt-24 bg-[#14181f] text-white">
      <div className="fre-container pt-24 pb-16 text-center md:pt-32 md:pb-20">
        <p className="fre-label mb-5 text-bronze">Contact</p>
        <Reveal
          as="h2"
          className="mx-auto max-w-[960px] font-sans text-[clamp(2.25rem,5.5vw,4.5rem)] font-bold leading-[1.04] tracking-[-0.02em]"
        >
          Let’s Build{" "}
          <span className="fre-muted on-dark">What’s Next.</span>
        </Reveal>
        <p className="mx-auto mt-6 max-w-[560px] text-[clamp(1rem,1.5vw,1.25rem)] text-white/65">
          For investment, partnership and development enquiries, contact Fabrice
          Bodo, Founder.
        </p>
        <div className="mt-10 flex justify-center">
          <Pill href="mailto:fabricebodo@gbaba.co.uk" variant="light">
            Get in Touch
          </Pill>
        </div>
      </div>

      {/* Family image bleeding into the footer */}
      <div className="relative h-[46vh] min-h-[320px] w-full">
        <Image
          src="/images/outro-bg-v2.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#14181f]" />
      </div>
    </section>
  );
}
