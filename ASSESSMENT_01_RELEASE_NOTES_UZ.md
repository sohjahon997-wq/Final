# Writing va Speaking baholash yo‘nalishi — Release notes

## Nima o‘zgardi

- Speaking recording review ichiga IELTS’ning rasmiy Speaking Band Descriptors hujjatidan parafraz qilingan Band 4–9 o‘z-o‘zini tekshirish qo‘llanmasi qo‘shildi. To‘rt mezon alohida ko‘rsatiladi: Fluency & Coherence, Lexical Resource, Grammatical Range & Accuracy va Pronunciation.
- Speaking UI WPM, pauza soni yoki Azure ko‘rsatkichlari IELTS mezonlari yoki band bahosi emasligini aniq tushuntiradi. British/American aksentini taqlid qilish talab qilinmaydi.
- Writing natijasi endi `Four-criterion task mean` deb nomlanadi va uning faqat tanlangan bitta taskning to‘rtta mezonidan olingan oddiy arifmetik o‘rtacha ekanini tushuntiradi. Bu rasmiy Task bandi ham, yakuniy Writing bandi ham emas.
- Task 2’ning Task 1’dan ikki baravar vazni faqat ikki task natijasi ham mavjud bo‘lgan to‘liq Writing natijasiga tegishli ekani ko‘rsatiladi. Ushbu modul mustaqil tasklarni birlashtirib, yakuniy band chiqarmaydi.
- Writing benchmark chegaralari strukturali metadata bilan belgilandi: 4 ta butun-task sample anchor, 0 ta criterion-level gold label va statistik kalibratsiya da’vosi yo‘q.
- GitHub Actions CI Writing/Speaking testlarini va 84 kunlik curriculum integritet tekshiruvini majburiy qadam sifatida bajaradi.

## Nimalar o‘zgarmadi

- `data/days/day-01.json` … `day-84.json` mazmuni va hash qiymatlari o‘zgarmadi.
- Writing scoring formulasi, Worker schema, API key xavfsizligi va aniq evidence-quote tekshiruvi o‘zgartirilmadi.
- Speaking audio yozish, Stage99 IndexedDB saqlash va local analysis oqimi o‘zgartirilmadi.
- Speaking cloud defaulti `false`; Worker endpoint va Turnstile kaliti bo‘sh.
- Oldingi Listening yo‘nalishining audio fayllari, manba xaritasi va UI o‘zgarishlari saqlangan.

## Cheklovlar

Bu yangilanish AI baholash modelini qayta o‘qitmaydi va examiner bilan yangi statistik kalibratsiya o‘tkazmaydi. Public ZIP’da OpenAI/Azure endpoint yoki secret sozlanmagan. Live provider testlari, real qurilma mikrofon sinovi, GitHub Pages deployment va haqiqiy examiner review bajarilmadi. Stage113 browser smoke’da uchta lokal PDF fixture yo‘qligi sabab exact-page flow testlari SKIP bo‘ldi.

## Test natijasi

**288 PASS · 0 FAIL · 3 SKIP.** Batafsil suite ro‘yxati va cheklovlar `docs/ASSESSMENT_01_QA_REPORT_UZ.md` hamda `docs/ASSESSMENT_01_QA.json` ichida.
