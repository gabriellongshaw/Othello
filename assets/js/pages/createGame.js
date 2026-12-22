import { initPlayPage } from '../components/playpage.js';
import { bindBack } from '../components/nav.js';
import { navigateTo } from '../core/transition.js';
import { waitForAuth } from '../core/rooms.js';
import { createGame, cancelWaiting, saveGameSession } from '../modes/online.js';

document.addEventListener('DOMContentLoaded', async () => {
  initPlayPage();

  const roomCodeSpan = document.getElementById('room-code');
  const roomCodeQr = document.getElementById('room-code-qr');
  const roomCodeQrWrap = document.getElementById('room-code-qr-wrap');
  const showQrToggle = document.getElementById('show-qr-toggle');
  const creatingStatus = document.getElementById('creating-status');
  const sendLinkBtn = document.getElementById('send-link-btn');

  let currentJoinUrl = '';
  let statusTimeout = null;

  function setCreatingStatus(text, isError = false) {
    if (statusTimeout) { clearTimeout(statusTimeout); statusTimeout = null; }
    creatingStatus.style.opacity = '0';
    statusTimeout = setTimeout(() => {
      creatingStatus.textContent = text;
      creatingStatus.classList.toggle('status-error', isError);
      creatingStatus.style.opacity = '';
      statusTimeout = null;
    }, 180);
  }

  function resetQr() {
    roomCodeQr.replaceChildren();
    roomCodeQrWrap.classList.remove('qr-panel-open');
    if (showQrToggle) {
      showQrToggle.setAttribute('aria-expanded', 'false');
      showQrToggle.textContent = 'Show QR Code';
    }
  }

  showQrToggle?.addEventListener('click', () => {
    const open = roomCodeQrWrap.classList.toggle('qr-panel-open');
    showQrToggle.setAttribute('aria-expanded', String(open));
    showQrToggle.textContent = open
      ? 'Hide QR Code'
      : 'Show QR Code';
  });

  sendLinkBtn?.addEventListener('click', async () => {
    const url = sendLinkBtn.dataset.url || currentJoinUrl;
    if (!url) return;
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Othello', text: 'Join my Othello game!', url });
      } catch (err) {
        if (err?.name !== 'AbortError') {
          setCreatingStatus('Could not share. Try copying the link manually.', true);
        }
      }
    } else {
      try {
        await navigator.clipboard.writeText(url);
        const orig = sendLinkBtn.textContent;
        sendLinkBtn.textContent = 'Copied!';
        setTimeout(() => { sendLinkBtn.textContent = orig; }, 1800);
      } catch (_) {
        setCreatingStatus('Could not copy to clipboard. Link: ' + url, true);
      }
    }
  });

  bindBack('../', async () => {
    resetQr();
    await cancelWaiting();
  });

  try {
    await waitForAuth();
  } catch (err) {
    console.error('Auth failed:', err);
  }

  resetQr();
  setCreatingStatus('');
  currentJoinUrl = '';

  createGame(
    code => {
      roomCodeSpan.textContent = code;
      currentJoinUrl = new URL('../join-game/', location.href).href + '?code=' + encodeURIComponent(code);
      roomCodeQr.replaceChildren();
      new QRCode(roomCodeQr, {
        text: currentJoinUrl,
        width: 148,
        height: 148,
        colorDark: '#111111',
        colorLight: '#ffffff',
        correctLevel: QRCode.CorrectLevel.M,
      });
      if (sendLinkBtn) sendLinkBtn.dataset.url = currentJoinUrl;
    },
    () => {
      saveGameSession();
      navigateTo('../game/');
    }
  );

});