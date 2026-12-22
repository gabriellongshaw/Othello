import { initPlayPage } from '../components/playpage.js';
import { bindBack } from '../components/nav.js';
import { navigateTo } from '../core/transition.js';
import { initModal } from '../components/dialog.js';
import { waitForAuth } from '../core/rooms.js';

document.addEventListener('DOMContentLoaded', () => {
  initPlayPage();

  const { isInAppBrowser, showModal } = initModal();
  let modalShown = false;

  waitForAuth().catch(err => console.error('Auth failed:', err));

  function handleOnlineNav(e, url) {
    e.preventDefault();
    if (!modalShown && isInAppBrowser()) {
      modalShown = true;
      showModal();
    }
    navigateTo(url);
  }

  document.getElementById('create-btn').addEventListener('click', e => handleOnlineNav(e, 'create-game/'));
  document.getElementById('join-btn').addEventListener('click', e => handleOnlineNav(e, 'join-game/'));
  bindBack('../play/');
});