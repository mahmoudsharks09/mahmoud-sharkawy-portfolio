# Mahmoud Sharkawy · Portfolio

Live: https://mahmoud-sharkawy-portfolio.vercel.app

A one-page portfolio: an animated, scroll-driven character in the hero, then selected projects, video and brand work, about and contact.

Plain HTML, CSS and JavaScript. No framework and no build step: Vercel serves the folder as it is (see `vercel.json`).

## Run locally

```bash
python3 -m http.server 5178
```

Then open http://localhost:5178.

## Editing content

- `main.js`: the project list (`PROJECTS`) at the top of the file.
- `index.html`: hero copy, the video and design section, about and contact.
- `styles.css`: colours and type live in the `:root` variables at the top.
- `assets/work/`: project cover images. `assets/media/`: video clips.

## Project covers

The cover images are rendered from HTML in `covers/`:

- `covers/concept.html?p=<project>` draws each project's concept scene (shella, ahwa, denttech, septieme, gomart, serenite, b2bridge).
- `covers/shoot.mjs` takes iPhone-sized screenshots of the live sites into `covers/src/`.

Render one at 1600×1000 with headless Chrome, for example:

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --allow-file-access-from-files --window-size=1600,1000 --screenshot=cover.png "file://$PWD/covers/concept.html?p=shella"
```

## CV

All CV content lives in `cv/cv-data.json`. `npm install && npm run cv` rebuilds `cv/Mahmoud-Sharkawy-CV.docx` and `assets/Mahmoud-Sharkawy-CV.pdf`.
