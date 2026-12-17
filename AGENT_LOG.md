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

## Stage 3A — College-Town Housing Market Analysis

The portfolio owner approved the source review and authorized implementation of this individual ACCY 593 case study.

- Reviewed the original housing project at `a3878e4e4bce14867a2d2f09ef3589a453876d42`: the README, data description, CSV and SQLite datasets, question and Explorer source, deployment workflow, development log, and merged design pull requests. Counted 35,442 released rows and 35,371 within the inclusive price range in both data formats. The exclusions are 40 low and 31 high prices. Counted 18 city/state pairs, 11 campus markets, and ten implemented questions. Recomputed the four published findings from the original CSV.
- Expanded the existing case-study route with the approved findings, methodology and exceptions, individual contribution and AI tool credits, original project links, development and validation examples, and data limitations. Updated the Housing Market cards on Home and Work. Reused the existing Portfolio typography, navigation, colors and layout conventions, adding scoped case-study and cover styles.
- Served an untouched extracted snapshot from the source-review work directory at `127.0.0.1:3011`. Captured the overview and default Leaflet map, the default Champaign/Urbana comparison and filters, Q3, and default Q10 in light mode in headless Chromium at a 1440 × 980 viewport. Confirmed all 18 marker controls, the bundled state boundaries, the default comparison values, the Q3 rank changes, and the Q10 count and median. The page made no external requests and had no browser errors or failed resources. Cropped the actual renders to the relevant sections and encoded four WebP assets. The overview is also the source of the card cover. The original snapshot, dataset, and capture scripts are outside the Portfolio repository.

### Checks performed

- Tested the case study, Home, and Work under `/Portfolio/` in Playwright with Chromium at 1440 × 900, 768 × 900, 390 × 844, and 320 × 640. Verified the facts stated on the page, all images and their alt text, no horizontal overflow, and no console warnings or errors, page errors, or failed local requests. Checked 19 unique internal link and image targets, including fragment destinations. Activated the skip link and checked its focus target. At desktop and mobile widths, used the keyboard to open the case study from both cards, verified visible focus on the detail links, and checked that all four full-size figure links are in the tab order.
- Reviewed the six full-page desktop and mobile screenshots for the three affected pages. The screenshots and their review gallery are served separately from the Portfolio files on the authenticated Cloud preview at port 3000. Confirmed the preview app and gallery respond on the Cloud machine. The environment proxy blocked direct requests to the public GitHub Pages site and to the owner-facing preview gateway. GitHub returned HTTP 200 for the repository, the pinned dataset documentation, and the pinned development log. The preview launcher could not write restart state in the read-only home directory, so the preview runs in the current Cloud session.
- Ran `git diff --check`. The Housing Market source files were left untouched. No commit, push, or pull request was made.

### Stage 3A manual review revisions

