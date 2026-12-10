# Words Wonder · מילים במשחק

A Hebrew word-learning game for kids, set on a trail through a magical forest. Each player picks a forest friend as their avatar, then works through levels of words, earning stars and unlocking the next clearing as they go.

**Play it here: https://akaspi.github.io/words-wonder/**

Everything is saved on the device itself (in the browser's local storage), so there are no accounts and nothing to sign in to.

## Run it locally

```bash
npm install
npm run dev
```

Then open the address printed in the terminal.

## Other commands

| Command | What it does |
| --- | --- |
| `npm run build` | Builds the static site into `dist/client/` |
| `npm run lint` | Checks the code for mistakes |

## How it is put together

- **Stack**: React 19 with [TanStack Start](https://tanstack.com/start) (file-based routes) and Tailwind CSS for styling. It builds to a plain static site: no server, the game runs entirely in the browser.
- **Pages** live in `src/routes/`:
  - `index.jsx` — pick or create a player
  - `levels.jsx` — the forest trail of levels
  - `play.$levelId.jsx` — a round of the game
  - `profile.jsx` — rename a player, change avatar, reset progress
- **Words and levels** are defined in `src/lib/vocabulary.js`.
- **Hearing a word**: the speaker button next to each English word reads it aloud using the device's built-in voice (`src/lib/speak.js`).
- **Saved progress** (players, stars, rounds in progress) is handled by `src/lib/gameStore.js`.
- **Forest artwork and UI pieces** are in `src/components/`.
- There is no hand-written `index.html`: the build generates it from `src/routes/__root.jsx`.

## Publishing

Every push to `main` is built and published to GitHub Pages by `.github/workflows/deploy.yml`.

The site is served from a sub-folder there (`/words-wonder/`), which the workflow passes to the build as `BASE_PATH`. The build also writes a `404.html` copy of the page so that refreshing or opening a link to an inner page (such as `/levels`) still loads the game.
