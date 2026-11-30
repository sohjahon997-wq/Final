# Final GOAT — yagona GitHub Actions workflow va Pages qo‘llanmasi

## Workflow tuzilishi

Loyiha endi **bitta faol workflow** bilan ishlaydi:

| Fayl | Vazifasi |
|---|---|
| `.github/workflows/ci.yml` | Bitta Actions run ichida `validate` va `deploy` job'larini ketma-ket bajaradi. |

`validate` job Node.js `26.13.1`, Python `3.13` va Playwright Chromium muhitini tayyorlaydi; source arxivlarini tiklaydi; weekly data va SHA-256 yaxlitligini tekshiradi; 1–90 tarixiy regressiya guruhlari hamda Stage 103–121 acceptance to‘plamlarini bajaradi.

`deploy` — aynan shu workflow ichidagi ikkinchi job. U `needs: validate` orqali validation muvaffaqiyatli bo‘lishini kutadi, faqat repository default branch'iga push yoki default branch'da qo‘lda ishga tushirishda ishlaydi, aynan tekshirilgan commit SHA'ni checkout qiladi va branch'da undan yangiroq commit paydo bo‘lmaganini tekshiradi. Keyin Pages artifact'ini allowlist bo‘yicha yig‘adi, HTTP smoke test qiladi, yuklaydi, deploy qiladi va live HTTPS URL'ni tekshiradi.

## Repository nomi va branch moslashuvi

- Repository slug'ini `final-goat` qilish shart emas. Yangi nom bilan yaratilgan repository qo‘llab-quvvatlanadi.
- `main` yoki `master` nomi majburiy emas. Workflow GitHub bergan `github.event.repository.default_branch` qiymatidan foydalanadi.
- Pages project path, root Pages va custom domain uchun `actions/configure-pages` bergan `base_path` build va smoke test'ga uzatiladi.
- Repository slug'ini HTML, JavaScript, CSS, JSON, manifest, Service Worker yoki workflow ichida qo‘lda almashtirish talab qilinmaydi.

## Bir martalik GitHub sozlamasi

1. GitHub'da istalgan nom bilan yangi repository yarating.
2. `finally-goat-stage9-single-workflow-source.zip` ichidagi fayl va papkalarni repository root'iga chiqaring. ZIP'ning tashqi papkasini ichma-ich joylamang.
3. **Settings → Pages → Build and deployment → Source** bo‘limida **GitHub Actions** ni tanlang.
4. Repository default branch'iga commit/push qiling.
5. **Actions** bo‘limida `Final GOAT · CI, Build and GitHub Pages Deploy` workflow run'ini kuzating. Avval `validate`, keyin faqat ruxsat etilgan holatlarda `deploy` job ishlaydi.

Pull request va default bo‘lmagan branch push'lari tekshiruvdan o‘tadi, lekin Pages'ga deploy qilmaydi. Default branch'dagi `workflow_dispatch` validation va deploy'ni bajaradi. Deploy uchun alohida PAT yoki API secret kerak emas; Pages job'iga zarur `pages: write` va `id-token: write` ruxsatlari alohida beriladi.

## Toolchain va npm holati

- Node.js `26.13.1`; loyiha Node `>=24.0.0` talab qiladi. `.npmrc` `engine-strict=true` bilan eski Node'da install'ni to‘xtatadi.
- Python `3.13`, `playwright==1.65.2`, `PyYAML==6.0.3`.
- npm: `ts-fsrs@6.0.1`, `@open-spaced-repetition/srs-kit@1.0.1` exact override.
- GitHub Actions: `checkout@v7.0.1`, `setup-node@v7.1.0`, `setup-python@v7.1.0`, `configure-pages@v6.0.0`, `upload-pages-artifact@v5.0.0`, `deploy-pages@v5.0.1`.

**Lockfile holati:** hozircha `package-lock.json` yo‘q. CI `package.json` dagi aniq pin va override'larni o‘rnatadi, so‘ng `npm ls` bilan tekshiradi. Bu lockfile bilan muzlatilgan dependency graph o‘rnini to‘liq bosmaydi. Network-enabled Node 26 muhitida haqiqiy integrity hash'li lockfile yaratilib, tekshirilib, commit qilinmaguncha `npm ci` ga o‘tilgani yo‘q.

## Lokal ishga tushirish

```bash
python3 tools/restore_source_archives.py --extract all
python3 tools/restore_code_archives.py --extract all
python3 tools/restore_data_archives.py --extract all
sha256sum --check SHA256SUMS.txt
python3 -m pip install -r requirements-ci.txt
python3 -m playwright install --with-deps chromium
npm install --ignore-scripts --no-audit --no-fund --no-package-lock --no-save
npm ls ts-fsrs @open-spaced-repetition/srs-kit
npm test
```

`npm test` tarixiy regression va Stage 6–9, Stage 117–121 hamda technical-release acceptance'ni bajaradi. Uni Node `>=24` bilan ishlating.

## Tashqi acceptance cheklovlari

Lokal acceptance PASS bo‘lishi haqiqiy GitHub-hosted Actions run yoki public Pages deployment bajarildi degani emas. Birinchi push'dan keyin GitHub Actions run, Pages URL va jismoniy Android/iOS PWA/offline sinovlari alohida tasdiqlanishi kerak. Mahalliy browser sandbox loopback navigatsiyani bloklasa, bu real GitHub-hosted Chromium natijasiga teng emas.
