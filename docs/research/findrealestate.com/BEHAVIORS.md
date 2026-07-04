# FIND Real Estate — Behaviors

## Global
- **Lenis smooth scroll** — `html.lenis`. Install `lenis`, init in a client provider wrapping page. Gives the signature eased scroll.
- All scroll reveals are IntersectionObserver / scroll-progress driven (Framer-Motion style). Once revealed, stay revealed.

## Header (`header_wrapper`)
- State A (over hero, top): class `header_transparent`, `position: sticky`, bg transparent, dark text, visible.
- On scroll down past hero: gains `-fixed` (position fixed) + bg white + `-hidden` (transform translateY(-58.5px) → hides).
- On scroll up: `-hidden` removed → slides back in. bg stays white when fixed.
- Transition: `background-color 0.3s, transform 0.3s ease-in-out`. Height 58.5px.
- Nav dropdowns (Join, Paperwork, Resources, About) are Radix menus (aria-haspopup). Clone as hover/click dropdown chevrons — content minor.

## Hero (`hero_root`, 4500px tall)
- INTERACTION MODEL: **scroll-driven parallax, pinned**. `hero_top` child is `position: sticky; top:0; height:100vh`. The 4500px section height = scroll distance for the animation.
- Layers (back→front): back.jpg sky (full bleed), clouds (drift horizontally), smoke, house.png (rises up from bottom / scales), heading text, smoke overlays.
- Heading "Find What Moves You" has gradient-mask reveal (letters fade edges). Sub + button fade.
- Approx: as you scroll 0→4500, house translates up, clouds drift apart/out, content scales/fades. Content pins for full section then releases.

## Two-tone text reveal (why-us, rewired, agents, features, blog, testimonials headings)
- Text split into words; muted grey `#b9b9b9`→foreground fill as element scrolls through viewport (scroll-linked opacity/color per word). Implement with a scroll-progress word highlighter OR simpler: whole block fades muted→solid on enter. Static fallback: render first sentence foreground, remainder muted.

## Testimonials (`testimonials_root`)
- INTERACTION MODEL: **click-driven carousel**, 5 items. Pager circles 1-5 (active = filled black, inactive = grey outline). Click switches left image + right quote/name/stars. Quote is Lora serif. Crossfade transition.

## Services (`services_root`)
- 3 rows (Buy/Sell/Rent). Each: index circle (1/2/3) + Instrument Sans paragraph (left col) + giant Lora serif word (right, ~180px white). Rows divided by top borders.
- buy/sell/rent.jpg (1440×309) likely revealed as image fill inside the serif word on hover/scroll (background-clip:text) — treat as hover image-fill; static = plain white word.

## Features (`features_root`)
- 3 image cards edge-to-edge (Mortgage / Property Management / Construction & Real Estate Development). Full-bleed image, title top-left white, outline "Learn More" pill + arrow bottom-left. Hover: subtle image zoom.

## Blog (`latest-posts_root`)
- Heading two-tone + subtext + "Visit Our Blog" dark pill. Then 3 post rows: date (small) / title / excerpt / "Read More" pill. Each row likely has thumbnail image on hover or right side.

## Responsive (verify during build)
- Desktop 1440: grids as shown. Tablet 768: 3-col → likely 1-col stacks, nav → hamburger. Mobile 390: single column, hero text smaller, big serif words shrink.
- Nav collapses to hamburger below ~900px (typical).
