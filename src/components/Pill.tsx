import Link from "next/link";
import { cn } from "@/lib/utils";
import { ArrowIcon } from "@/components/icons";

type Variant = "dark" | "light" | "outline" | "outline-dark";

const styles: Record<Variant, string> = {
  // black pill, white text (on light bg)
  dark: "bg-[#14181f] text-white hover:bg-black",
  // white pill, dark text (on dark bg)
  light: "bg-white text-[#14181f] hover:bg-white/90",
  // transparent, white border (on dark bg / imagery)
  outline: "border border-white/70 text-white hover:bg-white hover:text-[#14181f]",
  // transparent, dark border (on light bg)
  "outline-dark":
    "border border-black/25 text-[#14181f] hover:bg-[#14181f] hover:text-white",
};

interface PillProps {
  href?: string;
  children: React.ReactNode;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
  as?: "button" | "link";
}

export function Pill({
  href = "#",
  children,
  variant = "dark",
  arrow = true,
  className,
  as = "link",
}: PillProps) {
  const inner = (
    <span className="inline-flex items-center gap-2.5">
      <span>{children}</span>
      {arrow && <ArrowIcon className="h-[18px] w-[18px]" />}
    </span>
  );
  const cls = cn(
    "inline-flex items-center rounded-full px-6 py-3 text-[15px] font-semibold leading-none transition-colors duration-300",
    styles[variant],
    className,
  );
  if (as === "button") {
    return (
      <button type="button" className={cls}>
        {inner}
      </button>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
