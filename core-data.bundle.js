/* IELTS Boost Stage 4 · generated factory bundle · group: core-data */
(function (global) {
  'use strict';
  const registry = global.IELTSBoostBundleFactoryRegistry;
  if (!registry || typeof registry.register !== 'function') throw new Error('Stage 4 bundle factory registry missing.');
  registry.register("assets/js/stages/stage95-storage.js", function stage4Factory_1() {
/* IELTS Boost Stage 95 · IndexedDB-first learner state storage
 * Synchronous compatibility facade backed by an async IndexedDB record store.
 * Legacy keys are migrated read-back-first; localStorage remains a write shadow until IDB commit.
 * No network sync. Existing media databases are left untouched.
 */
(function (global, document) {
  'use strict';
  const VERSION = '95.0.0-indexeddb-storage';
  const DB_NAME = 'IELTSBoostState';
  const DB_VERSION = 1;
  const STORES = Object.freeze({ records: 'records', meta: 'meta', rollback: 'rollback' });
  const APP_KEYS = Object.freeze([
    'ielts-boost-rebuilt-1.0',
    'ielts-boost-state-v1',
    'IELTSBoost_PlanA_Stage4050_v1',
    'IELTSBoost_Stage58_Fallback_v1'
  ]);
  const cache = new Map();
  const generations = new Map();
  const pending = new Map();
  let dbPromise = null;
  let db = null;
  let initialized = false;
  let mode = 'not-initialized';
  let lastError = '';
  let migratedKeys = 0;
  let persistenceGranted = false;
  let lastEstimate = null;
  let nativeStorage = null;

  const now = () => new Date().toISOString();
  const safeLocalGet = key => { try { return nativeStorage?.getItem(key) ?? null; } catch (_) { return null; } };
  const safeLocalSet = (key, value) => { if (!nativeStorage) return false; try { nativeStorage.setItem(key, String(value)); return true; } catch (_) { return false; } };
  const safeLocalRemove = key => { if (!nativeStorage) return false; try { nativeStorage.removeItem(key); return true; } catch (_) { return false; } };

  function openDatabase() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      if (!global.indexedDB) return reject(new Error('IndexedDB bu brauzerda mavjud emas.'));
      let request;
      try { request = global.indexedDB.open(DB_NAME, DB_VERSION); }
      catch (error) { reject(error); return; }
      request.onupgradeneeded = () => {
        const target = request.result;
        if (!target.objectStoreNames.contains(STORES.records)) target.createObjectStore(STORES.records, { keyPath: 'key' });
        if (!target.objectStoreNames.contains(STORES.meta)) target.createObjectStore(STORES.meta, { keyPath: 'id' });
        if (!target.objectStoreNames.contains(STORES.rollback)) target.createObjectStore(STORES.rollback, { keyPath: 'id' });
      };
      request.onsuccess = () => {
        db = request.result;
        db.onversionchange = () => { try { db.close(); } catch (_) {} db = null; dbPromise = null; };
        resolve(db);
      };
      request.onerror = () => reject(request.error || new Error('IndexedDB ochilmadi.'));
      request.onblocked = () => reject(new Error('IndexedDB boshqa tabda band. Boshqa IELTS Boost oynalarini yoping va qayta yuklang.'));
    }).catch(error => { dbPromise = null; throw error; });
    return dbPromise;
  }

  function requestValue(request) {
    return new Promise((resolve, reject) => {
      request.onsuccess = () => resolve(request.result ?? null);
      request.onerror = () => reject(request.error || new Error('IndexedDB request failed.'));
    });
  }

  async function readRecord(key) {
    const handle = await openDatabase();
    return new Promise((resolve, reject) => {
      const tx = handle.transaction(STORES.records, 'readonly');
      const request = tx.objectStore(STORES.records).get(key);
      let result = null;
      request.onsuccess = () => { result = request.result || null; };
      request.onerror = () => reject(request.error || new Error('IndexedDB yozuvi o‘qilmadi.'));
      tx.oncomplete = () => resolve(result);
      tx.onerror = () => reject(tx.error || new Error('IndexedDB read transaction failed.'));
      tx.onabort = () => reject(tx.error || new Error('IndexedDB read transaction aborted.'));
    });
  }

  async function writeRecordsAtomic(rows, backup) {
    const handle = await openDatabase();
    return new Promise((resolve, reject) => {
      const stores = [STORES.records, STORES.meta, STORES.rollback];
      const tx = handle.transaction(stores, 'readwrite');
      const records = tx.objectStore(STORES.records);
      for (const row of rows) records.put(row);
      if (backup) tx.objectStore(STORES.rollback).put(backup);
      tx.objectStore(STORES.meta).put({ id: 'stage95-migration', version: 1, updatedAt: now(), keys: rows.map(x => x.key) });
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error || new Error('IndexedDB migration transaction failed.'));
      tx.onabort = () => reject(tx.error || new Error('IndexedDB migration transaction aborted.'));
    });
  }

  async function commitRecord(key, value, deleted, generation) {
    const previous = pending.get(key) || Promise.resolve();
    const work = previous.catch(() => {}).then(async () => {
      const handle = await openDatabase();
      await new Promise((resolve, reject) => {
        const tx = handle.transaction(STORES.records, 'readwrite');
        tx.objectStore(STORES.records).put({ key, value: deleted ? null : value, deleted: !!deleted, updatedAt: now(), schemaVersion: 1 });
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error || new Error('Progress IndexedDB’ga yozilmadi.'));
        tx.onabort = () => reject(tx.error || new Error('Progress yozish bekor qilindi.'));
      });
      const check = await readRecord(key);
      if (!check || !!check.deleted !== !!deleted || (!deleted && check.value !== value)) throw new Error('IndexedDB read-back integrity tekshiruvi mos kelmadi.');
      if (generations.get(key) === generation) {
        const shadowRemoved = safeLocalRemove(key);
        if (deleted && !shadowRemoved) lastError = 'IndexedDB o‘chirish yozuvi tasdiqlandi, lekin eski localStorage compatibility nusxasini tozalash bloklandi. IndexedDB tombstone faol ilovada eski progressni yashiradi; browser storage ruxsatini tiklab qayta tekshiring.';
      }
      return true;
    });
    pending.set(key, work);
    try { return await work; }
    catch (error) {
      lastError = String(error?.message || error);
      // A failed write can be mirrored to localStorage. A failed delete cannot be
      // mirrored as the string "null": that would resurrect a stale value later.
      if (deleted) {
        mode = 'memory-only';
        lastError += ' · O‘chirish doimiy saqlanmadi; eski yozuv storage tiklanganda qaytishi mumkin.';
      } else {
        mode = safeLocalSet(key, value) ? 'degraded-local-shadow' : 'memory-only';
        if (mode === 'memory-only') lastError += ' · Progress faqat joriy tab sessiyasida saqlanadi.';
      }
      throw error;
    }
    finally { if (pending.get(key) === work) pending.delete(key); }
  }

  async function migrate() {
    const handle = await openDatabase();
    const localRows = APP_KEYS.map(key => ({ key, value: safeLocalGet(key) })).filter(row => row.value !== null);
    const idbRows = await Promise.all(APP_KEYS.map(key => readRecord(key)));
    const chosen = new Map();
    let changed = false;
    for (let i = 0; i < APP_KEYS.length; i++) {
      const key = APP_KEYS[i], local = safeLocalGet(key), record = idbRows[i];
      if (local !== null && !record?.deleted) {
        // An ordinary local shadow may be newer than an uncommitted/older IDB value.
        // A verified IDB tombstone is different: it is the durable delete decision and
        // must win over a stale compatibility shadow that the browser refused to remove.
        if (!record || record.value !== local) changed = true;
        chosen.set(key, { key, value: local, deleted: false, updatedAt: now(), schemaVersion: 1 });
      } else if (record) {
        if (local !== null && record.deleted) changed = true;
        chosen.set(key, record);
      }
    }
    const rows = [...chosen.values()];
    const backup = localRows.length ? {
      id: 'stage95-pre-migration-v1', createdAt: now(), keys: localRows,
      note: 'Verified localStorage source snapshot, retained inside IndexedDB rollback store.'
    } : null;
    if (changed || backup) await writeRecordsAtomic(rows, backup);
    // Verify every copied value before removing any localStorage source key.
    for (const [key, expected] of chosen.entries()) {
      const actual = await readRecord(key);
      if (!actual || !!actual.deleted !== !!expected.deleted || (!expected.deleted && actual.value !== expected.value)) {
        throw new Error('Migration read-back mismatch: ' + key + '. Source localStorage retained.');
      }
    }
    for (const [key, row] of chosen.entries()) {
      cache.set(key, row.deleted ? null : row.value);
      if (safeLocalGet(key) !== null && !safeLocalRemove(key) && row.deleted) {
        lastError = 'IndexedDB tombstone eski progressni faol ilovada yashirdi, lekin stale localStorage nusxasini tozalash bloklandi.';
      }
      migratedKeys++;
    }
    mode = 'indexeddb-first';
    return { migratedKeys, localSourceKeys: localRows.length, indexedDbRecords: rows.length };
  }

  async function init() {
    if (initialized) return getStatus();
    try { nativeStorage = global.localStorage; } catch (_) { nativeStorage = null; }
    try {
      await migrate();
      initialized = true;
      try {
        if (global.navigator?.storage?.persist) persistenceGranted = await global.navigator.storage.persist();
        else if (global.navigator?.storage?.persisted) persistenceGranted = await global.navigator.storage.persisted();
      } catch (_) { persistenceGranted = false; }
      await estimateStorage();
      return getStatus();
    } catch (error) {
      lastError = String(error?.message || error);
      mode = nativeStorage ? 'localstorage-fallback' : 'memory-only';
      // Keep source values intact. If neither durable store is usable, continue only in
      // an explicitly session-only cache; never claim that progress is persistent.
      for (const key of APP_KEYS) cache.set(key, safeLocalGet(key));
      initialized = true;
      return getStatus();
    }
  }

  function getItem(key) {
    key = String(key);
    if (cache.has(key)) return cache.get(key);
    return mode === 'memory-only' ? null : safeLocalGet(key);
  }

  function setItem(key, value) {
    key = String(key); value = String(value);
    cache.set(key, value);
    // In memory-only mode the current tab remains usable, but no persistence is promised.
    if (mode === 'memory-only') return true;
    // A temporary synchronous shadow closes the tab-crash window until IDB commit + read-back.
    const shadowSaved = safeLocalSet(key, value);
    if (mode === 'localstorage-fallback' || !dbPromise) {
      if (!shadowSaved) {
        mode = 'memory-only';
        lastError = 'IndexedDB va localStorage yozuvi mavjud emas; yangi progress faqat shu tab sessiyasida saqlanadi.';
        return true;
      }
      return true;
    }
    const generation = (generations.get(key) || 0) + 1;
    generations.set(key, generation);
    commitRecord(key, value, false, generation).catch(() => {});
    return true;
  }

  function removeItem(key) {
    key = String(key);
    cache.set(key, null);
    if (mode === 'memory-only') return true;
    // Clear the compatibility shadow immediately. If IndexedDB deletion then fails,
    // the status degrades to session-only rather than pretending the delete is durable.
    const shadowRemoved = safeLocalRemove(key);
    if (mode === 'localstorage-fallback' || !dbPromise) {
      if (!shadowRemoved) {
        mode = 'memory-only';
        lastError = 'IndexedDB o‘chiq va localStorage’dan yozuvni o‘chirish ham muvaffaqiyatsiz; o‘zgarish faqat joriy tab xotirasida.';
      }
      return true;
    }
    const generation = (generations.get(key) || 0) + 1;
    generations.set(key, generation);
    commitRecord(key, null, true, generation).catch(() => {});
    return true;
  }

  function clear() { for (const key of APP_KEYS) removeItem(key); }

  async function flush() { await Promise.all([...pending.values()].map(p => p.catch(error => { throw error; }))); return true; }

  async function estimateStorage() {
    try {
      const estimate = await global.navigator?.storage?.estimate?.();
      if (!estimate) return null;
      lastEstimate = { usage: Number(estimate.usage || 0), quota: Number(estimate.quota || 0), usageDetails: estimate.usageDetails || null };
      return lastEstimate;
    } catch (_) { return null; }
  }

  async function requestPersistence() {
    if (!global.navigator?.storage?.persist) return { supported: false, granted: false };
    try { persistenceGranted = !!(await global.navigator.storage.persist()); }
    catch (_) { persistenceGranted = false; }
    return { supported: true, granted: persistenceGranted };
  }

  async function checkQuota(incomingBytes = 0, threshold = 0.92) {
    const estimate = await estimateStorage();
    if (!estimate?.quota) return { supported: false, ok: true, estimate };
    const projected = estimate.usage + Math.max(0, Number(incomingBytes) || 0);
    return { supported: true, ok: projected <= estimate.quota * threshold, projected, estimate, threshold };
  }

  async function readPreMigrationSnapshot() {
    const handle = await openDatabase();
    return new Promise((resolve, reject) => {
      const tx = handle.transaction(STORES.rollback, 'readonly');
      const request = tx.objectStore(STORES.rollback).get('stage95-pre-migration-v1');
      let result = null;
      request.onsuccess = () => { result = request.result || null; };
      request.onerror = () => reject(request.error || new Error('Pre-migration rollback record o‘qilmadi.'));
      tx.oncomplete = () => resolve(result);
      tx.onerror = () => reject(tx.error || new Error('Rollback read transaction failed.'));
      tx.onabort = () => reject(tx.error || new Error('Rollback read transaction aborted.'));
    });
  }

  async function exportRecoverySnapshot() {
    if (mode === 'memory-only') throw new Error('Recovery export mavjud emas: progress faqat joriy tab sessiyasida. Durable storage tiklangach backup yarating.');
    await flush();
    const rows = [];
    if (mode === 'localstorage-fallback' || mode === 'degraded-local-shadow') {
      for (const key of APP_KEYS) {
        const value = cache.has(key) ? cache.get(key) : safeLocalGet(key);
        if (value !== null && value !== undefined) rows.push({ key, value, updatedAt: '' });
      }
    } else {
      for (const key of APP_KEYS) {
        const row = await readRecord(key);
        if (row && !row.deleted) rows.push({ key, value: row.value, updatedAt: row.updatedAt || '' });
      }
    }
    const previous = mode === 'localstorage-fallback' || mode === 'degraded-local-shadow' ? null : await readPreMigrationSnapshot();
    const preMigrationSnapshot = previous ? {
      createdAt: previous.createdAt || '',
      note: previous.note || 'Verified pre-migration compatibility snapshot',
      keys: (previous.keys || []).map(row => ({ key: row.key, value: row.value }))
    } : null;
    return { format: 'IELTSBoost.Stage95.StorageRecovery', schemaVersion: 1, createdAt: now(), database: mode === 'localstorage-fallback' || mode === 'degraded-local-shadow' ? null : DB_NAME, storageMode: mode, records: rows, preMigrationSnapshot };
  }

  async function restoreToCompatibilityStorage() {
    if (mode === 'memory-only') throw new Error('Restore mavjud emas: durable storage ishlamayapti. Avval browser storage ruxsatlarini tekshiring.');
    await flush();
    const rows = await exportRecoverySnapshot();
    const restored = [];
    if (mode === 'localstorage-fallback' || mode === 'degraded-local-shadow') {
      for (const key of APP_KEYS) {
        const value = cache.has(key) ? cache.get(key) : safeLocalGet(key);
        if (value == null) { safeLocalRemove(key); continue; }
        if (!safeLocalSet(key, value)) throw new Error('LocalStorage recovery write failed: ' + key);
        restored.push(key);
      }
      return { restoredKeys: restored, warning: 'LocalStorage is the active durable fallback. No application progress was deleted.' };
    }
    for (const row of rows.records) {
      if (!safeLocalSet(row.key, row.value)) throw new Error('LocalStorage recovery write failed: ' + row.key);
      restored.push(row.key);
    }
    return { restoredKeys: restored, warning: 'IndexedDB records were retained. No application progress was deleted.' };
  }

  function getStatus() {
    let appKeyCount = 0;
    for (const key of APP_KEYS) if (cache.get(key) != null) appKeyCount++;
    return {
      version: VERSION, database: DB_NAME, mode, ready: initialized,
      durable: mode === 'indexeddb-first' || mode === 'localstorage-fallback' || mode === 'degraded-local-shadow',
      sessionOnly: mode === 'memory-only',
      migratedKeys, appKeyCount, pendingWrites: pending.size,
      persistenceGranted, persistenceSupported: !!global.navigator?.storage?.persist,
      quotaSupported: !!global.navigator?.storage?.estimate,
      estimate: lastEstimate, quotaRatio: lastEstimate?.quota ? lastEstimate.usage / lastEstimate.quota : null,
      storageAtRisk: !!(lastEstimate?.quota && lastEstimate.usage / lastEstimate.quota >= 0.92), lastError,
      keys: APP_KEYS.slice()
    };
  }

  const api = Object.freeze({
    version: VERSION, database: DB_NAME, appKeys: APP_KEYS,
    init, getItem, setItem, removeItem, clear, flush,
    estimateStorage, requestPersistence, checkQuota,
    exportRecoverySnapshot, restoreToCompatibilityStorage, getStatus
  });
  global.IELTSBoostStage95Storage = api;

  function renderStatus() {
    const status = getStatus();
    const size = status.estimate?.usage != null ? `${(status.estimate.usage / 1048576).toFixed(1)} MB / ${status.estimate.quota ? (status.estimate.quota / 1048576).toFixed(0) + ' MB' : '—'}` : 'Brauzer estimate bermadi';
    const modeLabel = status.mode === 'indexeddb-first' ? 'IndexedDB · active' : status.mode === 'localstorage-fallback' ? 'LocalStorage fallback · tekshiruv kerak' : status.mode === 'memory-only' ? 'Session-only · doimiy saqlanmaydi' : status.mode;
    const tone = status.mode === 'indexeddb-first' && !status.storageAtRisk ? 'good' : 'warn';
    const durabilityNote = status.sessionOnly ? 'IndexedDB va localStorage ishlamayapti. Yangi progress faqat shu tab ochiq turgan vaqt davomida saqlanadi; tab yopilsa yo‘qolishi mumkin. Platformadan chiqishdan oldin backup imkoniyati tiklanganini tekshir.' : status.mode === 'localstorage-fallback' ? 'IndexedDB ishlamadi. Progress localStorage’da saqlanadi; muntazam backup tavsiya etiladi.' : 'Progress shu qurilmada saqlanadi. Browser storage o‘chirilishi yoki quota cheklovi xavfi uchun backupni muntazam eksport qil.';
    const quotaLabel = status.storageAtRisk ? ' · quota near limit' : ''; 
    return `<section class="card s95-storage-card" style="margin-top:14px"><div class="between"><div><h2>Stage 95 · IndexedDB-first storage</h2><p class="muted small">Progress, drafts, FSRS, Error Log va Speaking metadata qurilmaning mavjud storage mexanizmida lokal saqlanadi. Serverga avtomatik yuborilmaydi.</p></div><span class="pill ${tone}">${modeLabel}${quotaLabel}</span></div><div class="grid three"><div><small>Progress records</small><b>${status.appKeyCount} / ${APP_KEYS.length}</b></div><div><small>Pending writes</small><b>${status.pendingWrites}</b></div><div><small>Storage usage / quota</small><b>${size}</b></div></div><p class="muted tiny">${durabilityNote} Persistent storage: ${status.persistenceGranted ? 'Granted' : status.persistenceSupported ? 'Not granted / unavailable' : 'API not supported'}.</p><div class="row"><button class="btn small outline" type="button" data-s95-refresh>Refresh storage status</button><button class="btn small outline" type="button" data-s95-persist ${status.sessionOnly ? 'disabled' : ''}>Request persistent storage</button><button class="btn small outline" type="button" data-s95-export ${status.sessionOnly ? 'disabled' : ''}>Export recovery JSON</button><button class="btn small outline" type="button" data-s95-restore-shadow ${status.sessionOnly ? 'disabled' : ''}>Restore compatibility copy</button></div><p class="muted tiny" data-s95-status role="status" aria-live="polite">${status.lastError ? 'Last warning: ' + status.lastError.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])) : 'Automatic migration verified; latest writes are mirrored until IndexedDB confirms them.'}</p></section>`;
  }

  global.IELTSBoostStage95StorageMarkup = renderStatus;
  document.addEventListener('click', async event => {
    const button = event.target?.closest?.('[data-s95-refresh],[data-s95-persist],[data-s95-export],[data-s95-restore-shadow]');
    if (!button) return;
    const statusNode = document.querySelector('[data-s95-status]');
    try {
      if (button.matches('[data-s95-refresh]')) { await flush(); await estimateStorage(); if (statusNode) statusNode.textContent = 'Storage status yangilandi.'; }
      else if (button.matches('[data-s95-persist]')) { const result = await requestPersistence(); if (statusNode) statusNode.textContent = result.granted ? 'Persistent storage granted.' : result.supported ? 'Brauzer persistent storage so‘rovini bermadi. Backupni muntazam saqlang.' : 'Bu brauzer persist() API’ni qo‘llab-quvvatlamaydi.'; }
      else if (button.matches('[data-s95-export]')) {
        const snapshot = await exportRecoverySnapshot();
        const blob = new Blob([JSON.stringify(snapshot, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob), link = document.createElement('a');
        link.href = url; link.download = `IELTS_Boost_Stage95_Recovery_${new Date().toISOString().replace(/[:.]/g, '-')}.json`;
        document.body.appendChild(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 30000);
        if (statusNode) statusNode.textContent = `Recovery snapshot eksport qilindi · ${snapshot.records.length} current key · ${snapshot.preMigrationSnapshot?.keys?.length || 0} pre-migration key.`;
      }
      else if (button.matches('[data-s95-restore-shadow]')) {
        const result = await restoreToCompatibilityStorage();
        if (statusNode) statusNode.textContent = `${result.restoredKeys.length} ta compatibility copy tiklandi. IndexedDB ma’lumotlari o‘chirilmagan.`;
      }
    } catch (error) { if (statusNode) statusNode.textContent = `Storage amali bajarilmadi: ${error.message || error}`; }
  }, true);
})(window, document);

  });
  registry.register("assets/js/core/stage96-data-loader.js", function stage4Factory_2() {
/* IELTS Boost Stage 96/125 — integrity-checked weekly curriculum package loader.
 * Original 84 day shards remain losslessly archived; runtime fetches only the requested week.
 * The next day is hydrated while idle only when it belongs to the already loaded week;
 * crossing a week boundary never triggers an unsolicited seven-day download.
 */
(function (global, document) {
  'use strict';
  const VERSION = '96.0.0-lazy-data';
  const CONTRACT = global.IELTSBoostContract;
  const MANIFEST_URL = './data/weekly-curriculum-manifest.json';
  const WEEKLY_MANIFEST_SHA256 = '966808ea3dd275a3a181fb3cf75a379318845ea81a7fbece975181dd61c988c1';
  const loadedDays = new Set();
  const pendingDays = new Map();
  const loadedWeeks = new Map(); // Temporary payload maps exist only until all seven days in a week are hydrated.
  const loadedWeekPackages = new Set();
  const pendingWeeks = new Map();
  let base = null;
  let manifest = null;
  let manifestPromise = null;
  let patterns = null;
  let patternsPromise = null;
  let lastError = '';
  let digestState = 'unavailable';
  let prefetchQueued = new Set();

  function sha256Hex(buffer) {
    return global.crypto && global.crypto.subtle && global.isSecureContext
      ? global.crypto.subtle.digest('SHA-256', buffer).then(digest => Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join(''))
      : Promise.resolve(null);
  }
  async function verify(buffer, expected, label) {
    const actual = await sha256Hex(buffer);
    if (actual === null) return 'unavailable';
    if (actual !== expected) throw new Error(label + ' SHA-256 tekshiruvidan o‘tmadi.');
    return 'verified';
  }
  function appBase() {
    if (base) return base;
    const node = document.getElementById('appData');
    if (!node) throw new Error('Stage 96: bootstrap app-data topilmadi.');
    base = JSON.parse(node.textContent || '{}');
    if (!base.stage96Index || base.stage96Index.days !== 84 || !Array.isArray(base.stage96Index.daySummaries) || base.stage96Index.daySummaries.length !== 84) {
      throw new Error('Stage 96: day index schema xato.');
    }
    return base;
  }
  async function loadManifest() {
    if (manifest) return manifest;
    if (manifestPromise) return manifestPromise;
    manifestPromise = (async () => {
      if (!/^[0-9a-f]{64}$/.test(WEEKLY_MANIFEST_SHA256)) throw new Error('Stage 125 weekly manifest hash anchor missing.');
      const response = await fetch(MANIFEST_URL, { cache: 'no-cache', credentials: 'same-origin' });
      if (!response.ok) throw new Error('Weekly curriculum manifest HTTP ' + response.status);
      const buffer = await response.arrayBuffer();
      digestState = await verify(buffer, WEEKLY_MANIFEST_SHA256, 'weekly-curriculum-manifest.json');
      const parsed = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(buffer));
      if (parsed.schemaVersion !== 1 || parsed.release !== '125.0.0-weekly-curriculum' ||
          parsed.packageType !== 'weekly-curriculum-manifest' || !Array.isArray(parsed.weeks) || parsed.weeks.length !== 12 ||
          !Array.isArray(parsed.days) || parsed.days.length !== 84 || parsed.weeks.length !== 12) {
        throw new Error('Weekly curriculum manifest schema/release invalid.');
      }
      const seenDays = new Set();
      for (let i = 0; i < parsed.weeks.length; i++) {
        const row = parsed.weeks[i], start = i * 7 + 1, end = start + 6;
        if (row.week !== i + 1 || row.start_day !== start || row.end_day !== end || row.day_count !== 7 ||
            row.file !== `./data/weeks/week-${String(i + 1).padStart(2, '0')}.json` ||
            !/^[0-9a-f]{64}$/.test(row.sha256 || '') || !Number.isInteger(row.bytes) || row.bytes <= 0) {
          throw new Error('Weekly package manifest row invalid: ' + (i + 1));
        }
      }
      for (let i = 0; i < parsed.days.length; i++) {
        const row = parsed.days[i], day = i + 1, week = Math.floor(i / 7) + 1, slot = i % 7;
        const audio = row && row.audio;
        if (!row || row.day !== day || row.week !== week || row.slot !== slot || seenDays.has(row.day) ||
            row.source_file !== `./data/days/day-${String(day).padStart(2, '0')}.json` ||
            !/^[0-9a-f]{64}$/.test(row.source_sha256 || '') || !Number.isInteger(row.source_bytes) || row.source_bytes <= 0 ||
            !audio || audio.asset !== `./audio/listening-day-${String(day).padStart(2, '0')}.mp3` ||
            !/^[0-9a-f]{64}$/.test(audio.sha256 || '') || !/^[0-9a-f]{64}$/.test(audio.transcript_sha256 || '') ||
            !Number.isFinite(audio.duration_seconds) || audio.duration_seconds <= 0 ||
            !audio.voice_assignment || !['male', 'female'].includes(audio.voice_assignment.Host) || !['male', 'female'].includes(audio.voice_assignment.Guest)) {
          throw new Error('Weekly day catalog row invalid: ' + day);
        }
        seenDays.add(day);
      }
      if (!parsed.patterns || parsed.patterns.count !== CONTRACT.requiredCurriculum.patterns ||
          parsed.patterns.file !== './data/patterns.json' || !/^[0-9a-f]{64}$/.test(parsed.patterns.sha256 || '') ||
          !parsed.base || parsed.base.file !== './data/app-data.json') {
        throw new Error('Weekly patterns/base manifest entries invalid.');
      }
      const app = appBase();
      if (parsed.sourceIntegrity?.originalAppDataSha256 !== app.stage96Index.sourceIntegrity.originalAppDataSha256 ||
          parsed.sourceIntegrity?.originalCanonicalSha256 !== app.stage96Index.sourceIntegrity.originalCanonicalSha256) {
        throw new Error('Weekly data base/source fingerprint mismatch.');
      }
      manifest = parsed;
      return manifest;
    })().catch(error => { manifestPromise = null; lastError = String(error && (error.message || error)); throw error; });
    return manifestPromise;
  }
  async function fetchJSON(row, label) {
    const response = await fetch(row.file, { cache: 'default', credentials: 'same-origin' });
    if (!response.ok) throw new Error(label + ' HTTP ' + response.status);
    const buffer = await response.arrayBuffer();
    if (row.bytes && buffer.byteLength !== row.bytes) throw new Error(label + ' byte length mos emas.');
    const state = await verify(buffer, row.sha256, label);
    const parsed = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(buffer));
    return { parsed, digest: state, bytes: buffer.byteLength };
  }
  function validateDayPayload(shard, expectedDay, row) {
    if (!shard || shard.schemaVersion !== 1 || shard.day !== expectedDay || shard.plan?.day !== expectedDay ||
        shard.core?.day !== expectedDay || shard.resources?.day !== expectedDay) {
      throw new Error(`Day ${expectedDay}: weekly payload schema/day identity mos emas.`);
    }
    const listening = shard.core?.listening;
    if (!listening || !Array.isArray(listening.questions) || listening.questions.length !== 5 ||
        typeof listening.script !== 'string' || listening.audio_asset !== row.audio.asset ||
        listening.audio_sha256 !== row.audio.sha256 ||
        Math.abs(Number(listening.audio_duration_seconds) - Number(row.audio.duration_seconds)) > 0.01 ||
        listening.audio_transcript_sha256 !== row.audio.transcript_sha256 ||
        JSON.stringify(listening.audio_gender_profiles) !== JSON.stringify(row.audio.voice_assignment)) {
      throw new Error(`Day ${expectedDay}: audio metadata/Listening schema canonical manifest bilan mos emas.`);
    }
    return shard;
  }
  async function ensureWeek(weekNo) {
    const week = Number(weekNo);
    if (!Number.isInteger(week) || week < 1 || week > 12) throw new RangeError('Week 1–12 oralig‘ida bo‘lishi kerak.');
    if (loadedWeeks.has(week)) return loadedWeeks.get(week);
    // If the raw map was released, all seven days are already hydrated in appBase().
    if (loadedWeekPackages.has(week)) return null;
    if (pendingWeeks.has(week)) return pendingWeeks.get(week);
    const task = (async () => {
      const mf = await loadManifest();
      const row = mf.weeks[week - 1];
      const result = await fetchJSON(row, `Week ${String(week).padStart(2, '0')}`);
      const pack = result.parsed;
      if (pack.schemaVersion !== 1 || pack.packageType !== 'weekly-curriculum' || pack.week !== week ||
          pack.startDay !== row.start_day || pack.endDay !== row.end_day || !Array.isArray(pack.days) || pack.days.length !== 7) {
        throw new Error(`Week ${week}: package header/schema invalid.`);
      }
      const dayMap = new Map();
      for (let slot = 0; slot < 7; slot++) {
        const day = row.start_day + slot;
        const shard = validateDayPayload(pack.days[slot], day, mf.days[day - 1]);
        if (dayMap.has(day)) throw new Error(`Week ${week}: duplicate day ${day}.`);
        dayMap.set(day, shard);
      }
      loadedWeeks.set(week, dayMap);
      loadedWeekPackages.add(week);
      return dayMap;
    })().catch(error => { lastError = String(error && (error.message || error)); throw error; }).finally(() => pendingWeeks.delete(week));
    pendingWeeks.set(week, task);
    return task;
  }
  function prefetchOne(dayNo) {
    const current = Number(dayNo);
    const target = current + 1;
    if (!Number.isInteger(current) || current < 1 || current > 84 || target > 84 ||
        Math.floor((current - 1) / 7) !== Math.floor((target - 1) / 7) ||
        loadedDays.has(target) || prefetchQueued.has(target)) return;
    prefetchQueued.add(target);
    const schedule = global.requestIdleCallback || ((fn) => global.setTimeout(fn, 800));
    schedule(() => ensureDay(target, { prefetch: true }).catch(() => {}).finally(() => prefetchQueued.delete(target)), { timeout: 2500 });
  }
  async function ensureDay(dayNo, options = {}) {
    const n = Number(dayNo);
    if (!Number.isInteger(n) || n < 1 || n > 84) throw new RangeError('Day 1–84 oralig‘ida bo‘lishi kerak.');
    const app = appBase();
    if (loadedDays.has(n)) return getDayPayload(n);
    if (pendingDays.has(n)) return pendingDays.get(n);
    const task = (async () => {
      const mf = await loadManifest();
      const row = mf.days[n - 1];
      const weekData = await ensureWeek(row.week);
      const shard = weekData?.get(n);
      if (!shard) throw new Error(`Day ${n}: verified week package does not contain the requested day.`);
      const idx = n - 1;
      // Commit only after the full weekly package and canonical audio metadata passed validation.
      Object.assign(app.plan.days[idx], shard.plan);
      Object.assign(app.core.days[idx], shard.core);
      Object.assign(app.resources.days[idx], shard.resources);
      loadedDays.add(n);
      const weekRow = mf.weeks[row.week - 1];
      let completeWeek = true;
      for (let day = weekRow.start_day; day <= weekRow.end_day; day++) { if (!loadedDays.has(day)) { completeWeek = false; break; } }
      // The application arrays now own the hydrated day data; release the temporary Map
      // and its seven wrapper objects once every day from this week has been committed.
      if (completeWeek) loadedWeeks.delete(row.week);
      if (!options.prefetch) prefetchOne(n);
      return shard;
    })().catch(error => { lastError = String(error && (error.message || error)); throw error; }).finally(() => pendingDays.delete(n));
    pendingDays.set(n, task);
    return task;
  }
  function getDayPayload(dayNo) {
    const n = Number(dayNo), idx = n - 1, app = appBase();
    if (!loadedDays.has(n)) return null;
    return { day: n, plan: app.plan.days[idx], core: app.core.days[idx], resources: app.resources.days[idx] };
  }
  async function ensurePatterns() {
    if (patterns) return patterns;
    if (patternsPromise) return patternsPromise;
    patternsPromise = (async () => {
      const mf = await loadManifest();
      const result = await fetchJSON(mf.patterns, 'Patterns bank');
      if (result.parsed.schemaVersion !== 1 || !Array.isArray(result.parsed.patterns) || result.parsed.patterns.length !== mf.patterns.count) {
        throw new Error('Patterns bank: 864 item schema tekshiruvidan o‘tmadi.');
      }
      patterns = result.parsed.patterns;
      return patterns;
    })().catch(error => { patternsPromise = null; lastError = String(error && (error.message || error)); throw error; });
    return patternsPromise;
  }
  function getSavedDay() {
    const key = CONTRACT && CONTRACT.storage && CONTRACT.storage.main;
    try {
      const raw = global.IELTSBoostStage95Storage?.getItem?.(key) ?? global.localStorage?.getItem(key);
      const state = raw ? JSON.parse(raw) : null;
      const n = Number(state && state.day);
      return Number.isInteger(n) && n >= 1 && n <= 84 ? n : 1;
    } catch (_) { return 1; }
  }
  async function init() {
    const app = appBase();
    const mf = await loadManifest();
    const selectedDay = getSavedDay();
    await ensureDay(selectedDay);
    return Object.freeze({ version: VERSION, ready: true, days: mf.days.length, weeks: mf.weeks.length,
      loadedDays: loadedDays.size, loadedWeeks: loadedWeekPackages.size, patterns: mf.patterns.count, selectedDay,
      baseBytes: mf.base.bytes, originalAppDataSha256: mf.sourceIntegrity.originalAppDataSha256,
      digest: digestState, mode: 'selected-week-package-plus-one-idle-day-hydration' });
  }
  global.IELTSBoostStage96Data = Object.freeze({
    version: VERSION, init, ensureDay, ensurePatterns, getBaseData: appBase, getDayPayload,
    getDaySummaries: () => appBase().stage96Index.daySummaries,
    isDayLoaded: n => loadedDays.has(Number(n)),
    getLoadedDays: () => Array.from(loadedDays).sort((a,b)=>a-b),
    getLoadedWeeks: () => Array.from(loadedWeekPackages).sort((a,b)=>a-b),
    getPatterns: () => patterns,
    getStatus: () => Object.freeze({ version: VERSION, loadedDays: Array.from(loadedDays).sort((a,b)=>a-b),
      loadedWeeks: Array.from(loadedWeekPackages).sort((a,b)=>a-b), temporaryWeekPayloads: loadedWeeks.size, patternsLoaded: !!patterns,
      manifestReady: !!manifest, digest: digestState, lastError })
  });
  document.addEventListener('click', event => {
    const retry = event.target && event.target.closest && event.target.closest('[data-stage96-retry]');
    if (!retry) return;
    const n = Number(retry.dataset.stage96Retry || getSavedDay());
    const host = document.getElementById('app');
    retry.disabled = true;
    ensureDay(n).then(() => global.render && global.render()).catch(error => { lastError = String(error.message || error); if (host) host.insertAdjacentHTML('beforeend', `<p class="stage96-error" role="alert">${String(lastError).replace(/[&<>]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]))}</p>`); }).finally(() => { retry.disabled = false; });
  });
})(window, document);

  });
  registry.register("assets/js/core/vocabulary-shard-loader.js", function stage4Factory_3() {
/* IELTS Boost Stage118 — integrity-checked, bounded-concurrency vocabulary shards.
 * The original 19K word records are preserved byte-for-byte as the source of each shard.
 * Production routes must use this API; the legacy monolithic JSON is not published.
 */
(function (global, document) {
  'use strict';

  const VERSION = '118.0.0-vocabulary-shards';
  const MANIFEST_URL = './data/vocabulary/manifest.json';
  const SEARCH_MANIFEST_URL = './data/vocabulary-search/manifest.json';
  const EXPECTED_SEARCH_MANIFEST_SHA = global.IELTSBoostContract && global.IELTSBoostContract.vocabularySearchManifestSha256;
  const EXPECTED_MANIFEST_SHA = global.IELTSBoostContract && global.IELTSBoostContract.vocabularyManifestSha256;
  const EXPECTED_WORDS = global.IELTSBoostContract && global.IELTSBoostContract.requiredCurriculum && global.IELTSBoostContract.requiredCurriculum.vocabularyIndex;
  const MAX_CONCURRENCY = 3;
  const manifestState = { value: null, promise: null, digest: 'unavailable' };
  const shardValues = new Map();
  const shardPromises = new Map();
  const searchManifestState = { value: null, promise: null, digest: 'unavailable' };
  const searchShardValues = new Map();
  const searchShardPromises = new Map();
  let searchIndexRows = null;
  let searchIndexPromise = null;
  let retainAllShards = false;
  let allWords = null;
  let allPromise = null;
  let loadedWordCount = 0;
  let lastError = '';

  function emitProgress(phase, shardId) {
    const detail = Object.freeze({
      version: VERSION,
      phase,
      shardId: Number.isInteger(shardId) ? shardId : null,
      loadedShards: shardValues.size,
      totalShards: manifestState.value ? manifestState.value.shardCount : 0,
      loadedWords: loadedWordCount,
      totalWords: manifestState.value ? manifestState.value.wordCount : EXPECTED_WORDS || 19000
    });
    if (typeof global.dispatchEvent === 'function' && typeof global.CustomEvent === 'function') {
      global.dispatchEvent(new global.CustomEvent('ielts-boost:vocabulary-progress', { detail }));
    }
    return detail;
  }

  function fail(message) { throw new Error('Vocabulary shards: ' + message); }

  async function sha256Hex(buffer) {
    if (!global.crypto || !global.crypto.subtle || !global.isSecureContext) return null;
    const digest = await global.crypto.subtle.digest('SHA-256', buffer);
    return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
  }

  async function verifyDigest(buffer, expected, label) {
    const actual = await sha256Hex(buffer);
    if (actual === null) return 'unavailable';
    if (actual !== expected) fail(label + ' SHA-256 tekshiruvdan o‘tmadi.');
    return 'verified';
  }

  function validateManifest(parsed) {
    if (!parsed || parsed.schemaVersion !== 1 || parsed.release !== VERSION) fail('manifest schema/release mos emas.');
    if (parsed.wordCount !== EXPECTED_WORDS || parsed.wordCount !== 19000) fail('umumiy yozuvlar soni 19,000 emas.');
    if (!Number.isInteger(parsed.shardSize) || parsed.shardSize < 250 || parsed.shardSize > 2000) fail('shardSize ruxsat etilgan chegarada emas.');
    if (!Number.isInteger(parsed.shardCount) || !Array.isArray(parsed.shards) || parsed.shards.length !== parsed.shardCount) fail('shard ro‘yxati yaroqsiz.');
    if (!parsed.integrity || parsed.integrity.algorithm !== 'SHA-256' || parsed.integrity.encoding !== 'UTF-8' || parsed.integrity.idPolicy !== 'contiguous-one-based') fail('integrity policy mos emas.');

    let nextId = 1;
    let total = 0;
    const seenFiles = new Set();
    for (let index = 0; index < parsed.shards.length; index += 1) {
      const row = parsed.shards[index];
      const expectedId = index + 1;
      const expectedFile = './data/vocabulary/shard-' + String(expectedId).padStart(2, '0') + '.json';
      if (!row || row.id !== expectedId || row.file !== expectedFile || seenFiles.has(row.file)) fail('shard tartibi yoki fayl yo‘li noto‘g‘ri: ' + expectedId);
      if (row.startId !== nextId || !Number.isInteger(row.endId) || row.endId < row.startId) fail('ID intervali uzilgan: shard ' + expectedId);
      if (row.wordCount !== row.endId - row.startId + 1 || row.wordCount > parsed.shardSize) fail('shard wordCount noto‘g‘ri: ' + expectedId);
      if (!Number.isInteger(row.bytes) || row.bytes <= 0 || !/^[0-9a-f]{64}$/.test(row.sha256 || '')) fail('shard metadata yoki hash noto‘g‘ri: ' + expectedId);
      seenFiles.add(row.file);
      nextId = row.endId + 1;
      total += row.wordCount;
    }
    if (total !== parsed.wordCount || nextId !== parsed.wordCount + 1) fail('manifest barcha 19,000 ID ni uzluksiz qamrab olmaydi.');
    return parsed;
  }

  async function loadManifest() {
    if (manifestState.value) return manifestState.value;
    if (manifestState.promise) return manifestState.promise;
    manifestState.promise = (async () => {
      if (!/^[0-9a-f]{64}$/.test(EXPECTED_MANIFEST_SHA || '')) fail('pinned manifest SHA-256 contract topilmadi.');
      const response = await fetch(MANIFEST_URL, { cache: 'no-cache', credentials: 'same-origin' });
      if (!response.ok) fail('manifest HTTP ' + response.status);
      const buffer = await response.arrayBuffer();
      manifestState.digest = await verifyDigest(buffer, EXPECTED_MANIFEST_SHA, 'manifest.json');
      const source = new TextDecoder('utf-8', { fatal: true }).decode(buffer);
      const parsed = validateManifest(JSON.parse(source));
      if (parsed.sourceSha256 !== global.IELTSBoostContract.vocabularySha256) fail('manba dataset fingerprint contract bilan mos emas.');
      manifestState.value = parsed;
      emitProgress('manifest-ready');
      return parsed;
    })().catch(error => {
      manifestState.promise = null;
      lastError = String(error && (error.message || error));
      throw error;
    });
    return manifestState.promise;
  }

  function validateShard(parsed, row) {
    if (!parsed || parsed.schemaVersion !== 1 || parsed.shardId !== row.id || parsed.startId !== row.startId || parsed.endId !== row.endId || parsed.wordCount !== row.wordCount || !Array.isArray(parsed.words) || parsed.words.length !== row.wordCount) {
      fail('shard schema/metadata mos emas: ' + row.id);
    }
    for (let index = 0; index < parsed.words.length; index += 1) {
      const word = parsed.words[index];
      const expectedId = row.startId + index;
      if (!word || word.id !== expectedId || typeof word.word !== 'string' || !word.word.trim()) fail('canonical word ID yoki headword yaroqsiz: ' + expectedId);
    }
    return parsed.words;
  }

  async function loadShard(shardId) {
    const id = Number(shardId);
    const manifest = await loadManifest();
    if (!Number.isInteger(id) || id < 1 || id > manifest.shardCount) fail('noma’lum shard ID: ' + shardId);
    if (shardValues.has(id)) return shardValues.get(id);
    if (shardPromises.has(id)) return shardPromises.get(id);
    const row = manifest.shards[id - 1];
    const promise = (async () => {
      emitProgress('shard-loading', id);
      const response = await fetch(row.file, { cache: 'default', credentials: 'same-origin' });
      if (!response.ok) fail('shard ' + id + ' HTTP ' + response.status);
      const buffer = await response.arrayBuffer();
      if (buffer.byteLength !== row.bytes) fail('shard ' + id + ' byte length mos emas.');
      await verifyDigest(buffer, row.sha256, 'shard-' + String(id).padStart(2, '0') + '.json');
      const source = new TextDecoder('utf-8', { fatal: true }).decode(buffer);
      const words = validateShard(JSON.parse(source), row);
      shardValues.set(id, words);
      loadedWordCount = Array.from(shardValues.values()).reduce((count, current) => count + current.length, 0);
      emitProgress('shard-ready', id);
      return words;
    })().catch(error => {
      lastError = String(error && (error.message || error));
      throw error;
    }).finally(() => { shardPromises.delete(id); });
    shardPromises.set(id, promise);
    return promise;
  }

  async function runPool(items, concurrency, worker) {
    let cursor = 0;
    const workers = Array.from({ length: Math.min(concurrency, items.length) }, async () => {
      while (true) {
        const index = cursor;
        cursor += 1;
        if (index >= items.length) return;
        await worker(items[index], index);
      }
    });
    await Promise.all(workers);
  }


  function validateSearchManifest(parsed) {
    if (!parsed || parsed.schemaVersion !== 1 || parsed.release !== '119.0.0-vocabulary-search-index' || parsed.recordCount !== EXPECTED_WORDS || parsed.shardCount !== 19 || !Array.isArray(parsed.shards) || parsed.shards.length !== parsed.shardCount) fail('search manifest schema/release mos emas.');
    if (parsed.sourceSha256 !== global.IELTSBoostContract.vocabularySha256) fail('search index source fingerprint mos emas.');
    let nextId = 1;
    for (let i = 0; i < parsed.shards.length; i += 1) {
      const row = parsed.shards[i];
      if (!row || row.id !== i + 1 || row.startId !== nextId || row.endId < row.startId || row.recordCount !== row.endId - row.startId + 1 || row.recordCount > 1000 || !/^\.\/data\/vocabulary-search\/shard-\d{2}\.json$/.test(row.file) || !Number.isInteger(row.bytes) || row.bytes < 1 || !/^[0-9a-f]{64}$/.test(row.sha256 || '')) fail('search shard metadata noto‘g‘ri: ' + (i + 1));
      nextId = row.endId + 1;
    }
    if (nextId !== EXPECTED_WORDS + 1) fail('search index 19K ID intervalini to‘liq qamramaydi.');
    return parsed;
  }

  async function loadSearchManifest() {
    if (searchManifestState.value) return searchManifestState.value;
    if (searchManifestState.promise) return searchManifestState.promise;
    searchManifestState.promise = (async () => {
      if (!/^[0-9a-f]{64}$/.test(EXPECTED_SEARCH_MANIFEST_SHA || '')) fail('pinned vocabulary search manifest SHA-256 contract topilmadi.');
      const response = await fetch(SEARCH_MANIFEST_URL, { cache: 'no-cache', credentials: 'same-origin' });
      if (!response.ok) fail('search manifest HTTP ' + response.status);
      const buffer = await response.arrayBuffer();
      searchManifestState.digest = await verifyDigest(buffer, EXPECTED_SEARCH_MANIFEST_SHA, 'vocabulary-search/manifest.json');
      const parsed = validateSearchManifest(JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(buffer)));
      searchManifestState.value = parsed;
      return parsed;
    })().catch(error => { searchManifestState.promise = null; lastError = String(error && (error.message || error)); throw error; });
    return searchManifestState.promise;
  }

  async function loadSearchShard(shardId) {
    const id = Number(shardId), manifest = await loadSearchManifest();
    if (!Number.isInteger(id) || id < 1 || id > manifest.shardCount) fail('search shard ID noto‘g‘ri: ' + shardId);
    if (searchShardValues.has(id)) return searchShardValues.get(id);
    if (searchShardPromises.has(id)) return searchShardPromises.get(id);
    const row = manifest.shards[id - 1];
    const promise = (async () => {
      const response = await fetch(row.file, { cache: 'default', credentials: 'same-origin' });
      if (!response.ok) fail('search shard ' + id + ' HTTP ' + response.status);
      const buffer = await response.arrayBuffer();
      if (buffer.byteLength !== row.bytes) fail('search shard byte length mos emas: ' + id);
      await verifyDigest(buffer, row.sha256, 'vocabulary-search/shard-' + id);
      const parsed = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(buffer));
      if (parsed?.schemaVersion !== 1 || parsed.shardId !== id || parsed.startId !== row.startId || parsed.endId !== row.endId || parsed.wordCount !== row.recordCount || !Array.isArray(parsed.records) || parsed.records.length !== row.recordCount) fail('search shard schema/coverage xatosi: ' + id);
      parsed.records.forEach((item, index) => {
        if (!item || item.id !== row.startId + index || typeof item.word !== 'string' || !item.word.trim() || typeof item.complete !== 'boolean') fail('search record yaroqsiz: ' + (row.startId + index));
        for (const field of ['meaning_en','uzbek','example','part_of_speech']) if (typeof item[field] !== 'string') fail('search field turi yaroqsiz: ' + field);
      });
      searchShardValues.set(id, parsed.records);
      return parsed.records;
    })().catch(error => { lastError = String(error && (error.message || error)); throw error; }).finally(() => searchShardPromises.delete(id));
    searchShardPromises.set(id, promise);
    return promise;
  }

  async function loadSearchIndex(options = {}) {
    if (searchIndexRows) return searchIndexRows;
    if (searchIndexPromise) return searchIndexPromise;
    searchIndexPromise = (async () => {
      const manifest = await loadSearchManifest();
      await runPool(manifest.shards.map(row => row.id), MAX_CONCURRENCY, async id => {
        if (typeof options.onProgress === 'function') options.onProgress({ phase: 'search-index-loading', shardId: id, totalShards: manifest.shardCount });
        await loadSearchShard(id);
      });
      const rows = [];
      for (let id = 1; id <= manifest.shardCount; id += 1) {
        const shard = searchShardValues.get(id);
        if (!shard) fail('search index shard yetishmayapti: ' + id);
        rows.push(...shard);
      }
      if (rows.length !== manifest.recordCount || rows[0].id !== 1 || rows[rows.length - 1].id !== manifest.recordCount) fail('search index yakuniy ID yaxlitligi buzilgan.');
      searchIndexRows = rows;
      // The flattened index retains the record objects; release the 19 temporary shard
      // arrays to avoid keeping two parallel array structures in memory on mobile.
      searchShardValues.clear();
      return rows;
    })().catch(error => { searchIndexPromise = null; throw error; });
    return searchIndexPromise;
  }

  function searchRecords(query, options = {}) {
    if (!searchIndexRows) fail('search index avval loadSearchIndex() bilan yuklanishi kerak.');
    const q = String(query || '').normalize('NFKC').toLocaleLowerCase().trim();
    const allowed = Array.isArray(options.ids) ? new Set(options.ids.map(Number)) : null;
    const completeOnly = options.complete === true;
    const matches = searchIndexRows.filter(row => (!allowed || allowed.has(row.id)) && (!completeOnly || row.complete) && (!q || [row.word,row.meaning_en,row.uzbek,row.example,row.part_of_speech].some(value => String(value || '').normalize('NFKC').toLocaleLowerCase().includes(q))));
    const offset = Math.max(0, Math.floor(Number(options.offset) || 0));
    const limit = Math.min(200, Math.max(1, Math.floor(Number(options.limit) || 30)));
    return { total: matches.length, offset, limit, ids: matches.slice(offset, offset + limit).map(row => row.id), metadata: matches.slice(offset, offset + limit).map(row => ({ ...row })) };
  }

  async function loadIds(ids) {
    if (!Array.isArray(ids)) fail('loadIds input array bo‘lishi kerak.');
    const manifest = await loadManifest();
    const unique = Array.from(new Set(ids.map(Number))).filter(id => Number.isInteger(id) && id >= 1 && id <= manifest.wordCount);
    const grouped = new Map();
    for (const id of unique) {
      const shardId = Math.floor((id - 1) / manifest.shardSize) + 1;
      if (!grouped.has(shardId)) grouped.set(shardId, []);
      grouped.get(shardId).push(id);
    }
    const shardIds = Array.from(grouped.keys()).sort((a,b)=>a-b);
    const loaded = new Map();
    await runPool(shardIds, MAX_CONCURRENCY, async shardId => {
      const records = await loadShard(shardId);
      const row = manifest.shards[shardId - 1];
      for (const id of grouped.get(shardId)) loaded.set(id, records[id - row.startId]);
    });
    return ids.map(Number).map(id => loaded.get(id) || null);
  }

  function releaseShards(keepIds = []) {
    if (allWords) return { retained: shardValues.size, released: 0, reason: 'all-words-already-loaded' };
    const keep = new Set(Array.from(keepIds, Number).filter(Number.isInteger).map(id => Math.floor((id - 1) / 1000) + 1));
    let released = 0;
    for (const id of Array.from(shardValues.keys())) if (!keep.has(id) && !shardPromises.has(id)) { shardValues.delete(id); released += 1; }
    loadedWordCount = Array.from(shardValues.values()).reduce((count, words) => count + words.length, 0);
    return { retained: shardValues.size, released, reason: 'selective-page-cache' };
  }

  async function loadAll(options) {
    if (allWords) return allWords;
    if (allPromise) return allPromise;
    const opts = options && typeof options === 'object' ? options : {};
    retainAllShards = true;
    allPromise = (async () => {
      const manifest = await loadManifest();
      const ids = manifest.shards.map(row => row.id);
      await runPool(ids, MAX_CONCURRENCY, async id => {
        if (opts.onProgress && typeof opts.onProgress === 'function') opts.onProgress(emitProgress('loading', id));
        await loadShard(id);
      });
      const combined = [];
      for (let id = 1; id <= manifest.shardCount; id += 1) {
        const words = shardValues.get(id);
        if (!words) fail('loadAll yakunida shard yetishmayapti: ' + id);
        combined.push(...words);
      }
      if (combined.length !== manifest.wordCount || combined[0].id !== 1 || combined[combined.length - 1].id !== manifest.wordCount) fail('to‘liq vocabulary yakuniy yaxlitlik tekshiruvidan o‘tmadi.');
      allWords = combined;
      emitProgress('complete');
      return allWords;
    })().catch(error => {
      allPromise = null;
      retainAllShards = false;
      lastError = String(error && (error.message || error));
      emitProgress('failed');
      throw error;
    });
    return allPromise;
  }

  async function loadRange(startId, endId) {
    const start = Number(startId), end = Number(endId);
    const manifest = await loadManifest();
    if (!Number.isInteger(start) || !Number.isInteger(end) || start < 1 || end < start || end > manifest.wordCount) fail('range yaroqsiz.');
    const firstShard = Math.floor((start - 1) / manifest.shardSize) + 1;
    const lastShard = Math.floor((end - 1) / manifest.shardSize) + 1;
    const ids = [];
    for (let id = firstShard; id <= lastShard; id += 1) ids.push(id);
    const loaded = await Promise.all(ids.map(loadShard));
    const combined = loaded.flat().filter(word => word.id >= start && word.id <= end);
    if (combined.length !== end - start + 1) fail('range load natijasi to‘liq emas.');
    return combined;
  }

  async function getWordById(id) {
    const wordId = Number(id);
    const manifest = await loadManifest();
    if (!Number.isInteger(wordId) || wordId < 1 || wordId > manifest.wordCount) return null;
    const shardId = Math.floor((wordId - 1) / manifest.shardSize) + 1;
    const words = await loadShard(shardId);
    return words[wordId - manifest.shards[shardId - 1].startId] || null;
  }

  function getStatus() {
    return Object.freeze({
      version: VERSION,
      manifestLoaded: !!manifestState.value,
      manifestDigest: manifestState.digest,
      totalWords: manifestState.value ? manifestState.value.wordCount : EXPECTED_WORDS || 19000,
      totalShards: manifestState.value ? manifestState.value.shardCount : 0,
      loadedShards: shardValues.size,
      loadedWords: loadedWordCount,
      allLoaded: !!allWords,
      pendingShards: shardPromises.size,
      searchManifestLoaded: !!searchManifestState.value,
      searchManifestDigest: searchManifestState.digest,
      searchIndexLoaded: !!searchIndexRows,
      searchIndexRecords: searchIndexRows?.length || 0,
      searchShardsLoaded: searchShardValues.size,
      lastError
    });
  }

  function init() {
    if (!EXPECTED_WORDS || EXPECTED_WORDS !== 19000) fail('contract vocabulary count noto‘g‘ri.');
    if (!EXPECTED_MANIFEST_SHA) fail('contract manifest SHA-256 yo‘q.');
    if (!/^[0-9a-f]{64}$/.test(EXPECTED_SEARCH_MANIFEST_SHA || '')) fail('contract search manifest SHA-256 yo‘q.');
    return Object.freeze({ ready: true, version: VERSION, strategy: 'on-demand-json-shards', wordCount: EXPECTED_WORDS, maxConcurrency: MAX_CONCURRENCY, manifestLoaded: false });
  }

  global.IELTSBoostVocabularyShardLoader = Object.freeze({
    version: VERSION,
    init,
    loadManifest,
    loadShard,
    loadRange,
    loadAll,
    loadSearchManifest,
    loadSearchShard,
    loadSearchIndex,
    searchRecords,
    loadIds,
    releaseShards,
    getWordById,
    getStatus
  });
})(window, document);

  });
  registry.register("assets/js/core/learning-intelligence-contract.js", function stage4Factory_4() {
/* IELTS Boost Stage118 — performance-first learning and evidence-grounded Smart Fix contracts.
 * Pure client-side policy/validation only: no AI calls, telemetry uploads or automatic scoring.
 */
(function (global) {
  'use strict';

  const VERSION = '118.0.0-learning-intelligence-contract';
  const POLICY = Object.freeze({
    minNewWordsPerDay: 5,
    defaultNewWordsPerDay: 8,
    standardNewWordsPerDay: 15,
    maxNewWordsPerDay: 20,
    stableSessionsForHighLoad: 3,
    dueBacklogCautionThreshold: 20,
    dueBacklogHighThreshold: 35,
    recentWindowSessions: 3
  });
  const CRITERIA = Object.freeze(['task_response_or_achievement', 'coherence_and_cohesion', 'lexical_resource', 'grammatical_range_and_accuracy']);
  const TASKS = new Set(['task1', 'task2']);

  function isFiniteNumber(value) { return typeof value === 'number' && Number.isFinite(value); }
  function clamp(value, min, max) { return Math.min(max, Math.max(min, value)); }
  function normaliseSignals(raw) {
    const source = raw && typeof raw === 'object' ? raw : {};
    const accuracy = isFiniteNumber(source.recentVocabularyAccuracy) ? clamp(source.recentVocabularyAccuracy, 0, 1) : null;
    const dueBacklog = Number.isInteger(source.dueBacklog) && source.dueBacklog >= 0 ? source.dueBacklog : null;
    const stableSessions = Number.isInteger(source.stableHighAccuracySessions) && source.stableHighAccuracySessions >= 0 ? source.stableHighAccuracySessions : 0;
    const recentCompletion = isFiniteNumber(source.recentCompletionRate) ? clamp(source.recentCompletionRate, 0, 1) : null;
    const perceivedLoad = ['low', 'moderate', 'high'].includes(source.perceivedStudyLoad) ? source.perceivedStudyLoad : 'unknown';
    const explicitOptIn = source.allowHigherDailyLoad === true;
    return { accuracy, dueBacklog, stableSessions, recentCompletion, perceivedLoad, explicitOptIn };
  }

  function deriveDailyNewWordLimit(rawSignals) {
    const s = normaliseSignals(rawSignals);
    let limit = POLICY.defaultNewWordsPerDay;
    const reasons = [];
    if (s.accuracy === null) reasons.push('insufficient-performance-history');
    if (s.perceivedLoad === 'high') { limit = POLICY.minNewWordsPerDay; reasons.push('learner-reported-high-load'); }
    else if (s.dueBacklog !== null && s.dueBacklog >= POLICY.dueBacklogHighThreshold) { limit = POLICY.minNewWordsPerDay; reasons.push('large-overdue-review-backlog'); }
    else if (s.accuracy !== null && s.accuracy < 0.6) { limit = 5; reasons.push('recent-recall-below-60-percent'); }
    else if (s.dueBacklog !== null && s.dueBacklog >= POLICY.dueBacklogCautionThreshold) { limit = 6; reasons.push('review-backlog-needs-priority'); }
    else if (s.accuracy !== null && s.accuracy < 0.75) { limit = 8; reasons.push('recent-recall-60-to-74-percent'); }
    else if (s.accuracy !== null && s.accuracy < 0.9) { limit = 12; reasons.push('recent-recall-75-to-89-percent'); }
    else if (s.accuracy !== null && s.accuracy >= 0.9) { limit = POLICY.standardNewWordsPerDay; reasons.push('recent-recall-at-least-90-percent'); }
    if (s.recentCompletion !== null && s.recentCompletion < 0.5) {
      limit = Math.min(limit, 6);
      reasons.push('recent-plan-completion-below-50-percent');
    }
    const qualifiesForExtra = s.explicitOptIn && s.accuracy !== null && s.accuracy >= 0.9 &&
      s.stableSessions >= POLICY.stableSessionsForHighLoad &&
      (s.dueBacklog === null || s.dueBacklog < 10) &&
      (s.recentCompletion === null || s.recentCompletion >= 0.85) && s.perceivedLoad === 'low';
    if (qualifiesForExtra) { limit = POLICY.maxNewWordsPerDay; reasons.push('learner-opted-in-after-stable-high-performance'); }
    limit = clamp(Math.round(limit), POLICY.minNewWordsPerDay, POLICY.maxNewWordsPerDay);
    return Object.freeze({
      newWordsLimit: limit,
      maxAllowed: POLICY.maxNewWordsPerDay,
      dueReviewsCapped: false,
      dueReviewsPolicy: 'preserve-fsrs-due-cards-and-prioritise-over-new-cards',
      reasons: Object.freeze(reasons),
      performanceEvidence: Object.freeze({ recentVocabularyAccuracy: s.accuracy, dueBacklog: s.dueBacklog, stableHighAccuracySessions: s.stableSessions, recentCompletionRate: s.recentCompletion, perceivedStudyLoad: s.perceivedLoad }),
      policyVersion: VERSION
    });
  }

  function validateSmartFixRequest(request) {
    const errors = [];
    if (!request || typeof request !== 'object') return Object.freeze({ valid: false, errors: Object.freeze(['request-must-be-object']) });
    if (!TASKS.has(request.taskType)) errors.push('taskType-must-be-task1-or-task2');
    if (typeof request.prompt !== 'string' || !request.prompt.trim()) errors.push('original-task-prompt-required');
    if (typeof request.draft !== 'string' || request.draft.trim().length < 20) errors.push('learner-draft-must-contain-at-least-20-characters');
    if (request.rubricVersion !== 'IELTS-Writing-May-2023') errors.push('supported-writing-rubric-version-required');
    if (request.locale && request.locale !== 'en') errors.push('learner-writing-language-must-be-English');
    if (request.allowedSourceRefs !== undefined && (!Array.isArray(request.allowedSourceRefs) || request.allowedSourceRefs.some(x => typeof x !== 'string' || !x.trim()))) errors.push('allowedSourceRefs-must-be-string-array');
    return Object.freeze({ valid: errors.length === 0, errors: Object.freeze(errors) });
  }

  function validateSmartFixResult(result, request) {
    const errors = [];
    const requestCheck = validateSmartFixRequest(request);
    if (!requestCheck.valid) errors.push('request-contract-invalid');
    if (!result || typeof result !== 'object') return Object.freeze({ valid: false, errors: Object.freeze(errors.concat('result-must-be-object')) });
    if (result.schemaVersion !== 1 || result.contractVersion !== VERSION) errors.push('unsupported-result-contract-version');
    if (result.taskType !== request.taskType) errors.push('task-type-mismatch');
    if (!['complete', 'insufficient-evidence', 'needs-human-review'].includes(result.status)) errors.push('invalid-assessment-status');
    if (!Array.isArray(result.criterionFeedback)) errors.push('criterion-feedback-array-required');
    else {
      const seen = new Set();
      for (const row of result.criterionFeedback) {
        if (!row || !CRITERIA.includes(row.criterion) || seen.has(row.criterion)) errors.push('invalid-or-duplicate-criterion-feedback');
        else seen.add(row.criterion);
        if (!row || typeof row.explanation !== 'string' || !row.explanation.trim()) errors.push('criterion-explanation-required');
        if (!row || typeof row.nextStep !== 'string' || !row.nextStep.trim()) errors.push('criterion-next-step-required');
      }
      if (seen.size !== 4) errors.push('all-four-ielts-writing-criteria-required');
    }
    if (!Array.isArray(result.issues) || result.issues.length > 12) errors.push('issue-list-must-contain-at-most-12-items');
    else {
      const allowedRefs = new Set(Array.isArray(request.allowedSourceRefs) ? request.allowedSourceRefs : []);
      for (const issue of result.issues) {
        if (!issue || typeof issue !== 'object') { errors.push('issue-must-be-object'); continue; }
        const start = issue.start;
        const end = issue.end;
        if (!Number.isInteger(start) || !Number.isInteger(end) || start < 0 || end <= start || end > request.draft.length) errors.push('issue-span-out-of-range');
        else if (issue.originalText !== request.draft.slice(start, end)) errors.push('issue-span-does-not-match-original-draft');
        if (!CRITERIA.includes(issue.criterion)) errors.push('issue-criterion-invalid');
        for (const field of ['diagnosis', 'suggestedRevision', 'rationale', 'transferTask']) if (typeof issue[field] !== 'string' || !issue[field].trim()) errors.push('issue-' + field + '-required');
        if (typeof issue.confidence !== 'number' || issue.confidence < 0 || issue.confidence > 1) errors.push('issue-confidence-must-be-zero-to-one');
        if (issue.sourceRef !== undefined && !allowedRefs.has(issue.sourceRef)) errors.push('issue-source-reference-not-in-request-allowlist');
        if (issue.meaningPreserved !== true) errors.push('issue-must-confirm-meaning-preservation');
      }
    }
    if (!result.limitations || result.limitations.officialIeltsScore !== false || result.limitations.humanReviewRecommended !== true) errors.push('score-and-human-review-limitations-required');
    if (!Array.isArray(result.sourceBasis)) errors.push('source-basis-array-required');
    else {
      const allowedRefs = new Set(Array.isArray(request.allowedSourceRefs) ? request.allowedSourceRefs : []);
      for (const source of result.sourceBasis) if (!source || typeof source.ref !== 'string' || !allowedRefs.has(source.ref) || typeof source.use !== 'string' || !source.use.trim()) errors.push('source-basis-must-reference-allowed-material-only');
    }
    return Object.freeze({ valid: errors.length === 0, errors: Object.freeze(errors) });
  }

  function init() {
    return Object.freeze({ ready: true, version: VERSION, minNewWordsPerDay: POLICY.minNewWordsPerDay, defaultNewWordsPerDay: POLICY.defaultNewWordsPerDay, standardNewWordsPerDay: POLICY.standardNewWordsPerDay, maxNewWordsPerDay: POLICY.maxNewWordsPerDay, criteriaCount: CRITERIA.length, smartFixRequiresExactEvidence: true, makesAiCalls: false, writesLearnerState: false });
  }

  global.IELTSBoostLearningIntelligenceContract = Object.freeze({
    version: VERSION,
    init,
    policy: POLICY,
    criteria: CRITERIA,
    deriveDailyNewWordLimit,
    validateSmartFixRequest,
    validateSmartFixResult
  });
})(window);

  });
})(window);
