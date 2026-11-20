/* Browser-safe visual startup only. No login, PIN, database or navigation changes. */
(() => {
  'use strict';
  const layer = document.getElementById('v5StartupSplash');
  if (!layer) return;
  const started = performance.now();
  const MIN_VISIBLE_MS = 1450;
  const FAILSAFE_MS = 6000;
  let closed = false;
  const hide = () => {
    if (closed) return;
    closed = true;
    layer.classList.add('v5-startup-done');
    layer.setAttribute('aria-hidden', 'true');
    layer.style.pointerEvents = 'none';
    setTimeout(() => layer.remove(), 600);
  };
  const finish = () => setTimeout(hide, Math.max(0, MIN_VISIBLE_MS - (performance.now() - started)));
  document.addEventListener('gonagamuwa:app-ready', finish, { once: true });
  document.addEventListener('gonagamuwa:app-failed', finish, { once: true });
  // Safety guard: never trap the user behind a loading animation.
  setTimeout(hide, FAILSAFE_MS);
})();
