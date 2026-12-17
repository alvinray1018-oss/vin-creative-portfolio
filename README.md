# ViN Creative: creative-ads portfolio

Portfolio site for **Alvin Ray Davis (ViN Creative)**, AI-Powered Creative Ads Specialist.
Plain HTML, CSS and JavaScript. No build step, no API keys, works on GitHub Pages.

> Status: built and tested locally only. Nothing has been pushed or published.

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
js/data/projects.js     the six concept projects (gallery + case studies)
js/main.js              behaviour (menu, filters, modals, form, motion)
assets/brand/           wordmark, favicon, app icons
assets/portrait/        alvin-portrait.webp (your photo)
assets/work/<project>/  ad images per project (SVG stand-ins today)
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
| Move a tool from Exploring to Currently using | `js/data/site.js` → `tools` |
| Edit FAQ or services | `js/data/site.js` |
| Edit a project's text | `js/data/projects.js` |
| Add a new project | Copy one object in `js/data/projects.js`, give it a new `id`, put images in `assets/work/<id>/`. The card, filter counts and case study appear automatically. |
| Replace my photo | Save a new square image as `assets/portrait/alvin-portrait.webp` (same name). A transparent cutout looks best on the lime background. |

### Receiving form messages directly
By default the form opens the visitor's email app (`mailto:`) with their message filled in, and says clearly that nothing has been sent yet. To receive messages without that step, create a free form on a service such as Formspree, then paste its endpoint into `formEndpoint` in `js/data/site.js`. The site only shows "Message sent" when the service confirms it.

### Adding a real video
1. Save the file as `assets/video/<name>.mp4` (H.264, under ~8 MB, muted-friendly with captions).
2. Showreel: set `showreel: { src: 'assets/video/showreel.mp4', poster: 'assets/work/...' }` in `site.js`. A real player with controls replaces the storyboards.
3. Hover preview on a gallery card: set `previewVideo: 'assets/video/<name>.mp4'` on that project. Previews only appear when a file is set.

## Assets to replace (current stand-ins)

All ads are **SVG compositions built in code** for fictional brands. They are real, finished-looking layouts, but you can swap any of them for a Canva or photo export. Keep the same file name, or change the path in `projects.js`. Prompts for each are in `docs/image-prompts.md`.

| Project | Files |
|---|---|
| AURELLE | `assets/work/aurelle/aurelle-cover-4x5.svg`, `-v1-4x5`, `-v2-1x1`, `-v3-9x16` |
| VOLTERRA | `assets/work/volterra/volterra-cover-16x9.svg`, `-v1-4x5`, `-v2-1x1`, `-v3-9x16`, `-storyboard-16x9` |
| FORME | `assets/work/forme/forme-cover-9x16.svg`, `-v1-4x5`, `-v2-9x16`, `-v3-1x1`, `-storyboard-16x9` |
| BREW & CO. | `assets/work/brew/brew-cover-1x1.svg`, `-v1-4x5`, `-v2-1x1`, `-v3-9x16` |
| NOIRÉ | `assets/work/noire/noire-cover-9x16.svg`, `-v1-4x5`, `-v2-1x1`, `-v3-9x16`, `-storyboard-16x9` |
| FLOWSTATE | `assets/work/flowstate/flowstate-cover-16x9.svg`, `-v1-1x1`, `-v2-4x5`, `-v3-9x16`, `-storyboard-16x9` |
| Showreel | none yet (storyboards shown, labelled). Add `assets/video/showreel.mp4` when ready. |
| Portrait | `assets/portrait/alvin-portrait.webp` (copied from the VA portfolio cutout) |
| Link preview | `assets/og/og-image.png` (re-render from `tools/og-image.html` if the headline changes) |

If you export PNG/JPG/WebP instead of SVG, update the file extension in `projects.js` too. Recommended: WebP, 1080 px wide (1920 for 16:9), under 300 KB each.

Note: the SVG ads use system fonts (Arial Black, Helvetica/Arial, Georgia), so they look slightly different on Mac vs Windows. Exported images from Canva will not have that issue.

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
- Tools are split into "Currently using" (confirmed) and "Exploring".
