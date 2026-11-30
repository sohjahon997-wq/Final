/* IELTS Boost Final GOAT · Stage 128 PWA lifecycle and repository-portable update acceptance. */
(function (global, document) {
  'use strict';
  const RELEASE = '128.0.0-stage9-portable-deployment';
  const UPDATE_CHECK_INTERVAL = 6 * 60 * 60 * 1000;
  let started = false;
  let registration = null;
  let startPromise = null;
  let applyRequested = false;
  let reloadRequested = false;
  let hadController = false;
  let lastUpdateCheck = 0;
  let networkListenersBound = false;
  let workerListenersBound = false;
  let visibilityListenerBound = false;
  let stack = null;
  const notices = new Map();
  const timers = new Map();

  function dispatch(name, detail) {
    try { document.dispatchEvent(new CustomEvent(name, { detail })); } catch (_) {}
  }

  function ensureStack() {
    if (stack && stack.isConnected) return stack;
    stack = document.getElementById('pwaNoticeStack');
    if (stack) return stack;
    if (!document.body) return null;
    stack = document.createElement('div');
    stack.id = 'pwaNoticeStack';
    stack.className = 'pwa-notice-stack';
    stack.setAttribute('aria-label', 'Platforma holati');
    document.body.appendChild(stack);
    return stack;
  }

  function makeNotice(id, message, actions, className = '') {
    const host = ensureStack();
    if (!host) return null;
    let section = notices.get(id);
    if (!section || !section.isConnected) {
      section = document.createElement('section');
      section.className = 'pwa-notice';
      section.dataset.pwaNotice = id;
      section.setAttribute('role', 'region');
      section.setAttribute('aria-live', 'polite');
      section.setAttribute('aria-atomic', 'true');
      const content = document.createElement('p');
      content.className = 'pwa-notice-message';
      const controls = document.createElement('div');
      controls.className = 'pwa-notice-actions';
      section.append(content, controls);
      host.appendChild(section);
      notices.set(id, section);
    }
    section.className = 'pwa-notice' + (className ? ' ' + className : '');
    const content = section.querySelector('.pwa-notice-message');
    const controls = section.querySelector('.pwa-notice-actions');
    content.textContent = String(message || '');
    controls.replaceChildren();
    for (const action of actions || []) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'pwa-notice-button' + (action.primary ? ' primary' : '');
      button.textContent = action.label;
      button.addEventListener('click', action.onClick);
      controls.appendChild(button);
    }
    section.hidden = false;
    return section;
  }

  function hideNotice(id) {
    const section = notices.get(id);
    if (section) section.hidden = true;
  }

  function hideAllUpdateNotices() {
    hideNotice('update-ready');
    hideNotice('reload-ready');
  }

  function showUpdateReady() {
    if (!registration?.waiting) return;
    makeNotice('update-ready', 'Platformaning yangi versiyasi tayyor. Ochiq ishni saqlab, qulay paytda yangilashingiz mumkin.', [
      { label: 'Hozir yangilash', primary: true, onClick: applyUpdate },
      { label: 'Keyinroq', onClick: () => hideNotice('update-ready') }
    ], 'pwa-notice-update');
    dispatch('ielts-boost:update-ready', { release: RELEASE });
  }

  function showReloadReady(release) {
    makeNotice('reload-ready', `Platforma yangilandi${release ? ' · ' + release : ''}. Yangi versiyani ochish uchun sahifani yangilang.`, [
      { label: 'Sahifani yangilash', primary: true, onClick: () => { reloadRequested = true; global.location.reload(); } },
      { label: 'Keyinroq', onClick: () => hideNotice('reload-ready') }
    ], 'pwa-notice-update');
    dispatch('ielts-boost:reload-required', { release: release || RELEASE });
  }

  function showInstallReady(release) {
    makeNotice('install-ready', 'Offline rejimni yoqish uchun sahifani bir marta qayta yuklang. Hozirgi ochiq ish majburan to‘xtatilmaydi.', [
      { label: 'Hozir qayta yuklash', primary: true, onClick: () => { reloadRequested = true; global.location.reload(); } },
      { label: 'Keyinroq', onClick: () => hideNotice('install-ready') }
    ], 'pwa-notice-update');
    dispatch('ielts-boost:pwa-installed-ready', { release: release || RELEASE, reloadRequiredForControl: true });
  }

  function applyUpdate() {
    const waiting = registration?.waiting;
    if (!waiting) {
      checkForWaitingWorker();
      if (!registration?.waiting) return false;
    }
    const worker = registration.waiting;
    if (!worker) return false;
    applyRequested = true;
    hideNotice('update-ready');
    makeNotice('update-applying', 'Yangilanish faollashtirilmoqda. Saqlangan progress qurilmadagi xotirada qoladi…', [], 'pwa-notice-update');
    try { worker.postMessage({ type: 'FINAL_GOAT_SKIP_WAITING' }); }
    catch (error) {
      applyRequested = false;
      makeNotice('update-error', 'Yangilanishni boshlash imkoni bo‘lmadi: ' + String(error?.message || error), [
        { label: 'Yopish', onClick: () => hideNotice('update-error') }
      ], 'pwa-notice-error');
      return false;
    }
    return true;
  }

  function checkForWaitingWorker() {
    if (registration?.waiting && global.navigator.serviceWorker.controller) showUpdateReady();
  }

  async function checkForUpdate(force = false) {
    if (!registration || !global.navigator.onLine || document.visibilityState === 'hidden') return false;
    const now = Date.now();
    if (!force && now - lastUpdateCheck < UPDATE_CHECK_INTERVAL) return false;
    lastUpdateCheck = now;
    try {
      await registration.update();
      checkForWaitingWorker();
      return true;
    } catch (_) {
      // A temporary network failure must not affect the currently active app.
      return false;
    }
  }

  function showOffline() {
    makeNotice('network', 'Internet aloqasi yo‘q. Oldindan saqlangan darslar va audio mavjud bo‘lsa offline ishlashda davom etadi.', [], 'pwa-notice-network');
    dispatch('ielts-boost:network-offline', { online: false });
  }

  function showOnline() {
    makeNotice('network', 'Internet aloqasi tiklandi.', [], 'pwa-notice-network pwa-notice-online');
    const old = timers.get('network');
    if (old) global.clearTimeout(old);
    timers.set('network', global.setTimeout(() => hideNotice('network'), 4500));
    if (!registration) start().catch(() => {});
    else checkForUpdate(true).catch(() => {});
    dispatch('ielts-boost:network-online', { online: true });
  }

  function onControllerChange() {
    if (applyRequested) {
      applyRequested = false;
      reloadRequested = true;
      global.location.reload();
      return;
    }
    if (hadController && !reloadRequested) showReloadReady(RELEASE);
    hadController = true;
  }

  function onWorkerMessage(event) {
    const message = event.data || {};
    if (message.type === 'FINAL_GOAT_SW_ACTIVATED') {
      if (applyRequested) {
        // The worker deliberately does not clients.claim(): the accepted tab reloads
        // after activation, while tabs that chose “Keyinroq” keep their old controller.
        applyRequested = false;
        reloadRequested = true;
        global.location.reload();
        return;
      }
      if (hadController && !reloadRequested) showReloadReady(message.release);
      else if (!hadController && !reloadRequested) showInstallReady(message.release);
    }
  }

  async function start() {
    if (startPromise) return startPromise;
    if (started) return Promise.resolve({ ready: !!registration, registration });
    started = true;
    hadController = !!global.navigator?.serviceWorker?.controller;
    if (global.navigator?.onLine === false) showOffline();
    if (!networkListenersBound && global.addEventListener) {
      global.addEventListener('offline', showOffline);
      global.addEventListener('online', showOnline);
      networkListenersBound = true;
    }
    if (!global.isSecureContext || !('serviceWorker' in global.navigator)) {
      dispatch('ielts-boost:pwa-unavailable', { secureContext: !!global.isSecureContext });
      return { ready: false, reason: 'service-worker-unavailable' };
    }
    const workerApi = global.navigator.serviceWorker;
    if (!workerListenersBound) {
      workerApi.addEventListener('controllerchange', onControllerChange);
      workerApi.addEventListener('message', onWorkerMessage);
      workerListenersBound = true;
    }
    if (!visibilityListenerBound) {
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') checkForUpdate(false).catch(() => {});
      });
      visibilityListenerBound = true;
    }
    startPromise = (async () => {
      try {
        const deployment = global.IELTSBoostDeployment;
        const workerUrl = deployment?.resolve ? deployment.resolve('sw.js') : './sw.js';
        const workerScope = deployment?.baseUrl || './';
        registration = await workerApi.register(workerUrl, { scope: workerScope, updateViaCache: 'none' });
        if (registration.waiting && workerApi.controller) showUpdateReady();
        registration.addEventListener('updatefound', () => {
          const installing = registration.installing;
          if (!installing) return;
          installing.addEventListener('statechange', () => {
            if (installing.state === 'installed') {
              if (workerApi.controller && registration.waiting) showUpdateReady();
              else dispatch('ielts-boost:pwa-installed', { release: RELEASE });
            }
          });
        });
        checkForWaitingWorker();
        if (workerApi.oncontrollerchange == null) hadController = !!workerApi.controller;
        if (workerApi.controller) checkForUpdate(false).catch(() => {});
        dispatch('ielts-boost:pwa-ready', { release: RELEASE, scope: registration.scope });
        return { ready: true, registration };
      } catch (error) {
        registration = null;
        started = false;
        startPromise = null;
        dispatch('ielts-boost:pwa-error', { error: String(error?.message || error), retryOnReconnect: true });
        return { ready: false, reason: 'registration-failed', error: String(error?.message || error), retryOnReconnect: true };
      }
    })();
    return startPromise;
  }

  function getStatus() {
    return Object.freeze({
      release: RELEASE,
      started,
      registered: !!registration,
      scope: registration?.scope || null,
      controlled: !!global.navigator?.serviceWorker?.controller,
      updateWaiting: !!registration?.waiting,
      online: global.navigator?.onLine !== false
    });
  }

  const api = Object.freeze({ version: RELEASE, start, checkForUpdate, applyUpdate, getStatus });
  global.IELTSBoostPwaLifecycle = api;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => start().catch(() => {}), { once: true });
  else start().catch(() => {});
})(window, document);
