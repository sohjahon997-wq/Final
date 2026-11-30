# finally-04 — CD IELTS practice va assessment reliability release

## Asosiy o‘zgarishlar
- Reading savol formatlari uchun radio/select/text control’lari; answer input va passage pane responsive; Standard/Warm/Dark o‘qish ko‘rinishi.
- Listening practice 30-minute attemptdan keyin mustaqil 2-minute answer-review bosqichiga o‘tadi; review vaqtida audio qayta eshitilmaydi.
- Listening volume preference saqlanadi.
- Full Mock vaqt siyosati: 152-minute L/R/W core + 14-minute Speaking practice add-on = 166-minute practice sequence.
- Writing PDF reference tekshiruvining cheklovi rostgo‘y ko‘rsatiladi; sintetik fixture bilan page locator navigatsiyasi sinovdan o‘tdi.
- Service Worker cache identifier va release diagnostics/test expectations moslandi.
- Oldingi Writing/Speaking assessment regression to‘plami qayta ishga tushirildi.

## Himoya qilingan qoidalar
- 84 kunlik curriculum o‘zgarmadi.
- 84 ta MP3 o‘zgarmadi; yangi audio/TTS yo‘q.
- Publisher PDF/audio/test savollari ommaviy ZIP’ga kiritilmadi.
- Writing API va Speaking Azure production credentials uydirilmadi; cloud default fail-closed.
- IELTS official band yoki examiner calibration claim qo‘shilmadi.

## QA
- Full CI 90/90 command groups PASS.
- Final preflight 55/55 PASS.
- Stage97: 18/18 unit, 27/27 static; browser smoke PASS.
- Stage98: 14/14 unit, 29/29 static, 18/18 browser.
- Stage100: 11/11 unit, 31/31 static, 19/19 browser.
- Stage113: 19/19 unit, 24/24 static, 8 PASS / 0 SKIP browser.
- Writing / Speaking regression: Stage105 17/17 + 25/25 + 12/12; Stage106 23/23 + 12/12 + 40/40 + 19/19; Stage108 6/6 + 22/22 + 18/18; Stage109 19/19 + 16/16 + 30/30 + 12/12; assessment integrity 19/19.

## Eslatma
CI va browser smoke PASS natijalari lokal avtomatlashtirilgan testlar doirasida. Ular real Android hardware, live API credentials, public GitHub Pages deployment yoki examiner kalibratsiyasini tasdiqlamaydi. To‘liq tafsilot `CDIELTS_02_QA_REPORT_UZ.md` va `CDIELTS_02_TEST_MATRIX.json` ichida.

## Qo‘shimcha release acceptance
- Stage116 storage/PWA/device-smoke suites: 25/25, 8/8, 20/20, 10/10 PASS.
- Stage117 local Pages artifact: 401 files; 162/162 shell files; HTTP smoke 25/25; symlink guard 1/1 PASS.
- Stage118 shard/learning/vocabulary tests: 7/7, 9/9, 16/16, static 28/28 PASS.
- Stage119 integration checks and static 30/30 PASS.
- Stage120 component tests and browser smokes PASS; its aggregate npm wrapper timed out, so components were rerun one-by-one.
- Stage121 release gate 27/27 PASS.
