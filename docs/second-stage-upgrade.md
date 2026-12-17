# Second-stage upgrade (branch `feature/portfolio-professional-refinement`)

Date: 2026-12-17. Not live: `main` and the GitHub Pages site are unchanged until this branch is merged.

## What changed

**Typography.** Headings use Bricolage Grotesque 700 at normal width, tracking −0.012em and line-height about 1.02–1.04, so letters no longer touch. Body text stays Manrope. Compared on screen against Space Grotesk and Manrope headings before choosing.

**Hero.** New headline "I turn products into ads that get noticed.", the supporting line from the brief, and two CTAs: View My Work and Start a Project. The showcase cycles through all six brands (crossfade, 4.5 s) and can be opened. It has thumbnails and a Pause/Play button (`aria-pressed`). It pauses on hover, on focus, when off screen and when the tab is hidden. With reduced motion it does not autoplay. The CTAs sit inside the first screen at 1366×768 and on phones.

**Section order.** Hero, Selected Work, Creative Breakdown, Creative Storyboards, Services, Process, About, Packages, FAQ, Contact, Footer.

**Gallery.**
- Filters: All Work, Static Ads, Video Concepts, AI Product Visuals, Creative Strategy, each with a count.
- Cards show the full artwork (nothing cropped), brand, industry, formats and a View Campaign button. There are no ratio badges on the art.
- Layout: one column on phones, two balanced columns on tablets, justified rows from 1024 px.
- `#work/<id>` links still open each campaign.

**AI tags.** VOLTERRA and NOIRÉ were untagged from AI Product Visuals because they use stock photos, so that filter now shows only AURELLE.

**Creative Breakdown.** "One product. Different reasons to buy." Three AURELLE angles (Emotional, Convenience, Lifestyle) in accessible tabs (arrow keys, Home/End). Each shows the ad, angle, target customer, pain point, hook, rationale and a *proposed* testing metric, with a note that there are no results.

**Creative Storyboards.** Replaces the "showreel in production" block. A brand switcher (VOLTERRA, FORME, NOIRÉ, FLOWSTATE) and a six-frame strip. Each scene shows its number, frame preview, duration, action, camera direction, on-screen text and audio direction, plus the hook, the final CTA and the length and format. The section is labelled "Storyboard, not a produced video", with no play buttons. A real showreel can still be added through `SITE.showreel.src`.

**Case studies.** Each case study now runs in this order: hero, summary, challenge, audience insight, strategy, main ad, variations, proposed A/B approach. It ends with a "Create something like this for my brand." CTA and a link to the next campaign.

The CTA closes the case study, selects the matching service, notes the campaign in the form and moves focus to Name. Fictional-brand disclosures are kept.

**About.**
- Uses the copy from the brief.
- Removed: the defensive agency-veteran sentence, the "Exploring" tools list, and any hint of international clients.

**Contact form.**
- Fields: Name, Email, Service, Budget (optional) and Project description.
- Inline validation with an error summary, and a loading state while sending.
- Success is shown only after Web3Forms or Formspree confirms. On an error the visitor's text is kept and an email fallback is offered.
- A honeypot field catches simple spam bots, and every result is announced to screen readers.
- Until a provider key is added, the mailto fallback stays (setup steps are in the README).

**Motion.** Kept to the hero entrance, the slide crossfade and small tab transitions. No loader, cursor effects or scroll hijacking. `prefers-reduced-motion` turns animation off.

**Canva.**
- AURELLE A: a soft cream panel now sits behind the small copy and CTA that were on reflective marble.
- VOLTERRA: the secondary copy is larger and brighter (#e8e9eb, 30–38 px) on all four sizes.
- Both were re-exported. The other four brands were reviewed on the rendered gallery and left as they were.

**Performance work.**
- The first hero slide is in the HTML.
- Fonts load without blocking the page; only Bricolage 700 is requested (40 KB instead of 78 KB).
- Scripts are deferred.
- The phone hero uses a 720 px image.
- Showcase thumbnails are 160×200 files, and hidden slides load 2 s after the page has loaded.

**Also.** New Open Graph image with the new headline. The NOIRÉ storyboard frame 4 text now matches the ad copy.

## Test results (local, 2026-12-17)

Automated browser checks (Playwright, Chromium):

- 27 of 27 interaction checks pass: hero autoplay and pause, thumbnail selection, case study open and close, all five filters, the `#work/noire` deep link, full-resolution viewer, inquiry prefill, form validation, breakdown keyboard tabs, storyboard scenes, no console errors.
- 17 of 17 form-delivery checks pass with mocked services: success, server error, network failure, Formspree, honeypot.
- No horizontal overflow and no console errors at 360, 390, 768, 1024, 1366, 1440 and 1920 px.
- With JavaScript off, no section stays invisible. The hero image shows, and the gallery shows a short note with the email address.

Lighthouse 12, run locally through a gzip server (GitHub Pages also gzips):

| | Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|---|
| Mobile (3 runs) | 90, 91, 90 | 100 | 100 | 100 |
| Desktop (2 runs) | 99, 99 | 100 | 100 | 100 |

Mobile LCP is about 3.0 s and CLS about 0. The same build on the plain Python server (no compression) scored 86 on mobile. Scores on the live site will differ; re-run Lighthouse after deploying.

## Not tested / limitations
- Safari, Firefox and a real phone were not tested (Chromium only).
- The contact form has no provider key yet, so it still uses the mailto fallback. Real delivery is untested until a Web3Forms key is added.
- AI Product Visuals and Creative Strategy each show one campaign.
- Storyboards are still the coded SVG planning boards, not Canva designs.
- The gallery needs JavaScript; without it, visitors see a short note with the email address.
