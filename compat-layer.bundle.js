/* IELTS Boost Stage 4 · generated factory bundle · group: compat-layer */
(function (global) {
  'use strict';
  const registry = global.IELTSBoostBundleFactoryRegistry;
  if (!registry || typeof registry.register !== 'function') throw new Error('Stage 4 bundle factory registry missing.');
  registry.register("assets/js/compat/stage119-vocabulary-search-compat.js", function stage4Factory_1() {
/* Stage119: selectable legacy Vocabulary search adapter, extracted from the compatibility monolith. */
(function (g) {
  'use strict';
  const bridge = g.IELTSBoostCoreInternals;
  const scope = bridge?.getVocabularySearchScope?.();
  const loader = () => g.IELTSBoostVocabularyShardLoader;
  if (!scope || bridge.version !== '119.0.0-compatibility-scope') throw new Error('Stage119 legacy Vocabulary compatibility scope is unavailable.');
  if (typeof scope.renderWordResults !== 'function') throw new Error('Legacy Vocabulary renderer binding is unavailable.');

  let requestSequence = 0;
  scope.renderWordResults = async function (queryText, range = 'all') {
    const target = scope.$('#vocabResults');
    if (!target) return;
    const state = scope.state;
    const api = loader();
    const query = String(queryText || '').trim();
    const offset = Math.max(0, Number(state.vocabOffset) || 0);
    if (!api?.loadSearchIndex || !api?.searchRecords || !api?.loadIds) {
      target.innerHTML = '<div class="empty" role="alert">Vocabulary qidiruv moduli mavjud emas. Sahifani qayta yuklang.</div>';
      return;
    }
    if (!query && range === 'all') {
      target.innerHTML = '<div class="empty">19 000 yozuv bo‘ylab qidirish uchun so‘z yoki ibora yoz. Yoki ma’lumot sifati filtrini tanla.</div>';
      const count = scope.$('#vocabCount');
      if (count) count.textContent = 'Search required';
      return;
    }
    const request = ++requestSequence;
    target.innerHTML = '<div class="empty" role="status">Yengil indeks qidirilmoqda…</div>';
    try {
      const all = await api.loadSearchIndex();
      let allowedIds;
      if (range === 'translation') allowedIds = all.filter(row => row.id <= 10000).map(row => row.id);
      else if (range === 'definition') allowedIds = all.filter(row => row.id > 10000 && row.id <= 15000).map(row => row.id);
      else if (range === 'pronunciation') allowedIds = all.filter(row => row.id > 15000).map(row => row.id);
      else if (range === 'complete') allowedIds = all.filter(row => row.complete).map(row => row.id);
      else if (range === 'needs') allowedIds = all.filter(row => row.id <= 15000 && !row.complete).map(row => row.id);
      else if (range === 'saved') {
        const names = new Set((state.savedCards || []).map(word => scope.vxNormal(word)));
        allowedIds = all.filter(row => names.has(scope.vxNormal(row.word))).map(row => row.id);
      } else if (range === 'curated') {
        const entries = Object.values(scope.p35State().glossary.entries || {});
        allowedIds = entries.map(row => Number(row.id)).filter(Number.isInteger);
      }
      const result = api.searchRecords(query, { ids: allowedIds, complete: range === 'complete', offset, limit: 24 });
      const loaded = await api.loadIds(result.ids);
      if (request !== requestSequence) return;
      const base = Array.isArray(scope.DATA.words) ? scope.DATA.words : [];
      const full = [...base, ...loaded.filter(Boolean)];
      const unique = new Map(full.map(word => [Number(word.id), word]));
      scope.WORDS = Array.from(unique.values());
      const items = loaded.filter(Boolean).map(word => Object.assign({}, word, scope.vocabNote(word.word), { id: word.id, word: word.word }));
      api.releaseShards?.(result.ids);
      const count = scope.$('#vocabCount');
      if (count) count.textContent = `${items.length} shown · ${result.total.toLocaleString()} matches · ${range}`;
      const esc = scope.esc;
      target.innerHTML = (items.length ? items.map(word => {
        const note = scope.vocabNote(word.word);
        const complete = scope.vxComplete(note);
        const ipa = !!(note.ipa_us && note.ipa_uk);
        const machine = String(note.translationStatus || '').toLowerCase().includes('machine');
        const unverified = !!state.vocabCache[word.word] && !note.verifiedByUser;
        const editorOpen = !!(state.vocabCache[word.word]?.editingOpen || machine || !complete);
        const slug = esc(word.word);
        return `<article class="vx-word" data-word-card="${slug}"><div class="between"><div><span class="vx-tag">#${word.id} · ${esc(note.part_of_speech || 'POS not classified')}</span><h3>${slug}</h3></div><span class="vx-status ${complete ? 'good' : 'warn'}">${complete ? 'Gloss ready' : 'Needs review'}</span></div><div class="ipa">US ${esc(note.ipa_us || '—')} · UK ${esc(note.ipa_uk || '—')}</div>${complete ? `<p><b>Definition:</b> ${esc(note.meaning_en)}</p><p><b>O‘zbekcha:</b> ${esc(note.uzbek)}</p><p><b>Context:</b> ${esc(note.example)}</p>` : `<p class="muted small">${word.id <= 10000 ? 'Inglizcha ta’rif va o‘zbekcha ma’no to‘liq emas.' : 'Inglizcha ta’rif to‘liq emas.'} ${machine ? 'Online translation — MACHINE DRAFT; manba va sense’ni tekshir.' : ''}</p>`}<div class="row"><span class="pill">${esc(note.cefr_level || 'Not assessed')} · estimated/unverified</span><span class="pill ${ipa ? 'good' : 'warn'}">${ipa ? 'IPA fields' : 'IPA lookup needed'}</span></div><div class="row" style="margin-top:9px"><a class="btn small outline" target="_blank" rel="noopener" href="${scope.vxCambridgeUrl(word.word)}">Cambridge ↗</a><a class="btn small outline" target="_blank" rel="noopener" href="${scope.vxOxfordUrl(word.word)}">Oxford ↗</a><button class="btn small primary" data-lookup-word="${slug}">Lookup draft</button><button class="btn small outline" data-say-word="${slug}">US TTS</button><button class="btn small outline" data-say-uk="${slug}">UK TTS</button><button class="btn small teal" data-add-word="${slug}" ${complete && !unverified ? '' : 'disabled'}>Add SRS</button></div><div class="field ${editorOpen ? '' : 'hide'}" data-word-editor="${slug}" style="margin-top:10px"><label class="label">English definition / sense-specific gloss</label><textarea class="textarea" data-word-field="meaning_en">${esc(note.meaning_en || '')}</textarea><label class="label">O‘zbekcha ma’no</label><input class="input" data-word-field="uzbek" value="${esc(note.uzbek || '')}"><label class="label">Natural context sentence</label><textarea class="textarea" data-word-field="example">${esc(note.example || '')}</textarea><label class="label">Source URL (dictionary / source text)</label><input class="input" data-word-field="source_url" value="${esc(note.source_url || '')}" placeholder="https://…"><label class="label">Sense / register note</label><input class="input" data-word-field="sense_note" value="${esc(note.sense_note || '')}"><label class="vx-report"><span><b>I checked this exact sense, translation and usage against a reliable source.</b><small class="muted">Only tick after checking; machine translation alone is not verification.</small></span><input type="checkbox" data-word-verified ${note.verifiedByUser ? 'checked' : ''}></label><button class="btn small teal" data-save-word-note="${slug}">Save my reviewed word</button></div><p class="muted tiny">Source: ${esc(note.source || 'Not recorded')}. CEFR is not independently verified; machine-generated IPA must be checked.</p></article>`;
      }).join('') : '<div class="empty">Mos keladigan so‘z topilmadi. Boshqa yozilishini sinab ko‘r.</div>') + (offset + items.length < result.total ? `<div style="grid-column:1/-1;text-align:center"><button class="btn outline" data-vocab-more>Load next 24 · ${result.total - offset - items.length} remaining</button></div>` : '');
    } catch (error) {
      if (request === requestSequence) target.innerHTML = `<div class="empty" role="alert">Vocabulary qidiruvi bajarilmadi: ${scope.esc(error.message || String(error))}. Progress o‘zgartirilmadi.</div>`;
    }
  };
  g.IELTSBoostStage119VocabularyCompat = Object.freeze({ version: '119.0.0-vocabulary-search-compat', ready: true, visiblePageSize: 24, fullIndexLoad: false });
})(window);

  });
  registry.register("assets/js/compat/stage119-pwa-tools.js", function stage4Factory_2() {
/* Stage119/122: extracted PWA health, quota-aware offline-audio and cache diagnostics. */
(function (g, d) {
  'use strict';
  const VERSION = '119.0.0-pwa-tools';
  const AUDIO_CACHE = 'ielts-boost-final-stage-audio';
  const AUDIO_COUNT = 84;
  const AUDIO_RESERVE_RATIO = 0.86;
  let scope = null;
  let installed = false;
  const safeText = value => String(value ?? '');
  const MiB = 1024 * 1024;

  async function requestWorkerCacheStatus() {
    const worker = g.navigator?.serviceWorker?.controller;
    if (!worker || typeof g.MessageChannel !== 'function') return null;
    return new Promise(resolve => {
      const channel = new g.MessageChannel();
      const timeout = g.setTimeout(() => { try { channel.port1.close(); } catch (_) {} resolve(null); }, 2500);
      channel.port1.onmessage = event => {
        g.clearTimeout(timeout);
        try { channel.port1.close(); } catch (_) {}
        resolve(event.data || null);
      };
      try { worker.postMessage({ type: 'FINAL_GOAT_CACHE_STATUS' }, [channel.port2]); }
      catch (_) { g.clearTimeout(timeout); resolve(null); }
    });
  }

  async function getAudioManifest() {
    const response = await g.fetch('./data/listening-voice-manifest.json', { cache: 'no-store', credentials: 'same-origin' });
    if (!response.ok) throw new Error(`Audio manifest HTTP ${response.status}`);
    const manifest = await response.json();
    if (manifest?.success_count !== AUDIO_COUNT || !Array.isArray(manifest.days) || manifest.days.length !== AUDIO_COUNT) {
      throw new Error('Audio manifest 84 ta trekni tasdiqlamadi.');
    }
    const seen = new Set();
    const rows = manifest.days.map((row, index) => {
      const day = index + 1;
      const expectedPath = `./audio/listening-day-${String(day).padStart(2, '0')}.mp3`;
      if (row.day !== day || row.audio_asset !== expectedPath || !Number.isSafeInteger(row.file_size_bytes) || row.file_size_bytes <= 0) {
        throw new Error(`Audio manifest Day ${day} qatori yaroqsiz.`);
      }
      if (seen.has(row.audio_asset)) throw new Error(`Audio manifest duplicate path: ${row.audio_asset}`);
      seen.add(row.audio_asset);
      return { day, path: expectedPath, bytes: row.file_size_bytes, sha256: row.mp3_sha256 };
    });
    return rows;
  }

  async function readAudioCacheState(rows) {
    const cache = await g.caches.open(AUDIO_CACHE);
    const cached = new Set();
    let bytes = 0;
    for (const row of rows) {
      const key = new URL(row.path, d.baseURI).href;
      const response = await cache.match(key);
      if (!response) continue;
      const storedBytes = Number(response.headers.get('X-FG-Cache-Bytes') || response.headers.get('Content-Length') || 0);
      if (storedBytes && storedBytes !== row.bytes) continue;
      cached.add(row.day);
      bytes += storedBytes || row.bytes;
    }
    return { cache, cached, bytes };
  }

  async function checkAppHealth() {
    const el = scope?.$?.('#s52HealthStatus');
    if (!el) return;
    el.textContent = 'PWA diagnostikasi tekshirilmoqda…';
    const lines = [];
    const yes = value => value ? 'PASS' : 'TEKSHIR';
    const standalone = g.matchMedia('(display-mode: standalone)').matches || g.navigator.standalone === true;
    lines.push(`HTTPS / secure context: ${yes(g.isSecureContext)} (${g.location.protocol})`);
    lines.push(`Manifest link: ${d.querySelector('link[rel="manifest"]')?.href || 'TOPILMADI'}`);
    try {
      const href = d.querySelector('link[rel="manifest"]')?.href;
      if (!href) throw new Error('manifest link missing');
      const response = await g.fetch(href, { cache: 'no-store' });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const manifest = await response.json();
      const iconOK = Array.isArray(manifest.icons) && manifest.icons.some(x => x.sizes === '192x192') && manifest.icons.some(x => x.sizes === '512x512');
      lines.push(`Manifest fetch + JSON: PASS (${response.status})`);
      lines.push(`Manifest display / start_url / icons: ${manifest.display || '—'} / ${manifest.start_url || '—'} / ${yes(iconOK)}`);
    } catch (error) { lines.push(`Manifest: FAIL (${error.message || error})`); }
    try {
      if (!('serviceWorker' in g.navigator)) throw new Error('Service Worker API mavjud emas');
      const registration = await g.navigator.serviceWorker.getRegistration();
      lines.push(`Service Worker registration: ${yes(!!registration)}${registration ? ` · scope ${registration.scope}` : ''}`);
      lines.push(`Service Worker controller: ${yes(!!g.navigator.serviceWorker.controller)}`);
    } catch (error) { lines.push(`Service Worker: FAIL (${error.message || error})`); }
    try {
      const keys = await g.caches.keys();
      lines.push(`CacheStorage: ${yes('caches' in g)} · ${keys.length} cache`);
      lines.push(`Audio cache: ${yes(keys.includes(AUDIO_CACHE))}`);
      const health = await requestWorkerCacheStatus();
      if (health?.caches) {
        for (const cache of health.caches) {
          lines.push(`Cache ${cache.name}: ${cache.entries} entries · ${(cache.bytes / MiB).toFixed(2)} MiB / ${cache.limitBytes ? (cache.limitBytes / MiB).toFixed(0) + ' MiB' : 'policy'}`);
        }
        if (health.storage?.quota) lines.push(`Cache policy reserve: ${Math.round((1 - health.storage.targetRatio) * 100)}% of estimated quota kept free`);
      } else lines.push('Per-cache size: Service Worker diagnostics unavailable; standard cache availability remains checked.');
    } catch (error) { lines.push(`CacheStorage: FAIL (${error.message || error})`); }
    try {
      const estimate = await g.navigator.storage?.estimate?.();
      const used = estimate?.usage, quota = estimate?.quota;
      lines.push(`Storage estimate: ${used != null && quota != null ? `${(used / MiB).toFixed(1)} / ${(quota / MiB).toFixed(0)} MiB · ${Math.round((used / quota) * 100)}% used` : 'API mavjud emas'}`);
      if (quota) lines.push(`Storage headroom before 14% reserve: ${(Math.max(0, quota * AUDIO_RESERVE_RATIO - used) / MiB).toFixed(1)} MiB`);
    } catch (error) { lines.push(`Storage estimate: ${error.message || error}`); }
    const webInstall = typeof g.Navigator !== 'undefined' && typeof g.Navigator.prototype.install === 'function';
    lines.push(`Chrome install API / prompt: ${webInstall ? 'API mavjud' : scope.p36InstallPrompt ? 'Prompt tayyor' : 'Browser hali install prompt bermagan'}`);
    lines.push(`Display mode: ${standalone ? 'standalone app' : 'browser tab'}`);
    lines.push(`Network: ${g.navigator.onLine ? 'online' : 'offline'}`);
    lines.push('Eslatma: install bandini Chrome hal qiladi; bu tekshiruv eligibility kafolati emas. CacheStorage kvota bosimida eng eski cache yozuvlarini chiqarishi mumkin.');
    el.textContent = lines.join('\n');
  }

  async function cacheAllAudio() {
    const status = scope?.$?.('#s51AudioCacheStatus');
    const button = d.querySelector('[data-action="s51-cache-audio"]');
    if (!('serviceWorker' in g.navigator) || !('caches' in g)) {
      if (status) status.textContent = 'Bu brauzerda Service Worker / CacheStorage mavjud emas.';
      return;
    }
    try {
      await g.navigator.serviceWorker.ready;
      if (!g.navigator.serviceWorker.controller) {
        if (status) status.textContent = 'Offline cache ishga tushishi uchun sahifani bir marta qayta yukla, keyin yana bos.';
        scope.toast('Avval sahifani qayta yukla.');
        return;
      }
      if (button) button.disabled = true;
      const rows = await getAudioManifest();
      const state = await readAudioCacheState(rows);
      const missing = rows.filter(row => !state.cached.has(row.day));
      const missingBytes = missing.reduce((sum, row) => sum + row.bytes, 0);
      if (!missing.length) {
        if (status) status.textContent = `84/84 audio allaqachon offline saqlangan · ${(state.bytes / MiB).toFixed(1)} MiB.`;
        scope.toast('84 ta original audio offline saqlangan.');
        return;
      }
      const estimate = await g.navigator.storage?.estimate?.();
      if (!estimate?.quota || !Number.isFinite(Number(estimate.usage))) {
        if (status) status.textContent = `To‘liq offline audio uchun xavfsiz xotira bahosi mavjud emas. Hozir ${state.cached.size}/84 trek saqlangan; qolganlari birinchi tinglashda talab bo‘yicha cache qilinadi. Hech qanday audio fayl o‘zgartirilmadi.`;
        scope.toast('Xotira bahosi mavjud emas; audio talab bo‘yicha saqlanadi.');
        return;
      }
      const available = Math.max(0, Number(estimate.quota) * AUDIO_RESERVE_RATIO - Number(estimate.usage));
      if (missingBytes > available) {
        if (status) status.textContent = `Offline audio oldindan saqlanmadi: ${missing.length} trek uchun ${(missingBytes / MiB).toFixed(1)} MiB kerak, 14% zaxirani saqlagandan keyin ${(available / MiB).toFixed(1)} MiB mavjud. Hozirgi ${state.cached.size}/84 trek saqlangan; qolgan MP3'lar birinchi tinglashda alohida cache qilinadi. Progress yoki audio o‘chirilmadi.`;
        scope.toast('Bo‘sh xotira barcha audioni saqlash uchun yetarli emas.');
        return;
      }
      let cached = state.cached.size;
      const failed = [];
      for (let index = 0; index < missing.length; index++) {
        const row = missing[index];
        try {
          const response = await g.fetch(row.path, { method: 'GET', cache: 'no-store', credentials: 'same-origin' });
          if (!response.ok) throw new Error(`HTTP ${response.status}`);
          await response.arrayBuffer();
          const stored = await state.cache.match(new URL(row.path, d.baseURI).href);
          const storedBytes = Number(stored?.headers?.get('X-FG-Cache-Bytes') || stored?.headers?.get('Content-Length') || 0);
          if (!stored || (storedBytes && storedBytes !== row.bytes)) throw new Error('CacheStorage tasdig‘i yoki fayl hajmi mos emas; kvota bosimi bo‘lishi mumkin.');
          cached++;
        } catch (error) {
          failed.push(`Day ${row.day}: ${error.message || error}`);
          // A failed cache write usually means the quota changed after preflight. Stop rather than downloading the remaining 70+ MB needlessly.
          break;
        }
        if (status) status.textContent = `Offline audio: ${index + 1}/${missing.length} yangi trek tekshirildi · ${cached}/84 saqlandi · ${failed.length} xato.`;
      }
      if (status) status.textContent = failed.length
        ? `${cached}/84 MP3 CacheStorage’da tasdiqlandi. Jarayon kvota yoki tarmoq xatosi sabab to‘xtadi:\n${failed.slice(0, 8).join('\n')}`
        : `84/84 original MP3 CacheStorage’da tasdiqlandi · ${(rows.reduce((sum, row) => sum + row.bytes, 0) / MiB).toFixed(1)} MiB. Audio format va mazmuni o‘zgartirilmadi.`;
      scope.toast(failed.length ? `${cached}/84 audio saqlandi; xotira yoki tarmoq tekshiruvi kerak.` : '84 ta original MP3 offline saqlandi.');
    } catch (error) {
      if (status) status.textContent = `Audio cache xatosi: ${error.message || error}`;
      scope.toast('Audio saqlashda xato. Internet va bo‘sh xotirani tekshir.');
    } finally { if (button) button.disabled = false; }
  }

  function install(sharedScope) {
    if (installed) return Object.freeze({ version: VERSION, ready: true, alreadyInstalled: true });
    if (!sharedScope || typeof sharedScope.$ !== 'function' || typeof sharedScope.toast !== 'function') throw new TypeError('Stage119 PWA tools require the narrow compatibility scope.');
    scope = sharedScope;
    d.addEventListener('click', event => {
      const health = event.target.closest?.('[data-action="s52-check-app"]');
      if (health) { checkAppHealth().catch(error => { const el = scope.$('#s52HealthStatus'); if (el) el.textContent = safeText(error.message || error); }); return; }
      const audio = event.target.closest?.('[data-action="s51-cache-audio"]');
      if (audio) cacheAllAudio().catch(error => scope.toast(safeText(error.message || error)));
    });
    installed = true;
    return Object.freeze({ version: VERSION, ready: true, alreadyInstalled: false });
  }
  g.IELTSBoostStage119PwaTools = Object.freeze({ version: VERSION, install, requestWorkerCacheStatus, getAudioManifest });
})(window, document);

  });
  registry.register("assets/js/modules/backup-manager.js", function stage4Factory_3() {
/* IELTS Boost Stage 95 · IndexedDB-first full-device backup / restore / reset
 * No network. No silent omission of audio. Schema 3 adds Stage99 Speaking Mock recordings
 * while schema 1/2 restore preserves the newer Stage99 store on the current device.
 */
(function (global, document) {
  'use strict';
  const FORMAT = 'IELTSBoost.FullDeviceBackup';
  const VERSION = 3;
  const KEYS = Object.freeze({
    main: 'ielts-boost-rebuilt-1.0',
    legacy: 'ielts-boost-state-v1',
    studio: 'IELTSBoost_PlanA_Stage4050_v1'
  });
  const DBS = Object.freeze({
    main: {name:'IELTSBoostMedia', version:1, store:'media', keyPath:null},
    studio: {name:'IELTSBoostPlanA_Audio_v1', version:1, store:'clips', keyPath:'id'},
    speaking: {name:'ielts-boost-speaking-clips-v1', version:1, store:'clips', keyPath:'id'},
    stage99: {name:'ielts-boost-stage99-speaking-mock-audio-v1', version:1, store:'clips', keyPath:'id'}
  });
  const MAX_FILE_BYTES = 300 * 1024 * 1024;
  const MAX_AUDIO_BYTES = 200 * 1024 * 1024;
  const $ = (selector, root=document) => root.querySelector(selector);
  const now = () => new Date().toISOString();
  const safeLocalGet = key => { try { return global.localStorage.getItem(key); } catch (_) { return null; } };
  const safeLocalSet = (key, value) => { try { global.localStorage.setItem(key, value); return true; } catch (e) { throw new Error('LocalStorage yozilmadi: ' + (e.message || e)); } };
  const safeLocalRemove = key => { try { global.localStorage.removeItem(key); } catch (_) {} };
  function runtime() { return global.__IELTS_BOOST_CORE__ || null; }
  function getLocal(key) {
    if (runtime() && typeof runtime().getStoredValue === 'function') return runtime().getStoredValue(key);
    return safeLocalGet(key);
  }
  function setLocal(key, value) {
    if (runtime() && typeof runtime().setStoredValue === 'function') return runtime().setStoredValue(key, value);
    return safeLocalSet(key, value);
  }
  function removeLocal(key) {
    if (runtime() && typeof runtime().removeStoredValue === 'function') return runtime().removeStoredValue(key);
    return safeLocalRemove(key);
  }
  function parseJson(raw, label, allowNull=true) {
    if (raw == null && allowNull) return null;
    if (typeof raw !== 'string' || raw.length > 80 * 1024 * 1024) throw new Error(label + ': ma’lumot hajmi noto‘g‘ri.');
    let value; try { value = JSON.parse(raw); } catch (_) { throw new Error(label + ': JSON buzilgan.'); }
    if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error(label + ': obyekt kutilgan.');
    return value;
  }
  function openDb(spec) {
    return new Promise((resolve, reject) => {
      if (!global.indexedDB) return reject(new Error('IndexedDB mavjud emas. Audio backup/restore uchun HTTPS yoki localhost kerak.'));
      let req; try { req = global.indexedDB.open(spec.name); } catch (e) { reject(e); return; }
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(spec.store)) {
          if (spec.keyPath) db.createObjectStore(spec.store, {keyPath:spec.keyPath});
          else db.createObjectStore(spec.store);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error || new Error(spec.name + ' ochilmadi.'));
      req.onblocked = () => reject(new Error(spec.name + ' boshqa oynada band; boshqa IELTS Boost tablarini yopib qayta urin.'));
    });
  }
  function readDb(spec) {
    return openDb(spec).then(db => new Promise((resolve, reject) => {
      if (!db.objectStoreNames.contains(spec.store)) { db.close(); resolve([]); return; }
      let tx; try { tx = db.transaction(spec.store, 'readonly'); } catch (e) { db.close(); reject(e); return; }
      const store = tx.objectStore(spec.store);
      let keysReq, valuesReq;
      try { keysReq = store.getAllKeys(); valuesReq = store.getAll(); } catch (e) { db.close(); reject(e); return; }
      let keys, values, finished = false;
      const fail = e => { if (!finished) { finished=true; db.close(); reject(e || new Error('IndexedDB o‘qilmadi.')); } };
      const done = () => {
        if (finished || !keys || !values) return;
        finished=true; db.close();
        resolve(values.map((value, i) => ({key:keys[i], value})));
      };
      keysReq.onsuccess = () => { keys = keysReq.result || []; done(); };
      valuesReq.onsuccess = () => { values = valuesReq.result || []; done(); };
      keysReq.onerror = () => fail(keysReq.error); valuesReq.onerror = () => fail(valuesReq.error);
      tx.onerror = () => fail(tx.error); tx.onabort = () => fail(tx.error);
    }));
  }
  function writeDb(spec, records) {
    return openDb(spec).then(db => new Promise((resolve, reject) => {
      if (!db.objectStoreNames.contains(spec.store)) { db.close(); reject(new Error(spec.store + ' object store mavjud emas.')); return; }
      let tx; try { tx = db.transaction(spec.store, 'readwrite'); } catch (e) { db.close(); reject(e); return; }
      const store = tx.objectStore(spec.store);
      try {
        store.clear();
        for (const row of records) {
          if (spec.keyPath) store.put(row.value);
          else store.put(row.value, row.key);
        }
      } catch (e) { try { tx.abort(); } catch (_) {} db.close(); reject(e); return; }
      tx.oncomplete = () => { db.close(); resolve(true); };
      tx.onerror = () => { const e=tx.error || new Error(spec.name + ' yozilmadi.'); db.close(); reject(e); };
      tx.onabort = () => { const e=tx.error || new Error(spec.name + ' transaction bekor bo‘ldi.'); db.close(); reject(e); };
    }));
  }
  function clearDb(spec) { return writeDb(spec, []); }
  function blobToBase64(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Audio blob o‘qilmadi.'));
      reader.onload = () => {
        const dataUrl = String(reader.result || '');
        const comma = dataUrl.indexOf(',');
        if (comma < 0) return reject(new Error('Audio base64 formatiga o‘tkazilmadi.'));
        resolve(dataUrl.slice(comma + 1));
      };
      reader.readAsDataURL(blob);
    });
  }
  function base64ToBlob(encoded, mime) {
    if (typeof encoded !== 'string' || !/^[A-Za-z0-9+/]*={0,2}$/.test(encoded) || encoded.length % 4 !== 0) throw new Error('Audio base64 ma’lumoti buzilgan.');
    const binary = global.atob(encoded), chunk = 0x8000, parts = [];
    for (let i=0; i<binary.length; i+=chunk) {
      const slice=binary.slice(i,i+chunk), bytes=new Uint8Array(slice.length);
      for (let j=0;j<slice.length;j++) bytes[j]=slice.charCodeAt(j);
      parts.push(bytes);
    }
    return new Blob(parts, {type: typeof mime==='string' ? mime.slice(0,160) : 'application/octet-stream'});
  }
  async function encodeRecords(spec, records) {
    const out=[]; let total=0;
    for (const row of records) {
      const value = row.value;
      if (!value || typeof value !== 'object') throw new Error(spec.name + ': noto‘g‘ri yozuv.');
      const blob = spec.keyPath ? value.blob : value.blob;
      if (!(blob instanceof Blob)) throw new Error(spec.name + ': audio yozuvida Blob topilmadi (' + String(row.key) + ').');
      total += blob.size;
      if (total > MAX_AUDIO_BYTES) throw new Error('Audio jami 200 MB limitdan oshdi. Hech bir fayl tashlab ketilmadi; avval eski/keraksiz yozuvlarni alohida saqla.');
      const encodedBlob={mime:blob.type,size:blob.size,base64:await blobToBase64(blob)};
      if (spec.keyPath) out.push({key:row.key, value:{...value, id:String(value.id), blob:encodedBlob}});
      else out.push({key:row.key, value:{name:String(value.name||''),type:String(value.type||blob.type||''),blob:encodedBlob}});
    }
    return {records:out, audioBytes:total};
  }
  async function buildSnapshot() {
    await global.IELTSBoostStage95Storage?.flush?.();
    const liveMain = runtime()?.getStateSnapshot?.();
    const liveStudio = global.__IELTS_BOOST_ADVANCED_STUDIO__?.getStateSnapshot?.();
    const mainRaw = liveMain ? JSON.stringify(liveMain) : getLocal(KEYS.main), legacyRaw = getLocal(KEYS.legacy), studioRaw = liveStudio ? JSON.stringify(liveStudio) : getLocal(KEYS.studio);
    const mainParsed = parseJson(mainRaw, 'Main progress');
    const legacyParsed = parseJson(legacyRaw, 'Legacy progress');
    const studioParsed = parseJson(studioRaw, 'Advanced Studio progress');
    const [mainDbRows, studioDbRows, speakingDbRows, stage99DbRows] = await Promise.all([readDb(DBS.main), readDb(DBS.studio), readDb(DBS.speaking), readDb(DBS.stage99)]);
    const [mainAudio, studioAudio, speakingAudio, stage99Audio] = await Promise.all([
      encodeRecords(DBS.main, mainDbRows), encodeRecords(DBS.studio, studioDbRows), encodeRecords(DBS.speaking, speakingDbRows), encodeRecords(DBS.stage99, stage99DbRows)
    ]);
    return {
      format:FORMAT, schemaVersion:VERSION, appId:'IELTS-BOOST-84D-V1', createdAt:now(),
      appRelease:'95.0.0-indexeddb-storage',
      storage: global.IELTSBoostStage95Storage?.getStatus?.() || {mode:'legacy-fallback'},
      state:{
        main:{key:KEYS.main,raw:mainRaw,parsed:!!mainParsed},
        legacy:{key:KEYS.legacy,raw:legacyRaw,parsed:!!legacyParsed},
        studio:{key:KEYS.studio,raw:studioRaw,parsed:!!studioParsed}
      },
      indexedDB:{
        main:{name:DBS.main.name,version:DBS.main.version,store:DBS.main.store,keyPath:null,records:mainAudio.records,audioBytes:mainAudio.audioBytes},
        studio:{name:DBS.studio.name,version:DBS.studio.version,store:DBS.studio.store,keyPath:'id',records:studioAudio.records,audioBytes:studioAudio.audioBytes},
        speaking:{name:DBS.speaking.name,version:DBS.speaking.version,store:DBS.speaking.store,keyPath:'id',records:speakingAudio.records,audioBytes:speakingAudio.audioBytes},
        stage99:{name:DBS.stage99.name,version:DBS.stage99.version,store:DBS.stage99.store,keyPath:'id',records:stage99Audio.records,audioBytes:stage99Audio.audioBytes}
      },
      totals:{mainAudioRecords:mainAudio.records.length,studioAudioRecords:studioAudio.records.length,speakingAudioRecords:speakingAudio.records.length,stage99SpeakingAudioRecords:stage99Audio.records.length,audioBytes:mainAudio.audioBytes+studioAudio.audioBytes+speakingAudio.audioBytes+stage99Audio.audioBytes}
    };
  }
  function decodeAndValidate(envelope) {
    if (!envelope || envelope.format !== FORMAT || ![1,2,3].includes(Number(envelope.schemaVersion)) || envelope.appId !== 'IELTS-BOOST-84D-V1') throw new Error('Backup formati yoki schema versiyasi mos emas.');
    const state=envelope.state, idb=envelope.indexedDB;
    if (!state || !idb || !state.main || !state.legacy || !state.studio || !idb.main || !idb.studio) throw new Error('Backup ichida barcha progress/audio bo‘limlari yo‘q.');
    const schema=Number(envelope.schemaVersion);
    if (schema>=2 && !idb.speaking) throw new Error('Stage 95 backup ichida Speaking audio ombori yo‘q.');
    if (schema>=3 && !idb.stage99) throw new Error('Schema 3 backup ichida Stage99 Speaking Mock audio ombori yo‘q.');
    for (const name of ['main','legacy','studio']) {
      const row=state[name];
      if (row.raw != null) {
        const parsed=parseJson(row.raw, name+' progress', false);
        if (name==='main' && (!parsed || typeof parsed!=='object')) throw new Error('Main progress schema noto‘g‘ri.');
        if (name==='studio' && (!parsed || ![1,2].includes(Number(parsed.schema)))) throw new Error('Advanced Studio schema 1 yoki 2 bo‘lishi kerak.');
      }
    }
    const kinds=schema>=2?['main','studio','speaking']:['main','studio'];
    if (schema>=3) kinds.push('stage99');
    const decoded={main:[],studio:[],speaking:[],stage99:[]}; let total=0;
    for (const kind of kinds) {
      const src=idb[kind], spec=DBS[kind];
      if (!src || src.name!==spec.name || src.store!==spec.store || !Array.isArray(src.records)) throw new Error(kind+' audio database manifest mos emas.');
      const seen=new Set();
      for (const row of src.records) {
        if (!row || typeof row!=='object' || row.key==null || seen.has(String(row.key))) throw new Error(kind+' audio record key noto‘g‘ri yoki takrorlangan.');
        seen.add(String(row.key));
        const v=row.value, encoded=v?.blob;
        if (spec.keyPath && (typeof v?.id!=='string' || v.id!==String(row.key))) throw new Error(kind+' audio clip ID mos emas.');
        if (kind==='main' && String(row.key).length>200) throw new Error('Main audio key juda uzun.');
        if (!encoded || !Number.isInteger(encoded.size) || encoded.size<0 || encoded.size>MAX_AUDIO_BYTES || typeof encoded.base64!=='string') throw new Error('Audio metadata hajmi yoki formati noto‘g‘ri.');
        const blob=base64ToBlob(encoded.base64, encoded.mime);
        if (blob.size!==encoded.size) throw new Error('Audio size integrity check mos emas: '+String(row.key));
        total+=blob.size; if(total>MAX_AUDIO_BYTES) throw new Error('Backup audio jami 200 MB limitdan oshdi.');
        const value=spec.keyPath?{...v,blob}:{blob,name:v.name||'',type:v.type||blob.type};
        decoded[kind].push({key:row.key,value});
      }
    }
    return {state,decoded,totalAudioBytes:total,schemaVersion:schema};
  }
  async function legacyBackupToEnvelope(obj) {
    const current=await buildSnapshot();
    if (obj?.app==='IELTS Boost Rebuilt' && obj.state && typeof obj.state==='object') {
      current.state.main.raw=JSON.stringify(obj.state); current.state.main.parsed=true;
      current.createdAt=now(); current.importedLegacyFormat='IELTS Boost Rebuilt JSON; audio and other namespaces preserved from this device';
      return current;
    }
    if (obj?.app==='IELTS Boost Plan A Stage40-50' && obj.state && [1,2].includes(Number(obj.state.schema))) {
      current.state.studio.raw=JSON.stringify(obj.state); current.state.studio.parsed=true;
      current.createdAt=now(); current.importedLegacyFormat='Advanced Studio JSON; other namespaces and audio preserved from this device';
      return current;
    }
    throw new Error('Bu Stage 55 yoki tanilgan eski IELTS Boost backup formati emas.');
  }
  async function importFile(file) {
    if (!file) return;
    if (file.size>MAX_FILE_BYTES) throw new Error('Backup fayli 300 MB limitdan katta.');
    let obj; try { obj=JSON.parse(await file.text()); } catch (_) { throw new Error('Backup JSON o‘qilmadi yoki buzilgan.'); }
    if (obj?.format!==FORMAT) obj=await legacyBackupToEnvelope(obj);
    const prepared=decodeAndValidate(obj); // all validation before touching existing data
    const storageStatus=global.IELTSBoostStage95Storage?.getStatus?.();
    const runtimeStorageReady=runtime()?.getStoragePersistent?.();
    if ((storageStatus && storageStatus.mode!=='indexeddb-first') || (runtime() && runtimeStorageReady===false)) throw new Error('IndexedDB-first progress storage faol emas yoki ma’lumotlar hali doimiy saqlanmayapti. Restore bekor qilindi; avval Storage diagnostikasida holatni tuzat yoki HTTPS/localhost’da qayta urin.');
    const rollback=await buildSnapshot();
    const summary=`Main progress: ${obj.state.main.parsed?'bor':'bo‘sh'}
Advanced Studio: ${obj.state.studio.parsed?'bor':'bo‘sh'}
Main audio: ${obj.indexedDB.main.records.length}
Studio audio: ${obj.indexedDB.studio.records.length}
Stage84 Speaking recordings: ${obj.indexedDB.speaking?.records?.length||0}
Stage99 Speaking Mock recordings: ${obj.indexedDB.stage99?.records?.length||0}
Audio jami: ${(prepared.totalAudioBytes/1048576).toFixed(2)} MB

Joriy qurilmadagi ma’lumotlar backup bilan almashtiriladi. Davom etasanmi?`;
    if (!global.confirm(summary)) return {cancelled:true};
    let touchedLocal=[];
    try {
      // Restore the original media stores and all Stage99 audio before swapping progress.
      await writeDb(DBS.main, prepared.decoded.main);
      await writeDb(DBS.studio, prepared.decoded.studio);
      // Schema v1 predates Stage84 Speaking; schema v1/2 predate Stage99. Preserve
      // current-device recordings from any store absent in the imported envelope.
      if (prepared.schemaVersion >= 2) await writeDb(DBS.speaking, prepared.decoded.speaking);
      if (prepared.schemaVersion >= 3) await writeDb(DBS.stage99, prepared.decoded.stage99);
      for (const name of ['main','legacy','studio']) {
        const row=obj.state[name];
        if (row.raw==null) removeLocal(KEYS[name]); else setLocal(KEYS[name],row.raw);
        touchedLocal.push(name);
      }
      await global.IELTSBoostStage95Storage?.flush?.();
    } catch (error) {
      try {
        const old=decodeAndValidate(rollback);
        await writeDb(DBS.main,old.decoded.main); await writeDb(DBS.studio,old.decoded.studio); await writeDb(DBS.speaking,old.decoded.speaking); await writeDb(DBS.stage99,old.decoded.stage99);
      } catch (rollbackError) { console.error('Stage95/55 rollback failed:',rollbackError); }
      for (const name of touchedLocal) {
        const raw=rollback.state[name].raw;
        try { if(raw==null)removeLocal(KEYS[name]);else setLocal(KEYS[name],raw); } catch (_) {}
      }
      try { await global.IELTSBoostStage95Storage?.flush?.(); } catch (_) {}
      throw new Error('Backup restore yakunlanmadi; avvalgi holatni qaytarish urinildi. Sabab: '+(error.message||error));
    }
    return {cancelled:false,mainAudio:prepared.decoded.main.length,studioAudio:prepared.decoded.studio.length,speakingAudio:prepared.schemaVersion>=2?prepared.decoded.speaking.length:null,speakingPreserved:prepared.schemaVersion<2,stage99Audio:prepared.schemaVersion>=3?prepared.decoded.stage99.length:null,stage99Preserved:prepared.schemaVersion<3,audioBytes:prepared.totalAudioBytes};
  }
  function download(serialized) {
    const blob=new Blob([serialized],{type:'application/vnd.ieltsboost.backup+json'});
    const url=URL.createObjectURL(blob), a=document.createElement('a');
    a.href=url; a.download='IELTS_Boost_Full_Device_Backup_'+new Date().toISOString().replace(/[:.]/g,'-')+'.ibbackup.json';
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(url),30000);
    return blob.size;
  }
  function showStatus(message, bad=false) {
    document.querySelectorAll('[data-ib55-status]').forEach(el=>{el.textContent=message;el.dataset.kind=bad?'error':'success';});
  }
  async function exportAll() {
    showStatus('To‘liq backup tayyorlanmoqda: progress va barcha 4 ta audio IndexedDB tekshirilmoqda…');
    try {
      const snapshot=await buildSnapshot();
      const serialized=JSON.stringify(snapshot);
      const bytes=new Blob([serialized]).size;
      if (bytes > MAX_FILE_BYTES) throw new Error('Tayyor backup 300 MB limitdan oshdi. Audio yozuvlarni alohida tashqi saqlashga ko‘chirib, keyin qayta urin.');
      const downloadedBytes=download(serialized);
      showStatus(`To‘liq backup eksport qilindi · ${(downloadedBytes/1048576).toFixed(2)} MB · Main ${snapshot.totals.mainAudioRecords} · Studio ${snapshot.totals.studioAudioRecords} · Stage84 Speaking ${snapshot.totals.speakingAudioRecords} · Stage99 Speaking ${snapshot.totals.stage99SpeakingAudioRecords}. Faylni boshqa qurilmaga xavfsiz saqla.`);
      return {bytes:downloadedBytes,totals:snapshot.totals};
    } catch (e) { showStatus('Backup eksport xatosi: '+(e.message||e),true); throw e; }
  }
  async function resetAll() {
    const warning='BU AMAL QAYTARILMAYDI. Main progress, Advanced Studio, legacy progress va TO‘RTTA IndexedDB audio ombori tozalanadi. Avval to‘liq qurilma backup faylini yuklab olganingga ishonch hosil qil.\n\nBarcha lokal ma’lumotlarni o‘chirasanmi?';
    if (!global.confirm(warning)) return false;
    // Create in-memory rollback snapshot before any destructive operation.
    const snapshot=await buildSnapshot();
    try {
      await clearDb(DBS.main); await clearDb(DBS.studio); await clearDb(DBS.speaking); await clearDb(DBS.stage99);
      removeLocal(KEYS.main); removeLocal(KEYS.legacy); removeLocal(KEYS.studio);
      await global.IELTSBoostStage95Storage?.flush?.();
    } catch (e) {
      try {
        const old=decodeAndValidate(snapshot);
        await writeDb(DBS.main,old.decoded.main); await writeDb(DBS.studio,old.decoded.studio); await writeDb(DBS.speaking,old.decoded.speaking); await writeDb(DBS.stage99,old.decoded.stage99);
        // A reset may fail after progress keys have already been tombstoned.
        // Restore every progress namespace as well as all four media stores.
        for (const name of ['main','legacy','studio']) {
          const raw=snapshot.state[name].raw;
          if(raw==null)removeLocal(KEYS[name]);else setLocal(KEYS[name],raw);
        }
        await global.IELTSBoostStage95Storage?.flush?.();
      } catch (rollbackError) { console.error('Stage95 reset rollback failed:',rollbackError); }
      throw new Error('Reset yakunlanmadi. Avvalgi progress va audio holatini qaytarishga urinish bajarildi: '+(e.message||e));
    }
    showStatus('Barcha lokal progress va to‘rtta audio ombori tozalandi. Ilova qayta yuklanmoqda…');
    global.location.reload();
    return true;
  }
  async function handleImportInput(input) {
    const file=input.files && input.files[0]; if(!file)return;
    showStatus('Backup tekshirilmoqda…');
    try {
      const result=await importFile(file);
      if (result?.cancelled) { showStatus('Import bekor qilindi. Joriy ma’lumotlar o‘zgarmadi.'); return; }
      const speakingSummary = result.speakingPreserved ? ' · Stage84 Speaking yozuvlari saqlandi' : ` · Stage84 audio ${result.speakingAudio}`;
      const stage99Summary = result.stage99Preserved ? ' · Stage99 Speaking Mock yozuvlari joriy qurilmada saqlandi' : ` · Stage99 audio ${result.stage99Audio}`;
      showStatus(`Restore muvaffaqiyatli · Main audio ${result.mainAudio} · Studio audio ${result.studioAudio}${speakingSummary}${stage99Summary}. Ilova qayta yuklanmoqda…`);
      global.location.reload();
    } catch (e) { showStatus('Restore xatosi: '+(e.message||e),true); }
    finally { input.value=''; }
  }
  document.addEventListener('click', event => {
    const button=event.target?.closest?.('[data-ib55-export],[data-action="backup"],[data-action="export-progress"],[data-action="backup-export"],[data-action="reset-progress"],[data-action="reset-extension"],[data-ib55-reset]');
    if(!button)return;
    const isExport=button.matches('[data-ib55-export],[data-action="backup"],[data-action="export-progress"],[data-action="backup-export"]');
    const isReset=button.matches('[data-ib55-reset],[data-action="reset-progress"],[data-action="reset-extension"]');
    if(!isExport&&!isReset)return;
    event.preventDefault(); event.stopImmediatePropagation();
    if(isExport)exportAll().catch(e=>console.error('Stage55 export:',e));
    else resetAll().catch(e=>showStatus('Reset xatosi: '+(e.message||e),true));
  }, true);
  document.addEventListener('change', event => {
    const input=event.target?.closest?.('[data-ib55-import]'); if(!input)return;
    event.preventDefault(); event.stopImmediatePropagation(); handleImportInput(input);
  }, true);
  global.IELTSBoostBackup=Object.freeze({
    format:FORMAT, schemaVersion:VERSION, keys:KEYS, databases:DBS,
    buildSnapshot, exportAll, importFile, resetAll, readDb, writeDb,
    _validate:decodeAndValidate
  });
})(window, document);

  });
})(window);
