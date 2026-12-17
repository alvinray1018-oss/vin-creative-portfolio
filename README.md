# ViN Creative: creative-ads portfolio

Portfolio site for **Alvin Ray Davis (ViN Creative)**, Creative Advertising Specialist.
Plain HTML, CSS and JavaScript. No build step, no API keys, works on GitHub Pages.

> Status: live at https://alvinray1018-oss.github.io/vin-creative-portfolio/ from `main`. The second-stage upgrade is on the branch `feature/portfolio-professional-refinement` and is not live until it is merged.

Page order: hero, selected work, creative breakdown (one product, three angles), creative storyboards, services, process, about, packages, FAQ, contact.

## Preview it on your computer

The site loads its data with normal `<script>` tags, so you can double-click `index.html`. For the most accurate preview (fonts, share links), run a local server from this folder:

```powershell
python -m http.server 5174 --bind 127.0.0.1
```

Then open http://127.0.0.1:5174/ in your browser. Press Ctrl+C in that window to stop it.

## Folder map

```
index.html              page structure (rarely needs editing)
css/styles.css          design tokens at the top (colours, fonts, sizes)
js/data/site.js         contact, socials, form, showreel, services, packages, tools, FAQ
js/data/projects.js     the six concept projects (gallery, case studies, hero images,
                        the AURELLE breakdown and the storyboard scenes)
js/main.js              behaviour (menu, filters, modals, form, motion)
assets/brand/           wordmark, favicon, app icons
assets/portrait/        alvin-portrait.webp (your photo)
assets/creatives/web/   the 24 Canva ads as WebP (used on the page)
assets/creatives/originals/  the same 24 ads as full-size PNG (opened by the full-screen viewer)
assets/creatives/thumbs/ 160×200 thumbnails for the hero showcase
assets/work/<project>/  video storyboards (SVG) and the earlier SVG ad drafts
assets/og/og-image.png  link-preview image (1200×630)
docs/                   research, image prompts, video prompts, QA report
tools/build-assets.mjs  regenerates the SVG ad compositions (node tools/build-assets.mjs)
tools/og-image.html     source for the link-preview image
```

## Everyday updates (no HTML needed)

| I want to… | Edit |
|---|---|
| Change my email, availability text or socials | `js/data/site.js` (empty social `url` = hidden) |
| Show a price on a package | `js/data/site.js` → `packages[].price`, e.g. `"From US$ ___"`. `null` shows "Quote after a discovery call". |
| Add or remove a tool | `js/data/site.js` → `tools` (only list tools you use) |
| Edit the creative breakdown | `js/data/projects.js` → AURELLE → `breakdown` |
| Edit storyboard scenes | `js/data/projects.js` → `storyboard.scenes` (`frame` is the panel number 1–6 in the storyboard SVG) |
| Edit FAQ or services | `js/data/site.js` |
| Edit a project's text | `js/data/projects.js` |
| Add a new project | Copy one object in `js/data/projects.js`, give it a new `id`, export the ads from Canva, save WebP files in `assets/creatives/web/` and PNG files in `assets/creatives/originals/`, and set `src` and `full` on the cover and each variation. The card, filter counts and case study appear automatically. |
| Update the portfolio PDF | Edit the deck in Canva, export PDF, compress it (target under 2 MB), and save it over `assets/portfolio/vin-creative-portfolio.pdf`. The Download Portfolio button in the contact section shows only while `SITE.portfolioPdf.src` is set and the file loads. Set `portfolioPdf: null` to hide it. Never put a Canva edit link on the site. |
| Replace my photo | Save a new square image as `assets/portrait/alvin-portrait.webp` (same name). A transparent cutout looks best on the lime background. |

### Receiving form messages directly
Until a form service is set up, the form opens the visitor's email app (`mailto:`) with their message filled in, and says clearly that nothing has been sent yet.

To receive messages straight to your inbox (free, works on GitHub Pages):

1. Go to https://web3forms.com, enter `alvinrayp.davis@gmail.com`, and confirm the email they send you. You get an access key.
2. In `js/data/site.js`, set `form: { provider: 'web3forms', web3formsKey: '<your key>', formspreeId: '' }`.
3. Send yourself a test message from the live site and check your inbox (and spam folder).

