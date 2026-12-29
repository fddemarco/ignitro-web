# Ignitro's website

The public page of Ignitro, in Spanish (`index.html`) and English (`en/index.html`).
The game itself is in [truco-js](https://github.com/fddemarco/truco-js).

Plain HTML, CSS and a few lines of JavaScript: nothing to install or build.

## See it here

```bash
python3 -m http.server
```

Then open http://localhost:8000.

## Publish it

GitHub Pages serves the root of `main`, so merging a pull request publishes it.
To turn it on, once: [Settings > Pages](https://github.com/fddemarco/ignitro-web/settings/pages), **Deploy from a branch**, `main`, `/ (root)`.
The site is then at https://fddemarco.github.io/ignitro-web/.

## Change it

- **A text** is in both pages: change the two.
- **Links between files are relative**, so the site works under `/ignitro-web/` and at a domain of its own.
  Only the addresses in each page's `<head>` (`canonical`, `hreflang`, `og:`) are whole: change them if the site moves.
- **When the app is in Google Play**, link to it from the yellow bar and the footer, which say "Muy pronto" today.
- **The privacy policy** is in `privacidad/` and `en/privacy/`. Whatever more is kept about players has to be said in both, with a new date.
  It is the only copy: the game links here. The app keeps nothing about players today. The day it has accounts, the policy has to say what the server keeps before they are turned on: the text for that is in this file's history, until 29 December 2026.
- **Leave `google-site-verification` in `index.html`**: without it Google stops taking the site as its owner's.
- **Say only what the published app has**: no online play, no other games, no prices.
- **The pictures come from truco-js**: `frontend/static/` (cards, avatars, wood), `assets/avatars/tiburon/` (the señas, drawn at 880 pixels) and the screens that `make marketing` takes. `img/share-*.jpg` is the top of each page at 1200 by 630.
- **Why it is like this:** `docs/adr/` (architecture) and `docs/ui-decisions/` (looks).
