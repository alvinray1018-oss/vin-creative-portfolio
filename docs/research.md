# Design research: creative portfolio and ad-studio sites

Researched 2026-12-17 (PHT) with the built-in browser. Each source was opened live; notes describe what was actually visible (page text plus reduced screenshots). Nothing was copied: no layouts, copy, logos or assets were taken from any of these sites.

## Sources checked

| # | Source | Link | Status | What I observed |
|---|---|---|---|---|
| 1 | Awwwards, Portfolio category | https://www.awwwards.com/websites/portfolio/ | Opened | Mostly independent designers and small studios (e.g. H&F-Studio, Forage Studio, Private Design Office). Work-first grids, the person's name as the main brand, very little copy above the fold. |
| 2 | Godly (now redirects to Recent) | https://godly.website/ → https://recent.design/?ref=godly | Opened, redirected | Godly forwards to "Recent", a mixed feed (web, branding, motion, posters). Media-first masonry of tall and wide tiles with almost no chrome around each item. |
| 3 | Land-book, Portfolio | https://land-book.com/design/portfolio | Opened (cookie banner left untouched) | Includes social/creative agencies (e.g. Rae Social, Melbourne) and studio sites such as Duo Studio and Riotters. Hero tiles show oversized type and full-bleed imagery. |
| 4 | SiteInspire, Portfolio | https://www.siteinspire.com/websites/category/portfolio | Opened | Restrained, typographic personal sites (Boc.Studio, Studio OL, Little Plains). Strong grids, small text, lots of discipline in spacing. |
| 5 | Framer Marketplace, Portfolio templates | https://www.framer.com/marketplace/templates/categories/portfolio/ | Opened | Template descriptions push "best work first, with room for case studies, experience, and the story behind what you do". Many templates repeat the same dark-mode + one accent pattern, a useful warning about sameness. |
| 6 | Made in Webflow, Portfolio | https://webflow.com/made-in-webflow/portfolio | Opened (grid loaded lazily) | Filters for Photography / UI / UX / Design / Art / Video portfolios. Confirms that filterable work is a standard expectation. |
| 7 | Behance search "ad creatives" | https://www.behance.net/search/projects/ad%20creatives | Opened (served with HTTP 403 but text rendered) | Ad-creative projects are presented as series ("Creative Ads 2026", "Conceptual Ad Series", "Social Media Ad Creatives for WattleBrew Coffee"). Buyers expect several ads per brand, not single images. |
| 8 | Duo Studio (found via Land-book) | https://duo-studio.co/ | Opened | Huge condensed all-caps headline ("We work on the system / story / experience") with rotating last word, short plain sub-line saying exactly what they do and for whom. |
| 9 | Riotters (found via Land-book) | https://riotters.com/ | Opened | Leads with a one-line promise, then a list of services, a showreel with explicit Play / Unmute controls, then "Selected works" with year, services and a single headline result per project. |
| – | Dribbble search "ad creatives" | https://dribbble.com/search/ad-creatives | **Blocked**: page returned empty (bot check) | Skipped; continued with established design principles. |
| – | Rae Social | https://raesocial.com.au/ | **Blocked**: navigation was refused | Skipped. |

Nine sources were accessible; two were blocked.

## Findings

1. **Work first, fast.** Every strong portfolio puts real work within the first scroll. A hero that is only text loses buyers who skim.
2. **Say what, for whom, in one line.** Duo Studio and Riotters both pair an oversized statement with one plain sentence that names the service and the client type.
3. **Ads are shown as series.** Behance ad projects present 3–9 executions per brand (hero, benefit, offer, story format). A single image reads as a mockup, a series reads as a campaign.
4. **Media-first, mixed aspect ratios.** Recent/Godly and Awwwards favourites mix tall (9:16), portrait (4:5), square and wide tiles. For ad work the ratio itself is information: it tells a buyer which placement the creative was made for.
5. **Filters are expected.** Webflow and Framer showcases both treat filterable work as baseline.
6. **Showreels are honest about controls.** Riotters labels Play / Unmute explicitly. A play button must play something, so this site shows storyboards (clearly labelled) until real video exists.
7. **Result numbers are the norm on agency sites** ("+130% growth", "4.8/5 across 32 reviews"). ViN has no client results yet, so this site deliberately replaces results with *intended metrics* and A/B test plans, labelled as hypotheses. This is more credible than invented numbers.
8. **Sameness risk.** Many templates use dark mode + one neon accent. The brief asks for that palette, so originality has to come from the concept and type treatment, not colour.

## Decisions taken for ViN Creative

- **Concept: "the feed that stops."** The hero contains a phone-width feed of ViN's concept ads that scrolls by itself and stops on one ad, which is literally the promise in the headline. Reduced-motion users see a still frame.
- **Placement-aware gallery.** Every card is labelled with its real aspect ratio and placement (e.g. "9:16 · Reels / TikTok") and framed by crop marks, the language of ad production rather than generic card UI.
- **Series, not singles.** Each concept project ships a cover plus three variations and, for video work, a labelled storyboard.
- **Hypotheses, not results.** Case studies separate "What was planned" from "What would be measured", and say plainly that no performance data exists.
- **Type as the identity.** Bricolage Grotesque (expressive display, tight and heavy) for headlines; Manrope for body. Two families only.
- **Palette as briefed:** #0A0A0A, #151515, #F5F5F0, #A3A3A3, accent #D4FF00, light sections #F2F0EB. The lime is used sparingly as a "signal" colour (availability, active filter, focus), never as gradient or glow.
