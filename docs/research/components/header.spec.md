# Header Specification

- **Target:** `src/components/Header.tsx` (client)
- **Interaction model:** scroll-driven state.

## States
- **Transparent (over hero, scrollY small):** position sticky, bg transparent, dark (#151717) text/logo, visible.
- **Fixed (scrolled past ~hero / scrollY > 80):** position fixed, bg #fff, dark text, box-shadow subtle. Hides on scroll-down (translateY(-100%)), shows on scroll-up. transition: background-color .3s, transform .3s ease-in-out. Height ~58.5px content (~90px total with padding).

## Structure
- Container (max 1440, padding 40). Row: logo left | nav center | Sign In pill right.
- Logo: FindLogo svg, height ~26px.
- Nav items (15px, weight 500): Search(/search), Agents(/agents), Join ▾, Paperwork ▾, Resources ▾, About ▾. Dropdown items have ChevronDownIcon.
- Sign In: dark pill (no arrow) → https://app.findrealestate.com/authentication/sign-in
- Mobile (<1000px): hide nav, show hamburger; logo + hamburger only.
