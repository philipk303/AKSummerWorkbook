# The Hidden Hearts — AK Summer Workbook

A free, interactive 4-month (17-week, 85-day) summer workbook for a rising 6th grader, themed as an original heist/mask academy inspired by the vibe of stylish anime heist games (no copyrighted names, characters, or art — built from scratch so it's safe to host publicly forever).

## What's inside each day
Every "Operation" (day) has 5 auto-tracked Trials:
- **Strategy Trial (Math)** — auto-graded, ramps from 6th-grade ratios/percent/integers through 7th-grade algebra, geometry (circles, cylinders, cones, Pythagorean theorem), statistics, probability, and linear equations
- **Insight Trial (Science)** — auto-graded, covers life science (cells, genetics, ecosystems, body systems), earth/space science, physical science (forces, energy, waves), and the scientific method
- **Calling Card Trial (Writing)** — open-ended reflection (saved locally, self-marked complete)
- **Bond Trial (Empathy & Communication)** — open-ended scenario response covering leadership, conflict resolution, self-advocacy, boundaries, mentorship, and inclusivity
- **Mastermind Trial (Logic)** — riddles, ciphers, deduction, fallacy-spotting, auto-graded

Progress (XP, ranks, completed trials, and everything typed into writing/empathy boxes) is saved in the browser's `localStorage` — nothing is sent anywhere. It's tied to the specific browser/device used.

## Running it locally
Just double-click `index.html` — works directly in any browser, no install needed.

## Hosting for free on GitHub Pages
1. Create a new **public** GitHub repository (e.g. `AKSummerWorkbook`).
2. Upload `index.html`, `style.css`, `app.js`, and the `data/` folder to the repo root.
3. In the repo, go to **Settings → Pages**, set Source to "Deploy from a branch," branch `main`, folder `/ (root)`.
4. GitHub will provide a live URL like `https://<username>.github.io/AKSummerWorkbook/` within a minute or two.

## Editing or extending content
All 85 days live in `data/days.js` as one array (`window.DAYS_DATA`). Copy an existing day object as a template to tweak difficulty or content. No build step — just edit and refresh.

## Adding custom artwork later (optional)
The theme uses only CSS gradients, clip-path shapes, and emoji — by design, so it's free and has zero API dependency. If you want custom AI-generated art later, generate it with a one-time local script and save the files into `/assets`; never put an API key inside `index.html`/`app.js`, since those become public once hosted.
