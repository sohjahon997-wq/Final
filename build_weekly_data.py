#!/usr/bin/env python3
"""Build deterministic, lossless weekly curriculum packages from the 84 protected day sources.

The original day JSON bytes are preserved in archives/source-days.tar.gz. Runtime weekly
packages contain the same day objects, except that stale Listening audio SHA-256 and
reported duration fields are reconciled from the canonical listening voice manifest.
"""
from __future__ import annotations
import argparse, gzip, hashlib, io, json, tarfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DAYS_DIR = ROOT / "data" / "days"
WEEKS_DIR = ROOT / "data" / "weeks"
VOICE_PATH = ROOT / "data" / "listening-voice-manifest.json"
SOURCE_ARCHIVE = ROOT / "archives" / "source-days.tar.gz"
SOURCE_MANIFEST = ROOT / "archives" / "data-source-archives-manifest.json"
WEEK_MANIFEST = ROOT / "data" / "weekly-curriculum-manifest.json"
LOADER_PATH = ROOT / "assets" / "js" / "core" / "stage96-data-loader.js"
RELEASE = "125.0.0-weekly-curriculum"


def sha(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def json_bytes(value: object) -> bytes:
    return (json.dumps(value, ensure_ascii=False, indent=2, separators=(",", ": ")) + "\n").encode("utf-8")


def safe_source(path: Path) -> bytes:
    if path.is_symlink() or not path.is_file():
        raise FileNotFoundError(f"Required protected day source missing or unsafe: {path.relative_to(ROOT)}")
    return path.read_bytes()


def load_inputs():
    voice = json.loads(VOICE_PATH.read_text(encoding="utf-8"))
    legacy = json.loads((ROOT / "data" / "stage96-manifest.json").read_text(encoding="utf-8"))
    if voice.get("success_count") != 84 or voice.get("failure_count") != 0 or len(voice.get("days", [])) != 84:
        raise RuntimeError("Canonical voice manifest must describe exactly 84 successful audio tracks.")
    if len(legacy.get("days", [])) != 84 or [r.get("day") for r in legacy["days"]] != list(range(1, 85)):
        raise RuntimeError("Historical Stage96 source manifest must describe all 84 sequential day shards.")
    originals = []
    audio_rows = []
    corrections = []
    for day in range(1, 85):
        rel = f"data/days/day-{day:02d}.json"
        raw = safe_source(ROOT / rel)
        original = json.loads(raw.decode("utf-8"))
        legacy_row = legacy["days"][day - 1]
        if legacy_row.get("file") != f"./{rel}" or legacy_row.get("bytes") != len(raw) or legacy_row.get("sha256") != sha(raw):
            raise RuntimeError(f"Day {day}: original bytes do not match the immutable Stage96 manifest.")
        if original.get("schemaVersion") != 1 or original.get("day") != day:
            raise RuntimeError(f"Day {day}: invalid root schema or identity.")
        for key in ("plan", "core", "resources"):
            if original.get(key, {}).get("day") != day:
                raise RuntimeError(f"Day {day}: invalid {key}.day identity.")
        audio = voice["days"][day - 1]
        if audio.get("day") != day:
            raise RuntimeError(f"Day {day}: canonical voice manifest order is invalid.")
        asset = audio.get("audio_asset")
        if asset != f"./audio/listening-day-{day:02d}.mp3":
            raise RuntimeError(f"Day {day}: unexpected canonical MP3 path.")
        audio_path = ROOT / asset.removeprefix("./")
        audio_bytes = safe_source(audio_path)
        if len(audio_bytes) != audio.get("file_size_bytes") or sha(audio_bytes) != audio.get("mp3_sha256"):
            raise RuntimeError(f"Day {day}: original MP3 does not match canonical voice manifest.")
        listening = original["core"].get("listening")
        if not isinstance(listening, dict):
            raise RuntimeError(f"Day {day}: missing core.listening object.")
        expected = {
            "audio_asset": asset,
            "audio_sha256": audio["mp3_sha256"],
            "audio_duration_seconds": audio["duration_seconds"],
            "audio_transcript_sha256": audio["transcript_sha256"],
            "audio_gender_profiles": audio["voice_assignment"],
        }
        changed = []
        for field, value in expected.items():
            if listening.get(field) != value:
                # Only stale audio digest and measured duration were documented by Stage 2.
                if field not in ("audio_sha256", "audio_duration_seconds"):
                    raise RuntimeError(f"Day {day}: unexpected drift in {field}; refusing automatic repair.")
                listening[field] = value
                changed.append(field)
        if changed:
            if set(changed) != {"audio_sha256", "audio_duration_seconds"}:
                raise RuntimeError(f"Day {day}: partial metadata drift is unexpected: {changed}")
            corrections.append({"day": day, "source_file": rel, "fields": changed,
                                "old_audio_sha256": json.loads(raw.decode("utf-8"))["core"]["listening"].get("audio_sha256"),
                                "new_audio_sha256": audio["mp3_sha256"],
                                "old_duration_seconds": json.loads(raw.decode("utf-8"))["core"]["listening"].get("audio_duration_seconds"),
                                "new_duration_seconds": audio["duration_seconds"]})
        originals.append((rel, raw, original))
        audio_rows.append({
            "day": day, "asset": asset, "sha256": audio["mp3_sha256"],
            "duration_seconds": audio["duration_seconds"],
            "transcript_sha256": audio["transcript_sha256"],
            "voice_assignment": audio["voice_assignment"],
        })
    return voice, legacy, originals, audio_rows, corrections


def make_source_archive(originals):
    buffer = io.BytesIO()
    manifest_rows = []
    with gzip.GzipFile(fileobj=buffer, mode="wb", filename="", mtime=0, compresslevel=9) as gz:
        with tarfile.open(fileobj=gz, mode="w", format=tarfile.USTAR_FORMAT) as tf:
            for rel, raw, _ in originals:
                info = tarfile.TarInfo(rel)
                info.size = len(raw)
                info.mode = 0o644
                info.mtime = info.uid = info.gid = 0
                info.uname = info.gname = ""
                tf.addfile(info, io.BytesIO(raw))
                manifest_rows.append({"path": rel, "size_bytes": len(raw), "sha256": sha(raw), "mode": 0o644})
    archive = buffer.getvalue()
    manifest = {
        "schema_version": 1,
        "purpose": "Lossless preservation of all 84 original day JSON source files. Runtime consumes weekly packages.",
        "archive": "archives/source-days.tar.gz",
        "archive_size_bytes": len(archive),
        "archive_sha256": sha(archive),
        "file_count": len(manifest_rows),
        "uncompressed_bytes": sum(x["size_bytes"] for x in manifest_rows),
        "files": manifest_rows,
    }
    return archive, json_bytes(manifest), manifest


def make_weekly_outputs(voice, legacy, originals, audio_rows, corrections):
    outputs = {}
    week_rows = []
    day_rows = []
    for week in range(1, 13):
        start = (week - 1) * 7 + 1
        end = start + 6
        package_days = []
        for day in range(start, end + 1):
            rel, raw, source_payload = originals[day - 1]
            payload = json.loads(json.dumps(source_payload, ensure_ascii=False))
            audio = audio_rows[day - 1]
            listening = payload["core"]["listening"]
            listening["audio_sha256"] = audio["sha256"]
            listening["audio_duration_seconds"] = audio["duration_seconds"]
            package_days.append(payload)
            day_rows.append({
                "day": day, "week": week, "slot": day - start,
                "source_file": f"./{rel}", "source_bytes": len(raw), "source_sha256": sha(raw),
                "audio": audio,
            })
        package = {
            "schemaVersion": 1,
            "packageType": "weekly-curriculum",
            "week": week,
            "startDay": start,
            "endDay": end,
            "days": package_days,
        }
        data = json_bytes(package)
        path = f"data/weeks/week-{week:02d}.json"
        outputs[path] = data
        week_rows.append({
            "week": week, "start_day": start, "end_day": end, "day_count": 7,
            "file": f"./{path}", "bytes": len(data), "sha256": sha(data),
        })
    manifest = {
        "schemaVersion": 1,
        "release": RELEASE,
        "packageType": "weekly-curriculum-manifest",
        "sourceManifest": "./data/stage96-manifest.json",
        "sourceIntegrity": legacy["sourceIntegrity"],
        "stage114ReadingIntegrity": legacy.get("stage114ReadingIntegrity", {}),
        "weeks": week_rows,
        "days": day_rows,
        "patterns": legacy["patterns"],
        "base": legacy["base"],
        "audioSource": "./data/listening-voice-manifest.json",
        "audioOriginalsPreserved": True,
        "corrections": corrections,
        "requestModel": {
            "before": "up to 84 day JSON requests per curriculum traversal",
            "after": "12 weekly packages; one package fetched when a day in that week is first requested",
            "idlePrefetch": "next logical day; no additional request when it belongs to an already loaded week",
        },
    }
    outputs[str(WEEK_MANIFEST.relative_to(ROOT))] = json_bytes(manifest)
    return outputs, manifest


def update_loader_anchor(manifest_bytes: bytes, check_only: bool):
    expected = sha(manifest_bytes)
    text = LOADER_PATH.read_text(encoding="utf-8")
    import re
    pattern = r"const WEEKLY_MANIFEST_SHA256 = '[0-9a-f]{64}';"
    replacement = f"const WEEKLY_MANIFEST_SHA256 = '{expected}';"
    if not re.search(pattern, text):
        raise RuntimeError("Stage96 loader is missing WEEKLY_MANIFEST_SHA256 anchor.")
    changed = re.sub(pattern, replacement, text, count=1)
    if check_only:
        if changed != text:
            raise RuntimeError("Stage96 weekly manifest hash anchor is stale.")
    else:
        LOADER_PATH.write_text(changed, encoding="utf-8")
    return expected


def run(check_only: bool):
    voice, legacy, originals, audio_rows, corrections = load_inputs()
    archive, source_manifest_bytes, source_manifest = make_source_archive(originals)
    weekly_outputs, weekly_manifest = make_weekly_outputs(voice, legacy, originals, audio_rows, corrections)
    weekly_manifest_bytes = weekly_outputs[str(WEEK_MANIFEST.relative_to(ROOT))]
    weekly_hash = update_loader_anchor(weekly_manifest_bytes, check_only)
    outputs = {
        str(SOURCE_ARCHIVE.relative_to(ROOT)): archive,
        str(SOURCE_MANIFEST.relative_to(ROOT)): source_manifest_bytes,
        **weekly_outputs,
    }
    failures = []
    for rel, expected in outputs.items():
        path = ROOT / rel
        if check_only:
            if not path.is_file() or path.is_symlink() or path.read_bytes() != expected:
                failures.append(rel)
        else:
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(expected)
    if failures:
        raise RuntimeError("Weekly data outputs are stale: " + ", ".join(failures))
    print(f"Weekly curriculum {'CHECK PASS' if check_only else 'BUILT'} · 84 days → 12 packages")
    print(f"Original day source archive: {source_manifest['archive_size_bytes']:,} bytes · {source_manifest['file_count']} files")
    print(f"Runtime weekly package bytes: {sum(x['bytes'] for x in weekly_manifest['weeks']):,}")
    print(f"Canonical audio metadata corrections: {len(corrections)} days · fields: audio_sha256 + audio_duration_seconds")
    print(f"Weekly manifest SHA-256: {weekly_hash}")
    return source_manifest, weekly_manifest


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--check", action="store_true", help="Check generated files and loader hash anchor without writing")
    args = parser.parse_args()
    run(args.check)

if __name__ == "__main__":
    main()
