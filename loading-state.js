(() => {
  const loading = document.getElementById('app-loading');
  const waking = document.getElementById('loading-waking');
  const connection = document.getElementById('connection-status');

  const wakeTimer = window.setTimeout(() => {
    if (waking && loading && !loading.hidden) waking.hidden = false;
  }, 3000);

  window.addEventListener('atlas:ready', () => {
    if (loading) loading.hidden = true;
    window.clearTimeout(wakeTimer);
  }, { once: true });

  const updateConnection = () => {
    if (connection) connection.hidden = navigator.onLine;
  };
  window.addEventListener('online', updateConnection);
  window.addEventListener('offline', updateConnection);
  updateConnection();
})();
