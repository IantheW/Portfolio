# Development log

## Stage 0 — Technical foundation

Stage 0 finalization used GPT-6.2 Sol with Medium effort.

The repository initially contained only `README.md`. Stage 0 added a minimal English homepage, responsive shared CSS, a deferred JavaScript entry point, and an empty `.nojekyll` file. The README documents local testing and GitHub Pages branch deployment.

Future pages can live at the repository root and share relative asset paths under `/Portfolio/`. An empty inline icon prevents browsers from requesting a missing root favicon.

### Checks performed

- Reviewed the diff and confirmed that only the six intended foundation files were added or updated. The staged diff passed `git diff --cached --check`.
- Confirmed that `.nojekyll` exists and is empty. The shared script passed `node --check assets/js/main.js`.
- Served the checkout with Python and tested `/Portfolio/` in headless Chromium using Playwright at 320 × 640 and 1440 × 900. At both widths, the homepage, CSS, and JavaScript returned HTTP 200. The Siyu Wang heading was visible with its stylesheet applied. There was no horizontal overflow, page error, or failed request.

Live GitHub Pages deployment remains unverified.
