#!/usr/bin/env python3
"""Deterministically build Stage 4 JavaScript factory bundles and lazy Mock CSS.

JavaScript source files are IIFEs. Each remains a separately invoked factory so
legacy boot order, module-registry validation and route-level lazy loading survive.
"""
from __future__ import annotations
import argparse
import base64
import hashlib
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
JS_DIR = ROOT / "assets" / "js"
BUNDLE_DIR = JS_DIR / "bundles"
CSS_DIR = ROOT / "assets" / "css"

GROUPS: dict[str, list[str]] = {
    "core-data": [
        "assets/js/stages/stage95-storage.js",
        "assets/js/core/stage96-data-loader.js",
        "assets/js/core/vocabulary-shard-loader.js",
        "assets/js/core/learning-intelligence-contract.js",
    ],
    "compat-layer": [
        "assets/js/compat/stage119-vocabulary-search-compat.js",
        "assets/js/compat/stage119-pwa-tools.js",
        "assets/js/modules/backup-manager.js",
    ],
    "foundation": [
        "assets/js/stages/stage59-scoring-engine.js",
        "assets/js/stages/stage58-adaptive.js",
        "assets/js/stages/stage60-listening-hub.js",
        "assets/js/stages/stage65-reading-studio.js",
        "assets/js/stages/stage66-speaking-studio.js",
    ],
    "intelligence": [
        "assets/js/stages/stage69-resource-intelligence.js",
        "assets/js/stages/stage70-reading-intelligence.js",
        "assets/js/stages/stage71-listening-intelligence.js",
        "assets/js/stages/stage72-speaking-intelligence.js",
        "assets/js/stages/stage73-writing-task1.js",
        "assets/js/stages/stage74-writing-task2.js",
        "assets/js/stages/stage75-unified-focus.js",
        "assets/js/stages/stage77-integrity-guard.js",
        "assets/js/stages/stage78-curriculum-route.js",
    ],
    "studios": [
        "assets/js/stages/stage79-reading-source-bridge.js",
        "assets/js/stages/stage80-reading-studio.js",
        "assets/js/stages/stage81-listening-source-bridge.js",
        "assets/js/stages/stage82-listening-studio.js",
        "assets/js/stages/stage112-source-audio-import.js",
        "assets/js/stages/stage83-speaking-source-bridge.js",
        "assets/js/stages/stage84-speaking-studio.js",
        "assets/js/stages/stage85-writing-source-bridge.js",
        "assets/js/stages/stage86-writing-studio.js",
        "assets/js/stages/stage87-writing-assessment.js",
    ],
    "assessment": [
        "assets/js/stages/stage103-acl-collocation.js",
        "assets/js/stages/stage104-fsrs-study-plan.js",
        "assets/js/stages/stage105-writing-guardrails.js",
        "assets/js/stages/stage106-ai-writing-scoring.js",
        "assets/js/stages/stage107-writing-revision.js",
        "assets/js/stages/stage108-speaking-exam-mode.js",
        "assets/js/stages/stage109-speaking-intelligence.js",
        "assets/js/stages/stage110-weekly-mentor-review.js",
        "assets/js/stages/stage113-writing-calibration.js",
        "assets/js/stages/stage115-vocabulary-intelligence.js",
        "assets/js/stages/stage116-platform-optimization.js",
    ],
    "learning-loop": [
        "assets/js/stages/stage88-vocabulary-master.js",
        "assets/js/stages/stage89-fsrs-scheduler.js",
        "assets/js/stages/stage90-learning-loop.js",
        "assets/js/stages/stage91-production-hardening.js",
        "assets/js/stages/stage92-final-release.js",
        "assets/js/stages/stage99-speaking-mock.js",
    ],
    "mock-tools": [
        "assets/js/stages/stage97-computer-mode.js",
        "assets/js/stages/stage98-listening-mock-voice.js",
        "assets/js/stages/stage100-full-mock.js",
        "assets/js/stages/stage101-mock-diagnostic.js",
        "assets/js/stages/stage102-mock-progress-timeline.js",
    ],
}
MOCK_STYLES = [
    "stage97-computer-mode.css",
    "stage98-listening-mock-voice.css",
    "stage100-full-mock.css",
    "stage101-mock-diagnostic.css",
    "stage102-mock-progress.css",
]

MANIFEST = JS_DIR / "stage4-bundle-manifest.json"
LOADER = JS_DIR / "core" / "stage4-bundle-loader.js"
LAZY_CSS = CSS_DIR / "final-goat-mock-lazy.bundle.css"
LAZY_CSS_MANIFEST = CSS_DIR / "final-goat-mock-lazy.bundle.manifest.json"


