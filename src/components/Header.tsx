"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { OctagonLogo, HamburgerIcon } from "@/components/icons";

const navItems: { label: string; href: string }[] = [
  { label: "About", href: "#about" },
  { label: "Our Focus", href: "#focus" },
  { label: "Ekoudou City", href: "#ekoudou" },
  { label: "Founder", href: "#founder" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const [fixed, setFixed] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setFixed(y > 80);
      setHidden(y > 200 && y > lastY);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "left-0 right-0 top-0 z-50 text-[#14181f] transition-[background-color,transform] duration-300 ease-in-out",
        fixed ? "fixed bg-white shadow-[0_1px_0_rgba(0,0,0,0.06)]" : "absolute bg-transparent",
        hidden && "-translate-y-full",
      )}
    >
      <div className="fre-container flex h-[90px] items-center justify-between">
        <Link href="/" aria-label="Octagon Property Group home" className="shrink-0">
          <OctagonLogo />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="group text-[15px] font-medium leading-none"
            >
              <span className="relative">
                {item.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-bronze transition-all duration-300 group-hover:w-full" />
              </span>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link
            href="#contact"
            className="hidden rounded-full bg-[#14181f] px-6 py-3 text-[15px] font-semibold leading-none text-white transition-colors duration-300 hover:bg-black sm:inline-flex"
          >
            Contact
          </Link>
          <button
            type="button"
            aria-label="Menu"
            onClick={() => setMenuOpen((o) => !o)}
            className="lg:hidden"
          >
            <HamburgerIcon className="h-7 w-7" />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-black/10 bg-white px-5 py-4 lg:hidden">
          <ul className="flex flex-col gap-4">
            {navItems.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href ?? "#"}
                  className="text-lg font-medium"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="#contact"
                className="text-lg font-semibold"
                onClick={() => setMenuOpen(false)}
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
