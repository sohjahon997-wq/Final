# STAGE 8 — INDEPENDENT ACCEPTANCE & SECURE DEPLOYMENT

**Release:** `127.0.0-stage7-pwa-lifecycle-deploy-acceptance`  
**Holat:** lokal mustaqil gate’lar PASS; GitHub-hosted run va haqiqiy Pages deploy hali bajarilmagan.

## Mustaqil data/source acceptance

`tests/run_stage8_independent_acceptance.py` quyidagilarni tekshiradi:

- Service Worker update consent, cache generation va 14% storage reserve.
- Eski tablar uchun `clients.claim()` ishlatilmasligi va activation xabari bilan yangilash.
- PWA client registration owner’i, offline/online event’lari va reconnect retry.
- Shell CSS SHA-256, manifest SRI va `index.html` SRI bir-biriga mosligi.
- Barcha 81 Service Worker shell resurslari mavjudligi.
- 84 kunlik original JSON Stage96 baseline hash’lariga mosligi.
- 84 ta original MP3 kanonik manifest bilan bitma-bit mosligi.
- 12 ta weekly JSON, 19,000 vocabulary yozuvi, 19 shard va source arxivlari.
- Docs/tests, JavaScript/CSS va original kunlik JSON arxivlarining tiklanishi.
- Weekly-data, JS bundle va CSS bundle deterministic build tekshiruvlari.

**Natija: 34/34 PASS.**

## CI/CD va deployment acceptance

`tests/run_stage8_deploy_acceptance.py` GitHub Actions workflow’larini YAML sifatida parse qiladi va quyidagilarni tasdiqlaydi:

- CI main/master push, PR va manual dispatch’da ishlaydi.
- CI repository ruxsatlari `contents: read` bilan cheklangan.
- Node, Python, Playwright/Chromium va action versiyalari aniq ko‘rsatilgan.
- Stage 7 browser/unit hamda Stage 8 mustaqil acceptance Stage117 release gate’laridan oldin bajariladi.
- Deploy faqat nomlangan CI workflow muvaffaqiyatli tugagach, trusted main/master push uchun ishga tushadi.
- Deploy aynan CI’dan o‘tgan `head_sha` commit’ni checkout qiladi va branch’da yangi commit paydo bo‘lsa stale deploy’ni rad etadi.
- Deploy permissions `contents: read`, `pages: write`, `id-token: write` bilan chegaralangan.
- Stage 8 deploy gate public build/upload’dan oldin bajariladi.
- Faqat allowlist `dist/` build yuklanadi; test/tools/source arxivlari public saytga chiqmaydi.
- Public Pages URL deploy’dan keyin alohida tekshiriladi.

**Natija: 24/24 PASS.**

## Hali tashqi muhitda bajarilishi kerak

1. GitHub Actions’da to‘liq CI workflow run.
2. Stage 7 Playwright/Chromium offline-update E2E testi.
3. Muvaffaqiyatli main/master run’dan so‘ng haqiqiy GitHub Pages deploy.
4. Public URL bo‘yicha live asset verification.
5. Haqiqiy Android Chrome va iOS Safari qurilmalarida checklist.

Bu ishlar bajarilmaguncha “production deploy bo‘ldi” yoki “fizik qurilmada to‘liq tasdiqlandi” deb hisoblanmaydi.
