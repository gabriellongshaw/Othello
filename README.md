# Othello

Othello as part of Gabriel Longshaw's arcade. Play on one device, online with a room code, or against a bot from easy to impossible. Bot and online wins earn coins, which unlock pieces, finishes, boards and skies in the shop.

## Run locally

```
npm install
npm start
```

Shared arcade files come from [arcade-platform](https://github.com/gabriellongshaw/arcade-platform) via `npm run platform`. Game code lives in `assets/js/modes`, `assets/js/pages`, `assets/js/components` and `assets/js/core/cosmetics.js`.

## Coins

Bot wins pay 15 (easy), 30 (medium), 60 (hard), 100 (expert) or 175 (impossible). Online wins pay 60, draws 30 and losses 15. Local games earn nothing. Points are also the leaderboard score.

## Online rooms

Rooms use their own Firebase project (`assets/js/core/rooms.js`), separate from the arcade account project.

## Scripts

`npm test` runs the platform check and the unit tests.