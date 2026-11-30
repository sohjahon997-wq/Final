# Yagona GitHub Actions workflow — yakuniy texnik hisobot

**Release:** Stage 9 single-workflow integration  
**Faol workflow:** `.github/workflows/ci.yml`  
**Workflow nomi:** `Final GOAT · CI, Build and GitHub Pages Deploy`

## 1. Nima o‘zgardi?

Avval CI va Pages deploy ikki YAML faylga ajratilgan edi. Endi ularning barcha vazifasi bitta faol workflow fayliga birlashtirildi. `.github/workflows/deploy.yml` faol workflow sifatida olib tashlandi; avvalgi workflow manbasi esa qayta tiklash/audit uchun `archives/legacy-deploy-workflow.yml.disabled` nomi bilan saqlandi. Shu sababli `.github/workflows/` ichida faqat `ci.yml` bor.

## 2. Yagona workflow ichidagi job'lar

| Job | Vazifasi | Ruxsatlar |
|---|---|---|
| `validate` | Node/Python/Chromium, manba arxivlarini tiklash, SHA-256, weekly data, 1–90 tarixiy regressiya, Stage 103–121 acceptance va technical-release | `contents: read` |
| `deploy` | Xuddi shu run SHA'ni tekshirish, stale commit'ni rad etish, Pages allowlist build, HTTP smoke, artifact upload, deploy va live HTTPS verification | `contents: read`, `pages: write`, `id-token: write` |

`deploy` job `needs: validate` ga bog‘langan. Shuning uchun validation muvaffaqiyatsiz bo‘lsa, deploy job boshlanmaydi. Deploy shartlari repository default branch'ini GitHub event metadata'sidan oladi; `main` yoki `master` nomi kodga qotirilmagan. PR va boshqa branch'lar validation'dan o‘tadi, lekin Pages'ga chiqmaydi. Default branch'dagi `workflow_dispatch` ikkala job'ni ketma-ket ishga tushiradi.

Deploy job `github.sha` ni checkout qiladi va `git ls-remote` bilan default branch'ning joriy HEAD'ini tekshiradi. Agar yangi commit kelib, CI tugaguncha eski SHA eskirgan bo‘lsa, deploy rad etiladi. Bu eski build'ning yangiroq kod ustidan publish bo‘lib ketishiga yo‘l qo‘ymaydi.

## 3. Repository nomiga moslashuv

- Repository slug'ini qo‘lda almashtirish kerak emas.
- Default branch nomi qo‘lda sozlanmaydi.
- `actions/configure-pages` qaytargan `base_path` Pages builder va HTTP acceptance'ga uzatiladi.
- Project Pages (`/<repository>/`), user/organization Pages (`/`) va custom-domain root/subpath holatlari qo‘llab-quvvatlanadi.
- Service Worker cache namespace'lari deployment scope bo‘yicha ajratilgan; bir repository boshqa repository cache'larini tozalamaydi.

## 4. Himoya va integratsiya

- Top-level va validate permissions: faqat `contents: read`.
- Pages/OIDC yozish huquqi faqat deploy job'iga berilgan.
- Har bir GitHub Action aniq versiya tag'i bilan pin qilingan.
- Source checksum validation CI boshida va release acceptance'dan keyin qayta bajariladi.
- Pages artifact butun repository emas; `tools/build_pages_artifact.py` aniq allowlist asosida public site yig‘adi.
- Public artifact ichida faqat bitta workflow source — `.github/workflows/ci.yml` — qoladi.
- Deploy'dan keyin live HTTPS URL, app assetlar, Service Worker shell va 84 Listening audio yo‘li tekshiriladi.
- Hech qanday PAT, API key yoki Turnstile secret YAML ichiga qo‘yilmagan.

## 5. Tekshiruv natijalari

| Suite | Natija |
|---|---:|
| Stage8 single-workflow deploy acceptance | **27/27 PASS** |
| Stage9 repository portability/cache isolation | **16/16 PASS** |
| Stage121 release gate | **28/28 PASS** |
| Final GOAT release-check JS suite | **14/14 PASS** |
| Historical regression command groups 1–90 | **90/90 PASS** |
| Stage9 same-build HTTP smoke — `/a-new-repository/` | **46/46 PASS** |
| Stage9 same-build HTTP smoke — `/different-name/` | **46/46 PASS** |
| Stage9 same-build HTTP smoke — `/` | **46/46 PASS** |

Stage9 production Pages artifact local construction: 243 files, 99,800,009 uncompressed bytes, Service Worker shell 82/82 present. These are local build/test results, not evidence that GitHub Pages has already been deployed publicly.

## 6. Action versions and runtime

- Node.js `26.13.1`; Python `3.13`.
- `actions/checkout@v7.0.1`
- `actions/setup-node@v7.1.0`
- `actions/setup-python@v7.1.0`
- `actions/configure-pages@v6.0.0`
- `actions/upload-pages-artifact@v5.0.0`
- `actions/deploy-pages@v5.0.1`

## 7. Tashqi tekshiruvlar — hali bajarilmagan

Bu muhitda GitHub repository'ga push qilinmagan va GitHub-hosted Actions run ishga tushirilmagan. Shu sababli real Pages deployment hamda public URL verification hali **NOT RUN**. Stage7 Playwright PWA cold-start/offline acceptance ushbu mahalliy sandbox'da loopback policy (`ERR_BLOCKED_BY_ADMINISTRATOR`) bilan to‘silgan; workflow uni GitHub-hosted runner'da bajaradi. Fizik Android/iOS PWA install va offline sinovlari ham qurilmada bajarilishi kerak.

`package-lock.json` ham hozircha mavjud emas. `ts-fsrs@6.0.1` va `@open-spaced-repetition/srs-kit@1.0.1` exact pin/override bilan o‘rnatiladi va `npm ls` bilan tekshiriladi, lekin bu lockfile-frozen dependency graph deb hisoblanmaydi. Haqiqiy integrity hash'li lockfile faqat network-enabled Node 26 muhitida yaratilib, review qilinib commit qilingandan keyin `npm ci` ishlatilishi mumkin.
