#!/usr/bin/env python3
"""Deterministically combine the ordered first-render CSS files for IELTS Boost.

The source stylesheets remain untouched in assets/css/ for traceability and tools.
The generated bundle preserves source order exactly and is verified by SHA-256.
"""
from __future__ import annotations
import argparse
import base64
import hashlib
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CSS_DIR = ROOT / "assets" / "css"
BUNDLE = CSS_DIR / "final-goat-shell.bundle.css"
MANIFEST = CSS_DIR / "final-goat-shell.bundle.manifest.json"
SOURCES = [
    "app-core.css", "stage40-50.css", "stage51.css", "stage56.css", "stage58.css",
    "stage59-scoring.css", "stage60-listening.css", "stage64-curriculum.css",
    "stage65-reading.css", "stage66-speaking.css", "stage67-task1.css", "stage68-task2.css",
    "stage69-resource-intelligence.css", "stage70-reading-intelligence.css",
    "stage71-listening-intelligence.css", "stage72-speaking-intelligence.css",
    "stage73-task1-ultimate.css", "stage74-task2-ultimate.css", "stage75-unified-focus.css",
    "stage78-curriculum.css", "stage79-reading-source-bridge.css", "stage80-reading-studio.css",
    "stage81-listening-source-bridge.css", "stage82-listening-studio.css",
    "stage84-speaking-studio.css", "stage85-writing-source-bridge.css", "stage86-writing-studio.css",
    "stage87-writing-assessment.css", "stage88-vocabulary-master.css", "stage89-90-learning-loop.css",
    "stage91-92-final-goat.css", "stage96-lazy-data.css", "stage99-speaking-mock.css",
    "stage103-acl-collocation.css", "stage115-vocabulary-intelligence.css",
    "stage116-accessibility-ux.css", "stage105-writing-guardrails.css",
    "stage106-ai-writing-scoring.css", "stage107-writing-revision.css",
    "stage108-speaking-exam-mode.css", "stage109-speaking-intelligence.css",
    "stage110-weekly-mentor-review.css", "stage113-writing-calibration.css",
    "stage112-source-audio-import.css",
]


def sha256(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def build() -> tuple[bytes, dict]:
    pieces: list[bytes] = []
    rows = []
    for name in SOURCES:
        path = CSS_DIR / name
        if not path.is_file() or path.is_symlink():
            raise FileNotFoundError(f"Missing or unsafe CSS source: {path}")
        raw = path.read_bytes()
        text = raw.decode("utf-8")
        lowered = text.lower()
        forbidden = [token for token in ("@import", "@charset", "url(") if token in lowered]
        if forbidden:
            raise ValueError(f"Unsupported external or ordering-sensitive CSS directive in {name}: {forbidden}")
        rows.append({"path": f"assets/css/{name}", "size_bytes": len(raw), "sha256": sha256(raw)})
        pieces.extend((f"\n/* BEGIN SOURCE: {name} */\n".encode(), raw, f"\n/* END SOURCE: {name} */\n".encode()))
    bundle = b"".join(pieces)
    manifest = {
        "schema_version": 1,
        "purpose": "Single render-blocking shell stylesheet; exact source files are preserved in archives/source-css.tar.gz.",
        "order_preserved": True,
        "source_count": len(rows),
        "sources": rows,
        "bundle": {
            "path": "assets/css/final-goat-shell.bundle.css",
            "size_bytes": len(bundle),
            "sha256": sha256(bundle),
            "integrity": "sha256-" + base64.b64encode(hashlib.sha256(bundle).digest()).decode("ascii"),
        },
        "source_total_bytes": sum(row["size_bytes"] for row in rows),
        "request_model": {"before": len(rows), "after": 1},
    }
    return bundle, manifest


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--check", action="store_true", help="Verify generated files without modifying them")
    args = parser.parse_args()
    bundle, manifest = build()
    manifest_bytes = (json.dumps(manifest, ensure_ascii=False, indent=2) + "\n").encode()
    if args.check:
        if not BUNDLE.is_file() or BUNDLE.read_bytes() != bundle:
            raise SystemExit("CSS bundle is missing or stale; run python tools/build_shell_css_bundle.py")
        if not MANIFEST.is_file() or MANIFEST.read_bytes() != manifest_bytes:
            raise SystemExit("CSS bundle manifest is missing or stale; rebuild the bundle")
        print(f"CSS bundle PASS · {len(SOURCES)} sources · {len(bundle)} bytes · sha256 {manifest['bundle']['sha256']}")
        return 0
    BUNDLE.write_bytes(bundle)
    MANIFEST.write_bytes(manifest_bytes)
    print(f"CSS bundle built · {len(SOURCES)} sources · {manifest['source_total_bytes']} source bytes · {len(bundle)} bundled bytes")
    print(f"SHA-256 {manifest['bundle']['sha256']}")
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
