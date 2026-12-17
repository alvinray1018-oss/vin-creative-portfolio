# QA report

Date: 2026-12-17 (PHT). Tested on a local server (`python -m http.server`, 127.0.0.1:5174) in the Claude desktop app's built-in browser (Chromium), using viewport emulation. Only the tests listed here were run.

## Viewports checked (real screenshots taken)

| Width × height | Horizontal overflow | Notes |
|---|---|---|
| 360 × 780 | None (scrollWidth = 360) | Hero, gallery cards, mobile menu, case-study modal checked. |
| 390 × 844 | None | Hero checked. |
| 768 × 1024 | **Found and fixed**: Services rows were 6 px too wide (4-column grid + no-wrap buttons). Now none. | Hero, gallery, services, about checked. |
| 1024 × 768 | None | Desktop nav appears; hero and gallery checked. |
| 1440 × 900 | None | Full page walk-through, every section. |
| 1920 × 1080 | None | Hero and gallery checked. |

## Functional checks

| Area | Result |
|---|---|
| Sticky header, smooth scroll, nav links | Pass. Menu link to About scrolled to the section (top = 80 px, header offset). |
| Active-section indicator | Pass: `aria-current` follows the section in view; clears over Packages/FAQ (no nav link). |
| Mobile menu | Pass: opens with Enter, focus moves to first link, Tab/Shift+Tab stays trapped in menu, Esc closes and returns focus to the Menu button, body scroll locked while open, link click closes it. |
| Work filters (all 7) | Pass: All 6, Static 5, Video 4, AI 3, UGC 2, Social 3, Strategy 1. `aria-pressed` updates; live region announces the count. Screen-reader name fixed to read "AI Product Ads, 3 projects". |
| Case-study modal | Pass: opens from card and button, URL becomes `#work/<id>`, Prev/Next and ←/→ keys move through the **filtered** list ("Project 1 of 4" under Video), Esc closes, focus returns to the current project's button, page scroll restored. Direct link `#work/<id>` opens the modal on load (code path; opened via hash during tests). |
| Fullscreen viewer | Pass: opens from cover/variation/storyboard, ←/→ cycles (caption "3 of 5"), Esc closes only the viewer and returns focus to the image button. |
| Swipe on mobile | Implemented (touch handlers on modal body and viewer). **Not tested** with a real touch device. |
| FAQ accordion | Pass: opens with animation, `aria-expanded` and region wired. |
| Contact form validation | Pass: empty submit shows an error summary (focus moves to it) with links to 4 fields; invalid email and website (`brand`) rejected; errors clear on input. |
| Mailto fallback | Pass: valid submit builds `mailto:alvinrayp.davis@gmail.com` with subject and body (checked by intercepting the link, no email app was opened). Message says plainly that **nothing has been sent yet**. No fake success. |
| Form endpoint path | Code only (`formEndpoint` is empty). Shows "Message sent" only when the service responds OK. **Not tested** (no endpoint configured). |
| Copy email button | Pass: "Email address copied." |
| Console | No errors or warnings on load or during the tests above. |
| Links | All in-page `#` links resolve to an element. External links: LinkedIn and VA portfolio only (others hidden because unset). External URLs were not opened. |
| Images | All work images, portrait and storyboards load (HTTP 200/304). All `<img>` have `alt`. The empty viewer image has no `src` until opened (expected). |
| Fonts | Bricolage Grotesque and Manrope load from Google Fonts. |
| Private email | ViN's private address does not appear anywhere in the project (checked with a text search). Only the public address is used. |

## Not tested / limits

- **Reduced motion**: the CSS and JS respect `prefers-reduced-motion` (intro hidden, feed paused on a still frame, reveals and parallax off, word animation off). The browser tool cannot emulate this setting, so it was verified by reading the code only.
- **No-JS view**: content uses a `.js` class for animation states, so text is visible without JS. The gallery, services, packages and FAQ are rendered from data and need JavaScript; a `<noscript>` message with the email is shown. Not tested with JS disabled.
- **Real phones, Safari, Firefox**: not tested.
- **Lighthouse**: not run. No score is claimed.
- In the embedded browser, CSS animations sometimes paused while the pane was in the background, so a few screenshots caught the headline mid-animation. Computed styles confirmed the final state is correct.
- SVG ads use system fonts, so their type renders slightly differently across operating systems.
