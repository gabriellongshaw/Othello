export const ACTIONS = [
  { id: 'up', label: 'Up', hint: 'Move the square highlight up' },
  { id: 'down', label: 'Down', hint: 'Move the square highlight down' },
  { id: 'left', label: 'Left', hint: 'Move the square highlight left' },
  { id: 'right', label: 'Right', hint: 'Move the square highlight right' },
  { id: 'place', label: 'Place', hint: 'Drop or place a piece on the highlighted spot' }
];

export const TOUCH_SCHEMES = {};
export const DEFAULT_TOUCH = {};
export const TOUCH_ROWS = [];
export const TOUCH_NOTE = '';

export const DEFAULT_KEYS = {
  up: ['ArrowUp', 'KeyW', ''],
  down: ['ArrowDown', 'KeyS', ''],
  left: ['ArrowLeft', 'KeyA', ''],
  right: ['ArrowRight', 'KeyD', ''],
  place: ['Space', '', '']
};

export const DEFAULT_PAD = {
  up: [12, -1],
  down: [13, -1],
  left: [14, -1],
  right: [15, -1],
  place: [0, -1]
};

export const stickActions = () => [];

export const PAD_NOTE = 'In menus the D-pad moves, A selects and B goes back.';