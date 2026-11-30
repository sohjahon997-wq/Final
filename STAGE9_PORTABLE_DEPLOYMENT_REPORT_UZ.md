# Stage 9 — Repository-agnostic deployment va yakuniy acceptance

## 1. Maqsad va natija

Platforma GitHub repository nomiga bog'lanmaydi. Yangi repository yaratilganda `final-goat`, `finally-*` yoki boshqa slugni HTML, JavaScript, CSS, JSON, manifest, Service Worker yoki GitHub Actions fayllarida qo'lda almashtirish shart emas.

Bitta source ZIP quyidagi hosting shakllariga mo'ljallangan:

- GitHub Pages project repository: `/<repository>/`
- GitHub Pages root/user site: `/`
- Custom domain root: `/`
- Custom domain subpath: `/<subpath>/`

## 2. Joriy qilingan yechim

1. `assets/js/core/deployment-config.js` o'zining yuklangan URL manzilidan platforma root yo'lini hisoblaydi. U `baseUrl`, `basePath`, hosting turi, repository slug (faqat project Pages uchun), deterministik scope token va cache nomlarini beradi.
2. `index.html`, release check va PWA bootstrap ushbu deployment konfiguratsiyasidan foydalanadi. Service Worker manzili va scope hard-coded slug emas, aniqlangan app root orqali hosil qilinadi.
3. Service Worker shell, haftalik data va demand-loaded module cache nomlarini deployment scope bo'yicha alohida ajratadi. Bir repository activation cleanup orqali shu origin'dagi boshqa repository cache'larini o'chira olmaydi.
4. Audio va vocabulary cache identifikatorlari ataylab umumiy saqlanadi. MP3 fayllari o'zgartirilmagan, qayta kodlanmagan va o'chirilmagan.
5. GitHub Actions `actions/configure-pages` qaytargan `base_path` qiymatini Pages build va HTTP acceptance'ga uzatadi. Deploy `main` yoki `master` nomini kutmaydi: repository default branch metadata'sidan foydalanadi.
6. Live verifier `final-goat` URL suffixini talab qilmaydi. Build/deploy tekshiruvlari root, yangi project path yoki custom-domain path uchun ishlaydi.
7. Yangi repository uchun `GITHUB_UPLOAD_GUIDE_UZ.md` qo'llanmasi va avtomatik Stage 9 regression testlari ZIP ichida saqlangan.

## 3. Stage 9 test natijalari

| Suite | Natija | Nima tasdiqlandi |
|---|---:|---|
| Deployment config | 8/8 PASS | Ikki yangi slug, root Pages, custom domain, deterministik cache token va URL resolver |
| Real Service Worker scope harness | 5/5 PASS | Cache izolyatsiyasi, shared audio/vocabulary, boshqa repository cache'larini saqlash, user-approved update |
| Portable Pages acceptance | 15/15 PASS | Build va HTTP smoke, arbitrary base path, default branch, CI/deploy contract |
| **Jami** | **28/28 PASS** | Repository nomidan mustaqil deployment |

Bir xil Pages build artefakti uchta mustaqil path ostida tekshirildi:

| Sinov path | HTTP acceptance |
|---|---:|
| `/a-new-repository/` | 47/47 PASS |
| `/different-name/` | 47/47 PASS |
| `/` | 47/47 PASS |

Public build natijasi: 244 fayl, 99,800,344 bayt; Service Worker shell 82/82 asset bilan to'liq. Bu qiymatlar lokal build acceptance'ga tegishli.

## 4. Keng regressiya natijalari

- Tarixiy Final GOAT regressiya runner: **90/90 command groups PASS**.
- Stage 6 cache/quota, PWA va data-performance regressiyalari qayta tekshirildi.
- Stage 7 unit lifecycle suites o'tdi; Stage 7 haqiqiy Playwright PWA E2E mahalliy Chromium boshqaruv siyosati (`URLBlocklist: *`) sababli ishga tushmadi. Stage 111 real offline cold-start acceptance ham mahalliy Playwright Chromium binary mavjud bo‘lmagani sababli bu muhitda bajarilmadi; GitHub Actions Playwright Chromium’ni o‘zi o‘rnatadi.
- Stage 8 independent acceptance va deploy-contract testlari o'tdi.
- Stage 111–121, browser fixture va texnik release acceptance suites avvalgi Stage 7–8 acceptance doirasida tekshirilgan; Stage 9 bilan bog'liq release identity va portable path assertionlari yangilangan.
- 84 ta original MP3 va 84 kunlik JSON manbalari arxivda yo'qotishsiz saqlanadi; 12 haftalik runtime data paketi mavjud.

## 5. Yangi repository'ga joylash

1. ZIP ichidagi fayl va papkalarni yangi repository **root** qismiga chiqaring. ZIP nomi bilan qo'shimcha ichki papka yaratmang.
2. GitHub repository'da Actions ishlashiga ruxsat bering.
3. **Settings → Pages → Build and deployment → Source → GitHub Actions** ni tanlang.
4. Fayllarni repository default branch'iga commit/push qiling. Branch nomi `main`, `master` yoki boshqa qiymat bo'lishi mumkin.
5. CI tugagach, deploy workflow Pages base path'ni aniqlaydi va faqat tekshiruvdan o'tgan production build'ni chiqaradi.
6. GitHub Pages bergan URL'ni oching va `release-check.html` orqali runtime diagnostikasini bajaring.

**Repository slugni qo'lda o'zgartirish kerak emas.**

## 6. Ochiq tashqi acceptance chegaralari

Quyidagi ishlar ushbu lokal sessiyada bajarilmagan va bajarildi deb da'vo qilinmaydi:

- yangi GitHub repository'da GitHub-hosted Actions run;
- haqiqiy GitHub Pages deployment va public URL live verification;
- jismoniy Android/iOS qurilmalaridagi offline/PWA acceptance;
- mahalliy Chromium URL-blocklist'i sababli bloklangan Stage 7 Playwright PWA E2E.

CI workflow Node 26.13.1 va Python 3.13 ni pin qiladi, `ts-fsrs` dependency'sini o'rnatadi va to'liq acceptance ketma-ketligini avtomatik bajaradi. Ushbu muhitdagi lokal Node versiyasi 22.16.0 bo'lgani sababli Node >=24 talab qiladigan `npm run test:final-goat` umbrella buyrug'i to'liq ishga tushmadi; uning 90 ta tarixiy command group'i alohida bo'lib 90/90 o'tkazildi. Node 26 talab qiladigan FSRS v6 ESM tekshiruvi GitHub-hosted CI uchun qoldirilgan.

Legacy `/final-goat/` scope avvalgi foydalanuvchilarning cache identifikatorlarini migratsiya davrida saqlaydi. Bu yangi repository uchun talab emas; yangi pathlar o'z scope token va cache namespace'ini oladi.
