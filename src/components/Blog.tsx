import Image from "next/image";
import Link from "next/link";
import { Pill } from "@/components/Pill";
import { Reveal } from "@/components/Reveal";
import { ArrowIcon } from "@/components/icons";
import type { BlogPost } from "@/types/content";

const posts: BlogPost[] = [
  {
    date: "Perspective",
    title: "Urban Regeneration as an Investment Thesis",
    excerpt:
      "Why repositioning underused industrial assets into mixed-use districts creates durable commercial, social and urban value.",
    image: "/images/blog-1-v2.png",
    href: "#contact",
  },
  {
    date: "Perspective",
    title: "Africa’s Cities: The Next Frontier for Mixed-Use Development",
    excerpt:
      "Demographic momentum and infrastructure demand are reshaping the case for investment-led, residential-led development.",
    image: "/images/blog-2-v2.jpg",
    href: "#contact",
  },
  {
    date: "Perspective",
    title: "From Vision to Viability: Structuring Development",
    excerpt:
      "How disciplined commercial structuring and stakeholder engagement turn ambitious concepts into investable projects.",
    image: "/images/blog-3-v2.jpg",
    href: "#contact",
  },
];

export function Blog() {
  return (
    <section className="bg-[#f2f1ee] py-14 md:py-28">
      <div className="fre-container">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:items-start">
          <h2 className="font-sans text-[clamp(2.25rem,5vw,3.75rem)] font-bold leading-[1.02] tracking-[-0.02em]">
            Insights <span className="fre-muted">&amp; Perspectives</span>
          </h2>
          <div className="md:pt-3">
            <p className="max-w-[440px] font-sans text-[clamp(1.15rem,1.8vw,1.5rem)] font-medium leading-[1.3] tracking-[-0.01em]">
              Our thinking on strategic real estate, urban regeneration and
              investment-led development across Africa.
            </p>
            <div className="mt-6">
              <Pill href="#contact" variant="dark">
                Get in Touch
              </Pill>
            </div>
          </div>
        </div>

        <div className="mt-14 md:mt-20">
          {posts.map((post) => (
            <Reveal
              key={post.title}
              as="article"
              className="group grid grid-cols-1 gap-6 border-t border-black/15 py-8 md:grid-cols-[160px_1fr_auto] md:items-center md:gap-10"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden md:h-[96px] md:w-[160px]">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="160px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div>
                <p className="text-[13px] font-medium text-[#9a9a9a]">
                  {post.date}
                </p>
                <h3 className="mt-1.5 font-sans text-[clamp(1.35rem,2.4vw,1.9rem)] font-semibold leading-[1.15] tracking-[-0.01em]">
                  {post.title}
                </h3>
                <p className="mt-2 max-w-[640px] text-[15px] leading-[1.5] text-black/60">
                  {post.excerpt}
                </p>
              </div>
              <Link
                href={post.href}
                className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#14181f] md:justify-self-end"
              >
                Read More
                <ArrowIcon className="h-[18px] w-[18px]" />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
