# Luke Cha | Portfolio

A static personal site, reverse engineered from [Nichole Lin's portfolio](https://mystic1412.github.io/Portfolio/). Same core mechanics, rebuilt with a brighter visual system, a fast weapon-upgrade intro game, a click-to-highlight system, a real headshot, direct project buttons, and full deep dives behind every card.

## Open it

Double-click `index.html`. No build, no install, no server required.

The intro is a timed shooter. Hit 36 targets in 60 seconds. Three targets move at once, and each hit makes the remaining targets slightly smaller and faster, with a gentler ramp so the longer round stays fair. Misses cost accuracy. Time out and you get a Retry button. Skip Intro or Escape always works.

Your weapon upgrades as you land hits, and every shot draws a visible laser from the bottom-center gun to the exact point you aimed at:

| Hits | Weapon | Fire rate | Behavior |
|---|---|---|---|
| 0 | PULSE PISTOL | 4.0/s | Single shot |
| 6 | TRI-BURST | 6.4/s | Three-round burst with slight spread |
| 11 | ARC SMG | 10.5/s | Click and hold for rapid fire |
| 19 | RAIL LANCE | 1.2/s | Thick beam with a larger hit radius |
| 24 | NOVA STORM | 8.3/s | Hold to spray five bolts per burst, pure mayhem |

The HUD shows time, hits, shots, accuracy, weapon, and rate of fire. A full-width progress bar sits directly under it with a larger filled track and a `x / 36 TARGETS` readout, so it is easy to see how close you are to finishing. The rate of fire readout is hidden on narrow screens so the weapon name stays readable. A single on-screen tip sits under the objective and changes with the equipped gun, colored to match its laser. It only shows the tip for the weapon you are holding: a click reminder for the PULSE PISTOL, leading the target for TRI-BURST, hold-to-fire for the ARC SMG, making heavy shots count with the RAIL LANCE, and holding to spray the NOVA STORM. Every weapon stage is longer now, with more shots per run. The RAIL LANCE runs from hit 19 to 23, so the round ends with a longer NOVA STORM finale from hit 24 through 35.

Hits burst into short, sharp individual sparks drawn as solid color streaks with tiny white-hot heads. There are no radial gradients or soft glow sprites, so each spark reads as a crisp little piece instead of a blurry light.

One golden `ULT` target appears at hit 8 in the first half of the round. Hit it once to charge a one-use ultimate, then press the gold **Deploy Ultimate** button for 3.2 seconds of auto-firing gold lasers that snap to the nearest target. The HUD switches to `OVERDRIVE` while it runs and returns to the normal weapon when it ends. The dogfight ships, paired bolts, and streaks were removed from the intro. Nothing animates behind the game, and the starfield pauses while the intro covers it, so the shooter stays smooth.

## What is on the page

- **Hero headshot** using the local `cha.luke.jpg` file, framed with the existing badge. The page title and hero role line lead with the Bank of America investment banking internship. There is no new grad claim, since graduation is May 2027.
- **Logo wall** of organizations and tools: Bank of America, Binghamton, the three student funds and the society, Rogo AI, Python, valuation, and Proffie / NeoPixel. Click any logo to light up every matching part of the site in its own color. The rest dims until you clear the spotlight. Binghamton lights up the education card, the Binghamton-named experience cards, the campus project cards, the hero subtitle, the About intro, and the Binghamton club chips in Life. Bank of America lights up the hero role line, the BofA experience card, the M&A competition card, and its logo.
- **Five experience cards** with brand marks: BofA FIG, Venture Capital Fund, Real Estate Society, Investment Fund, and the BofA M&A competition. Brand marks are clickable for the same spotlight.
- **Five project cards**: the $5.9B case study, Rogo workflow, Career Command Center, 300 member operating system, and the 30 analyst diligence process.
- **Lab section** with six verified side projects: Reading Shelf, Gapminder Dash app, Superstore Analytics notebook, Proffie saber configs, the live Sushi House AYCE app, and the remote work health Tableau dashboards.
- **Direct open buttons** where a real usable link exists: "Use the app" opens the Sushi House AYCE dashboard, and "Open tool" opens a local copy of the Reading Shelf. Nothing is linked unless it actually exists.
- **Life section** with snowboarding, road biking, 3D printing, custom sabers, and hobby chips from LinkedIn including Jiu Jitsu, DECA, Robotics, Science Olympiad, American Cancer Society, and Management Consulting Group.
- **Deep dive button on all 16 cards.** Each opens a clean white "paper" modal with the full breakdown: the problem, the steps, the numbers, the stack, and honest scope notes.
- **Readable paper cards.** About, Education, Experience, Projects, stats, logo chips, and Life chips use the same white paper surface as the deep dive dialogs, with dark ink instead of transparent dark panels, so the explanation text is easy to read. The About paragraph, the Binghamton School of Management card, and the Bank of America role card are all white with dark text.
- **Readable ledes and details.** The two dark-background section ledes, the projects note, and the "small things I built" line use bright white, heavier text. Coursework and Dean's List details on the white education card use dark ink, while deep dive dialog ledes stay dark on their white paper surface.

Deep dives close with the X, Escape, or a click on the backdrop. Hover or tap a timeline card for the short version. Filters only affect the Projects section. The spotlight bar sits at the bottom of the page with a Clear button.

Piplup and shark mascots were removed because generated images were unavailable and the originals did not look right. No mascot assets or styles remain.

## Performance

The page is built to stay light on startup and while the game runs:

- Scripts load with `defer`, so they never block HTML parsing.
- The headshot is resized to 1400x2100 and saved at quality 80, about 143 KB instead of the original 1.9 MB.
- The starfield caches its glow sprites and nebula once, draws with `drawImage` instead of per-star `shadowBlur` and fresh radial gradients, caps at about 30fps, and stops entirely while the tab is hidden. Star and mote counts are capped regardless of screen size.
- The game runs a single animation loop instead of two. Held fire, target movement, and the clock share it, and the clock pauses when the tab is hidden.
- Targets and the crosshair move with composited `transform` writes only. There are no `left`/`top` writes per frame, so moving objects never trigger layout.
- HUD text is only rewritten when it changes. A burst or spray refreshes it once per pull instead of once per bolt, and the clock writes only ten times per second.
- Active laser bolts are capped at 10 with a shorter 0.19s fade, and a five-bolt spray creates one muzzle flash and spark instead of five.
- Hit sparks render on one canvas at CSS-pixel resolution as sharp stroked streaks with white-hot cores. There are no gradients, glow sprites, or DOM nodes per burst, and the particle count is capped at 120. The loop stops when the last spark fades.
- The ultimate reuses the same laser and hit path, adds no extra canvas, and auto-fires on the shared game loop. The clock and the ultimate timer both pause when the tab is hidden.
- The dogfight ships, paired bolts, streaks, and their SVG assets were removed entirely, so nothing extra animates behind the shooter. Expensive `backdrop-filter` and `drop-shadow` effects were removed too.
- With `prefers-reduced-motion: reduce`, CSS animations stop and the starfield renders a single static frame.

## Files

| File | Job |
|---|---|
| `index.html` | All page content, dialog markup, spotlight attributes, and 16 detail templates |
| `style.css` | Visual system, readable paper surfaces for cards and dialogs, spotlight states, headshot and button styles, responsive rules |
| `intro.css` | Intro overlay, HUD, ultimate button, progress bar, targets, player lasers, fireworks canvas, weapon tips, toast, retry panel |
| `intro.js` | Weapon progression, per-weapon tips, laser drawing, sharp hit sparks, golden target, ultimate auto-fire, scoring, timing, unlock |
| `galaxy.js` | Brighter starfield, randomization, motes, shooting stars, nebula glows |
| `script.js` | Project filters, tap-to-expand timeline, deep dive modal, organization spotlight |
| `reading-shelf.html` | Local copy of the usable Reading Shelf tool |
| `assets/headshot.jpg` | Local headshot copied from `Downloads/cha.luke.jpg` |
| `assets/hero-art.svg` | Abstract hero artwork, kept as a reusable asset |
| `assets/life-snowboard.svg`, `life-bike.svg`, `life-3d.svg`, `life-saber.svg` | Life illustrations |
| `assets/logo-bofa.svg`, `logo-python.svg` | Real marks from Simple Icons |
| `assets/logo-binghamton.svg`, `logo-bvc.svg`, `logo-bres.svg`, `logo-bif.svg`, `logo-rogo.svg`, `logo-proffie.svg`, `logo-case.svg` | Custom monogram marks |
| `assets/logo-linkedin.svg` | Contact mark |

## About the artwork

Photo generation was unavailable, so image generation for the mascots failed and they were removed. The dogfight ships were also removed from the intro, and their SVG files are gone. Brand marks from Simple Icons are the only locally fetched icons. The rest are custom SVGs drawn locally, so nothing loads from a CDN when the page runs.

The headshot is a copy of `Downloads/cha.luke.jpg`, which appears to be the same photo used on LinkedIn. LinkedIn itself is behind a login wall, so the image could not be pulled directly. Confirm this is the intended headshot before publishing, or replace `assets/headshot.jpg` with the file you want and keep the filename.

To swap in other photos later, drop your files in `assets/` and change the `src` in `index.html`:

- `assets/headshot.jpg` on the `.hero-art .headshot-img` line
- `assets/life-snowboard.svg` in the first `.life-card`
- `assets/life-bike.svg` in the second `.life-card`
- `assets/life-3d.svg` in the third `.life-card`
- `assets/life-saber.svg` in the fourth `.life-card`

A square crop with the face near the upper third works best for the headshot. A landscape crop around 3:2 works best for the life cards.

## Where the facts come from

Every word and number traces to a real file, artifact, or live page. Nothing is invented. The BofA role keeps the investment banking summer intern plus return offer framing from your CV, even though LinkedIn says incoming analyst. The page says intern, not new grad, since graduation is May 2027.

| Deep dive | Source |
|---|---|
| Experience, awards, GPA, skills, hobbies | `career-ops/cv.md` |
| Email and LinkedIn | `career-ops/config/profile.yml` |
| Headshot | `Downloads/cha.luke.jpg`, local copy of the LinkedIn-style photo |
| Clubs and interests in Life | LinkedIn profile copy you provided |
| $5.9B case study | `cv.md`, labelled a **hypothetical case study**, not a live deal |
| Reading Shelf | `career-ops/data/reading.md` and `career-ops/output/reading-shelf.html`, copied into this folder |
| Gapminder Dash app | `Downloads/MIS ALL/dashboard_preview.py` |
| Superstore Analytics notebook | `Downloads/old MIS/Luke_Cha_Homework2.ipynb` and `.html` |
| Proffie saber configs | `OneDrive/Desktop/ALL LIGHTSABER FILES/`, preset and config folders |
| Sushi House AYCE | Live Plotly Dash app at `https://sushi-value-dashboard.onrender.com/` |
| Remote work health dashboards | `Downloads/Combined_v7_LC.twbx`, five Tableau dashboards, MIS480C coursework |
| Career Command Center | `Career-Plan/career-plan.xlsx` and the daily scripts |

Sushi values, restaurant COGS, and nutrition are labelled estimates from the supplied dataset. The Tableau workbook is labelled coursework and stays local, not published research. MIS work is labelled coursework, not a solo production product. The saber section claims configuration and customization, not from-scratch hardware design or authorship of third party sound fonts. Third party fonts and styles credit their creators in the original readme files.

## Deliberately left out

- Links to internal or local-only artifacts such as the Career Command Center workbook, the Rogo workflow, the MIS notebooks, the saber config folders, and the Tableau workbook. There is no public URL for them, so their cards use the full breakdown instead of a fake link.
- Phone number and home town. Email and LinkedIn are enough on a public page.
- GitHub. No personal GitHub URL exists in your files, so the button was replaced with a Projects anchor.
- A resume PDF. Every PDF in `career-ops/output/resumes` is tailored to a specific application. Add one here and link it when you have a clean general version.
- Anything from `data/people.md`, application statuses, rejection notes, salary estimates, or the internal gap analysis. That stays private.

## Edit things

- Visible copy: `index.html`
- Deep dive content: the `<template id="detail-...">` blocks at the bottom of `index.html`. Match the `data-detail` value on the button to `detail-<value>`.
- Spotlight members and colors: add `data-hi="key"` to an element and a `key: '#color'` entry in `SPOT_COLORS` inside `script.js`
- Colors and spacing: `style.css`, under `:root`
- Logos and illustrations: replace the SVG in `assets/` with your own, keeping the filename
- Game difficulty: `intro.js`, the `TOTAL_HITS`, `TIME_LIMIT`, `START_SIZE`, `MIN_SIZE`, and `speed` constants
- Golden target and ultimate: `intro.js`, the `GOLDEN_HIT`, `ULTIMATE_DURATION`, and `ULTIMATE_COOLDOWN` constants. `GOLDEN_HIT` must stay below half of `TOTAL_HITS`.
- Weapons: `intro.js`, the `WEAPONS` array, and the `unlock` thresholds at 6, 11, 19, and 24 hits. Each weapon's tip lives in `WEAPON_TIPS` in the same order.
- Target words: `intro.js`, the `labels` array
- Filters: `script.js`

## Publish

1. Make a GitHub repo. For a username site, name it `YOURUSERNAME.github.io`.
2. Upload the contents of this folder to the repo root, including `assets/` and `reading-shelf.html`.
3. Repo Settings > Pages > Source: Deploy from a branch > `main` / root > Save.
4. Your link is `https://YOURUSERNAME.github.io`. For any other repo name it is `https://YOURUSERNAME.github.io/REPONAME`.
5. Add that real URL to `config/profile.yml` as `portfolio_url` and to your LinkedIn profile.

No GitHub account was found in your existing data, so this step is yours.

## Check before publishing

- Confirm `assets/headshot.jpg` is the headshot you want public.
- Change the 2026 footer year when the year changes.
- Confirm you are happy with the return offer being public. It is on your CV, so it is assumed fine here.
- Confirm you want the Binghamton GPA and honors public. Same reason: they are on your CV.
- Open every one of the 16 deep dives once and check the wording still matches what you want to say.
- Click each logo once to confirm the spotlight color and matches look right.
- Test both open buttons: the Sushi app and the local Reading Shelf.
