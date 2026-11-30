# FINAL REPORT — STAGE 7 + STAGE 8

**Loyiha:** IELTS Boost Final GOAT  
**Release:** `127.0.0-stage7-pwa-lifecycle-deploy-acceptance`  
**Qamrov:** PWA lifecycle, offline/online, update consent, source/data integrity, CI/CD va GitHub Pages deploy himoyasi.

## 1. Yakuniy holat

Stage 7 va Stage 8 implementatsiyasi hamda lokal mustaqil acceptance tekshiruvlari bajarildi. Source repository va production Pages `dist/` qayta yig‘ildi. Original MP3, original 84 kunlik curriculum JSON va tarixiy source arxivlari saqlandi.

**Muhim tashqi gate:** Stage 7’ning haqiqiy Playwright/Chromium PWA browser E2E skripti ish muhitida ishga tushirildi, lekin Chromium boshqaruv siyosati `127.0.0.1`/`localhost` navigatsiyasini `ERR_BLOCKED_BY_ADMINISTRATOR` bilan to‘sdi. Shuning uchun bu E2E natijasi PASS emas, **BLOCKED — GitHub-hosted CI’da bajarilishi kerak** deb qayd etiladi. Haqiqiy GitHub Actions run, real Pages deploy va fizik Android/iOS qurilma tekshiruvlari ham ushbu ishda bajarilmadi.

## 2. Stage 7 — PWA lifecycle va offline/update xavfsizligi

Service Worker release `127.0.0-stage7-pwa-lifecycle-deploy-acceptance` bilan versiyalandi.

- Yangi worker install vaqtida avtomatik `skipWaiting()` qilmaydi.
- `skipWaiting()` faqat foydalanuvchi “Hozir yangilash”ni tanlaganidan keyin yuboriladi.
- “Keyinroq” tanlagan ochiq tabni yangi worker `clients.claim()` bilan majburan egallamaydi.
- Eski shell/data/module cache avlodi ochiq tablar uchun saqlanadi; audio va vocabulary umumiy cache’lari buzilmaydi.
- Birinchi install’da foydalanuvchiga “Hozir qayta yuklash / Keyinroq” rozilik taklifi chiqadi; avtomatik reload yo‘q.
- Offline/online holatlari accessible status xabarlari bilan ko‘rsatiladi.
- Birinchi registration vaqtinchalik tarmoq xatosida yiqilsa, online hodisasida bitta nazoratli retry ishlaydi; listener’lar takrorlanmaydi.
- Service Worker shell 81 ta required asset’ni tekshiradi.

**Lokal testlar:**

| Test | Natija |
|---|---:|
| Service Worker lifecycle | 12/12 PASS |
| PWA client lifecycle | 10/10 PASS |
| Reconnect/retry | 5/5 PASS |
| First-install consent | 5/5 PASS |
| **Stage 7 unit jami** | **32/32 PASS** |

`tests/browser_stage7_pwa_acceptance.py` GitHub Actions `npm run test:stage7` ichiga kiritilgan. Lokal browser E2E esa yuqoridagi administrator URL siyosati sabab BLOCKED bo‘ldi.

## 3. Stage 8 — mustaqil acceptance va deploy himoyasi

`tests/run_stage8_independent_acceptance.py`:

- Stage127 cache/release namespace va update consent siyosatini tekshiradi.
- Old tablar va cache generation saqlanishini tekshiradi.
- 81 ta shell asset, CSS SHA/SRI va index SRI mosligini tekshiradi.
- 84 original kunlik JSON’ning Stage96 baseline hashlarini tekshiradi.
- 84 MP3’ning kanonik hash/hajmini tekshiradi.
- 12 weekly JSON, vocabulary va barcha source arxivlarini tekshiradi.
- Original docs/tests, JS/CSS va daily JSON arxivlarining tiklanishini tekshiradi.
- Weekly data, bundle va CSS build deterministikligini tekshiradi.

**Natija: 34/34 PASS.**

`tests/run_stage8_deploy_acceptance.py`:

- CI va deploy workflow YAML’ini tekshiradi.
- Minimal permissions, pinned actions va credential yo‘qligini tekshiradi.
- Deploy faqat trusted main/master push va muvaffaqiyatli nomlangan CI workflow’dan keyin ishlashini tasdiqlaydi.
- CI’dan o‘tgan aniq commit SHA checkout qilinishini va stale deploy rad etilishini tekshiradi.
- Faqat allowlist public `dist/` chiqarilishini, test/tools/source arxivlari publish qilinmasligini tekshiradi.
- Public post-deploy verification bosqichi workflow’da mavjudligini tekshiradi.

