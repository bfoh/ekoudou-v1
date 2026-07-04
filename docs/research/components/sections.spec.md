# Mid + Lower Sections Specification (built inline by orchestrator)

Shared tokens: dark `#151717`, light `#f1f1f1`, muted grey `#9a9a9a` (light bg) / `#7d8080` (dark bg). Fonts: Instrument Sans (UI/headings), Lora serif (display words + quotes). Container `.fre-container` max 1440, 40px pad. Two-tone reveal = lead `foreground` + `.fre-muted` continuation, fade/rise via `[data-reveal]` IntersectionObserver.

## WhyUs (`why-us_root`) — white
Label "Why FIND" left + two-tone para right (Instrument Sans ~48px, weight 500). Full-width `why-us.mp4` (autoplay/muted/loop) below.

## ArrowsSection (`arrows-section_root`) — white
Centered two-tone h2 "This isn't just / about real estate." Row of 4 images clipped as right chevrons `clip-path: polygon(0 0,72% 0,100% 50%,72% 100%,0 100%,28% 50%)`, overlapped -9%. agents-1..4.jpg. Centered two-tone paragraph below.

## RewiredSteps — white
2-col. Left: h2 "Real Estate, / Rewired.(muted)" + "Start Your Search" dark pill. Right: "Steps:" label + 3 rows (01/02/03 index + lead.(fg) rest(muted)), border-top dividers.

## ForAgents — white
[label+portrait fa-1] | [h2 "Don't Rent Your Career. Own It.(muted)" + aerial fa-2.jpg + two-tone paragraph + "Join The Movement" dark pill].

## Testimonials (`testimonials_root`) — #f1f1f1, CLIENT click carousel
Two-tone h2. Left image fa-3.jpg. Right: pager circles 1-5 (active = filled #151717), QuoteIcon, Lora serif quote, NAME / ★★★★★. 5 testimonials.

## Services (`services_root`) — #151717
Label "Services" + h2 "How FIND / Can Help You". 3 rows: index circle + Instrument para (left) + giant Lora word Buy/Sell/Rent (right, ~clamp 12rem, white). Word bg-image (buy/sell/rent.jpg) revealed via background-clip:text on group-hover. Closing para + "Get Started with FIND" light pill.

## Features (`features_root`) — #151717
Two-tone h2 "Support Beyond / Buying and Selling(muted)" + subtext + "Discover Our Services" light pill. 3 image cards (mortgage-services/property-management/development.jpg): title top-left, "Learn More" outline pill bottom-left, hover image zoom.

## Blog (`latest-posts_root`) — #f1f1f1
Two-tone h2 "Blog / & Resources(muted)" + subtext + "Visit Our Blog" dark pill. 3 post rows: [thumb blog-1..3 | date+title+excerpt | Read More], border-top dividers.

## Outro (`outro_root`) — #151717
Centered two-tone h2 "Find You. We'll Help You Get There.(muted)" + "Let's Get Started" light pill. Full-bleed outro-bg.jpg (family) below, gradient fade to #151717 into footer.

## Footer (`footer_wrapper`) — #151717, CLIENT
Newsletter title + underline email input + circular submit arrow. 3 contacts (Head Office/Email Us/Call Us). Nav col (Search/Agents/Join/About Us/Agent Portal, large). Socials col (Facebook/Instagram/Youtube/Linkedin). Giant FIND wordmark full-width. Sublinks bar + "FIND Real Estate" + "Copyright © 2026".
