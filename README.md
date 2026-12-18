# badjuice.github.io

Personal page for Nox Fortes (badjuice): a small desktop with a bio, the public projects on this account and a game of Snake. Live at https://badjuice.github.io/.

## Editing

- **Bio, links, desktop icons, project order and logos:** `data.js`.
- **Project descriptions, languages and links:** `repos.js`, which `tools/snapshot.mjs` writes from GitHub. The deploy workflow runs it on every push and every 6 hours.
- **A logo for a new project:** put the image in `images/logos/` and add the repo to `projects` in `data.js`. Until then its card shows a folder.
- **Colours, light and dark:** `theme.css`.

## Run locally

Open `index.html`, or:

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

No build step: the site is plain HTML, CSS and JavaScript. The window styles are [98.css](https://github.com/jdan/98.css) (MIT).
