# Final GOAT — Baseline va himoya paketi

Sana: 2026-11-28

## Maqsad

Ushbu paket platformani o‘zgartirishdan oldingi holatini ishonchli qayd etadi. Asl ZIP ichidagi barcha 1,161 faylning bayt mazmuni, SHA-256 xeshi va hajmi `source_inventory.json` ichida saqlangan. 84 kunlik o‘quv rejasiga tegishli fayllar alohida `84_day_curriculum_lock.json` orqali himoyalangan.

## Asosiy qoida

**84 kunlik reja o‘zgarmaydi.** `data/days/day-01.json` ... `day-84.json` fayllari hamda `data/app-data.json`, `data/stage96-manifest.json` va `assets/js/core/contract.js` baseline sifatida himoyalangan. Keyingi har bir o‘zgarishdan so‘ng ushbu xeshlar qayta tekshiriladi.

## Baseline natijalari

- Asl ZIP: `finally-goat-stage121 (1).zip`
- Asl ZIP SHA-256: `11567459f14a1b6c8b11dac7198d48a2a74bb93eab6665aaf66de5568b3b9362`
- Arxiv: 1161 fayl; 114,613,446 bayt ochilgan hajm.
- Arxiv CRC/read tekshiruvi: PASS; path traversal, duplicate entry nomlari va symlink yo‘q.
- 84 kunlik reja: 84/84 fayl; kun/hafta/hafta-kuni ketma-ketligi: PASS. 12 hafta, har haftada 7 kun.
- Asosiy curriculum data hash: app-data `34072c56e503db77c38f6a3200951462608da5aaa270802a0a41125e7d7c7d24`; stage96 manifest `6869be5d1aff1579a11344672115b0ab9b881f58fe4aeef12312244643e26cbd`; ikkalasi ham contract ichidagi hash bilan mos.
- Daily listening audio: 84/84 manifest hash va hajm mos; jami 251.74 daqiqa. Audio manifest synthetic eSpeak fallback ekanini va human/neural recording emasligini bildiradi.
- Stage121 repository/release gate: 26/26 PASS; 0 FAIL. Bu lokal statik/repository gate; remote deploy yoki haqiqiy telefon sinovi emas.
- `SHA256SUMS.txt`: 1158/1158 PASS. U o‘zini va ikki Stage117 QA output faylini ro‘yxatga kiritmaydi.
- `SHA256SUMS_STAGE103.txt`: eski snapshot manifest; hozirgi tree bilan mos emas (269 hash mismatch, 10 missing path). O‘zgartirilmadi.

## Fayllar

- `source_inventory.json` — 1,161 original faylning path/size/SHA-256 inventari.
- `source_archive_sha256.txt` — original ZIP hash.
- `84_day_curriculum_lock.json` — 84 kunlik reja va unga tayanch fayllarning qat’iy baseline xeshlari.
- `runtime_dependency_map.json` — `index.html`, CSS/JS yuklanishi, 55 registry modul va mock lazy-loader statik xaritasi.
- `baseline_validation.json` — bajarilgan tekshiruvlar, natijalar va ataylab bajarilmagan sinovlar.
- `verify_baseline.py` — ushbu protected ZIP ichidagi original fayllarni inventar bilan qayta tekshirish skripti.

## Tekshirish

ZIP ichidagi `BASELINE_PROTECTION` papkasini oching va quyidagini ishga tushiring:

```bash
python BASELINE_PROTECTION/verify_baseline.py finally-01-baseline-protected.zip
```

Verifier arxivdagi barcha original fayllarni inventar bilan solishtiradi, ZIP CRC va 84 kunlik curriculum lock’ni qayta tekshiradi.

## Muhim cheklov

Ushbu bosqich faqat baseline va himoyani yaratadi. Platforma kodi, kontent, audio, CSS, JS, CI yoki 84 kunlik reja tahrir qilinmadi. Keyingi yaxshilashlar alohida o‘zgarishlar sifatida qo‘llanadi va aynan shu baseline bilan solishtiriladi.
