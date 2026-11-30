#!/usr/bin/env python3
"""Verify an IELTS Boost protected baseline ZIP using only Python stdlib."""
from __future__ import annotations
import argparse, hashlib, json, sys
from zipfile import ZipFile

def sha(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()

def main() -> int:
    ap=argparse.ArgumentParser()
    ap.add_argument('zip_path',help='Path to finally-01-baseline-protected.zip')
    args=ap.parse_args()
    try:
        with ZipFile(args.zip_path) as z:
            bad=z.testzip()
            if bad: raise RuntimeError(f'ZIP CRC failure: {bad}')
            inventory=json.loads(z.read('BASELINE_PROTECTION/source_inventory.json'))
            curriculum=json.loads(z.read('BASELINE_PROTECTION/84_day_curriculum_lock.json'))
            errors=[]
            for row in inventory['files']:
                try: data=z.read(row['path'])
                except KeyError: errors.append(f"MISSING {row['path']}"); continue
                if len(data)!=row['size_bytes'] or sha(data)!=row['sha256']:
                    errors.append(f"MISMATCH {row['path']}")
            for row in curriculum['daily_files']:
                data=z.read(row['path'])
                if sha(data)!=row['sha256']:
                    errors.append(f"CURRICULUM MISMATCH {row['path']}")
            for row in curriculum['protected_support_files']:
                data=z.read(row['path'])
                if sha(data)!=row['sha256']:
                    errors.append(f"SUPPORT MISMATCH {row['path']}")
            if errors:
                print('FAIL',len(errors))
                print('\n'.join(errors[:100]))
                return 1
            print(f"PASS: {len(inventory['files'])} original files match size + SHA-256")
            print(f"PASS: {len(curriculum['daily_files'])}/84 daily plan files unchanged")
            print(f"PASS: {len(curriculum['protected_support_files'])} curriculum support files unchanged")
            print('PASS: ZIP CRC check')
            return 0
    except Exception as e:
        print(f'ERROR: {e}',file=sys.stderr)
        return 2
if __name__=='__main__': raise SystemExit(main())