- Traced the missing About and contact content to the checkout used for Stage 3A. Local `work` was at `03e437e` (the PR #2 merge and Stage 1 base), with Stage 3A edits in the working tree. The locally cached `origin/main` was at `8687c8e` before fetch. Fetched remote `main` and verified that PR #3 had merged at `477041f`, with Stage 2 implementation commit `1a7aabd`. The old and new tips had zero local-only commits and two remote-only commits. The Stage 1 base still contained the contact placeholders, and the Stage 3A patch did not change the footers.
- Saved the original HEAD, status, a binary patch for tracked changes, an archive of every changed and untracked Stage 3A file, and image checksums outside the repository. Checked the patch against the fetched main branch before temporarily reversing the tracked changes, fast-forwarding with `--ff-only`, and reapplying them. Retained both development-log entries in chronological order. Verified the About page byte for byte against the merge commit and all nine footer blocks against their Stage 2 counterparts.
- Replaced the role paragraph with the approved copy. Based the SQL example on the original project's Q2 log, which records the owner's instruction to verify independently with CSV and SQLite, the discrepancy exposed by that comparison, and the coding agent's correction and report across 18 cities. Added Tools & Methods near the introduction and distinguished HTML, CSS, JavaScript, and Leaflet from Python/CSV and SQLite validation. Verified the methods in the original README, data documentation, site implementation, and Q2/Q3 development records.
- Added a reusable, visible full-size image disclosure to each figure caption. Chromium’s emulated standalone viewer fit the file to the viewport, so the disclosure presents the unchanged WebP at its saved pixel dimensions in a focusable scroll region. It works without JavaScript and also offers a direct file link. Retained descriptive alt text, image proportions, and the four findings and limitations in HTML. Checksums for all four WebPs and the Home and Work card markup matched the backup. Shared changes are limited to the case-study figure and link styles.

### Revision validation

- Tested all nine pages at 320 × 640, 390 × 844, 767 × 900, 768 × 900, and 1440 × 900 in Playwright Chromium. Verified 31 unique internal destinations and assets, all nine approved email, LinkedIn, and GitHub link sets, and the merged About copy, including biography, education, experience, skills, and languages. Checked keyboard skip and Contact focus, keyboard traversal of the three footer links, shared navigation, and both Housing card links at desktop and mobile widths. All pages loaded without horizontal overflow, failed assets, console warnings or errors, or page exceptions.
- Opened, panned, and closed all four full-size image disclosures using desktop keyboard and mobile touch, with JavaScript disabled. Verified exact rendered image dimensions and access to About and its contact links in that mode. Captured the revised header, Tools & Methods, mobile image disclosure before and after opening, About, and the contact footer on the private port 3000 preview. The preview server answers Chromium's automatic favicon request on direct image files with HTTP 204.
- GitHub's profile returned HTTP 200. The Cloud proxy blocked direct access to LinkedIn, the original GitHub Pages deployment, and the owner-facing preview URL. Verified the LinkedIn destination in all nine pages and the mailto link without sending a message. The preview and screenshot gallery responded on the Cloud machine.
- `git diff --check` and `node --check assets/js/main.js` passed. Stage 3A remains uncommitted. No push, pull request, or Stage 3B work was performed.

### Stage 3A lightbox refinement

- Replaced the inline image disclosure after manual review found that it interrupted reading and showed only a portion of the evidence on mobile. Each of the four Housing Market figures now has one inline image and a visible View image control in the same link. The shared viewer is initialized only on pages with opted-in image links and uses a single native modal dialog. The original image URL remains the link destination if JavaScript is disabled or native modal dialogs are unavailable.
- The dialog fits the whole image within the viewport on opening. Zoom in, Zoom out, and Fit to screen controls preserve the aspect ratio, the source caption stays visible, and an enclosed scroll region supports touch, keyboard, trackpad, and mouse dragging when enlarged. Native modal behavior and a Tab loop keep focus within the viewer. Close and Escape restore focus to the opening link and return to the saved scroll position.
- Compared the complete case-study HTML outside the figures with the previously reviewed file. The copy, figures' captions and alt text, and image dimensions matched. All four WebP checksums matched the backup. No other HTML page changed in this refinement, and the provisional palette was retained.
- Re-tested all nine pages in Chromium at 320, 390, 767, 768, and 1440 px. Checked 31 local destinations and assets, Stage 2 About and contact markup, keyboard navigation, rendered image loading, and horizontal overflow. Verified all four images opened and fit on desktop and mobile. Exercised zoom in and out, Fit to screen, mouse drag, keyboard panning, touch panning in mobile emulation, focus wrapping, Escape and Close, the background scroll lock, and focus and scroll restoration. Opened all four image-file links with JavaScript disabled. No page errors, console warnings or errors, or failed local requests were observed.
- Captured desktop and mobile fit and zoom states for the private port 3000 review gallery. Confirmed the private preview app responded inside Cloud. The Cloud outbound proxy blocked direct verification of the owner-facing URL. Ran `node --check assets/js/main.js` and `git diff --check`. No commit, push, or pull request was made.

### Stage 3A final acceptance

- The portfolio owner confirmed that the Codex interface was set to GPT-6.2 Sol with Medium reasoning effort for this Stage 3A session. Runtime metadata for the model and reasoning effort was unavailable for independent verification.
- Fetched `origin/main` before finalization. The starting `main` and local `work` tips both matched `477041f6ada7c55935e33ecf3053d37b7b3b2b00`, the Stage 2 merge, with no subsequent main commits to incorporate. Reviewed the full diff and confirmed the approved About page and the five other project detail pages match main. The Stage 2 About page and all nine contact footers matched the merged version.
- The four independently verified findings are Davis's $889,000 median from 941 price-qualified sales, the 1.65% drop in the overall mean after excluding 71 sales while the median held at $410,000 and Athens fell from 9th to 11th, the 7.55% Illinois Urbana-Champaign median increase from 2024 to 2025 alongside declines at UNC–Chapel Hill and UC Davis, and 1,913 matching Illinois Urbana-Champaign sales with a 2.7-mile median distance under the default budget and bedroom criteria.
- The owner reported that all manual acceptance checks passed. These covered the case study content and analytical findings, desktop and mobile layouts, Home and Work cards, Tools & Methods, personal contribution and AI-assisted development attribution, development and validation descriptions, all eight lightbox interaction checks, and preservation of the Stage 2 About page and contact information.
- Final Playwright Chromium regression coverage comprises all nine pages at 320, 390, 767, 768, and 1440 px, with keyboard navigation and visible focus checks on desktop and mobile. Verified 31 internal and asset destinations, all nine sets of contact links, four image-file fallbacks with JavaScript disabled, and the modal's fit, zoom, mouse and touch panning, focus wrapping, close and Escape, scroll lock, and focus and scroll restoration. No horizontal overflow, console warnings or errors, page exceptions, or failed local asset requests were observed.
- Compared the four WebPs byte for byte with the original Stage 3A capture outputs, and verified their SHA-256 checksums against the pre-integration backup. The commit scope includes only the case study, Home and Work updates, shared stylesheet and script, this log, and the four evidence images. The original housing files and all previews, review screenshots, test scripts, servers, and backups stay outside the commit.

### Future design rounds

- Improve the case study information hierarchy and scanning experience.
- Standardize project card layouts and cover image proportions.
- Redesign the provisional palette without green as a primary or accent color.
- Refine lightbox controls and mobile spacing.

## Stage 3B — Orlando Transportation Data Warehouse & Analytics

Implemented after approval of the supplemental source review. The portfolio owner confirmed GPT-6.2 Sol with Medium reasoning effort as the Codex interface selection. Runtime metadata for the model and reasoning effort was unavailable for independent verification.

### Starting revision and sources

- Fetched Portfolio `origin/main` and fast-forwarded the clean `work` branch from `03e437e` to `043f370eedd5974e57973d65aadf8a8709fd54c2`. Confirmed that the Stage 2 and Stage 3A merge commits are ancestors of the starting revision.
- Reviewed the original team repository read-only, using the milestone assignments, member notebooks and handoffs, revision history, warehouse exports, and final analysis. Used L14, L15, the final transcript, and the presentation as supporting evidence.
- Compared the initial and corrected CFX files. Four monthly rows were absent and an existing row had a blank total. The completed handoff has 48 recorded totals and unique month keys. All 48 match the integrated warehouse export. Verified the milestone README assignment and revisions, the presentation assignment, and the intermediate-column correction against the source records.

### Implementation and publication limits

- Expanded the existing Orlando page with the recovery, ETL, documentation, validation, limitations, and public-provider sections. Distinguished the CFX handoff and README contribution from team integration, BigQuery work, and final SQL. Named AI assistance and described the handoff-based review that corrected the intermediate-column count.
- Created one SVG for the original coverage chart and reused it as the Home and Work thumbnail. Built the warehouse flow and quality evidence in responsive HTML and CSS. Preserved the page architecture, typography, provisional palette, card order, approved About and contact content, and Housing Market page, images, and lightbox script.
- Kept the validation finding qualitative. Clearance for the exact team correlations and the proposed correlation chart was not established. Omitted those coefficients, the full matrix, exact shared-schema details, and BigQuery performance figures. The simplified architecture names public data domains and the tools used. The case study contains no private repository links or original team materials. Exact CFX recovery report editions and pages remain unverified.

### Verification and review

- Ran Playwright Chromium across all nine routes at 320, 390, 767, 768, and 1440 px. Verified 34 internal and asset destinations, all contact URL sets, navigation and keyboard focus, card ordering, and image loads. Found no horizontal overflow, console warnings or errors, page exceptions, or failed local resources.
- Verified 43 available totals, four absent rows, and one blank total in the SVG. Exercised all four Housing images on desktop and mobile, including dialog focus order, zoom, fit, closing, and restoration of focus. Checked all four direct-image fallbacks with JavaScript disabled. Compared About, Housing files, shared lightbox JavaScript, and all nine footers with the starting revision.
- Captured ten desktop and mobile screenshots covering Orlando, Home, Work, About, and the contact footer. The gallery and application returned HTTP 200 inside the private Cloud preview on port 3000. The outbound proxy blocked live checks of the owner-facing preview URL, the four provider URLs, and LinkedIn. Provider and contact destinations were checked against the source records and approved markup. GitHub returned HTTP 200. The preview needs a manual restart after Cloud wake because the launcher could not write restart state.
- `git diff --check` and `node --check assets/js/main.js` passed before manual review.

### Stage 3B final acceptance

- The portfolio owner reported that all seven manual acceptance checks passed and approved finalization.
- Fetched the latest Portfolio `main` and `work`. The local starting tip still matched `origin/main` at `043f370eedd5974e57973d65aadf8a8709fd54c2` and included the previous Stage 2 and 3A merges and the remote `work` tip.
- Preserved the accepted Orlando content and thumbnails, project order, About page, contact links, Housing Market case study and images, shared lightbox, and provisional palette. The commit scope covers the Orlando page, Home and Work cards, shared stylesheet, new coverage SVG, and this log. Private materials, datasets, notebooks, previews, review screenshots, and temporary test files stay outside the commit.
- Reran Playwright Chromium on all nine routes at the five review widths, for 45 page and viewport checks. All 34 internal and asset destinations, approved contact URLs, eight Housing lightbox runs, and four direct-image fallbacks passed. No horizontal overflow, browser console warnings or errors, page exceptions, or failed local resources were observed. `git diff --check` and JavaScript syntax validation passed.
- The publication limits above remain in effect. Deferred design work includes improving the case study's information hierarchy, standardizing card and cover proportions, revisiting the provisional palette, and refining lightbox controls and mobile spacing.

## Stage 3B — Post-deployment follow-up

During the user's manual review of the deployed Stage 3B website on desktop and mobile, an Orlando Transportation project cover overflow issue was identified. The responsive cover fix was completed through PR #6 and subsequently passed all five user-reported post-deployment manual acceptance checks.

## Stage 3C — Business Process Analytics & Optimization

- Reviewed the supplied Celonis capstone materials, including the final presentation, original dashboard evidence, Revenue analyses and revisions, and speaker materials. Verified the order and item populations, metric denominators, and the distinction between rejected net order value and illustrative financial opportunity. Retained exact figures in the private source review.
- Fetched Portfolio `origin/main` and fast-forwarded the clean local `work` branch from `043f370` to `50d934aeeda2e5209423b3da843e86a9f0cda9ee`. Verified that Stages 2, 3A, 3B and PR #6 are included.
- Applied the portfolio owner's final attribution. The owner independently conducted Early Price Change. The owner and one teammate jointly conducted the other five Revenue investigations and revenue-risk assessment and jointly developed Revenue KPIs, scenarios and recommendations. The full team collaborated on the presentation introduction and conclusion. The owner presented Slides 3–5. Cash Flow and Labor Productivity appear as project context.
- Reused the existing case study styles and added four responsive HTML evidence visuals and an original timing investigation cover for Home and Work. The site uses qualitative findings and omits exact project metrics, private references, original screenshots, slides, transcripts, datasets and proprietary materials. The shared lightbox script remains byte-identical to the starting revision.
- Passed 45 Playwright Chromium page and viewport checks across nine routes at 320, 390, 767, 768 and 1440 px. Checked keyboard navigation, 36 local destinations and anchors, image loads, card containment, page width and console output. Exercised all four Housing lightbox images on desktop and mobile and verified four direct-image fallbacks with JavaScript disabled. Verified About, contact markup, Orlando detail content, project order and other card markup against the baseline. External destinations were checked against existing markup. `git diff --check` and JavaScript syntax validation passed.
- Captured six desktop and mobile screenshots covering the case study and the updated Home and Work cards. The private preview and screenshot gallery respond inside the Cloud environment on port 3000. The outbound proxy prevented verification of the hosted URL from this environment. The restart launcher could not write state, so the preview requires a manual restart after Cloud wake.
- The previously recorded user-confirmed Codex interface selection was GPT-6.2 Sol with Medium reasoning effort. There was no reported change to that selection. The session identifies GPT-6.2 Sol, and no independent runtime reasoning-effort metadata was available.
- Implementation is ready for manual review at the Stage 3C approval checkpoint.

### Stage 3C manual visual review follow-up

- The portfolio owner found that step numbers sat outside their cards and that the five-step validation diagram left an isolated card on desktop. The Celonis covers also appeared below their project titles on Home and Work.
- Moved numbers inside all three process diagrams and aligned the number, heading and description consistently. The validation diagram uses five columns on wide screens and balanced rows of three and two at intermediate widths. The four-step diagrams use four columns on wide screens and two equal rows at intermediate widths. All three diagrams stack on mobile.
- Placed the existing cover above the existing title and summary on Home and Work. Added the same inline image containment used for Orlando so an older cached stylesheet cannot expand the image beyond the card padding. Kept the case study text, step sequence, publication restrictions, project order and provisional palette.
- Passed targeted Chromium checks at 320, 390, 767, 768 and 1440 px. Verified 15 page layouts, 15 numbered section layouts, and 20 cover checks using the pre-refinement and pre-Stage 3C stylesheets. Checked equal heights and aligned descriptions within rows, number and text containment, cover order and containment, and page overflow.
- Refreshed the desktop and mobile screenshots for all three sections and both project cards. The private preview on port 3000 served the updated routes and screenshot gallery successfully within Cloud. The outbound proxy blocked verification of the authenticated hosted URL.
- The portfolio owner confirmed GPT-6.2 Sol with Medium reasoning effort as the Codex interface selection. The session identifies GPT-6.2 Sol. Independent runtime verification of the reasoning effort was unavailable.
- Reran the broader regression suite across all nine pages at the five widths. All 45 page and viewport checks, 36 local destinations, eight Housing lightbox runs and four direct-image fallbacks passed. Previous case study files, About, contact markup and other project cards matched the approved baseline. Git whitespace and JavaScript syntax checks passed.

### Stage 3C final acceptance

- The portfolio owner approved the revised content and layout after all six manual checks passed. The Home and Work Celonis project cards navigated correctly. The three revised process sections displayed correctly. Desktop and mobile layouts had no horizontal overflow. The About page and all three contact links worked. The Orlando cover stayed within its card. The Housing Market lightbox worked.
- Fetched the latest remote `main` and confirmed the working branch started from `50d934a`, including Stages 2, 3A, and 3B and the Orlando cover overflow fix in PR #6.
- Reviewed the six-file change for confidentiality. The case study and original explanatory visuals contain qualitative findings and approved attribution. Confidential data, proprietary screenshots, original slides, transcripts, restricted figures, private source materials, and review captures are excluded from the commit.
- The portfolio owner confirmed GPT-6.2 Sol with Medium reasoning effort in the Codex interface. The session identifies GPT-6.2 Sol. Independent verification of the runtime reasoning effort was unavailable.
- The current color palette remains provisional. Broader visual design decisions are deferred to the dedicated Design Rounds.
- Final Playwright Chromium regression passed on all nine pages at 320, 390, 767, 768, and 1440 px. The 45 page and viewport combinations covered card image containment, page width, keyboard navigation, normal page asset loads, and browser console output. Verified 36 local destinations, eight Housing Market lightbox runs, and four direct-image fallbacks. External destinations were checked against approved markup, and the portfolio owner confirmed the three contact links manually. Git whitespace and JavaScript syntax checks passed.

## Stage 3D — Card Network Risk Analytics & AI Agent

- Fetched Portfolio main and fast-forwarded the clean local work branch from `043f370` to `c4c793ac28fe28b4132e6ca2e514bcae10e54441` before editing. The starting revision includes Stage 3C through PR #7 and the Orlando cover fix through PR #6.
- Reviewed the practice assignment, foundations and industry readings, weekly SQL and saved notebook outputs, Python validation script, dataset manifest and dictionary, team brainstorm, and five Markdown skill specifications. Reconciled manifest totals against saved counts, independently checked ratio arithmetic, executed the toy validation queries, and reproduced the merchant-level join behavior using a DuckDB fixture based on workbook counts. Raw Parquet files were unavailable for a full dataset rerun.
- Applied the owner's confirmed attribution. The owner completed the weekly SQL, notebooks, calculations, and analyses individually, with AI used mainly for checking and review. The owner authored all five assigned Markdown skills and used AI more extensively for drafting and refinement. The overall workflow is a team design and teammates led other components. The course supplied the instructions, examples, starter queries, and exercise rules.
- Implemented the case study and updated its Home and Work cards in their existing positions. Reused the provisional case-study styling, added four responsive HTML explanations and an original reporting-period cover, and preserved the shared Housing lightbox. No extra site dependencies were added.
- The public-facing content uses generalized findings and original explanations. It omits exact data and exercise figures, original materials and solutions, case identities, private links and correspondence, and complete internal specifications. The page labels the project In Progress. Weekly analysis, team design, and written specifications are complete for this phase. Practice runs, handoff and escalation testing, decision conventions, integration, and end-to-end validation remain future work.
- The previously confirmed Codex interface selection is GPT-6.2 Sol with Medium reasoning effort. No change was reported. Independent runtime model and reasoning-effort metadata were unavailable for this record.
- Passed Playwright Chromium regression on all nine routes at 320, 390, 767, 768, and 1440 px. The 45 page and viewport checks covered card and cover containment, numbered workflow layout, keyboard skip and card navigation, asset loads, contact destinations, and console output. Verified 40 local destinations, eight Housing lightbox runs with zoom, fit, Escape and focus restoration, and four image fallbacks with JavaScript disabled. Verified all nine headers and footers, other project cards, previous case studies, and the shared lightbox against the baseline. Git whitespace and JavaScript syntax checks passed.
- Captured six desktop and mobile screenshots for the case study and the Home and Work cards. The private port 3000 preview and review gallery respond inside Cloud. The outbound proxy blocked a direct check of the authenticated hosted URL. The restart launcher could not write its state, so the preview requires a manual restart after Cloud wake.
- Stage 3D is ready for manual review.

### Stage 3D final acceptance

- The portfolio owner confirmed that all seven manual acceptance checks passed and approved finalization. The approved case study content, original visuals, layout, In Progress status, individual and team attribution, publication restrictions, and prior site functionality were preserved.
- Fetched remote main before committing and verified that the working branch already included its latest tip at `c4c793ac28fe28b4132e6ca2e514bcae10e54441`, including Stage 3C and the Orlando cover fix.
- Reran Playwright Chromium directly against the final working tree. All 45 checks passed across nine pages at 320, 390, 767, 768, and 1440 px. Verified card and page image containment, asset loading, keyboard navigation, 40 local destinations, eight interactive Housing lightbox runs, and four direct-image fallbacks. No browser warnings, errors, or failed requests were observed. Contact destinations matched the approved markup. Prior pages, card order, headers, footers, and the lightbox script were checked against the baseline. Git whitespace and JavaScript syntax checks passed.
- The owner confirmed GPT-6.2 Sol with Medium reasoning effort as the Codex interface selection. Independent runtime model and reasoning-effort metadata were unavailable. The final color palette and overall visual refinement remain deferred to the later design rounds.
- The commit scope is the case study, Home and Work entries, shared stylesheet, original cover, and this log. Private sources, raw data, complete skill files, preview screenshots, and temporary test artifacts are excluded.

## Stage 3E — Duolingo AI Exposure & Corporate Governance

- Fetched remote main and fast-forwarded the clean local work branch from `043f370` to `49f6f0bcf3d35b6e86a48924891e51b2b37ed4b5` before editing. Verified ancestry through Stage 3D PR #8 and the Orlando overflow fix `ecc6980` in PR #6.
- Reviewed all five private packages and their read-first notes. Reconciled the December 12 submission package with the final deck, verification appendix, draft policy, transcript, and retained Q1, Q6, Q12, and Q17 evidence. Reran both Q1 Python count checks on private copies and matched the saved outputs byte for byte. Compared with the submitted Wolfram results. The source review did not have a Wolfram kernel for a fresh rerun. Reproduced the team’s proxy counts, filing interval, and financial calculation from retained evidence.
- Applied the owner’s confirmed attribution. Siyu Wang independently completed Q1 homepage and product-page analysis across Duolingo, Coursera, and Chegg with AI assistance. Teammates each completed their assigned research question. The full team collaborated on the scorecard, policy, and synthesis. Siyu presented slides 2 and 3 and points 3–5 of slide 8, covering incident escalation, quantified cost and benefit reporting, and regulatory classification.
- Implemented approximately 500 words of main copy and four original visuals: a combined homepage chart, a product-page matrix, an accessible cross-validation workflow, and a team scorecard with Q1 highlighted. Used the chart as the Work card cover with inline image containment. Supplementary details use native disclosures. The detailed chart uses the existing lightbox. The homepage featured selection, card order, other pages, contact links, and provisional global stylesheet are preserved.
- Used approved redrawn evidence and policy summaries with public attribution. Original course materials, private correspondence, notebooks, complete policy and presentations, source captures, AI conversation links, test scripts, and screenshots remain outside the repository. The page distinguishes computational agreement from browser validation and describes the governance controls as proposals.
- The portfolio owner confirmed GPT-6.2 Sol with Medium reasoning effort as the selected interface model and setting. Independently verified runtime model and reasoning-effort metadata were unavailable.
- Passed 45 Playwright Chromium page and viewport checks across all nine routes at 320, 390, 767, 768, and 1440 px. Verified horizontal and image containment, diagram and table text bounds, keyboard skip links and card navigation, contact destinations, 35 local destinations, and asset loading without browser warnings or errors. Both evidence lightboxes passed at all five widths, with two JavaScript-disabled image fallbacks. Ten image checks passed using the older shared stylesheet. Checked homepage and product tables against the reference CSVs, reviewed desktop and mobile captures visually, and passed Git whitespace and JavaScript syntax checks.
- Captured desktop and mobile screenshots of the complete case study and Work card. The owner-only preview and screenshot gallery responded inside Cloud. The outbound proxy blocked direct verification of the hosted URL. The preview launcher could not write its restart state, so the running preview requires a manual restart after Cloud wake.
- Stopped at the Stage 3E manual approval checkpoint with local, uncommitted changes.

### Stage 3E final acceptance

- The portfolio owner confirmed that all seven manual acceptance checks passed and approved Stage 3E for finalization. The approved case study, four evidence visuals, Work card, and individual and team attribution match the approved preview byte for byte.
- Fetched the latest remote main before finalizing and verified the starting commit `49f6f0bcf3d35b6e86a48924891e51b2b37ed4b5`, with PRs #1–#8 in its first-parent history and Orlando overflow fix `ecc6980` in its ancestry. Existing approved pages, the shared stylesheet and script, and the homepage featured selection are unchanged.
- Reran the final Playwright Chromium suite directly against the working tree. All 45 page and viewport combinations passed across the nine routes at 320, 390, 767, 768, and 1440 px. Checked image containment, horizontal overflow, evidence visual bounds, chart rendering and its accessible data table, keyboard navigation, contact destinations, 35 local destinations, and asset loading. Both lightboxes passed at all five widths, including keyboard activation, zoom, Escape, and focus restoration. Two direct-image fallbacks and ten image containment checks with the older stylesheet passed. No browser warnings, errors, or failed requests were observed during page checks. Git whitespace and JavaScript syntax checks passed.
- The owner confirmed GPT-6.2 Sol with Medium reasoning effort as the Codex interface selection. Independent runtime model and reasoning-effort metadata were unavailable.
- Deferred the final non-green palette, site-wide typography and alignment refinements, text-density reductions on other case studies, and shared Back to Top controls to later design rounds.
- The commit contains the case study, its scoped stylesheet and original chart, the Work card update, and this log. Original course materials, private files, preview screenshots, and temporary and test artifacts remain outside the commit.

## Stage 3F — Apple & Microsoft Portfolio Optimization

- Fetched remote main and fast-forwarded the clean local work branch from `49f6f0bcf3d35b6e86a48924891e51b2b37ed4b5` to `7a929a50cfd5c1d2bec10c33d45898853cb32d25` before editing. Verified PRs #1–#9 in first-parent history and the Orlando cover fix in ancestry. The homepage, About, other project pages, shared CSS and JavaScript, Work card order, and site headers and footers were preserved.
- Extracted the private source package outside Portfolio. Reviewed the read-first note, all five monthly worksheets, the four supporting CSV exports, SPX.xlsx, the daily workbook, and Problem Bundles 1–5. Python reproduced the monthly return formulas, cached descriptive statistics, beta and CAPM values, all 101 original portfolio rows, and both charts’ cached numeric series. The stray NVIDIA headings had no formula or chart dependency. The daily source was used to check the stock cutoff and was kept separate from the monthly analysis.
- Siyu Wang confirmed independent ownership of the original Fall 2025 ECON 469 data collection, Excel formulas, statistics, charts, portfolio model, and coursework. Siyu used no AI in the original coursework. The December 2026 Python verification, maximum-Sharpe extension, and partial-month sensitivity analysis used Codex assistance and are credited separately. The previously confirmed Codex interface selection is GPT-6.2 Sol with Medium reasoning effort. No change was reported. Runtime model and reasoning-effort metadata were unavailable for independent verification.
- The original minimum-volatility grid allocation was 39% Apple and 61% Microsoft, with 5.8745% monthly volatility in Excel. Python recovered the grid weights. The continuous full-precision sample-covariance result was 38.57% Apple and 61.43% Microsoft at 5.8905% volatility. The maximum-Sharpe extension used a 0.35% monthly risk-free assumption, and the sensitivity check excluded the final partial month. The page labels the results as historical model estimates and presents the Excel and Python figures with their respective input and covariance conventions.
- Added the case study, scoped CSS, three original evidence visuals with accessible reference values, and a separate efficient-frontier Work card cover. Reused the shared lightbox for the two plot images and native details for tables. The owner approved the course name, derived statistics and redrawn charts. The upstream data vendor and adjustment conventions remain unconfirmed. Original workbooks, raw data, coursework, private files, scripts, and screenshots remain outside Portfolio. Site-wide design decisions are deferred.
- Passed Playwright Chromium checks on all nine routes at 320, 390, 767, 768 and 1440 px. All 45 page and viewport checks passed for image containment, page width, keyboard skip links, navigation, contact presence, asset loading and console output. Checked 16 local navigation destinations, disclosure keyboard toggling and table containment, 35 lightbox runs with keyboard opening, zoom, fit, Escape and focus restoration, seven direct image fallbacks with JavaScript disabled, and ten Work cover checks with older shared stylesheets. Visually inspected chart labels and the mobile cover. Git whitespace and shared JavaScript syntax checks passed.
- Captured full-page desktop and mobile case-study screenshots and both Work card screenshots in the private preview gallery outside Portfolio. The site and gallery respond inside Cloud. The outbound proxy prevented a direct check of the authenticated hosted URL. The preview restart launcher could not write its state in the managed environment, so the preview uses a foreground server and requires a manual restart after Cloud wake.
- Stopped at the Stage 3F manual approval checkpoint with local, uncommitted changes.

### Stage 3F chart annotation review

- Manual review found labels encroaching on the opportunity-set curves and on the CAPM line and reference guides. Regenerated only the two case-study plot images. Added plot padding, larger annotation text and leader lines, separated the frontier and endpoint annotations, and moved the CAPM line label into the legend. Preserved the solid efficient branch, dashed dominated branch, verified inputs and plotted values, captions, accessible reference tables, and allocation comparison. The Work card uses a separate simplified cover and needed no revision.
- Updated intrinsic image dimensions to match the regenerated files. Tested both actual Chromium chart renders at 320, 390, 767, 768 and 1440 px. Visually inspected all ten captures for separation from curves, plotted markers, reference lines and other text. Checked natural proportions, page overflow, keyboard lightbox opening, Escape and focus restoration at each width. Refreshed the private preview and added individual 1440 px and 390 px viewport chart close-ups to the review gallery outside Portfolio.
- The Stage 3F changes remain uncommitted at the same manual approval checkpoint.

### Stage 3F final acceptance

- The portfolio owner confirmed that all seven manual acceptance checks passed and approved Stage 3F for finalization, including the revised evidence charts. The approved copy, financial results, methodological limitations, accessible tables, coursework attribution and publication scope match the reviewed version. Siyu Wang completed the Fall 2025 Excel coursework independently without AI. Codex assisted with the December 2026 Python verification and analytical extensions. The data provider and price adjustment conventions remain unconfirmed.
- Fetched remote main before finalization and verified `7a929a50cfd5c1d2bec10c33d45898853cb32d25` as the starting baseline, with PRs #1–#9 in its first-parent history and the Orlando cover fix in its ancestry. Prior project pages, the homepage and featured selection, About and Contact, card order, shared CSS and lightbox JavaScript were preserved. The Stage 3F Work card is the sole Work listing change.
- Reran the independent financial checks and the final Playwright Chromium regression across all nine pages at 320, 390, 767, 768 and 1440 px. All 45 page and viewport checks passed for image containment, horizontal overflow, navigation, disclosure keyboard controls, table containment, asset loading and browser errors. Verified 16 local destinations, 35 interactive lightbox runs, seven direct-image fallbacks and ten older-stylesheet cover checks. Git whitespace and shared JavaScript syntax checks passed.
- Visually inspected ten fresh browser renders of the revised Efficient Frontier and Security Market Line across all five widths. Repositioned annotations, leader lines, chart padding and the CAPM legend kept labels readable and clear of plotted lines, markers and other labels without clipping or distortion. The two rendered plots also passed ten targeted keyboard lightbox checks.
- The owner confirmed GPT-6.2 Sol with Medium reasoning effort as the interface selection. Independently verified runtime model and reasoning-effort metadata were unavailable.
- The final commit scope is the case study, Work card, scoped stylesheet, two original evidence plots, a separate cover and this log. Original Excel workbooks, raw historical prices, course materials, private files, screenshots, temporary files and test artifacts are excluded. Deferred global typography and text alignment, text-density and cover consistency refinements, the final non-green palette, and Back to Top controls to later design rounds.
