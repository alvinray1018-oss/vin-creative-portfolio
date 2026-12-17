# Production-readiness audit (2026-12-18)

Scope: fix accuracy, mobile, performance, video support, PDF and functionality. No redesign; layout, branding, type, hero, gallery, breakdown, storyboards and case studies are unchanged.

## 1. Advertising metrics

Every metric on the site is labelled as a proposed measurement, not a result. Each case study now has a visible heading, "Proposed KPIs (planned, not results)".

| Campaign | Problem found | Fix |
|---|---|---|
| AURELLE (static) | Used 3-second video views and thumb-stop rate on static images | Link CTR (link clicks ÷ impressions), cost per landing-page view, cost per add-to-cart, cost per purchase (the objective) |
| AURELLE 9:16 story (static) | "Story completion rate" (a video metric) | Story link CTR and cost per landing-page view, compared with the 4:5 feed version |
| BREW & CO. | Static "POV" variant measured by comment/share volume | Story link CTR on the creator-style 9:16 variation |
| VOLTERRA, FORME, NOIRÉ, FLOWSTATE | Mostly correct; some metrics had no format label | Added "(video)" or "(statics)" labels and a purchase-level KPI where the objective is sales. NOIRÉ ad recall lift is noted as needing a platform brand-lift study and minimum spend. |

## 2. Contact form

The code is complete. It sends to Web3Forms or Formspree and shows "Message sent" only when the service confirms. It has a honeypot and keeps the mailto fallback. What is left is configuration in `js/data/site.js`: a free Web3Forms access key for alvinrayp.davis@gmail.com, then `provider: 'web3forms'`. Until then the form opens the visitor's email app and says nothing has been sent yet.

## 3. Mobile (320, 360, 390, 430, 768, 1024, 1366, 1920)

- No horizontal overflow at any size, and no console errors.
- Fixed: hero thumbnails at 320 px were about 24×32 px with a squeezed caption. Below 380 px the bar now wraps, and thumbnails are about 41×52 px.
- Fixed: "Back to top" was 23 px tall. It is now 44 px.
- Every interactive element is 44 px or more at all eight sizes.

## 4. Performance

- Added 640 px WebP copies (`assets/creatives/web/640/`, 560 KB for all 24) with `srcset`/`sizes` on gallery cards, case art, variations, breakdown and hero slides. Phones no longer download 1080–1920 px files for small slots unless the screen density needs it.
- Full-resolution PNGs still load only in the image viewer.
- Lighthouse 12, local server with gzip (similar to GitHub Pages):

| | Performance | Accessibility | Best practices | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| Mobile | 91 | 100 | 100 | 100 | 3.0 s | 0 ms | 0.001 |
| Desktop | 99 | 100 | 100 | 100 | 0.8 s | 0 ms | 0.003 |

On mobile, Lighthouse still lists about 260 KB of "responsive image" savings. The cause is the 1.75× emulated screen: a 377 px slot needs about 660 px, so the browser picks the 1080 px file. A 960 px tier would save a little more; it is optional.

## 5. Video

- Each project has `videos: []` (format in the header of `js/data/projects.js`). It takes 9:16 or 16:9, WebM and MP4 sources, a poster, and a captions VTT.
- When a video is added:
  - The case study shows a native player with controls, `playsinline`, captions and fullscreen.
  - On mouse devices, the gallery card plays a muted preview on hover or focus. This is skipped when the visitor has turned on reduced motion.
- If no file loads, the player and its section hide themselves. No video exists yet, so none is shown, and the storyboards stay.

## 6. Portfolio PDF

- The 12-page deck was built in Canva from the real ads: cover, introduction, services, AURELLE, creative strategy, the other five campaigns, process and contact. Every campaign page says it is a self-initiated concept for a fictional brand, with no performance results.
- The PDF was exported and compressed from 8.5 MB to 1.17 MB, and saved at `assets/portfolio/vin-creative-portfolio.pdf`.
- A "Download Portfolio (PDF)" button sits in the contact section. It appears only when `SITE.portfolioPdf` is set and the file loads; tested with a missing file and it stays hidden.

## 7. Functionality test (Playwright, Chromium)

All 53 automated checks pass. They cover:
- the hero autoplay, pause and thumbnails;
- filters (6/5/4/1/1), deep links, the viewer, case Prev/Next/Close/Escape;
- the inquiry prefill and form validation;
- the breakdown and storyboard tabs;
- the FAQ, nav links, socials, the PDF download and filename, the mobile menu;
- broken images, console and HTTP errors;
- the skip link and focus rings.

Not verified: Safari, Firefox and real phones (only Chromium emulation was used), and live delivery of form messages (needs the access key).