def digest(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def integrity(data: bytes) -> str:
    return "sha256-" + base64.b64encode(hashlib.sha256(data).digest()).decode("ascii")


def make_js_bundle(group: str, sources: list[str]) -> tuple[bytes, list[dict]]:
    pieces = [
        "/* IELTS Boost Stage 4 · generated factory bundle · group: " + group + " */\n",
        "(function (global) {\n  'use strict';\n",
        "  const registry = global.IELTSBoostBundleFactoryRegistry;\n",
        "  if (!registry || typeof registry.register !== 'function') throw new Error('Stage 4 bundle factory registry missing.');\n",
    ]
    rows = []
    for rel in sources:
        path = ROOT / rel
        if not path.is_file() or path.is_symlink():
            raise FileNotFoundError(f"Missing or unsafe JS source: {rel}")
        raw = path.read_bytes()
        text = raw.decode("utf-8")
        stripped = text.lstrip("\ufeff \t\r\n")
        if not re.match(r"(?:/\*[\s\S]*?\*/\s*)?\(function\s*\(", stripped):
            raise ValueError(f"Refusing to bundle non-IIFE/global-scope JavaScript: {rel}")
        if "document.currentScript" in text or "import.meta" in text:
            raise ValueError(f"Source depends on script/module context and cannot be factory-bundled: {rel}")
        pieces.extend([
            f"  registry.register({json.dumps(rel)}, function stage4Factory_{len(rows)+1}() {{\n",
            text,
            "\n  });\n",
        ])
        rows.append({"path": rel, "size_bytes": len(raw), "sha256": digest(raw)})
    pieces.append("})(window);\n")
    return "".join(pieces).encode("utf-8"), rows


def make_lazy_css() -> tuple[bytes, list[dict]]:
    pieces: list[bytes] = []
    rows: list[dict] = []
    for name in MOCK_STYLES:
        rel = f"assets/css/{name}"
        path = ROOT / rel
        if not path.is_file() or path.is_symlink():
            raise FileNotFoundError(f"Missing or unsafe lazy CSS source: {rel}")
        raw = path.read_bytes()
        text = raw.decode("utf-8")
        lowered = text.lower()
        forbidden = [token for token in ("@import", "@charset", "url(") if token in lowered]
        if forbidden:
            raise ValueError(f"Unsupported CSS directive in {rel}: {forbidden}")
        rows.append({"path": rel, "size_bytes": len(raw), "sha256": digest(raw)})
        pieces.extend((f"\n/* BEGIN SOURCE: {name} */\n".encode(), raw, f"\n/* END SOURCE: {name} */\n".encode()))
    return b"".join(pieces), rows


def build() -> dict[str, bytes]:
    BUNDLE_DIR.mkdir(parents=True, exist_ok=True)
    bundles: dict[str, bytes] = {}
    bundle_rows: dict[str, dict] = {}
    source_to_bundle: dict[str, str] = {}
    js_sources: list[dict] = []

    for group, sources in GROUPS.items():
        path = f"assets/js/bundles/{group}.bundle.js"
        data, rows = make_js_bundle(group, sources)
        bundles[path] = data
        for row in rows:
            if row["path"] in source_to_bundle:
                raise ValueError(f"JavaScript source assigned to multiple groups: {row['path']}")
            source_to_bundle[row["path"]] = path
            js_sources.append({**row, "bundle": path})
        bundle_rows[path] = {
            "group": group,
            "size_bytes": len(data),
            "sha256": digest(data),
            "integrity": integrity(data),
            "source_count": len(rows),
            "sources": rows,
        }

    lazy_css, css_rows = make_lazy_css()
    bundles["assets/css/final-goat-mock-lazy.bundle.css"] = lazy_css
    for row in css_rows:
        source_to_bundle[row["path"]] = "assets/css/final-goat-mock-lazy.bundle.css"
    css_manifest = {
        "schema_version": 1,
        "purpose": "One demand-loaded Mock/Computer-mode stylesheet; exact source order preserved.",
        "order_preserved": True,
        "source_count": len(css_rows),
        "sources": css_rows,
        "bundle": {
            "path": "assets/css/final-goat-mock-lazy.bundle.css",
            "size_bytes": len(lazy_css),
            "sha256": digest(lazy_css),
            "integrity": integrity(lazy_css),
        },
        "source_total_bytes": sum(row["size_bytes"] for row in css_rows),
        "request_model": {"before": len(css_rows), "after": 1},
    }
    bundles[str(LAZY_CSS_MANIFEST.relative_to(ROOT))] = (json.dumps(css_manifest, ensure_ascii=False, indent=2) + "\n").encode()

    # Shell CSS source mapping is already represented by the existing deterministic builder.
    shell_manifest_path = ROOT / "assets/css/final-goat-shell.bundle.manifest.json"
    shell_manifest = json.loads(shell_manifest_path.read_text(encoding="utf-8"))
    for row in shell_manifest["sources"]:
        source_to_bundle[row["path"]] = shell_manifest["bundle"]["path"]

    manifest = {
        "schema_version": 1,
        "purpose": "Stage 4 runtime source-to-bundle map. IIFE modules execute individually on demand.",
        "execution_model": "factory-per-source",
        "source_count": len(js_sources) + len(css_rows) + len(shell_manifest["sources"]),
        "javascript_source_count": len(js_sources),
        "shell_css_source_count": len(shell_manifest["sources"]),
        "lazy_css_source_count": len(css_rows),
        "bundles": bundle_rows,
        "source_to_bundle": source_to_bundle,
    }
    bundles[str(MANIFEST.relative_to(ROOT))] = (json.dumps(manifest, ensure_ascii=False, indent=2) + "\n").encode()

    loader = r'''/* IELTS Boost Stage 4 · integrity-checked, per-module bundle loader */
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
'''
    bundles[str(LOADER.relative_to(ROOT))] = loader.encode("utf-8")
    return bundles


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--check", action="store_true", help="Verify generated Stage 4 bundles without writing")
    args = parser.parse_args()
    expected = build()
    failures = []
    for rel, data in expected.items():
        path = ROOT / rel
        if args.check:
            if not path.is_file() or path.read_bytes() != data:
                failures.append(rel)
        else:
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(data)
    if failures:
        raise SystemExit("Stage 4 generated assets are missing or stale: " + ", ".join(failures))
    manifest = json.loads(expected[str(MANIFEST.relative_to(ROOT))])
    print(
        f"Stage 4 bundles {'PASS' if args.check else 'BUILT'} · "
        f"{len(GROUPS)} JS bundles / {manifest['javascript_source_count']} JS modules · "
        f"{manifest['shell_css_source_count']} shell CSS + {manifest['lazy_css_source_count']} lazy CSS sources"
    )
    for rel, data in expected.items():
        print(f"  {rel}: {len(data):,} bytes · sha256 {digest(data)}")
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
