import { initPlayPage } from '../components/playpage.js';
import { bindBack } from '../components/nav.js';
import { navigateTo } from '../core/transition.js';
import { difficultyIcons } from '../core/icons.js';
import { LEVELS } from '../game/rules.js';

const LABELS = { easy: 'Easy', medium: 'Medium', hard: 'Hard', expert: 'Expert', impossible: 'Impossible' };

document.addEventListener('DOMContentLoaded', () => {
  initPlayPage();

  for (const level of LEVELS) {
    const btn = document.getElementById(`bot-${level}`);
    btn.insertAdjacentHTML('afterbegin', difficultyIcons[level]);
    btn.append(` ${LABELS[level]}`);
    btn.addEventListener('click', () => navigateTo(`game/?difficulty=${level}`));
  }

  bindBack('../play/');
});