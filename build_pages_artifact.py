#!/usr/bin/env python3
"""Build a minimal, verified GitHub Pages artifact for Final GOAT.

Only runtime assets and the two source files required by release-check are copied.
Repository internals (tests, workflows, reports, PDF references, scripts and local
configuration) are intentionally excluded from the public Pages artifact.
"""
from __future__ import annotations

import argparse
import hashlib
import re
import shutil
import sys
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ROOT_FILES = (
    ".nojekyll",
    "index.html",
    "release-check.html",
    "manifest.webmanifest",
    "sw.js",
    "favicon.svg",
)
# Original source modules archived for preservation and mapped to runtime bundles:
# assets/js/compat/stage119-vocabulary-search-compat.js
# assets/js/compat/stage119-pwa-tools.js
# Their live production code is served through assets/js/bundles/compat-layer.bundle.js.
RUNTIME_DIRS = ("audio", "data", "icons")
RUNTIME_ASSET_FILES = (
    "assets/css/final-goat-shell.bundle.css",
    "assets/css/final-goat-shell.bundle.manifest.json",
    "assets/css/final-goat-mock-lazy.bundle.css",
    "assets/css/final-goat-mock-lazy.bundle.manifest.json",
    "assets/css/release-check.css",
    "assets/js/core/deployment-config.js",
    "assets/js/core/contract.js",
    "assets/js/core/module-registry.js",
    "assets/js/core/stage4-bundle-loader.js",
    "assets/js/core/stage119-feature-loader.js",
    "assets/js/core/pwa-lifecycle.js",
    "assets/js/core/boot.js",
    "assets/js/compat/legacy-core.js",
    "assets/js/compat/stage120-mock-studio.js",
    "assets/js/modules/advanced-studio.js",
    "assets/js/modules/skill-listening.js",
    "assets/js/modules/skill-reading.js",
    "assets/js/modules/skill-speaking.js",
    "assets/js/modules/skill-vocabulary.js",
    "assets/js/modules/skill-writing.js",
    "assets/js/release-check.js",
    "assets/js/stage40-50.js",
    "assets/js/stage4-bundle-manifest.json",
    "assets/js/bundles/core-data.bundle.js",
    "assets/js/bundles/compat-layer.bundle.js",
    "assets/js/bundles/foundation.bundle.js",
    "assets/js/bundles/intelligence.bundle.js",
    "assets/js/bundles/studios.bundle.js",
    "assets/js/bundles/assessment.bundle.js",
    "assets/js/bundles/learning-loop.bundle.js",
    "assets/js/bundles/mock-tools.bundle.js",
)
EXTRA_FILES = (
    "docs/STAGE114_READING_TRANSITION_MANIFEST.json",
    "serverless/cloudflare-worker/worker.mjs",
    ".github/workflows/ci.yml",
)
FORBIDDEN_SUFFIXES = {".pdf", ".rar", ".zip", ".7z", ".pem", ".key"}


