# Source archives — hujjatlar, testlar, kod va original curriculum manbalari

Original source mazmuni o‘chirilmagan. Ixcham repository va production bundle’lardan tashqari barcha tarixiy/manba fayllar quyidagi tekshiriladigan arxivlarda saqlanadi:

- `archives/source-docs.tar.gz` — 429 ta hujjat.
- `archives/source-tests.tar.gz` — 255 ta test/fixture fayli.
- `archives/source-javascript.tar.gz` — 53 ta original IIFE JavaScript moduli.
- `archives/source-css.tar.gz` — 49 ta original shell va Mock CSS manbasi.
- `archives/source-days.tar.gz` — 84 ta original kunlik curriculum JSON fayli.

Har bir guruhning arxiv SHA-256 qiymati, fayl soni, yo‘llari, hajmlari va individual fayl hashlar mos manifestlarda saqlanadi.

## Lokal ishlab chiqish yoki testlardan oldin tiklash

Python 3.10+ standart kutubxonasi yetarli; alohida Python paketlari talab qilinmaydi.

```bash
python3 tools/restore_source_archives.py --verify-only
python3 tools/restore_code_archives.py --verify-only
python3 tools/restore_data_archives.py --verify-only

python3 tools/restore_source_archives.py --extract all
python3 tools/restore_code_archives.py --extract all
python3 tools/restore_data_archives.py --extract all

python3 tools/build_weekly_data.py --check
sha256sum --check SHA256SUMS.txt
```

`restore_source_archives.py` hujjat/test arxivlarini tekshiradi va tiklaydi. `restore_code_archives.py` JavaScript/CSS manbalarini tiklaydi. `restore_data_archives.py` 84 ta original kunlik JSON faylini tiklaydi. Skriptlar arxiv SHA-256, a’zolar ro‘yxati, path, hajm va individual fayl hashlarini tekshiradi; path traversal, symlink, hardlink, device va kutilmagan a’zolarni rad etadi. Mavjud faylning mazmuni arxiv nusxasidan farq qilsa, ustidan yozmaydi.

GitHub Actions CI va Pages deploy oldidan kerakli source arxivlarini avtomatik tiklaydi. CI checksum tekshiruvini tiklash tugagandan keyin bajaradi. Public Pages build esa original source tree’ni emas, aniq allowlist’dagi production bundle va runtime aktivlarini nashr etadi.

## Stage4 JS/CSS bundle arxitekturasi

53 ta IIFE moduli 8 ta factory bundle ichida registratsiya qilinadi. Factory faqat eski `boot.js` yoki `module-registry.js` modulni talab qilganda bajariladi. Bundle loader SRI tekshiruvi, takroriy so‘rovlarni deduplikatsiya qilish va modulni bir marta ishga tushirishni ta’minlaydi. `mock-tools.bundle.js` va `final-goat-mock-lazy.bundle.css` faqat Mock bo‘limi chaqirilganda yuklanadi. Global-scope skriptlar, ES modullar va `document.currentScript` talab qiladigan modullar mustaqil qoladi.

44 ta shell CSS manbasi bitta tartibli shell bundle’ga, 5 ta Mock CSS manbasi alohida lazy bundle’ga yig‘iladi. Source-to-bundle provenance, SHA-256 va SRI qiymatlari manifestlarda mavjud.

## Stage7 PWA lifecycle va update xavfsizligi

Service Worker `127.0.0-stage7-pwa-lifecycle-deploy-acceptance` release bilan versiyalangan. Yangi worker install vaqtida avtomatik `skipWaiting()` qilmaydi; update faqat foydalanuvchi “Hozir yangilash”ni tanlaganda faollashadi. `clients.claim()` ishlatilmaydi: eski ochiq tablar “Keyinroq” tanlovida oldingi worker avlodida qoladi. Birinchi install’da offline control’ni yoqish uchun alohida, rozilik asosidagi reload taklifi ko‘rsatiladi. Vaqtinchalik registration xatosi internet tiklanganda qayta uriniladi.

## Stage8 mustaqil acceptance va deploy himoyasi

Stage8 acceptance data/source hashlarini, weekly paketlarni, MP3 va daily JSON baseline’larini, SRI va Service Worker shell’ni qayta tekshiradi. Deploy workflow faqat muvaffaqiyatli trusted main/master push commit’ni, aynan o‘sha SHA bilan Pages’ga chiqaradi; stale commit deploy qilinmaydi. GitHub-hosted CI va fizik qurilma tekshiruvlari hali tashqi gate hisoblanadi.

## Stage6 storage/cache siyosati

Service Worker release `126.0.0-stage6-quota-aware-cache-performance`. CacheStorage yozuvlari per-cache byte budget va 14% origin-quota reserve bilan boshqariladi. Cache eviction faqat qayta yuklab olinadigan CacheStorage nusxalariga ta’sir qiladi; IndexedDB learner progressi o‘chirilmaydi. Bulk audio offline cache faqat Storage Estimate preflight’dan keyin boshlanadi; shart bajarilmasa on-demand playback ishlaydi. 84 ta original MP3 o‘zgartirilmagan.

## Arxiv manifestlari

- `archives/source-archives-manifest.json` — docs/tests source arxivlari.
- `archives/code-source-archives-manifest.json` — JS/CSS source arxivlari.
- `archives/data-source-archives-manifest.json` — 84 kunlik original JSON source arxivi.
- `assets/js/stage4-bundle-manifest.json` — 53 JS + 44 shell CSS + 5 lazy CSS source mapping va bundle integrity.
- `assets/css/final-goat-shell.bundle.manifest.json` — 44 tartibli shell stylesheet provenance.
- `assets/css/final-goat-mock-lazy.bundle.manifest.json` — 5 lazy Mock stylesheet provenance.

`SHA256SUMS.txt` arxivlar va tiklangan source fayllarni, shuningdek repository’ning qolgan barqaror fayllarini tekshiradi. Compact ZIP’dan keyin avval uchta restore skriptini ishga tushiring, keyin `sha256sum --check` bajaring.
