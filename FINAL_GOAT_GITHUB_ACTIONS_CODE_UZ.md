# FINAL GOAT — bitta GitHub Actions workflow kodi

**Yagona fayl:** `.github/workflows/ci.yml`  
**Workflow nomi:** `Final GOAT · CI, Build and GitHub Pages Deploy`

Yagona YAML fayl ichida ikkita job bor:

1. **`validate`** — Node.js `26.13.1`, Python `3.13`, Playwright Chromium, source arxivlarini tiklash, SHA-256 tekshiruvi, 1–90 tarixiy regression guruhlari va Stage 103–121 acceptance testlari.
2. **`deploy`** — `needs: validate` sababli faqat birinchi job muvaffaqiyatli tugagach ishga tushadi. Faqat default branch push yoki default branch'da qo‘lda dispatch qilinganda Pages'ga chiqaradi. Xuddi shu workflow run'ning `github.sha` commit'ini checkout qiladi, branch HEAD bilan solishtiradi, public allowlist build qiladi, HTTP smoke test o'tkazadi, Pages artifact yuklaydi, deploy qiladi va live URL'ni tekshiradi.

Boshqa faol workflow YAML talab qilinmaydi. `.github/workflows/deploy.yml` olib tashlangan; release-check, Pages builder va Stage 8/9/121 acceptance tekshiruvlari yagona `ci.yml` formatiga moslashtirilgan.

## Repository sozlamasi

1. Istalgan nomdagi GitHub repository yarating; `final-goat` nomi shart emas.
2. ZIP ichidagi barcha fayllarni repository root'iga chiqaring.
3. **Settings → Pages → Build and deployment → Source → GitHub Actions** ni tanlang.
4. Repository default branch'iga push qiling.
5. Actions sahifasida `Final GOAT · CI, Build and GitHub Pages Deploy` run'ini kuzating.

Workflow `main` yoki `master` nomini majburiy deb bilmaydi; GitHub repository metadata'sidagi default branch'dan foydalanadi. Project Pages, root Pages va custom domain uchun `configure-pages` `base_path` avtomatik uzatiladi.

PR va default bo‘lmagan branch push'lari validation'dan o‘tadi, ammo deploy qilmaydi. Default branch'dagi `workflow_dispatch` ikkala job'ni bajaradi. Deploy job'iga `contents: read`, `pages: write`, `id-token: write` ruxsatlari beriladi; umumiy workflow va validate job faqat `contents: read` bilan cheklangan.

## Action versiyalari va toolchain

- Node.js `26.13.1`; Python `3.13`; Playwright `1.65.2`; PyYAML `6.0.3`.
- `actions/checkout@v7.0.1`
- `actions/setup-node@v7.1.0`
- `actions/setup-python@v7.1.0`
- `actions/configure-pages@v6.0.0`
- `actions/upload-pages-artifact@v5.0.0`
- `actions/deploy-pages@v5.0.1`

Har bir action aniq versiya tag'i bilan pin qilingan. CI avval source manifest hash'larini tekshiradi va testlardan keyin yana qayta tekshiradi.

## npm lockfile haqida

Repository'da `package-lock.json` mavjud emas. `ts-fsrs@6.0.1` va `@open-spaced-repetition/srs-kit@1.0.1` aniq pin/override qilinadi va CI'da `npm ls` bilan tekshiriladi, ammo bu `npm ci` darajasidagi lockfile-frozen graph emas. network-enabled Node 26 muhitida lockfile yaratish va integrity hash'larini tekshirib commit qilish — alohida keyingi yaxshilash.

## Lokal tekshiruv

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

## Tashqi bajarilishi kerak bo‘lgan tekshiruvlar

Bu workspace ichida lokal acceptance'ni bajarish mumkin. GitHub-hosted workflow run, real Pages publish, public URL tekshiruvi va Android/iOS qurilmadagi PWA acceptance esa repository'ga push qilingandan keyin GitHub va real qurilmada tasdiqlanadi. Ushbu ZIP bular allaqachon bajarilgan deb da'vo qilmaydi.
