# QA report: Canva creatives integration

Branch `feature/premium-canva-creatives`, tested 2026-12-17 on a local server (`python -m http.server`).

## Export check
- All 24 Canva pages exported as PNG. Each file's size was checked against its ratio: 4:5 = 1080×1350, 1:1 = 1080×1080, 9:16 = 1080×1920, 16:9 = 1920×1080. All 24 match.
- All 24 exports were viewed together on a contact sheet. No missing text, empty pages or broken images.
- WebP versions: 24 files, 1.1 MB total, 24–67 KB each.

## Site checks
| Check | How | Result |
|---|---|---|
| Every image path in `projects.js` and `site.js` exists | Node script over all `src`, `full` and `example` paths | Pass, 0 missing |
| Images load in the page | In-app browser: forced lazy images to load, counted broken images | Pass, 36 WebP loaded, 0 broken |
| No stretched images | Compared each image's displayed aspect ratio with its file ratio (`object-fit: fill` only) | Pass, none stretched |
| Gallery filters | Clicked all 7 filters, listed the visible cards | Pass, counts match the labels (All 6, Static 5, Video 4, AI 3, UGC 2, Social 3, Strategy 1) |
| Case-study modal | Opened `#work/noire`, `#work/brew` and `#work/flowstate` | Pass, cover plus 3 variations and the storyboard where there is one |
| "Self-Initiated Concept Project" label | Read modal and card text | Pass, shown beside the art, not on top of it |
| Full-screen viewer | Opened from a modal and stepped forward | Pass, loads the full-size PNG; the FLOWSTATE 16:9 cover displays at 1.778, same as the file (uncropped) |
| "Variations designed for testing" wording | Searched the HTML and JS | Pass, "tested variations" no longer appears |
| No Canva edit links on the site | Searched the repo for `canva.com` | Pass, none |

## Widths
| Width | Method | Result |
|---|---|---|
| 360 | In-app browser, viewport emulation | Pass: mobile menu, hero, gallery, modal carousel |
| 390 | In-app browser, viewport emulation | Pass: gallery card (NOIRÉ) and labels |
| 768 | Headless Chrome full-page capture | Pass: layout and card ratios |
| 1024 | Headless Chrome full-page capture | Pass: layout and card ratios |
| 1440 | In-app browser plus headless capture | Pass: hero feed, gallery, services thumbnails |
| 1920 | Headless Chrome full-page capture | Pass: layout and card ratios |

Headless captures do not load lazy images below the fold, so the lower gallery cards show their reserved space only. Image loading was checked in the in-app browser instead. The 360 and 390 px headless captures were not used, because headless Chrome sets a wider minimum window.

## Known issues (not fixed in this branch)
- On gallery cards, the placement chip (for example "9:16 Reels, TikTok, Stories") sits on the bottom-right corner of the image. On NOIRÉ A it covers the edge of the bottle. This chip was already there before this branch.
- The full-screen viewer loads PNGs of 0.5–1.2 MB each. That is fine on Wi-Fi but slower on mobile data.
- Not tested in Safari or Firefox, and not on a real phone.
