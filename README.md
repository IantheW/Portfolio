# Siyu Wang | Portfolio

This professional portfolio supports job applications and the ACCY 593 Graduate Portfolio Project. It presents selected academic projects and analytical work alongside a brief About page.

## Structure

The site uses plain HTML, CSS, and vanilla JavaScript with no build step or dependencies.

- `index.html` introduces Siyu and lists selected projects.
- `work/index.html` lists the confirmed projects. Each project has an HTML detail page in `work/`.
- `about/index.html` contains the introduction, education, experience, and skills sections.
- `assets/css/main.css` provides shared, responsive styles.
- `assets/js/main.js` is reserved for shared interactions.
- `.nojekyll` disables Jekyll processing on GitHub Pages.
- `AGENT_LOG.md` records development sessions and decisions.

Use directory-relative URLs so links stay under `/Portfolio/`. The homepage loads `assets/css/main.css`, while pages one level deeper load `../assets/css/main.css`. Every page has the same header and contact footer.

To add a project, copy an existing detail page in `work/` and add its project card to `work/index.html`. Add a card to the homepage only if the project is featured. Update the navigation and footer across all pages when their shared content changes.

## Local testing

From the parent of the Portfolio directory, run `python3 -m http.server 3000 --bind 127.0.0.1`. Visit http://127.0.0.1:3000/Portfolio/ and check navigation, project layouts, asset requests, and the browser console at mobile and desktop widths. Stop the server with Ctrl+C.

## GitHub Pages

1. Push the site files, including the empty `.nojekyll`, to the intended publishing branch in the Portfolio repository.
2. Open **Settings → Pages** and select **Deploy from a branch**.
3. Choose that branch and **/(root)**, then save.
4. Once deployment completes, visit `https://<owner>.github.io/Portfolio/` and verify the stylesheet and script load.

Treat all files in the publishing root as public. Keep confidential materials, personal phone numbers, raw course files, and private documents out of the repository.
