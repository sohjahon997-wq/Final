#!/usr/bin/env python3
"""Build/check deterministic, lossless archives for Stage 4 JS and CSS source files."""
from __future__ import annotations
import argparse
import gzip
import hashlib
import importlib.util
import io
import json
import tarfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ARCHIVES = ROOT / "archives"
MANIFEST = ARCHIVES / "code-source-archives-manifest.json"


def sha(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def load_module(name: str, rel: str):
    spec = importlib.util.spec_from_file_location(name, ROOT / rel)
    if spec is None or spec.loader is None:
        raise RuntimeError(f"Cannot load build config: {rel}")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def source_groups() -> dict[str, list[str]]:
    js = load_module("stage4_bundle_builder", "tools/build_stage4_bundles.py")
    css = load_module("shell_css_builder", "tools/build_shell_css_bundle.py")
    javascript = sorted(set(path for group in js.GROUPS.values() for path in group))
    styles = sorted(set([f"assets/css/{name}" for name in css.SOURCES] + [f"assets/css/{name}" for name in js.MOCK_STYLES]))
    if len(javascript) != 53 or len(styles) != 49:
        raise RuntimeError(f"Unexpected Stage 4 source map: JS={len(javascript)}, CSS={len(styles)}")
    return {"javascript": javascript, "css": styles}


def build_archive(paths: list[str]) -> tuple[bytes, list[dict], int]:
    buffer = io.BytesIO()
    files: list[dict] = []
    total = 0
    with gzip.GzipFile(fileobj=buffer, mode="wb", filename="", mtime=0, compresslevel=9) as gz:
        with tarfile.open(fileobj=gz, mode="w", format=tarfile.USTAR_FORMAT) as tf:
            for rel in paths:
                source = ROOT / rel
                if source.is_symlink() or not source.is_file():
                    raise FileNotFoundError(f"Missing or unsafe source: {rel}")
                data = source.read_bytes()
                mode = source.stat().st_mode & 0o777
                info = tarfile.TarInfo(rel)
                info.size = len(data)
                info.mode = mode
                info.mtime = 0
                info.uid = 0
                info.gid = 0
                info.uname = ""
                info.gname = ""
                tf.addfile(info, io.BytesIO(data))
                files.append({"path": rel, "size_bytes": len(data), "sha256": sha(data), "mode": mode})
                total += len(data)
    return buffer.getvalue(), files, total


def build() -> tuple[dict[str, bytes], dict]:
    groups = source_groups()
    archive_specs = {
        "javascript": "archives/source-javascript.tar.gz",
        "css": "archives/source-css.tar.gz",
    }
    outputs: dict[str, bytes] = {}
    manifest_groups = {}
    for name, paths in groups.items():
        data, files, total = build_archive(paths)
        archive_path = archive_specs[name]
        outputs[archive_path] = data
        manifest_groups[name] = {
            "archive": archive_path,
            "archive_size_bytes": len(data),
            "archive_sha256": sha(data),
            "file_count": len(files),
            "uncompressed_bytes": total,
            "files": files,
        }
    manifest = {
        "schema_version": 1,
        "purpose": "Lossless source preservation for Stage 4 production JS/CSS bundles; CI restores these paths before QA/build.",
        "groups": manifest_groups,
    }
    outputs[str(MANIFEST.relative_to(ROOT))] = (json.dumps(manifest, ensure_ascii=False, indent=2) + "\n").encode("utf-8")
    return outputs, manifest


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--check", action="store_true", help="Verify deterministic archives and manifest without writing")
    args = parser.parse_args()
    outputs, manifest = build()
    failures = []
    for rel, expected in outputs.items():
        path = ROOT / rel
        if args.check:
            if not path.is_file() or path.is_symlink() or path.read_bytes() != expected:
                failures.append(rel)
        else:
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(expected)
    if failures:
        raise SystemExit("Stage 4 source archive outputs are stale: " + ", ".join(failures))
    print(f"Stage 4 source archives {'PASS' if args.check else 'BUILT'} · JS={manifest['groups']['javascript']['file_count']} · CSS={manifest['groups']['css']['file_count']}")
    for name, group in manifest["groups"].items():
        print(f"  {group['archive']}: {group['archive_size_bytes']:,} bytes · {group['uncompressed_bytes']:,} source bytes · sha256 {group['archive_sha256']}")
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
