const logEl = document.getElementById('log');
const shellEl = document.getElementById('shell');
const skipBtn = document.getElementById('skip');

function log(msg) {
  logEl.textContent = `${new Date().toLocaleTimeString()} ${msg}\n${logEl.textContent}`;
}

shellEl.textContent = document.querySelector('meta[name="shell-version"]')?.content ?? 'n/a';

let reg;

async function init() {
  if (!('serviceWorker' in navigator)) {
    log('serviceWorker unsupported');
    return;
  }
  reg = await navigator.serviceWorker.register('/sw.js');
  log(`registered, state=${reg.installing?.state ?? reg.waiting?.state ?? reg.active?.state}`);

  if (reg.waiting) {
    skipBtn.hidden = false;
    log('worker waiting — нужен skipWaiting');
  }

  reg.addEventListener('updatefound', () => {
    const sw = reg.installing;
    log('updatefound');
    sw.addEventListener('statechange', () => {
      log(`installing → ${sw.state}`);
      if (reg.waiting) {
        skipBtn.hidden = false;
        log('waiting (старый всё ещё controller)');
      }
    });
  });

  navigator.serviceWorker.addEventListener('controllerchange', () => {
    log('controllerchange → reload');
    window.location.reload();
  });
}

skipBtn.addEventListener('click', () => {
  reg.waiting?.postMessage({ type: 'SKIP_WAITING' });
  log('postMessage SKIP_WAITING');
});

document.getElementById('reload').addEventListener('click', () => window.location.reload());

init();