# STAGE 7 — PWA LIFECYCLE, OFFLINE & UPDATE SAFETY

**Release:** `127.0.0-stage7-pwa-lifecycle-deploy-acceptance`  
**Holat:** local implementation va unit acceptance tugallangan; real-browser CI hamda fizik qurilma tekshiruvi tashqi gate sifatida qoladi.

## Nima o‘zgardi

1. `assets/js/core/pwa-lifecycle.js` Service Worker ro‘yxatdan o‘tkazishning yagona egasiga aylandi. `legacy-core.js` endi alohida registration qilmaydi.
2. `sw.js` yangi worker’ni install vaqtida avtomatik `skipWaiting()` qilmaydi. Yangi versiya `registration.waiting` holatida tayyor turadi.
3. Foydalanuvchiga o‘zbekcha **“Hozir yangilash”** va **“Keyinroq”** amallari ko‘rsatiladi. `FINAL_GOAT_SKIP_WAITING` faqat birinchi amal bosilganda yuboriladi.
4. Yangi worker aktivatsiyada mavjud sahifalarni `clients.claim()` bilan majburan o‘z nazoratiga olmaydi. “Keyinroq” tanlagan tab oldingi worker/cache avlodida qoladi; rozilik bergan tab activation xabaridan keyin yangilanadi. Birinchi install’da esa offline boshqaruvni yoqish uchun “Hozir qayta yuklash / Keyinroq” taklifi chiqadi; sahifa avtomatik qayta yuklanmaydi.
5. Oldingi Stage 6 shell, weekly-data va module cache nomlari bir avlod davomida saqlanadi. Umumiy audio va vocabulary cache’lari ham saqlanadi.
6. Offline/online hodisalari accessible status xabarlari bilan bildiriladi. Birinchi Service Worker registration vaqtinchalik tarmoq xatosi bilan yiqilsa, internet qaytganda bitta nazoratli retry qilinadi; event listener’lar takroran ulanmaydi.
7. `index.html` PWA lifecycle client’ni boot’dan oldin yuklaydi; Service Worker shell’da 81 ta required asset mavjud.

## Tekshiruv natijalari

- Service Worker lifecycle unit: **12/12 PASS**.
- PWA client lifecycle unit: **10/10 PASS**.
- Reconnect/retry unit: **5/5 PASS**.
- First-install consent unit: **5/5 PASS**.
- Stage 7 lokal unit jami: **32/32 PASS**.
- Stage 7 real Chromium browser acceptance skripti `tests/browser_stage7_pwa_acceptance.py` orqali qo‘shilgan va GitHub Actions’da `npm run test:stage7` tarkibida bajariladi.

## Tashqi tekshiruv cheklovi

Ushbu ish muhitida Chromium administrator siyosati `127.0.0.1` va `localhost` sahifalariga navigatsiyani `ERR_BLOCKED_BY_ADMINISTRATOR` bilan blokladi. Shu sababli real browser offline/update E2E natijasi bu yerda **PASS deb belgilanmagan**. CI uchun browser test skripti va Chromium o‘rnatish qadami mavjud. Haqiqiy GitHub Actions run bajarilgandan keyingina ushbu gate yopilgan hisoblanadi.

Original 84 ta MP3, kunlik JSON, vocabulary va oldingi manba arxivlari o‘zgartirilmadi.
