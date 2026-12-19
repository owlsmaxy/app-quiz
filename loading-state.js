(() => {
  const loading = document.getElementById('app-loading');
  const waking = document.getElementById('loading-waking');
  const connection = document.getElementById('connection-status');
  let startupFailure = '';

  const showStartupFailure = () => {
    if (!loading || loading.hidden) return;
    if (waking) {
      waking.hidden = false;
      waking.textContent = "Atlas Learn couldn't finish starting. Your saved learning data has not been changed.";
    }
    const detail = document.createElement('p');
    detail.className = 'loading-failure-detail';
    detail.textContent = startupFailure
      ? `Startup error: ${startupFailure}`
      : 'The app did not report that it was ready. This may be a script or connection problem.';
    const retry = document.createElement('button');
    retry.type = 'button';
    retry.className = 'loading-retry-button';
    retry.textContent = 'Reload Atlas Learn';
    retry.addEventListener('click', () => window.location.reload());
    loading.append(detail, retry);
  };

  // Capture errors only while the initial app screen is still waiting.
  window.addEventListener('error', event => {
    if (!loading || loading.hidden || startupFailure) return;
    const file = event.filename ? event.filename.split('/').pop() : '';
    startupFailure = [event.message || 'A script failed to load', file].filter(Boolean).join(' — ').slice(0, 220);
  });
  window.addEventListener('unhandledrejection', event => {
    if (!loading || loading.hidden || startupFailure) return;
    const reason = event.reason;
    startupFailure = String(reason?.message || reason || 'An initial request failed').slice(0, 220);
  });

  const wakeMessageTimer = window.setTimeout(() => {
    if (!loading || loading.hidden || !waking) return;
    waking.hidden = false;
    waking.textContent = 'Waking up Atlas Learn… this can take a few seconds.';
  }, 3000);
  const wakeTimer = window.setTimeout(showStartupFailure, 15000);

  window.addEventListener('atlas:ready', () => {
    if (loading) loading.hidden = true;
    window.clearTimeout(wakeMessageTimer);
    window.clearTimeout(wakeTimer);
  }, { once: true });

  const updateConnection = () => {
    if (connection) connection.hidden = navigator.onLine;
  };
  window.addEventListener('online', updateConnection);
  window.addEventListener('offline', updateConnection);
  updateConnection();
})();
