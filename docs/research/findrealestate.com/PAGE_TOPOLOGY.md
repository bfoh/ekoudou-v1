# FIND Real Estate — Page Topology

**Target:** https://findrealestate.com/ | **Stack:** Next.js App Router + Lenis smooth scroll. No Nuxt. Framer-Motion-style scroll reveals. Third-party: iubenda cookie, reCAPTCHA, GTM (all OUT of scope).

**Fonts:** Instrument Sans (UI/headings, weights 400/500/600/700) + Lora serif (display words Buy/Sell/Rent, testimonial quotes). Both `next/font/google`.

**Global colors:** dark `#151717` (rgb 21,23,23), light `#f1f1f1` (rgb 241,241,241), white `#fff`, black `#000`, muted grey text ~`#9a9a9a`/`#b3b3b3`.

**Page height:** ~13761px desktop @1440. Container max-width ~1360px, side padding ~40px.

## Section order (top → bottom)
| # | Name | class | bg | ~top | ~h | key content |
|---|------|-------|----|------|----|-------------|
| — | Header | `header_wrapper` | transparent→white | sticky | 58.5 | FIND logo, nav, Sign In |
| 1 | Hero | `hero_root` | sky img | 0 | 4500 | sticky parallax: back/house/cloud/smoke. "Find What Moves You" |
| 2 | Why FIND | `why-us_root` | white | 3585 | 1225 | label + two-tone para + full-width video |
| 3 | Arrows | `arrows-section_root` | white | 4810 | 823 | "This isn't just about real estate." + 4 vertical imgs |
| 4 | Rewired/Steps | (none) | white | 5633 | 645 | "Real Estate, Rewired." + Steps 01-03 |
| 5 | For Agents | (none) | white | 6278 | 1247 | "Don't Rent Your Career. Own It." + imgs + CTA |
| 6 | Testimonials | `testimonials_root` | #f1f1f1 | 7525 | 870 | "Don't Take Our Word for It." img + pager 1-5 + quote |
| 7 | Services | `services_root` | #151717 | 8395 | 1547 | "How FIND Can Help You" Buy/Sell/Rent serif rows |
| 8 | Features | `features_root` | #151717 | 9942 | 815 | "Support Beyond Buying and Selling" + 3 image cards |
| 9 | Blog | `latest-posts_root` | #f1f1f1 | 10757 | 1588 | "Blog & Resources" + 3 post rows |
| 10 | Outro | `outro_root` | #151717/img | 12344 | 675 | "Find You. We'll Help You Get There." bg.jpg family |
| — | Footer | `footer_wrapper` | #151717 | — | — | newsletter, contacts, nav, socials, giant FIND wordmark |

## Recurring patterns
- **Two-tone scroll-reveal text:** heading/paragraph starts muted grey, fills to foreground word-by-word as it enters viewport. Used in why-us, rewired, agents, features, blog, testimonials headings ("Don't Take" black + "Our Word for It." grey).
- **Left label + right content** grid (`Why FIND` / `Steps:` / `For Agents` small label left, big content right).
- **Pills:** dark pill (black bg, white text, ~radius 999px) and outline pill (transparent, white border) — both with trailing arrow icon.
- **Numbered index:** circle (testimonials pager, services 1/2/3) or small `01/02/03` (steps).

## Assets (public/images/)
Hero: back.jpg(1920×1306), house.png(700×622), cloud.png(475×201), smoke.png(475×153).
Arrows: agents-1..4.jpg (346×440 vertical).
For-agents: fa-1.jpg(225×266), fa-2.jpg(475×334), fa-3.jpg(976×688).
Services bg-reveal: buy.jpg, sell.jpg, rent.jpg (1440×309).
Features cards: mortgage-services.jpg, property-management.jpg, development.jpg (1107×940).
Blog (Strapi CDN): blog-1 nyc.png, blog-2 philly.jpg, blog-3 1m.jpg.
Outro: outro-bg.jpg (1920×976).
Video: public/videos/why-us.mp4.