def sha256(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def copy_file(relative: str, destination: Path) -> None:
    source = ROOT / relative
    # Reject symlinked parent directories too; checking only the leaf would still
    # allow a link such as docs/ -> an external directory to escape the repository.
    for parent in source.parents:
        if parent == ROOT:
            break
        if parent.is_symlink():
            raise RuntimeError(f"Refusing symlinked parent directory for public file {relative}: {parent.relative_to(ROOT)}")
    if not source.is_file() or source.is_symlink():
        raise FileNotFoundError(f"Required public file is missing or is a symlink: {relative}")
    target = destination / relative
    target.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(source, target)


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--output", type=Path, required=True, help="Output directory for the public Pages site")
    parser.add_argument("--base-path", default=None, help="Optional Pages base path from configure-pages (for acceptance metadata)")
    args = parser.parse_args()
    if args.base_path is not None:
        value = args.base_path.strip()
        if value in ("", "/"):
            args.base_path = "/"
        else:
            if not value.startswith("/") or ".." in value.split("/") or "?" in value or "#" in value:
                raise SystemExit("Invalid GitHub Pages base path supplied by configure-pages")
            args.base_path = value.rstrip("/") + "/"
    subprocess.run([sys.executable, str(ROOT / "tools" / "build_shell_css_bundle.py"), "--check"], check=True, cwd=ROOT)
    subprocess.run([sys.executable, str(ROOT / "tools" / "build_stage4_bundles.py"), "--check"], check=True, cwd=ROOT)
    output = args.output.expanduser().resolve()
    if output == ROOT or ROOT in output.parents:
        raise SystemExit("Refusing to build the Pages artifact inside the repository tree")
    if output.exists():
        shutil.rmtree(output)
    output.mkdir(parents=True)

    for relative in ROOT_FILES:
        copy_file(relative, output)

    for relative in EXTRA_FILES:
        copy_file(relative, output)

    # The assets tree is now published through an explicit allowlist rather
    # than copytree. Keep the historical whole-tree symlink guard anyway: it
    # prevents an unexpected nested link from becoming a future publication
    # leak if the allowlist or build policy changes.
    assets_root = ROOT / "assets"
    if assets_root.is_dir():
        nested_asset_symlinks = [path for path in assets_root.rglob("*") if path.is_symlink()]
        if nested_asset_symlinks:
            sample = [str(path.relative_to(ROOT)) for path in nested_asset_symlinks[:10]]
            raise RuntimeError(f"Refusing symlinks inside public runtime directory assets: {sample}")

    for relative in RUNTIME_ASSET_FILES:
        copy_file(relative, output)

    for directory in RUNTIME_DIRS:
        source = ROOT / directory
        if not source.is_dir() or source.is_symlink():
            raise FileNotFoundError(f"Required public directory is missing or is a symlink: {directory}")
        # copytree(symlinks=False) follows links. Reject every nested symlink first
        # so an unexpected link cannot pull content from outside the repository.
        nested_symlinks = [path for path in source.rglob("*") if path.is_symlink()]
        if nested_symlinks:
            sample = [str(path.relative_to(ROOT)) for path in nested_symlinks[:10]]
            raise RuntimeError(f"Refusing symlinks inside public runtime directory {directory}: {sample}")
        def runtime_data_ignore(current: str, names: list[str]):
            ignored = set()
            current_path = Path(current)
            if current_path == ROOT / "data":
                ignored.add("vocabulary-index.json")
            if current_path == ROOT / "data" / "days":
                ignored.update(name for name in names if re.fullmatch(r"day-\d{2}\.json", name))
            return ignored
        shutil.copytree(
            source, output / directory, symlinks=False,
            ignore=runtime_data_ignore if directory == 'data' else None,
        )

    # The release-check page performs source-provenance checks against these exact paths.
    sw_text = (output / "sw.js").read_text(encoding="utf-8")
    match = re.search(r"const SHELL = \[(.*?)\];", sw_text, re.S)
    if not match:
        raise RuntimeError("Could not parse the Service Worker SHELL list")
    shell_paths = re.findall(r'"([^"\n]+)"', match.group(1))
    missing = []
    for raw in shell_paths:
        relative = raw.removeprefix("./")
        candidate = output / relative
        if raw == "./":
            candidate = output / "index.html"
        if not candidate.is_file():
            missing.append(raw)
    if missing:
        raise RuntimeError(f"The Pages artifact is missing Service Worker shell assets: {missing[:20]}")

    for required in (
        "docs/STAGE114_READING_TRANSITION_MANIFEST.json",
        "serverless/cloudflare-worker/worker.mjs",
        "icons/icon-192.png",
        "icons/icon-512.png",
        "audio/listening-day-01.mp3",
        "audio/listening-day-84.mp3",
        "data/vocabulary/manifest.json",
        "data/vocabulary/shard-01.json",
        "assets/js/core/stage119-feature-loader.js",
        "assets/js/core/pwa-lifecycle.js",
        "assets/js/core/stage4-bundle-loader.js",
        "assets/js/stage4-bundle-manifest.json",
        "assets/js/bundles/core-data.bundle.js",
        "assets/js/bundles/compat-layer.bundle.js",
        "assets/js/bundles/foundation.bundle.js",
        "assets/js/bundles/intelligence.bundle.js",
        "assets/js/bundles/studios.bundle.js",
        "assets/js/bundles/assessment.bundle.js",
        "assets/js/bundles/learning-loop.bundle.js",
        "assets/js/bundles/mock-tools.bundle.js",
        "assets/css/final-goat-mock-lazy.bundle.css",
        "assets/js/compat/stage120-mock-studio.js",
        "data/vocabulary-search/manifest.json",
        "data/vocabulary-search/shard-01.json",
        "data/weekly-curriculum-manifest.json",
        "data/weeks/week-01.json",
    ):
        if not (output / required).is_file():
            raise RuntimeError(f"Pages artifact is missing a required runtime/release-check file: {required}")

    if (output / "data/vocabulary-index.json").exists():
        raise RuntimeError("The legacy 19K monolithic vocabulary index must never be published; use verified shards.")
    old_day_shards = sorted((output / "data" / "days").glob("day-*.json")) if (output / "data" / "days").exists() else []
    week_packages = sorted((output / "data" / "weeks").glob("week-*.json")) if (output / "data" / "weeks").exists() else []
    if old_day_shards or len(week_packages) != 12:
        raise RuntimeError(f"Pages artifact must publish 12 weekly curriculum packages and no individual day shards; weeks={len(week_packages)}, day_shards={len(old_day_shards)}")

    forbidden = [
        str(path.relative_to(output))
        for path in output.rglob("*")
        if path.is_file() and path.suffix.lower() in FORBIDDEN_SUFFIXES
    ]
    if forbidden:
        raise RuntimeError(f"Forbidden archive/source files included in Pages artifact: {forbidden[:20]}")

    # Expose only the single combined workflow definition used by the browser release-check.
    workflow_dir = output / ".github" / "workflows"
    expected_workflows = {"ci.yml"}
    if not workflow_dir.is_dir() or {p.name for p in workflow_dir.iterdir() if p.is_file()} != expected_workflows:
        raise RuntimeError("Pages artifact must contain only the explicitly allowlisted combined CI/deploy workflow file")
    github_root = output / ".github"
    unexpected_github_entries = [
        path for path in github_root.rglob("*")
        if (path.is_dir() and path != workflow_dir)
        or (path.is_file() and path.relative_to(workflow_dir).as_posix() not in expected_workflows)
    ]
    if unexpected_github_entries:
        raise RuntimeError(f"Unexpected .github content leaked into Pages artifact: {unexpected_github_entries[:10]}")

    # Tests, Python helpers, internal QA reports and local-only references stay private.
    forbidden_paths = ("tests", "tools", "scripts", "node_modules")
    leaked = [name for name in forbidden_paths if (output / name).exists()]
    if leaked:
        raise RuntimeError(f"Repository-only paths leaked into Pages artifact: {leaked}")

    files = [path for path in output.rglob("*") if path.is_file()]
    total_bytes = sum(path.stat().st_size for path in files)
    digest = hashlib.sha256()
    for path in sorted(files, key=lambda p: p.relative_to(output).as_posix()):
        digest.update(path.relative_to(output).as_posix().encode("utf-8"))
        digest.update(b"\0")
        digest.update(bytes.fromhex(sha256(path)))
    print(f"Pages artifact: {len(files)} files; {total_bytes:,} bytes; Service Worker shell {len(shell_paths)}/{len(shell_paths)} present")
    print(f"Public tree SHA-256: {digest.hexdigest()}")
    print(f"Output: {output}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
