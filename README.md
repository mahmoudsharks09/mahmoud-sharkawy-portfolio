# Mahmoud Sharkawy · Portfolio

Live: https://mahmoud-sharkawy-portfolio.vercel.app

A one-page portfolio. The hero is a reel of the projects: hover, focus or tap a frame to open it. Below it are the projects, video and brand work, about and contact.

The Septième entry runs the real site (https://septieme-eg.vercel.app) in a frame, so its 3D bangle is live. The frame shows only the 3D hero: `--bar` in `styles.css` is the height of that site's header, so update it if the header changes. A still sits under it until it loads.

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
- `assets/covers/`: one designed cover per project. `assets/stills/`: the Septième stills and brand images. `assets/media/`: video clips.

Each project in `PROJECTS` has a `layout` (`live`, `bleed`, `side` or `offset`), a `cover`, and a `focus`: which part of the cover shows when its hero frame is closed.

## Project covers

`covers/photo-covers.html?p=<project>` lays the name over a photo from `covers/photos/`. Serve the folder, open the page at 2000x1250 in headless Chrome, screenshot it, and save it as WebP in `assets/covers/`.

Photos: Shella by Faris knight (CC BY-SA 3.0), Ahwa by Djehouty (CC BY-SA 4.0), Dent Tech by Navy Medicine (public domain), GoMart and B2Bridge from Unsplash, Septième and Serenite are the brands' own. The page footer carries the credits; the Shella and Ahwa covers are shared under the same licences.

The other files in `covers/` and `assets/work/` belong to the previous version. The page no longer uses them.

## CV

All CV content lives in `cv/cv-data.json`. `npm install && npm run cv` rebuilds `cv/Mahmoud-Sharkawy-CV.docx` and `assets/Mahmoud-Sharkawy-CV.pdf`.
