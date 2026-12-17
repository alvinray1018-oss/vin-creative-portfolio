# Canva creatives: progress checklist

Branch: `feature/premium-canva-creatives`. Canva folder: "ViN Creative — Advertising Portfolio" in ViN's Canva account.
Canva edit links are private and are kept out of this repository and the website.

## Method
1. Imagery: Canva AI for AURELLE A–B. After the Canva AI allowance ran out on 2026-12-17, ViN chose free stock photos (Unsplash) for the rest. FLOWSTATE uses no photos.
2. A blank Canva design at the exact size (1080×1350, 1080×1080, 1080×1920 or 1920×1080).
3. The photo was placed with a crop-fill (never stretched). Product cut-outs were made with Canva's background remover.
4. Wordmark, headline, body and CTA were added as editable Canva text in free Canva fonts.
5. Each page's rendered thumbnail was reviewed, and text overlaps were fixed before saving.
6. Exported as PNG (`assets/creatives/originals/`), then converted to WebP (`assets/creatives/web/`).

## Status
| Brand | A | B | C | D | State |
|---|---|---|---|---|---|
| AURELLE | Calm skin before coffee. (4:5) | Your skin deserves a slower morning. (4:5) | Meet your morning essential. (1:1) | Make room for a little calm. (9:16) | Done, exported |
| VOLTERRA | The city, on mute. (16:9) | Less noise. More you. (4:5) | Designed around your day. (1:1) | Find your quiet. (9:16) | Done, exported |
| FORME | Built for the rep you almost skipped. (9:16) | Show up anyway. (4:5) | Made to move. (1:1) | One more. (9:16) | Done, exported |
| BREW & CO. | Your 3 p.m., sorted. (1:1) | Pour. Ice. Enjoy. (4:5) | A little break in every sip. (1:1) | My afternoon coffee ritual. (9:16) | Done, exported |
| NOIRÉ | Leave before your scent does. (9:16) | An impression without a word. (4:5) | The art of presence. (1:1) | After dark. (9:16) | Done, exported |
| FLOWSTATE | Plan less. Finish more. (16:9) | Too many tabs. One clear plan. (4:5) | One task at a time. (1:1) | Your day, in focus. (9:16) | Done, exported |

## Website integration
- [x] `projects.js`: cover and variations point to the WebP files, with a `full` PNG for the full-screen viewer; new alt text, hooks, CTAs and visual-direction notes.
- [x] Hero feed uses the new covers and first variations (automatic from `projects.js`).
- [x] Service examples in `site.js` use the new ads.
- [x] Storyboards stay as the coded SVG planning boards (no Canva storyboards were made).
- [x] "tested variations" changed to "variations designed for testing".
- [x] Concept disclosure still sits beside the art.
- [x] Old SVG ads kept in `assets/work/` and in git history.
- [x] QA: `docs/qa-premium-creatives.md`.
- [ ] ViN reviews the branch. Then, only with ViN's OK: push the branch and open a PR. No merge or deploy without ViN.

## Limitations
- Most imagery is stock photography, not custom product shots, so the "products" are stand-ins: the VOLTERRA lifestyle photos show different headphones from the product hero, and the BREW & CO. glasses differ from ad to ad.
- NOIRÉ D is a mood ad with no product in it.
- Unsplash photos come with no model releases. Check them before any paid or client use (see `docs/creative-asset-inventory.md`).
- Resolved in the second-stage upgrade: the "AI Product Visuals" filter now tags only AURELLE, the one brand whose imagery was made with AI.
- Second-stage refinements (2026-12-17): AURELLE A got a soft cream panel behind its small copy and CTA, which sit over the reflective marble. VOLTERRA's secondary copy is larger and brighter on all four sizes. Both were re-exported to `originals/` and `web/`.
- Storyboards were not redesigned in Canva.
