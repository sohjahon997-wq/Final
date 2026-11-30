#!/usr/bin/env python3
"""Verify and restore losslessly archived docs/ and tests/ source trees."""
from __future__ import annotations
import argparse, gzip, hashlib, json, os, shutil, stat, sys, tarfile
from pathlib import Path, PurePosixPath

ROOT = Path(__file__).resolve().parents[1]
MANIFEST = ROOT / 'archives' / 'source-archives-manifest.json'

def sha256(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()

def fail(message: str) -> None:
    raise SystemExit(f'ERROR: {message}')

def validate_relpath(raw: str, expected_root: str) -> PurePosixPath:
    p = PurePosixPath(raw)
    if p.is_absolute() or not p.parts or any(x in ('', '.', '..') for x in p.parts):
        fail(f'Unsafe archive path: {raw!r}')
    if p.parts[0] != expected_root or len(p.parts) < 2:
        fail(f'Archive path escaped expected {expected_root}/ tree: {raw!r}')
    if any(':' in part or '\\' in part for part in p.parts):
        fail(f'Non-portable archive path: {raw!r}')
    return p

def verify_group(name: str, group: dict) -> list[tuple[tarfile.TarInfo, bytes]]:
    archive = ROOT / group['archive']
    if not archive.is_file():
        fail(f'Missing archive: {group["archive"]}')
    archive_bytes = archive.read_bytes()
    if len(archive_bytes) != group['archive_size'] or sha256(archive_bytes) != group['archive_sha256']:
        fail(f'Archive size/SHA-256 mismatch: {group["archive"]}')
    expected = {item['path']: item for item in group['files']}
    if len(expected) != group['file_count']:
        fail(f'Manifest contains duplicate paths for {name}')
    seen: set[str] = set()
    verified: list[tuple[tarfile.TarInfo, bytes]] = []
    try:
        with tarfile.open(archive, mode='r:gz') as tf:
            for member in tf.getmembers():
                if not member.isfile() or member.issym() or member.islnk() or member.isdev():
                    fail(f'Unsupported non-regular tar member: {member.name!r}')
                rel = validate_relpath(member.name, name).as_posix()
                if rel in seen:
                    fail(f'Duplicate tar member: {rel}')
                seen.add(rel)
                meta = expected.get(rel)
                if meta is None:
                    fail(f'Unexpected file in {name} archive: {rel}')
                if member.size != meta['size']:
                    fail(f'Size mismatch for {rel}')
                fh = tf.extractfile(member)
                if fh is None:
                    fail(f'Cannot read tar member: {rel}')
                data = fh.read()
                if len(data) != meta['size'] or sha256(data) != meta['sha256']:
                    fail(f'Content SHA-256 mismatch: {rel}')
                verified.append((member, data))
    except (tarfile.TarError, OSError) as exc:
        fail(f'Cannot read {group["archive"]}: {exc}')
    if seen != set(expected):
        missing = sorted(set(expected) - seen)
        fail(f'{name} archive is incomplete; missing: {missing[:10]}')
    if sum(len(data) for _, data in verified) != group['uncompressed_bytes']:
        fail(f'Uncompressed byte total mismatch for {name}')
    return verified

def materialize(name: str, verified: list[tuple[tarfile.TarInfo, bytes]], manifest_group: dict) -> None:
    # Existing files are never silently overwritten. This keeps local edits safe.
    for member, data in verified:
        rel = validate_relpath(member.name, name)
        destination = ROOT.joinpath(*rel.parts)
        try:
            destination.resolve().relative_to(ROOT.resolve())
        except ValueError:
            fail(f'Destination escapes repository root: {member.name}')
        destination.parent.mkdir(parents=True, exist_ok=True)
        if destination.exists():
            if not destination.is_file() or sha256(destination.read_bytes()) != sha256(data):
                fail(f'Existing file differs from archived source; refusing overwrite: {member.name}')
            continue
        with destination.open('xb') as out:
            out.write(data)
        mode = next((x['mode'] for x in manifest_group['files'] if x['path'] == member.name), 0o644)
        os.chmod(destination, mode & 0o755)
        try:
            os.utime(destination, (member.mtime, member.mtime))
        except (OSError, OverflowError):
            pass

def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--extract', choices=('all','docs','tests'), help='verify and restore selected tree(s)')
    parser.add_argument('--verify-only', action='store_true', help='verify both archives without extracting')
    args = parser.parse_args()
    if bool(args.extract) == bool(args.verify_only):
        parser.error('choose exactly one of --extract {all,docs,tests} or --verify-only')
    if not MANIFEST.is_file():
        fail(f'Missing source archive manifest: {MANIFEST}')
    manifest = json.loads(MANIFEST.read_text(encoding='utf-8'))
    if manifest.get('schema_version') != 1:
        fail('Unsupported source archive manifest schema')
    selected = ('docs','tests') if args.verify_only or args.extract == 'all' else (args.extract,)
    verified_groups = {}
    for name in selected:
        group = manifest.get('groups', {}).get(name)
        if not isinstance(group, dict):
            fail(f'Missing manifest group: {name}')
        verified_groups[name] = verify_group(name, group)
    if not args.verify_only:
        for name, verified in verified_groups.items():
            materialize(name, verified, manifest['groups'][name])
            print(f'RESTORED {name}: {len(verified)} files; {sum(len(d) for _,d in verified):,} bytes')
    for name, verified in verified_groups.items():
        print(f'VERIFIED {name}: {len(verified)} files; SHA-256 and archive integrity PASS')
    return 0

if __name__ == '__main__':
    raise SystemExit(main())
