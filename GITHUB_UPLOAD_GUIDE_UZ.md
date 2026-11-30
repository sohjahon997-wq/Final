# IELTS Boost — yangi GitHub repository'ga yuklash

## Bir martalik sozlash

1. GitHub'da istalgan nom bilan yangi repository yarating. `final-goat` nomi shart emas.
2. `finally-goat-stage9-single-workflow-source.zip` ichidagi barcha fayl va papkalarni repository **root** qismiga chiqaring. Qo‘shimcha ichki katalog yaratmang.
3. Repository'da GitHub Actions ishlashiga ruxsat bering.
4. **Settings → Pages → Build and deployment → Source → GitHub Actions** ni tanlang.
5. Barcha fayllarni repository default branch'iga commit/push qiling. `main`, `master` yoki boshqa default branch nomi qo‘llab-quvvatlanadi.

## Bitta avtomatik workflow

Repository'da faqat bitta faol Actions YAML bor:

- `.github/workflows/ci.yml` — bitta workflow run ichida `validate` va `deploy` job'larini bajaradi.

`validate` source arxivlarini tiklaydi, Node.js 26 / Python 3.13 / Chromium muhitini tayyorlaydi, hash'larni tekshiradi va regressiya hamda acceptance testlarini bajaradi.

`deploy` job `needs: validate` orqali barcha validation testlari muvaffaqiyatli yakunlanmaguncha boshlanmaydi. U faqat repository default branch'iga push yoki default branch'da qo‘lda dispatch qilinganda deploy qiladi; aynan tekshirilgan commit SHA'ni tekshiradi, Pages artifact'ini allowlist bo‘yicha yig‘adi, HTTP smoke test qiladi va deploy'dan keyin public URL'ni tekshiradi.

PR va default bo‘lmagan branch push'lari testdan o‘tadi, ammo Pages'ga publish qilmaydi.

`actions/configure-pages` base path'ni aniqlaydi. Shu sababli project repository, root Pages va custom domain uchun repository slug'ini qo‘lda moslashtirish talab qilinmaydi.

**Hech bir HTML, JavaScript, CSS, JSON, manifest, Service Worker yoki workflow faylida repository nomini qo‘lda almashtirmang — bunday talab yo‘q.**

## Muhim

`index.html` mustaqil bitta faylli ilova emas. Platforma `assets/`, `data/`, `audio/`, `icons/`, `sw.js` va boshqa yonma-yon resurslarga tayanadi. Shu sababli faqat `index.html` emas, to‘liq ZIP tarkibini repository root'iga joylashtiring.

Lokal testlarning PASS natijasi haqiqiy GitHub-hosted Actions run yoki public Pages deploy bajarildi degani emas. Birinchi push'dan keyin CI, deploy, public URL verification va real mobil qurilmadagi PWA/offline sinovi GitHub hamda jismoniy qurilmada tasdiqlanadi.
