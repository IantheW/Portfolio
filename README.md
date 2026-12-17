# Siyu Wang | Portfolio

This professional portfolio supports job applications and the ACCY 593 Graduate Portfolio Project. Future pages will present academic projects, professional experience, and analytical work to recruiters and hiring managers across roles.

## Structure

The site uses plain HTML, CSS, and vanilla JavaScript with no build step or dependencies.

- `index.html` is the English homepage. Add future HTML pages alongside it.
- `assets/css/main.css` provides shared, responsive styles.
- `assets/js/main.js` is reserved for shared interactions.
- `.nojekyll` disables Jekyll processing on GitHub Pages.
- `AGENT_LOG.md` records development sessions and decisions.

Use relative paths such as `assets/css/main.css` and `index.html` on each page so links stay under `/Portfolio/`.

## Local testing

From the parent of the Portfolio directory, run `python3 -m http.server 8000 --bind 127.0.0.1`. Visit http://127.0.0.1:8000/Portfolio/ and check the heading and asset requests at mobile and desktop widths. Stop the server with Ctrl+C.

## GitHub Pages

1. Push the site files, including the empty `.nojekyll`, to the intended publishing branch in the Portfolio repository.
2. Open **Settings → Pages** and select **Deploy from a branch**.
3. Choose that branch and **/(root)**, then save.
4. Once deployment completes, visit `https://<owner>.github.io/Portfolio/` and verify the stylesheet and script load.

Treat all files in the publishing root as public. Keep confidential materials, personal phone numbers, raw course files, and private documents out of the repository.
