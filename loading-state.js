(() => {
  const loading = document.getElementById('app-loading');
  const waking = document.getElementById('loading-waking');
  const connection = document.getElementById('connection-status');

  let appReady = false;
  let introDone = false;
  let introRun = 0;

  const hideWhenReady = () => {
    if (appReady && introDone && loading) loading.hidden = true;
  };

  const sleep = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));

  async function typeText(element, message, run, speed = 14) {
    if (!element) return;
    element.textContent = '';
    for (let index = 0; index < message.length; index += 1) {
      if (run !== introRun) return;
      element.textContent += message[index];
      await sleep(speed);
    }
  }

  async function playIntro() {
    if (!loading) {
      introDone = true;
      hideWhenReady();
      return;
    }

    const run = ++introRun;
    const line1 = document.getElementById('intro-line-1');
    const line2 = document.getElementById('intro-line-2');
    const line3 = document.getElementById('intro-line-3');
    const ready = document.getElementById('intro-ready');
    const welcome = document.getElementById('intro-welcome');
    const tagline = document.getElementById('intro-tagline');
    const state = document.getElementById('intro-state');
    const progress = document.getElementById('intro-progress-fill');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!line1 || !line2 || !line3 || !ready || !welcome || !tagline) {
      introDone = true;
      hideWhenReady();
      return;
    }

    const speed = reducedMotion ? 0 : 14;
    await typeText(line1, 'Initializing App Quiz...', run, speed);
    if (run !== introRun) return;
    if (progress) progress.style.width = '34%';

    await sleep(reducedMotion ? 0 : 120);
    await typeText(line2, 'Loading your learning space...', run, speed);
    if (run !== introRun) return;
    if (progress) progress.style.width = '68%';

    await sleep(reducedMotion ? 0 : 120);
    await typeText(line3, 'Preparing your next learning session...', run, speed);
    if (run !== introRun) return;
    ready.innerHTML = '<span aria-hidden="true">✓ </span>Ready. Let’s get started.';
    if (progress) progress.style.width = '100%';
    if (state) state.textContent = 'SYSTEM READY';

    await sleep(reducedMotion ? 0 : 180);
    welcome.textContent = 'Welcome to App Quiz.';
    welcome.classList.add('is-visible');

    await sleep(reducedMotion ? 0 : 120);
    tagline.textContent = 'Let’s learn together.';
    tagline.classList.add('is-visible');

    introDone = true;
    hideWhenReady();
  }

  const wakeTimer = window.setTimeout(() => {
    if (waking && loading && !loading.hidden) waking.hidden = false;
  }, 3000);

  window.addEventListener('atlas:ready', () => {
    appReady = true;
    window.clearTimeout(wakeTimer);
    hideWhenReady();
  }, { once: true });

  const updateConnection = () => {
    if (connection) connection.hidden = navigator.onLine;
  };
  window.addEventListener('online', updateConnection);
  window.addEventListener('offline', updateConnection);
  updateConnection();

  playIntro();
})();
