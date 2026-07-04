# Hero Specification

- **Target:** `src/components/Hero.tsx` (client)
- **Interaction model:** scroll-driven parallax, pinned. Section ~360-420vh tall; inner `sticky top-0 h-screen`.
- **Screenshot:** docs/design-references/findrealestate.com/fre-hero-0.png

## Layers (back → front)
1. back.jpg — full-bleed sky, object-cover, sits at bottom/covers viewport.
2. cloud.png ×2 — left & right, mid-height; drift apart (translateX ∓) + fade as progress grows.
3. house.png (700×622 aspect) — centered, bottom-anchored; rises up (translateY +90→-30) + scale 1→1.06 with progress.
4. smoke.png ×2 — near house base, subtle drift up/fade.
5. Content (z-top): h1 + sub + pill; fades/rises slightly with progress.

## Content
- H1 "Find What Moves You" — Instrument Sans 700, clamp ~48→105px, line-height 1.0, letter-spacing -0.02em, gradient text fill (#151717 → rgba(21,23,23,.4)).
- Sub "Expert agents. Real guidance. A clear path to find what’s next." — 24px, weight 500, ls -0.24px, centered. (parts muted grey visually; keep solid #151717 acceptable.)
- Pill "Find Properties" (dark, arrow) → /search.

## Responsive
- Mobile: h1 ~44px, house smaller, clouds hidden or scaled, content padding-top for header.
