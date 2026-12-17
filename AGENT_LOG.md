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

## Stage 1 — Portfolio architecture and layout

Stage 1 development, preview preparation, and final validation used Codex (GPT-6).

The local checkout initially contained only the original README. Fetched the remote branches and fast-forwarded the clean local `work` branch to the merged Stage 0 revision on `origin/main` (`5f3bc61`).

- Built the homepage with the supplied introduction and four Selected Work cards, the Work index with six confirmed projects, and six project detail pages. The Card Network Risk project is marked In Progress on both listings and its detail page. Project summaries describe their supplied topics.
- Added an About page with sections for personal introduction, education, professional experience, and technical skills. Used the supplied background for the introduction and education. The shared contact footer indicates that contact details are pending.
- Used static HTML for the header, footer, and cards, with shared CSS and directory-relative paths. Project listings use two columns from 48rem and a single column below that breakpoint. Added a keyboard skip link and visible focus indicators. Retained the Stage 0 palette, deferred JavaScript entry point, and `.nojekyll`.
- Updated the README with routes, local testing, and instructions for adding future projects.

### Checks performed

- Tested all nine pages in Chromium with Playwright under `/Portfolio/` at 320 × 640, 390 × 844, 767 × 900, 768 × 900, and 1440 × 900. Reran the checks before finalizing after verifying that the served HTML, CSS, and JavaScript matched the working tree byte for byte. Confirmed the expected project counts, grid columns, and status labels. Observed no horizontal overflow, console warnings or errors, uncaught page errors, or failed requests.
- Activated every internal link at 390 × 844 and 1440 × 900, for 126 activations. Verified skip-link and contact destinations and focus, keyboard project navigation, and navigation with JavaScript disabled.
- Confirmed HTTP 200 for all nine explicit HTML URLs and their relative CSS and JavaScript assets. Ran `git diff --check`, checked whitespace in new HTML, ran `node --check assets/js/main.js`, and confirmed `.nojekyll` is empty.
- Reviewed the staged diff. It contains nine HTML pages, the shared stylesheet, the README, and this log. Preview server files, the screenshot gallery, and test artifacts stayed outside the repository.

### Manual review

Captured and reviewed full-page screenshots of Home, Work, About, and the Card Network Risk detail page with desktop and mobile viewports of 1440 × 900 and 390 × 844. The portfolio owner reviewed the screenshots and accepted the navigation, responsive grids, project-first architecture, About and project detail structures, and provisional visual design. Finalization preserved the approved website files.

Detailed About and project content, contact information, and the two future project selections are pending. Live GitHub Pages verification remains pending deployment.

## Stage 2 — About & Professional Background

Stage 2 implementation and finalization used Codex (GPT-6).

- Fast-forwarded the clean local `work` branch to the merged Stage 1 revision on `origin/main` (`03e437e`).
- Replaced the About placeholders with the approved introduction, degrees, internships, skills, and languages. Set a readable text width and used side-by-side section headings on desktop and stacked sections on narrow screens. The skills grid adapts to the space available.
- Added the approved email, LinkedIn, and GitHub links to the static contact footer on all nine pages. The email uses a `mailto:` URL. Kept the homepage introduction, project-first navigation, and provisional Stage 1 visual styles in place.
- The current green palette is provisional. The portfolio owner has not approved it as the final visual identity.

### Checks performed

- Tested the homepage, About, Work index, and six project detail pages in Chromium with Playwright under `/Portfolio/` at 320 × 640, 390 × 844, 767 × 900, 768 × 900, and 1440 × 900. Confirmed page and asset loads, expected project grid columns, and no horizontal overflow, console warnings or errors, uncaught page errors, or unexpected request failures.
- Activated 126 internal links across the mobile and desktop checks. Verified skip-link and Contact anchor focus, keyboard access and visible focus on all footer links, and About navigation and contact availability with JavaScript disabled. Ran 18 axe-core checks against WCAG 2.0 and 2.1 A/AA rules with zero reported violations.
- Compared the rendered About copy, dates, organizations, skills, languages, and contact destinations with the approved text. Compared the homepage main content byte for byte with Stage 1. GitHub returned HTTP 200. The Cloud network blocked the direct LinkedIn request, so verification there covered the rendered destination URL. The email destination was checked without sending a message.
- Captured and reviewed full-page About and cropped homepage footer screenshots at 1440 × 900 and 390 × 844. Kept the screenshots and browser scripts outside the repository.
- Served the site on the private Cloud preview port 3000 and verified HTTP 200 on loopback and the Cloud machine address. The Cloud shell could not reach the authenticated preview URL through its outbound proxy. The preview launcher could not save restart state in this environment, so the server uses the foreground Python command and needs a manual restart after a Cloud wake.
- Ran `git diff --check` and `node --check assets/js/main.js`.

### Final validation

- Confirmed that served HTML, CSS, and JavaScript matched the working tree byte for byte. Reran the Chromium checks on all nine pages at the same five viewport sizes. All 126 internal link activations and 18 axe-core audits passed, including keyboard focus checks on both desktop and mobile. The three approved footer destinations matched on every page, and navigation and contact links worked with JavaScript disabled. Observed no horizontal overflow, missing assets, browser console warnings or errors, or uncaught page errors.
- Verified that the eight HTML pages outside About had footer-only changes and that all nine footers matched. The final diff includes the nine HTML pages, the shared stylesheet, and this log. Preview and server files, screenshots, and test artifacts stayed outside the repository.

### Manual review

The portfolio owner reported that the About page and contact footer passed manual content and screenshot review. All eight manual acceptance checks passed, including contact link verification. Finalization preserved the accepted content, architecture, and provisional styling.