The access key is public by design: it can only send messages to you. Formspree also works (`provider: 'formspree'`, `formspreeId: '<id>'`), with a smaller free limit. Either way the page shows "Message sent" only after the service confirms it; on any error it keeps what the visitor typed and offers the email fallback. A hidden honeypot field blocks simple spam bots.

"Create something like this for my brand" in a case study fills in the service and the campaign name, so you know which project the inquiry is about.

### Adding a real video
Only add finished video ads you actually made. Nothing video-related appears on the site until a file is listed.
1. Export each video as MP4 (H.264 + AAC, under ~8 MB) and, if you can, a WebM copy. Keep 9:16 for Reels/TikTok and 16:9 for YouTube.
2. Save a poster frame as WebP and a captions file as WebVTT (`.vtt`), all in `assets/video/`.
3. In `js/data/projects.js`, fill that project's `videos` list:
   ```js
   videos: [{ title: 'FORME 15-second UGC ad', ratio: '9:16', length: '15 seconds',
              sources: ['assets/video/forme-916.webm', 'assets/video/forme-916.mp4'],
              poster: 'assets/video/forme-916.webp', captions: 'assets/video/forme-916.vtt' }],
   ```
   The case study then shows a player with controls, captions and full screen (it plays inline on phones), and the gallery card plays a muted preview on mouse hover. If a file path is wrong, that player hides itself instead of showing an error. The storyboard stays.
4. Showreel: set `showreel: { src: 'assets/video/showreel.mp4', poster: '...' }` in `site.js`. A real player replaces the storyboards intro.

## Ad creatives

The 24 ads (four per brand) were designed in Canva and exported at full size. Each brand has a cover (`<brand>-a`) and three variations (`-b`, `-c`, `-d`).

- On the page: `assets/creatives/web/<brand>-<a|b|c|d>.webp` (about 25–70 KB each).
- Full-screen viewer: `assets/creatives/originals/<brand>-<a|b|c|d>.png` (exact Canva export size).
- Sources, sizes and licence notes: `docs/creative-asset-inventory.md`.
- Old SVG drafts compared with the new ads: `docs/before-after.md`.

To replace an ad: edit it in Canva, export PNG at the same size, overwrite the PNG in `originals/`, then convert it to WebP (quality ~82) with the same name in `web/`.

| Still to come | Notes |
|---|---|
| Showreel | none yet. The Creative Storyboards section is clearly labelled as planning frames. Set `showreel.src` in `site.js` when a real video exists; it appears above the storyboards. |
| Storyboards | `assets/work/<brand>/<brand>-storyboard-16x9.svg`, still the coded SVG planning boards |
| Portrait | `assets/portrait/alvin-portrait.webp` (copied from the VA portfolio cutout) |
| Link preview | `assets/og/og-image.png` (re-render from `tools/og-image.html` if the headline changes) |

## Deploying to GitHub Pages (only when you decide to)

Nothing below has been done. These steps make the site public.

1. On GitHub (account `alvinray1018-oss`), create a new **public** repository named `vin-creative-portfolio`. Do not add a README there.
2. In this folder:
   ```powershell
   git remote add origin https://github.com/alvinray1018-oss/vin-creative-portfolio.git
   ```
   ```powershell
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)` → Save**.
4. After a minute the site is live at `https://alvinray1018-oss.github.io/vin-creative-portfolio/`.
5. The canonical URL, Open Graph URLs and `sitemap.xml` already point to that address. If you use a different repo name or a custom domain, search the project for `vin-creative-portfolio/` and update those lines.
6. Test the live link preview with LinkedIn's Post Inspector or a private message to yourself.

## Honesty rules baked into the site
- Every project is labelled **Self-Initiated Concept Project** for a fictional brand.
- Case studies separate the plan (hypotheses) from results, and say there are no results.
- No prices, turnaround times, unlimited revisions or guaranteed performance are promised.
- Only tools in current use are listed.
- Breakdown metrics are proposed tests, never results.
