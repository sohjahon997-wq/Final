#!/usr/bin/env python3
"""Build/check deterministic lossless docs/tests source archives from a locked inventory.

Only paths already listed in the manifest are archived, plus explicitly registered Stage 5/6 data and cache acceptance tests. Generated reports or arbitrary files are never globbed.
"""
from __future__ import annotations
import argparse, gzip, hashlib, io, json, tarfile
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
MANIFEST = ROOT / 'archives' / 'source-archives-manifest.json'
NEW_TEST_SOURCES = (
    'tests/run_stage5_weekly_data.py',
    'tests/run_stage6_cache_quota.js',
    'tests/run_stage6_pwa_tools.js',
    'tests/run_stage6_data_performance.py',
    'tests/run_stage7_sw_lifecycle.js',
    'tests/run_stage7_pwa_lifecycle.js',
    'tests/run_stage7_pwa_retry.js',
    'tests/run_stage7_first_install.js',
    'tests/run_stage7_pwa_retry.js',
    'tests/run_stage7_first_install.js',
    'tests/browser_stage7_pwa_acceptance.py',
    'tests/run_stage8_independent_acceptance.py',
    'tests/run_stage8_deploy_acceptance.py',
    'tests/run_stage9_deployment_config.mjs',
    'tests/run_stage9_service_worker_scope.mjs',
    'tests/run_stage9_portability.py',
)

def sha(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()

def deterministic_tar(entries):
    raw=io.BytesIO()
    with gzip.GzipFile(fileobj=raw,mode='wb',filename='',mtime=0,compresslevel=9) as gz:
        with tarfile.open(fileobj=gz,mode='w',format=tarfile.PAX_FORMAT) as tf:
            for rel,data,mode in sorted(entries,key=lambda x:x[0]):
                info=tarfile.TarInfo(rel); info.size=len(data); info.mode=mode&0o777
                info.mtime=0; info.uid=0; info.gid=0; info.uname=''; info.gname=''
                tf.addfile(info,io.BytesIO(data))
    return raw.getvalue()

def render():
    original=json.loads(MANIFEST.read_text(encoding='utf-8'))
    result=json.loads(json.dumps(original))
    archives={}
    for name in ('docs','tests'):
        group=result['groups'][name]; old=original['groups'][name]
        rows={row['path']:row for row in old['files']}
        if name=='tests':
            for rel in NEW_TEST_SOURCES:
                p=ROOT/rel
                if not p.is_file() or p.is_symlink(): raise FileNotFoundError(f'New source test missing/unsafe: {rel}')
                rows.setdefault(rel,{'path':rel,'mode':0o644})
        entries=[]; new_rows=[]
        for rel,prior in sorted(rows.items()):
            p=ROOT/rel
            if not p.is_file() or p.is_symlink(): raise FileNotFoundError(f'Archived source missing/unsafe: {rel}')
            data=p.read_bytes(); mode=p.stat().st_mode&0o777
            new_rows.append({'path':rel,'size':len(data),'sha256':sha(data),'mode':mode})
            entries.append((rel,data,mode))
        blob=deterministic_tar(entries); archives[old['archive']]=blob
        group.update({'archive_size':len(blob),'archive_sha256':sha(blob),'file_count':len(entries),
                      'uncompressed_bytes':sum(len(x[1]) for x in entries),'files':new_rows})
    manifest_bytes=(json.dumps(result,ensure_ascii=False,indent=2)+'\n').encode('utf-8')
    return manifest_bytes,archives

def main():
    ap=argparse.ArgumentParser(description=__doc__); ap.add_argument('--check',action='store_true')
    args=ap.parse_args(); manifest_bytes,archives=render()
    if args.check:
        current=MANIFEST.read_bytes()
        if current!=manifest_bytes: raise SystemExit('Source archive manifest differs from the current locked source inventory.')
        for rel,expected in archives.items():
            p=ROOT/rel
            if not p.is_file() or p.read_bytes()!=expected: raise SystemExit(f'Deterministic source archive differs: {rel}')
        print('Source archive deterministic CHECK PASS')
        return
    current=json.loads(manifest_bytes)
    for rel,blob in archives.items(): (ROOT/rel).write_bytes(blob)
    MANIFEST.write_bytes(manifest_bytes)
    print('Source archives rebuilt deterministically:')
    for name,g in current['groups'].items():
        print(f"  {name}: {g['file_count']} files · {g['uncompressed_bytes']:,} bytes · archive {g['archive_size']:,} bytes")
if __name__=='__main__': main()
