# Ular Tangga Cinta — Snakes & Ladders for Couples

A web-based snakes and ladders game for **adult couples (21+)**. Every square can trigger a dare, a gift, or a truth question, and the intensity rises gradually as your tokens climb the board — from compliments and hugs all the way to intimacy, within the level and limits you both agree on.

Available in **English** and **Indonesian**.

> **Adult content.** This app contains explicit sexual content intended for consenting adult couples. Do not play it with or around minors. The 21+ gate in the app is an age confirmation only, not access control.

## Features

- **Random yet balanced boards** — snakes, ladders, and special squares are placed from a 6-character board code, then validated with Monte Carlo simulations so games stay a reasonable length. The same code always produces the same board.
- **10-step intensity curve** — cards never jump more than one step above what the couple has already completed, even after climbing a long ladder.
- **4 levels and a limits checklist** — Sweet, Warm, Hot, Wild. Activities you leave unchecked will never appear.
- **Consent first** — the safe word is always visible, there is a Pause button, and intense cards can always be skipped without penalty.
- **Thousands of cards** — handwritten cards plus a curated sentence generator, with no repeats within a game.
- **Two languages** — English and Indonesian, covering both the interface and every card.
- **Lively and elegant** — 3D dice, ladder-climbing and snake-sliding animations, a countdown timer that changes as time runs out, sound effects and background music (Web Audio, no audio files).
- **Survives a refresh** — progress is saved automatically on the device, and the app still opens when the connection drops (service worker).
- **Accessible** — keyboard navigation, screen reader labels, WCAG AA color contrast, and support for "reduce motion".

## Tech stack

- [React 18](https://react.dev) + [Vite](https://vite.dev)
- Plain JavaScript with no extra libraries (no backend, no database)
- Tests with Node.js' built-in `node:test`
- Deployed as a static site on [Vercel](https://vercel.com)

## Running locally

Requires **Node.js 20.19+ or 22.12+**.

```bash
npm install
npm run dev      # development server at http://localhost:5173
```

| Command | What it does |
|---|---|
| `npm run dev` | Development server (shows a "Skip (test)" button on timers, dev mode only) |
| `npm test` | Runs all tests: game logic, boards, intensity curve, cards, translations, UI guards |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serves the production build locally (including offline mode) |

## Deploying to Vercel

1. Push this repository to GitHub (a **private** repository is recommended).
2. In Vercel: **Add New Project** → select the repository → framework **Vite** (build `npm run build`, output `dist`). No environment variables are needed.
3. `vercel.json` already sets security headers (Content-Security-Policy, frame blocking, `noindex`) and the cache rule for the service worker.
4. To restrict who can open the site, enable **Deployment Protection** in the Vercel project settings.

## Project structure

```
src/
  App.jsx, Game.jsx, Setup.jsx, Board.jsx …   UI components
  game.js        movement rules and the intensity curve (steps, peak)
  boardGen.js    balanced random board generator
  turn.js        which cards appear when a token lands (shared by the game and simulation tests)
  cards.js       handwritten cards (Indonesian) and the card picker
  cards.en.js    English translations of the handwritten cards
  generator.js   per-step card generator (Indonesian and English)
  i18n.js        bilingual interface strings
  save.js        automatic on-device save
  sound.js       sound effects and music (Web Audio)
  *.test.js      tests
public/          service worker, web manifest, icon
prompt/          step-by-step prompts for rebuilding the project with AI (in Indonesian)
```

## Editing the cards

- **Handwritten cards:** `src/cards.js`. Each card has a `step` (1–10) and `tags` (activities used by the limits checklist). Add the English version to `src/cards.en.js`.
- **Generated cards:** `src/generator.js` — actions, styles, and positions per step, with English equivalents in parallel arrays.
- Run `npm test` after editing. The tests fail if a card is placed on the wrong step (for example, oral before step 8), a translation is missing, or an emoji slips in.

## Privacy and security

- No server, accounts, or analytics. All data (progress, language, sound settings) lives only in the `localStorage` of the device being used.
- The **Exit** button deletes saved progress. Keep this in mind on shared devices.
- Stored data is validated before use, and player names and card text are rendered through React (escaped automatically).

## Rebuilding from the prompts

The [`prompt/`](prompt/README.md) folder contains ordered, per-feature prompts — from project setup to deployment — that can be used to rebuild or extend this game with an AI assistant. The prompts are written in Indonesian.

## License

Released under the [MIT License](LICENSE).
