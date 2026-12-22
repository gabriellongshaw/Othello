export const GAME = {
  id: 'othello',
  name: 'Othello',
  author: 'Gabriel Longshaw',
  boardgame: true,

  title: 'Othello | Flip the Board',
  description: 'The classic flipping strategy game. Play on one device, online with a room code, or against a bot from easy to impossible. Earn coins, unlock discs, finishes, boards and skies, and climb the leaderboard.',
  manifestDescription: 'The classic flipping strategy game. Play friends or a bot, earn coins, shop for discs and boards, and climb the leaderboard.',
  keywords: 'Othello, Reversi, board game, web game, browser game, Gabriel Longshaw',
  tagline: 'Flip the board.',
  siteUrl: 'https://www.gabriellongshaw.co.uk/projects/Othello/',
  preview: { width: 1200, height: 630, alt: 'Othello: a green board with black and white discs and a Play button' },
  orientation: null,

  playPath: 'play/',
  guide: false,

  theme: { light: '#f0fdf6', dark: '#04140d', accent: '#10b981' },
  toast: {
    light: '--bg:#ffffff;--fg:#0a2a1c;--meta:rgba(10,42,28,.7);--line:#a7f3d0;--soft:#d1fae5;--soft-hover:#a7f3d0;--accent:#047857;--on-accent:#ffffff;--shadow:0 10px 30px rgba(16,185,129,.22),0 2px 8px rgba(10,42,28,.08)',
    dark: '--bg:#0d3324;--fg:#d1fae5;--meta:rgba(219,234,254,.6);--line:#14573f;--soft:#0f4531;--soft-hover:#14573f;--accent:#34d399;--on-accent:#04140d;--shadow:0 10px 30px rgba(0,0,0,.45),0 2px 8px rgba(0,0,0,.3)'
  },

  firestore: false,
  apiUrl: 'https://othello-sandy.vercel.app/api/game',
  origins: ['https://othello-sandy.vercel.app'],

  csp: {
    playPages: ['online/create-game/index.html', 'online/join-game/index.html'],
    play: { script: 'https://cdnjs.cloudflare.com https://cdn.jsdelivr.net' }
  },

  release: { repo: 'gabriellongshaw/Othello', tagPrefix: 'v' },

  copy: {
    players: 'players',
    bestLabel: 'Total points',
    runsLabel: 'Games',
    lookDesc: 'Your discs, finish, board and sky',
    lookAria: 'Othello look',
    shopDescription: 'Customise Othello with discs, finishes, boards and skies.'
  },
  messages: {
    saveError: {
      anon: 'Guest saves are not enabled yet. Sign in to save your coins.',
      server: 'The server could not load your save. Try again soon.',
      offline: 'Could not reach the server. Check your connection.'
    }
  },

  overrides: []
};