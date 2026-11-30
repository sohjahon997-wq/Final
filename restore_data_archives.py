#!/usr/bin/env python3
"""Safely verify and restore the 84 original data/days/day-NN.json source files."""
from __future__ import annotations
import argparse, hashlib, json, os, shutil, stat, tarfile
from pathlib import Path, PurePosixPath
ROOT = Path(__file__).resolve().parents[1]
MANIFEST = ROOT / "archives" / "data-source-archives-manifest.json"

def sha(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()

def verify_archive():
    manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))
    archive = ROOT / manifest["archive"]
    raw = archive.read_bytes()
    if len(raw) != manifest["archive_size_bytes"] or sha(raw) != manifest["archive_sha256"]:
        raise RuntimeError("Original day source archive size/SHA-256 mismatch.")
    expected = {row["path"]: row for row in manifest["files"]}
    if len(expected) != 84 or manifest.get("file_count") != 84:
        raise RuntimeError("Original day source manifest must contain exactly 84 files.")
    seen = set()
    with tarfile.open(archive, "r:gz") as tf:
        for member in tf.getmembers():
            p = PurePosixPath(member.name)
            if member.name in seen or p.is_absolute() or ".." in p.parts or member.issym() or member.islnk() or not member.isfile():
                raise RuntimeError(f"Unsafe/duplicate tar member: {member.name}")
            seen.add(member.name)
            row = expected.get(member.name)
            if not row or member.size != row["size_bytes"]:
                raise RuntimeError(f"Unexpected day archive member: {member.name}")
            stream = tf.extractfile(member)
            data = stream.read() if stream else b""
            if len(data) != member.size or sha(data) != row["sha256"]:
                raise RuntimeError(f"Archived original day source hash mismatch: {member.name}")
    if seen != set(expected):
        raise RuntimeError("Original day source archive is incomplete.")
    return manifest, expected

def restore():
    manifest, expected = verify_archive()
    with tarfile.open(ROOT / manifest["archive"], "r:gz") as tf:
        for member in tf.getmembers():
            rel = PurePosixPath(member.name)
            target = ROOT.joinpath(*rel.parts)
            current = target
            for parent in target.parents:
                if parent == ROOT.parent:
                    break
                if parent.is_symlink():
                    raise RuntimeError(f"Refusing symlinked parent: {parent}")
            if target.is_symlink():
                raise RuntimeError(f"Refusing symlink target: {member.name}")
            stream = tf.extractfile(member)
            data = stream.read() if stream else b""
            if target.exists():
                if not target.is_file() or target.read_bytes() != data:
                    raise RuntimeError(f"Refusing to overwrite different existing file: {member.name}")
            else:
                target.parent.mkdir(parents=True, exist_ok=True)
                target.write_bytes(data)
                os.chmod(target, member.mode & 0o777)
    print(f"Restored original day sources: {len(expected)}/84 · exact SHA-256 preserved")

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--verify-only", action="store_true")
    parser.add_argument("--extract", choices=["all"])
    args = parser.parse_args()
    if not args.verify_only and not args.extract:
        parser.error("Choose --verify-only or --extract all")
    manifest, rows = verify_archive()
    if args.extract:
        restore()
    else:
        print(f"Original day source archive integrity PASS · {len(rows)}/84 · {manifest['archive_size_bytes']:,} bytes")
if __name__ == "__main__":
    main()
