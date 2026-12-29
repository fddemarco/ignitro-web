# The website is plain files on GitHub Pages

- **Status:** Accepted
- **Date:** 2026-12-29

## Context

Ignitro needs a public page. The game's own website is [private](https://github.com/fddemarco/truco-js/blob/main/docs/adr/2026-12-26-the-website-is-private.md), and its repository holds what isn't released yet.
The page is small and rarely changes, and its owner asked for GitHub Pages.

## Decision

- **A repository of its own**, with HTML, CSS and JavaScript and no build. GitHub Pages serves the root of `main` as it is (`.nojekyll`).
- **One page per language**, each at its own address: Spanish at the root, English in `en/`.
- **Nothing comes from another server:** the fonts and the pictures are in the repository. The page sets no cookies and has no statistics.

## Options considered

- **A site generator, or SvelteKit like the game.** One template for both languages, but packages to keep up to date and a build that can break, for two pages.
- **A folder in truco-js.** The art would not be copied, but the public page would be tied to the releases of the private site.
- **One page that changes language with JavaScript.** Search engines and shared links would only see one of them.

## Consequences

- Merging to `main` publishes, with nothing in between.
- A text is changed in two files, and the art is a copy: a new look in the game doesn't reach the site by itself.
- Everything in the repository is public at the site's address, these documents included.
- If the site grows to many pages, this has to be decided again.
