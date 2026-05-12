# Katie's Flight Path

A personal, static, single-page microsite for Katie to reference while considering an Alaska Airlines flight attendant career.

## What's here
- `index.html` — full single-page site, semantic HTML, all content inline
- `styles.css` — design system + section styling, mobile-responsive
- `script.js` — interactive readiness checklist with localStorage persistence and animated progress ring
- No build step. No dependencies installed locally. Fonts loaded via Fontshare CDN.

## Run locally
Any static server works:
```bash
cd katie-alaska-flight-attendant
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deploy
Static. Upload the directory as-is to any static host. The parent agent will deploy via `deploy_website()`.

## Design decisions
- **Palette**: deep navy → glacier blue → aurora teal → snow cream. Aviation-inspired but distinct from Alaska Airlines' official brand. No Alaska wordmark or logo used.
- **Typography**: Fraunces (display, italic flourishes for headings) + General Sans (body) + JetBrains Mono (eyebrows, microcopy). Loaded from Fontshare to avoid overused Google fonts.
- **Custom SVG logo**: mountain + route arc + star — geometric, scales from favicon to header.
- **Motifs**: boarding-pass pill in hero, dashed-line cockpit-checklist styling, animated route lines drawn behind the hero, full vertical timeline with alternating cards on desktop.
- **Interactions**: localStorage checklist persistence, animated SVG progress ring (stroke-dashoffset), smooth scroll, hover lift on timeline cards, nav underline on hover, route-line draw-in on load — all respect `prefers-reduced-motion`.
- **Accessibility**: semantic landmarks, single h1, visible focus rings, keyboard-operable checkboxes (real `<input type="checkbox">` with visually-hidden but focusable inputs), WCAG-AA contrast, `aria-live` on the progress count.
- **Content tone**: encouraging, elegant, practical. Honest about pay, reserve life, and base assignment. Not corporate HR.
- **Disclaimer**: footer states clearly this is not an official Alaska Airlines page and that marks belong to their owners.

## Source-link inventory
Inline in the page + a dedicated "Key official links" section:
- careers.alaskaair.com/career-opportunities/flight-attendants/
- talent.alaskaair.com/flight-attendant/talentcommunity/form
- afaalaska.org/contract
- careers.alaskaair.com/benefits/