**Natija: 24/24 PASS.** Bu workflow shartnomasi va YAML’ning lokal acceptance natijasi; GitHub-hosted workflow run yoki real deploy bajarilganini anglatmaydi.

## 4. Qo‘shimcha regression va release gate’lari

| Tekshiruv | Natija |
|---|---:|
| Stage 6 cache/quota | 10/10 PASS |
| Stage 6 PWA/cache UI | 12/12 PASS |
| Stage 6 data/performance integrity | 375/375 PASS |
| Stage 96 weekly loader | 13/13 PASS |
| Stage 96 lazy data QA | 19/19 PASS |
| Stage 5 weekly data acceptance | 15/15 PASS |
| Stage 117 static QA | 37/37 PASS |
| Stage 117 Pages HTTP smoke | 43/43 PASS |
| Stage 117 symlink-exfiltration guard | 1/1 PASS |
| Stage 118 static QA | 28/28 PASS |
| Stage 119 static QA | 30/30 PASS |
| Stage 120 Browser suites 100–102 | 45/45 PASS |
| Stage 120 integration suites | 30/30 PASS |
| Stage 120 dead-code reference audit | 47/47 referenced; 0 fayl o‘chirildi |
| Stage 120 static QA | 30/30 PASS |
| Stage 121 repository/release gate | 28/28 PASS |
| Technical release acceptance | 23/23 PASS |

Stage120 dead-code audit testining generated report chiqishi repository tashqarisidagi vaqtinchalik joyga yo‘naltirildi. Shu bilan test kanonik `STAGE120_DEAD_CODE_AUDIT.json` faylini bosib yozmaydi va source checksum’larni buzmaydi.

## 5. Kontent va source integrity

- Original MP3: 84/84 hash va byte-size mos; fayllar o‘zgartirilmagan.
- Original daily curriculum JSON: 84/84 Stage96 baseline hashiga mos.
- Runtime weekly JSON: 12/12 manifest bilan mos; jami 84 kun.
- Listening savollari: 420/420.
- Patterns: 864/864.
- Vocabulary: 19,000 kanonik yozuv, 19 shard; qidiruv indeksi 19,000 yozuv.
- Source arxivlar: 429 docs, 255 tests, 53 JS, 49 CSS va 84 original daily JSON tiklanadi.
- SHA256SUMS: 1,256 barqaror manba fayli; testlar yaratadigan beshta report ataylab chiqarib tashlangan.

16 kunlik `audio_sha256` va `audio_duration_seconds` tuzatishlari faqat runtime weekly JSON nusxalariga tegishli. Original 84 daily JSON va MP3 arxivlari o‘zgarmagan.

## 6. Production Pages artifact

Fresh build natijasi:

- `dist/` fayllari: **243**.
- Umumiy public bytes: **99,793,339**.
- Service Worker shell: **81/81**.
- Weekly JSON endpointlari: **12/12**.
- Original MP3: **84/84**.
- Raw `day-XX.json` source shard’lari public `dist/`ga chiqarilmagan: **0 ta**.
- HTTP smoke: **43/43 PASS**.

Bu local built artifact va local HTTP smoke natijasidir. Live GitHub Pages URL tekshiruvi real deploy’dan keyin bajarilishi kerak.

## 7. Yakuniy deliverable’lar

- `finally-goat-stage7-8-source.zip` — compact source repository; 400 faylli limitdan past.
- `finally-goat-stage7-8-pages-dist.zip` — 243 faylli production Pages artifact.
- `finally-goat-stage7-8-audit-deliverables.zip` — Stage 7/8 hisobotlari va acceptance dalillari.

## 8. Yakuniy qaror

**Stage 7 implementation + unit acceptance: PASS.**  
**Stage 7 real Chromium PWA E2E: BLOCKED (administrator browser policy); GitHub-hosted CI gate ochiq.**  
**Stage 8 independent acceptance: PASS (34/34).**  
**Stage 8 CI/deploy contract acceptance: PASS (24/24).**  
**GitHub-hosted CI, live Pages deploy va fizik qurilma acceptance: hali bajarilmagan.**

Shu sababli umumiy status: **ACCEPTED WITH EXPLICIT EXTERNAL GATES** — lokal manba, unit, data integrity, HTTP, workflow-contract va production-build tekshiruvlari o‘tdi; haqiqiy GitHub va fizik qurilma gate’lari bajarilgandan keyingina to‘liq production acceptance beriladi.
