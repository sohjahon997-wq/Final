# finally-02 — Listening source-first improvement

## Foydalanuvchi sharti

Listening audio o‘zimdan to‘qib chiqarilmasin: faqat avvaldan berilgan ZIP ichidagi audio yoki rasmiy/provider manbalari ishlatilsin.

## Bajarilgan

- 84 ta mavjud ZIP MP3 aynan saqlandi; yangisi yaratilmagan va qayta sintez qilinmagan.
- Kundalik MP3’lar eSpeak synthetic supplementary practice ekani UI’da ochiq ko‘rsatiladi.
- Stage98 “Listening Mock Lab” foydalanuvchi ko‘radigan joylarda “Listening Practice Lab” sifatida qayta nomlandi; 10 ta set rasmiy full mock deb ko‘rsatilmaydi.
- Stage82 Source Library official/provider external sources va personal publisher-book sources’ni alohida ko‘rsatadi.
- IELTS.org official format/sample practice va British Council Listening practice/Audio Zone havolalari qo‘shildi.
- IELTS Trainer 2 / Collins Practice Tests 2 / Kaplan Premier uchun oldingi 16 test–64 section metadata map va lokal SHA-256 tekshiruvchi importer ishlatiladi.
- Service Worker shell cache identity yangilandi, shunda o‘zgargan UI/script/data eski shell cache’ida qolib ketmaydi.
- 84 kunlik plan va uning protected checksum’lari saqlangan.
- CI va `npm run test:stage112` ichiga yangi Listening provenance guard kiritildi.

## Ataylab qilinmagan

- Rasmiy IELTS audio fayllari yuklab olinmadi yoki public ZIP’ga ko‘chirilmagan.
- Publisher materiallari qayta tarqatilmadi.
- TTS yoki boshqa yo‘l bilan yangi audio yaratilmagan.
- Rasmiy IELTS band conversion qo‘shilmagan.

## Tekshiruv natijalari

- Listening/source suites: 151/151 PASS.
- Stage82 listening preflight: 57/57 PASS.
- Local HTTP path smoke: 26/26 PASS.
- Stage121 repository/release gate: 26/26 PASS.
- 84/84 kunlik audio fayli eski hash va hajmiga mos; yangi audio yo‘q.
- 84/84 kunlik curriculum lock saqlangan.

To‘liq natijalar: `docs/LISTENING_01_QA_REPORT_UZ.md` va `docs/LISTENING_PROVENANCE_QA.json`.

## Chegaralar

Personal IELTS Trainer 2 / Collins / Kaplan audio arxivlari bu ZIP’da yo‘q. Shu sababli haqiqiy foydalanuvchi arxivini import qilish va audio–transcript acoustic matching hali NOT TESTED. Rasmiy IELTS/British Council audio materiallari faqat rasmiy saytdan ochiladi; ZIP ichida mirror qilinmaydi. Android real qurilma, GitHub remote run va live deployment bajarilmadi.
