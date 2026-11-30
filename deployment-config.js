/* IELTS Boost · Stage 9 repository-agnostic deployment bootstrap.
 * Derives the app root from this file's served URL, not from a repository name.
 * This works at /, /<project>/, and behind a GitHub Pages custom domain.
 */
(function (global, document) {
  'use strict';

  const CACHE_BASES = Object.freeze({
    shell: 'ielts-boost-final-goat-stage7-shell-v2',
    vocabulary: 'ielts-boost-final-stage-120-vocabulary-v1',
    audio: 'ielts-boost-final-stage-audio',
    weeklyData: 'ielts-boost-final-stage-127-weekly-data-v2',
    modules: 'ielts-boost-final-stage-127-demand-modules-v2'
  });

  function fnv1a(value) {
    let hash = 0x811c9dc5;
    for (let index = 0; index < value.length; index++) {
      hash ^= value.charCodeAt(index);
      hash = Math.imul(hash, 0x01000193);
    }
    return (hash >>> 0).toString(16).padStart(8, '0');
  }

  function normalizePath(pathname) {
    let path = String(pathname || '/');
    if (!path.startsWith('/')) path = '/' + path;
    if (!path.endsWith('/')) path += '/';
    return path;
  }

  function getBaseUrl() {
    const script = document.currentScript;
    const baseUri = document.baseURI || global.location.href;
    const scriptUrl = new URL(script && script.src ? script.src : baseUri, baseUri);
    // This script is stored at <site-root>/assets/js/core/deployment-config.js.
    // Going up three levels recovers <site-root>/ for any hosting prefix.
    if (script && script.src && /\/assets\/js\/core\/deployment-config\.js(?:[?#].*)?$/.test(scriptUrl.pathname + scriptUrl.search + scriptUrl.hash)) {
      return new URL('../../../', scriptUrl);
    }
    // Defensive fallback for test harnesses and alternative local previews.
    return new URL('./', baseUri);
  }

  const baseUrl = getBaseUrl();
  const basePath = normalizePath(baseUrl.pathname);
  const legacyFinalGoatScope = basePath === '/final-goat/';
  const scopeToken = basePath === '/'
    ? 'root-' + fnv1a(basePath)
    : basePath.replace(/^\/+|\/+$/g, '').replace(/[^a-zA-Z0-9._-]+/g, '-') .slice(0, 48) + '-' + fnv1a(basePath);
  const cachePrefix = legacyFinalGoatScope ? '' : 'ielts-boost-scope-' + scopeToken + '-';
  const cacheNames = Object.freeze({
    shell: cachePrefix + CACHE_BASES.shell,
    vocabulary: CACHE_BASES.vocabulary,
    audio: CACHE_BASES.audio,
    weeklyData: cachePrefix + CACHE_BASES.weeklyData,
    modules: cachePrefix + CACHE_BASES.modules
  });

  const segments = basePath.split('/').filter(Boolean);
  const isGitHubPagesHost = /(^|\.)github\.io$/i.test(baseUrl.hostname);
  const siteKind = basePath === '/'
    ? (isGitHubPagesHost ? 'github-pages-root' : 'custom-domain-root')
    : (isGitHubPagesHost ? 'github-pages-project' : 'custom-domain-subpath');
  const deployment = {
    baseUrl: baseUrl.href,
    basePath,
    siteKind,
    repositorySlug: isGitHubPagesHost && basePath !== '/' ? segments[segments.length - 1] : null,
    scopeToken,
    cachePrefix,
    cacheNames,
    resolve(path) { return new URL(String(path || './').replace(/^\//, ''), baseUrl).href; }
  };

  global.IELTSBoostDeployment = Object.freeze(deployment);
})(window, document);
