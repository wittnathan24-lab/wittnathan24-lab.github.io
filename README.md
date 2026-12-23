# Nathan Witt - Portfolio

Professional portfolio of Nathan Witt, second-year cybersecurity student at Strasbourg Ynov Campus.

- English: https://wittnathan24-lab.github.io/
- Français : https://wittnathan24-lab.github.io/fr/

Six selected projects, an EN / FR language switch, an animated mountain landscape and downloadable English and French CVs.

This repository contains only the portfolio's static files. The private projects are described in case studies; their source code is not included here. Collaborative work is credited in the project descriptions.

## Local preview

Open `index.html` or `fr/index.html`. To test the GitHub Pages routes and clipboard on localhost, run `python3 -m http.server 3000` from the project directory and visit `http://localhost:3000/fr/`.

## Updates

GitHub Pages publishes the root of the `main` branch. Pushing an update automatically republishes the site. There is no build step or package installation.

- `index.html`: English page.
- `fr/index.html`: French page.
- `assets/projects-en.js` and `assets/projects-fr.js`: English and French case studies keyed by the project buttons’ `data-open-project` values.
- `assets/main.js`: shared navigation, project filters, dialog, clipboard and animation preferences.
- `assets/style.css`: shared layout, motion and responsive styles.
- `assets/massif*.webp` and `assets/projects/`: landscape and project illustrations.
- `assets/nathan-witt-cv.pdf` and `assets/nathan-witt-cv-fr.pdf`: public CV downloads.

Manrope and IBM Plex Mono are bundled with their SIL Open Font License notices in `assets`.
