"use client";

import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Our Focus", href: "#focus" },
  { label: "Ekoudou City", href: "#ekoudou" },
  { label: "Founder", href: "#founder" },
  { label: "Contact", href: "#contact" },
];
const socials = ["LinkedIn"];
const contacts = [
  { label: "Head Office", value: "United Kingdom" },
  { label: "Email", value: "fabricebodo@gbaba.co.uk" },
  { label: "Founder", value: "Fabrice Bodo" },
];
const sublinks = ["Terms", "Privacy Policy"];

export function Footer() {
  return (
    <footer className="bg-[#14181f] text-white">
      <div className="fre-container pb-10 pt-8 md:pt-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1fr_auto_auto] lg:gap-20">
          {/* Newsletter + contacts */}
          <div>
            <h2 className="max-w-[420px] font-sans text-[clamp(1.5rem,2.4vw,2rem)] font-semibold tracking-[-0.01em]">
              Stay informed on our developments.
            </h2>
            <form
              className="mt-8 flex items-center gap-4 border-b border-white/25 pb-3"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="Enter address"
                className="w-full bg-transparent text-[17px] text-white placeholder:text-white/45 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="shrink-0 text-white transition-transform hover:translate-x-1"
              >
                <ArrowRightIcon className="h-6 w-6" />
              </button>
            </form>

            <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-3">
              {contacts.map((c) => (
                <div key={c.label}>
                  <p className="text-[13px] text-white/45">{c.label}</p>
                  <p className="mt-3 whitespace-pre-line text-[15px] leading-[1.5] text-white">
                    {c.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Nav */}
          <nav className="flex flex-col gap-4">
            {navLinks.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                className="text-[clamp(1.25rem,1.8vw,1.6rem)] font-medium tracking-[-0.01em] text-white transition-colors hover:text-white/60"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Socials */}
          <div className="flex flex-col gap-4">
            {socials.map((s) => (
              <Link
                key={s}
                href="#"
                className="text-[15px] text-white transition-colors hover:text-white/60"
              >
                {s}
              </Link>
            ))}
          </div>
        </div>

        {/* Giant wordmark */}
        <div className="mt-16 md:mt-20">
          <span className="block w-full select-none text-center font-sans font-bold uppercase leading-[0.8] text-white [font-size:clamp(3.5rem,17vw,15rem)] [letter-spacing:-0.02em]">
            Octagon
          </span>
        </div>

        {/* Sublinks bar */}
        <div className="mt-10 flex flex-col gap-4 border-t border-white/12 pt-6 text-[13px] text-white/55 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {sublinks.map((s) => (
              <Link key={s} href="#" className="transition-colors hover:text-white">
                {s}
              </Link>
            ))}
          </div>
          <div className="flex gap-6 whitespace-nowrap">
            <span>Octagon Property Group Ltd</span>
            <span>© 2026</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
