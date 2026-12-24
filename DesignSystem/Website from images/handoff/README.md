# Enterprise Product Framework landing page: developer handoff

Plain HTML, CSS and JavaScript. There is no build step and no runtime dependency. Open `index.html` directly, or serve the folder from any static host.

| Path | What it is |
|---|---|
| `index.html` | Page content, in reading order |
| `css/styles.css` | All styles |
| `js/main.js` | All behaviour |
| `assets/hero-chip.webp` | Hero illustration |
| `assets/feature-*.webp` | Finished picture for each feature scene (960 x 768) |
| `assets/feature-*-frames.webp` | Animation frames: 26 frames, 6 per row, 480 x 384 each, played at 15 per second |
| `assets/demo.mp4` | Demo video (6 MB, 74 s), loaded only when the visitor scrolls near it |
| `assets/fonts/` | Geist and Geist Mono, Latin characters |

## Replace before launch

- **Links with no destination yet** (they show a "not part of this preview" message; search for `data-p`): Built-in MCP server, Validation Framework, AI-SDLC, the framework cards (AI Ready Design System, Product Validation, Solution Accelerators, AI - SDLC, Agentic AI Backbone), CI setup guide, Privacy. The menu is the `N` array in `main.js`.
- **Package name:** `@your-scope/nexus` is a placeholder. It appears in `main.js`.
- **Sample content:** the invoices in the Interaction tab, the names and figures in the video, and the results in Automate UI Workflows ("225 checks passed" and so on) are examples, not live data.
- **Component examples:** Accordion, Table, Button, ColorPicker and Progress work. The other 15 names in the explorer list show a message.
- **To confirm:** rights to use the World Bank Group logo and the third-party technology logos, and the Geist licence (SIL Open Font License; add its licence text when you ship the fonts).

## Design rules used

Colours and type follow the UI agent's `FOUNDATIONS.md`, `RULES.md` and `COLOR.md` in Report FE.

- **Main colours:** navy `#002244`, blue `#0071BC`, cyan `#009FDA`, light blue `#E6F5FB`, purple `#7B4FA3`, success `#00875A`.
- **From the live app's `globals.css`:** ink `#012740`, muted text `#4B5E71`, lines `#DAE3EB`, page tint `#F5F9FC`, deep navy `#00152B`, and the Geist font.
- **bit.dev influence:** only the blue to purple gradient (main buttons, headline, active markers) and the two dark sections.
- **Type sizes:** 12, 16, 20, 28 and 40 px.

Not defined by `FOUNDATIONS.md`, so proposed here (R-34, R-35):

- The 14 px size, and a hero headline of up to 56 px.
- Corner radii of 8, 12, 16 and 22 px, plus shadows and spacing.
- Using purple `#7B4FA3`, a chart colour, as an accent.
- A few lighter tints in the illustrations and the ribbon.

Text is written directly in the page. If this moves into the Report FE app, R-23 asks for it to come from the message catalogue.

## Behaviour to keep

- "Pause animation" in the hero stops the hero, ribbon, carousel, video and library.
- With reduced motion turned on, everything shows its finished state and nothing moves by itself.
- The ribbon needs WebGL. Without it, the logos still show.
- Tabs work with the left and right arrow keys.

## Checked

- Automated behaviour checks in Chrome/Chromium for every section.
- No sideways scrolling at 1920, 1280, 1200, 1181, 1024, 768, 390 and 320 px.
- axe-core (WCAG 2.0 to 2.2, A and AA) found no violations at 1400 px on all four tabs, and at 390 px. axe cannot judge gradient text or text over images, so review those by eye.

## Not checked

Safari, Firefox, real phones, screen readers, and loading speed on slow connections.
