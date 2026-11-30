#!/usr/bin/env python3
"""Verify and losslessly restore Stage 4 JavaScript/CSS source archives."""
from __future__ import annotations

import argparse
import hashlib
import json
import os
import stat
import tarfile
from pathlib import Path, PurePosixPath

ROOT = Path(__file__).resolve().parents[1]
MANIFEST = ROOT / "archives" / "code-source-archives-manifest.json"


def digest(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def fail(message: str) -> None:
    raise SystemExit(f"ERROR: {message}")


def validate_path(raw: str, expected_root: str) -> PurePosixPath:
    path = PurePosixPath(raw)
    if path.is_absolute() or not path.parts or any(part in ("", ".", "..") for part in path.parts):
        fail(f"Unsafe archive path: {raw!r}")
    if len(path.parts) < 3 or path.parts[0] != "assets" or path.parts[1] != expected_root:
        fail(f"Path is outside the expected assets/{expected_root}/ tree: {raw!r}")
    if any(":" in part or "\\" in part for part in path.parts):
        fail(f"Non-portable archive path: {raw!r}")
    return path


def verify_group(name: str, group: dict) -> list[tuple[tarfile.TarInfo, bytes]]:
    expected_root = "js" if name == "javascript" else "css"
    archive = ROOT / group["archive"]
    if not archive.is_file() or archive.is_symlink():
        fail(f"Missing or unsafe archive: {group['archive']}")
    archive_bytes = archive.read_bytes()
    if len(archive_bytes) != group["archive_size_bytes"] or digest(archive_bytes) != group["archive_sha256"]:
        fail(f"Archive size/SHA-256 mismatch: {group['archive']}")

    expected = {row["path"]: row for row in group["files"]}
    if len(expected) != group["file_count"]:
        fail(f"Duplicate paths in manifest group {name}")

    seen: set[str] = set()
    verified: list[tuple[tarfile.TarInfo, bytes]] = []
    try:
        with tarfile.open(archive, mode="r:gz") as tf:
            for member in tf.getmembers():
                if not member.isfile() or member.issym() or member.islnk() or member.isdev():
                    fail(f"Unsupported non-regular archive member: {member.name!r}")
                path = validate_path(member.name, expected_root).as_posix()
                if path in seen:
                    fail(f"Duplicate archive member: {path}")
                seen.add(path)
                row = expected.get(path)
                if row is None:
                    fail(f"Unexpected archive member: {path}")
                if member.size != row["size_bytes"]:
                    fail(f"Size mismatch for {path}")
                stream = tf.extractfile(member)
                if stream is None:
                    fail(f"Cannot read archive member: {path}")
                data = stream.read()
                if len(data) != row["size_bytes"] or digest(data) != row["sha256"]:
                    fail(f"Content hash mismatch for {path}")
                verified.append((member, data))
    except (OSError, tarfile.TarError) as exc:
        fail(f"Cannot inspect {group['archive']}: {exc}")

    if seen != set(expected):
        fail(f"Archive {name} is incomplete; missing={sorted(set(expected)-seen)[:10]}")
    if sum(len(data) for _, data in verified) != group["uncompressed_bytes"]:
        fail(f"Uncompressed size total mismatch for {name}")
    return verified


def restore(name: str, rows: list[tuple[tarfile.TarInfo, bytes]], group: dict) -> None:
    meta_by_path = {row["path"]: row for row in group["files"]}
    for member, data in rows:
        rel = validate_path(member.name, "js" if name == "javascript" else "css")
        destination = ROOT.joinpath(*rel.parts)
        try:
            destination.resolve().relative_to(ROOT.resolve())
        except ValueError:
            fail(f"Destination escapes repository root: {member.name}")
        destination.parent.mkdir(parents=True, exist_ok=True)
        if destination.exists():
            if not destination.is_file() or destination.is_symlink() or digest(destination.read_bytes()) != digest(data):
                fail(f"Existing file differs; refusing overwrite: {member.name}")
            continue
        with destination.open("xb") as stream:
            stream.write(data)
        mode = meta_by_path[member.name].get("mode", 0o644)
        os.chmod(destination, stat.S_IMODE(mode) & 0o755)
        try:
            os.utime(destination, (member.mtime, member.mtime))
        except (OSError, OverflowError):
            pass


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--verify-only", action="store_true", help="Verify both source archives and every member")
    mode.add_argument("--extract", choices=("all", "javascript", "css"), help="Verify and restore selected source tree")
    args = parser.parse_args()
    if not MANIFEST.is_file() or MANIFEST.is_symlink():
        fail(f"Missing or unsafe manifest: {MANIFEST}")
    try:
        manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        fail(f"Cannot parse manifest: {exc}")
    if manifest.get("schema_version") != 1:
        fail("Unsupported code archive manifest schema")

    selected = ("javascript", "css") if args.verify_only or args.extract == "all" else (args.extract,)
    rows_by_group = {}
    for name in selected:
        group = manifest.get("groups", {}).get(name)
        if not isinstance(group, dict):
            fail(f"Missing manifest group: {name}")
        rows_by_group[name] = verify_group(name, group)

    if args.extract:
        for name, rows in rows_by_group.items():
            restore(name, rows, manifest["groups"][name])
            print(f"RESTORED {name}: {len(rows)} original files; {sum(len(data) for _, data in rows):,} bytes")
    for name, rows in rows_by_group.items():
        print(f"VERIFIED {name}: {len(rows)} files; archive + member SHA-256 PASS")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
