import { initPlayPage, mountVersion } from '../components/playpage.js';
import { bindBack, bindLinks } from '../components/nav.js';

document.addEventListener('DOMContentLoaded', () => {
  initPlayPage();
  bindLinks('.button-container .button');
  bindBack('../');
});