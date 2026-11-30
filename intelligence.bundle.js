/* IELTS Boost Stage 4 · generated factory bundle · group: intelligence */
(function (global) {
  'use strict';
  const registry = global.IELTSBoostBundleFactoryRegistry;
  if (!registry || typeof registry.register !== 'function') throw new Error('Stage 4 bundle factory registry missing.');
  registry.register("assets/js/stages/stage69-resource-intelligence.js", function stage4Factory_1() {
/* IELTS Boost Stage 69 · Resource Intelligence & Local Source Navigator
 * Stores bibliographic data and page locators only. User PDFs stay on the user's device.
 */
(function (global, document) {
  'use strict';
  const VERSION = '69.0.0';
  const DATA_URL = './data/stage69-resource-intelligence.json';
  const FILTERS = ['Barchasi','Reading','Listening','Writing','Speaking','Vocabulary','Official'];
  const openedFiles = new Map();
  let registry = null;
  let activeFilter = 'Barchasi';
  let searchTerm = '';

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }
  function formatSkills(skills) { return (skills || []).map(esc).join(' · '); }
  function statusText(id, text, isError) {
    const node = document.querySelector(`[data-s69-status="${CSS.escape(id)}"]`);
    if (node) { node.textContent = text; node.classList.toggle('is-error', !!isError); }
  }
  function pageButton(id, page, label) {
    return `<button type="button" class="s69-page-button" data-s69-open="${esc(id)}" data-s69-page="${Number(page)}">${esc(label || `PDF ${page}`)} ↗</button>`;
  }
  function resourceCard(r) {
    const local = !!r.local_pdf;
    const sourceLink = r.url ? `<a class="s69-external-link" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">Rasmiy manbani ochish ↗</a>` : '';
    const dataStatus = `<p class="s69-file-status" data-s69-status="${esc(r.id)}">${openedFiles.has(r.id) ? 'PDF tanlangan — sahifalar ochishga tayyor.' : (local ? 'PDFni bir marta qurilmangizdan tanlang. Fayl serverga yuborilmaydi.' : 'Rasmiy tashqi havola.')}</p>`;
    const pick = local ? `<div class="s69-source-actions"><button type="button" class="btn small primary" data-s69-pick="${esc(r.id)}">PDF tanlash</button><input class="s69-hidden-file" type="file" accept="application/pdf,.pdf" data-s69-file="${esc(r.id)}" aria-label="${esc(r.title)} PDF faylini tanlash" hidden></div>` : sourceLink;
    const detail = `<details class="s69-source-detail"><summary>Manba tafsilotlari</summary><p>${esc(r.detail || '')}</p>${r.data_ref ? `<p class="s69-muted">Strukturali ma’lumot: <code>${esc(r.data_ref)}</code></p>` : ''}${r.map_ref ? `<p class="s69-muted">Sahifa xaritasi quyidagi bo‘limda mavjud: <b>${esc(r.map_ref)}</b>.</p>` : ''}</details>`;
    return `<article class="s69-source-card" data-s69-card data-s69-id="${esc(r.id)}" data-s69-skills="${esc((r.skills||[]).join('|'))}" data-s69-search="${esc([r.title,r.file_name,r.type,r.detail,r.availability,(r.skills||[]).join(' ')].join(' ').toLowerCase())}"><div class="s69-card-top"><div><span class="s69-kind">${esc(r.type || 'Resource')}</span><h3>${esc(r.title)}</h3></div><span class="s69-count">${esc(r.verified_quantity || r.availability || 'Reference')}</span></div><p class="s69-card-detail">${esc(r.detail || '')}</p><p class="s69-skillline">${formatSkills(r.skills)}</p><p class="s69-access">${esc(r.availability || '')}</p>${pick}${dataStatus}${detail}</article>`;
  }
  function tableRows(rows, fields) {
    return (rows || []).map(row => `<tr>${fields.map(f => `<td>${esc(typeof f === 'function' ? f(row) : row[f])}</td>`).join('')}</tr>`).join('');
  }
  function articleMap() {
    const rows = registry.reading_61_articles || [];
    return `<details class="s69-map-section"><summary><span>61 Articles for IELTS — 1–61-kun</span><b>${rows.length} maqola</b></summary><div class="s69-map-toolbar"><span>Har maqolada 12 ta source word-list item, Match, Summary va answer key bor; matnlar ZIPga ko‘chirilmagan.</span></div><div class="s69-table-wrap"><table><thead><tr><th>Kun</th><th>Maqola</th><th>Bosma p.</th><th>PDF p.</th><th>So‘z</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${r.day}</td><td>${esc(r.title)}</td><td>${r.printed_page}</td><td>${pageButton('USER_61_ARTICLES',r.pdf_page)}</td><td>${r.vocabulary_items}</td></tr>`).join('')}</tbody></table></div></details>`;
  }
  function challengeMap() {
    const rows = registry.reading_30_day_challenge || [];
    return `<details class="s69-map-section"><summary><span>30-Day Reading Challenge — qo‘shimcha</span><b>${rows.length} passage</b></summary><div class="s69-map-toolbar"><span>Kitobdagi murakkablik ketma-ketligini saqlang. Javob izohlari bosma p.128, word list p.248 dan boshlanadi.</span></div><div class="s69-table-wrap"><table><thead><tr><th>Kun</th><th>Passage</th><th>Bosma p.</th><th>PDF p.</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${r.day}</td><td>${esc(r.title)}</td><td>${r.printed_page}</td><td>${pageButton('USER_READING_CHALLENGE_30',r.pdf_page)}</td></tr>`).join('')}</tbody></table></div></details>`;
  }
  function natgeoMap() {
    const rows = registry.national_geographic_sessions || [];
    return `<details class="s69-map-section"><summary><span>National Geographic — 62–84-kun</span><b>${rows.length} session</b></summary><div class="s69-map-toolbar"><span>23 session / 8 maqola. Vocabulary — o‘quvchi uchun tanlangan yordamchi birliklar, publisher glossary emas.</span></div><div class="s69-table-wrap"><table><thead><tr><th>Kun</th><th>Maqola / mavzu</th><th>PDF sahifalari</th><th>Fokus</th><th>Vocabulary</th><th>Ochish</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${r.day}</td><td>${esc(r.title)}</td><td>${r.pdf_pages.join('–')}</td><td>${esc(r.focus)}</td><td>${r.vocabulary.length}</td><td>${pageButton('USER_NATIONAL_GEOGRAPHIC_JAN_2026',r.pdf_pages[0])}</td></tr>`).join('')}</tbody></table></div></details>`;
  }
  function cambridge10Map() {
    const x = registry.cambridge_10;
    const t1 = x.task1_locators || [], t2 = x.task2_locators || [], sp = x.speaking_locators || [];
    return `<details class="s69-map-section"><summary><span>Cambridge IELTS 10 — manba lokatorlari</span><b>4 test</b></summary><div class="s69-table-wrap"><table><thead><tr><th>Test</th><th>Task 1</th><th>Task 2</th><th>Speaking</th></tr></thead><tbody>${Array.from({length:4},(_,i)=>`<tr><td>${i+1}</td><td>${t1[i] ? `Bosma ${t1[i].printed_page} · ${pageButton('USER_CAMBRIDGE_IELTS_10',t1[i].pdf_page)}` : '—'}</td><td>${t2[i] ? `Bosma ${t2[i].printed_page} · ${pageButton('USER_CAMBRIDGE_IELTS_10',t2[i].pdf_page)}` : '—'}</td><td>${sp[i] ? `Bosma ${sp[i].printed_page} · ${pageButton('USER_CAMBRIDGE_IELTS_10',sp[i].pdf_page)}` : '—'}</td></tr>`).join('')}</tbody></table></div><p class="s69-muted">Task 1, Task 2 va Speaking lokatorlari avvalgi bosqichlarda vizual tekshirilgan. Reading/Listening uchun test-start sahifalari mundarijada ko‘rsatilgan, lekin bu reyestrda yangi savol matni ko‘chirilmagan.</p></details>`;
  }
  function cambridge18Map() {
    const rows=registry.cambridge_18.academic_tests||[];
    return `<details class="s69-map-section"><summary><span>Cambridge IELTS 18 Academic</span><b>${rows.length} test</b></summary><div class="s69-table-wrap"><table><thead><tr><th>Test</th><th>Test boshlanishi (bosma p.)</th><th>Alohida tekshirilgan PDF sahifalari</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${r.test}</td><td>${r.printed_test_start_page}</td><td>${Object.entries(r.verified_pdf_pages||{}).map(([k,v])=>`${esc(k)}: ${v.map(n=>pageButton('USER_CAMBRIDGE_IELTS_18',n)).join(' ')}`).join(' · ') || 'Hozircha qo‘shimcha PDF lokatori kiritilmagan'}</td></tr>`).join('')}</tbody></table></div><p class="s69-muted">Test start sahifalari mundarijadan olindi. Faqat ko‘rsatilgan PDF sahifalari alohida vizual tekshirildi; universal page offset taxmin qilinmaydi.</p></details>`;
  }
  function barronsMap() {
    const rows=registry.barrons.academic_tests||[];
    return `<details class="s69-map-section"><summary><span>Barron’s IELTS Practice Exams</span><b>${rows.length} Academic test</b></summary><div class="s69-table-wrap"><table><thead><tr><th>Test</th><th>Listening PDF</th><th>Reading PDF</th><th>Writing PDF</th><th>Speaking PDF</th><th>Key / explanations PDF</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${r.test}</td><td>${r.pdf_pages.listening.join('–')} ${pageButton('USER_BARRONS_IELTS_PRACTICE_EXAMS',r.pdf_pages.listening[0])}</td><td>${r.pdf_pages.reading.join('–')} ${pageButton('USER_BARRONS_IELTS_PRACTICE_EXAMS',r.pdf_pages.reading[0])}</td><td>${r.pdf_pages.writing.join('–')} ${pageButton('USER_BARRONS_IELTS_PRACTICE_EXAMS',r.pdf_pages.writing[0])}</td><td>${r.pdf_pages.speaking[0]} ${pageButton('USER_BARRONS_IELTS_PRACTICE_EXAMS',r.pdf_pages.speaking[0])}</td><td>${r.pdf_pages.answer_key[0]} ${pageButton('USER_BARRONS_IELTS_PRACTICE_EXAMS',r.pdf_pages.answer_key[0])} / ${r.pdf_pages.answer_explanations[0]} ${pageButton('USER_BARRONS_IELTS_PRACTICE_EXAMS',r.pdf_pages.answer_explanations[0])}</td></tr>`).join('')}</tbody></table></div><p class="s69-muted">PDF lokatorlari bosma mundarija sahifasi +9 offset asosida; Test 1 Speaking physical PDF p.32 vizual tekshirilgan. PDF versiyangizda printed-page label bilan solishtiring. Edition/yil aniqlanmagan.</p><p class="s69-muted">Audio CD kitob qadoq tavsifida tilga olingan, lekin alohida audio fayl bu upload tarkibida yo‘q.</p></details>`;
  }
  function mapPanel() {
    return `<section class="s69-panel"><div class="s69-section-head"><div><span class="s69-eyebrow">SOURCE MAP</span><h2>84 kunlik Reading xaritasi va qo‘shimcha kitoblar</h2><p>Asosiy yo‘l o‘zgarmaydi: 1–61-kun — 61 Articles, 62–84-kun — National Geographic. 30-Day kitob qo‘shimcha challenge.</p></div><span class="s69-total">84 kun</span></div><div class="s69-map-stack">${articleMap()}${natgeoMap()}${challengeMap()}${cambridge10Map()}${cambridge18Map()}${barronsMap()}</div></section>`;
  }
  function officialStandards() {
    const list=(registry.official_sources||[]).map(x=>`<li><a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${esc(x.title || x.id.replaceAll('_',' '))} ↗</a><span>${esc(x.purpose)}</span></li>`).join('');
    return `<section class="s69-panel"><div class="s69-section-head"><div><span class="s69-eyebrow">OFFICIAL IELTS</span><h2>Rasmiy standartlar va namuna resurslar</h2><p>Format va baholash faktlari IELTS.org dan olinadi; tayyorlov kitoblari rasmiy imtihon standardi o‘rniga qo‘yilmaydi.</p></div></div><ul class="s69-official-list">${list}</ul></section>`;
  }
  function auditPanel() {
    const items=registry.corrections||[];
    return `<section class="s69-panel"><div class="s69-section-head"><div><span class="s69-eyebrow">AUDIT LOG</span><h2>Topilgan va tuzatilgan nomuvofiqliklar</h2><p>Registry avvalgi xato yozuvlarni yashirmaydi; har bir tuzatishning asosini ko‘rsatadi.</p></div><span class="s69-total">${items.length} tuzatish</span></div><div class="s69-correction-list">${items.map(x=>`<article><span class="s69-severity">${esc(x.severity)}</span><h3>${esc(x.id.replaceAll('_',' '))}</h3><p><b>Oldingi yozuv:</b> ${esc(x.old_claim)}</p><p><b>To‘g‘rilangan holat:</b> ${esc(x.corrected)}</p></article>`).join('')}</div><div class="s69-rights-note"><b>Huquq va maxfiylik:</b> PDF sahifalarini ochish uchun o‘zingizning qonuniy nusxangizni qurilmadan tanlang. Platforma faylni serverga yubormaydi. ZIP tarkibida kitob matni, savollar, answer key yoki skanlar ko‘chirilmagan.</div></section>`;
  }
  function render() {
    if (!registry) return `<section class="card"><h2>Resource Intelligence yuklanmoqda…</h2><p>Manba reyestri tekshirilmoqda.</p></section>`;
    const chips=FILTERS.map(f=>`<button type="button" class="s69-filter ${activeFilter===f?'is-active':''}" data-s69-filter="${esc(f)}" aria-pressed="${activeFilter===f}">${esc(f)}</button>`).join('');
    const cards=registry.resources.map(resourceCard).join('');
    return `<section class="s69-resource-page"><header class="s69-hero"><div><span class="s69-eyebrow">STAGE 69 · SOURCE AUDIT COMPLETE</span><h1>Resource Intelligence</h1><p>Yuklangan IELTS kitoblari, rasmiy IELTS havolalari va 84 kunlik manba xaritasining yagona katalogi. Savollar o‘ylab topilmaydi; sahifa lokatorlari ko‘rsatiladi.</p></div><div class="s69-hero-stats"><div><b>${registry.resources.length}</b><span>Manbalar</span></div><div><b>84</b><span>Asosiy kun</span></div><div><b>30</b><span>Qo‘shimcha passage</span></div></div></header>
      <section class="s69-panel"><div class="s69-section-head"><div><span class="s69-eyebrow">RESOURCE CATALOGUE</span><h2>Manba katalogi</h2><p>Skill bo‘yicha filtrlang yoki kitob nomi / fayl nomi bilan qidiring.</p></div></div><label class="s69-search-label" for="s69Search">Manba qidirish</label><input id="s69Search" class="s69-search" type="search" placeholder="Masalan: Barron's, 61 Articles, Task 1…" value="${esc(searchTerm)}"><div class="s69-filters" role="group" aria-label="Skill bo‘yicha filtr">${chips}</div><div class="s69-resource-grid" id="s69ResourceGrid">${cards}</div><p class="s69-empty" id="s69Empty" hidden>Bu filtr bo‘yicha manba topilmadi.</p></section>
      ${mapPanel()}${officialStandards()}${auditPanel()}<footer class="s69-footer"><b>Source integrity:</b> 61 Articles ichidagi maqola matnlari va lug‘at ZIPga ko‘chirilmagan; National Geographic glossariysi deb ko‘rsatilmagan; Barron’s audio track mavjud deb da’vo qilinmagan; Collins fayli kelgan deb ko‘rsatilmagan.</footer></section>`;
  }
  function applyFilter() {
    const cards=Array.from(document.querySelectorAll('[data-s69-card]'));
    let visible=0;
    cards.forEach(card=>{
      const matchSkill=activeFilter==='Barchasi'||(card.dataset.s69Skills||'').split('|').includes(activeFilter);
      const matchText=(card.dataset.s69Search||'').includes(searchTerm);
      const show=matchSkill&&matchText;
      card.hidden=!show;
      if(show)visible++;
    });
    const empty=document.getElementById('s69Empty'); if(empty)empty.hidden=visible>0;
    document.querySelectorAll('[data-s69-filter]').forEach(btn=>{const on=btn.dataset.s69Filter===activeFilter;btn.classList.toggle('is-active',on);btn.setAttribute('aria-pressed',String(on));});
  }
  function selectFile(id, file) {
    if (!file) return;
    const isPdf=file.type==='application/pdf'||file.name.toLowerCase().endsWith('.pdf');
    if(!isPdf){statusText(id,'Faqat PDF fayl tanlang.',true);return;}
    const prior=openedFiles.get(id); if(prior?.url)URL.revokeObjectURL(prior.url);
    const url=URL.createObjectURL(file);
    openedFiles.set(id,{url,name:file.name,size:file.size});
    statusText(id,`Tanlandi: ${file.name} · ${(file.size/1024/1024).toFixed(1)} MB. Fayl faqat shu brauzer sessiyasida.`,false);
  }
  function openPage(id,page) {
    const entry=openedFiles.get(id);
    if(!entry){statusText(id,'Avval PDF tanlang. Fayl serverga yuklanmaydi.',true);const input=document.querySelector(`[data-s69-file="${CSS.escape(id)}"]`);if(input)input.click();return;}
    const n=Math.max(1,Number(page)||1);
    const link=document.createElement('a'); link.href=`${entry.url}#page=${n}`; link.target='_blank'; link.rel='noopener noreferrer'; link.hidden=true; document.body.appendChild(link); link.click(); link.remove();
  }
  async function init() {
    const response=await fetch(DATA_URL,{cache:'no-cache',credentials:'same-origin'});
    if(!response.ok)throw new Error(`Stage 69 resource registry HTTP ${response.status}`);
    const data=await response.json();
    if(data.stage!==69||!Array.isArray(data.resources)||data.resources.length<10||data.reading_84_day_map?.length!==84||data.reading_61_articles?.length!==61||data.reading_30_day_challenge?.length!==30||data.national_geographic_sessions?.length!==23||data.barrons?.academic_tests?.length!==6)throw new Error('Stage 69 resource registry integrity check failed.');
    registry=data;
    document.addEventListener('click',event=>{
      const filter=event.target.closest('[data-s69-filter]');
      if(filter){activeFilter=filter.dataset.s69Filter;applyFilter();return;}
      const pick=event.target.closest('[data-s69-pick]');
      if(pick){document.querySelector(`[data-s69-file="${CSS.escape(pick.dataset.s69Pick)}"]`)?.click();return;}
      const open=event.target.closest('[data-s69-open]');
      if(open){event.preventDefault();openPage(open.dataset.s69Open,open.dataset.s69Page);}
    });
    document.addEventListener('change',event=>{const input=event.target.closest('[data-s69-file]');if(input){selectFile(input.dataset.s69File,input.files?.[0]);input.value='';}});
    document.addEventListener('input',event=>{if(event.target?.id==='s69Search'){searchTerm=event.target.value.trim().toLowerCase();applyFilter();}});
    global.addEventListener('beforeunload',()=>{openedFiles.forEach(x=>URL.revokeObjectURL(x.url));});
    global.__IELTS_BOOST_STAGE69_READY__=true;
    return {ready:true,resourceCount:data.resources.length,readingDays:data.reading_84_day_map.length,articles:data.reading_61_articles.length,challenge:data.reading_30_day_challenge.length,nationalGeographicSessions:data.national_geographic_sessions.length,barronsTests:data.barrons.academic_tests.length};
  }
  global.IELTSBoostStage69ResourceIntelligence=Object.freeze({version:VERSION,init,render,getRegistry:()=>registry,getStats:()=>registry?{resources:registry.resources.length,days:registry.reading_84_day_map.length}:null});
})(window, document);

  });
  registry.register("assets/js/stages/stage70-reading-intelligence.js", function stage4Factory_2() {
/* IELTS Boost Stage 70 · Reading Intelligence 2.0
 * Adds adaptive diagnosis, question-type strategy coaching, a learner-owned evidence ledger,
 * and a 60-minute practice clock. It never embeds publisher passages or answer keys.
 */
(function (global, document) {
  'use strict';
  const VERSION = '70.0.0-reading-intelligence';
  const CORE = global.__IELTS_BOOST_CORE__;
  const DATA_URL = './data/stage70-reading-intelligence.json';
  const ERROR_NAMES = {L:'Vocabulary in context',P:'Paraphrase recognition',T:'Evidence / distractors',V:'Timing / pace',F:'Question format',X:'Instructions / word limits'};
  const REPAIR = {
    L:{title:'Vocabulary in context',action:'Matn ichidagi so‘zning grammatik vazifasi va atrofidagi signalni top. Keyin collocation hamda o‘zing tuzgan misolni qayd et.'},
    P:{title:'Paraphrase recognition',action:'Uch ustunli zanjir tuz: savol g‘oyasi → matndagi parafraz → aniq paragraf/sahifa dalili.'},
    T:{title:'Evidence discipline',action:'Har bir claimni supported / contradicted / not stated guruhidan biriga joyla. Faqat tanish so‘zga qarab variant tanlama.'},
    V:{title:'Timing and pace',action:'Avval tez gist ol, so‘ng kalit ma’lumotni scan qil, faqat dalil kerak bo‘lgan joyni chuqur o‘qi.'},
    F:{title:'Question format',action:'Boshlashdan oldin savol turini nomla va uning qoidalarini tekshir: tartib, qayta ishlatish, variantlar soni va javob shakli.'},
    X:{title:'Instructions and word limit',action:'Javobni topishdan oldin word limitni belgilab ol va oxirida so‘z sonini qayta tekshir.'}
  };
  let registry = null;
  let initialized = false;
  let observer = null;
  let clockRemaining = 3600;
  let clockStatus = 'idle';
  let clockInterval = null;

  function esc(value) { return String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch])); }
  function dayNow() { return Math.max(1, Math.min(84, Number(CORE?.getDay?.()) || 1)); }
  function snapshot() { return CORE?.getStateSnapshot?.() || {}; }
  function dayState(day = dayNow()) { return snapshot().stage70Reading?.[String(day)] || {}; }
  function writeDay(day, patcher) {
    if (!CORE?.updateState) return false;
    CORE.updateState(state => {
      state.stage70Reading = state.stage70Reading || {};
      const k = String(day);
      const current = state.stage70Reading[k] || {};
      patcher(current);
      current.updatedAt = new Date().toISOString();
      state.stage70Reading[k] = current;
    }, false);
    return true;
  }
  function getType(id) { return registry?.question_types?.find(x => x.id === id) || registry?.question_types?.[0] || null; }
  function renderTypeDetail(type) {
    if (!type) return '<p class="muted small">Strategy data unavailable.</p>';
    return `<div class="s70-type-detail"><div class="s70-type-meta"><span class="s70-chip">${esc(type.skill)}</span><span class="s70-chip">Type ${type.number} / 11</span></div>
      <ol>${type.steps.map(x => `<li>${esc(x)}</li>`).join('')}</ol>
      <div class="s70-warning"><b>Common trap:</b> ${esc(type.trap)}</div>
      <p class="s70-proof"><b>Evidence check:</b> ${esc(type.proof)}</p>
      <p class="muted tiny">${esc(type.official_note)}</p></div>`;
  }
  function getProfile() {
    const state = snapshot();
    const reading = state.stage65Reading || {};
    const own = state.stage70Reading || {};
    const errorCounts = {L:0,P:0,T:0,V:0,F:0,X:0};
    Object.values(reading).forEach(session => (session.loggedErrors || []).forEach(err => { if (errorCounts[err.code] !== undefined) errorCounts[err.code] += Number(err.count || 1); }));
    let evidenceCount = 0, wrong = 0, unsure = 0;
    Object.values(own).forEach(session => (session.evidence || []).forEach(item => {
      evidenceCount++;
      if (item.outcome === 'incorrect') wrong++;
      if (item.outcome === 'unsure') unsure++;
    }));
    const ratings = {};
    (registry?.skill_ratings || []).forEach(item => {
      const vals = Object.values(own).map(x => Number(x.ratings?.[item.id])).filter(x => Number.isFinite(x) && x >= 1 && x <= 5);
      if (vals.length) ratings[item.id] = Math.round((vals.reduce((a,b)=>a+b,0)/vals.length)*10)/10;
    });
    const pressure = {L:errorCounts.L*2, P:errorCounts.P*2, T:errorCounts.T*2+wrong+unsure, V:errorCounts.V*2, F:errorCounts.F*2, X:errorCounts.X*2};
    (registry?.skill_ratings || []).forEach(item => {
      if (ratings[item.id] !== undefined) pressure[item.maps_to] += Math.max(0, 5-ratings[item.id]);
    });
    const priorities = Object.keys(pressure).sort((a,b)=>pressure[b]-pressure[a]).filter(k=>pressure[k]>0).slice(0,3);
    const completed = Object.values(reading).filter(x=>x.saved).length;
    return {errorCounts,evidenceCount,wrong,unsure,ratings,pressure,priorities,completed};
  }
  function renderDiagnosis(day, session, profile) {
    const priority = profile.priorities.length ? profile.priorities : ['P','T'];
    const items = priority.slice(0,2).map(code=>`<article class="s70-repair-card"><span class="s70-repair-code">${code}</span><div><b>${esc(REPAIR[code].title)}</b><p>${esc(REPAIR[code].action)}</p></div></article>`).join('');
    const ratingRows = registry.skill_ratings.map(item=>`<label class="s70-rating-row"><span><b>${esc(item.uzbek)}</b><small>${esc(item.label)}</small></span><select class="input" data-s70-rating="${esc(item.id)}" aria-label="${esc(item.label)}">${[1,2,3,4,5].map(n=>`<option value="${n}" ${Number(session.ratings?.[item.id]||3)===n?'selected':''}>${n} / 5</option>`).join('')}</select></label>`).join('');
    return `<section class="s70-card s70-diagnosis"><div class="s70-section-head"><div><span class="s70-kicker">ADAPTIVE READING PROFILE</span><h3>Reading weakness map</h3><p class="muted small">Stage 65 xatolari, dalil jurnalidagi natijalar va o‘zing bergan baholar asosida.</p></div><span class="s70-chip">Day ${day}</span></div>
      <div class="s70-stat-grid"><div><b>${profile.completed}/84</b><small>saved Reading days</small></div><div><b>${profile.evidenceCount}</b><small>evidence records</small></div><div><b>${Object.values(profile.errorCounts).reduce((a,b)=>a+b,0)}</b><small>logged Reading errors</small></div><div><b>${profile.wrong+profile.unsure}</b><small>review-needed evidence</small></div></div>
      <div class="s70-repair-list">${items}</div>
      <details class="s70-rating-details"><summary>Skill self-check (1 = weak, 5 = confident)</summary><div class="s70-rating-grid">${ratingRows}</div><button class="btn outline small" type="button" data-s70-action="save-ratings">Save my calibration</button><p class="muted tiny" data-s70-rating-status aria-live="polite">Saved per day; recommendations update from all saved Reading sessions.</p></details>
      <p class="s70-footnote">Bu ichki o‘quv diagnostikasi. U IELTS band score yoki rasmiy natijani hisoblamaydi.</p>
    </section>`;
  }
  function renderEvidence(session) {
    const types = registry.question_types.map(x=>`<option value="${esc(x.id)}">${esc(x.name)}</option>`).join('');
    const rows = (session.evidence || []).slice().reverse().slice(0,12).map(item=>`<article class="s70-evidence-row"><div class="s70-evidence-top"><b>${esc(item.question || 'Unlabelled item')}</b><span class="s70-outcome ${esc(item.outcome)}">${item.outcome==='confirmed'?'Confirmed':item.outcome==='incorrect'?'Needs repair':'Uncertain'}</span></div><p><b>Type:</b> ${esc(getType(item.type)?.name || item.type)} · <b>Evidence:</b> ${esc(item.location)}</p><p><b>Paraphrase link:</b> ${esc(item.paraphrase)}</p><p><b>Reasoning:</b> ${esc(item.reasoning)}</p><small>Confidence ${item.confidence}/5 · ${esc(new Date(item.at).toLocaleDateString())}</small><button class="btn text small" type="button" data-s70-action="delete-evidence" data-s70-id="${esc(item.id)}">Remove record</button></article>`).join('');
    return `<section class="s70-card s70-evidence"><div class="s70-section-head"><div><span class="s70-kicker">LEARNER-OWNED DATA</span><h3>Evidence & paraphrase ledger</h3><p class="muted small">Har bir javobni matndagi dalil bilan isbotla. Savol matnini ko‘chirish shart emas; o‘zingning qisqa qayding yetarli.</p></div><span class="s70-chip">Local progress</span></div>
      <div class="s70-evidence-form"><label class="field"><span class="label">Question reference</span><input class="input" maxlength="40" data-s70-evidence="question" placeholder="e.g. Q4 / paragraph B"></label>
      <label class="field"><span class="label">Question type</span><select class="input" data-s70-evidence="type">${types}</select></label>
      <label class="field"><span class="label">Evidence location</span><input class="input" maxlength="140" data-s70-evidence="location" placeholder="Paragraph / PDF page / line cue"></label>
      <label class="field"><span class="label">Question idea → text paraphrase</span><textarea class="textarea" rows="2" maxlength="500" data-s70-evidence="paraphrase" placeholder="Write the meaning link in your own words"></textarea></label>
      <label class="field"><span class="label">Why does the evidence support / contradict the answer?</span><textarea class="textarea" rows="2" maxlength="500" data-s70-evidence="reasoning" placeholder="Explain the logic; for NG, note what the text does not establish"></textarea></label>
      <div class="s70-evidence-controls"><label class="field"><span class="label">Self-check outcome</span><select class="input" data-s70-evidence="outcome"><option value="confirmed">Confirmed against source answer key</option><option value="incorrect">Incorrect — repair needed</option><option value="unsure">Not sure yet</option></select></label><label class="field"><span class="label">Confidence</span><select class="input" data-s70-evidence="confidence">${[1,2,3,4,5].map(n=>`<option value="${n}" ${n===3?'selected':''}>${n} / 5</option>`).join('')}</select></label><button class="btn primary" type="button" data-s70-action="add-evidence">Add evidence record</button></div>
      <p class="muted tiny" data-s70-evidence-status aria-live="polite">Evidence stays in your local study progress. Source passages and publisher answer keys are not copied.</p>
      <div class="s70-evidence-list">${rows || '<p class="s70-empty">Hozircha dalil qaydi yo‘q. Birinchi javobingni matn bilan asoslab yoz.</p>'}</div>
    </section>`;
  }
  function clockText(total) { const n=Math.max(0,Math.floor(total));return `${String(Math.floor(n/60)).padStart(2,'0')}:${String(n%60).padStart(2,'0')}`; }
  function renderClock() {
    return `<section class="s70-card s70-clock"><div class="s70-section-head"><div><span class="s70-kicker">EXAM-PACING PRACTICE</span><h3>60-minute Reading clock</h3><p class="muted small">Academic Reading formatiga mos mashq taymeri: 60 daqiqa. Bu rasmiy test oynasi emas.</p></div><span class="s70-chip">40 questions · 3 sections</span></div>
      <div class="s70-clock-display" data-s70-clock-value aria-live="off">${clockText(clockRemaining)}</div><div class="s70-clock-track"><span data-s70-clock-bar style="width:100%"></span></div><div class="s70-clock-actions"><button class="btn primary" type="button" data-s70-clock="start">Start</button><button class="btn outline" type="button" data-s70-clock="pause">Pause</button><button class="btn outline" type="button" data-s70-clock="reset">Reset</button></div><p class="muted tiny" data-s70-clock-status role="status">${clockStatus==='running'?'Timer is running':clockStatus==='done'?'Time is up. Review your evidence.':'Start when you begin a full timed practice.'}</p>
      <div class="s70-pace-guide"><span><b>Before</b> Read all instructions.</span><span><b>During</b> Record question references, not copied text.</span><span><b>After</b> Review every uncertain answer.</span></div>
    </section>`;
  }
  function renderPlaybook(session) {
    const selected = getType(session.strategyType) || getType('multiple_choice');
    const options = registry.question_types.map(x=>`<option value="${esc(x.id)}" ${x.id===selected.id?'selected':''}>${x.number}. ${esc(x.name)}</option>`).join('');
    return `<section class="s70-card s70-playbook"><div class="s70-section-head"><div><span class="s70-kicker">QUESTION-TYPE PLAYBOOK</span><h3>Choose the task, use its method</h3><p class="muted small">11 ta rasmiy savol turi. Har birida boshqa ko‘nikma va boshqa xato xavfi bor.</p></div><span class="s70-chip">11 task types</span></div>
      <label class="field"><span class="label">Question type</span><select class="input" data-s70-strategy-type>${options}</select></label><div data-s70-type-detail>${renderTypeDetail(selected)}</div>
    </section>`;
  }
  function renderPanel(day) {
    const session = dayState(day), profile = getProfile();
    return `<section class="card s70-reading-intelligence" data-s70-panel data-day="${day}"><div class="s70-hero"><div><span class="s70-kicker">STAGE 70 · READING INTELLIGENCE 2.0</span><h2>Read with evidence. Improve with data.</h2><p>Stage 65 dagi manba mashg‘ulotlari endi savol turi, dalil sifati va shaxsiy zaiflik xaritasi bilan bog‘lanadi.</p></div><div class="s70-hero-mark">70</div></div>
      ${renderDiagnosis(day,session,profile)}${renderPlaybook(session)}${renderEvidence(session)}${renderClock()}
      <section class="s70-card s70-cycle"><div class="s70-section-head"><div><span class="s70-kicker">REPEATABLE READING CYCLE</span><h3>Preview → Locate → Prove → Review</h3><p class="muted small">Har bir 61 Articles yoki National Geographic sessiyasida shu siklni qo‘llang.</p></div></div><div class="s70-cycle-grid">${registry.study_cycle.map(x=>`<article><span>${x.step}</span><div><b>${esc(x.title)} · ${esc(x.minutes)} min</b><p>${esc(x.action)}</p></div></article>`).join('')}</div></section>
      <p class="s70-policy">Copyright-safe: bu bosqich yangi strategiyalar va shaxsiy qayd vositalarini qo‘shadi. Kitoblarning passage, savol matnlari va answer key’lari ZIPga kiritilmaydi.</p>
    </section>`;
  }
  function mount() {
    if (!initialized || !registry || CORE?.getPage?.() !== 'reading') return false;
    const anchor = document.querySelector('#app [data-s65-panel]');
    if (!anchor) return false;
    const day = dayNow();
    let existing = document.querySelector('#app [data-s70-panel]');
    if (existing && Number(existing.dataset.day) === day) return true;
    if (existing) existing.remove();
    anchor.insertAdjacentHTML('afterend', renderPanel(day));
    return true;
  }
  function rerender() {
    const current = document.querySelector('#app [data-s70-panel]');
    if (!current) return mount();
    const day = dayNow();
    current.outerHTML = renderPanel(day);
  }
  function readForm(panel, key) { return panel.querySelector(`[data-s70-evidence="${key}"]`)?.value?.trim() || ''; }
  function addEvidence(panel) {
    const row = {id:`s70-${dayNow()}-${Date.now()}`,question:readForm(panel,'question'),type:readForm(panel,'type'),location:readForm(panel,'location'),paraphrase:readForm(panel,'paraphrase'),reasoning:readForm(panel,'reasoning'),outcome:readForm(panel,'outcome')||'unsure',confidence:Math.max(1,Math.min(5,Number(readForm(panel,'confidence'))||3)),at:new Date().toISOString()};
    const status = panel.querySelector('[data-s70-evidence-status]');
    if (row.question.length < 2 || row.location.length < 3 || row.paraphrase.length < 5 || row.reasoning.length < 5) {
      if (status) status.textContent = 'Question reference, evidence location, paraphrase link va reasoning maydonlarini to‘ldir.';
      return false;
    }
    writeDay(dayNow(), session => {session.evidence = Array.isArray(session.evidence) ? session.evidence : []; if (session.evidence.length >= 100) session.evidence.shift(); session.evidence.push(row);});
    return true;
  }
  function onClick(event) {
    const clockBtn = event.target.closest?.('[data-s70-clock]');
    if (clockBtn) {
      const action = clockBtn.dataset.s70Clock;
      if (action === 'start' && clockStatus !== 'running' && clockRemaining > 0) {
        clockStatus = 'running';
        clearInterval(clockInterval);
        clockInterval = setInterval(() => {clockRemaining=Math.max(0,clockRemaining-1);updateClock();if(clockRemaining===0){clearInterval(clockInterval);clockInterval=null;clockStatus='done';updateClock();}},1000);
      } else if (action === 'pause') { clearInterval(clockInterval);clockInterval=null;if(clockRemaining>0)clockStatus='paused'; }
      else if (action === 'reset') { clearInterval(clockInterval);clockInterval=null;clockRemaining=3600;clockStatus='idle'; }
      updateClock();return;
    }
    const button = event.target.closest?.('[data-s70-action]');
    if (!button) return;
    const panel = button.closest('[data-s70-panel]'); if (!panel) return;
    const action = button.dataset.s70Action;
    if (action === 'add-evidence') { if (addEvidence(panel)) rerender(); return; }
    if (action === 'delete-evidence') {
      const id = button.dataset.s70Id;
      writeDay(dayNow(), session => {session.evidence=(session.evidence||[]).filter(x=>x.id!==id);});
      rerender();return;
    }
    if (action === 'save-ratings') {
      const ratings={}; panel.querySelectorAll('[data-s70-rating]').forEach(n=>{ratings[n.dataset.s70Rating]=Math.max(1,Math.min(5,Number(n.value)||3));});
      writeDay(dayNow(),session=>{session.ratings={...(session.ratings||{}),...ratings};session.calibratedAt=new Date().toISOString();});
      const s=panel.querySelector('[data-s70-rating-status]');if(s)s.textContent='Calibration saved. Reading weakness recommendations have been refreshed.';
      rerender();return;
    }
  }
  function onChange(event) {
    const select = event.target;
    if (select.matches?.('[data-s70-strategy-type]')) {
      const type = getType(select.value); const panel=select.closest('[data-s70-panel]');
      if(type && panel){writeDay(dayNow(),session=>{session.strategyType=type.id;});const host=panel.querySelector('[data-s70-type-detail]');if(host)host.innerHTML=renderTypeDetail(type);}
    }
  }
  function updateClock() {
    const panel=document.querySelector('#app [data-s70-panel]');if(!panel)return;
    const value=panel.querySelector('[data-s70-clock-value]');if(value)value.textContent=clockText(clockRemaining);
    const bar=panel.querySelector('[data-s70-clock-bar]');if(bar)bar.style.width=`${Math.max(0,Math.min(100,clockRemaining/3600*100))}%`;
    const status=panel.querySelector('[data-s70-clock-status]');if(status)status.textContent=clockStatus==='running'?'Timer is running':clockStatus==='paused'?'Timer paused':clockStatus==='done'?'Time is up. Review your evidence.':'Start when you begin a full timed practice.';
  }
  async function loadRegistry() {
    const response = await fetch(DATA_URL,{cache:'no-cache',credentials:'same-origin'});
    if(!response.ok)throw new Error(`Stage 70 data: HTTP ${response.status}`);
    const data=await response.json();
    if(data.schema_version!==1 || data.stage!==70 || data.question_types?.length!==11 || data.skill_ratings?.length!==6) throw new Error('Stage 70 Reading Intelligence data schema is invalid.');
    registry=data;return data;
  }
  async function init() {
    if(initialized)return {ready:true,questionTypes:registry?.question_types?.length||11};
    if(!CORE?.updateState || !CORE?.getStateSnapshot || !CORE?.getPage) throw new Error('Stage 70 requires Reading state APIs.');
    await loadRegistry();
    initialized=true;
    document.addEventListener('click',onClick);
    document.addEventListener('change',onChange);
    observer=new MutationObserver(()=>{if(CORE.getPage()==='reading')mount();});
    const app=document.getElementById('app');if(app)observer.observe(app,{childList:true,subtree:true});
    global.addEventListener('ielts-boost:day-change',mount);
    global.addEventListener('pagehide',()=>{clearInterval(clockInterval);clockInterval=null;});
    mount();
    return {ready:true,questionTypes:registry.question_types.length,adaptiveMetrics:6,evidenceLedger:true,practiceClockMinutes:60};
  }
  global.IELTSBoostStage70Reading = Object.freeze({version:VERSION,init,getProfile,renderPanel,getQuestionType:getType,clockText});
})(window,document);

  });
  registry.register("assets/js/stages/stage71-listening-intelligence.js", function stage4Factory_3() {
/* IELTS Boost Stage 71 · Listening Authentic Intelligence 2.0
 * Adds official-format guidance, task-specific strategy coaching, an adaptive review log,
 * and an evidence-labelled 84-day audio index on top of Stage 60. Bundled audio remains
 * original synthetic-voice practice material, never presented as official IELTS audio.
 */
(function (global, document) {
  'use strict';
  const VERSION = '71.0.0-listening-intelligence';
  const CORE = global.__IELTS_BOOST_CORE__;
  const DATA_URL = './data/stage71-listening-intelligence.json';
  const MAX_REVIEWS = 500;
  const ERROR_LABELS = {
    paraphrase:'Paraphrase missed', distractor:'Distractor / correction', number_name:'Numbers / names / spelling',
    word_form:'Word form / plural / ending', connected_speech:'Connected speech / reduced sounds',
    accent:'Accent / unfamiliar pronunciation', attention:'Attention / next-question tracking',
    memory:'Working memory / note-taking', other:'Other / not yet identified'
  };
  const ERROR_BRIDGE = {
    'number-name':'number_name', 'word-form':'word_form', 'connected-speech':'connected_speech',
    'paraphrase':'paraphrase', 'distractor':'distractor', 'accent':'accent', 'attention':'attention', 'memory':'memory', other:'other'
  };
  let registry = null;
  let initialized = false;
  let observer = null;
  let overlay = null;
  let opened = false;
  let lastTrigger = null;
  let activeTab = 'overview';
  let selectedType = 'multiple_choice';
  let trackSearch = '';

  const $ = (selector, root=document) => root.querySelector(selector);
  const $$ = (selector, root=document) => Array.from(root.querySelectorAll(selector));
  const esc = value => String(value == null ? '' : value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const clamp = (value, min, max) => Math.max(min, Math.min(max, Number(value) || 0));
  const uid = () => `s71-${Date.now().toString(36)}-${global.crypto?.randomUUID?.() || Math.random().toString(36).slice(2,10)}`;
  const dateLabel = value => { const date = new Date(value); return Number.isNaN(date.getTime()) ? 'Date unavailable' : date.toLocaleString(); };

  function snapshot() { return CORE?.getStateSnapshot?.() || {}; }
  function savedState() {
    const state = snapshot().stage71Listening || {};
    return {
      reviews: Array.isArray(state.reviews) ? state.reviews.filter(x => x && typeof x === 'object').slice(-MAX_REVIEWS) : [],
      createdAt: state.createdAt || null,
      updatedAt: state.updatedAt || null
    };
  }
  function writeState(mutator) {
    if (!CORE?.updateState) return false;
    CORE.updateState(state => {
      if (!state.stage71Listening || typeof state.stage71Listening !== 'object') state.stage71Listening = {reviews:[], createdAt:new Date().toISOString()};
      if (!Array.isArray(state.stage71Listening.reviews)) state.stage71Listening.reviews = [];
      mutator(state.stage71Listening);
      state.stage71Listening.reviews = state.stage71Listening.reviews.slice(-MAX_REVIEWS);
      state.stage71Listening.updatedAt = new Date().toISOString();
    }, false);
    return true;
  }
  function listeningState() {
    try { return global.IELTSBoostStage60?.getState?.() || {}; }
    catch (error) { console.warn('Stage 71 could not read Stage 60 state:', error); return {}; }
  }
  function getType(id) { return registry?.question_types?.find(item => item.id === id) || registry?.question_types?.[0] || null; }
  function getTrack(day) { return registry?.track_index?.find(item => Number(item.day) === Number(day)) || null; }

  function getProfile() {
    const s60 = listeningState();
    const stage = savedState();
    const attempts = Array.isArray(s60.attempts) ? s60.attempts : [];
    const dictations = Array.isArray(s60.dictations) ? s60.dictations : [];
    const errors = Array.isArray(s60.errors) ? s60.errors : [];
    const reviews = stage.reviews;
    const validAttempts = attempts.filter(x => Number.isFinite(Number(x.accuracyPct)) && Number.isFinite(Number(x.totalMarks)) && Number(x.totalMarks) > 0);
    const rawMarks = validAttempts.reduce((sum, item) => sum + Number(item.correctMarks || 0), 0);
    const maxMarks = validAttempts.reduce((sum, item) => sum + Number(item.totalMarks || 0), 0);
    const rawAccuracy = maxMarks ? Math.round(rawMarks / maxMarks * 1000) / 10 : null;
    const werRows = dictations.filter(x => Number.isFinite(Number(x.werRate)));
    const meanWer = werRows.length ? Math.round(werRows.reduce((sum,x)=>sum+Number(x.werRate),0) / werRows.length * 1000) / 1000 : null;
    const errorCounts = {};
    errors.forEach(item => {
      const key = ERROR_BRIDGE[item.kind] || 'other';
      errorCounts[key] = (errorCounts[key] || 0) + 1;
    });
    const typeStats = {};
    registry.question_types.forEach(type => { typeStats[type.id] = {id:type.id,name:type.name,logged:0,incorrect:0,unsure:0,correct:0,confidenceTotal:0,confidenceCount:0,pressure:0}; });
    reviews.forEach(item => {
      const row = typeStats[item.questionTypeId];
      if (!row) return;
      row.logged++;
      if (item.outcome === 'incorrect') { row.incorrect++; row.pressure += 3; }
      else if (item.outcome === 'unsure') { row.unsure++; row.pressure += 1.6; }
      else if (item.outcome === 'correct') row.correct++;
      if (Number.isFinite(Number(item.confidence))) { row.confidenceTotal += Number(item.confidence); row.confidenceCount++; row.pressure += Math.max(0, 3 - Number(item.confidence)) * 0.25; }
      if (item.errorId && item.errorId !== 'none') row.pressure += item.errorId === 'distractor' || item.errorId === 'paraphrase' ? 1.2 : 0.75;
    });
    const errorPriority = Object.entries(errorCounts).sort((a,b)=>b[1]-a[1]).slice(0,3);
    const typePriority = Object.values(typeStats).sort((a,b)=>b.pressure-a.pressure || b.logged-a.logged).filter(x=>x.pressure>0).slice(0,3);
    const imported = (Array.isArray(s60.items) ? s60.items : []).filter(x => x && x.accent && !/synthetic|unknown/i.test(String(x.accent)));
    const labelledAccents = [...new Set(imported.map(x=>String(x.accent).trim()).filter(Boolean))];
    return {
      attempts:attempts.length, scoredAttempts:validAttempts.length, rawMarks, maxMarks, rawAccuracy,
      dictations:dictations.length, meanWer, errors:errors.length, errorCounts, errorPriority,
      reviews:reviews.length, typeStats, typePriority, labelledImportedAudio:imported.length,
      labelledAccents, recentReviews:reviews.slice(-6).reverse(), recentAttempts:attempts.slice(-5).reverse()
    };
  }
  function buildRecommendations(profile=getProfile()) {
    const primary = profile.typePriority[0];
    const nextType = getType(primary?.id || 'multiple_choice');
    const error = profile.errorPriority[0];
    const repair = registry.error_categories.find(x => x.id === error?.[0]) || registry.error_categories.find(x => x.id === 'paraphrase');
    const actions = [
      {title:`${nextType.name} bo‘yicha target drill`,detail:nextType.steps[0],typeId:nextType.id},
      {title:repair.label,detail:repair.repair,errorId:repair.id},
      {title:'One-play + transcript review',detail:'Avval Stage 60’da Strict one-play mode bilan tingla; audio tugagach transcriptni ochib, xato joyini dalil bilan tekshir.'}
    ];
    return {primaryType:nextType,primaryError:repair,actions};
  }
  function recordReview(input) {
    const type = getType(input?.questionTypeId);
    const outcome = ['correct','incorrect','unsure'].includes(input?.outcome) ? input.outcome : '';
    const errorId = String(input?.errorId || 'none');
    const confidence = clamp(input?.confidence,1,5);
    const note = String(input?.note || '').trim().slice(0,240);
    const day = Number(input?.day || 0);
    if (!type || !outcome) throw new Error('Savol turi va natijani tanlang.');
    if (!['none',...Object.keys(ERROR_LABELS)].includes(errorId)) throw new Error('Xato turi noto‘g‘ri.');
    if (day && (!Number.isInteger(day) || day < 1 || day > 84)) throw new Error('Kun 1–84 oralig‘ida bo‘lishi kerak.');
    const row = {id:uid(),questionTypeId:type.id,outcome,errorId,confidence,note,day:day||null,createdAt:new Date().toISOString()};
    const ok = writeState(state => { state.reviews.push(row); });
    if (!ok) throw new Error('Local progress storage mavjud emas. Natija saqlanmadi.');
    return row;
  }
  function formatDuration(seconds) {
    const n = Math.max(0,Number(seconds)||0);
    return `${Math.floor(n/60)}m ${Math.round(n%60)}s`;
  }
  function renderOfficialFormat() {
    return `<section class="s71-section"><div class="s71-section-head"><div><span class="s71-kicker">OFFICIAL IELTS LISTENING BLUEPRINT</span><h3>4 parts · 40 questions · approximately 30 minutes</h3><p>Rasmiy format. Kundalik IELTS Boost mashqlari bilan tenglashtirilmaydi.</p></div><span class="s71-pill">IELTS format</span></div>
      <div class="s71-parts">${registry.official_test_format.parts.map(item=>`<article class="s71-part"><span>PART ${item.part}</span><b>${esc(item.context)}</b><small>${esc(item.speakers)}</small><p>${esc(item.focus)}</p></article>`).join('')}</div>
      <div class="s71-note"><b>Exam rules:</b> recordings are played once · questions follow the recording order · 1 mark per correct answer · British, Australian, New Zealand and North American accents may be used.</div>
      <p class="s71-source-note">Test kuni qog‘oz/kompyuter topshirish turi va markaz ko‘rsatmalariga qarab yakuniy review/transfer ko‘rsatmalarini o‘zing tekshir.</p></section>`;
  }
  function renderMetric(value,label,sub='') { return `<article class="s71-metric"><b>${esc(value)}</b><span>${esc(label)}</span>${sub?`<small>${esc(sub)}</small>`:''}</article>`; }
  function renderOverview() {
    const p=getProfile(),r=buildRecommendations(p),track=registry.track_index;
    const totalSeconds=track.reduce((sum,x)=>sum+(Number(x.duration_seconds)||0),0);
    const average= p.rawAccuracy == null ? '—' : `${p.rawAccuracy}%`;
    const priority = p.typePriority.length ? p.typePriority.map(x=>`<div class="s71-priority"><span>${esc(x.name)}</span><b>${x.incorrect} incorrect · ${x.unsure} unsure</b></div>`).join('') : '<p class="s71-muted">Hali savol turi bo‘yicha alohida review kiritilmagan. Natijadan keyin “Review log” orqali qaysi task turida qiynalganingni belgila.</p>';
    const errors = p.errorPriority.length ? p.errorPriority.map(([id,count])=>`<div class="s71-priority"><span>${esc(ERROR_LABELS[id]||id)}</span><b>${count} logged</b></div>`).join('') : '<p class="s71-muted">Stage 60 error log hozircha bo‘sh.</p>';
    return `<section class="s71-hero"><div><span class="s71-kicker">STAGE 71 · LISTENING INTELLIGENCE 2.0</span><h2>Tinglaganingni tahlil qil. Zaif joyni aniqlab, keyingi urinishni maqsadli qil.</h2><p>Stage 60 player, dictation va error history ma’lumotlari hamda sen kiritgan task review’lar asosida.</p><div class="s71-actions"><button type="button" class="s71-btn primary" data-s71-tab="review">+ Review natijasini qayd et</button><button type="button" class="s71-btn" data-s71-tab="strategies">Task strategies</button></div></div><div class="s71-hero-stat"><strong>${track.length}</strong><span>original practice tracks</span><small>${registry.track_policy.bundled_question_count} savol · ${formatDuration(totalSeconds)} audio</small></div></section>
      <section class="s71-metrics">${renderMetric(p.attempts,'Quiz attempts','Stage 60')} ${renderMetric(average,'Raw practice accuracy','Band score emas')} ${renderMetric(p.errors,'Logged listening errors','Stage 60')} ${renderMetric(p.reviews,'Task-type reviews','Stage 71')} ${renderMetric(p.dictations,'Dictation checks',p.meanWer==null?'WER: —':`Mean WER ${Math.round(p.meanWer*100)}%`)}</section>
      <section class="s71-grid two"><article class="s71-card"><div class="s71-card-head"><div><span class="s71-kicker">ADAPTIVE PRIORITIES</span><h3>Hozir ko‘proq mashq qilish kerak bo‘lgan yo‘nalishlar</h3></div></div>${priority}<button type="button" class="s71-btn small" data-s71-tab="review">Review log’ni to‘ldirish ↗</button></article><article class="s71-card"><span class="s71-kicker">ERROR REPAIR</span><h3>Takrorlanayotgan xatolar</h3>${errors}<button type="button" class="s71-btn small" data-s71-action="open-listening">Stage 60 Error Intelligence ↗</button></article></section>
      <section class="s71-card"><div class="s71-card-head"><div><span class="s71-kicker">NEXT BEST ACTION</span><h3>${esc(r.actions[0].title)}</h3></div><span class="s71-pill">Adaptive suggestion</span></div><p>${esc(r.actions[0].detail)}</p><div class="s71-actions"><button type="button" class="s71-btn primary" data-s71-tab="strategies" data-s71-type="${esc(r.actions[0].typeId)}">Ushbu strategiyani ochish</button><button type="button" class="s71-btn" data-s71-tab="tracks">84-day track map</button></div></section>
      ${renderOfficialFormat()}
      <section class="s71-disclaimer"><b>Audio authenticity haqida:</b> 84 ta bundled MP3 — IELTS Boost original synthetic-voice mashqlari. Ular rasmiy IELTS yozuvlari yoki tabiiy aksentlar namunasini anglatmaydi. Tabiiy aksent uchun ruxsatli va aksenti tekshirilgan tashqi audio manbadan foydalan.</section>`;
  }
  function renderTypeDetail(type) {
    if (!type) return '<p class="s71-muted">Strategy data topilmadi.</p>';
    return `<article class="s71-strategy-detail"><div class="s71-card-head"><div><span class="s71-kicker">TASK PLAYBOOK · ${esc(type.group)}</span><h3>${esc(type.name)}</h3></div><span class="s71-pill">Official task type</span></div><ol>${type.steps.map(step=>`<li>${esc(step)}</li>`).join('')}</ol><div class="s71-trap"><b>Common trap:</b> ${esc(type.trap)}</div><div class="s71-proof"><b>Quality check:</b> ${esc(type.proof)}</div></article>`;
  }
  function renderStrategies() {
    const type = getType(selectedType);
    return `<section class="s71-section-head"><div><span class="s71-kicker">10 OFFICIAL QUESTION TYPES</span><h2>Question-type strategy playbook</h2><p>Har bir savol turi uchun oldindan tayyorgarlik, tinglash paytidagi harakat va yakuniy tekshiruv.</p></div></section>
      <div class="s71-strategy-layout"><nav class="s71-type-list" aria-label="Listening question types">${registry.question_types.map(item=>`<button type="button" data-s71-type="${esc(item.id)}" class="${selectedType===item.id?'active':''}" aria-pressed="${selectedType===item.id}"><span>${String(registry.question_types.indexOf(item)+1).padStart(2,'0')}</span>${esc(item.name)}</button>`).join('')}</nav>${renderTypeDetail(type)}</div>
      <section class="s71-card"><span class="s71-kicker">CROSS-CUTTING SKILLS</span><h3>IELTS Listening’da task turidan tashqari nazorat qilinadigan ko‘nikmalar</h3><div class="s71-skill-grid">${registry.cross_cutting_skills.map(x=>`<article><b>${esc(x.label)}</b><p>${esc(x.look_for)}</p></article>`).join('')}</div></section>`;
  }
  function renderRecentReviews() {
    const rows=savedState().reviews.slice().reverse().slice(0,8);
    if(!rows.length)return '<div class="s71-empty">Review hali kiritilmagan. Stage 60’dagi quiz yoki practice’dan keyin o‘zing kuzatgan natijani shu yerda qayd et.</div>';
    return `<div class="s71-history">${rows.map(row=>`<article><div><b>${esc(getType(row.questionTypeId)?.name||'Unknown task')}</b><small>${dateLabel(row.createdAt)} · ${row.day?`Day ${row.day} · `:''}${esc(row.errorId==='none'?'No error selected':ERROR_LABELS[row.errorId]||row.errorId)}</small></div><span class="s71-outcome ${esc(row.outcome)}">${row.outcome==='correct'?'Correct':row.outcome==='incorrect'?'Incorrect':'Unsure'}</span></article>${row.note?`<p class="s71-review-note">${esc(row.note)}</p>`:''}`).join('')}</div>`;
  }
  function renderReview() {
    const p=getProfile();
    return `<section class="s71-section-head"><div><span class="s71-kicker">MANUAL EVIDENCE LOG</span><h2>Practice review</h2><p>Stage 60 umumiy natijani saqlaydi. Bu qo‘shimcha jurnal esa aynan qaysi savol turida xato bo‘lganini faqat sen belgilaganingda qayd qiladi — avtomatik taxmin qilmaydi.</p></div></section>
      <div class="s71-grid two"><form class="s71-card s71-form" data-s71-review-form><label>Question type<select name="questionTypeId" required>${registry.question_types.map(x=>`<option value="${esc(x.id)}" ${selectedType===x.id?'selected':''}>${esc(x.name)}</option>`).join('')}</select></label><label>Natija<select name="outcome" required><option value="incorrect">Incorrect — xato</option><option value="unsure">Unsure — taxmin / ishonchsiz</option><option value="correct">Correct — to‘g‘ri</option></select></label><label>Xato sababi<select name="errorId"><option value="none">Hozircha aniqlanmagan / xato yo‘q</option>${Object.entries(ERROR_LABELS).map(([id,label])=>`<option value="${id}">${esc(label)}</option>`).join('')}</select></label><label>Ishonch darajasi <output data-s71-confidence-label>3 / 5</output><input name="confidence" type="range" min="1" max="5" value="3" data-s71-confidence></label><label>Qaysi kun/audio? (ixtiyoriy)<select name="day"><option value="0">Tanlanmagan</option>${registry.track_index.map(x=>`<option value="${x.day}">Day ${x.day} · ${esc(x.title)}</option>`).join('')}</select></label><label>Qisqa tahlil (ixtiyoriy, 240 belgi)<textarea name="note" maxlength="240" rows="3" placeholder="Masalan: correction marker’ni eshitmadim; javobni oldingi variant deb belgiladim."></textarea></label><button type="submit" class="s71-btn primary">Save review to this device</button><p class="s71-form-status" role="status" aria-live="polite">Kiritilgan qaydlar local progress/backup tizimida saqlanadi.</p></form>
      <article class="s71-card"><span class="s71-kicker">YOUR REVIEW HISTORY</span><h3>${p.reviews} ta qayd</h3>${renderRecentReviews()}<p class="s71-muted">Stage 71 qaydlari avtomatik IELTS band score hosil qilmaydi. Natijalarni o‘qish va xato sababini belgilash o‘quvchining nazoratida.</p></article></div>`;
  }
  function renderTracks() {
    const rows=registry.track_index.filter(x=>!trackSearch || `${x.title} ${x.format_label} ${x.question_types.join(' ')}`.toLowerCase().includes(trackSearch.toLowerCase()));
    return `<section class="s71-section-head"><div><span class="s71-kicker">84-DAY ORIGINAL AUDIO INDEX</span><h2>Daily practice track map</h2><p>Har bir audio va savol soni app-data bilan mos. Savol matni yoki answer key bu indeksda qayta ko‘chirilmagan.</p></div><span class="s71-pill">${rows.length} / 84 tracks</span></section>
      <label class="s71-search">Search track, format or task type<input type="search" data-s71-track-search value="${esc(trackSearch)}" placeholder="Masalan: Day 12, seminar, form completion"></label>
      <div class="s71-track-grid">${rows.map(item=>`<article class="s71-track"><div class="s71-track-top"><span>DAY ${item.day}</span><small>${formatDuration(item.duration_seconds)}</small></div><b>${esc(item.title)}</b><p>${esc(item.format_label)} · ${item.question_count} questions</p><div class="s71-tag-list">${item.question_types.map(type=>`<span>${esc(type)}</span>`).join('')}</div><small class="s71-track-note">Synthetic voice · Original IELTS Boost practice · not official IELTS audio</small><button type="button" class="s71-btn small primary" data-s71-action="open-day" data-day="${item.day}">Open in Listening Hub ↗</button></article>`).join('') || '<div class="s71-empty">Search bo‘yicha audio topilmadi.</div>'}</div>`;
  }
  function renderResources() {
    return `<section class="s71-section-head"><div><span class="s71-kicker">NATURAL ACCENT EXPOSURE</span><h2>Rasmiy sample va tabiiy nutq manbalari</h2><p>Bundled synthetic audio’ni aksent mashqi deb hisoblamaymiz. Quyidagi manbalar rasmiy IELTS yoki ta’lim resurslariga olib boradi.</p></div></section>
      <div class="s71-resource-grid">${[
        ['IELTS.org · Listening format','Rasmiy test tuzilishi va savol turlari.','https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-listening','Official format'],
        ['British Council · Free practice tests','Rasmiy sample materiallar; test formatiga o‘xshash timed practice.','https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests/academic/listening','Practice tests'],
        ['British Council · Audio zone','Tabiiy nutq, transcript va comprehension practice. IELTS test emas.','https://learnenglish.britishcouncil.org/free-resources/general/audio-zone','Natural audio'],
        ['British Council · Listening skills','A2–C1 oralig‘ida bosqichma-bosqich listening mashqlari.','https://learnenglish.britishcouncil.org/skills/listening','Guided listening']
      ].map(item=>`<article class="s71-resource"><span>${esc(item[3])}</span><b>${esc(item[0])}</b><p>${esc(item[1])}</p><a href="${esc(item[2])}" target="_blank" rel="noopener noreferrer">Open official resource ↗</a></article>`).join('')}</div>
      <section class="s71-card"><span class="s71-kicker">ACCENT LABEL QUALITY</span><h3>Imported audio uchun aksent metama’lumoti</h3><p>Stage 60 audio import paytida kiritilgan accent nomlari foydalanuvchi bergan metadata hisoblanadi, mustaqil tekshiruv natijasi emas. Stage 71 ularni “labelled” deb sanaydi, “verified” deb emas.</p><div class="s71-metrics compact">${renderMetric(getProfile().labelledImportedAudio,'labelled imported clips')}${renderMetric(getProfile().labelledAccents.length,'distinct learner labels')}${renderMetric('0','auto-verified accents')}</div></section>`;
  }
  function currentView() {
    if(activeTab==='strategies')return renderStrategies();
    if(activeTab==='review')return renderReview();
    if(activeTab==='tracks')return renderTracks();
    if(activeTab==='resources')return renderResources();
    return renderOverview();
  }
  function panel() {
    return `<div class="s71-shell"><header class="s71-header"><div><span class="s71-kicker">IELTS BOOST · STAGE 71</span><h1>Listening Authentic Intelligence 2.0</h1><p>Adaptive review · task strategies · source-aware audio map</p></div><button type="button" class="s71-close" data-s71-close aria-label="Close Listening Intelligence">×</button></header>
      <nav class="s71-tabs" aria-label="Listening Intelligence sections">${[['overview','Overview'],['strategies','Strategies'],['review','Review log'],['tracks','84-day tracks'],['resources','Natural audio']].map(([id,label])=>`<button type="button" data-s71-tab="${id}" aria-selected="${activeTab===id}">${label}</button>`).join('')}</nav>
      <main class="s71-main">${currentView()}</main><footer class="s71-footer"><span>Stage 71 · local-first · no microphone required</span><span>Raw practice metrics ≠ official IELTS band</span></footer></div>`;
  }
  function createOverlay() {
    if(overlay)return overlay;
    overlay=document.createElement('div');overlay.id='s71-overlay';overlay.className='s71-overlay';overlay.hidden=true;overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-label','IELTS Boost Stage 71 Listening Intelligence');
    document.body.appendChild(overlay);return overlay;
  }
  function render() { if(overlay && opened){overlay.innerHTML=panel();bindFocus();} }
  function bindFocus() { const close=$('[data-s71-close]',overlay); if(close)close.focus(); }
  function open(trigger) {
    if(trigger?.matches?.('[data-s71-open]'))lastTrigger=trigger;
    const node=createOverlay();opened=true;node.hidden=false;document.body.classList.add('s71-open');render();
  }
  function close() {
    if(!overlay||!opened)return;
    opened=false;overlay.hidden=true;document.body.classList.remove('s71-open');
    const focus=lastTrigger?.isConnected?lastTrigger:$('[data-s71-open]');if(focus)focus.focus();
  }
  function setTab(tab) {
    if(!['overview','strategies','review','tracks','resources'].includes(tab))return;
    activeTab=tab;render();
  }
  function openDay(day) {
    const row=getTrack(day);
    if(!row)throw new Error('Day 1–84 oralig‘idagi audio track topilmadi.');
    const api=global.IELTSBoostStage60;
    if(typeof api?.openDay!=='function')throw new Error('Stage 60 audio player API topilmadi.');
    close();
    api.openDay(Number(day),{examMode:true});
    return true;
  }
  function ensureEntry() {
    const nav=$('#nav');
    if(nav&&!nav.querySelector('[data-s71-open]')){
      const button=document.createElement('button');button.type='button';button.className='s51-nav-item s71-nav-entry';button.dataset.s71Open='1';button.setAttribute('aria-haspopup','dialog');button.innerHTML='<span class="nav-icon">◉</span><span>Listening 2.0</span>';
      const prior=nav.querySelector('[data-s60-open]');if(prior)prior.insertAdjacentElement('afterend',button);else nav.appendChild(button);
    }
    const mobile=$('#mobileBottom');
    if(mobile&&!mobile.querySelector('[data-s71-open]')){
      const button=document.createElement('button');button.type='button';button.dataset.s71Open='1';button.setAttribute('aria-haspopup','dialog');button.innerHTML='<b>◉</b>Listen+';mobile.appendChild(button);
    }
    const app=$('#app');
    const listeningActive=!!app?.querySelector('.s51-hub-tabs[aria-label="practice"] [data-value="listening"][aria-selected="true"]');
    const priorCta=app?.querySelector('[data-s71-listening-cta]');
    if(!listeningActive){priorCta?.remove();return;}
    if(app&&!priorCta){
      const card=document.createElement('section');card.className='s71-practice-cta';card.dataset.s71ListeningCta='1';card.innerHTML='<div><span>STAGE 71 · LISTENING INTELLIGENCE 2.0</span><b>Adaptive Listening Review & Strategy</b><small>10 official task playbooks · adaptive error review · 84-day audio index</small></div><button type="button" data-s71-open aria-haspopup="dialog">Open Listening 2.0 ↗</button>';
      const intro=app.querySelector('.s51-section-intro');if(intro)intro.insertAdjacentElement('afterend',card);else app.prepend(card);
    }
  }
  function onClick(event) {
    const trigger=event.target.closest?.('[data-s71-open]');
    if(trigger){event.preventDefault();event.stopImmediatePropagation();open(trigger);return;}
    if(!opened)return;
    if(event.target.closest?.('[data-s71-close]')){close();return;}
    const tab=event.target.closest?.('[data-s71-tab]');
    if(tab){const type=tab.dataset.s71Type;if(type&&getType(type))selectedType=type;setTab(tab.dataset.s71Tab);return;}
    const typeButton=event.target.closest?.('[data-s71-type]');
    if(typeButton){selectedType=typeButton.dataset.s71Type;render();return;}
    const action=event.target.closest?.('[data-s71-action]');
    if(action){try{if(action.dataset.s71Action==='open-day')openDay(Number(action.dataset.day));else if(action.dataset.s71Action==='open-listening'){close();global.IELTSBoostStage60?.open?.();}}catch(error){notify(error.message||String(error));}}
  }
  function onSubmit(event) {
    const form=event.target.closest?.('[data-s71-review-form]');if(!form)return;
    event.preventDefault();
    try {
      const fd=new FormData(form);
      const row=recordReview({questionTypeId:fd.get('questionTypeId'),outcome:fd.get('outcome'),errorId:fd.get('errorId'),confidence:fd.get('confidence'),day:fd.get('day'),note:fd.get('note')});
      selectedType=row.questionTypeId;activeTab='review';render();notify('Review qaydi qurilmada saqlandi. Keyingi strategiya yangilandi.');
    } catch(error) { const status=$('.s71-form-status',form);if(status)status.textContent=error.message||String(error); }
  }
  function onInput(event) {
    if(event.target.matches?.('[data-s71-track-search]')){trackSearch=String(event.target.value||'').slice(0,80);const pos=event.target.selectionStart;render();const input=$('[data-s71-track-search]',overlay);if(input){input.focus();try{input.setSelectionRange(pos,pos);}catch(_){}}}
    if(event.target.matches?.('[data-s71-confidence]')){const output=$('[data-s71-confidence-label]',overlay);if(output)output.textContent=`${event.target.value} / 5`;}
  }
  function notify(message) {
    let node=$('#s71-toast');if(!node){node=document.createElement('div');node.id='s71-toast';node.className='s71-toast';node.setAttribute('role','status');node.setAttribute('aria-live','polite');document.body.appendChild(node);}node.textContent=String(message);node.classList.add('show');global.setTimeout(()=>node.classList.remove('show'),3500);
  }
  async function init() {
    if(initialized)return {ready:true,questionTypes:registry.question_types.length,tracks:registry.track_index.length,questionCount:registry.track_policy.bundled_question_count,profile:getProfile()};
    if(!CORE?.getStateSnapshot||!CORE?.updateState)throw new Error('Stage 71 requires the local-first progress storage API.');
    const response=await fetch(DATA_URL,{cache:'no-cache',credentials:'same-origin'});
    if(!response.ok)throw new Error(`Stage 71 data: HTTP ${response.status}`);
    registry=await response.json();
    const ids=new Set((registry.question_types||[]).map(x=>x.id));
    if(registry.schema_version!==1||registry.stage!==71||registry.release!==VERSION||ids.size!==10||registry.track_index?.length!==84||registry.track_policy?.bundled_question_count!==420)throw new Error('Stage 71 Listening Intelligence data schema is invalid.');
    if(!global.IELTSBoostStage60?.getState||!global.IELTSBoostStage60?.openDay)throw new Error('Stage 71 requires the Stage 60 Listening Hub API and day launcher.');
    initialized=true;ensureEntry();
    if(typeof global.render==='function'&&!global.render.__s71Wrapped){const old=global.render;const wrapped=function(){const result=old.apply(this,arguments);global.requestAnimationFrame?.(ensureEntry);return result;};wrapped.__s71Wrapped=true;global.render=wrapped;}
    if(typeof global.MutationObserver==='function'){observer=new global.MutationObserver(ensureEntry);if(document.body)observer.observe(document.body,{childList:true,subtree:true});}
    document.addEventListener('click',onClick,true);document.addEventListener('submit',onSubmit);document.addEventListener('input',onInput);
    document.addEventListener('keydown',event=>{if(!opened)return;if(event.key==='Escape'){close();return;}if(event.key==='Tab'&&overlay){const nodes=$$('button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled])',overlay).filter(x=>x.offsetParent!==null);if(!nodes.length)return;const first=nodes[0],last=nodes[nodes.length-1];if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}}});
    return {ready:true,questionTypes:registry.question_types.length,tracks:registry.track_index.length,questionCount:registry.track_policy.bundled_question_count,officialParts:registry.official_test_format.parts.length,adaptiveReview:true,profile:getProfile()};
  }

  global.IELTSBoostStage71Listening=Object.freeze({version:VERSION,init,open,close,getProfile,getQuestionType:getType,getTrack,recordReview,buildRecommendations,renderPanel:panel,renderStrategies,renderReview,renderTracks,renderResources,getData:()=>registry,formatDuration,openDay});
})(window,document);

  });
  registry.register("assets/js/stages/stage72-speaking-intelligence.js", function stage4Factory_4() {
/* IELTS Boost Stage 72 · Speaking Intelligence 2.0
 * Source-led routines, local-only verified PDF navigation, 65-minute workflow,
 * evidence-based learner self-review and persistent Speaking Error Lab.
 * No publisher prompts, model answers or phrase-bank text are reproduced.
 */
(function(global,document){
 'use strict';
 const VERSION='72.0.0-speaking-intelligence';
 const CORE=global.__IELTS_BOOST_CORE__;
 if(!CORE||CORE.contractVersion!=='1.0.0')throw new Error('Stage 72 requires IELTS Boost Core API 1.0.0.');
 const DATA_URL='./data/stage72-speaking-intelligence.json';
 const VOCAB_URL='./data/stage58-vocabulary.json';
 const $=(s,r=document)=>r.querySelector(s);
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 let data=null,vocab=null,pdfUrl=null,pdfName='',activeSourceId='',searchResults=[];
 const day=()=>Math.max(1,Math.min(84,Number(CORE.getDay())||1));
 const week=d=>Math.ceil(d/7);
 const weekday=d=>(d-1)%7;
 function state(){return CORE.getStateSnapshot().stage72Speaking||{};}
 function dayRow(d=day()){return state().days?.[String(d)]||{};}
 function write(mutator,rerender=false){return CORE.updateState(s=>{s.stage72Speaking=s.stage72Speaking||{days:{},global:{}};s.stage72Speaking.days=s.stage72Speaking.days||{};s.stage72Speaking.global=s.stage72Speaking.global||{};mutator(s.stage72Speaking,s.stage72Speaking.days[String(day())]||(s.stage72Speaking.days[String(day())]={}));},rerender);}
 function source(id){return data?.sources?.find(x=>x.id===id)||null;}
 function weeklySource(w){const row=data?.weekly_rotation?.find(x=>x.week===Number(w));return source(row?.source_id)||null;}
 function currentSource(d=day()){const row=dayRow(d);return source(row.sourceId)||weeklySource(week(d))||data?.sources?.find(x=>x.available)||null;}
 function plan(d=day()){return data.daily_pattern[weekday(d)];}
 function phase(d=day()){const w=week(d);return data.growth_phases.find(p=>{const [a,b]=p.weeks.split('–').map(Number);return w>=a&&w<=b;})||data.growth_phases[0];}
 function transcript(d=day()){
   const s=CORE.getStateSnapshot(),r=s.speaking?.[String(d)]||{};
   return [r.part1Transcript,r.part2Transcript,r.part2Transcript2,r.part3Transcript,r.challengeResponse].map(x=>String(x||'').trim()).filter(Boolean).join('\n');
 }
 function analyseTranscript(text,seconds=0){
   const raw=String(text||'').trim(),words=raw.match(/[A-Za-z]+(?:['’][A-Za-z]+)?/g)||[],sentences=raw.split(/[.!?]+/).map(x=>x.trim()).filter(Boolean);
   const low=raw.toLowerCase(),fillers=(low.match(/\b(um|uh|erm|you know|i mean|sort of|kind of)\b/g)||[]).length;
   const freq={};words.forEach(w=>{const k=w.toLowerCase();if(k.length>3&&!['this','that','with','from','they','there','would','could','people','which','their','about','because','however','these','those','have','were','been','them','then'].includes(k))freq[k]=(freq[k]||0)+1;});
   const repeated=Object.entries(freq).filter(([,n])=>n>=3).sort((a,b)=>b[1]-a[1]).slice(0,8).map(([word,count])=>({word,count}));
   return {wordCount:words.length,sentenceCount:sentences.length,fillerCount:fillers,repeatedWords:repeated,wordsPerMinute:Number(seconds)>0?Math.round(words.length/(Number(seconds)/60)):null};
 }
 function scoreSummary(scores){const vals=['fluency','lexical','grammar','pronunciation'].map(k=>Number(scores?.[k])).filter(v=>Number.isFinite(v)&&v>=0&&v<=10);return vals.length===4?Math.round(vals.reduce((a,b)=>a+b,0)/4*10)/10:null;}
 function nextTarget(scores,errors){
   const names={fluency:'Fluency & Coherence',lexical:'Lexical Resource',grammar:'Grammatical Range & Accuracy',pronunciation:'Pronunciation'};
   const vals=Object.entries(scores||{}).filter(([k,v])=>names[k]&&Number.isFinite(Number(v))).sort((a,b)=>Number(a[1])-Number(b[1]));
   const low=vals[0]?.[0];
   if(low==='fluency')return 'Fikr → sabab → misol zanjirida gapir; pauzalar va takrorlarni audio bilan tekshir.';
   if(low==='lexical')return '50 Synonyms resursidan 2–3 contextual alternative tanla; ma’no va collocation mosligini tekshir, o‘z misolingni ayt.';
   if(low==='grammar')return 'Transcriptdan 3 ta xatoni tuzat; 10 ta yangi gapda haftalik grammatik nishonni qayta ishlat.';
   if(low==='pronunciation')return 'Transcriptga qarab ball qo‘yma: audio tinglab word stress, sentence stress, chunking va intonationni tekshir.';
   if(errors?.length)return 'Xato jurnalidagi eng ko‘p qaytalangan muammoni keyingi mashqda nishonga ol.';
   return 'Birinchi urinishni yozib ol, raw transcriptni saqla va mezonlar bo‘yicha o‘zingni kalibrlashdan boshla.';
 }
 function sourceOptionList(selected){return data.sources.filter(x=>x.available).map(x=>`<option value="${esc(x.id)}" ${selected===x.id?'selected':''}>${esc(x.title)} · PDF p.${x.pdf_page} (printed p.${x.printed_page})</option>`).join('');}
 function pdfMatchesSource(s=currentSource()){return !!pdfUrl&&!!s?.file_name&&String(pdfName).trim().toLowerCase()===String(s.file_name).trim().toLowerCase();}
 function renderSourcePanel(d){
   const s=currentSource(d),weekly=weeklySource(week(d));
   if(!s)return '';
   const pdfPage=s.pdf_page;
   return `<section class="card s72-card" id="s72-source-panel">
    <div class="s72-head"><div><div class="eyebrow">STAGE 72 · VERIFIED SOURCE NAVIGATOR</div><h2>Bugungi Speaking manbasi</h2><p class="muted small">Savollarni o‘zim to‘qimayman: manbadagi aynan Part 1, cue card va Part 3’ni ochib ishlat.</p></div><span class="pill info">Week ${week(d)} · Day ${d}</span></div>
    <div class="s72-source-summary"><div><span class="s72-kicker">12 haftalik source rotation</span><b>${esc(weekly?.title||'')}</b><small>${esc(weekly?.note||'Birlamchi manba')}</small></div><span class="s72-verified">✓ Verified page</span></div>
    <div class="s72-controls"><label class="field"><span class="label">Manba / test tanlash</span><select class="select" data-s72-source>${sourceOptionList(s.id)}</select></label><div class="s72-location"><b>PDF sahifasi ${pdfPage}</b><span>Bosma sahifa ${s.printed_page}</span><small>${esc(s.book)} · Test ${s.test}</small></div></div>
    <div class="s72-callout"><b>Manba aniqligi</b><p>${esc(s.note)} Sahifa indekslari PDF nusxasiga tegishli; bosma sahifa raqami alohida ko‘rsatiladi.</p></div>
    <div class="s72-controls"><label class="field"><span class="label">O‘zingdagi mos PDF nusxasini tanla</span><small>Kutilayotgan fayl nomi: ${esc(s.file_name)}</small><input class="input" type="file" accept="application/pdf,.pdf" data-s72-pdf></label><div class="s72-file-status" data-s72-file-status>${pdfName?`Local PDF tanlangan: ${esc(pdfName)}`:'PDF serverga yuklanmaydi. Har bir refreshdan keyin faylni qayta tanlash kerak.'}</div></div>
    <div class="row s72-actions"><button class="btn primary small" type="button" data-s72-open-page ${pdfMatchesSource(s)?'':'disabled'}>PDF p.${pdfPage} sahifasini ochish</button><a class="btn outline small" href="https://ielts.org/cdn/ielts-sample-tests/ielts-speaking-sample-tasks-2023.pdf" target="_blank" rel="noopener">Official sample tasks ↗</a><a class="btn outline small" href="https://ielts.org/cdn/ielts-guides/ielts-speaking-band-descriptors.pdf" target="_blank" rel="noopener">Official descriptors ↗</a></div>
    <iframe class="s72-pdf-viewer" data-s72-viewer title="Selected Speaking source PDF preview" ${pdfUrl?'':'hidden'}></iframe>
    <div class="s72-part-grid">${['Part 1 · Interview','Part 2 · Cue card','Part 3 · Discussion'].map(x=>`<div class="s72-part-ref"><b>${x}</b><span>${esc(s.title)}</span><small>Bir xil tekshirilgan PDF sahifasi: ${pdfPage}</small></div>`).join('')}</div>
    <p class="s72-note">PDF qurilmadan tashqariga yuborilmaydi. Agar preview brauzeringda ishlamasa, o‘sha PDF’ni o‘z viewer’ingda ochib PDF p.${pdfPage} ga o‘t. Fayl tanlashdan tashqari kitob promptlari ZIP ichida saqlanmaydi.</p>
   </section>`;
 }
 function renderDailyRoute(d){
  const p=plan(d),row=dayRow(d),done=row.steps||{},blocks=data.study_blocks;
  const checked=blocks.filter((_,i)=>done[String(i)]).length;
  return `<section class="card s72-card" id="s72-daily-route"><div class="s72-head"><div><div class="eyebrow">USER PLAN · 84-DAY SPEAKING ROUTE</div><h2>${esc(p.focus)}</h2><p class="muted small">${esc(p.task)}</p></div><span class="s72-progress">${checked}/6 steps</span></div>
    <div class="s72-phase"><b>Week ${week(d)} · ${esc(phase(d).title)}</b><ul>${phase(d).focus.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>
    <h3>65 daqiqalik puxta mashg‘ulot</h3><div class="s72-time-grid">${blocks.map((b,i)=>`<label class="s72-time-item ${done[String(i)]?'is-done':''}"><input type="checkbox" data-s72-step="${i}" ${done[String(i)]?'checked':''}><span class="s72-minutes">${b.minutes} min</span><span class="s72-time-copy"><b>${esc(b.title)}</b><small>${esc(b.detail)}</small></span></label>`).join('')}</div>
    <p class="s72-note">Bu 65 daqiqalik o‘quv tuzilmasi; IELTS’ning rasmiy Speaking intervyusi esa taxminan 11–14 daqiqa. Studio’ning o‘zida majburiy countdown yo‘q.</p>
  </section>`;
 }
 function renderScore(d){
  const row=dayRow(d),scores=row.scores||{fluency:5,lexical:5,grammar:5,pronunciation:5};
  const avg=scoreSummary(scores),items=[['fluency','Fluency & Coherence'],['lexical','Lexical Resource'],['grammar','Grammatical Range & Accuracy'],['pronunciation','Pronunciation']];
  const errors=row.errors||[];
  return `<section class="card s72-card" id="s72-score"><div class="s72-head"><div><div class="eyebrow">FOUR OFFICIAL SPEAKING CRITERIA</div><h2>Evidence-based self-assessment</h2><p class="muted small">Har mezonni alohida 0–10 practice reflection sifatida bahola; bu IELTS Band Score emas.</p></div><span class="s72-score-badge">${avg===null?'—':avg.toFixed(1)}/10</span></div>
   <div class="s72-score-grid">${items.map(([key,label])=>`<label class="s72-score-item"><span><b>${label}</b><output data-s72-score-out="${key}">${Number(scores[key]??5)}/10</output></span><input type="range" min="0" max="10" step="1" value="${Number(scores[key]??5)}" data-s72-score="${key}"><small>${key==='pronunciation'?'Audio asosida bahola; transcript yetarli emas.':'O‘zingning real response evidence’ingga tayangan holda bahola.'}</small></label>`).join('')}</div>
   <div class="s72-target"><b>Next best practice target</b><p data-s72-target>${esc(nextTarget(scores,errors))}</p></div>
   <label class="field"><span class="label">Self-rating evidence: qaysi aniq recording/transcript qismi bu bahoni asoslaydi?</span><textarea class="textarea" rows="2" data-s72-field="scoreEvidence">${esc(row.scoreEvidence||'')}</textarea></label>
   <label class="field"><span class="label">Confidence (1–5)</span><input class="input" type="number" min="1" max="5" value="${Number(row.confidence||3)}" data-s72-field="confidence"></label>
   <p class="s72-note">IELTS to‘rtta mezonni baholaydi. O‘rtacha 0–10 ko‘rsatkich faqat shaxsiy kuzatuv; uni IELTS bandga aylantirish mumkin emas. Pronunciation’ni audio tinglamasdan baholama.</p>
  </section>`;
 }
 function renderTranscript(d){
  const row=dayRow(d),legacy=transcript(d),text=row.transcript||legacy,sec=Number(row.spokenSeconds)||0,m=analyseTranscript(text,sec);
  return `<section class="card s72-card" id="s72-transcript"><div class="s72-head"><div><div class="eyebrow">RECORD → TRANSCRIBE → REPAIR → RE-SPEAK</div><h2>Speaking Evidence Analyzer</h2><p class="muted small">Avvalgi Stage 66 Part 1/2/3 transcriptlari avtomatik olinadi; xohlasang shu yerda alohida jamlangan raw transcript saqla.</p></div><span class="s72-progress">${m.wordCount} words</span></div>
   <label class="field"><span class="label">Raw transcript (xatolarni yashirmasdan)</span><textarea class="textarea" rows="6" data-s72-field="transcript" placeholder="Stage 66 transcriptlari yuqorida avtomatik yig‘iladi; shu yerga qo‘shimcha/yangilangan transcript ham kiritishing mumkin.">${esc(row.transcript||'')}</textarea></label>
   <div class="s72-metrics"><div><b data-s72-word-count>${m.wordCount}</b><small>Words</small></div><div><b data-s72-sentence-count>${m.sentenceCount}</b><small>Sentences</small></div><div><b data-s72-filler-count>${m.fillerCount}</b><small>Fillers detected</small></div><div><b data-s72-wpm>${m.wordsPerMinute??'—'}</b><small>Estimated words/min</small></div></div>
   <div class="s72-repeat-list"><b>Repeated content words (rough signal, not a score)</b><span data-s72-repeats>${m.repeatedWords.length?m.repeatedWords.map(x=>`${esc(x.word)} ×${x.count}`).join(' · '):'Yetarli transcript yo‘q yoki ko‘zga tashlanadigan takror aniqlanmadi.'}</span></div>
   <div class="s72-grid-two"><label class="field"><span class="label">Audio davomiyligi (soniya)</span><input class="input" type="number" min="1" max="3600" data-s72-field="spokenSeconds" value="${sec||''}" placeholder="Masalan, 115"></label><label class="field"><span class="label">Transcriptdagi xatosiz gaplar soni (o‘zing tekshir)</span><input class="input" type="number" min="0" max="200" data-s72-field="errorFreeSentences" value="${row.errorFreeSentences??''}" placeholder="Masalan, 8"></label></div>
   <div class="s72-grid-two"><label class="field"><span class="label">Tekshirilgan gaplar jami</span><input class="input" type="number" min="0" max="200" data-s72-field="checkedSentences" value="${row.checkedSentences??''}" placeholder="Masalan, 10"></label><div class="s72-metric-note"><b data-s72-errorfree>${row.checkedSentences>0&&row.errorFreeSentences!=null?`${Math.round(Number(row.errorFreeSentences)/Number(row.checkedSentences)*100)}%`: '—'}</b><small>Error-free sentences · manual audit</small></div></div>
   <p class="s72-note">Fillers va takrorlar faqat matndan taxminiy signal sifatida hisoblanadi. To‘xtashlar, talaffuz, intonatsiya yoki nutq tabiiyligi avtomatik baholanmaydi. WPM uchun haqiqiy audio davomiyligini o‘zing kiriting.</p>
  </section>`;
 }
 function renderErrorLab(d){
  const row=dayRow(d),errs=row.errors||[],options=[['fluency','Pauza / ravonlik'],['repetition','Takror / filler'],['lexical','Leksik tanlov / collocation'],['grammar','Grammatika / aniqlik'],['pronunciation','Pronunciation / stress'],['coherence','Fikrlar izchilligi']];
  const errors=[0,1,2].map(i=>errs[i]||{});
  return `<section class="card s72-card" id="s72-error-lab"><div class="s72-head"><div><div class="eyebrow">SPEAKING ERROR LAB · TOP 3 REPEATED ERRORS</div><h2>3 ta asosiy xatoni tuzat</h2><p class="muted small">Xatoni transcript/audio daliliga bog‘la. To‘g‘ri shaklni yozib, yangi kontekstda gapir.</p></div><span class="s72-progress">3 repair targets</span></div>
   <div class="s72-error-rows">${errors.map((e,i)=>`<article class="s72-error-row"><b>Error ${i+1}</b><label class="field"><span class="label">Xato turi</span><select class="select" data-s72-error="${i}" data-key="type"><option value="">Tanlang</option>${options.map(([v,t])=>`<option value="${v}" ${e.type===v?'selected':''}>${t}</option>`).join('')}</select></label><label class="field"><span class="label">Aynan aytilgan xato / recording evidence</span><textarea class="textarea" rows="2" data-s72-error="${i}" data-key="actual">${esc(e.actual||'')}</textarea></label><label class="field"><span class="label">Tuzatilgan shakl</span><textarea class="textarea" rows="2" data-s72-error="${i}" data-key="repair">${esc(e.repair||'')}</textarea></label><label class="field"><span class="label">Nega bu yaxshiroq?</span><input class="input" data-s72-error="${i}" data-key="reason" value="${esc(e.reason||'')}"></label></article>`).join('')}</div>
   <label class="field"><span class="label">10 ta yangi, o‘zing tuzgan gap (Saturday repair drill)</span><textarea class="textarea" rows="5" data-s72-field="tenSentences" placeholder="1. ...\n2. ...\n...\n10. ...">${esc(row.tenSentences||'')}</textarea></label>
   <label class="field"><span class="label">Qayta gapirishdan keyingi natija</span><textarea class="textarea" rows="2" data-s72-field="reSpeakReflection" placeholder="What changed in the second attempt? Cite one audio/transcript example.">${esc(row.reSpeakReflection||'')}</textarea></label>
  </section>`;
 }
 function renderVocabulary(){
  const row=dayRow(),selected=row.synonymIds||[];
  return `<section class="card s72-card" id="s72-vocabulary"><div class="s72-head"><div><div class="eyebrow">USER PDF RESOURCES · VOCABULARY TRANSFER</div><h2>100 phrases + 50 contextual synonyms</h2><p class="muted small">100 Phrase Bank Stage 66 notebookida 10 kategoriya va PDF sahifasi bilan saqlangan. Quyida 50 Synonyms resursidagi kontekstli variantlar qidiriladi.</p></div><span class="s72-progress">${selected.length}/5 selected</span></div>
   <div class="s72-resource-links"><a href="#s66-phrase-explorer" data-s72-jump="s66-phrase-explorer">100 Phrase Bank’ni ochish ↗</a><a href="#s66-descriptors" data-s72-jump="s66-descriptors">Official descriptors ↗</a></div>
   <div class="s72-callout"><b>100 Essential Words and Phrases PDF</b><p>10 kategoriya sahifalari PDF p.4–13. Ibora matnini o‘zingdagi PDF’dan ol; yodlangan javobga aylantirma. Ma’noga mos kelganida tabiiy ishlat.</p><div class="s72-pill-list">${data.phrase_resource.category_pages.map(x=>`<span>${esc(x.category)} · p.${x.pdf_page}</span>`).join('')}</div></div>
   <label class="field"><span class="label">50 Synonyms: headword, topic yoki alternative bo‘yicha qidir</span><input class="input" data-s72-vocab-search placeholder="Masalan: important, education, society..."></label><div class="s72-vocab-results" data-s72-vocab-results><p class="muted small">Qidiruv uchun so‘z yoz; resurs matni to‘liq qayta chop etilmaydi.</p></div>
   <div class="s72-picked-vocab"><b>Selected terms to use in your own speaking</b><div data-s72-picked-terms>${selected.length?selected.map(id=>{const x=vocab.items.find(v=>v.id===id);return x?`<span>${esc(x.headword)} <button type="button" data-s72-remove-synonym="${id}" aria-label="Remove ${esc(x.headword)}">×</button></span>`:''}).join(''):'Hali tanlanmagan.'}</div><label class="field"><span class="label">O‘zing tuzgan spoken examples</span><textarea class="textarea" rows="3" data-s72-field="synonymExamples" placeholder="Selected words’ni ma’noga mos kontekstda ishlatgan o‘z gaplaringni yoz.">${esc(row.synonymExamples||'')}</textarea></label></div>
   <p class="s72-note">50 synonym’dagi alternativalar har doim bir-birining o‘rnini bosa olmaydi. Nuance va collocation’ni tekshir; faqat “advanced” ko‘rinsin deb so‘z almashtirma.</p>
  </section>`;
 }
 function renderDebateAndCalibration(d){
  const row=dayRow(),g=state().global||{};
  return `<section class="card s72-card" id="s72-debate"><div class="s72-head"><div><div class="eyebrow">SATURDAY DEBATE · FORTNIGHT CALIBRATION</div><h2>Jonli muhokama va insoniy kalibrovka</h2><p class="muted small">Sherik o‘z manbangdagi mavzu asosida follow-up savol beradi; platforma yangi IELTS prompt to‘qimaydi.</p></div></div>
   <div class="s72-grid-two"><label class="field"><span class="label">Manbadan olingan muhokama mavzusi (nomi/reference)</span><input class="input" data-s72-field="debateTopic" value="${esc(row.debateTopic||'')}" placeholder="Book/test/page yoki topic heading"></label><label class="field"><span class="label">Sherik feedback</span><input class="input" data-s72-field="partnerFeedback" value="${esc(row.partnerFeedback||'')}" placeholder="Bitta kuchli jihat + bitta yaxshilash nuqtasi"></label></div>
   <label class="field"><span class="label">Two-week teacher/examiner calibration note</span><textarea class="textarea" rows="3" data-s72-field="humanCalibration" placeholder="Har 2 haftada ustoz/reviewer bergan kuzatuvni yoz; kimningdir shaxsiy ma’lumotini kiritish shart emas.">${esc(row.humanCalibration||'')}</textarea></label>
   <label class="s72-check"><input type="checkbox" data-s72-global="calibrationDone" ${g.calibrationDone?'checked':''}> Oxirgi 2 haftada malakali inson feedbacki bilan o‘z bahomni kalibrladim.</label>
   <label class="field"><span class="label">Next week · Top 3 priorities</span><textarea class="textarea" rows="3" data-s72-global-field="nextPriorities" placeholder="1. ...\n2. ...\n3. ...">${esc(g.nextPriorities||'')}</textarea></label>
   <div class="s72-callout"><b>AI follow-up yordamchisi</b><p>Bu platforma ichida avtomatik AI examiner yoki AI band scoring yo‘q. Quyidagi matnni nusxalab o‘zing ChatGPT voice mode yoki ustoz bilan ishlatishing mumkin; feedbackni dalil bilan tekshir.</p><button class="btn outline small" type="button" data-s72-copy-prompt>AI follow-up prompt’ni nusxalash</button><span class="s72-copy-status" aria-live="polite" data-s72-copy-status></span></div>
  </section>`;
 }
 function renderPanel(d=day()){
  if(!data||!vocab)return '<section class="card"><p class="muted">Stage 72 Speaking Intelligence yuklanmoqda…</p></section>';
  return `<div class="s72-stage72" id="stage72-speaking-intelligence"><section class="s72-intro"><div><div class="eyebrow">STAGE 72 · SPEAKING INTELLIGENCE 2.0</div><h2>Speak with evidence. Repair with purpose.</h2><p>Manbadan savol ol → gapir → audio tingla → raw transcript yoz → mezon bilan tekshir → xatoni tuzat → qayta gapir.</p></div><div class="s72-intro-tags"><span>84-day source map</span><span>65-min deep practice</span><span>4-criterion review</span></div></section>
   ${renderSourcePanel(d)}${renderDailyRoute(d)}${renderTranscript(d)}${renderScore(d)}${renderErrorLab(d)}${renderVocabulary()}${renderDebateAndCalibration(d)}
  </div>`;
 }
 function saveField(el){const key=el.dataset.s72Field;if(!key)return;write((root,row)=>{let v=el.type==='number'?(el.value===''?null:Number(el.value)):el.value;if(el.type==='checkbox')v=el.checked;row[key]=v;});}
 function updateSource(id){const s=source(id);if(!s||!s.available)return;activeSourceId=id;write((root,row)=>{row.sourceId=id;});refreshSourcePanel();}
 function refreshSourcePanel(){const panel=$('#s72-source-panel');if(!panel)return;const tmp=document.createElement('div');tmp.innerHTML=renderSourcePanel(day());const n=tmp.querySelector('#s72-source-panel');if(n)panel.replaceWith(n);if(pdfUrl)attachViewer();}
 function attachViewer(){const frame=$('[data-s72-viewer]'),s=currentSource(),valid=pdfMatchesSource(s);if(frame){if(valid&&s?.pdf_page){frame.src=`${pdfUrl}#page=${s.pdf_page}&toolbar=1&navpanes=0`;frame.hidden=false;}else{frame.hidden=true;frame.removeAttribute?.('src');}}const b=$('[data-s72-open-page]');if(b)b.disabled=!valid;const status=$('[data-s72-file-status]');if(status&&pdfUrl&&!valid)status.textContent=`Tanlangan PDF boshqa manbaga tegishli. Kutilayotgan fayl: ${s?.file_name||'—'}. To‘g‘ri PDF’ni qayta tanla.`;}
 function handlePdf(input){const file=input.files?.[0];if(!file)return;const name=file.name||'PDF',s=currentSource();if(file.type!=='application/pdf'&&!/\.pdf$/i.test(name)){const out=$('[data-s72-file-status]');if(out)out.textContent='Faqat PDF fayl tanlang.';input.value='';return;}if(file.size>120*1024*1024){const out=$('[data-s72-file-status]');if(out)out.textContent='PDF 120 MB dan katta; boshqa viewer’da oching.';return;}if(name.trim().toLowerCase()!==String(s?.file_name||'').trim().toLowerCase()){const out=$('[data-s72-file-status]');if(out)out.textContent=`PDF nomi tanlangan manbaga mos emas. Kutilayotgan fayl: ${s?.file_name||'—'}; tanlangan: ${name}. Sahifa noto‘g‘ri bo‘lmasligi uchun ochilmadi.`;input.value='';return;}if(!global.URL?.createObjectURL){const out=$('[data-s72-file-status]');if(out)out.textContent='Brauzer local PDF preview’ni qo‘llamaydi. PDF’ni alohida viewer’da oching.';return;}if(pdfUrl)global.URL.revokeObjectURL(pdfUrl);pdfUrl=global.URL.createObjectURL(file);pdfName=name;const out=$('[data-s72-file-status]');if(out)out.textContent=`Local PDF: ${name} · Qurilmadan tashqariga yuborilmadi. Current source: ${s?.title||''}`;attachViewer();}
 function refreshScore(){const row=dayRow(),scores=row.scores||{},avg=scoreSummary(scores),badge=$('.s72-score-badge');if(badge)badge.textContent=avg===null?'—':`${avg.toFixed(1)}/10`;const target=$('[data-s72-target]');if(target)target.textContent=nextTarget(scores,row.errors||[]);}
 function updateTranscriptMetrics(){const d=day(),r=dayRow(),text=r.transcript||transcript(d),m=analyseTranscript(text,r.spokenSeconds||0);const set=(s,v)=>{const el=$(s);if(el)el.textContent=String(v);};set('[data-s72-word-count]',m.wordCount);set('[data-s72-sentence-count]',m.sentenceCount);set('[data-s72-filler-count]',m.fillerCount);set('[data-s72-wpm]',m.wordsPerMinute??'—');set('[data-s72-repeats]',m.repeatedWords.length?m.repeatedWords.map(x=>`${x.word} ×${x.count}`).join(' · '):'Yetarli transcript yo‘q yoki takror ko‘rinmadi.');const err=Number(r.errorFreeSentences),total=Number(r.checkedSentences);set('[data-s72-errorfree]',Number.isFinite(err)&&Number.isFinite(total)&&total>0&&err>=0&&err<=total?`${Math.round(err/total*100)}%`:Number.isFinite(err)&&Number.isFinite(total)&&total>0?'Tekshir: xatosiz gaplar jami tekshirilgan gaplardan ko‘p.':'—');}
 function renderVocabResults(query){const host=$('[data-s72-vocab-results]');if(!host)return;const q=String(query||'').trim().toLowerCase();if(!q){host.innerHTML='<p class="muted small">Qidiruv uchun so‘z yoz.</p>';return;}const found=vocab.items.filter(x=>[x.headword,x.category,x.uzbek_hint,...x.alternatives.map(a=>a.term),...x.alternatives.map(a=>a.nuance)].join(' ').toLowerCase().includes(q)).slice(0,8);searchResults=found;host.innerHTML=found.length?found.map(x=>`<article class="s72-vocab-item"><div class="between"><b>${esc(x.headword)}</b><button class="btn small ${dayRow().synonymIds?.includes(x.id)?'teal':'outline'}" data-s72-pick-synonym="${x.id}" ${!dayRow().synonymIds?.includes(x.id)&&((dayRow().synonymIds||[]).length>=5)?'disabled':''}>${dayRow().synonymIds?.includes(x.id)?'Selected':'Select'}</button></div><small>${esc(x.category)} · ${esc(x.uzbek_hint||'')}</small><div>${x.alternatives.map(a=>`<div><b>${esc(a.term)}</b> — ${esc(a.nuance)}</div>`).join('')}</div></article>`).join(''):'<p class="muted small">Mos item topilmadi. Boshqa so‘z bilan qidir.</p>';}
 function onInput(e){const field=e.target.closest('[data-s72-field]');if(field){saveField(field);if(field.dataset.s72Field==='transcript'||field.dataset.s72Field==='spokenSeconds'||field.dataset.s72Field==='checkedSentences'||field.dataset.s72Field==='errorFreeSentences')updateTranscriptMetrics();return;}const err=e.target.closest('[data-s72-error]');if(err){const i=Number(err.dataset.s72Error),key=err.dataset.key;write((root,row)=>{row.errors=row.errors||[{}, {}, {}];row.errors[i]=row.errors[i]||{};row.errors[i][key]=err.value;});refreshScore();return;}const search=e.target.closest('[data-s72-vocab-search]');if(search)renderVocabResults(search.value);const globalField=e.target.closest('[data-s72-global-field]');if(globalField){write(root=>{root.global=root.global||{};root.global[globalField.dataset.s72GlobalField]=globalField.value;});}}
 function onChange(e){const src=e.target.closest('[data-s72-source]');if(src){updateSource(src.value);return;}const file=e.target.closest('[data-s72-pdf]');if(file){handlePdf(file);return;}const step=e.target.closest('[data-s72-step]');if(step){const i=step.dataset.s72Step;write((root,row)=>{row.steps=row.steps||{};row.steps[i]=step.checked;});const wrap=$('#s72-daily-route');if(wrap){const b=wrap.querySelector('.s72-progress');const n=Object.values(dayRow().steps||{}).filter(Boolean).length;if(b)b.textContent=`${n}/6 steps`;step.closest('.s72-time-item')?.classList.toggle('is-done',step.checked);}return;}const score=e.target.closest('[data-s72-score]');if(score){const key=score.dataset.s72Score,v=Number(score.value);write((root,row)=>{row.scores=row.scores||{fluency:5,lexical:5,grammar:5,pronunciation:5};row.scores[key]=v;});const out=$(`[data-s72-score-out="${key}"]`);if(out)out.textContent=`${v}/10`;refreshScore();return;}const err=e.target.closest('[data-s72-error]');if(err){const i=Number(err.dataset.s72Error),key=err.dataset.key;write((root,row)=>{row.errors=row.errors||[{}, {}, {}];row.errors[i]=row.errors[i]||{};row.errors[i][key]=err.value;});refreshScore();return;}const globalCheck=e.target.closest('[data-s72-global]');if(globalCheck){write(root=>{root.global=root.global||{};root.global[globalCheck.dataset.s72Global]=globalCheck.checked;});}}
 function onClick(e){const open=e.target.closest('[data-s72-open-page]');if(open){if(!pdfUrl){global.alert('Avval o‘zingdagi mos PDF faylni tanla.');return;}attachViewer();$('[data-s72-viewer]')?.scrollIntoView({behavior:'smooth',block:'start'});return;}const pick=e.target.closest('[data-s72-pick-synonym]');if(pick){const id=Number(pick.dataset.s72PickSynonym);write((root,row)=>{row.synonymIds=row.synonymIds||[];row.synonymIds=row.synonymIds.includes(id)?row.synonymIds.filter(x=>x!==id):row.synonymIds.length<5?[...row.synonymIds,id]:row.synonymIds;});const q=$('[data-s72-vocab-search]')?.value||'';renderVocabResults(q);const host=$('[data-s72-picked-terms]');if(host)host.innerHTML=(dayRow().synonymIds||[]).map(k=>{const x=vocab.items.find(v=>v.id===k);return x?`<span>${esc(x.headword)} <button type="button" data-s72-remove-synonym="${k}" aria-label="Remove ${esc(x.headword)}">×</button></span>`:''}).join('')||'Hali tanlanmagan.';return;}const rm=e.target.closest('[data-s72-remove-synonym]');if(rm){const id=Number(rm.dataset.s72RemoveSynonym);write((root,row)=>{row.synonymIds=(row.synonymIds||[]).filter(x=>x!==id);});const host=$('[data-s72-picked-terms]');if(host)host.innerHTML=(dayRow().synonymIds||[]).map(k=>{const x=vocab.items.find(v=>v.id===k);return x?`<span>${esc(x.headword)} <button data-s72-remove-synonym="${k}">×</button></span>`:''}).join('')||'Hali tanlanmagan.';renderVocabResults($('[data-s72-vocab-search]')?.value||'');return;}const jump=e.target.closest('[data-s72-jump]');if(jump){const id=jump.dataset.s72Jump;const target=$('#'+id);if(target){e.preventDefault();target.scrollIntoView({behavior:'smooth',block:'start'});}return;}if(e.target.closest('[data-s72-copy-prompt]')){const prompt='Please act as an IELTS Speaking practice partner, not an official examiner. Ask one follow-up question at a time based only on the exact source prompt and my spoken answer. Do not invent a new IELTS test prompt. After I finish, identify only three high-impact grammar or lexical issues, quote my own wording briefly, explain the correction, and ask me to re-speak the improved answer. Do not assign an official IELTS band score; comment separately on fluency, vocabulary, grammar and pronunciation, and state that pronunciation requires listening to the audio.';const status=$('[data-s72-copy-status]');if(navigator.clipboard?.writeText){navigator.clipboard.writeText(prompt).then(()=>{if(status)status.textContent='Prompt nusxalandi.';}).catch(()=>{if(status)status.textContent='Clipboard ishlamadi; prompt matnini qo‘lda nusxalash kerak.';});}else if(status)status.textContent='Bu brauzer clipboard’ni qo‘llamaydi.';}}
 async function init(){const [a,b]=await Promise.all([fetch(DATA_URL,{cache:'no-cache',credentials:'same-origin'}),fetch(VOCAB_URL,{cache:'no-cache',credentials:'same-origin'})]);if(!a.ok)throw new Error('Stage 72 source map HTTP '+a.status);if(!b.ok)throw new Error('Speaking vocabulary index HTTP '+b.status);data=await a.json();vocab=await b.json();if(data.release!==VERSION||data.sources.filter(s=>s.available).length!==13||data.weekly_rotation.length!==12||data.daily_pattern.length!==7||data.study_blocks.reduce((n,x)=>n+x.minutes,0)!==65||vocab.count!==50)throw new Error('Stage 72 source map or curriculum contract invalid.');if(data.sources.some(s=>s.available&&(!s.pdf_page||!s.printed_page||!s.parts.includes('part2'))))throw new Error('An active Speaking source lacks a verified Part 2 locator.');document.addEventListener('click',onClick);document.addEventListener('input',onInput);document.addEventListener('change',onChange);global.addEventListener('pagehide',()=>{if(pdfUrl)global.URL.revokeObjectURL(pdfUrl);});global.IELTSBoostStage72Speaking=Object.freeze({version:VERSION,init,renderPanel,analyseTranscript,scoreSummary,nextTarget,getPlanForDay:d=>({day:d,week:week(d),source:weeklySource(week(d)),plan:plan(d),phase:phase(d)}),sourceCount:data.sources.filter(s=>s.available).length,weeklySources:data.weekly_rotation.length,phraseCategories:data.phrase_resource.category_pages.length,synonymCount:vocab.count,practiceMinutes:data.daily_minutes});CORE.render();return {version:VERSION,ready:true,sourceCount:data.sources.filter(s=>s.available).length,weeklySources:data.weekly_rotation.length,phraseCategories:data.phrase_resource.category_pages.length,synonymCount:vocab.count,practiceMinutes:data.daily_minutes};}
 global.IELTSBoostStage72Speaking=Object.freeze({version:VERSION,init,renderPanel:()=>''});
})(window,document);

  });
  registry.register("assets/js/stages/stage73-writing-task1.js", function stage4Factory_5() {
/* IELTS Boost Stage 73 · Academic Writing Task 1 Ultimate Masterclass */
(function (global) {
  'use strict';
  const VERSION = '73.0.0-writing-task1-ultimate';
  const DATA_URL = './data/stage73-task1-ultimate.json';
  let data = null;
  let initPromise = null;

  function validate(payload) {
    if (!payload || payload.release !== VERSION) throw new Error('Stage 73 release/data version mismatch.');
    const sources = payload.publisher_sources;
    if (!Array.isArray(sources) || sources.length !== 14) throw new Error('Stage 73 must contain 14 publisher source locators.');
    const ids = new Set();
    for (const source of sources) {
      if (!source.id || ids.has(source.id)) throw new Error('Stage 73 source IDs must be unique.');
      ids.add(source.id);
      if (!Number.isInteger(source.pdf_page) || source.pdf_page < 1 || !Number.isInteger(source.printed_page) || source.printed_page < 1) throw new Error(`Invalid PDF locator: ${source.id}`);
      if (!source.expected_file_name || source.verification?.status !== 'visually_verified') throw new Error(`Unverified publisher source must not be marked verified: ${source.id}`);
      if (source.prompt_text_included || source.chart_image_included || source.answer_key_included) throw new Error(`Publisher content must not be bundled: ${source.id}`);
    }
    if (payload.day_map?.days?.length !== 84) throw new Error('Stage 73 day map must contain 84 days.');
    if (payload.weekly_rotation?.length !== 12) throw new Error('Stage 73 week rotation must contain 12 weeks.');
    const totalMinutes = payload.daily_workflow?.reduce((sum, row) => sum + Number(row.minutes || 0), 0);
    if (totalMinutes !== 70 || payload.daily_lesson_minutes !== 70) throw new Error('Stage 73 learning flow must total 70 minutes.');
    if (payload.quality_gate?.target !== 9 || payload.quality_gate?.out_of !== 10) throw new Error('Stage 73 9/10 quality gate missing.');
    const monday = payload.day_map.days.filter(x => x.weekday === 'Dushanba' && x.use_type === 'first_attempt');
    const wednesday = payload.day_map.days.filter(x => x.weekday === 'Chorshanba' && x.use_type === 'first_attempt');
    if (monday.length !== 6 || wednesday.length !== 6) throw new Error('Stage 73 must schedule six first-attempt Mondays and Wednesdays.');
    if (payload.day_map.days.filter(x => x.use_type === 'learner_supplied_unseen').length < 8) throw new Error('Unseen mode must use learner-supplied prompts, not invented tasks.');
    return { sources: sources.length, days: payload.day_map.days.length, weeks: payload.weekly_rotation.length, workflowMinutes: totalMinutes,
      verifiedSources: sources.filter(x => x.verification?.status === 'visually_verified').length,
      coreFirstAttempts: monday.length + wednesday.length,
      sourceTypes: [...new Set(sources.map(x => x.visual_type))].length };
  }

  async function init() {
    if (initPromise) return initPromise;
    initPromise = (async () => {
      const response = await fetch(DATA_URL, { cache: 'no-cache', credentials: 'same-origin' });
      if (!response.ok) throw new Error(`Stage 73 data: HTTP ${response.status}`);
      const payload = await response.json();
      const summary = validate(payload);
      data = payload;
      return Object.freeze({ version: VERSION, ready: true, ...summary });
    })();
    try { return await initPromise; } catch (error) { initPromise = null; throw error; }
  }

  function getData() { return data ? JSON.parse(JSON.stringify(data)) : null; }
  function getDay(day) {
    if (!data) return null;
    const n = Number(day);
    const record = data.day_map.days.find(x => Number(x.day) === n);
    return record ? JSON.parse(JSON.stringify(record)) : null;
  }
  function getSource(id) {
    if (!data) return null;
    const source = data.publisher_sources.find(x => x.id === id);
    return source ? JSON.parse(JSON.stringify(source)) : null;
  }
  function qualityGate(checks) {
    const unique = [...new Set((Array.isArray(checks) ? checks : []).map(Number).filter(x => Number.isInteger(x) && x >= 0 && x < 10))];
    return Object.freeze({ checked: unique.length, required: 9, passed: unique.length >= 9, outOf: 10, meaning: 'Internal task-readiness checklist; not IELTS band.' });
  }

  global.IELTSBoostStage73Task1 = Object.freeze({ version: VERSION, init, getData, getDay, getSource, validate, qualityGate });
})(window);

  });
  registry.register("assets/js/stages/stage74-writing-task2.js", function stage4Factory_6() {
/* IELTS Boost · Stage 74 · Academic Writing Task 2 Ultimate Masterclass */
(function (global) {
  'use strict';
  const VERSION = '74.0.0-writing-task2-ultimate';
  const DATA_URL = './data/stage74-task2-ultimate.json';
  let data = null;
  let initPromise = null;

  function validate(payload) {
    if (!payload || payload.release !== VERSION) throw new Error('Stage 74 release/data version mismatch.');
    const sources = payload.publisher_sources;
    if (!Array.isArray(sources) || sources.length !== 14) throw new Error('Stage 74 requires 14 source locators.');
    const ids = new Set();
    for (const s of sources) {
      if (!s.id || ids.has(s.id)) throw new Error('Stage 74 source IDs must be unique.');
      ids.add(s.id);
      if (!Number.isInteger(s.pdf_page) || s.pdf_page < 1 || !Number.isInteger(s.printed_page) || s.printed_page < 1) throw new Error(`Invalid Task 2 PDF locator: ${s.id}`);
      if (!s.expected_file_name || !s.source_file || !s.source) throw new Error(`Missing source/file identity: ${s.id}`);
      if (s.prompt_text_included || s.prompt_image_included || s.answer_key_included) throw new Error(`Copyright-protected source payload included: ${s.id}`);
      const verified = ['visually_verified', 'prior_verified_registry'].includes(s.verification?.status);
      if (!verified) throw new Error(`Unverified publisher source cannot enter the verified source bank: ${s.id}`);
    }
    const days = payload.day_map?.days;
    if (!Array.isArray(days) || days.length !== 84) throw new Error('Stage 74 must contain an 84-day map.');
    if (days.filter(d => d.task2_scheduled).length !== 60) throw new Error('Stage 74 must preserve 60 Task 2 scheduled days.');
    if (payload.weekly_rotation?.length !== 12) throw new Error('Stage 74 must contain 12 weekly rotations.');
    const fridayFirst = days.filter(d => d.use_type === 'timed_unseen_full_essay');
    if (fridayFirst.length !== 10 || fridayFirst.some(d => !ids.has(d.source_id))) throw new Error('Stage 74 requires 10 Friday publisher first-attempt opportunities.');
    if (days.filter(d => d.use_type === 'learner_supplied_unseen_full_essay').length !== 2) throw new Error('Weeks 11–12 must use learner-supplied unseen prompts, not invented prompts.');
    if (payload.daily_lesson_minutes !== 70) throw new Error('Stage 74 learning workflow must match 70 minutes.');
    const workflows = payload.daily_workflows || {};
    for (const day of ['Tuesday','Thursday','Friday','Saturday','Sunday']) {
      const total = (workflows[day] || []).reduce((n, x) => n + Number(Array.isArray(x) ? x[1] : (x.minutes || 0)), 0);
      if (total !== 70) throw new Error(`${day} workflow must total 70 minutes, received ${total}.`);
    }
    if (payload.quality_gate?.target !== 9 || payload.quality_gate?.out_of !== 10) throw new Error('Stage 74 internal 9/10 readiness gate is missing.');
    if (payload.scoring_policy?.ielts_scale !== '0–9 only') throw new Error('IELTS band scale must remain 0–9.');
    if (payload.rights_audit?.prompt_text_included !== false || payload.rights_audit?.prompt_images_included !== false || payload.rights_audit?.candidate_answers_included !== false || payload.rights_audit?.answer_keys_included !== false) throw new Error('Stage 74 rights audit must confirm no publisher text/images/answers are bundled.');
    return {
      sources: sources.length,
      visuallyVerifiedNewSources: sources.filter(s => s.verification?.status === 'visually_verified').length,
      carriedForwardSources: sources.filter(s => s.verification?.status === 'prior_verified_registry').length,
      days: days.length,
      scheduledDays: days.filter(d => d.task2_scheduled).length,
      weeks: payload.weekly_rotation.length,
      workflowMinutes: payload.daily_lesson_minutes,
      fridayFirstAttempts: fridayFirst.length,
      learnerSuppliedUnseen: days.filter(d => d.use_type === 'learner_supplied_unseen_full_essay').length
    };
  }

  async function init() {
    if (initPromise) return initPromise;
    initPromise = (async () => {
      const r = await fetch(DATA_URL, { cache: 'no-cache', credentials: 'same-origin' });
      if (!r.ok) throw new Error(`Stage 74 data: HTTP ${r.status}`);
      const payload = await r.json();
      const summary = validate(payload);
      data = payload;
      return Object.freeze({ version: VERSION, ready: true, ...summary });
    })();
    try { return await initPromise; } catch (e) { initPromise = null; throw e; }
  }
  const clone = x => x == null ? null : JSON.parse(JSON.stringify(x));
  function getData() { return clone(data); }
  function getDay(day) { return data ? clone(data.day_map.days.find(x => Number(x.day) === Number(day))) : null; }
  function getSource(id) { return data ? clone(data.publisher_sources.find(x => x.id === id)) : null; }
  function qualityGate(checks) {
    const unique = [...new Set((Array.isArray(checks) ? checks : []).map(Number).filter(x => Number.isInteger(x) && x >= 0 && x < 10))];
    return Object.freeze({ checked: unique.length, required: 9, passed: unique.length >= 9, outOf: 10, meaning: 'Internal task-completion checklist only; not IELTS band.' });
  }
  function weightedWriting(task1, task2) {
    const a = Number(task1), b = Number(task2);
    if (!Number.isFinite(a) || !Number.isFinite(b) || a < 0 || a > 9 || b < 0 || b > 9) throw new TypeError('Task 1 and Task 2 formative values must be on 0–9 scale.');
    return Number(((a + 2 * b) / 3).toFixed(2));
  }
  global.IELTSBoostStage74Task2 = Object.freeze({ version: VERSION, init, validate, getData, getDay, getSource, qualityGate, weightedWriting });
})(window);

  });
  registry.register("assets/js/stages/stage75-unified-focus.js", function stage4Factory_7() {
/* IELTS Boost · Stage 75 · Unified Focus, Error Intelligence & Practice Arena
 * Evidence-led, local-first. No publisher prompts, no automated language correctness claims,
 * no leaderboard, no forced countdown. Existing records are aggregated read-only; new records
 * are saved to the canonical core state and therefore remain part of normal device backups.
 */
(function (global, document) {
  'use strict';
  const VERSION = '75.0.0-unified-focus';
  const DATA_URL = './data/stage75-focus-arena.json';
  const CORE = global.__IELTS_BOOST_CORE__;
  const ADV = global.__IELTS_BOOST_ADVANCED_STUDIO__;
  let config = null;
  let initPromise = null;
  let activeView = 'overview';
  let errorFilter = 'all';
  let errorStatusFilter = 'open';
  let errorSearch = '';
  const SKILLS = [
    { id:'reading', label:'Reading' },
    { id:'listening', label:'Listening' },
    { id:'writing1', label:'Writing Task 1' },
    { id:'writing2', label:'Writing Task 2' },
    { id:'speaking', label:'Speaking' }
  ];
  const $ = (selector, root=document) => root.querySelector(selector);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const clamp = (value, min, max) => Math.max(min, Math.min(max, Number(value) || 0));
  const isoDay = () => new Date().toISOString().slice(0,10);
  const uid = prefix => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`;
  const coreSnapshot = () => CORE?.getStateSnapshot?.() || {};
  const advancedSnapshot = () => ADV?.getStateSnapshot?.() || {};
  const norm = value => String(value ?? '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
  const skillLabel = id => SKILLS.find(x => x.id === id)?.label || (id === 'general' ? 'General / aniqlanmagan' : String(id || 'General'));
  const resolveSkill = value => {
    const s = norm(value);
    if (/reading/.test(s)) return 'reading';
    if (/listening/.test(s)) return 'listening';
    if (/speaking|pronunciation|fluency/.test(s)) return 'speaking';
    if (/task.?1|writing1|academic writing task 1/.test(s)) return 'writing1';
    if (/task.?2|writing2|writing/.test(s)) return 'writing2';
    return 'general';
  };
  function savedFocus(state = coreSnapshot()) {
    const row = state.stage75Unified;
    if (!row || typeof row !== 'object' || Array.isArray(row)) return {
      schema:1, resolutions:{}, arena:{selectedErrorId:'', repairDraft:'', transferEvidence:'', diagnosedCause:'', history:[]},
      adaptive:{intensity:'balanced', selectedSkill:'auto', completedSteps:{}}, createdAt:new Date().toISOString()
    };
    const arena=Object.assign({selectedErrorId:'',repairDraft:'',transferEvidence:'',diagnosedCause:'',transferId:'',history:[]}, row.arena || {});
    arena.history=Array.isArray(arena.history)?arena.history.filter(x=>x&&typeof x==='object').slice(-200):[];
    const adaptive=Object.assign({intensity:'balanced',selectedSkill:'auto',completedSteps:{}}, row.adaptive || {});
    if(!['light','balanced','deep'].includes(adaptive.intensity))adaptive.intensity='balanced';
    if(!['auto',...SKILLS.map(x=>x.id)].includes(adaptive.selectedSkill))adaptive.selectedSkill='auto';
    return {
      schema:1,
      resolutions: row.resolutions && typeof row.resolutions === 'object' && !Array.isArray(row.resolutions) ? row.resolutions : {},
      arena,
      adaptive,
      createdAt: row.createdAt || new Date().toISOString(),
      updatedAt: row.updatedAt || null
    };
  }
  let model = savedFocus();
  function save(mutator) {
    if (!CORE?.updateState) throw new Error('Core state API topilmadi; progress xavfsiz saqlanmadi.');
    CORE.updateState(state => {
      const current = savedFocus(state);
      if (typeof mutator === 'function') mutator(current, state);
      current.schema = 1;
      current.updatedAt = new Date().toISOString();
      state.stage75Unified = current;
      model = current;
    }, false);
    return true;
  }
  function canonicalId(source, item, fallback='') {
    if (item?.id) return String(item.id);
    const text = [source, item?.skill, item?.type, item?.what, item?.actual, item?.day, fallback].map(x=>String(x??'')).join('|');
    let h = 2166136261;
    for (let i=0;i<text.length;i++) { h ^= text.charCodeAt(i); h = Math.imul(h,16777619); }
    return `legacy-${(h>>>0).toString(36)}`;
  }
  function aggregateErrors() {
    const core = coreSnapshot();
    const adv = advancedSnapshot();
    const state60 = global.IELTSBoostStage60?.getState?.() || {};
    const rows = [];
    const seen = new Set();
    const add = (source, item, extra={}) => {
      if (!item || typeof item !== 'object') return;
      const skill = resolveSkill(extra.skill || item.skill || item.section || item.type || extra.defaultSkill || item.kind || '');
      const id = canonicalId(source, item, extra.fallback || '');
      const duplicateKey = `${id}|${skill}`;
      if (seen.has(duplicateKey)) return;
      seen.add(duplicateKey);
      const resolvedByMap = Object.prototype.hasOwnProperty.call(model.resolutions || {}, id) ? !!model.resolutions[id] : (item.resolved === true || item.status === 'repaired');
      rows.push({
        id, source: (item.source==='stage75-unified-error-lab'?'Unified Error Lab':(item.source||source)),
        skill,
        skillLabel: skillLabel(skill),
        kind: String(item.kind || item.type || item.category || extra.kind || 'Practice review').slice(0,100),
        what: String(item.what || item.actual || item.issue || item.questionNote || item.note || item.question || extra.what || 'Learner logged an issue').slice(0,600),
        cause: String(item.cause || item.reason || item.reasoning || '').slice(0,600),
        fix: String(item.fix || item.repair || item.action || '').slice(0,600),
        evidence: String(item.evidence || item.location || '').slice(0,500),
        day: Number(item.day || extra.day || 0) || null,
        date: String(item.date || item.at || item.createdAt || '').slice(0,40),
        resolved: resolvedByMap,
        provenance: item.provenance || item.source || extra.provenance || source,
        raw: item
      });
    };
    (Array.isArray(core.errors) ? core.errors : []).forEach(x => add('Core Error Log', x));
    (Array.isArray(adv.errors) ? adv.errors : []).forEach(x => add('Advanced Studio', x));
    (Array.isArray(state60.errors) ? state60.errors : []).forEach(x => add('Listening Hub', x, {defaultSkill:'listening'}));
    Object.entries(core.stage65Reading || {}).forEach(([day, session]) => {
      (session?.loggedErrors || []).forEach(x => add('Reading Studio', x, {skill:'reading',day,kind:`Reading ${x.code || ''}`,what:`${x.label || x.code || 'Reading error'} · Count ${x.count || 1}`,fallback:`${day}-${x.code}`}));
    });
    Object.entries(core.stage70Reading || {}).forEach(([day, session]) => {
      (session?.evidence || []).filter(x => ['incorrect','unsure'].includes(x.outcome)).forEach(x => add('Reading Evidence Ledger', x, {skill:'reading',day,kind:x.outcome==='incorrect'?'Incorrect evidence check':'Uncertain evidence check',what:x.question || 'Reading evidence needs review',fallback:`${day}-${x.id || x.question}`}));
    });
    (core.stage71Listening?.reviews || []).filter(x => ['incorrect','unsure'].includes(x.outcome)).forEach(x => add('Listening Review Log', x, {skill:'listening',kind:x.errorId || x.questionTypeId || 'Listening review',what:x.questionNote || x.reasoning || 'Listening answer needs review'}));
    Object.entries(core.stage72Speaking?.days || {}).forEach(([day, row]) => {
      (row?.errors || []).filter(x => x && (x.actual || x.repair || x.type)).forEach((x,i)=>add('Speaking Studio',x,{skill:'speaking',day,kind:x.type || 'Speaking error',what:x.actual || 'Speaking issue recorded',fix:x.repair || '',cause:x.reason || '',fallback:`${day}-s72-${i}`}));
    });
    rows.sort((a,b)=>String(b.date).localeCompare(String(a.date)) || (b.day||0)-(a.day||0));
    return rows;
  }
  function scoreRows() {
    const core = coreSnapshot();
    const adv = advancedSnapshot();
    const rows = [];
    Object.entries(core.scores || {}).forEach(([key, value]) => {
      const match = /^(\d+):(reading|listening|writing|speaking)$/.exec(key);
      if (!match || !value || !Number.isFinite(Number(value.score))) return;
      const skill = match[2] === 'writing' ? 'writing2' : match[2];
      rows.push({skill, score:Number(value.score), day:Number(match[1]), date:value.submittedAt || '', source:'Core daily review'});
    });
    (Array.isArray(adv.scores) ? adv.scores : []).forEach(x => {
      const skill = resolveSkill(x.type || x.skill || 'writing');
      if (Number.isFinite(Number(x.score))) rows.push({skill,score:Number(x.score),day:Number(x.day)||null,date:x.date||x.createdAt||'',source:x.provenance||'Advanced Studio'});
    });
    Object.entries(core.stage72Speaking?.days || {}).forEach(([day,row]) => {
      const scores = row?.scores || {};
      const vals = ['fluency','lexical','grammar','pronunciation'].map(k=>Number(scores[k])).filter(Number.isFinite);
      if (vals.length) rows.push({skill:'speaking',score:vals.reduce((a,b)=>a+b,0)/vals.length,day:Number(day),date:row.updatedAt||'',source:'Speaking self-review'});
    });
    Object.entries(core.writingReviews || {}).forEach(([day,row]) => {
      for (const task of ['task1','task2']) {
        const review=row?.[task];
        const score=Number(review?.score);
        if (review && Number.isFinite(score) && score>=0 && score<=10) rows.push({skill:task==='task1'?'writing1':'writing2',score,day:Number(day),date:review.reviewedAt||'',source:`Writing ${task.toUpperCase()} four-criterion review`});
      }
    });
    return rows.filter(x=>x.score>=0&&x.score<=10).sort((a,b)=>String(a.date).localeCompare(String(b.date)) || (a.day||0)-(b.day||0));
  }
  function adaptiveProfile() {
    const errors = aggregateErrors();
    const scores = scoreRows();
    const bySkill = SKILLS.map(skill => {
      const open = errors.filter(x=>x.skill===skill.id&&!x.resolved);
      const closed = errors.filter(x=>x.skill===skill.id&&x.resolved);
      const results = scores.filter(x=>x.skill===skill.id).slice(-6);
      const latest = results.at(-1)?.score ?? null;
      const previous = results.at(-2)?.score ?? null;
      const drop = latest!==null&&previous!==null ? previous-latest : 0;
      const low = results.filter(x=>x.score<6.5).length;
      const scorePressure = results.length ? results.reduce((sum,x)=>sum+Math.max(0,6.5-x.score),0)/Math.max(1,results.length) : 0;
      const pressure = open.length*1.25 + low*0.7 + scorePressure + (drop>=0.8?1.2:0);
      const samples = open.length + closed.length + results.length;
      return {id:skill.id,label:skill.label,open:open.length,closed:closed.length,results:results.length,latest,previous,drop,low,pressure,samples};
    }).sort((a,b)=>b.pressure-a.pressure || b.samples-a.samples);
    const totalSamples = bySkill.reduce((n,x)=>n+x.samples,0);
    const priority = bySkill[0];
    const confidence = priority.samples>=15?'high':priority.samples>=5?'medium':'low';
    let reason = priority.samples===0 ? 'Hozircha bu skill bo‘yicha yetarli kuzatuv yo‘q. Birinchi real mashg‘ulot natijasini qayd et.' : `${priority.open} ta ochiq xato, ${priority.results} ta baholangan urinish va ${priority.low} ta 6.5 dan past practice natijasi hisobga olindi.`;
    if (priority.drop>=0.8) reason += ` Oxirgi ikki qayd orasida ${priority.drop.toFixed(1)} punkt pasayish kuzatilgan.`;
    const steps = priority.samples===0
      ? ['Bir skill mashqini bajargach, natija va dalilni Studio’da saqla.','Birinchi xatoni sabab va repair bilan qayd et.']
      : [`${priority.label} bo‘yicha eng so‘nggi ochiq xatoni tanla va sababini tekshir.`,`Repair harakatini bajarib, boshqa prompt yoki yangi materialda qayta sinab ko‘r.`,`Natijani dalil bilan qayd et; completion’ni mastery deb hisoblama.`];
    return {priority,bySkill,totalSamples,confidence,reason,steps,errors:errors.length,openErrors:errors.filter(x=>!x.resolved).length,scores:scores.length};
  }
  function skillFilterOptions(value='all') {
    return `<option value="all" ${value==='all'?'selected':''}>Barcha skill</option>${SKILLS.map(x=>`<option value="${x.id}" ${value===x.id?'selected':''}>${x.label}</option>`).join('')}<option value="general" ${value==='general'?'selected':''}>General / aniqlanmagan</option>`;
  }
  function visibleErrors() {
    const rows = aggregateErrors();
    const filter = errorFilter || 'all';
    const status = errorStatusFilter || 'open';
    const q=norm(errorSearch);
    return rows.filter(x=>(filter==='all'||x.skill===filter)&&(status==='all'||(status==='open'?!x.resolved:x.resolved))&&(!q||norm([x.skillLabel,x.source,x.kind,x.what,x.cause,x.fix,x.evidence].join(' ')).includes(q)));
  }
  function errorForm() {
    return `<details class="s75-panel s75-form-disclosure"><summary>Yangi xato qayd etish <span>faqat real mashqdan keyin</span></summary>
      <div class="s75-form-grid"><label>Skill<select id="s75-new-skill">${SKILLS.map(x=>`<option value="${x.id}">${x.label}</option>`).join('')}</select></label>
      <label>Xato turi<select id="s75-new-kind"><option>Evidence / comprehension</option><option>Task response / relevance</option><option>Coherence / idea development</option><option>Lexical precision / collocation</option><option>Grammar accuracy</option><option>Pronunciation / fluency</option><option>Paraphrase / distractor</option><option>Time / task management</option></select></label>
      <label class="s75-wide">Nima xato bo‘ldi?<textarea id="s75-new-what" rows="2" maxlength="600" placeholder="O‘z javobingdagi yoki mashqdagi aniq muammo"></textarea></label>
      <label class="s75-wide">Asosiy sabab<textarea id="s75-new-cause" rows="2" maxlength="600" placeholder="Dalilga tayangan sabab; shunchaki taxmin emas"></textarea></label>
      <label class="s75-wide">Repair harakati<textarea id="s75-new-fix" rows="2" maxlength="600" placeholder="Keyingi urinishda aynan nima qilasan?"></textarea></label>
      <label class="s75-wide">Manba / task ID / dalil <input id="s75-new-evidence" maxlength="180" placeholder="Masalan: Cambridge 18 · Test 2 · Q3 (PDF matnini ko‘chirish shart emas)"></label>
      </div><div class="s75-actions"><button type="button" class="s75-primary" data-s75-action="save-error">Xatoni saqlash</button><span class="s75-muted">Yangi qayd eski Error Log’ga ham ulanadi.</span></div></details>`;
  }
  function overviewView() {
    const profile=adaptiveProfile(),rows=profile.bySkill;
    const active=profile.priority;
    const history=model.arena?.history||[];
    const done=history.filter(x=>x.completed).length;
    const day=clamp(CORE?.getDay?.()||1,1,84);
    return `<div class="s75-welcome"><div><span class="s75-eyebrow">STAGE 75 · YOUR LEARNING FOCUS</span><h2>Bugun faqat eng muhim bitta narsaga e’tibor ber.</h2><p>Bir joyda xatolar, keyingi qadamlar va qisqa amaliy challenge. Bosimni oshirmasdan, keyingi aniq qadamni ko‘rsatadi.</p></div><div class="s75-day-pill">Kun ${day} / 84</div></div>
      <div class="s75-quick-stats"><article><small>Ochiq xatolar</small><b>${profile.openErrors}</b><span>yopilmagan qaydlar</span></article><article><small>Mashg‘ulot baholari</small><b>${profile.scores}</b><span>saqlangan natijalar</span></article><article><small>Bajarilgan repair</small><b>${done}</b><span>bajarilgan challenge</span></article></div>
      <section class="s75-panel s75-next"><div class="s75-panel-head"><div><span class="s75-eyebrow">NEXT BEST STEP</span><h3>${esc(active.label)} · asosiy fokus</h3></div><span class="s75-confidence ${profile.confidence}">${profile.confidence==='high'?'Dalil ko‘p':profile.confidence==='medium'?'O‘rta dalil':'Boshlang‘ich signal'}</span></div><p>${esc(profile.reason)}</p><ol>${profile.steps.slice(0,2).map(x=>`<li>${esc(x)}</li>`).join('')}</ol><div class="s75-actions"><button type="button" class="s75-primary" data-s75-view="arena">Repair challenge’ni boshlash</button><button type="button" class="s75-secondary" data-s75-view="adaptive">Tavsiya sababini ko‘rish</button></div></section>
      <section class="s75-panel"><div class="s75-panel-head"><div><h3>Skill signallari</h3><p class="s75-muted">Faqat mavjud qaydlar. Kam ma’lumot bo‘lsa, tizim buni yashirmaydi.</p></div></div><div class="s75-skill-list">${rows.map(x=>{const width=Math.min(100,Math.round(x.pressure/Math.max(1,rows[0].pressure||1)*100));return `<div class="s75-skill-row"><div><b>${esc(x.label)}</b><small>${x.open} ochiq · ${x.results} baholash</small></div><div class="s75-meter" role="img" aria-label="${esc(x.label)} relative review pressure"><span style="width:${width}%"></span></div><strong>${x.samples?x.pressure.toFixed(1):'—'}</strong></div>`;}).join('')}</div><p class="s75-footnote">Chiziq — boshqa skill’lar bilan solishtirilgan review ustuvorligi, IELTS band yoki obyektiv qobiliyat o‘lchovi emas.</p></section>
      <details class="s75-panel s75-method"><summary>Adaptive tizim qanday qaror qiladi?</summary><p>Ochiq xatolar, so‘nggi practice natijalari, 6.5 dan past formative qaydlar va yetarli namuna bo‘lsa natija pasayishi. Har bir signalning manbasi ko‘rsatiladi. Aynan tanlangan skill bo‘yicha kamida 5 ta kuzatuv bo‘lmasa confidence yuqori deb chiqmaydi. Ustuvorlik qoidalari deterministik; yashirin AI taxmini yo‘q.</p><p>Progress ma’lumotlari qurilmada saqlanadi. Boshqa qurilmada davom etish uchun platformaning umumiy backup funksiyasidan foydalan.</p></details>`;
  }
  function errorsView() {
    const rows=visibleErrors();
    return `<section class="s75-panel"><div class="s75-panel-head"><div><span class="s75-eyebrow">UNIFIED ERROR LAB</span><h3>Barcha skill xatolari bir joyda</h3><p class="s75-muted">Avvalgi modullardagi qaydlar birlashtirib ko‘rsatiladi; eski ma’lumotlar ko‘chirilmaydi yoki o‘zgartirilmaydi.</p></div><span class="s75-count">${aggregateErrors().length} records</span></div>
      <div class="s75-filter-row"><label>Skill<select id="s75-error-filter">${skillFilterOptions(errorFilter)}</select></label><label>Status<select id="s75-error-status-filter"><option value="open" ${errorStatusFilter==='open'?'selected':''}>Ochiq</option><option value="all" ${errorStatusFilter==='all'?'selected':''}>Barchasi</option><option value="done" ${errorStatusFilter==='done'?'selected':''}>Tuzatilgan</option></select></label><label class="s75-wide">Xatolar ichidan qidirish<input id="s75-error-search" type="search" maxlength="100" value="${esc(errorSearch)}" placeholder="Skill, xato, sabab yoki manba…"></label></div>
      <div class="s75-error-list">${rows.slice(0,30).map(x=>`<article class="s75-error-card ${x.resolved?'resolved':''}"><div class="s75-error-top"><span class="s75-skill-chip">${esc(x.skillLabel)}</span><small>${esc(x.source)}${x.day?` · Day ${x.day}`:''}</small><span class="s75-state">${x.resolved?'Tuzatilgan':'Ochiq'}</span></div><h4>${esc(x.kind)}</h4><p>${esc(x.what)}</p>${x.cause?`<p><b>Sabab:</b> ${esc(x.cause)}</p>`:''}${x.fix?`<p><b>Repair:</b> ${esc(x.fix)}</p>`:''}${x.evidence?`<small>Dalil: ${esc(x.evidence)}</small>`:''}<div class="s75-actions"><button type="button" class="s75-secondary" data-s75-action="resolve" data-s75-id="${esc(x.id)}">${x.resolved?'Qayta ochish':'Tuzatildi deb belgilash'}</button><button type="button" class="s75-ghost" data-s75-action="mission" data-s75-id="${esc(x.id)}">Repair challenge</button></div></article>`).join('') || '<div class="s75-empty"><b>Bu filterda qayd yo‘q.</b><p>Yangi IELTS mashqini bajarganingdan keyin real xatoni qo‘shishing mumkin. Tizim o‘zidan savol yoki xato to‘qimaydi.</p></div>'}</div>
      ${aggregateErrors().length>30?'<p class="s75-muted">Birinchi 30 ta yozuv ko‘rsatilmoqda; filter orqali toraytir.</p>':''}</section>${errorForm()}`;
  }
  function adaptiveView() {
    const p=adaptiveProfile();
    const intensity=model.adaptive?.intensity||'balanced';
    const current=model.adaptive?.selectedSkill||'auto';
    const priority=current==='auto'?p.priority:p.bySkill.find(x=>x.id===current)||p.priority;
    const count=intensity==='light'?1:intensity==='deep'?3:2;
    return `<section class="s75-panel"><div class="s75-panel-head"><div><span class="s75-eyebrow">TRANSPARENT ADAPTIVE ENGINE</span><h3>Keyingi mashg‘ulotni dalil bilan tanla</h3><p class="s75-muted">Tavsiya sababini va ma’lumot yetarliligini ko‘rishing mumkin.</p></div><span class="s75-confidence ${p.confidence}">${p.confidence.toUpperCase()} signal</span></div>
      <div class="s75-form-grid"><label>Qo‘shimcha mashq darajasi<select id="s75-intensity"><option value="light" ${intensity==='light'?'selected':''}>Yengil · 1 qadam</option><option value="balanced" ${intensity==='balanced'?'selected':''}>Muvozanatli · 2 qadam</option><option value="deep" ${intensity==='deep'?'selected':''}>Chuqur · 3 qadam</option></select></label><label>Fokus tanlash<select id="s75-priority-skill"><option value="auto" ${current==='auto'?'selected':''}>Tizim tavsiyasi · ${esc(p.priority.label)}</option>${SKILLS.map(x=>`<option value="${x.id}" ${current===x.id?'selected':''}>${x.label}</option>`).join('')}</select></label></div>
      <article class="s75-recommend"><span class="s75-eyebrow">RECOMMENDED FOCUS</span><h4>${esc(priority.label)}</h4><p>${esc(priority.open)} ta ochiq xato · ${priority.results} ta baholangan natija · ${priority.low} ta pastroq formative natija.</p><ol>${(priority.samples===0?['Avval real mashg‘ulotni bajaring va natijani saqlang.']:p.steps).slice(0,count).map(x=>`<li>${esc(x)}</li>`).join('')}</ol><button type="button" class="s75-primary" data-s75-action="use-focus" data-skill="${priority.id}">Shu skill uchun challenge tuz</button></article>
      <div class="s75-signal-table">${p.bySkill.map(x=>`<div><b>${esc(x.label)}</b><span>${x.samples} kuzatuv</span><span>${x.open} ochiq xato</span><strong>${x.latest===null?'Baho yo‘q':`${x.latest.toFixed(1)} / 10 mashq`}</strong></div>`).join('')}</div>
      <p class="s75-footnote">Bu 0–10 qiymatlar platformadagi avvalgi practice qaydlari bo‘lishi mumkin; ular IELTS 0–9 bandiga avtomatik aylantirilmaydi. Completion soni mastery emas. Ma’lumot oz bo‘lsa, confidence past qoladi.</p></section>`;
  }
  function arenaView() {
    const errors=aggregateErrors().filter(x=>!x.resolved);
    const arena=model.arena||{};
    const selected=errors.find(x=>x.id===arena.selectedErrorId)||errors[0]||null;
    const history=(arena.history||[]).filter(x=>x&&x.completed);
    const selectedMarkup=selected?`<div class="s75-selected-error"><span class="s75-skill-chip">${esc(selected.skillLabel)}</span><h4>${esc(selected.kind)}</h4><p>${esc(selected.what)}</p>${selected.cause?`<small>Oldingi sabab qaydi: ${esc(selected.cause)}</small>`:''}</div>`:'<div class="s75-empty"><b>Hozircha repair qilinadigan ochiq xato yo‘q.</b><p>Avval real Reading, Listening, Writing yoki Speaking mashqini bajaring, so‘ng xato dalilini Error Lab’da qayd eting. Arena tayyor test savollarini uydirmaydi.</p></div>';
    return `<section class="s75-panel"><div class="s75-panel-head"><div><span class="s75-eyebrow">PRACTICE ARENA · QUIET MODE</span><h3>Repair Sprint</h3><p class="s75-muted">O‘zingning haqiqiy xatongni tanla, sababini tushuntir, tuzat va yangi topshiriqda qayta tekshir.</p></div><span class="s75-count">${history.length} completed</span></div>
      <div class="s75-arena-intro"><div class="s75-arena-step"><b>01</b><span>Diagnose</span></div><div class="s75-arena-step"><b>02</b><span>Repair</span></div><div class="s75-arena-step"><b>03</b><span>Transfer</span></div></div>
      ${selected?`<label class="s75-label">Qaysi xato ustida ishlaysan?<select id="s75-arena-error">${errors.map(x=>`<option value="${esc(x.id)}" ${x.id===selected.id?'selected':''}>${esc(x.skillLabel)} · ${esc(x.kind)} · ${esc(x.what.slice(0,65))}</option>`).join('')}</select></label>`:''}
      ${selectedMarkup}
      ${selected?`<div class="s75-arena-grid"><label>1. Sababini o‘z so‘zing bilan izohla<textarea id="s75-arena-cause" rows="3" maxlength="600" placeholder="Nima sababdan xato yuz berdi?">${esc(arena.diagnosedCause||'')}</textarea></label><label>2. Tuzatilgan javob / aniq repair<textarea id="s75-arena-repair" rows="3" maxlength="1000" placeholder="O‘zingning tuzatilgan javobing yoki repair qadaming">${esc(arena.repairDraft||'')}</textarea></label><label>3. Yangi prompt / manba ID<input id="s75-arena-transfer-id" maxlength="160" placeholder="Boshqa test, yangi passage, yangi recording yoki essay ID" value="${esc(arena.transferId||'')}"></label><label>4. Transfer dalili<textarea id="s75-arena-transfer" rows="3" maxlength="1000" placeholder="Yangi topshiriqda nima o‘zgardi? Javobni qaysi dalil bilan tasdiqlading?">${esc(arena.transferEvidence||'')}</textarea></label></div><label class="s75-confirm"><input type="checkbox" id="s75-arena-confirm"> Men bu repair’ni boshqa, yangi prompt/materialda amalda sinab ko‘rdim.</label><div class="s75-actions"><button type="button" class="s75-primary" data-s75-action="complete-mission" data-error-id="${esc(selected.id)}">Transfer dalilini saqlash</button><span class="s75-muted">Yozilgan dalilni tizim avtomatik to‘g‘ri deb baholamaydi.</span></div>`:''}
      <div class="s75-history"><h4>Mission history</h4>${history.slice().reverse().slice(0,6).map(x=>`<div><b>${esc(skillLabel(x.skill))}</b><span>${esc(x.errorKind)} · ${esc(x.date)} · ${esc(x.transferId)}</span></div>`).join('')||'<p class="s75-muted">Hali completed mission yo‘q.</p>'}</div>
      <p class="s75-footnote">Arena credits — bajarilgan evidence workflow soni, bilim darajasi yoki IELTS band emas. Leaderboard, streak penalty va majburiy vaqt cheklovi yo‘q.</p></section>`;
  }
  function render() {
    if (!config) return '<section class="s75-panel"><p>Stage 75 yuklanmoqda…</p></section>';
    const views={overview:overviewView,errors:errorsView,adaptive:adaptiveView,arena:arenaView};
    const view=views[activeView]?activeView:'overview';
    return `<section class="s75-root" aria-label="Unified Focus Hub"><nav class="s75-subnav" role="tablist" aria-label="My Focus bo‘limlari">${[['overview','Bugungi fokus'],['errors','Error Lab'],['adaptive','Adaptive'],['arena','Practice Arena']].map(([id,label])=>`<button type="button" role="tab" id="s75-tab-${id}" aria-controls="s75-content" data-s75-view="${id}" class="${view===id?'active':''}" aria-selected="${view===id?'true':'false'}" tabindex="${view===id?'0':'-1'}">${label}</button>`).join('')}</nav><section class="s75-content" id="s75-content" role="tabpanel" aria-labelledby="s75-tab-${view}" tabindex="0">${views[view]()}</section></section>`;
  }
  function notify(message) {
    let node=$('#s75-status');
    if (!node) { node=document.createElement('div'); node.id='s75-status'; node.className='s75-status'; node.setAttribute('role','status'); node.setAttribute('aria-live','polite'); document.body.appendChild(node); }
    node.textContent=message; node.classList.add('show');
    clearTimeout(node._timer); node._timer=setTimeout(()=>node.classList.remove('show'),2600);
  }
  function refresh() {
    const host=$('#ib4050-tabpanel');
    if (host && ADV?.getStateSnapshot?.()?.activeTab==='focus') host.innerHTML=render();
  }
  function saveError() {
    const skill=$('#s75-new-skill')?.value||'reading';
    const kind=$('#s75-new-kind')?.value||'Practice error';
    const what=$('#s75-new-what')?.value?.trim()||'';
    const cause=$('#s75-new-cause')?.value?.trim()||'';
    const fix=$('#s75-new-fix')?.value?.trim()||'';
    const evidence=$('#s75-new-evidence')?.value?.trim()||'';
    if (what.length<8 || cause.length<10 || fix.length<10) throw new Error('Xato tavsifi, sabab va repair har biri aniqroq yozilsin (kamida 8–10 belgi).');
    const item={id:uid('S75E'),day:clamp(CORE?.getDay?.()||1,1,84),skill:skillLabel(skill),type:kind,what,cause,fix,evidence,date:isoDay(),resolved:false,source:'stage75-unified-error-lab',provenance:'Learner-entered practice record'};
    CORE.updateState(state=>{state.errors=Array.isArray(state.errors)?state.errors:[];state.errors.push(item);state.errors=state.errors.slice(-1500);},false);
    notify('Yangi xato umumiy Error Log’ga saqlandi.'); refresh();
  }
  function markResolved(id) {
    const all=aggregateErrors();
    if (!all.some(x=>x.id===id)) throw new Error('Tanlangan xato topilmadi.');
    const current=all.find(x=>x.id===id).resolved===true;
    const nextResolved=!current;
    save((focus, state)=>{
      focus.resolutions=focus.resolutions||{};
      focus.resolutions[id]=nextResolved;
      if (Array.isArray(state.errors)) {
        const row=state.errors.find(x=>String(x.id||'')===id);
        if (row) row.resolved=nextResolved;
      }
    });
    notify(nextResolved?'Xato tuzatildi deb belgilandi.':'Xato qayta ochildi.'); refresh();
  }
  function setArenaField(key, value) {
    save(focus=>{focus.arena=focus.arena||{};focus.arena[key]=String(value||'').slice(0,1000);});
  }
  function selectMission(id) {
    save(focus=>{focus.arena=focus.arena||{};focus.arena.selectedErrorId=id;focus.arena.diagnosedCause='';focus.arena.repairDraft='';focus.arena.transferId='';focus.arena.transferEvidence='';});
    activeView='arena'; refresh();
  }
  function completeMission(errorId) {
    const issue=aggregateErrors().find(x=>x.id===errorId&&!x.resolved);
    if (!issue) throw new Error('Challenge uchun ochiq xato topilmadi.');
    const cause=$('#s75-arena-cause')?.value?.trim()||'';
    const repair=$('#s75-arena-repair')?.value?.trim()||'';
    const transferId=$('#s75-arena-transfer-id')?.value?.trim()||'';
    const transferEvidence=$('#s75-arena-transfer')?.value?.trim()||'';
    const confirmed=$('#s75-arena-confirm')?.checked===true;
    if(cause.length<15||repair.length<15||transferId.length<4||transferEvidence.length<20||!confirmed) throw new Error('Diagnose, repair, yangi task ID va transfer dalilini to‘ldir; yangi materialda sinaganingni tasdiqla.');
    save((focus, state)=>{
      focus.arena=focus.arena||{history:[]};
      focus.arena.history=Array.isArray(focus.arena.history)?focus.arena.history:[];
      if(focus.arena.history.some(x=>x.errorId===errorId&&norm(x.transferId)===norm(transferId))) throw new Error('Bu xato uchun shu transfer ID oldin ishlatilgan. Boshqa yangi prompt ID ishlat.');
      focus.arena.history.push({id:uid('S75M'),errorId,skill:issue.skill,errorKind:issue.kind,cause,repair,transferId,transferEvidence,date:isoDay(),completed:true,credit:1,claim:'Learner-confirmed evidence; not automatic correctness or mastery.'});
      focus.arena.history=focus.arena.history.slice(-200);
      focus.resolutions=focus.resolutions||{};focus.resolutions[errorId]=true;
      const coreError=(state.errors||[]).find(x=>String(x.id||'')===errorId);if(coreError)coreError.resolved=true;
      focus.arena.selectedErrorId=errorId;focus.arena.diagnosedCause=cause;focus.arena.repairDraft=repair;focus.arena.transferId=transferId;focus.arena.transferEvidence=transferEvidence;
    });
    notify('Transfer dalili saqlandi. Bu urinish avtomatik to‘g‘ri deb baholanmadi.');
    refresh();
  }
  function onClick(event) {
    const view=event.target.closest('[data-s75-view]');
    if(view){activeView=view.dataset.s75View;refresh();return;}
    const action=event.target.closest('[data-s75-action]');
    if(!action)return;
    try {
      const a=action.dataset.s75Action;
      if(a==='save-error')saveError();
      else if(a==='resolve')markResolved(action.dataset.s75Id);
      else if(a==='mission')selectMission(action.dataset.s75Id);
      else if(a==='complete-mission')completeMission(action.dataset.errorId);
      else if(a==='use-focus'){const match=aggregateErrors().find(x=>!x.resolved&&x.skill===action.dataset.skill);if(!match){activeView='errors';notify('Bu skill uchun ochiq xato qaydi topilmadi. Haqiqiy mashqdan keyin Error Lab’da qayd et.');refresh();}else selectMission(match.id);}
    } catch(error){notify(error.message||'Amal bajarilmadi.');}
  }
  function onInput(event) { /* Drafts are written on change, not every keystroke, to keep the UI calm and storage writes light. */ }
  function onKeydown(event) {
    const current=event.target.closest?.('[data-s75-view]');
    if(!current)return;
    const tabs=Array.from(document.querySelectorAll('.s75-subnav [data-s75-view]'));
    const index=tabs.indexOf(current);
    if(index<0)return;
    let next=index;
    if(event.key==='ArrowRight')next=(index+1)%tabs.length;
    else if(event.key==='ArrowLeft')next=(index-1+tabs.length)%tabs.length;
    else if(event.key==='Home')next=0;
    else if(event.key==='End')next=tabs.length-1;
    else return;
    event.preventDefault();
    activeView=tabs[next].dataset.s75View;
    refresh();
    document.querySelector(`.s75-subnav [data-s75-view="${activeView}"]`)?.focus();
  }
  function onFieldChange(event) {
    const el=event.target;
    if(el.id==='s75-arena-cause')setArenaField('diagnosedCause',el.value);
    else if(el.id==='s75-arena-repair')setArenaField('repairDraft',el.value);
    else if(el.id==='s75-arena-transfer-id')setArenaField('transferId',el.value);
    else if(el.id==='s75-arena-transfer')setArenaField('transferEvidence',el.value);
  }
  function onChange(event) {
    const el=event.target;
    if(el.id==='s75-error-filter'){errorFilter=el.value;refresh();return;}
    if(el.id==='s75-error-status-filter'){errorStatusFilter=el.value;refresh();return;}
    if(el.id==='s75-error-search'){errorSearch=el.value;refresh();return;}
    if(el.id==='s75-arena-error'){save(focus=>{focus.arena=focus.arena||{};focus.arena.selectedErrorId=el.value;focus.arena.diagnosedCause='';focus.arena.repairDraft='';focus.arena.transferId='';focus.arena.transferEvidence='';});refresh();return;}
    if(el.id==='s75-intensity'||el.id==='s75-priority-skill'){
      save(focus=>{focus.adaptive=focus.adaptive||{};if(el.id==='s75-intensity')focus.adaptive.intensity=el.value;else focus.adaptive.selectedSkill=el.value;});refresh();
    }
  }
  async function init() {
    if(initPromise)return initPromise;
    initPromise=(async()=>{
      if(!CORE?.getStateSnapshot||!CORE?.updateState||!ADV?.getStateSnapshot||!ADV?.setExtensionState) throw new Error('Stage 75 requires Core and Advanced Studio state/backup APIs.');
      const response=await fetch(DATA_URL,{cache:'no-cache',credentials:'same-origin'});
      if(!response.ok)throw new Error(`Stage 75 configuration HTTP ${response.status}`);
      config=await response.json();
      if(config.release!==VERSION||config.subviews?.length!==4||config.skill_count!==5||config.persistence!=='core-backup-state')throw new Error('Stage 75 config contract mismatch.');
      model=savedFocus();
      document.addEventListener('click',onClick);
      document.addEventListener('input',onInput);
      document.addEventListener('change',onChange);
      document.addEventListener('change',onFieldChange);
      document.addEventListener('keydown',onKeydown);
      global.IELTSBoostStage75Focus=Object.freeze({version:VERSION,init:()=>init(),render,refresh,getProfile:adaptiveProfile,getErrors:aggregateErrors,getState:()=>JSON.parse(JSON.stringify(savedFocus())),saveError,markResolved,selectMission,completeMission});
      return {version:VERSION,ready:true,subviews:config.subviews.length,skills:SKILLS.length,unifiedSources:8,saveTarget:'core-backup-state',distractionPolicy:'quiet-mode'};
    })();
    try{return await initPromise;}catch(error){initPromise=null;throw error;}
  }
  global.IELTSBoostStage75Focus=Object.freeze({version:VERSION,init,render,refresh,getProfile:adaptiveProfile,getErrors:aggregateErrors,getState:()=>JSON.parse(JSON.stringify(savedFocus())),saveError,markResolved,selectMission,completeMission});
})(window, document);

  });
  registry.register("assets/js/stages/stage77-integrity-guard.js", function stage4Factory_8() {
/* IELTS Boost Stage 77 — non-destructive platform integrity guard */
(function (global, document) {
  'use strict';
  const VERSION = '77.0.0-integrity-guard';
  const CONTRACT = global.IELTSBoostContract;
  const ARCH = global.IELTSBoostArchitecture;
  const EXPECTED_STORAGE = {
    main: 'ielts-boost-rebuilt-1.0', mainLegacy: 'ielts-boost-state-v1',
    advancedStudio: 'IELTSBoost_PlanA_Stage4050_v1', mainAudio: 'IELTSBoostMedia',
    studioAudio: 'IELTSBoostPlanA_Audio_v1', speakingAudio: 'ielts-boost-speaking-clips-v1',
    backupFormat: 'IELTSBoost.FullDeviceBackup', backupSchema: 2,
    stateDatabase: 'IELTSBoostState', stateDatabaseVersion: 1
  };
  const REQUIRED_MODULES = [
    'stage58-adaptive','stage59-scoring','stage60-listening','stage65-reading','stage66-speaking',
    'stage69-resource-intelligence','stage70-reading-intelligence','stage71-listening-intelligence',
    'stage72-speaking-intelligence','stage73-writing-task1-ultimate','stage74-writing-task2-ultimate','stage75-unified-focus'
  ];
  let report = null;
  function add(checks, id, pass, detail) { checks.push(Object.freeze({id, status: pass ? 'PASS' : 'FAIL', detail: String(detail || '')})); }
  function deepCount(ids) { return Array.isArray(ids) && new Set(ids).size === ids.length; }
  function runAudit() {
    if (!CONTRACT || CONTRACT.appId !== 'IELTS-BOOST-84D-V1') throw new Error('Stage 77: base contract missing.');
    const node = document.getElementById('appData');
    if (!node) throw new Error('Stage 77: app-data payload missing.');
    let app;
    try { app = JSON.parse(node.textContent || ''); } catch (_) { throw new Error('Stage 77: app-data payload is not valid JSON.'); }
    const checks = [], req = CONTRACT.requiredCurriculum || {};
    const curriculum = app.stage64Curriculum;
    const planDays = app.plan && app.plan.days;
    const coreDays = app.core && app.core.days;
    add(checks, '84-day plan remains intact', Array.isArray(planDays) && planDays.length === 84 && Array.isArray(coreDays) && coreDays.length === 84 && Array.isArray(curriculum && curriculum.days) && curriculum.days.length === 84, `plan=${planDays && planDays.length}; core=${coreDays && coreDays.length}; sourceMap=${curriculum && curriculum.days && curriculum.days.length}`);
    const articles = curriculum && curriculum.days ? curriculum.days.filter(x => x.reading && x.reading.type === 'user_pdf_article_reference') : [];
    const ng = curriculum && curriculum.days ? curriculum.days.filter(x => x.reading && x.reading.type === 'user_pdf_page_reference') : [];
    const articleIdsOk = articles.length === 61 && articles.every((x, i) => x.reading.source_id === 'USER_61_ARTICLES' && Number(x.reading.article_id) === i + 1 && x.reading.vocabulary_items === 12 && x.reading.source_only === true);
    add(checks, '61 article locators and 12 source vocabulary items preserved', articleIdsOk, `${articles.length} article days; sequential article IDs; 12 source items/day; source-only`);
    const ngOk = ng.length === 23 && ng.every(x => x.reading.source_id === 'USER_NATIONAL_GEOGRAPHIC_JAN_2026' && Array.isArray(x.reading.pdf_pages) && x.reading.pdf_pages.length >= 2);
    add(checks, '23 National Geographic page sessions preserved', ngOk, `${ng.length} sessions; exact source page references required`);
    const lib = app.library && app.library.articles;
    const libOk = Array.isArray(lib) && lib.length === 61 && lib.every((x, i) => Number(x.number) === i + 1 && x.source_only === true && x.vocabulary_item_count === 12 && !['passage','body','text','intro','answer_key','matching_answers'].some(k => Object.prototype.hasOwnProperty.call(x, k)));
    add(checks, 'Publisher article library remains locator-only', libOk, `${Array.isArray(lib) ? lib.length : 0} records; publisher body/exercises are not bundled`);
    const coreWords = app.words || [];
    const wordIds = coreWords.map(x => x && x.id);
    add(checks, '672 daily core vocabulary records preserved', coreWords.length === 672 && deepCount(wordIds), `${coreWords.length} records; ${new Set(wordIds).size} unique IDs`);
    add(checks, '84 daily vocabulary review sets preserved', Array.isArray(app.vocabularyExpert && app.vocabularyExpert.daily_sets) && app.vocabularyExpert.daily_sets.length === 84, `${app.vocabularyExpert && app.vocabularyExpert.daily_sets && app.vocabularyExpert.daily_sets.length}`);
    const skillMapOk = Array.isArray(planDays) && planDays.every(x => ['reading','writing','speaking','listening'].every(k => x.modules && x.modules[k]));
    add(checks, 'Four skill sessions remain scheduled every day', skillMapOk, 'Reading, Writing, Speaking and Listening keys are required for all 84 plan days');
    const expectedStorage = Object.keys(EXPECTED_STORAGE).every(k => CONTRACT.storage && CONTRACT.storage[k] === EXPECTED_STORAGE[k]);
    add(checks, 'Progress and backup storage identifiers unchanged', expectedStorage, 'Stage 95 adds a state DB and Speaking backup bucket; legacy progress keys and backup format ID stay stable');
    const countsOk = req.days === 84 && req.articles === 61 && req.dailyCoreWords === 672 && req.vocabularyIndex === 19000 && req.mp3 === 84;
    add(checks, 'Core architecture counts match release contract', countsOk, JSON.stringify({days:req.days,articles:req.articles,dailyCoreWords:req.dailyCoreWords,vocabularyIndex:req.vocabularyIndex,mp3:req.mp3}));
    const moduleChecks = REQUIRED_MODULES.map(id => {
      let row = null; try { row = ARCH && ARCH.getModule ? ARCH.getModule(id) : null; } catch (_) {}
      return {id, ready: !!(row && row.status === 'ready')};
    });
    add(checks, 'Stage 58–75 learning modules are ready', moduleChecks.every(x => x.ready), moduleChecks.filter(x => !x.ready).map(x => x.id).join(', ') || 'All preserved modules report ready');
    const failures = checks.filter(x => x.status !== 'PASS');
    report = Object.freeze({version:VERSION, ready:failures.length === 0, mode:'read-only', stateMigration:'none', checks:Object.freeze(checks), passed:checks.length-failures.length, failed:failures.length});
    if (failures.length) throw new Error('Stage 77 integrity guard failed: ' + failures.map(x => x.id).join('; '));
    return report;
  }
  global.IELTSBoostStage77Integrity = Object.freeze({version:VERSION, init:runAudit, audit:()=>report});
})(window, document);

  });
  registry.register("assets/js/stages/stage78-curriculum-route.js", function stage4Factory_9() {
/* IELTS Boost Stage 78 — 84-day progression and evidence overlay */
(function (global, document) {
  'use strict';
  const VERSION = '78.0.0-curriculum-route';
  const DATA_URL = './data/stage78-learning-route.json';
  let payload = null, observer = null, lastPage = '';
  const escapeHtml = value => String(value == null ? '' : value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const phaseLabel = code => ({foundation:'Poydevor',complexity:'Murakkablik', 'exam-readiness':'Imtihon rejimi'}[code] || 'O‘quv bosqichi');
  function renderPanel() {
    const core = global.__IELTS_BOOST_CORE__, host = document.getElementById('app');
    if (!payload || !core || !host) return;
    const page = core.getPage();
    if (page !== 'plan') { lastPage = page; return; }
    if (host.querySelector('[data-stage78-curriculum-panel]')) return;
    const dayNumber = Math.max(1, Math.min(84, Number(core.getDay()) || 1));
    const current = payload.days[dayNumber - 1];
    const phases = payload.phase_model.map(phase => {
      const start = phase.days[0], end = phase.days[1];
      const currentPhase = dayNumber >= start && dayNumber <= end;
      const doneDays = Math.max(0, Math.min(end - start + 1, dayNumber - start + (currentPhase ? 1 : dayNumber > end ? end - start + 1 : 0)));
      return `<article class="s78-phase ${currentPhase?'is-current':''}"><div class="s78-phase-top"><span class="s78-range">DAY ${start}–${end}</span><span class="s78-phase-state">${currentPhase?'Hozirgi bosqich':dayNumber>end?'Keyingi bosqich emas':'Oldingi bosqich'}</span></div><h3>${escapeHtml(phase.title)}</h3><p>${escapeHtml(phase.objective)}</p><div class="s78-progress"><i style="width:${Math.round(doneDays/(end-start+1)*100)}%"></i></div><small>${doneDays}/${end-start+1} kalendar kun</small></article>`;
    }).join('');
    const checkpoints = payload.checkpoints.map(item => `<div class="s78-checkpoint"><span>WEEK ${item.week}</span><div><b>${escapeHtml(item.label)}</b><p>${escapeHtml(item.purpose)}</p></div></div>`).join('');
    const focus = Object.entries(current.focus).map(([skill, text]) => `<div class="s78-focus-item"><b>${escapeHtml(skill)}</b><p>${escapeHtml(text)}</p></div>`).join('');
    const source = current.reading_source;
    const sourceLine = source.kind === 'article'
      ? `${escapeHtml(source.source_title)} · Article ${source.article_id} · PDF p.${source.pdf_page} (printed p.${source.printed_page})`
      : `${escapeHtml(source.source_title)} · pages ${escapeHtml(source.page_label || (source.pdf_pages || []).join('–'))}`;
    const node = document.createElement('section');
    node.className = 's78-curriculum-panel';
    node.dataset.stage78CurriculumPanel = 'true';
    node.setAttribute('aria-labelledby','s78-title');
    node.innerHTML = `<div class="s78-heading"><div><span class="s78-kicker">STAGE 78 · LEARNING ROUTE</span><h2 id="s78-title">84 kunlik yo‘l xaritasi</h2><p>Manba xaritasi saqlangan; bu qatlam har bir bosqichning maqsadi va topshiriladigan dalilni tushuntiradi.</p></div><div class="s78-current-pill">DAY ${dayNumber} · WEEK ${current.week}</div></div><div class="s78-phase-grid">${phases}</div><div class="s78-current"><div><span class="s78-kicker">BUGUNGI O‘QUV MAQSADI</span><h3>${escapeHtml(current.weekday)} · ${escapeHtml(current.theme)}</h3><p>${escapeHtml(current.learning_intent)}</p><small>Reading manbasi: ${sourceLine}</small></div><div class="s78-focus-grid">${focus}</div></div><div class="s78-lower-grid"><section class="s78-subpanel"><h3>Checkpoint xaritasi</h3>${checkpoints}</section><section class="s78-subpanel"><h3>Har kun uchun sifat mezoni</h3><ul><li>Reading: javob + manbadagi dalil yoki xato tasnifi.</li><li>Speaking: recording/transcript + mezonli reflection.</li><li>Writing: draft/rewrite + 4 mezon bo‘yicha dalil.</li><li>Listening: audio urinish + keyingi transcript tekshiruvi.</li></ul><p class="s78-note">Complete faqat haqiqiy ish, qisqa dalil va 0–10 ichki sifat bahosi saqlanganda. Bu IELTS band score emas; bajarilmagan topshiriqqa ball qo‘yilmaydi.</p></section></div><p class="s78-source-note">Manba cheklovi: 61 Articles va 23 National Geographic sessiyasi PDF lokatorlari orqali ochiladi. 84 ichki Listening trek — qisqa synthetic practice; rasmiy IELTS audio yoki full mock emas.</p>`;
    const pageHead = host.querySelector('.page-head');
    if (pageHead && pageHead.parentNode === host) pageHead.insertAdjacentElement('afterend', node);
    else host.insertBefore(node, host.firstChild);
    lastPage = page;
  }
  function observe() {
    const host = document.getElementById('app');
    if (!host || typeof global.MutationObserver !== 'function' || observer) { renderPanel(); return; }
    observer = new global.MutationObserver(() => {
      if (global.__IELTS_BOOST_CORE__?.getPage() !== lastPage || !host.querySelector('[data-stage78-curriculum-panel]')) renderPanel();
    });
    observer.observe(host, {childList:true,subtree:true});
    renderPanel();
  }
  async function init() {
    const response = await fetch(DATA_URL, {cache:'no-cache',credentials:'same-origin'});
    if (!response.ok) throw new Error('Stage 78 curriculum route: HTTP ' + response.status);
    const data = await response.json();
    const valid = data && data.stage === 78 && Array.isArray(data.days) && data.days.length === 84 && Array.isArray(data.phase_model) && data.phase_model.length === 3 && Array.isArray(data.checkpoints) && data.checkpoints.length === 5 && Array.isArray(data.weekly_pattern) && data.weekly_pattern.length === 7;
    if (!valid) throw new Error('Stage 78 curriculum route schema/count check failed.');
    const contiguous = data.days.every((day,index) => day.day === index + 1 && day.week === Math.floor(index/7)+1 && day.day_in_week === index%7+1 && day.focus && ['reading','writing','speaking','listening'].every(skill => typeof day.focus[skill] === 'string' && day.focus[skill].length > 8));
    const sourceCounts = {article:data.days.filter(d=>d.reading_source?.kind==='article').length, ng:data.days.filter(d=>d.reading_source?.kind==='magazine-pages').length};
    if (!contiguous || sourceCounts.article !== 61 || sourceCounts.ng !== 23) throw new Error('Stage 78 curriculum source coverage or day order mismatch.');
    if (JSON.stringify(data.weekly_pattern.map(x=>x.weekday)) !== JSON.stringify(['Dushanba','Seshanba','Chorshanba','Payshanba','Juma','Shanba','Yakshanba'])) throw new Error('Stage 78 weekly rotation order mismatch.');
    payload = data;
    observe();
    return Object.freeze({ready:true,days:data.days.length,weeks:12,phases:data.phase_model.length,checkpoints:data.checkpoints.length,articleDays:sourceCounts.article,nationalGeographicDays:sourceCounts.ng,source:'stage64-read-only-overlay'});
  }
  global.IELTSBoostStage78Curriculum = Object.freeze({version:VERSION,init, getData:()=>payload});
})(window, document);

  });
})(window);
