# IELTS Boost — Final GOAT

**Repository:** any repository slug (auto-detected for GitHub Pages)  
**Base CI/CD and Pages acceptance:** Stage117  
**Learner-facing runtime preserved:** Stage116 · `116.0.0-platform-optimization`  
**Current infrastructure extension:** Stage7 PWA lifecycle + Stage8 independent acceptance/deploy hardening; learner feature contract remains unchanged  
**Compatibility contract:** `92.0.0-final-goat`

Final GOAT is an offline-capable, student-focused IELTS practice platform organised around an 84-day study route for Reading, Listening, Writing, Speaking and Vocabulary. It contains learner progress, local backup/restore, source-aware practice, vocabulary review and a PWA shell. It does not claim official IELTS scoring or examiner equivalence where the feature is formative or learner-reported.

## Stage117–121 release acceptance

Stage117 adds the CI/CD and publishing gate; Stage118/119/120 complete the vocabulary, learning and architecture refinements:

- `.github/workflows/ci.yml` is the single active workflow. Its `validate` job checks pushes, pull requests and manual runs with Node.js `26.13.1`, Python `3.13`, Chromium, historical regression groups 1–90 and Stage103/111–121 acceptance.
- The same workflow contains a `deploy` job with `needs: validate`. It publishes only after validation succeeds, only for the repository default branch, and only when the checked commit is still the branch HEAD.
- The Pages artifact contains the allowlisted app runtime resources, release-check support resources and the single workflow file needed by the public release-check page. Tests, internal reports, publisher PDFs/archives, tools and secrets are not published.
- Stage4 consolidates 53 IIFE JavaScript modules into 8 demand-executed factory bundles; 44 shell CSS sources are represented by one ordered shell stylesheet, and 5 Mock CSS sources by one lazy stylesheet. Standalone globals, ES modules, and `document.currentScript`-dependent scripts remain separate where required.
- Local Stage117 acceptance: static QA 36/36, Pages HTTP smoke 38/38 and symlink-exfiltration guard 1/1. Stage118, Stage119 and Stage120 regression suites pass; Stage121 repository/workflow gate after consolidation is **28/28**. Stage4 bundle loader 12/12, Mock feature loader 7/7, Service Worker simulation 11/11, and technical release acceptance 23/23 pass.
- Pages artifact: 313 files, 79/79 Service Worker shell assets present. GitHub-hosted CI, public deployment, and physical Android/PWA acceptance remain external gates. Local Chromium navigation was blocked by this execution environment; do not interpret local HTTP smoke as a full browser cold-start.

## Current infrastructure release — Stage 7 + Stage 8

- Stage7 adds a single PWA lifecycle owner, a user-consented update prompt, safe first-install reload consent, offline/online notices, reconnect retry, and a previous-cache generation retention rule. Existing tabs are not forcibly claimed by an activating worker.
- Stage8 adds independent source/data/SRI acceptance and a deploy gate inside the same workflow. The deploy job depends on `validate`, checks out the exact run SHA, rejects stale commits, and publishes only the explicit Pages allowlist.
- Local Stage7 unit checks: **32/32 PASS**. Stage8 independent source/data acceptance: **34/34 PASS**. Stage8 workflow/deploy contract acceptance after single-file consolidation: **27/27 PASS**.
- Real Playwright Chromium offline/update E2E is included in CI but could not be run in this restricted local environment (`ERR_BLOCKED_BY_ADMINISTRATOR` for loopback navigation). GitHub-hosted CI, public Pages deployment and physical Android/iOS device acceptance remain external and are not marked PASS.

## Final independent acceptance (2026-11-29)

- Historical regression suite: **90/90 command groups PASS** (78 non-browser groups + 12 real Chromium browser groups; 189 counted browser assertions in those 12 flows).
- Additional browser acceptance: Stage103, Stage112, Stage113, Stage115 and Stage116 **50/50 PASS**; Stage111 static QA **13/13 PASS** and Service Worker simulation **19/19 PASS**.
- Integrity: **174/174 protected files** (84 daily plans, 84 original MP3s and 6 support files) remain byte-identical to the original locked ZIP. The Stage3 baseline `SHA256SUMS.txt` had 1,196 entries; Stage4 regenerates it to cover the consolidated source archives, runtime bundles, and restored source trees. Stage4 protected-curriculum checks still cover the original 84-day plans and 84 MP3s.
- Local Pages artifact after Stage4: 313 files, 79/79 required shell assets, HTTP smoke 38/38, symlink guard 1/1. This is a local build, not a public deployment.
- External gates remain: Stage111 persistent-profile localhost/offline browser acceptance is blocked by `ERR_BLOCKED_BY_ADMINISTRATOR`; Node26/FSRS package conformance could not run in the local Node22 environment; GitHub-hosted Actions/Pages, physical Android, live AI APIs, examiner calibration, authentic publisher-audio acoustic validation and Lighthouse/Core Web Vitals are **NOT TESTED**.

