# Stage 5 — JSON & Data Architecture Consolidation

## What changed

- Production curriculum data is consolidated from 84 individual day JSON requests into 12 weekly packages (`data/weeks/week-01.json` … `week-12.json`), seven days per package.
- `data/weekly-curriculum-manifest.json` maps every day to its week/slot and pins the weekly package hashes and canonical audio metadata. The loader pins the manifest SHA-256.
- The original 84 daily JSON source files are preserved byte-for-byte in `archives/source-days.tar.gz`, with per-file size/SHA-256 records in `archives/data-source-archives-manifest.json`.
- For 16 days (13–24 and 41–44), the weekly runtime copies correct only the stale `audio_sha256` and `audio_duration_seconds` fields using the canonical listening voice manifest. The preserved day-source files are not rewritten.
- Original MP3 files are not transcoded or modified. Runtime weekly data references the canonical manifest's asset paths, hashes, durations, transcript hashes and Host/Guest role assignments.
- The Stage 96 loader fetches one weekly package on demand, verifies byte count and SHA-256, hydrates only the requested day, and does not prefetch across a week boundary.
- Service Worker weekly data caching uses a dedicated cache namespace; the normal shell install does not pre-cache all 84 day JSON files or all listening audio.

## Preserved content

- 84 day curriculum records, exact original JSON bytes preserved in source archive.
- 420 Listening questions.
- 864 pattern records.
- Canonical 19,000-entry vocabulary index and all 19 main vocabulary shards remain unchanged.
- Original Stage 96 manifest, Stage 93 baseline and 84 original MP3 files remain unchanged.

## Deterministic identifiers

- Weekly manifest SHA-256: `966808ea3dd275a3a181fb3cf75a379318845ea81a7fbece975181dd61c988c1`
- Weekly runtime package count: 12
- Daily source archive member count: 84
- Canonical audio metadata corrections: 16 days × 2 fields

## Validation

- Stage 96 weekly loader integration: 13/13 PASS.
- Stage 96 lazy-data QA: 19/19 PASS.
- Stage 5 weekly-data acceptance: 15/15 PASS.
- Technical release acceptance: 23/23 PASS.
- Stage 117: static 36/36, Pages HTTP 38/38, symlink guard 1/1.
- Stage 118 static QA: 28/28 PASS.
- Stage 119 static QA: 30/30 PASS.
- Stage 120: browser suites and static QA 30/30; dead-code references 47/47, zero files deleted.
- Stage 121 repository/release gate: 28/28 PASS.
- Production Pages build: 242 files; Service Worker shell 80/80; HTTP smoke 38/38.

## Important boundary

The production weekly payload intentionally differs from the archived original daily JSON only in the two explicitly allowlisted stale audio metadata fields on 16 days. The original source files remain available for lossless restoration and audit. No audio bytes were changed.
