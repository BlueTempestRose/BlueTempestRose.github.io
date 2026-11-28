# Luke Cha | Portfolio

A static personal site, reverse engineered from [Nichole Lin's portfolio](https://mystic1412.github.io/Portfolio/). Same core mechanics, rebuilt with a brighter visual system, a fast weapon-upgrade intro game, a click-to-highlight system, a confirmed headshot, direct project buttons, full deep dives behind every card, a new project card for the site itself, and a separate Japanese menu styled recipe dashboard.

## Open it

Double-click `index.html`. No build, no install, no server required. The same files can be uploaded as-is to GitHub Pages.

The intro is a timed shooter. Hit 36 targets in 60 seconds. Three targets move at once, and each hit makes the remaining targets slightly smaller and faster, with a gentler ramp so the longer round stays fair. Misses cost accuracy. Time out and you get a Retry button. Skip Intro or Escape always works.

Your weapon upgrades as you land hits, and every shot draws a visible laser from the bottom-center gun to the exact point you aimed at:

| Hits | Weapon | Fire rate | Behavior |
|---|---|---|---|
| 0 | PULSE PISTOL | 4.0/s | Single shot |
| 6 | TRI-BURST | 6.4/s | Three-round burst with slight spread |
| 11 | ARC SMG | 10.5/s | Click and hold for rapid fire |
| 19 | RAIL LANCE | 1.2/s | Thick beam with a larger hit radius |
| 24 | NOVA STORM | 8.3/s | Hold to spray five bolts per burst |

The HUD shows time, hits, shots, accuracy, weapon, and rate of fire. A full-width progress bar sits directly under it with a larger filled track and a `x / 36 TARGETS` readout, so it is easy to see how close you are to finishing. The rate of fire readout is hidden on narrow screens so the weapon name stays readable. One on-screen tip sits under the objective and changes with the equipped gun. It only shows the tip for the weapon you are holding. The RAIL LANCE runs from hit 19 to 23, so the round ends with a longer NOVA STORM finale from hit 24 through 35.

Hits burst into short, sharp individual sparks drawn as solid color streaks with tiny white-hot heads. There are no radial gradients or soft glow sprites, so each spark reads as a crisp little piece instead of a blurry light.

One golden `ULT` target appears at hit 8 in the first half of the round. Hit it once to charge a one-use ultimate, then press the gold **Deploy Ultimate** button for 3.2 seconds of auto-firing gold lasers that snap to the nearest target. The HUD switches to `OVERDRIVE` while it runs and returns to the normal weapon when it ends. The dogfight ships, paired bolts, and streaks were removed from the intro. Nothing animates behind the game, and the starfield pauses while the intro covers it, so the shooter stays smooth.

## What is on the page

- **Hero headshot** using the original portrait photo from `Downloads/cha.luke.jpg`, restored at your request. It is saved as `assets/headshot.jpg` with no text over the face. The page title and hero role line lead with the Bank of America investment banking internship. There is no new grad claim, since graduation is May 2027.
- **Email actions** with a prefilled `mailto` subject and body, plus a **Copy email** button. The copy button uses the Clipboard API when available and falls back to a copied text field on older or insecure contexts. It then gives short feedback and resets.
- **Logo wall** of ten keys: Bank of America, Binghamton, Venture Capital Fund, Real Estate Society, Investment Fund, Rogo AI, Python, Valuation, Proffie / NeoPixel, and OpenCode. Click one to light up only its real matches everywhere else. The rest dims until you clear the spotlight. The new OpenCode key is magenta and highlights the new portfolio-site card, which is the most recent thing built here.
- **Five experience cards** with brand marks: BofA FIG, Venture Capital Fund, Real Estate Society, Investment Fund, and the BofA M&A competition. Brand marks are clickable for the same spotlight.
- **Six project cards**: the new Luke Cha Portfolio Site, the $5.9B case study, Rogo workflow, Career Command Center, 300 member operating system, and the 30 analyst diligence process.
- **Lab section** with seven verified side projects: Reading Shelf, Gapminder Dash app, Superstore Analytics notebook, Proffie saber configs, the live Sushi House AYCE app, the remote work health Tableau dashboards, and the new Omakase recipe dashboard.
- **Omakase recipe dashboard** at `recipe-tool/index.html`: a standalone static cooking tool with ingredient search, pantry selection, ranked recipe cards, photos, missing item counts, servings scaling, favorites, step checkoffs, and one-step-at-a-time cooking mode. Its house scores are curated editorial picks, not live review data. Recipe photos are loaded from Wikimedia Commons with visible credits in the tool.
- **Direct open buttons** where a real usable link exists: "Use the app" opens the Sushi House AYCE dashboard, and "Open tool" opens a local copy of the Reading Shelf or the Omakase recipe dashboard. Nothing is linked unless it actually exists.
- **Life Outside of Work** with snowboarding, road biking, 3D printing, and custom sabers.
- **Deep dive button on all 18 cards.** Each opens a clean white paper modal with the full breakdown: the problem, the steps, the numbers, the stack, and honest scope notes.
- **Readable paper cards.** About, Education, Experience, Projects, Lab, stats, logo chips, and Life cards use the same white paper surface as the deep dive dialogs, with dark ink instead of transparent dark panels.

Deep dives close with the X, Escape, or a click on the backdrop. Hover or tap a timeline card for the short version. Filters only affect the Projects section. The spotlight bar sits at the bottom of the page with a Clear button.

Piplup and shark mascots were removed because generated images were unavailable and the originals did not look right. No mascot assets or styles remain.

## Spotlight map

The spotlights were tightened so a key only lights up copy that truly belongs to it. Text tagged `neutral` is treated as deliberately irrelevant: it dims under every real spotlight and is never clickable.

| Key | What lights up |
|---|---|
| `bofa` | Hero role line, logo chip, BofA experience identity, BofA M&A identity. No later About copy, Career Command Center, Reading Shelf, or Remote Work dashboards. |
| `binghamton` | Hero subtitle, logo chip, About intro, education card, Binghamton-named experience identities, campus project cards, Gapminder, Superstore, Proffie saber configs, Sushi House AYCE, and the Binghamton club chips. |
| `bvc` | Logo chip, Venture Capital Fund experience identity, 30 analyst diligence project. No About copy, Reading Shelf, Remote Work dashboards, or Life items. |
| `bres` | Logo chip and the exact phrase **300 member real estate society** in About. Nothing else in About, no projects, no Life items. |
| `bif` | Logo chip and Investment Fund experience identity only. No About, projects, Reading Shelf, Remote Work dashboards, or Life items. |
| `rogo` | Logo chip, toolkit chip, the exact phrase **At BofA that was a Rogo AI workflow that ran unattended in 30 to 60 minute cycles.** in About, and the matching phrase plus tag on the Rogo card. Nothing after that wording. |
| `python` | Logo chip, toolkit chip, Gapminder, Superstore, and Sushi House AYCE. Nothing in About and nothing in Life. |
| `case` | Logo chip and the $5.9B acquisition case study. Nothing in About, Career Command Center, side projects, or Life. |
| `proffie` | Logo chip and the exact phrase **tinker with Proffie saber configs** in About. No snowboarding, road biking, 3D printing, Career Command Center, Reading Shelf, or Remote Work dashboards. |
| `opencode` | Logo chip and the Luke Cha Portfolio Site card, including its deep dive story about how the site was made. |

## Performance

The page is built to stay light on startup and while the game runs:

- Scripts load with `defer`, so they never block HTML parsing.
- The headshot is a 1400x2100 JPEG at quality 80, about 143 KB, down from the 1.9 MB original portrait.
- The starfield caches its glow sprites and nebula once, draws with `drawImage` instead of per-star `shadowBlur` and fresh radial gradients, caps at about 30fps, and stops entirely while the tab is hidden. Star and mote counts are capped regardless of screen size.
- The game runs a single animation loop instead of two. Held fire, target movement, and the clock share it, and the clock pauses when the tab is hidden.
- Targets and the crosshair move with composited `transform` writes only. There are no `left`/`top` writes per frame, so moving objects never trigger layout.
- HUD text is only rewritten when it changes. A burst or spray refreshes it once per pull instead of once per bolt, and the clock writes only ten times per second.
- Active laser bolts are capped with a shorter fade, and a five-bolt spray creates one muzzle flash and spark instead of five.
- Hit sparks render on one canvas at CSS-pixel resolution as sharp stroked streaks with white-hot cores. There are no gradients, glow sprites, or DOM nodes per burst, and the particle count is capped at 120. The loop stops when the last spark fades.
- The ultimate reuses the same laser and hit path, adds no extra canvas, and auto-fires on the shared game loop. The clock and the ultimate timer both pause when the tab is hidden.
- The dogfight ships, paired bolts, streaks, and their SVG assets were removed entirely, so nothing extra animates behind the shooter. Expensive `backdrop-filter` and `drop-shadow` effects were removed too.
- With `prefers-reduced-motion: reduce`, CSS animations stop and the starfield renders a single static frame.

## Files

| File | Job |
|---|---|
| `index.html` | All page content, dialog markup, spotlight attributes, and 18 detail templates |
| `style.css` | Visual system, readable paper surfaces, spotlight states, headshot and button styles, responsive rules |
| `intro.css` | Intro overlay, HUD, ultimate button, progress bar, targets, player lasers, fireworks canvas, weapon tips, toast, retry panel |
| `intro.js` | Weapon progression, per-weapon tips, laser drawing, sharp hit sparks, golden target, ultimate auto-fire, scoring, timing, unlock |
| `galaxy.js` | Starfield, randomization, motes, shooting stars, nebula glows |
| `script.js` | Project filters, tap-to-expand timeline, deep dive modal, neutral-safe spotlight, email copy fallback |
| `reading-shelf.html` | Local copy of the usable Reading Shelf tool |
| `recipe-tool/index.html` | Omakase recipe dashboard page with pantry, results, recipe dialog, help, and photo credits |
| `recipe-tool/styles.css` | Japanese menu styled visual system for the recipe dashboard |
| `recipe-tool/app.js` | Twelve curated recipes, ranking logic, localStorage state, servings scaling, and cooking mode |
| `.nojekyll` | Empty marker so GitHub Pages serves the static files as-is |
| `assets/headshot.jpg` | Original portrait headshot from `Downloads/cha.luke.jpg`, restored at your request |
| `assets/hero-art.svg` | Abstract hero artwork, kept as a reusable asset |
| `assets/life-snowboard.svg`, `life-bike.svg`, `life-3d.svg`, `life-saber.svg` | Life illustrations |
| `assets/logo-bofa.svg`, `logo-python.svg` | Real marks from Simple Icons |
| `assets/logo-binghamton.svg`, `logo-bvc.svg`, `logo-bres.svg`, `logo-bif.svg`, `logo-rogo.svg`, `logo-proffie.svg`, `logo-case.svg` | Custom monogram marks |
| `assets/logo-opencode.svg` | Custom OpenCode mark for the new spotlight key |
| `assets/logo-linkedin.svg` | Contact mark |

## About the artwork

Photo generation was unavailable, so image generation for the mascots failed and they were removed. The dogfight ships were also removed from the intro, and their SVG files are gone. Brand marks from Simple Icons are the only locally fetched icons. The rest are custom SVGs drawn locally, so nothing loads from a CDN when the page runs.

The headshot is the original portrait from `Downloads/cha.luke.jpg`, restored because you preferred it to the square replacement. It is converted to `assets/headshot.jpg` at 1400x2100, quality 80, about 143 KB. The hero uses `object-position: 50% 18%` to keep the face visible in the 4:3 panel on desktop and mobile. There is no badge or text over the face.

To swap in other photos later, drop your files in `assets/` and change the `src` in `index.html`:

- `assets/headshot.jpg` on the `.hero-art .headshot-img` line
- `assets/life-snowboard.svg` in the first `.life-card`
- `assets/life-bike.svg` in the second `.life-card`
- `assets/life-3d.svg` in the third `.life-card`
- `assets/life-saber.svg` in the fourth `.life-card`

## Where the facts come from

Every word and number traces to a real file, artifact, or live page. Nothing is invented. The BofA role keeps the investment banking summer intern plus return offer framing from your CV, even though LinkedIn says incoming analyst. The page says intern, not new grad, since graduation is May 2027.

| Deep dive | Source |
|---|---|
| Experience, awards, GPA, skills, hobbies | `career-ops/cv.md` |
| Email and LinkedIn | `career-ops/config/profile.yml` |
| Headshot | Original portrait photo in `Downloads/cha.luke.jpg`, restored at your request |
| $5.9B case study | `cv.md`, labelled a **hypothetical case study**, not a live deal |
| Reading Shelf | `career-ops/data/reading.md` and `career-ops/output/reading-shelf.html`, copied into this folder |
| Gapminder Dash app | `Downloads/MIS ALL/dashboard_preview.py` |
| Superstore Analytics notebook | `Downloads/old MIS/Luke_Cha_Homework2.ipynb` and `.html` |
| Proffie saber configs | `OneDrive/Desktop/ALL LIGHTSABER FILES/`, preset and config folders |
| Sushi House AYCE | Live Plotly Dash app at `https://sushi-value-dashboard.onrender.com/` |
| Remote work health dashboards | `Downloads/Combined_v7_LC.twbx`, five Tableau dashboards, MIS480C coursework |
| Career Command Center | `Career-Plan/career-plan.xlsx` and the daily scripts |
| Luke Cha Portfolio Site | Built in this workspace with OpenCode as the coding assistant, using only HTML, CSS, JavaScript, and Canvas |
| Omakase Recipe Dashboard | Built in this workspace with OpenCode as the coding assistant. Recipe data and house scores are curated here. Photos come from Wikimedia Commons with source links in the tool. |

Sushi values, restaurant COGS, and nutrition are labelled estimates from the supplied dataset. The Tableau workbook is labelled coursework and stays local, not published research. MIS work is labelled coursework, not a solo production product. The saber section claims configuration and customization, not from-scratch hardware design or authorship of third party sound fonts. Third party fonts and styles credit their creators in the original readme files.

## Deliberately left out

- Links to internal or local-only artifacts such as the Career Command Center workbook, the Rogo workflow, the MIS notebooks, the saber config folders, and the Tableau workbook. There is no public URL for them, so their cards use the full breakdown instead of a fake link.
- Phone number and home town. Email and LinkedIn are enough on a public page.
- A resume PDF. Every PDF in `career-ops/output/resumes` is tailored to a specific application. Add one here and link it when you have a clean general version.
- Anything from `data/people.md`, application statuses, rejection notes, salary estimates, or the internal gap analysis. That stays private.
- Invented social or project URLs. The only project URLs on the page are the live Sushi app and local tools that are actually included in this folder. The GitHub link is the real repo you created for this portfolio.

## Edit things

- Visible copy: `index.html`
- Deep dive content: the `<template id="detail-...">` blocks at the bottom of `index.html`. Match the `data-detail` value on the button to `detail-<value>`.
- Spotlight members and colors: add `data-hi="key"` to an element and a `key: '#color'` entry in `SPOT_COLORS` inside `script.js`. Use `data-hi="neutral"` for copy that should dim under every spotlight and never become clickable.
- Colors and spacing: `style.css`, under `:root`
- Logos and illustrations: replace the SVG in `assets/` with your own, keeping the filename
- Game difficulty: `intro.js`, the `TOTAL_HITS`, `TIME_LIMIT`, `START_SIZE`, `MIN_SIZE`, and `speed` constants
- Golden target and ultimate: `intro.js`, the `GOLDEN_HIT`, `ULTIMATE_DURATION`, and `ULTIMATE_COOLDOWN` constants. `GOLDEN_HIT` must stay below half of `TOTAL_HITS`.
- Weapons: `intro.js`, the `WEAPONS` array, and the unlock thresholds at 6, 11, 19, and 24 hits. Each weapon's tip lives in `WEAPON_TIPS` in the same order.
- Target words: `intro.js`, the `labels` array
- Filters, spotlight clicks, and email copy: `script.js`

## Publish

You already created the user site repo: `BlueTempestRose/BlueTempestRose.github.io`. The expected public URL is `https://BlueTempestRose.github.io/`.

1. In the empty repo, click the blue **uploading an existing file** link on the Add file screen, or drag this entire folder into the upload area.
2. Upload every file and folder inside `Portfolio`, including `assets/`, `reading-shelf.html`, `recipe-tool/`, and the hidden `.nojekyll` file. Do not upload the `Portfolio` folder itself as a subfolder.
3. Commit with the message `Publish portfolio`.
4. In the repo, open **Settings**, scroll to **Pages**, set Source to **Deploy from a branch**, choose branch `main` and folder `/ (root)`, then click **Save**.
5. Wait a minute or two, then open `https://BlueTempestRose.github.io/`. If it is still blank, hard refresh once.
6. Add that real URL to your LinkedIn profile and any application materials where a portfolio link is useful.

## Check before publishing

- Confirm `assets/headshot.jpg` is the headshot you want public. It is currently the original portrait you asked to restore.
- Confirm the `mailto` link and the Copy email button both work on the live URL.
- Click all ten logos once and confirm the spotlight map above matches what you expect.
- Open all 18 deep dives once and check the wording still matches what you want to say.
- Test all open buttons: the Sushi app, the local Reading Shelf, and the Omakase recipe dashboard.
- In Omakase, select a few ingredients, confirm ranked cards change, open a recipe, change servings, start cooking mode, save a favorite, and open Photo credits.
- Check the page at a narrow phone width. The hero, buttons, HUD, and progress bar should not overflow.
- Check `recipe-tool/index.html` at 390px width. The pantry, cards, dialog, and cooking mode should not overflow. Remote Commons photos require internet access.
- Change the 2026 footer year when the year changes.
- Confirm you are happy with the return offer being public. It is on your CV, so it is assumed fine here.
- Confirm you want the Binghamton GPA and honors public. Same reason: they are on your CV.
# Luke Cha | Portfolio

A static personal site, reverse engineered from [Nichole Lin's portfolio](https://mystic1412.github.io/Portfolio/). Same core mechanics, rebuilt with a brighter visual system, a fast weapon-upgrade intro game, a click-to-highlight system, a confirmed headshot, direct project buttons, full deep dives behind every card, a new project card for the site itself, and a separate Japanese menu styled recipe dashboard.

## Open it

Double-click `index.html`. No build, no install, no server required. The same files can be uploaded as-is to GitHub Pages.

The intro is a timed shooter. Hit 36 targets in 60 seconds. Three targets move at once, and each hit makes the remaining targets slightly smaller and faster, with a gentler ramp so the longer round stays fair. Misses cost accuracy. Time out and you get a Retry button. Skip Intro or Escape always works.

Your weapon upgrades as you land hits, and every shot draws a visible laser from the bottom-center gun to the exact point you aimed at:

| Hits | Weapon | Fire rate | Behavior |
|---|---|---|---|
| 0 | PULSE PISTOL | 4.0/s | Single shot |
| 6 | TRI-BURST | 6.4/s | Three-round burst with slight spread |
| 11 | ARC SMG | 10.5/s | Click and hold for rapid fire |
| 19 | RAIL LANCE | 1.2/s | Thick beam with a larger hit radius |
| 24 | NOVA STORM | 8.3/s | Hold to spray five bolts per burst |

The HUD shows time, hits, shots, accuracy, weapon, and rate of fire. A full-width progress bar sits directly under it with a larger filled track and a `x / 36 TARGETS` readout, so it is easy to see how close you are to finishing. The rate of fire readout is hidden on narrow screens so the weapon name stays readable. One on-screen tip sits under the objective and changes with the equipped gun. It only shows the tip for the weapon you are holding. The RAIL LANCE runs from hit 19 to 23, so the round ends with a longer NOVA STORM finale from hit 24 through 35.

Hits burst into short, sharp individual sparks drawn as solid color streaks with tiny white-hot heads. There are no radial gradients or soft glow sprites, so each spark reads as a crisp little piece instead of a blurry light.

One golden `ULT` target appears at hit 8 in the first half of the round. Hit it once to charge a one-use ultimate, then press the gold **Deploy Ultimate** button for 3.2 seconds of auto-firing gold lasers that snap to the nearest target. The HUD switches to `OVERDRIVE` while it runs and returns to the normal weapon when it ends. The dogfight ships, paired bolts, and streaks were removed from the intro. Nothing animates behind the game, and the starfield pauses while the intro covers it, so the shooter stays smooth.

## What is on the page

- **Hero headshot** using the original portrait photo from `Downloads/cha.luke.jpg`, restored at your request. It is saved as `assets/headshot.jpg` with no text over the face. The page title and hero role line lead with the Bank of America investment banking internship. There is no new grad claim, since graduation is May 2027.
- **Email actions** with a prefilled `mailto` subject and body, plus a **Copy email** button. The copy button uses the Clipboard API when available and falls back to a copied text field on older or insecure contexts. It then gives short feedback and resets.
- **Logo wall** of ten keys: Bank of America, Binghamton, Venture Capital Fund, Real Estate Society, Investment Fund, Rogo AI, Python, Valuation, Proffie / NeoPixel, and OpenCode. Click one to light up only its real matches everywhere else. The rest dims until you clear the spotlight. The new OpenCode key is magenta and highlights the new portfolio-site card, which is the most recent thing built here.
- **Five experience cards** with brand marks: BofA FIG, Venture Capital Fund, Real Estate Society, Investment Fund, and the BofA M&A competition. Brand marks are clickable for the same spotlight.
- **Six project cards**: the new Luke Cha Portfolio Site, the $5.9B case study, Rogo workflow, Career Command Center, 300 member operating system, and the 30 analyst diligence process.
- **Lab section** with seven verified side projects: Reading Shelf, Gapminder Dash app, Superstore Analytics notebook, Proffie saber configs, the live Sushi House AYCE app, the remote work health Tableau dashboards, and the new Omakase recipe dashboard.
- **Omakase recipe dashboard** at `recipe-tool/index.html`: a standalone static cooking tool with ingredient search, pantry selection, ranked recipe cards, photos, missing item counts, servings scaling, favorites, step checkoffs, and one-step-at-a-time cooking mode. Its house scores are curated editorial picks, not live review data. Recipe photos are loaded from Wikimedia Commons with visible credits in the tool.
- **Direct open buttons** where a real usable link exists: "Use the app" opens the Sushi House AYCE dashboard, and "Open tool" opens a local copy of the Reading Shelf or the Omakase recipe dashboard. Nothing is linked unless it actually exists.
- **Life Outside of Work** with snowboarding, road biking, 3D printing, and custom sabers.
- **Deep dive button on all 18 cards.** Each opens a clean white paper modal with the full breakdown: the problem, the steps, the numbers, the stack, and honest scope notes.
- **Readable paper cards.** About, Education, Experience, Projects, Lab, stats, logo chips, and Life cards use the same white paper surface as the deep dive dialogs, with dark ink instead of transparent dark panels.

Deep dives close with the X, Escape, or a click on the backdrop. Hover or tap a timeline card for the short version. Filters only affect the Projects section. The spotlight bar sits at the bottom of the page with a Clear button.

Piplup and shark mascots were removed because generated images were unavailable and the originals did not look right. No mascot assets or styles remain.

## Spotlight map

The spotlights were tightened so a key only lights up copy that truly belongs to it. Text tagged `neutral` is treated as deliberately irrelevant: it dims under every real spotlight and is never clickable.

| Key | What lights up |
|---|---|
| `bofa` | Hero role line, logo chip, BofA experience identity, BofA M&A identity. No later About copy, Career Command Center, Reading Shelf, or Remote Work dashboards. |
| `binghamton` | Hero subtitle, logo chip, About intro, education card, Binghamton-named experience identities, campus project cards, Gapminder, Superstore, Proffie saber configs, Sushi House AYCE, and the Binghamton club chips. |
| `bvc` | Logo chip, Venture Capital Fund experience identity, 30 analyst diligence project. No About copy, Reading Shelf, Remote Work dashboards, or Life items. |
| `bres` | Logo chip and the exact phrase **300 member real estate society** in About. Nothing else in About, no projects, no Life items. |
| `bif` | Logo chip and Investment Fund experience identity only. No About, projects, Reading Shelf, Remote Work dashboards, or Life items. |
| `rogo` | Logo chip, toolkit chip, the exact phrase **At BofA that was a Rogo AI workflow that ran unattended in 30 to 60 minute cycles.** in About, and the matching phrase plus tag on the Rogo card. Nothing after that wording. |
| `python` | Logo chip, toolkit chip, Gapminder, Superstore, and Sushi House AYCE. Nothing in About and nothing in Life. |
| `case` | Logo chip and the $5.9B acquisition case study. Nothing in About, Career Command Center, side projects, or Life. |
| `proffie` | Logo chip and the exact phrase **tinker with Proffie saber configs** in About. No snowboarding, road biking, 3D printing, Career Command Center, Reading Shelf, or Remote Work dashboards. |
| `opencode` | Logo chip and the Luke Cha Portfolio Site card, including its deep dive story about how the site was made. |

## Performance

The page is built to stay light on startup and while the game runs:

- Scripts load with `defer`, so they never block HTML parsing.
- The headshot is a 1400x2100 JPEG at quality 80, about 143 KB, down from the 1.9 MB original portrait.
- The starfield caches its glow sprites and nebula once, draws with `drawImage` instead of per-star `shadowBlur` and fresh radial gradients, caps at about 30fps, and stops entirely while the tab is hidden. Star and mote counts are capped regardless of screen size.
- The game runs a single animation loop instead of two. Held fire, target movement, and the clock share it, and the clock pauses when the tab is hidden.
- Targets and the crosshair move with composited `transform` writes only. There are no `left`/`top` writes per frame, so moving objects never trigger layout.
- HUD text is only rewritten when it changes. A burst or spray refreshes it once per pull instead of once per bolt, and the clock writes only ten times per second.
- Active laser bolts are capped with a shorter fade, and a five-bolt spray creates one muzzle flash and spark instead of five.
- Hit sparks render on one canvas at CSS-pixel resolution as sharp stroked streaks with white-hot cores. There are no gradients, glow sprites, or DOM nodes per burst, and the particle count is capped at 120. The loop stops when the last spark fades.
- The ultimate reuses the same laser and hit path, adds no extra canvas, and auto-fires on the shared game loop. The clock and the ultimate timer both pause when the tab is hidden.
- The dogfight ships, paired bolts, streaks, and their SVG assets were removed entirely, so nothing extra animates behind the shooter. Expensive `backdrop-filter` and `drop-shadow` effects were removed too.
- With `prefers-reduced-motion: reduce`, CSS animations stop and the starfield renders a single static frame.

## Files

| File | Job |
|---|---|
| `index.html` | All page content, dialog markup, spotlight attributes, and 18 detail templates |
| `style.css` | Visual system, readable paper surfaces, spotlight states, headshot and button styles, responsive rules |
| `intro.css` | Intro overlay, HUD, ultimate button, progress bar, targets, player lasers, fireworks canvas, weapon tips, toast, retry panel |
| `intro.js` | Weapon progression, per-weapon tips, laser drawing, sharp hit sparks, golden target, ultimate auto-fire, scoring, timing, unlock |
| `galaxy.js` | Starfield, randomization, motes, shooting stars, nebula glows |
| `script.js` | Project filters, tap-to-expand timeline, deep dive modal, neutral-safe spotlight, email copy fallback |
| `reading-shelf.html` | Local copy of the usable Reading Shelf tool |
| `recipe-tool/index.html` | Omakase recipe dashboard page with pantry, results, recipe dialog, help, and photo credits |
| `recipe-tool/styles.css` | Japanese menu styled visual system for the recipe dashboard |
| `recipe-tool/app.js` | Twelve curated recipes, ranking logic, localStorage state, servings scaling, and cooking mode |
| `.nojekyll` | Empty marker so GitHub Pages serves the static files as-is |
| `assets/headshot.jpg` | Original portrait headshot from `Downloads/cha.luke.jpg`, restored at your request |
| `assets/hero-art.svg` | Abstract hero artwork, kept as a reusable asset |
| `assets/life-snowboard.svg`, `life-bike.svg`, `life-3d.svg`, `life-saber.svg` | Life illustrations |
| `assets/logo-bofa.svg`, `logo-python.svg` | Real marks from Simple Icons |
| `assets/logo-binghamton.svg`, `logo-bvc.svg`, `logo-bres.svg`, `logo-bif.svg`, `logo-rogo.svg`, `logo-proffie.svg`, `logo-case.svg` | Custom monogram marks |
| `assets/logo-opencode.svg` | Custom OpenCode mark for the new spotlight key |
| `assets/logo-linkedin.svg` | Contact mark |

## About the artwork

Photo generation was unavailable, so image generation for the mascots failed and they were removed. The dogfight ships were also removed from the intro, and their SVG files are gone. Brand marks from Simple Icons are the only locally fetched icons. The rest are custom SVGs drawn locally, so nothing loads from a CDN when the page runs.

The headshot is the original portrait from `Downloads/cha.luke.jpg`, restored because you preferred it to the square replacement. It is converted to `assets/headshot.jpg` at 1400x2100, quality 80, about 143 KB. The hero uses `object-position: 50% 18%` to keep the face visible in the 4:3 panel on desktop and mobile. There is no badge or text over the face.

To swap in other photos later, drop your files in `assets/` and change the `src` in `index.html`:

- `assets/headshot.jpg` on the `.hero-art .headshot-img` line
- `assets/life-snowboard.svg` in the first `.life-card`
- `assets/life-bike.svg` in the second `.life-card`
- `assets/life-3d.svg` in the third `.life-card`
- `assets/life-saber.svg` in the fourth `.life-card`

## Where the facts come from

Every word and number traces to a real file, artifact, or live page. Nothing is invented. The BofA role keeps the investment banking summer intern plus return offer framing from your CV, even though LinkedIn says incoming analyst. The page says intern, not new grad, since graduation is May 2027.

| Deep dive | Source |
|---|---|
| Experience, awards, GPA, skills, hobbies | `career-ops/cv.md` |
| Email and LinkedIn | `career-ops/config/profile.yml` |
| Headshot | Original portrait photo in `Downloads/cha.luke.jpg`, restored at your request |
| $5.9B case study | `cv.md`, labelled a **hypothetical case study**, not a live deal |
| Reading Shelf | `career-ops/data/reading.md` and `career-ops/output/reading-shelf.html`, copied into this folder |
| Gapminder Dash app | `Downloads/MIS ALL/dashboard_preview.py` |
| Superstore Analytics notebook | `Downloads/old MIS/Luke_Cha_Homework2.ipynb` and `.html` |
| Proffie saber configs | `OneDrive/Desktop/ALL LIGHTSABER FILES/`, preset and config folders |
| Sushi House AYCE | Live Plotly Dash app at `https://sushi-value-dashboard.onrender.com/` |
| Remote work health dashboards | `Downloads/Combined_v7_LC.twbx`, five Tableau dashboards, MIS480C coursework |
| Career Command Center | `Career-Plan/career-plan.xlsx` and the daily scripts |
| Luke Cha Portfolio Site | Built in this workspace with OpenCode as the coding assistant, using only HTML, CSS, JavaScript, and Canvas |
| Omakase Recipe Dashboard | Built in this workspace with OpenCode as the coding assistant. Recipe data and house scores are curated here. Photos come from Wikimedia Commons with source links in the tool. |

Sushi values, restaurant COGS, and nutrition are labelled estimates from the supplied dataset. The Tableau workbook is labelled coursework and stays local, not published research. MIS work is labelled coursework, not a solo production product. The saber section claims configuration and customization, not from-scratch hardware design or authorship of third party sound fonts. Third party fonts and styles credit their creators in the original readme files.

## Deliberately left out

- Links to internal or local-only artifacts such as the Career Command Center workbook, the Rogo workflow, the MIS notebooks, the saber config folders, and the Tableau workbook. There is no public URL for them, so their cards use the full breakdown instead of a fake link.
- Phone number and home town. Email and LinkedIn are enough on a public page.
- A resume PDF. Every PDF in `career-ops/output/resumes` is tailored to a specific application. Add one here and link it when you have a clean general version.
- Anything from `data/people.md`, application statuses, rejection notes, salary estimates, or the internal gap analysis. That stays private.
- Invented social or project URLs. The only project URLs on the page are the live Sushi app and local tools that are actually included in this folder. The GitHub link is the real repo you created for this portfolio.

## Edit things

- Visible copy: `index.html`
- Deep dive content: the `<template id="detail-...">` blocks at the bottom of `index.html`. Match the `data-detail` value on the button to `detail-<value>`.
- Spotlight members and colors: add `data-hi="key"` to an element and a `key: '#color'` entry in `SPOT_COLORS` inside `script.js`. Use `data-hi="neutral"` for copy that should dim under every spotlight and never become clickable.
- Colors and spacing: `style.css`, under `:root`
- Logos and illustrations: replace the SVG in `assets/` with your own, keeping the filename
- Game difficulty: `intro.js`, the `TOTAL_HITS`, `TIME_LIMIT`, `START_SIZE`, `MIN_SIZE`, and `speed` constants
- Golden target and ultimate: `intro.js`, the `GOLDEN_HIT`, `ULTIMATE_DURATION`, and `ULTIMATE_COOLDOWN` constants. `GOLDEN_HIT` must stay below half of `TOTAL_HITS`.
- Weapons: `intro.js`, the `WEAPONS` array, and the unlock thresholds at 6, 11, 19, and 24 hits. Each weapon's tip lives in `WEAPON_TIPS` in the same order.
- Target words: `intro.js`, the `labels` array
- Filters, spotlight clicks, and email copy: `script.js`

## Publish

You already created the user site repo: `BlueTempestRose/BlueTempestRose.github.io`. The expected public URL is `https://BlueTempestRose.github.io/`.

1. In the empty repo, click the blue **uploading an existing file** link on the Add file screen, or drag this entire folder into the upload area.
2. Upload every file and folder inside `Portfolio`, including `assets/`, `reading-shelf.html`, `recipe-tool/`, and the hidden `.nojekyll` file. Do not upload the `Portfolio` folder itself as a subfolder.
3. Commit with the message `Publish portfolio`.
4. In the repo, open **Settings**, scroll to **Pages**, set Source to **Deploy from a branch**, choose branch `main` and folder `/ (root)`, then click **Save**.
5. Wait a minute or two, then open `https://BlueTempestRose.github.io/`. If it is still blank, hard refresh once.
6. Add that real URL to your LinkedIn profile and any application materials where a portfolio link is useful.

## Check before publishing

- Confirm `assets/headshot.jpg` is the headshot you want public. It is currently the original portrait you asked to restore.
- Confirm the `mailto` link and the Copy email button both work on the live URL.
- Click all ten logos once and confirm the spotlight map above matches what you expect.
- Open all 18 deep dives once and check the wording still matches what you want to say.
- Test all open buttons: the Sushi app, the local Reading Shelf, and the Omakase recipe dashboard.
- In Omakase, select a few ingredients, confirm ranked cards change, open a recipe, change servings, start cooking mode, save a favorite, and open Photo credits.
- Check the page at a narrow phone width. The hero, buttons, HUD, and progress bar should not overflow.
- Check `recipe-tool/index.html` at 390px width. The pantry, cards, dialog, and cooking mode should not overflow. Remote Commons photos require internet access.
- Change the 2026 footer year when the year changes.
- Confirm you are happy with the return offer being public. It is on your CV, so it is assumed fine here.
- Confirm you want the Binghamton GPA and honors public. Same reason: they are on your CV.
# Luke Cha | Portfolio

A static personal site, reverse engineered from [Nichole Lin's portfolio](https://mystic1412.github.io/Portfolio/). Same core mechanics, rebuilt with a brighter visual system, a fast weapon-upgrade intro game, a click-to-highlight system, a real headshot, direct project buttons, and full deep dives behind every card.