Detailed evidence: [`docs/FINAL_INDEPENDENT_ACCEPTANCE_REPORT_UZ.md`](docs/FINAL_INDEPENDENT_ACCEPTANCE_REPORT_UZ.md) and [`docs/FINAL_ACCEPTANCE_MATRIX.json`](docs/FINAL_ACCEPTANCE_MATRIX.json). This final status supersedes older per-stage notes where their environment/testing status differs.

## Start here

- Uzbek project guide: [`README_UZ.md`](README_UZ.md)
- Stage7 PWA lifecycle: [`STAGE7_RELEASE_NOTES_UZ.md`](STAGE7_RELEASE_NOTES_UZ.md)
- Stage8 independent acceptance/deploy: [`STAGE8_RELEASE_NOTES_UZ.md`](STAGE8_RELEASE_NOTES_UZ.md)
- Stage7/8 acceptance checklist: [`STAGE7_8_ACCEPTANCE_CHECKLIST_UZ.md`](STAGE7_8_ACCEPTANCE_CHECKLIST_UZ.md)
- GitHub Actions and Pages setup: [`README_GITHUB_ACTIONS_UZ.md`](README_GITHUB_ACTIONS_UZ.md)
- Current single-workflow CI/deploy report: [`SINGLE_WORKFLOW_CI_DEPLOY_REPORT_UZ.md`](SINGLE_WORKFLOW_CI_DEPLOY_REPORT_UZ.md)
- Stage121 QA and known external gates: [`STAGE121_QA_REPORT_UZ.md`](STAGE121_QA_REPORT_UZ.md)
- Stage121 release notes: [`STAGE121_RELEASE_NOTES_UZ.md`](STAGE121_RELEASE_NOTES_UZ.md)
- Stage120 feature acceptance: [`STAGE120_FINAL_ACCEPTANCE_CHECKLIST_UZ.md`](STAGE120_FINAL_ACCEPTANCE_CHECKLIST_UZ.md)
- Single-workflow GitHub Actions code and setup: [`FINAL_GOAT_GITHUB_ACTIONS_CODE_UZ.md`](FINAL_GOAT_GITHUB_ACTIONS_CODE_UZ.md)
- Cloudflare Smart Fix Worker handoff: [`serverless/cloudflare-worker/STAGE120_DEPLOYMENT_GUIDE_UZ.md`](serverless/cloudflare-worker/STAGE120_DEPLOYMENT_GUIDE_UZ.md)
- Android Chrome/PWA acceptance: [`ANDROID_ACCEPTANCE_CHECKLIST_UZ.md`](ANDROID_ACCEPTANCE_CHECKLIST_UZ.md)
- Installation: [`INSTALL_FINAL_STAGE_UZ.md`](INSTALL_FINAL_STAGE_UZ.md)

## Important release notes

- The `index.html` entry point must be served with its sibling `assets/`, `data/`, `audio/`, `icons/`, `sw.js` and other runtime resources. It is not a self-contained single-file application.
- Publisher PDFs and books are not bundled in the public repository/Pages artifact. User-owned local copies are selected on-device where the app supports them.
- No `package-lock.json` is currently committed. `ts-fsrs@6.0.1` and its `srs-kit@1.0.1` override are exact-pinned and checked by CI, but package tarball integrity is not lockfile-frozen; this limitation is documented.
- Physical Android acceptance, Node26 FSRS v6 conformance, live GitHub Actions/Pages, and live Cloudflare Worker are external gates and are not reported as PASS until they actually complete.


## Lossless source archives and Stage4 bundles

Repository sources are kept recoverable while the deployed site uses consolidated assets:

- `archives/source-docs.tar.gz` — 429 documentation files.
- `archives/source-tests.tar.gz` — 255 test/fixture source files, including Stage4 bundler, Stage7 PWA lifecycle/first-install/reconnect and Stage8 independent acceptance tests.
- `archives/source-javascript.tar.gz` — 53 original IIFE JavaScript modules.
- `archives/source-css.tar.gz` — 49 original shell/Mock CSS source files.

Stage4 emits 8 JavaScript factory bundles. A requested module is executed only when the existing boot/registry asks for it; the Mock tools bundle and its CSS remain demand-loaded. Global scripts, ES modules, and scripts that depend on `document.currentScript` stay separate. The original JS/CSS sources are not deleted; they are preserved in verified source archives.

Restore all original source paths before local development, tests, or source builds:

```bash
python3 tools/restore_source_archives.py --verify-only
python3 tools/restore_source_archives.py --extract all
python3 tools/restore_code_archives.py --verify-only
python3 tools/restore_code_archives.py --extract all
sha256sum --check SHA256SUMS.txt
```

GitHub Actions restores documentation, tests, JavaScript and CSS sources automatically before CI and Pages deployment. See `SOURCE_ARCHIVES_README_UZ.md` for details.
