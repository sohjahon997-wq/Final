/* IELTS Boost Stage 4 · integrity-checked, per-module bundle loader */
(function (global, document) {
  'use strict';
  const MANIFEST_URL = './assets/js/stage4-bundle-manifest.json';
  let manifestPromise = null;
  const bundleLoads = new Map();
  const executions = new Map();
  const factories = new Map();
  function normalize(path) {
    return String(path || '').split('?')[0].replace(/^\.\//, '').replace(/^\//, '');
  }
  function getManifest() {
    if (!manifestPromise) {
      manifestPromise = fetch(MANIFEST_URL, { cache: 'no-cache', credentials: 'same-origin' }).then(response => {
        if (!response.ok) throw new Error('Stage 4 bundle manifest HTTP ' + response.status);
        return response.json();
      }).then(value => {
        if (value?.schema_version !== 1 || value?.execution_model !== 'factory-per-source' || !value?.source_to_bundle || !value?.bundles) {
          throw new Error('Stage 4 bundle manifest schema is invalid.');
        }
        return value;
      }).catch(error => { manifestPromise = null; throw error; });
    }
    return manifestPromise;
  }
  const factoryRegistry = Object.freeze({
    register(sourcePath, factory) {
      const key = normalize(sourcePath);
      if (!key || typeof factory !== 'function') throw new TypeError('Invalid Stage 4 bundle factory registration.');
      if (factories.has(key)) throw new Error('Duplicate Stage 4 bundle factory: ' + key);
      factories.set(key, factory);
    }
  });
  global.IELTSBoostBundleFactoryRegistry = factoryRegistry;

  async function ensureBundle(path, metadata) {
    if (bundleLoads.has(path)) return bundleLoads.get(path);
    const task = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = './' + path;
      script.async = true;
      if (metadata?.integrity) {
        script.integrity = metadata.integrity;
        script.crossOrigin = 'anonymous';
      }
      script.dataset.stage4Bundle = path;
      script.onload = () => resolve(true);
      script.onerror = () => {
        script.remove();
        reject(new Error('Stage 4 bundle failed integrity/network loading: ' + path));
      };
      document.head.appendChild(script);
    });
    bundleLoads.set(path, task);
    try { return await task; }
    catch (error) { bundleLoads.delete(path); throw error; }
  }

  async function load(sourcePath) {
    const key = normalize(sourcePath);
    const manifest = await getManifest();
    const bundlePath = manifest.source_to_bundle[key];
    if (!bundlePath) throw new Error('No Stage 4 runtime bundle mapping for ' + key);
    if (executions.has(key)) return executions.get(key);
    const task = (async () => {
      await ensureBundle(bundlePath, manifest.bundles[bundlePath]);
      const factory = factories.get(key);
      if (typeof factory !== 'function') throw new Error('Bundle did not register expected module: ' + key);
      await factory();
      return true;
    })();
    executions.set(key, task);
    try { return await task; }
    catch (error) { executions.delete(key); throw error; }
  }

  global.IELTSBoostBundledAssets = Object.freeze({
    handles(path) { return getManifest().then(m => Boolean(m.source_to_bundle[normalize(path)])).catch(() => false); },
    load,
    resolve(path) { return getManifest().then(m => m.source_to_bundle[normalize(path)] || null); },
    getStatus() {
      return Object.freeze({
        loadedBundles: Object.freeze([...bundleLoads.keys()]),
        executedModules: Object.freeze([...executions.keys()].filter(key => executions.get(key) && typeof executions.get(key).then === 'function')),
        registeredFactories: factories.size
      });
    }
  });
})(window, document);
