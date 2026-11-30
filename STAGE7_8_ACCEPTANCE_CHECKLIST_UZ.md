# STAGE 7 + STAGE 8 — FINAL ACCEPTANCE CHECKLIST

## Lokal muhitda bajarilgan

- [x] Stage 7 Service Worker unit — 12/12.
- [x] Stage 7 PWA client unit — 10/10.
- [x] Stage 7 reconnect retry unit — 5/5.
- [x] Stage 8 independent integrity/deployment-source gate — 34/34.
- [x] Stage 8 workflow/deploy contract gate — 24/24.
- [x] Source arxivlari deterministik qayta quriladi va verify-only’dan o‘tadi.
- [x] Original 84 MP3 SHA-256 va byte-size mosligi tekshiriladi.
- [x] Original 84 daily JSON Stage96 hash baseline bilan mos.
- [x] 12 weekly JSON, 19,000 vocabulary yozuvi va 864 pattern saqlangan.
- [x] Shell CSS SRI va manifest mos.
- [x] Pages allowlist, local HTTP smoke va symlink guard.
- [x] GitHub Actions workflow YAML va permission modeli tekshirildi.

## GitHub Actions’da bajarilishi shart

- [ ] `npm run test:stage7` to‘liq, jumladan `browser_stage7_pwa_acceptance.py`.
- [ ] `npm run test:stage8`.
- [ ] Stage117–Stage121 va `test:technical-release` to‘liq CI run.
- [ ] CI commit SHA va deploy workflow SHA aynan bir xil.
- [ ] Workflow xulosasi `success` bo‘lmaguncha deploy boshlanmasligi.

## Fizik qurilmadagi qo‘lda tekshiruv

### Android Chrome

- [ ] Birinchi install’da “Hozir qayta yuklash / Keyinroq” taklifini tekshirish; avtomatik reload bo‘lmasligi.
- [ ] HTTPS Pages manzilini ochish; PWA scope `/final-goat/` ekanini tekshirish.
- [ ] “Add to Home Screen”/install holatini tekshirish.
- [ ] Bir haftalik dars va kamida bitta original MP3’ni onlayn ochish.
- [ ] Internetni uzib, saqlangan shell, dars, audio va learner progressni tekshirish.
- [ ] Yangi SW update tayyor bo‘lganda “Keyinroq” tanlash: ochiq tab avtomatik reload bo‘lmasligi.
- [ ] Alohida tabda “Hozir yangilash” tanlash: rozilik bergan tab yangi versiyaga o‘tishi.
- [ ] Cache quota bosimida audio cache nusxalari chiqarilishi, learner progress saqlanishi.

### iOS Safari / Home Screen

- [ ] Safari’da HTTPS sahifani ochish va Home Screen’ga qo‘shish.
- [ ] Online/offline almashinuvida status xabarlarini ko‘rish.
- [ ] Saqlangan dars/audio va progressni tekshirish.
- [ ] Yangilanishdan keyin sahifa eski/yangi resurslarni aralashtirmasligini tekshirish.

**Eslatma:** yuqoridagi fizik qurilma bandlari ushbu Stage 7/8 ish muhitida bajarilmagan; ularni haqiqiy qurilmalarda belgilash kerak.
