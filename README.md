# Words Wonder · מילים במשחק

A Hebrew word-learning game for kids, set on a trail through a magical forest. Each player picks a forest friend as their avatar, then works through levels of words, earning stars and unlocking the next clearing as they go.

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
| `npm run build` | Builds the production version into `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Checks the code for mistakes |

## How it is put together

- **Stack**: React 19 with [TanStack Start](https://tanstack.com/start) (file-based routes, server-rendered), Tailwind CSS for styling, and the Cloudflare Vite plugin for running and building the server side.
- **Pages** live in `src/routes/`:
  - `index.jsx` — pick or create a player
  - `levels.jsx` — the forest trail of levels
  - `play.$levelId.jsx` — a round of the game
  - `profile.jsx` — rename a player, change avatar, reset progress
- **Words and levels** are defined in `src/lib/vocabulary.js`.
- **Saved progress** (players, stars, rounds in progress) is handled by `src/lib/gameStore.js`.
- **Forest artwork and UI pieces** are in `src/components/`.
- There is no `index.html`: the page shell is rendered from `src/routes/__root.jsx`.
