/* IELTS Boost Stage 4 · generated factory bundle · group: learning-loop */
(function (global) {
  'use strict';
  const registry = global.IELTSBoostBundleFactoryRegistry;
  if (!registry || typeof registry.register !== 'function') throw new Error('Stage 4 bundle factory registry missing.');
  registry.register("assets/js/stages/stage88-vocabulary-master.js", function stage4Factory_1() {
/* Stage 88 · Searchable 9K vocabulary route over the preserved 19K index. */
(function(g,d){'use strict';
 const VERSION='88.0.0-vocabulary-master',CFG_URL='./data/stage88-vocabulary-master.json',CORE=g.__IELTS_BOOST_CORE__,VOCAB=g.IELTSBoostVocabularyShardLoader;
 let loadStatus='Vocabulary index hali yuklanmagan.';
 const $=(s,r=d)=>r.querySelector(s),esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 let cfg=null,words=[],searchIndexReady=false,ready=false,opened=false,activeFilter='all',query='',page=0,limit=30,searchTimer=null,searchSequence=0,extras={ng:null,s58:null};
 function getState(){return CORE?.getStateSnapshot?.()||{};}function vroot(){const v=getState().stage88VocabularyMaster||{};return {schema:1,saved:Array.isArray(v.saved)?v.saved:[],srs:v.srs&&typeof v.srs==='object'?v.srs:{}};}
 function idsFor(filter){const groups=cfg.groups;if(filter==='daily')return new Set(groups.daily_core.ids);if(filter==='article')return new Set(groups.article_words.ids);if(filter==='advanced')return new Set(groups.dictionary_advanced.ids);if(filter==='review')return new Set(Object.entries(vroot().srs||{}).filter(([id,x])=>Number(x.dueAt||0)<=Date.now()).map(([id])=>Number(id)));if(filter==='saved')return new Set((vroot().saved||[]).map(Number));if(filter==='complete')return new Set(cfg.groups.complete_glossary.ids);return new Set(cfg.index.curated_ids);}
 function sourceLabel(w){const s=String(w.source||'');if(s.startsWith('61 Articles for IELTS · Article'))return '61 Articles · source vocabulary';if(s==='61 Articles corpus lexical index')return '61 Articles · corpus index';if(s==='Dictionary-attested advanced vocabulary supplement')return 'Advanced dictionary supplement';if(s.startsWith('Brown/BNC/Gutenberg-derived'))return 'Frequency corpus supplement';if(s.startsWith('Lexical corpus enrichment'))return 'Lexical corpus supplement';if(s.startsWith('CMU Pronouncing Dictionary'))return 'Pronunciation index only';return s;}
 function complete(w){return !!(w.meaning_en&&w.uzbek&&w.example&&w.part_of_speech);}
 function dueCount(){const now=Date.now();return Object.values(vroot().srs||{}).filter(x=>Number(x.dueAt||0)<=now).length;}
 function ensureExtra(){if(!extras.ng)extras.ng=fetch('./data/stage65-national-geographic-vocabulary.json').then(r=>r.ok?r.json():null).catch(()=>null);if(!extras.s58)extras.s58=fetch('./data/stage58-vocabulary.json').then(r=>r.ok?r.json():null).catch(()=>null);}
 async function loadIndex(){if(searchIndexReady)return true;if(!VOCAB||VOCAB.version!=='118.0.0-vocabulary-shards')throw new Error('Shared Stage118 vocabulary shard loader topilmadi.');loadStatus='Yengil 19K qidiruv metadata indeksi tekshirilmoqda…';await VOCAB.loadSearchIndex();searchIndexReady=true;const st=VOCAB.getStatus();loadStatus=`19,000 metadata yozuvi tayyor · to‘liq so‘zlar faqat joriy sahifada olinadi · search integrity: ${st.searchManifestDigest||'verified/unavailable'}`;return true;}
 function updateLoadStatus(detail){if(!detail)return;loadStatus=`Vocabulary: ${detail.loadedWords.toLocaleString('en-US')} / ${detail.totalWords.toLocaleString('en-US')} yozuv · ${detail.loadedShards}/${detail.totalShards} bo‘lak`;const host=$('#s88-load-status');if(host)host.textContent=loadStatus;}
 function filtered(){if(!searchIndexReady)return[];const ids=Array.from(idsFor(activeFilter)),rows=[];let offset=0,total=Infinity;while(offset<total){const batch=VOCAB.searchRecords(query,{ids,complete:activeFilter==='complete',offset,limit:200});total=batch.total;rows.push(...batch.metadata);if(!batch.metadata.length)break;offset+=batch.metadata.length;}return rows;}
 function card(w){const saved=vroot().saved.includes(Number(w.id)),srs=vroot().srs[String(w.id)],level=w.cefr_level&&w.cefr_level!=='Not assessed'?`${w.cefr_confidence==='estimated'?'Taxminiy ':''}CEFR ${w.cefr_level}`:(w.cefr_level||'Daraja baholanmagan');return `<article class="s88-word"><div class="s88-word-head"><div><h3>${esc(w.word)}</h3><span>${esc(w.part_of_speech||'Word class not bundled')} · ${esc(level)}</span></div><b>#${Number(w.id)}</b></div><p><strong>EN:</strong> ${esc(w.meaning_en||'Ta’rif bu yozuvda mavjud emas; learner dictionary’da tekshir.')}</p><p><strong>UZ:</strong> ${esc(w.uzbek||'O‘zbekcha ma’no bu yozuvda mavjud emas.')}</p>${w.ipa_uk||w.ipa_us?`<p><strong>IPA UK:</strong> ${esc(w.ipa_uk||'—')} · <strong>US:</strong> ${esc(w.ipa_us||'—')}</p>`:''}${w.example?`<blockquote>${esc(w.example)}</blockquote>`:''}<small>${esc(sourceLabel(w))}${w.translation_mode==='pronunciation_index_only'?' · pronunciation-only record':''}${String(w.source||'').includes('eSpeak')?' · eSpeak IPA machine-generated; verify before relying on it.':''}</small><div class="s88-card-actions"><button data-s88-save="${w.id}" ${saved?'disabled':''}>${saved?'Wordbook’da':'Wordbook’ga qo‘sh'}</button><button data-s88-grade="${w.id}" data-grade="again">Again</button><button data-s88-grade="${w.id}" data-grade="hard">Hard</button><button data-s88-grade="${w.id}" data-grade="good">Good</button><button data-s88-grade="${w.id}" data-grade="easy">Easy</button>${srs?`<span>Review: ${new Date(srs.dueAt).toLocaleDateString()}</span>`:''}</div></article>`;}
 async function renderResults(){const host=$('#s88-results');if(!host||!searchIndexReady)return;const sequence=++searchSequence;host.innerHTML='<p role="status">Qidiruv natijalari tayyorlanmoqda…</p>';try{const ids=Array.from(idsFor(activeFilter));const result=VOCAB.searchRecords(query,{ids,complete:activeFilter==='complete',offset:page*limit,limit});const loaded=await VOCAB.loadIds(result.ids);if(sequence!==searchSequence||!opened)return;words=loaded.filter(Boolean);VOCAB.releaseShards(result.ids);const start=page*limit;host.innerHTML=`<div class="s88-result-meta">${result.total.toLocaleString('en-US')} ta mos yozuv · ${result.total?start+1:0}–${Math.min(start+limit,result.total)} · ${words.length} ta to‘liq yozuv yuklandi</div><div class="s88-word-grid">${words.map(card).join('')||'<p>Natija topilmadi. Qidiruv so‘zini o‘zgartir.</p>'}</div><div class="s88-pagination"><button data-s88-page="prev" ${page===0?'disabled':''}>Oldingi</button><span>Page ${page+1} / ${Math.max(1,Math.ceil(result.total/limit))}</span><button data-s88-page="next" ${start+limit>=result.total?'disabled':''}>Keyingi</button></div>`;}catch(error){if(sequence===searchSequence)host.innerHTML=`<p class="s88-error" role="alert">${esc(error.message||String(error))}</p>`;}}
 function render(){if(!ready)return '<p>Vocabulary Master yuklanmagan.</p>';const g1=cfg.groups,all=cfg.index.curated_count;return `<section class="s88-master"><header class="s88-hero"><span>STAGE 88 · VOCABULARY MASTER</span><h2>9,000 curated IELTS & academic index</h2><p>19K canonical index saqlangan. Bu yerda 9K tanlangan yozuv qidiriladi; ta’rif va misol faqat manba yozuvida mavjud bo‘lsa ko‘rsatiladi.</p><div class="s88-stats"><article><strong>9,000</strong><span>curated references</span></article><article><strong>${cfg.index.complete_glossary_in_curated_count}</strong><span>complete entries</span></article><article><strong>672</strong><span>daily core words</span></article><article><strong>${dueCount()}</strong><span>review due</span></article></div></header>
 <div class="s88-stage103-entry"><div><b>Stage 103 · Academic Collocation Lab</b><span>Pearson ACL · 2,469 target entries · recognition + real sentence use</span></div><button type="button" data-s103-open>Open Collocation Lab →</button></div>
 <div class="s88-stage103-entry s115-launcher"><div><b>Stage 115 · Vocabulary Intelligence</b><span>AWL family recognition + application · ACL evidence · shared FSRS-6</span></div><button type="button" data-s115-open>Open Vocabulary Intelligence →</button></div>
 <div class="s88-audit"><b>Source audit:</b> 61 Articles = 668 source word references across 61 items; 64 entries short of 12-per-article target, left unfilled. AWL = 570 families; 425 headwords matched in the existing index. Collins = 20-unit topic/page map. PTE Collocation list is supplementary, not official IELTS. National Geographic learner-aids = 115; Stage58 contextual concepts = 50.</div>
 <div class="s88-controls"><label>Qidirish<input type="search" data-s88-query placeholder="Headword, English meaning, Uzbek meaning, example…" value="${esc(query)}"></label><label>Filter<select data-s88-filter><option value="all" ${activeFilter==='all'?'selected':''}>9,000 curated index</option><option value="daily" ${activeFilter==='daily'?'selected':''}>672 daily core</option><option value="article" ${activeFilter==='article'?'selected':''}>61 Articles source words</option><option value="advanced" ${activeFilter==='advanced'?'selected':''}>Advanced supplement</option><option value="complete" ${activeFilter==='complete'?'selected':''}>Complete glossary · 677</option><option value="saved" ${activeFilter==='saved'?'selected':''}>My wordbook · ${vroot().saved.length}</option><option value="review" ${activeFilter==='review'?'selected':''}>Due review queue</option></select></label></div>
 <div class="s88-source-note"><strong>Ta’rif sifati:</strong> to‘liq glossary yozuvi uchun English definition + Uzbek meaning + example + word class talab qilinadi. CEFR yozuvlari ayrim manbalarda taxminiy; eSpeak IPA mashina yaratgan bo‘lishi mumkin. Bo‘sh maydonlar to‘ldirib uydirilmaydi.</div><p id="s88-load-status" role="status" aria-live="polite">Yengil metadata indeks qidiradi; to‘liq yozuvlar faqat joriy sahifada yuklanadi.</p><div id="s88-results" aria-live="polite"><p>Vocabulary index yuklanmoqda…</p></div>
 <details class="s88-collins"><summary>Collins Vocabulary for IELTS · 20 unit topic map</summary><div class="s88-units">${cfg.source_audit.collins_vocabulary_for_ielts.unit_map.map(x=>`<article><b>Unit ${x.unit} · ${esc(x.topic)}</b><span>${esc(x.skill)} · p.${x.page}</span></article>`).join('')}</div></details>
 <details class="s88-collins"><summary>National Geographic and Stage58 supplementary vocabulary</summary><p>NG items are learner aids, not a publisher glossary. Stage58 contains 50 contextual concepts.</p><button data-s88-action="load-extra">Supplemental counts</button><div id="s88-extra"></div></details>
 <p class="s88-footer">Wordbook and FSRS-6 spaced review are device-local and included in normal backup state. The scheduler estimates recall intervals; it does not score IELTS ability. Original 19K index and app-data daily 672 are preserved.</p></section>`;}
 function updateState(fn){if(!CORE?.updateState)throw new Error('Core state persistence unavailable.');CORE.updateState(state=>{state.stage88VocabularyMaster=state.stage88VocabularyMaster||{schema:1,saved:[],srs:{}};fn(state.stage88VocabularyMaster);},false);}
 function grade(id,level){const rating={again:1,hard:2,good:3,easy:4}[String(level||'').toLowerCase()];if(!rating)return;const fsrs=g.IELTSBoostStage89FSRS;if(fsrs?.review){const cardId='vocab:'+Number(id),study=g.IELTSBoostStage104StudyPlan;const isNew=!fsrs.getCard(cardId);if(isNew){const gate=study?.canIntroduceNewWord?.(cardId);if(gate&&!gate.allowed)throw new Error(`Bugungi yangi so‘z limiti ${gate.limit} ta. Avval due takrorlashlarni bajaring yoki ertaga davom eting.`);}const card=fsrs.review({cardId,rating});if(isNew&&study?.recordNewWordIntroduction)study.recordNewWordIntroduction(cardId,{source:'stage88-vocabulary-master'});updateState(s=>{s.srs=s.srs||{};const prev=s.srs[String(id)]||{};s.srs[String(id)]={wordId:Number(id),grade:level,intervalDays:card.scheduledDays||0,intervalMinutes:Math.max(0,Math.round((card.dueAt-Date.now())/60000)),dueAt:card.dueAt,lastReviewedAt:card.lastReviewAt,reviewCount:(prev.reviewCount||0)+1,stability:card.stability,difficulty:card.difficulty,scheduler:'FSRS-6'};});return card;}const intervals={again:{minutes:5,days:0},hard:{minutes:0,days:1},good:{minutes:0,days:3},easy:{minutes:0,days:7}};const cfg=intervals[level];const dueAt=Date.now()+cfg.minutes*60000+cfg.days*86400000;updateState(s=>{s.srs=s.srs||{};const prev=s.srs[String(id)]||{};s.srs[String(id)]={wordId:Number(id),grade:level,intervalDays:cfg.days,intervalMinutes:cfg.minutes,dueAt,lastReviewedAt:new Date().toISOString(),reviewCount:(prev.reviewCount||0)+1,scheduler:'legacy-fallback'};});return null;}
 function action(e){if(e.target.closest?.('[data-s88-close]')){close();return;}const save=e.target.closest?.('[data-s88-save]');if(save){const id=Number(save.dataset.s88Save);updateState(s=>{s.saved=Array.isArray(s.saved)?s.saved:[];if(!s.saved.includes(id))s.saved.push(id);});save.disabled=true;save.textContent='Wordbook’da';return;}const gbtn=e.target.closest?.('[data-s88-grade]');if(gbtn){grade(Number(gbtn.dataset.s88Grade),gbtn.dataset.grade);notify('Review holati qurilmada saqlandi.');renderResults();return;}const pg=e.target.closest?.('[data-s88-page]');if(pg){page=Math.max(0,page+(pg.dataset.s88Page==='next'?1:-1));renderResults();return;}const extra=e.target.closest?.('[data-s88-action="load-extra"]');if(extra){ensureExtra();Promise.all([extras.ng,extras.s58]).then(([n,s])=>{const h=$('#s88-extra');if(h)h.textContent=`NG: ${n?.sessions?.length||0} sessions · ${n?.sessions?.reduce((a,x)=>a+(x.vocabulary?.length||0),0)||0} learner aids. Stage58: ${s?.items?.length||0} contextual concepts.`;});}}
 function input(e){if(e.target.matches?.('[data-s88-query]')){query=e.target.value;page=0;if(searchTimer)g.clearTimeout(searchTimer);searchTimer=g.setTimeout(()=>renderResults(),180);}}
 function change(e){if(e.target.matches?.('[data-s88-filter]')){activeFilter=e.target.value;page=0;renderResults();}}
 function notify(msg){const n=$('#s88-results');if(n){const p=d.createElement('p');p.className='s88-toast';p.textContent=msg;n.prepend(p);}}
 async function open(){if(!ready)return;opened=true;let n=$('#s88-overlay');if(!n){n=d.createElement('div');n.id='s88-overlay';n.className='s88-overlay';n.innerHTML=`<section class="s88-dialog" role="dialog" aria-modal="true" aria-labelledby="s88-title"><header><div><span>IELTS BOOST · STAGE 88</span><h1 id="s88-title">Vocabulary Master</h1><p>9K curated search · 19K source index · verified JSON shards · local wordbook</p></div><button data-s88-close aria-label="Close">×</button></header><div id="s88-body"></div></section>`;d.body.appendChild(n);}n.hidden=false;$('#s88-body',n).innerHTML=render();try{await loadIndex();await renderResults();const status=$('#s88-load-status');if(status)status.textContent=loadStatus;}catch(err){const h=$('#s88-results');if(h)h.textContent=err.message;} }
 function close(){opened=false;const n=$('#s88-overlay');if(n)n.hidden=true;}
 async function init(){if(ready)return info();if(!CORE?.getStateSnapshot||!CORE?.updateState)throw new Error('Stage88 requires canonical local state.');if(!VOCAB||VOCAB.version!=='118.0.0-vocabulary-shards')throw new Error('Stage88 requires the Stage118 shared vocabulary loader.');const r=await fetch(CFG_URL,{cache:'no-cache',credentials:'same-origin'});if(!r.ok)throw new Error('Stage88 configuration HTTP '+r.status);cfg=await r.json();if(cfg.stage!==88||cfg.release!==VERSION||cfg.index.curated_count!==9000||cfg.index.total_records!==19000||cfg.index.path!=='./data/vocabulary/manifest.json'||cfg.index.shard_count!==19||cfg.daily_sets.length!==84||cfg.article_word_sets.length!==61)throw new Error('Stage88 vocabulary coverage validation failed.');g.addEventListener?.('ielts-boost:vocabulary-progress',e=>updateLoadStatus(e.detail));document.addEventListener('click',action,true);document.addEventListener('input',input);document.addEventListener('change',change);document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});ready=true;return info();}
 function info(){return {ready,curatedCount:cfg?.index.curated_count||0,totalIndex:cfg?.index.total_records||0,dataStrategy:'119.0.0-search-metadata-plus-selective-record-shards',shards:cfg?.index.shard_count||0,dailyCore:cfg?.groups.daily_core.count||0,articleReferences:cfg?.source_audit['61_articles'].vocabulary_references||0,articleShortfall:cfg?.source_audit['61_articles'].shortfall_to_target||0,awlFamilies:cfg?.source_audit.academic_word_list.families_in_source||0,awlMatched:cfg?.source_audit.academic_word_list.headword_matches_in_19k_index||0,ngLearnerAids:cfg?.source_audit.national_geographic.learner_aid_items||0,contextualConcepts:cfg?.source_audit.stage58_contextual_concepts.concepts||0,completeGlossary:cfg?.index.complete_glossary_in_curated_count||0};}
 g.IELTSBoostStage88VocabularyMaster=Object.freeze({version:VERSION,init,info,render,open,close,loadIndex,filtered:()=>words?filtered():[],getConfig:()=>cfg,getWordById:id=>words.find(w=>Number(w.id)===Number(id))||null,getLoadStatus:()=>loadStatus,grade});
})(window,document);

  });
  registry.register("assets/js/stages/stage89-fsrs-scheduler.js", function stage4Factory_2() {
/* IELTS Boost Stage 89 · FSRS-6 spaced repetition scheduler
 * Evidence-based scheduling; persistent local state; no streak penalties.
 * Algorithm implements FSRS-6 stability/difficulty updates with explicit short-term learning steps.
 */
(function (g, d) {
  'use strict';
  const VERSION = '89.0.0-fsrs6';
  const CFG_URL = './data/stage89-fsrs.json';
  const CORE = g.__IELTS_BOOST_CORE__;
  const DAY = 86400000;
  const W_DEFAULT = [0.212,1.2931,2.3065,8.2956,6.4133,0.8334,3.0194,0.001,1.8722,0.1666,0.796,1.4835,0.0614,0.2629,1.6483,0.6014,1.8729,0.5425,0.0912,0.0658,0.1542];
  let cfg = null, ready = false, initPromise = null;
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, Number(v) || lo));
  const round = (v, digits=4) => Number(Number(v).toFixed(digits));
  const nowMs = value => { if (value instanceof Date) return value.getTime(); if (typeof value === 'string') { const parsed=Date.parse(value); return Number.isFinite(parsed)?parsed:Date.now(); } const n=Number(value); return Number.isFinite(n)?n:Date.now(); };
  function root(state = CORE?.getStateSnapshot?.() || {}) {
    const r = state.stage89FSRS && typeof state.stage89FSRS === 'object' ? state.stage89FSRS : {};
    // Preserve unknown fields and every pre-existing card/review row during schema upgrades.
    return {...r, schema:2, desiredRetention:clamp(r.desiredRetention ?? cfg?.defaultDesiredRetention ?? .9, cfg?.minDesiredRetention ?? .8, cfg?.maxDesiredRetention ?? .97), cards:r.cards && typeof r.cards === 'object' ? r.cards : {}, reviews:Array.isArray(r.reviews) ? r.reviews : [], createdAt:r.createdAt || new Date().toISOString(), historyPolicy:'append-only-unbounded'};
  }
  function persist(mutator) {
    if (!CORE?.updateState) throw new Error('FSRS: core local state API mavjud emas.');
    CORE.updateState(state => { const r=root(state); mutator(r); r.updatedAt=new Date().toISOString(); state.stage89FSRS=r; }, false);
  }
  function decay(weights=cfg?.weights||W_DEFAULT) { return Number(weights[20]||W_DEFAULT[20]); }
  function factor(weights=cfg?.weights||W_DEFAULT) { const d=decay(weights); return Math.pow(.9, -1 / d) - 1; }
  function retrievability(stability, elapsedDays) {
    const s=Number(stability), t=Math.max(0,Number(elapsedDays)||0);
    if (!(s>0)) return null;
    const w=cfg?.weights||W_DEFAULT; return round(Math.pow(1 + factor(w)*t/s, -decay(w)), 6);
  }
  function intervalFor(stability, retention) {
    const r=clamp(retention, cfg?.minDesiredRetention ?? .8, cfg?.maxDesiredRetention ?? .97);
    const w=cfg?.weights||W_DEFAULT; const days=stability/factor(w)*(Math.pow(r,-1/decay(w))-1);
    return clamp(Math.round(days),1,cfg?.maxIntervalDays||365);
  }
  function initial(grade, weights) {
    const stability=clamp(weights[grade-1],.01,36500);
    const difficulty=clamp(weights[4]-Math.exp(weights[5]*(grade-1))+1,1,10);
    return {stability,difficulty};
  }
  function nextDifficulty(oldDifficulty, grade, weights) {
    const delta=-weights[6]*(grade-3);
    const damped=delta*(10-oldDifficulty)/9;
    const updated=oldDifficulty+damped;
    const initialDifficulty=weights[4]-Math.exp(weights[5]*(4-1))+1;
    return clamp(weights[7]*initialDifficulty+(1-weights[7])*updated,1,10);
  }
  function sameDayStability(stability, grade, weights) {
    const inc=Math.pow(Math.max(.01,stability),-weights[19])*Math.exp(weights[17]*(grade-3+weights[18]));
    const multiplier=grade===1?inc:Math.max(inc,1);
    return clamp(stability*multiplier,.01,36500);
  }
  function recalledStability(stability, difficulty, retrievabilityValue, grade, weights) {
    const hard=grade===2?weights[15]:1;
    const easy=grade===4?weights[16]:1;
    const growth=1+Math.exp(weights[8])*(11-difficulty)*Math.pow(stability,-weights[9])*(Math.exp(weights[10]*(1-retrievabilityValue))-1)*hard*easy;
    return clamp(stability*growth,.01,36500);
  }
  function forgottenStability(stability, difficulty, retrievabilityValue, weights) {
    const forget=weights[11]*Math.pow(difficulty,-weights[12])*(Math.pow(stability+1,weights[13])-1)*Math.exp(weights[14]*(1-retrievabilityValue));
    const cap=stability*Math.exp(-weights[17]*weights[18]);
    return clamp(Math.min(forget,cap),.01,36500);
  }
  function gradeId(value) {
    if (Number.isInteger(value) && value>=1 && value<=4) return value;
    const map=cfg?.ratingMap || {again:1,hard:2,good:3,easy:4};
    return map[String(value||'').toLowerCase()] || 0;
  }
  function review(input) {
    if (!ready) throw new Error('FSRS hali ishga tushmagan.');
    const cardId=String(input?.cardId||'').trim();
    const grade=gradeId(input?.rating ?? input?.grade);
    if (!cardId || cardId.length>180) throw new TypeError('FSRS cardId 1–180 belgidan iborat bo‘lishi kerak.');
    if (!grade) throw new TypeError('FSRS rating: Again, Hard, Good yoki Easy bo‘lishi kerak.');
    const now=nowMs(input?.now);
    const ratingName=['','Again','Hard','Good','Easy'][grade];
    let output=null;
    persist(r=>{
      const old=r.cards[cardId] || null;
      const w=Array.isArray(cfg.weights)&&cfg.weights.length===21?cfg.weights:W_DEFAULT;
      let stability,difficulty,elapsed=0,recall=null,state='review',dueAt,scheduledDays=0,lapses=old?.lapses||0,reps=(old?.reps||0)+1;
      if (!old || old.state==='new' || !(Number(old.stability)>0)) {
        ({stability,difficulty}=initial(grade,w));
        // Every new card enters the explicit short-term learning path first.
        // FSRS stability/difficulty are initialized now; the first successful
        // recall then graduates to a retention-based interval.
        state=grade===1?'relearning':'learning';
        const stepMinutes=Number(cfg.learningStepsMinutes[ratingName.toLowerCase()]||1440);
        dueAt=now+stepMinutes*60000;
        if (grade===1) lapses++;
      } else {
        const last=nowMs(old.lastReviewAt || old.createdAt || now);
        elapsed=Math.max(0,Math.floor((now-last)/DAY));
        recall=retrievability(old.stability,elapsed);
        const preReviewDifficulty=clamp(Number(old.difficulty)||5,1,10);
        difficulty=nextDifficulty(preReviewDifficulty,grade,w);
        if (elapsed<1) {
          stability=sameDayStability(Number(old.stability),grade,w);
          state=grade===1?'relearning':'learning';
          const minutes=Number(cfg.learningStepsMinutes[ratingName.toLowerCase()]||1440);
          dueAt=now+minutes*60000;
          if (grade===1) lapses++;
        } else if (grade===1) {
          stability=forgottenStability(Number(old.stability),preReviewDifficulty,recall,w);
          state='relearning'; dueAt=now+(cfg.learningStepsMinutes.again||10)*60000; lapses++;
        } else {
          stability=recalledStability(Number(old.stability),preReviewDifficulty,recall,grade,w);
          state='review'; scheduledDays=intervalFor(stability,r.desiredRetention); dueAt=now+scheduledDays*DAY;
        }
      }
      // If an exam date is configured, keep the next review on or before that local exam day.
      const examDate = CORE?.getStateSnapshot?.()?.stage104StudyPlan?.examDate;
      if (typeof examDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(examDate)) {
        const [ey,em,ed]=examDate.split('-').map(Number);
        const examEnd = new Date(ey,em-1,ed,23,59,59,999).getTime();
        if (Number.isFinite(examEnd) && now < examEnd && dueAt > examEnd) {
          dueAt = examEnd;
          scheduledDays = Math.max(0, Math.floor((examEnd-now)/DAY));
        }
      }
      const dimension = input?.dimension || (cardId.startsWith('acl:') ? (cardId.endsWith(':application') ? 'application' : 'recognition') : 'general');
      const card={cardId,state,stability:round(stability,6),difficulty:round(difficulty,6),lastReviewAt:new Date(now).toISOString(),dueAt,scheduledDays,elapsedDays:round(elapsed,6),lastRetrievability:recall===null?null:round(recall,6),lastGrade:ratingName,reps,lapses,dimension,source:input?.source||old?.source||null,createdAt:old?.createdAt||new Date(now).toISOString(),updatedAt:new Date(now).toISOString(),algorithm:'FSRS-6'};
      r.cards[cardId]=card;
      // Review history is append-only. Do not silently trim records at 500 (or any other cap).
      r.reviews.push({reviewId:`${cardId}:${reps}:${now}`,cardId,dimension,rating:ratingName,at:new Date(now).toISOString(),elapsedDays:round(elapsed,6),retrievability:card.lastRetrievability,stability:card.stability,difficulty:card.difficulty,dueAt,algorithm:'FSRS-6'});
      output=card;
    });
    return JSON.parse(JSON.stringify(output));
  }
  function getCard(cardId) { const c=root().cards[String(cardId)]; return c?JSON.parse(JSON.stringify(c)):null; }
  function dueCards(now=Date.now(), limit=100) {
    const t=nowMs(now);return Object.values(root().cards).filter(c=>Number(c.dueAt)<=t).sort((a,b)=>a.dueAt-b.dueAt).slice(0,clamp(limit,1,500)).map(c=>JSON.parse(JSON.stringify(c)));
  }
  function stats(now=Date.now()) {
    const r=root(),cards=Object.values(r.cards),due=cards.filter(c=>Number(c.dueAt)<=nowMs(now));
    const dimensionOf = c => c.dimension || (String(c.cardId||'').startsWith('acl:') ? (String(c.cardId).endsWith(':application')?'application':'recognition') : 'general');
    return {cards:cards.length,due:due.length,learning:cards.filter(c=>['learning','relearning'].includes(c.state)).length,review:cards.filter(c=>c.state==='review').length,reviews:r.reviews.length,recognitionCards:cards.filter(c=>dimensionOf(c)==='recognition').length,applicationCards:cards.filter(c=>dimensionOf(c)==='application').length,recognitionDue:due.filter(c=>dimensionOf(c)==='recognition').length,applicationDue:due.filter(c=>dimensionOf(c)==='application').length,recognitionReviews:r.reviews.filter(x=>x.dimension==='recognition'||(!x.dimension&&String(x.cardId||'').startsWith('acl:')&&!String(x.cardId).endsWith(':application'))).length,applicationReviews:r.reviews.filter(x=>x.dimension==='application'||String(x.cardId||'').endsWith(':application')).length,lapses:cards.reduce((n,c)=>n+(Number(c.lapses)||0),0),desiredRetention:r.desiredRetention,algorithm:'FSRS-6',historyPolicy:'append-only-unbounded'};
  }
  function migrateHistorySchema() {
    const before = CORE?.getStateSnapshot?.()?.stage89FSRS || {};
    const beforeReviews = Array.isArray(before.reviews) ? before.reviews.length : 0;
    const beforeCards = before.cards && typeof before.cards==='object' ? Object.keys(before.cards).length : 0;
    persist(r => { r.schema=2; r.historyPolicy='append-only-unbounded'; r.migration104={schema:1,fromSchema:Number(before.schema||1),toSchema:2,reviewCountAtMigration:beforeReviews,cardCountAtMigration:beforeCards,completedAt:new Date().toISOString(),nonDestructive:true}; });
    const after = CORE?.getStateSnapshot?.()?.stage89FSRS || {};
    const afterReviews=Array.isArray(after.reviews)?after.reviews.length:0;
    const afterCards=after.cards&&typeof after.cards==='object'?Object.keys(after.cards).length:0;
    if(afterReviews!==beforeReviews||afterCards!==beforeCards) throw new Error('Stage 104 migration guard: legacy cards/review rows changed.');
    return {beforeReviews,afterReviews,beforeCards,afterCards,preserved:beforeReviews===afterReviews&&beforeCards===afterCards};
  }
  function reviewHistory(options={}) {
    const rows=root().reviews; const cardId=options.cardId?String(options.cardId):null; const dimension=options.dimension?String(options.dimension):null;
    const filtered=rows.filter(x=>(!cardId||x.cardId===cardId)&&(!dimension||x.dimension===dimension||(!x.dimension&&dimension==='recognition'&&String(x.cardId||'').startsWith('acl:')&&!String(x.cardId).endsWith(':application'))||(!x.dimension&&dimension==='application'&&String(x.cardId||'').endsWith(':application'))));
    const limit=clamp(options.limit??50,1,500),offset=clamp(options.offset??0,0,Number.MAX_SAFE_INTEGER);
    return {total:filtered.length,offset,limit,rows:filtered.slice(offset,offset+limit).map(x=>JSON.parse(JSON.stringify(x))),hasMore:offset+limit<filtered.length};
  }
  function setDesiredRetention(value) {
    const next=Number(value);if(!Number.isFinite(next)||next<(cfg?.minDesiredRetention||.8)||next>(cfg?.maxDesiredRetention||.97))throw new RangeError('Desired retention 0.80–0.97 oralig‘ida bo‘lishi kerak.');
    persist(r=>{r.desiredRetention=round(next,3);});return rState().desiredRetention;
  }
  function rState(){return root();}
  async function init() {
    if(initPromise)return initPromise;
    initPromise=(async()=>{
      if(!CORE?.getStateSnapshot||!CORE?.updateState)throw new Error('Stage89 Core local state/backup API kerak.');
      const response=await fetch(CFG_URL,{cache:'no-cache',credentials:'same-origin'});if(!response.ok)throw new Error('Stage89 config HTTP '+response.status);
      cfg=await response.json();
      if(cfg.stage!==89||cfg.release!==VERSION||cfg.algorithm!=='FSRS-6'||cfg.weights?.length!==21||cfg.defaultDesiredRetention!==.9)throw new Error('Stage89 FSRS-6 configuration integrity error.');
      ready=true;return info();
    })();
    try{return await initPromise;}catch(e){initPromise=null;throw e;}
  }
  function info(){const s=stats();return {ready,version:VERSION,algorithm:'FSRS-6',weights:cfg?.weights?.length||0,desiredRetention:s.desiredRetention,decay:decay(),cardCount:s.cards,dueCount:s.due,reviewLog:s.reviews,historyPolicy:'append-only-unbounded',storage:'canonical-core-local-backup',shortTermSteps:true,source:'https://open-spaced-repetition.github.io/ts-fsrs/guide/model/fsrs-6'};}
  g.IELTSBoostStage89FSRS=Object.freeze({version:VERSION,init,review,getCard,dueCards,stats,retrievability,scheduleDays:intervalFor,setDesiredRetention,migrateHistorySchema,reviewHistory,info});
})(window,document);

  });
  registry.register("assets/js/stages/stage90-learning-loop.js", function stage4Factory_3() {
/* IELTS Boost Stage 90 · Unified Error Lab, Adaptive Route & Practice Arena
 * Builds on Stage75 evidence records; no generated questions, leaderboard or mastery claims.
 */
(function (g,d) {
 'use strict';
 const VERSION='90.0.0-learning-loop',CFG_URL='./data/stage90-learning-loop.json';
 const CORE=g.__IELTS_BOOST_CORE__,FSRS=()=>g.IELTSBoostStage89FSRS,STUDY=()=>g.IELTSBoostStage104StudyPlan,FOCUS=()=>g.IELTSBoostStage75Focus;
 let cfg=null,ready=false,initPromise=null,view='home',selectedErrorId='';
 const $=(s,r=d)=>r.querySelector(s),esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const SKILLS=[['reading','Reading'],['listening','Listening'],['speaking','Speaking'],['writing1','Writing Task 1'],['writing2','Writing Task 2']];
 const snapshot=()=>CORE?.getStateSnapshot?.()||{};
 function state(){const s=snapshot().stage90LearningLoop||{};return {schema:1,missions:Array.isArray(s.missions)?s.missions:[],settings:s.settings||{intensity:'balanced'},createdAt:s.createdAt||new Date().toISOString()};}
 function save(fn){if(!CORE?.updateState)throw new Error('Learning Loop core state API topilmadi.');CORE.updateState(s=>{s.stage90LearningLoop=s.stage90LearningLoop||{schema:1,missions:[],settings:{intensity:'balanced'}};fn(s.stage90LearningLoop,s);s.stage90LearningLoop.updatedAt=new Date().toISOString();},false);}
 function errors(){return FOCUS()?.getErrors?.()||[];}
 function openErrors(){return errors().filter(x=>!x.resolved);}
 function dueCards(){return FSRS()?.dueCards?.(Date.now(),100)||[];}
 function priority(){const due=dueCards();if(due.length)return {type:'review',title:'FSRS due review',reason:`${due.length} ta karta qaytarish vaqti kelgan.`,action:'fsrs'};const open=openErrors();if(open.length){const e=open[0];return {type:'repair',title:`${e.skillLabel} · ${e.kind}`,reason:`${open.length} ta ochiq, haqiqiy xato qaydi bor.`,action:'errors',error:e};}const p=FOCUS()?.getProfile?.();if(p?.priority?.id)return {type:'diagnostic',title:p.priority.label,reason:p.reason||'Oxirgi dalillarga tayangan focus.',action:'errors'};return {type:'diagnostic',title:'Birinchi diagnostik mashq',reason:'Hozircha yetarli dalil yo‘q. Avval real mashq bajaring, keyin natijani qayd eting.',action:'errors'};}
 function openModal(id,title){let node=$('#'+id);if(!node){node=d.createElement('div');node.id=id;node.className='s90-overlay';node.hidden=true;node.innerHTML=`<section class="s90-dialog" role="dialog" aria-modal="true" aria-labelledby="${id}-title"><header><div><span>IELTS BOOST · STAGE 89–90</span><h1 id="${id}-title">${title}</h1><p>FSRS-6 · evidence-first learning · device-local progress</p></div><button type="button" data-s90-close aria-label="Yopish">×</button></header><div class="s90-body"></div></section>`;d.body.appendChild(node);}node.hidden=false;return node;}
 function openFSRS(){if(!ready)return;const n=openModal('s89-fsrs-overlay','FSRS Review');renderFSRS(n);}
 function openLoop(){if(!ready)return;const n=openModal('s90-learning-overlay','Learning Loop');view='home';renderLoop(n);}
 function closeAll(){['s89-fsrs-overlay','s90-learning-overlay'].forEach(id=>{const x=$('#'+id);if(x)x.hidden=true;});}
 function renderFSRS(node=$('#s89-fsrs-overlay')){
  if(!node)return;
  const api=FSRS(),st=api?.stats?.()||{cards:0,due:0,reviews:0,lapses:0,desiredRetention:.9,recognitionCards:0,applicationCards:0},cards=api?.dueCards?.(Date.now(),40)||[],plan=STUDY()?.getExamPlan?.()||{configured:false,status:'no-date'},acl=g.IELTSBoostStage103ACL;
  const localToday=new Date(),todayKey=`${localToday.getFullYear()}-${String(localToday.getMonth()+1).padStart(2,'0')}-${String(localToday.getDate()).padStart(2,'0')}`,newWordPolicy=STUDY()?.getDailyNewWordPolicy?.()||{newWordsLimit:8,introduced:0,remaining:8,reasons:['policy-unavailable'],signals:{confidence:'insufficient-history',note:'Ma’lumot yetarli emas.'}};
  const planLabel=plan.status==='active'?`84 kunlik rejaning ${plan.dayNumber}-kuni · ${plan.daysRemaining} kun qoldi`:plan.status==='exam-day'?'Imtihon kuni':plan.status==='before-window'?`84 kunlik oyna ${plan.startsInDays} kundan keyin boshlanadi`:plan.status==='past'?'Imtihon sanasi o‘tgan':'Imtihon sanasi belgilanmagan';
  const cardMarkup=cards.map(c=>{
    const id=String(c.cardId||''),isAcl=id.startsWith('acl:'),isApplication=id.endsWith(':application'),entryId=isAcl?id.slice(4).replace(/:application$/,''):null,entry=entryId?acl?.getEntryById?.(entryId):null;
    const dimension=isAcl?(isApplication?'Qo‘llash':'Tanish'):'Umumiy takrorlash';
    const title=entry?`${entry.component1} ${entry.component2}`:id;
    return `<article class="s90-review-card"><div><b>${esc(title)}</b><small>${dimension} · ${esc(c.state)} · Stability ${Number(c.stability).toFixed(2)} d · Difficulty ${Number(c.difficulty).toFixed(1)}/10</small><small>Oxirgi natija: ${esc(c.lastGrade||'—')} · Reps ${c.reps||0}</small></div><div class="s90-ratings">${[['again','Again'],['hard','Hard'],['good','Good'],['easy','Easy']].map(([k,l])=>`<button type="button" data-s90-rate="${esc(id)}" data-grade="${k}">${l}</button>`).join('')}</div></article>`;
  }).join('');
  node.querySelector('.s90-body').innerHTML=`<section class="s90-content"><div class="s90-stats"><article><b>${st.due}</b><span>Due now</span></article><article><b>${st.cards}</b><span>FSRS cards</span></article><article><b>${st.reviews}</b><span>Review history</span></article><article><b>${st.lapses}</b><span>Lapses</span></article></div><div class="s90-panel"><h2>Review queue</h2><p>FSRS-6 desired retention: ${(st.desiredRetention*100).toFixed(0)}%. Tanish kartalari: ${st.recognitionCards||0} · Qo‘llash kartalari: ${st.applicationCards||0}. Bahoni haqiqiy eslash qiyinligiga qarab tanla.</p>${cardMarkup||'<p class="s90-empty">Hozircha due karta yo‘q. Vocabulary Master yoki ACL Lab’da kartani tanlab, Again/Hard/Good/Easy orqali FSRS’ga qo‘sh.</p>'}</div><div class="s90-panel"><h2>84 kunlik imtihon rejasi</h2><p>${esc(planLabel)}</p>${plan.configured?`<p>Imtihon: <b>${esc(plan.examDate)}</b> · Reja boshlanishi: ${esc(plan.windowStartDate)}${plan.status==='active'?` · Reja kuni ${plan.dayNumber}/${plan.windowDays}`:''}</p>`:'<p>Imtihon sanasini kiritsang, scheduler keyingi takrorlashlarni imtihon kunidan keyinga qo‘ymaydi.</p>'}<label>Imtihon sanasi <input id="s104-exam-date" type="date" min="${todayKey}" value="${esc(plan.examDate||'')}"></label><div class="s90-ratings"><button type="button" data-s90-action="exam-date-save">Sanani saqlash</button><button type="button" class="s90-secondary" data-s90-action="exam-date-clear" ${plan.configured?'':'disabled'}>Sanani tozalash</button></div><p class="s90-note">84 kunlik davr imtihon sanasini ham o‘z ichiga oladi. Imtihon sanasidan keyingi due sana imtihon kunining oxiriga cheklanadi; reja IELTS natijasini kafolatlamaydi.</p></div><div class="s90-panel"><h2>Adaptive daily learning · yangi vocabulary yuklamasi</h2><div class="s90-stats"><article><b>${newWordPolicy.introduced}</b><span>Bugun o‘rganishga kiritilgan</span></article><article><b>${newWordPolicy.remaining}</b><span>Qolgan yangi limit</span></article><article><b>${newWordPolicy.newWordsLimit}</b><span>Bugungi limit</span></article><article><b>${newWordPolicy.signals?.sampleSize||0}</b><span>7 kunlik FSRS signal</span></article></div><label>Bugungi o‘qish yuklamasi <select id="s119-study-load"><option value="low" ${newWordPolicy.signals?.perceivedStudyLoad==='low'?'selected':''}>Yengil</option><option value="moderate" ${newWordPolicy.signals?.perceivedStudyLoad==='moderate'?'selected':''}>O‘rtacha</option><option value="high" ${newWordPolicy.signals?.perceivedStudyLoad==='high'?'selected':''}>Og‘ir</option></select></label><label class="s119-optin"><input id="s119-high-load" type="checkbox" ${newWordPolicy.signals?.allowHigherDailyLoad?'checked':''}> Barqaror natijalarim bo‘lsa, kunlik limit 20 tagacha oshishiga roziman.</label><p class="s90-note">Limit konservativ tarzda FSRS Good/Easy eslash baholari, due backlog va o‘zing bildirgan yuklama asosida belgilanadi. Good/Easy — eslash qulayligi proksisi, mustaqil test accuracy yoki IELTS band emas. Yangi so‘z limiti due takrorlashlarni cheklamaydi; 20 ta uchun kamida 3 barqaror kun va alohida rozilik kerak.</p><p>${esc(newWordPolicy.reasons.join(' · ')||'Standart boshlang‘ich limit')}</p></div><div class="s90-panel"><h2>Retention sozlamasi</h2><label>Desired retention <input id="s89-retention" type="range" min="80" max="97" step="1" value="${Math.round(st.desiredRetention*100)}"><output id="s89-retention-value">${Math.round(st.desiredRetention*100)}%</output></label><button type="button" class="s90-secondary" data-s90-action="retention">Saqlash</button><p class="s90-note">Boshlang‘ich standart 90%. Mavjud learner sozlamasi migratsiyada saqlanadi. 80–97% oralig‘i; yuqori retention ko‘proq takrorlashni talab qilishi mumkin.</p></div><div class="s90-panel"><h2>FSRS-6 modeli va tarix</h2><p>Yagona Stage 89 FSRS-6 scheduler ishlaydi. Stage 104 yangi scheduler yaratmaydi; u migration, 84 kunlik imtihon siyosati va progress ko‘rinishini boshqaradi.</p><p class="s90-note">Review history append-only saqlanadi. Review rating eslash qulayligini bildiradi; u collocation yoki IELTS bilimining mustaqil bahosi emas.</p></div></section>`;
 }

 function renderHome(){const p=priority(),st=FSRS()?.stats?.()||{due:0,cards:0},e=openErrors(),m=state().missions;return `<section class="s90-content"><div class="s90-stats"><article><b>${st.due}</b><span>FSRS due</span></article><article><b>${e.length}</b><span>Open errors</span></article><article><b>${m.length}</b><span>Completed transfers</span></article><article><b>${m.length}</b><span>Evidence credits</span></article></div><article class="s90-recommend"><span>ADAPTIVE NEXT STEP</span><h2>${esc(p.title)}</h2><p>${esc(p.reason)}</p><button type="button" data-s90-action="recommend">${p.action==='fsrs'?'Due review’ni ochish':'Error Lab’ni ochish'}</button></article><div class="s90-grid"><button type="button" data-s90-view="fsrs">FSRS Review</button><button type="button" data-s90-view="errors">Error Lab</button><button type="button" data-s90-view="adaptive">Adaptive Route</button><button type="button" data-s90-view="arena">Practice Arena</button></div><p class="s90-note">Tizim faqat saqlangan mashq dalillaridan tavsiya beradi. Natijalarni uydirmaydi; completion mastery emas.</p></section>`;}
 function renderErrors(){const rows=errors().filter(x=>!x.resolved).slice(0,40);return `<section class="s90-content"><div class="s90-panel"><h2>Ochiq xatolar · ${openErrors().length}</h2>${rows.map(x=>`<article class="s90-error"><div><b>${esc(x.skillLabel)} · ${esc(x.kind)}</b><p>${esc(x.what)}</p><small>${esc(x.source)}${x.day?` · Day ${x.day}`:''}</small></div><div><button type="button" data-s90-mission="${esc(x.id)}">Repair mission</button><button type="button" data-s90-resolve="${esc(x.id)}">Tuzatildi</button></div></article>`).join('')||'<p class="s90-empty">Ochiq xato yo‘q. Real mashq natijasi asosida qayd yaratish mumkin.</p>'}</div><div class="s90-panel"><h2>Yangi xato qaydi</h2><div class="s90-form"><label>Skill<select id="s90-skill">${SKILLS.map(([id,l])=>`<option value="${id}">${l}</option>`).join('')}</select></label><label>Xato turi<input id="s90-kind" maxlength="90" placeholder="Masalan: distractor, overview, fluency…"></label><label>Nima xato bo‘ldi?<textarea id="s90-what" rows="2" maxlength="500"></textarea></label><label>Sababi<textarea id="s90-cause" rows="2" maxlength="500"></textarea></label><label>Tuzatish qadami<textarea id="s90-fix" rows="2" maxlength="500"></textarea></label><label>Dalil / manba ID<input id="s90-evidence" maxlength="180"></label></div><button type="button" data-s90-action="save-error">Xatoni saqlash</button></div></section>`;}
 function renderAdaptive(){const p=FOCUS()?.getProfile?.(),rec=priority(),st=FSRS()?.stats?.()||{due:0};const rows=p?.bySkill||[];return `<section class="s90-content"><article class="s90-recommend"><span>TRANSPARENT ADAPTIVE ENGINE</span><h2>${esc(rec.title)}</h2><p>${esc(rec.reason)}</p><p>FSRS due: ${st.due} · Open evidence errors: ${openErrors().length} · Profile confidence: ${esc(p?.confidence||'low')}</p><button type="button" data-s90-action="recommend">Tavsiya etilgan ishga o‘tish</button></article><div class="s90-panel"><h2>Skill signals</h2>${rows.map(x=>`<div class="s90-signal"><b>${esc(x.label)}</b><span>${x.samples} evidence</span><span>${x.open} open errors</span><strong>${x.latest===null?'Score yo‘q':`${Number(x.latest).toFixed(1)}/10`}</strong></div>`).join('')||'<p>Hozircha profile ma’lumoti yo‘q.</p>'}</div><p class="s90-note">Priority qoidasi: avval FSRS due, keyin ochiq xato, so‘ng Stage75’ning sample count va formative signal’lari. Ma’lumot yetarli bo‘lmasa confidence past deb ko‘rsatiladi.</p></section>`;}
 function renderArena(){const rows=openErrors();const chosen=rows.find(x=>x.id===selectedErrorId)||rows[0]||null;if(chosen)selectedErrorId=chosen.id;return `<section class="s90-content"><div class="s90-panel"><span class="s90-kicker">DIAGNOSE → REPAIR → TRANSFER → EVIDENCE</span><h2>Practice Arena</h2>${chosen?`<p><b>${esc(chosen.skillLabel)} · ${esc(chosen.kind)}</b><br>${esc(chosen.what)}</p><label>Xatoni tanlash<select id="s90-arena-error">${rows.map(x=>`<option value="${esc(x.id)}" ${x.id===chosen.id?'selected':''}>${esc(x.skillLabel)} · ${esc(x.kind)} · ${esc(x.what.slice(0,54))}</option>`).join('')}</select></label><div class="s90-form"><label>1. Sababini tushuntir<textarea id="s90-arena-cause" rows="2" maxlength="600"></textarea></label><label>2. Repair javob/qadam<textarea id="s90-arena-repair" rows="2" maxlength="800"></textarea></label><label>3. Yangi material/test ID<input id="s90-transfer-id" maxlength="160"></label><label>4. Transfer dalili<textarea id="s90-transfer-evidence" rows="3" maxlength="1000"></textarea></label><label class="s90-check"><input type="checkbox" id="s90-arena-confirm"> Boshqa yangi materialda amalda sinadim</label></div><button type="button" data-s90-action="complete-arena" data-error-id="${esc(chosen.id)}">Transfer dalilini saqlash</button>`:'<p class="s90-empty">Ochiq xato yo‘q. Avval real mashqdan keyin Error Lab’da xatoni qayd et.</p>'}<div class="s90-panel"><h3>Completed transfers</h3>${state().missions.slice().reverse().slice(0,10).map(x=>`<p><b>${esc(x.skill)}</b> · ${esc(x.date)} · ${esc(x.transferId)}</p>`).join('')||'<p>Hali transfer yo‘q.</p>'}</div><p class="s90-note">Credit — faqat learner-confirmed evidence workflow; to‘g‘ri javob, mastery yoki IELTS band deb hisoblanmaydi.</p></div></section>`;}
 function renderLoop(node=$('#s90-learning-overlay')){if(!node)return;const body=node.querySelector('.s90-body');const views={home:renderHome,fsrs:()=>{const tmp=$('#s89-fsrs-overlay');openFSRS();return '<p>FSRS oynasi alohida ochildi.</p>';},errors:renderErrors,adaptive:renderAdaptive,arena:renderArena};body.innerHTML=`<nav class="s90-tabs">${[['home','Overview'],['fsrs','FSRS'],['errors','Error Lab'],['adaptive','Adaptive'],['arena','Game Arena']].map(([v,l])=>`<button type="button" data-s90-view="${v}" class="${view===v?'active':''}">${l}</button>`).join('')}</nav>${(views[view]||renderHome)()}`;}
 function toast(message){let el=$('#toast');if(el){el.textContent=message;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2400);}}
 function onChange(e){if(e.target?.id==='s119-study-load'){try{STUDY().setPerceivedStudyLoad(e.target.value);renderFSRS();toast('O‘qish yuklamasi saqlandi.');}catch(err){toast(err.message);}}else if(e.target?.id==='s119-high-load'){try{STUDY().setHigherDailyLoadOptIn(e.target.checked);renderFSRS();toast('Yuqori kunlik limit roziligi saqlandi.');}catch(err){toast(err.message);}}}
 function onClick(e){if(e.target.closest('[data-s89-open]')){openFSRS();return;}if(e.target.closest('[data-s90-open]')){openLoop();return;}if(e.target.closest('[data-s90-close]')){closeAll();return;}const tab=e.target.closest('[data-s90-view]');if(tab){view=tab.dataset.s90View;if(view==='fsrs'){openFSRS();view='home';return;}renderLoop();return;}const rate=e.target.closest('[data-s90-rate]');if(rate){try{FSRS().review({cardId:rate.dataset.s90Rate,rating:rate.dataset.grade});renderFSRS();toast('FSRS review saqlandi.');}catch(err){toast(err.message);}return;}const resolve=e.target.closest('[data-s90-resolve]');if(resolve){try{FOCUS()?.markResolved?.(resolve.dataset.s90Resolve);renderLoop();}catch(err){toast(err.message);}return;}const mission=e.target.closest('[data-s90-mission]');if(mission){selectedErrorId=mission.dataset.s90Mission;view='arena';renderLoop();return;}const action=e.target.closest('[data-s90-action]');if(!action)return;try{const a=action.dataset.s90Action;if(a==='recommend'){const p=priority();if(p.action==='fsrs')openFSRS();else{view='errors';renderLoop();}}else if(a==='exam-date-save'){const value=$('#s104-exam-date')?.value||'';STUDY().setExamDate(value);renderFSRS();toast('84 kunlik imtihon sanasi saqlandi.');}else if(a==='exam-date-clear'){STUDY().clearExamDate();renderFSRS();toast('Imtihon sanasi tozalandi.');}else if(a==='save-error'){saveError();view='errors';renderLoop();toast('Haqiqiy mashq xatosi saqlandi.');}else if(a==='retention'){const el=$('#s89-retention');FSRS().setDesiredRetention(Number(el.value)/100);renderFSRS();toast('Retention sozlamasi saqlandi.');}else if(a==='complete-arena'){completeArena(action.dataset.errorId);view='arena';renderLoop();toast('Transfer dalili saqlandi.');}}catch(err){toast(err.message||'Amal bajarilmadi.');}}
 function saveError(){const skill=$('#s90-skill').value,kind=$('#s90-kind').value.trim(),what=$('#s90-what').value.trim(),cause=$('#s90-cause').value.trim(),fix=$('#s90-fix').value.trim(),evidence=$('#s90-evidence').value.trim();if(kind.length<3||what.length<8||cause.length<8||fix.length<8)throw new Error('Xato turi, tavsif, sabab va repair aniq yozilsin.');const row={id:'S90E-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,7),skill,kind,what,cause,fix,evidence,date:new Date().toISOString().slice(0,10),resolved:false,source:'stage90-learning-loop',provenance:'Learner-entered evidence'};CORE.updateState(s=>{s.errors=Array.isArray(s.errors)?s.errors:[];s.errors.push(row);s.errors=s.errors.slice(-1500);},false);}
 function completeArena(errorId){const issue=errors().find(x=>x.id===errorId&&!x.resolved);if(!issue)throw new Error('Ochiq xato topilmadi.');const cause=$('#s90-arena-cause').value.trim(),repair=$('#s90-arena-repair').value.trim(),transferId=$('#s90-transfer-id').value.trim(),evidence=$('#s90-transfer-evidence').value.trim(),confirmed=$('#s90-arena-confirm').checked;if(cause.length<15||repair.length<15||transferId.length<4||evidence.length<20||!confirmed)throw new Error('Sabab, repair, yangi material ID, transfer dalili va tasdiq kerak.');if(state().missions.some(x=>x.errorId===errorId&&x.transferId.toLowerCase()===transferId.toLowerCase()))throw new Error('Bu xato uchun bu transfer ID ishlatilgan; yangi material ID kiriting.');save(s=>{s.missions.push({id:'S90M-'+Date.now().toString(36),errorId,skill:issue.skillLabel,errorKind:issue.kind,cause,repair,transferId,transferEvidence:evidence,date:new Date().toISOString().slice(0,10),completed:true,credit:1,claim:'Learner-confirmed evidence workflow; not correctness or mastery.'});s.missions=s.missions.slice(-200);});FOCUS()?.markResolved?.(errorId);}
 function onInput(e){if(e.target.id==='s89-retention'){const o=$('#s89-retention-value');if(o)o.textContent=e.target.value+'%';}}
 async function init(){if(initPromise)return initPromise;initPromise=(async()=>{if(!CORE?.getStateSnapshot||!CORE?.updateState||!FSRS()?.review||!STUDY()?.info?.().ready||!FOCUS()?.getErrors)throw new Error('Stage90 dependencies (including Stage104 study plan) unavailable.');const r=await fetch(CFG_URL,{cache:'no-cache',credentials:'same-origin'});if(!r.ok)throw new Error('Stage90 config HTTP '+r.status);cfg=await r.json();if(cfg.stage!==90||cfg.release!==VERSION||cfg.modules.join(',')!=='error-lab,adaptive-route,practice-arena'||!cfg.policy.completion_is_not_mastery)throw new Error('Stage90 config integrity failed.');const launcher=d.createElement('div');launcher.className='s89-90-launcher';launcher.innerHTML='<button type="button" data-s89-open>FSRS Review</button><button type="button" data-s90-open>Learning Loop</button>';d.body.appendChild(launcher);d.addEventListener('click',onClick);d.addEventListener('input',onInput);d.addEventListener('change',onChange);d.addEventListener('keydown',e=>{if(e.key==='Escape')closeAll();});ready=true;return info();})();try{return await initPromise;}catch(e){initPromise=null;throw e;}}
 function info(){const fs=FSRS()?.stats?.()||{};return {ready,version:VERSION,submodules:3,errorCount:errors().length,openErrors:openErrors().length,fsrsCards:fs.cards||0,fsrsDue:fs.due||0,missions:state().missions.length,persistence:'canonical-core-backup-state',noLeaderboard:true};}
 g.IELTSBoostStage90LearningLoop=Object.freeze({version:VERSION,init,open:openLoop,close:closeAll,render:renderLoop,info,priority,errors,saveError,completeArena});
})(window,document);

  });
  registry.register("assets/js/stages/stage91-production-hardening.js", function stage4Factory_4() {
/* IELTS Boost Stage 91 · production hardening and PWA diagnostics */
(function (global) {
  'use strict';
  const VERSION = '91.0.0-production-hardening';
  const CONFIG_URL = './data/stage91-production-hardening.json';
  let config = null;
  let lastDiagnostics = null;

  async function loadConfig() {
    if (config) return config;
    const response = await global.fetch(CONFIG_URL, { cache: 'no-store' });
    if (!response.ok) throw new Error('Stage91 config yuklanmadi: ' + response.status);
    const value = await response.json();
    if (value.stage !== 91 || value.version !== VERSION || value.app_release !== '92.0.0-final-goat' || value.repository_slug !== 'auto-detected') {
      throw new Error('Stage91 config/release kontrakti mos emas.');
    }
    config = value;
    return config;
  }

  async function diagnostics() {
    const cfg = await loadConfig();
    const location = global.location || { href: global.document?.baseURI || 'http://localhost/' };
    const deployment = global.IELTSBoostDeployment || null;
    const documentRoot = new URL('./', global.document?.baseURI || location.href);
    const root = deployment ? new URL(deployment.baseUrl) : documentRoot;
    const repoPathOk = !!deployment && deployment.basePath === root.pathname &&
      documentRoot.origin === root.origin && documentRoot.pathname === root.pathname &&
      (root.pathname === '/' || root.pathname.endsWith('/'));
    const caps = {
      serviceWorker: !!global.navigator?.serviceWorker,
      indexedDB: !!global.indexedDB,
      cacheStorage: !!global.caches,
      webCrypto: !!global.crypto?.subtle,
      mediaRecorder: typeof global.MediaRecorder !== 'undefined',
      audioPlayback: typeof global.Audio !== 'undefined'
    };
    let registration = null;
    let serviceWorkerState = 'unsupported';
    if (global.navigator?.serviceWorker) {
      try {
        registration = await global.navigator.serviceWorker.getRegistration(root.href);
        serviceWorkerState = registration ? 'registered' : 'not-registered-yet';
      } catch (_) {
        serviceWorkerState = 'registration-inspection-unavailable';
      }
    }
    let cacheNames = [];
    try { cacheNames = global.caches ? await global.caches.keys() : []; } catch (_) { /* diagnostic only */ }
    const expectedAudio = deployment?.cacheNames?.audio;
    const expectedVocabulary = deployment?.cacheNames?.vocabulary;
    const expectedShell = deployment?.cacheNames?.shell;
    const checks = [
      { id: 'release-contract', ok: global.IELTSBoostContract?.release === cfg.app_release, detail: global.IELTSBoostContract?.release || 'missing' },
      { id: 'repository-base-path', ok: repoPathOk, detail: deployment?.basePath || 'deployment bootstrap unavailable' },
      { id: 'service-worker-api', ok: caps.serviceWorker, detail: serviceWorkerState },
      { id: 'indexeddb-api', ok: caps.indexedDB, detail: caps.indexedDB ? 'available; existing databases untouched' : 'unavailable' },
      { id: 'cache-storage-api', ok: caps.cacheStorage, detail: caps.cacheStorage ? 'available' : 'unavailable' },
      { id: 'webcrypto-api', ok: caps.webCrypto, detail: caps.webCrypto ? 'available' : 'unavailable' },
      { id: 'shell-cache-namespace', ok: !!expectedShell, detail: !expectedShell ? 'deployment bootstrap unavailable' : cacheNames.includes(expectedShell) ? expectedShell : expectedShell + ' (created by Service Worker install)' },
      { id: 'audio-cache-preserved', ok: !!expectedAudio && expectedAudio === cfg.service_worker.audio_cache, detail: expectedAudio || 'deployment bootstrap unavailable' },
      { id: 'vocabulary-cache-preserved', ok: !!expectedVocabulary && expectedVocabulary === cfg.service_worker.vocabulary_cache, detail: expectedVocabulary || 'deployment bootstrap unavailable' }
    ];
    lastDiagnostics = Object.freeze({
      release: cfg.app_release,
      repository: deployment?.repositorySlug || 'root-site-or-custom-domain',
      basePath: deployment?.basePath || root.pathname,
      siteKind: deployment?.siteKind || 'deployment-bootstrap-unavailable',
      secureContext: !!global.isSecureContext,
      online: global.navigator?.onLine !== false,
      serviceWorkerState,
      capabilities: Object.freeze(caps),
      cacheNames: Object.freeze(cacheNames.slice()),
      checks: Object.freeze(checks.map(x => Object.freeze(x))),
      pass: checks.filter(x => x.ok).length,
      total: checks.length
    });
    return lastDiagnostics;
  }

  async function init() {
    const cfg = await loadConfig();
    const report = await diagnostics();
    const deployment = global.IELTSBoostDeployment;
    return Object.freeze({
      ready: true,
      version: VERSION,
      release: cfg.app_release,
      repository: deployment?.repositorySlug || 'root-site-or-custom-domain',
      basePath: deployment?.basePath || null,
      shellCache: deployment?.cacheNames?.shell || null,
      audioCache: deployment?.cacheNames?.audio || cfg.service_worker.audio_cache,
      vocabularyCache: deployment?.cacheNames?.vocabulary || cfg.service_worker.vocabulary_cache,
      diagnosticsAvailable: true,
      runtimeWarnings: report.checks.filter(x => !x.ok).map(x => x.id)
    });
  }

  global.IELTSBoostStage91ProductionHardening = Object.freeze({
    version: VERSION,
    init,
    diagnostics,
    getLastDiagnostics: () => lastDiagnostics,
    getConfig: () => config
  });
})(window);

  });
  registry.register("assets/js/stages/stage92-final-release.js", function stage4Factory_5() {
/* IELTS Boost Stage 92 · Final GOAT release gate */
(function (global) {
  'use strict';
  const VERSION = '92.0.0-final-goat';
  const CONFIG_URL = './data/stage92-final-release.json';
  let config = null;
  let result = null;

  async function loadConfig() {
    if (config) return config;
    const response = await global.fetch(CONFIG_URL, { cache: 'no-store' });
    if (!response.ok) throw new Error('Stage92 config yuklanmadi: ' + response.status);
    const value = await response.json();
    if (value.stage !== 92 || value.version !== VERSION || value.release !== VERSION || value.repository_slug !== 'auto-detected') {
      throw new Error('Final GOAT release config mos emas.');
    }
    config = value;
    return config;
  }

  async function init() {
    const cfg = await loadConfig();
    const contract = global.IELTSBoostContract;
    const architecture = global.IELTSBoostArchitecture;
    if (!contract || contract.release !== VERSION || contract.version !== VERSION) throw new Error('Stage92 contract identity mismatch.');
    if (!architecture || architecture.release !== VERSION) throw new Error('Stage92 architecture registry identity mismatch.');
    const rows = architecture.report();
    const byId = new Map(rows.map(row => [row.id, row]));
    const missing = cfg.required_modules.filter(id => !byId.has(id));
    const notReady = cfg.required_modules.filter(id => byId.has(id) && byId.get(id).status !== 'ready');
    const failed = rows.filter(row => row.status === 'failed');
    if (missing.length || notReady.length || failed.length) {
      throw new Error('Final GOAT module gate failed: missing=' + missing.join(',') + '; notReady=' + notReady.map(x => x + ':' + byId.get(x).status).join(',') + '; failed=' + failed.map(x => x.id).join(','));
    }
    if (rows.length !== byId.size) throw new Error('Module registry contains duplicate IDs.');
    if (!contract.requiredCurriculum || contract.requiredCurriculum.days !== 84 || contract.requiredCurriculum.mp3 !== 84 || contract.requiredCurriculum.vocabularyIndex !== 19000) {
      throw new Error('Canonical curriculum contract is incomplete.');
    }
    result = Object.freeze({
      ready: true,
      version: VERSION,
      release: VERSION,
      repository: global.IELTSBoostDeployment?.repositorySlug || 'root-site-or-custom-domain',
      moduleCount: rows.length,
      requiredModuleCount: cfg.required_modules.length,
      allRequiredModulesReady: true,
      failedModules: 0,
      rootLayout: true,
      preservesProgress: cfg.release_policy.old_progress_migration === 'non-destructive',
      publisherPdfsBundled: cfg.release_policy.publisher_pdfs_bundled,
      internalScoresAreIeltsBands: cfg.release_policy.internal_scores_are_ielts_bands
    });
    global.__IELTS_BOOST_FINAL_RELEASE__ = result;
    return result;
  }

  global.IELTSBoostStage92FinalRelease = Object.freeze({ version: VERSION, init, getResult: () => result, getConfig: () => config });
})(window);

  });
  registry.register("assets/js/stages/stage99-speaking-mock.js", function stage4Factory_6() {
/* IELTS Boost · Stage 99 · Speaking Mock Engine.
 * Three-part, timed IELTS-style speaking rehearsal with optional local recording,
 * device-native examiner voice, manual transcript and criterion-led self-reflection.
 * No cloud audio upload, automatic transcript, AI examiner or unofficial band prediction.
 */
(function (global, document) {
  'use strict';

  const VERSION = '99.0.0-speaking-mock-engine';
  const STAGE108_VERSION = '108.0.0-speaking-exam-recording-mode';
  const STORAGE_KEY = 'stage99SpeakingMock';
  const BANK_URL = './data/stage99-speaking-mocks.json';
  const DB_NAME = 'ielts-boost-stage99-speaking-mock-audio-v1';
  const DB_VERSION = 1;
  const STORE_NAME = 'clips';
  const MAX_CLIP_BYTES = 20 * 1024 * 1024;
  const MAX_HISTORY = 12;
  const PART1_COUNT = 8;
  const PART3_COUNT = 6;
  const PART1_QUESTION_SECONDS = 30;
  const PART3_QUESTION_SECONDS = 45;
  const PART2_PREP_SECONDS = 60;
  const PART2_SPEAK_SECONDS = 120;
  const CRITERIA = ['fluency', 'lexical', 'grammar', 'pronunciation'];
  const CRITERION_LABELS = {
    fluency: 'Fluency & Coherence', lexical: 'Lexical Resource',
    grammar: 'Grammatical Range & Accuracy', pronunciation: 'Pronunciation'
  };
  const RUBRIC = {
    fluency: 'Fikrlar izchil rivojlandimi? Pauzalar tabiiy bo‘ldimi? Javoblar faqat yodlangan bog‘lovchilardan iborat bo‘lib qolmadimi?',
    lexical: 'So‘zlar ma’noga mos, aniq va xilma-xil ishlatildimi? Paraphrase va collocation tabiiy eshitildimi?',
    grammar: 'Sodda va murakkab tuzilmalar aralash ishlatildimi? Xatolar tushunishga xalaqit berdimi?',
    pronunciation: 'So‘z urg‘usi, gap ritmi, chunking va intonatsiya tushunarlilikni qo‘llab-quvvatladimi? Aksentning o‘zi kamchilik sifatida baholanmaydi.'
  };
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const esc = value => String(value == null ? '' : value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const clone = value => JSON.parse(JSON.stringify(value));
  const now = () => Date.now();
  const clamp = (n, min, max) => Math.max(min, Math.min(max, Number(n) || min));

  function freshState() {
    return {
      schemaVersion: 2,
      preferences: { voiceURI: '', voiceProfile: 'female', speechRate: 0.96 },
      activeAttempt: null,
      history: [],
      lastTestId: 'mock-01'
    };
  }

  function safeText(value, max = 12000) { return String(value == null ? '' : value).slice(0, max); }
  function normaliseClip(value) {
    if (!value || typeof value !== 'object' || !value.id) return null;
    const bytes = Number(value.bytes) || 0;
    if (bytes < 0 || bytes > MAX_CLIP_BYTES) return null;
    return {
      id: safeText(value.id, 120), part: ['part1', 'part2', 'part3'].includes(value.part) ? value.part : 'part1',
      mimeType: safeText(value.mimeType || 'audio/webm', 100), bytes,
      durationMs: clamp(value.durationMs, 0, 8 * 60 * 1000), createdAt: safeText(value.createdAt, 50),
      storage: value.storage === 'indexeddb' ? 'indexeddb' : 'memory'
    };
  }
  function normaliseQuestionTimers(value) {
    const source = value && typeof value === 'object' ? value : {};
    const normalizePart = (items, count) => Array.from({ length: count }, (_, index) => {
      const item = Array.isArray(items) ? items[index] : null;
      if (!item || typeof item !== 'object') return null;
      const startedAt = Number(item.startedAt) || null;
      const endsAt = Number(item.endsAt) || null;
      if (!startedAt || !endsAt || endsAt < startedAt) return null;
      return {
        startedAt, endsAt, completedAt: Number(item.completedAt) || null,
        elapsedMs: item.elapsedMs == null ? null : clamp(item.elapsedMs, 0, 10 * 60 * 1000),
        timedOut: !!item.timedOut, runs: clamp(item.runs, 1, 99)
      };
    });
    return { part1: normalizePart(source.part1, PART1_COUNT), part3: normalizePart(source.part3, PART3_COUNT) };
  }
  function questionTimeSeconds(part) {
    return part === 'part1' ? PART1_QUESTION_SECONDS : part === 'part3' ? PART3_QUESTION_SECONDS : 0;
  }

  function normaliseAttempt(value) {
    if (!value || typeof value !== 'object') return null;
    const transcripts = value.transcripts && typeof value.transcripts === 'object' ? value.transcripts : {};
    const notes = value.notes && typeof value.notes === 'object' ? value.notes : {};
    const clips = value.clips && typeof value.clips === 'object' ? value.clips : {};
    const rawRatings = value.review?.ratings && typeof value.review.ratings === 'object' ? value.review.ratings : {};
    const ratings = {};
    CRITERIA.forEach(key => { const n = Number(rawRatings[key]); ratings[key] = Number.isInteger(n) && n >= 1 && n <= 9 ? n : null; });
    const phase = ['part1', 'part2', 'part3', 'review'].includes(value.phase) ? value.phase : 'part1';
    const status = ['active', 'complete'].includes(value.status) ? value.status : 'active';
    return {
      id: safeText(value.id, 120), testId: safeText(value.testId || 'mock-01', 40),
      title: safeText(value.title || 'Speaking Mock', 140), status, phase,
      part1Index: clamp(value.part1Index, 0, PART1_COUNT - 1), part3Index: clamp(value.part3Index, 0, PART3_COUNT - 1),
      part2PrepEndsAt: Number(value.part2PrepEndsAt) || null, part2PrepComplete: !!value.part2PrepComplete,
      part2SpeechStartedAt: Number(value.part2SpeechStartedAt) || null,
      part2SpeechEndsAt: Number(value.part2SpeechEndsAt) || null,
      part2SpeechCompletedAt: Number(value.part2SpeechCompletedAt) || null,
      part2SpeechElapsedMs: clamp(value.part2SpeechElapsedMs, 0, PART2_SPEAK_SECONDS * 1000),
      questionTimers: normaliseQuestionTimers(value.questionTimers),
      notes: { part2: safeText(notes.part2, 5000) },
      transcripts: { part1: safeText(transcripts.part1), part2: safeText(transcripts.part2), part3: safeText(transcripts.part3) },
      clips: { part1: normaliseClip(clips.part1), part2: normaliseClip(clips.part2), part3: normaliseClip(clips.part3) },
      review: { ratings, strengths: safeText(value.review?.strengths, 3000), targets: safeText(value.review?.targets, 3000) },
      startedAt: Number(value.startedAt) || now(), completedAt: Number(value.completedAt) || null,
      updatedAt: Number(value.updatedAt) || now()
    };
  }
  function normaliseState(value) {
    const base = freshState();
    if (!value || typeof value !== 'object') return base;
    const pref = value.preferences && typeof value.preferences === 'object' ? value.preferences : {};
    base.preferences = {
      voiceURI: safeText(pref.voiceURI, 240),
      voiceProfile: pref.voiceProfile === 'male' ? 'male' : 'female',
      speechRate: clamp(pref.speechRate, 0.82, 1.12)
    };
    base.activeAttempt = normaliseAttempt(value.activeAttempt);
    base.history = Array.isArray(value.history)
      ? value.history.slice(-MAX_HISTORY).map(normaliseAttempt).filter(x => x && x.status === 'complete') : [];
    base.lastTestId = safeText(value.lastTestId || 'mock-01', 40);
    return base;
  }

  function validateBank(bank) {
    if (!bank || bank.schema_version !== 1 || bank.stage !== 99 || bank.release !== VERSION || !Array.isArray(bank.tests) || bank.tests.length !== 8) return false;
    const seen = new Set();
    for (const [index, test] of bank.tests.entries()) {
      if (test.id !== `mock-${String(index + 1).padStart(2, '0')}` || seen.has(test.id)) return false;
      seen.add(test.id);
      if (!Array.isArray(test.part1) || test.part1.length !== 2 || test.part1.some(topic => !Array.isArray(topic.questions) || topic.questions.length !== 4)) return false;
      if (!test.part2 || !String(test.part2.title || '').trim() || !Array.isArray(test.part2.bullets) || test.part2.bullets.length !== 4) return false;
      if (!Array.isArray(test.part3) || test.part3.length !== PART3_COUNT || test.part3.some(q => typeof q !== 'string' || !q.trim())) return false;
    }
    return true;
  }

  function wordStats(text) {
    const words = String(text || '').match(/[A-Za-z]+(?:['’][A-Za-z]+)?/g) || [];
    const lower = words.map(x => x.toLowerCase());
    const fillers = (String(text || '').toLowerCase().match(/\b(um|uh|erm|you know|i mean|like)\b/g) || []).length;
    const repetitions = [];
    for (let i = 1; i < lower.length; i++) if (lower[i] === lower[i - 1]) repetitions.push(lower[i]);
    return { wordCount: words.length, fillerCount: fillers, repeatedWordCount: repetitions.length };
  }

  let core = null, appState = null, bank = null, bankPromise = null;
  let overlay = null, modalView = 'library', lastFocus = null, reviewRecord = null;
  let voiceList = [], observer = null, prepInterval = null, recordTimer = null;
  let mediaRecorder = null, mediaStream = null, recordChunks = [], recordingPart = null, recordingStartedAt = 0;
  let dbPromise = null, memoryClips = new Map(), previewUrl = null, persistTimer = null, toastTimer = null;

  function getCore() { return global.__IELTS_BOOST_CORE__ || null; }
  function readState() {
    core = getCore();
    if (!core) return freshState();
    try { return normaliseState(core.getStateSnapshot?.()?.[STORAGE_KEY]); }
    catch (_) { return freshState(); }
  }
  function persist() {
    if (!appState) return false;
    appState.activeAttempt && (appState.activeAttempt.updatedAt = now());
    if (!core) core = getCore();
    if (!core?.updateState) return false;
    try { core.updateState(state => { state[STORAGE_KEY] = clone(appState); }, false); return true; }
    catch (error) { console.warn('[Stage99] state save failed:', error); notify('Progress saqlanmadi. Brauzer xotirasini va backup holatini tekshir.'); return false; }
  }
  function schedulePersist() {
    if (persistTimer) global.clearTimeout(persistTimer);
    persistTimer = global.setTimeout(() => { persistTimer = null; persist(); }, 350);
  }
  function notify(message) {
    const node = $('#s99-toast');
    if (node) { node.textContent = message; node.hidden = false; if (toastTimer) global.clearTimeout(toastTimer); toastTimer = global.setTimeout(() => { node.hidden = true; }, 4200); }
    else { const n = document.createElement('div'); n.className = 's99-toast-fallback'; n.setAttribute('role', 'status'); n.textContent = message; document.body.appendChild(n); global.setTimeout(() => n.remove(), 4200); }
  }

  async function loadBank() {
    if (bank) return bank;
    if (bankPromise) return bankPromise;
    bankPromise = (async () => {
      const response = await fetch(BANK_URL, { cache: 'default', credentials: 'same-origin' });
      if (!response.ok) throw new Error(`Stage 99 prompt bank HTTP ${response.status}`);
      const data = await response.json();
      if (!validateBank(data)) throw new Error('Stage 99 prompt bank schema yoki release mos emas.');
      bank = data;
      return bank;
    })();
    try { return await bankPromise; } catch (error) { bankPromise = null; throw error; }
  }

  function voiceKey(voice) { return voice ? String(voice.voiceURI || `${voice.name}|${voice.lang}`) : ''; }
  function getEnglishVoices() {
    if (!global.speechSynthesis?.getVoices) return [];
    return (global.speechSynthesis.getVoices() || []).filter(v => v && /^en([_-]|$)/i.test(String(v.lang || ''))).slice().sort((a, b) => {
      const rank = v => /^en[-_]gb/i.test(v.lang) ? 0 : /^en[-_]au/i.test(v.lang) ? 1 : /^en[-_]nz/i.test(v.lang) ? 2 : /^en[-_]us/i.test(v.lang) ? 3 : 4;
      return rank(a) - rank(b) || String(a.name).localeCompare(String(b.name));
    });
  }
  function stage98Preference(profile) {
    try {
      const pref = global.IELTSBoostStage98Listening?.getState?.()?.preferences || {};
      return profile === 'male' ? String(pref.maleVoiceURI || '') : String(pref.femaleVoiceURI || '');
    } catch (_) { return ''; }
  }
  function refreshVoices() {
    voiceList = getEnglishVoices();
    if (appState) {
      if (!voiceList.some(v => voiceKey(v) === appState.preferences.voiceURI)) {
        const stage98Uri = stage98Preference(appState.preferences.voiceProfile);
        appState.preferences.voiceURI = voiceList.some(v => voiceKey(v) === stage98Uri) ? stage98Uri : (voiceList[0] ? voiceKey(voiceList[0]) : '');
      }
    }
    return voiceList;
  }
  function selectedVoice() { return voiceList.find(v => voiceKey(v) === appState?.preferences?.voiceURI) || voiceList[0] || null; }
  function setProfile(profile) {
    if (!appState) return;
    appState.preferences.voiceProfile = profile === 'male' ? 'male' : 'female';
    const preferred = stage98Preference(appState.preferences.voiceProfile);
    if (voiceList.some(v => voiceKey(v) === preferred)) appState.preferences.voiceURI = preferred;
    else if (!voiceList.some(v => voiceKey(v) === appState.preferences.voiceURI)) appState.preferences.voiceURI = voiceKey(voiceList[0]);
    persist();
  }
  function speak(text) {
    const clean = String(text || '').trim();
    const voice = selectedVoice();
    if (!clean) return false;
    if (!global.speechSynthesis || !global.SpeechSynthesisUtterance || !voice) {
      notify('Qurilmada inglizcha TTS ovozi topilmadi. Savol matni ekranda qoladi; uni o‘zing o‘qib davom etishing mumkin.');
      return false;
    }
    try {
      global.speechSynthesis.cancel();
      const utterance = new global.SpeechSynthesisUtterance(clean);
      utterance.voice = voice; utterance.lang = voice.lang || 'en-GB';
      utterance.rate = clamp(appState?.preferences?.speechRate, 0.82, 1.12); utterance.pitch = 1; utterance.volume = 1;
      utterance.onerror = event => notify(`Examiner voice xatoligi: ${event.error || 'speech failed'}`);
      global.speechSynthesis.speak(utterance);
      return true;
    } catch (error) { notify(`Examiner voice ishga tushmadi: ${error.message || error}`); return false; }
  }

  function makeAttempt(test) {
    return {
      id: `s99-${now()}-${Math.random().toString(36).slice(2, 7)}`,
      testId: test.id, title: test.title, status: 'active', phase: 'part1', part1Index: 0, part3Index: 0,
      part2PrepEndsAt: null, part2PrepComplete: false,
      part2SpeechStartedAt: null, part2SpeechEndsAt: null, part2SpeechCompletedAt: null, part2SpeechElapsedMs: 0,
      questionTimers: { part1: Array(PART1_COUNT).fill(null), part3: Array(PART3_COUNT).fill(null) },
      notes: { part2: '' }, transcripts: { part1: '', part2: '', part3: '' },
      clips: { part1: null, part2: null, part3: null },
      review: { ratings: { fluency: null, lexical: null, grammar: null, pronunciation: null }, strengths: '', targets: '' },
      startedAt: now(), completedAt: null, updatedAt: now()
    };
  }
  function currentTest(attempt = appState?.activeAttempt) { return bank?.tests?.find(x => x.id === attempt?.testId) || null; }
  function flatPart1(test) { return (test?.part1 || []).flatMap(topic => topic.questions.map(question => ({ topic: topic.topic, question }))); }
  function formatDuration(ms) { const seconds = Math.max(0, Math.round(Number(ms || 0) / 1000)); return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`; }
  function safeDate(ts) { try { return new Date(ts).toLocaleString(); } catch (_) { return 'Saved locally'; } }

  function launcherMarkup() {
    const state = readState();
    const active = state.activeAttempt && state.activeAttempt.status === 'active' ? state.activeAttempt : null;
    const latest = state.history[state.history.length - 1];
    return `<section class="card s99-launch-card" id="s99-launch-card" aria-labelledby="s99-launch-title">
      <div class="s99-launch-copy"><div class="s99-eyebrow">STAGE 99 · THREE-PART SPEAKING MOCK</div><h2 id="s99-launch-title">Speaking Mock Lab</h2>
      <p>Part 1 interview, Part 2 cue card va Part 3 discussion — bitta imtihon oqimida. Examiner voice, mahalliy audio yozuvi va to‘rtta mezon bo‘yicha self-review.</p>
      <div class="s99-launch-stats"><span><b>8</b> original mock sets</span><span><b>120</b> original prompts</span><span><b>${state.history.length}</b> saved attempts${latest ? ` · last ${esc(latest.title)}` : ''}</span></div></div>
      <div class="s99-launch-actions"><button type="button" class="btn primary" data-s99-open>Open Speaking Mock Lab →</button></div>
      ${active ? `<p class="s99-launch-resume">Unfinished attempt: <b>${esc(active.title)}</b> · ${esc(active.phase.toUpperCase())} · ${Object.values(active.clips || {}).filter(Boolean).length}/3 audio parts saved.</p>` : ''}
      <p class="s99-launch-note">Original supplementary speaking practice · device-native examiner voice · local-only microphone recordings · no automatic band score.</p>
    </section>`;
  }
  function mountLauncher() {
    const host = $('#app'); if (!host) return;
    if (!core) core = getCore();
    if (!core || core.getPage?.() !== 'mock') return;
    let card = $('#s99-launch-card', host);
    const s98 = $('#s98-launch-card', host), s97 = $('#s97-launch-card', host);
    if (card) {
      if (s98 && card.previousElementSibling !== s98) s98.insertAdjacentElement('afterend', card);
      return;
    }
    const template = document.createElement('template'); template.innerHTML = launcherMarkup().trim();
    card = template.content.firstElementChild;
    if (s98) s98.insertAdjacentElement('afterend', card);
    else if (s97) s97.insertAdjacentElement('afterend', card);
    else { const checkpoint = $('.grid.two', host); if (checkpoint) checkpoint.insertAdjacentElement('beforebegin', card); else host.insertAdjacentElement('afterbegin', card); }
  }

  function ensureOverlay() {
    if (overlay && overlay.isConnected) return overlay;
    const node = document.createElement('div'); node.id = 's99-overlay'; node.className = 's99-overlay'; node.hidden = true;
    node.innerHTML = `<section class="s99-modal" role="dialog" aria-modal="true" aria-labelledby="s99-modal-title"><header class="s99-modal-head"><div><span class="s99-eyebrow">IELTS BOOST · STAGE 99</span><h1 id="s99-modal-title">Speaking Mock Lab</h1></div><button type="button" class="s99-close" data-s99-action="close" aria-label="Close Speaking Mock Lab">×</button></header><div id="s99-body" class="s99-modal-body"></div><div id="s99-toast" class="s99-toast" role="status" aria-live="polite" hidden></div></section>`;
    document.body.appendChild(node); overlay = node; return node;
  }
  async function open() {
    lastFocus = document.activeElement; appState = readState();
    const node = ensureOverlay(); node.hidden = false;
    const body = $('#s99-body', node); body.innerHTML = '<p class="s99-loading" role="status">Speaking prompt bank yuklanmoqda…</p>';
    try { await loadBank(); refreshVoices(); renderLibrary(); $('.s99-close', node)?.focus(); }
    catch (error) { body.innerHTML = `<div class="s99-error" role="alert">${esc(error.message || error)}<button type="button" class="s99-btn outline" data-s99-action="retry">Retry</button></div>`; }
  }
  function voiceSettingsMarkup() {
    const voice = selectedVoice();
    const profile = appState.preferences.voiceProfile;
    const available = voiceList.length > 0;
    return `<section class="s99-card s99-voice-card"><div class="s99-card-head"><div><span class="s99-eyebrow">EXAMINER VOICE</span><h3>Qurilma ovozini tanla</h3><p>Stage 98 dagi Female/Male voice tanlovlari qayta ishlatilishi mumkin. Ovozning tabiiyligi qurilmaga bog‘liq.</p></div><span class="s99-status-pill ${available ? 'good' : 'warn'}">${available ? `${voiceList.length} English voice` : 'Text mode'}</span></div>
      <div class="s99-profile-row"><button type="button" class="s99-profile ${profile === 'female' ? 'active' : ''}" data-s99-profile="female">Female profile</button><button type="button" class="s99-profile ${profile === 'male' ? 'active' : ''}" data-s99-profile="male">Male profile</button></div>
      <label class="s99-field"><span>Available English voice</span><select data-s99-voice ${available ? '' : 'disabled'}>${voiceList.map(v => `<option value="${esc(voiceKey(v))}" ${voiceKey(v) === voiceKey(voice) ? 'selected' : ''}>${esc(v.name)} · ${esc(v.lang)}</option>`).join('') || '<option value="">No English device voice found</option>'}</select></label>
      <div class="s99-voice-actions"><button type="button" class="s99-btn outline" data-s99-action="preview-voice" ${available ? '' : 'disabled'}>▶ Preview examiner voice</button><label class="s99-field s99-rate-field"><span>Speaking rate</span><select data-s99-rate><option value="0.88" ${appState.preferences.speechRate < 0.92 ? 'selected' : ''}>Slow</option><option value="0.96" ${appState.preferences.speechRate >= 0.92 && appState.preferences.speechRate <= 1.02 ? 'selected' : ''}>Natural</option><option value="1.08" ${appState.preferences.speechRate > 1.02 ? 'selected' : ''}>Fast</option></select></label></div>
      <p class="s99-voice-note" role="status">${available ? `Selected: ${esc(voice?.name || 'English voice')} · ${esc(voice?.lang || '')}` : 'Text-only mode is available; prompts stay visible and can be read manually.'}</p></section>`;
  }
  function historyMarkup() {
    if (!appState.history.length) return '<p class="s99-muted">Hali yakunlangan Speaking mock yo‘q.</p>';
    return `<div class="s99-history-list">${appState.history.slice().reverse().slice(0, 6).map(row => `<article class="s99-history-row"><div><b>${esc(row.title)}</b><small>${esc(safeDate(row.completedAt || row.startedAt))} · ${Object.values(row.clips || {}).filter(Boolean).length}/3 audio parts</small></div><button type="button" class="s99-btn quiet" data-s99-review-history="${esc(row.id)}">Review</button></article>`).join('')}</div>`;
  }
  function libraryMarkup() {
    const active = appState.activeAttempt && appState.activeAttempt.status === 'active' ? appState.activeAttempt : null;
    return `<div class="s99-library-view"><section class="s99-intro-card"><div><span class="s99-eyebrow">REALISTIC THREE-PART FLOW</span><h2>Speaking Mock Engine</h2><p>Avval savolni eshit, javobni erkin ayt, keyin o‘z yozuvingni qayta tingla. Part 2 uchun aynan 1 daqiqa tayyorgarlik va 2 daqiqagacha long turn mavjud.</p></div><div class="s99-intro-metrics"><b>11–14</b><small>min target</small><b>3</b><small>parts</small><b>4</b><small>criteria</small></div></section>
      ${active ? `<section class="s99-resume-card"><div><span class="s99-eyebrow">LOCAL PROGRESS SAVED</span><b>${esc(active.title)}</b><p>${esc(active.phase.toUpperCase())} · ${Object.values(active.clips || {}).filter(Boolean).length}/3 audio recordings</p></div><button type="button" class="s99-btn primary" data-s99-resume>Resume attempt →</button></section>` : ''}
      ${voiceSettingsMarkup()}
      <section class="s99-set-section"><div class="s99-card-head"><div><span class="s99-eyebrow">ORIGINAL IELTS-STYLE PRACTICE</span><h3>Choose a mock set</h3></div><span class="s99-muted">8 sets · 120 prompts</span></div><div class="s99-test-list">${bank.tests.map((test, i) => `<article class="s99-test-card"><div class="s99-test-index">${String(i + 1).padStart(2, '0')}</div><div class="s99-test-copy"><h4>${esc(test.title)}</h4><p>${esc(test.focus)}</p><small>8 Part 1 questions · 1 cue card · 6 Part 3 questions</small></div><button type="button" class="s99-btn primary" data-s99-start="${esc(test.id)}">Start mock</button></article>`).join('')}</div></section>
      <section class="s99-history-card"><div class="s99-card-head"><h3>Recent attempts</h3><span class="s99-muted">Saved on this browser</span></div>${historyMarkup()}</section>
      <p class="s99-disclaimer">Bu IELTS Boost tomonidan yozilgan original supplementary practice. Rasmiy IELTS savollari yoki imtihon platformasi emas. Audio brauzer xotirasida saqlanadi; serverga yuborilmaydi. To‘rtta mezon bo‘yicha baho — o‘quvchining reflection’i, rasmiy band prediction emas.</p>
    </div>`;
  }

  function saveClip(item) {
    if (!global.indexedDB) { memoryClips.set(item.id, item); return Promise.resolve('memory'); }
    return openDb().then(db => new Promise((resolve, reject) => {
      let tx;
      try { tx = db.transaction(STORE_NAME, 'readwrite'); tx.objectStore(STORE_NAME).put(item); }
      catch (error) { reject(error); return; }
      tx.oncomplete = () => resolve('indexeddb'); tx.onerror = () => reject(tx.error || new Error('IndexedDB write failed'));
      tx.onabort = () => reject(tx.error || new Error('IndexedDB write aborted'));
    })).catch(error => { console.warn('[Stage99] IndexedDB write failed:', error); memoryClips.set(item.id, item); return 'memory'; });
  }
  function openDb() {
    if (dbPromise) return dbPromise;
    if (!global.indexedDB) return Promise.reject(new Error('IndexedDB unavailable'));
    dbPromise = new Promise((resolve, reject) => {
      const request = global.indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => { const db = request.result; if (!db.objectStoreNames.contains(STORE_NAME)) db.createObjectStore(STORE_NAME, { keyPath: 'id' }); };
      request.onsuccess = () => { const db = request.result; db.onversionchange = () => { try { db.close(); } catch (_) {} dbPromise = null; }; resolve(db); };
      request.onerror = () => reject(request.error || new Error('IndexedDB open failed'));
      request.onblocked = () => reject(new Error('IndexedDB boshqa tabda band.'));
    }).catch(error => { dbPromise = null; throw error; });
    return dbPromise;
  }
  async function getClip(id) {
    if (!id) return null;
    try { const db = await openDb(); return await new Promise((resolve, reject) => { const request = db.transaction(STORE_NAME, 'readonly').objectStore(STORE_NAME).get(id); request.onsuccess = () => resolve(request.result || null); request.onerror = () => reject(request.error); }); }
    catch (_) { return memoryClips.get(id) || null; }
  }
  async function deleteClip(id) {
    if (!id) return false;
    memoryClips.delete(id);
    try { const db = await openDb(); await new Promise((resolve, reject) => { const tx = db.transaction(STORE_NAME, 'readwrite'); tx.objectStore(STORE_NAME).delete(id); tx.oncomplete = resolve; tx.onerror = () => reject(tx.error); tx.onabort = () => reject(tx.error); }); return true; }
    catch (_) { return true; }
  }
  function revokePreview() { if (previewUrl) { try { global.URL.revokeObjectURL(previewUrl); } catch (_) {} previewUrl = null; } }

  function recordingMarkup(part) {
    const attempt = appState.activeAttempt;
    const clip = attempt.clips[part];
    const recordingHere = !!mediaRecorder && recordingPart === part;
    const speechDone = part === 'part2' && !!attempt.part2SpeechCompletedAt;
    const maxLabel = part === 'part2' ? 'Max 2:00 · timer enforced' : 'Max 8:00';
    const startLabel = part === 'part2' ? (attempt.part2SpeechStartedAt ? (clip ? 'Record again · within remaining time' : 'Start recording') : 'Start recording + 2-minute turn') : (clip ? 'Record again' : 'Start recording');
    return `<section class="s99-record-card"><div class="s99-record-head"><div><span class="s99-eyebrow">AUDIO EVIDENCE · LOCAL ONLY</span><h3>${part === 'part1' ? 'Part 1 recording' : part === 'part2' ? 'Part 2 long-turn recording' : 'Part 3 recording'}</h3><p>${clip ? `Saved · ${formatDuration(clip.durationMs)} · ${Math.round(clip.bytes / 1024)} KB · ${esc(clip.storage)}` : `Microphone is optional · ${maxLabel}`}</p></div><span class="s99-record-dot ${recordingHere ? 'is-live' : ''}">${recordingHere ? '● RECORDING' : clip ? 'SAVED' : 'READY'}</span></div>
      <div class="s99-record-actions">${recordingHere ? `<button type="button" class="s99-btn danger" data-s99-action="stop-record">■ Stop & save${part === 'part2' ? ' · finish turn' : ''}</button>` : `<button type="button" class="s99-btn primary" data-s99-action="start-record" data-part="${part}" ${speechDone ? 'disabled' : ''}>● ${startLabel}</button>`}
      ${clip ? `<button type="button" class="s99-btn outline" data-s99-action="play-clip" data-part="${part}">▶ Listen</button><button type="button" class="s99-btn quiet" data-s99-action="download-clip" data-part="${part}">Download audio</button><button type="button" class="s99-btn quiet" data-s99-action="delete-clip" data-part="${part}">Delete</button>` : ''}</div>
      <p class="s99-record-status" data-s99-record-status aria-live="polite">${recordingHere ? 'Recording in progress. Your microphone is active.' : clip ? 'Audio saved in this browser only.' : speechDone ? 'Part 2 speaking timer is complete. Restart the turn to record again.' : 'Recording begins only after you press Start recording and grant microphone permission. Audio stays in this browser; this module does not upload it.'}</p><audio class="s99-audio-player" id="s99-audio-player" controls ${clip ? '' : 'hidden'}></audio></section>`;
  }

  function ensureQuestionTimer(part, index) {
    const attempt = appState?.activeAttempt;
    if (!attempt || !['part1', 'part3'].includes(part)) return null;
    let timer = attempt.questionTimers[part][index];
    if (!timer) {
      const startedAt = now();
      timer = { startedAt, endsAt: startedAt + questionTimeSeconds(part) * 1000, completedAt: null, elapsedMs: null, timedOut: false, runs: 1 };
      attempt.questionTimers[part][index] = timer; persist();
    }
    if (!timer.completedAt && timer.endsAt <= now() && !timer.timedOut) { timer.timedOut = true; persist(); }
    return timer;
  }
  function questionTimerMarkup(part, index) {
    const timer = ensureQuestionTimer(part, index);
    const seconds = questionTimeSeconds(part);
    if (!timer) return '';
    const remaining = Math.max(0, timer.endsAt - now());
    const complete = !!timer.completedAt;
    const expired = timer.timedOut || (!complete && remaining <= 0);
    const label = complete ? `Completed in ${formatDuration(timer.elapsedMs || 0)}` : expired ? 'Suggested time ended · continue when ready' : `${seconds}-second target · does not auto-skip`;
    return `<section class="s99-question-timer ${expired ? 'is-expired' : ''} ${complete ? 'is-complete' : ''}" data-s99-question-timer="${part}" data-index="${index}"><div><span class="s99-eyebrow">QUESTION PACING</span><b>${part === 'part1' ? 'Part 1 response timer' : 'Part 3 discussion timer'}</b><small id="s99-question-status">${label}</small></div><strong class="s99-timer-clock" id="s99-question-clock">${complete ? formatDuration(timer.elapsedMs || 0) : formatDuration(remaining)}</strong>${complete || expired ? `<button type="button" class="s99-btn quiet" data-s99-action="restart-question-timer" data-part="${part}" data-index="${index}">Restart ${seconds}s</button>` : ''}</section>`;
  }
  function completeQuestionTimer(part, index) {
    const timer = appState?.activeAttempt?.questionTimers?.[part]?.[index];
    if (!timer || timer.completedAt) return;
    const at = now(); timer.elapsedMs = clamp(at - timer.startedAt, 0, 10 * 60 * 1000);
    timer.timedOut = timer.timedOut || at >= timer.endsAt; timer.completedAt = at; persist();
  }
  function restartQuestionTimer(part, index) {
    const attempt = appState?.activeAttempt;
    if (!attempt || !['part1', 'part3'].includes(part)) return;
    const prior = attempt.questionTimers[part][index];
    const startedAt = now();
    attempt.questionTimers[part][index] = { startedAt, endsAt: startedAt + questionTimeSeconds(part) * 1000, completedAt: null, elapsedMs: null, timedOut: false, runs: Math.min(99, (prior?.runs || 0) + 1) };
    persist(); renderSession();
  }
  function part2SpeechMarkup(attempt) {
    const started = Number(attempt.part2SpeechStartedAt) || 0;
    const ended = Number(attempt.part2SpeechCompletedAt) || 0;
    const remaining = started && !ended ? Math.max(0, attempt.part2SpeechEndsAt - now()) : 0;
    if (!started || ended) return `<div class="s99-speech-timer ${ended ? 'is-complete' : ''}"><div><span class="s99-eyebrow">PART 2 · SPEAKING TURN</span><b>${ended ? 'Speaking turn finished' : 'Ready for your long turn'}</b><small>${ended ? `Speaking time: ${formatDuration(attempt.part2SpeechElapsedMs || 0)}` : 'Start a timed turn with or without a microphone.'}</small></div><strong id="s99-speech-clock">${ended ? formatDuration(attempt.part2SpeechElapsedMs || 0) : '2:00'}</strong><button type="button" class="s99-btn ${ended ? 'quiet' : 'primary'}" data-s99-action="${ended ? 'restart-speech' : 'start-speech'}">${ended ? 'Restart 2-minute turn' : 'Start 2-minute timer'}</button></div>`;
    return `<div class="s99-speech-timer is-live"><div><span class="s99-eyebrow">PART 2 · SPEAKING TURN</span><b>Speak continuously for up to 2 minutes</b><small id="s99-speech-status">Timer runs independently of microphone recording.</small></div><strong id="s99-speech-clock">${formatDuration(remaining)}</strong><button type="button" class="s99-btn danger" data-s99-action="finish-speech">${mediaRecorder && recordingPart === 'part2' ? 'Finish turn & save audio' : 'Finish speaking turn'}</button></div>`;
  }

  function progressSteps(active) {
    return `<div class="s99-progress-steps"><span class="${active === 'part1' ? 'active' : 'done'}">1 · Interview</span><i></i><span class="${active === 'part2' ? 'active' : (active === 'part3' || active === 'review' ? 'done' : '')}">2 · Long turn</span><i></i><span class="${active === 'part3' ? 'active' : (active === 'review' ? 'done' : '')}">3 · Discussion</span><i></i><span class="${active === 'review' ? 'active' : ''}">Review</span></div>`;
  }
  function attemptHeader(attempt, partTitle, indexLabel) {
    return `<div class="s99-session-head"><div><span class="s99-eyebrow">${esc(attempt.title)}</span><h2>${esc(partTitle)}</h2><p>${esc(indexLabel)}</p></div><button type="button" class="s99-btn quiet" data-s99-action="back-library">Exit to library</button></div>${progressSteps(attempt.phase)}`;
  }
  function renderPart1() {
    const attempt = appState.activeAttempt, test = currentTest(), all = flatPart1(test), index = attempt.part1Index, item = all[index];
    const voice = selectedVoice();
    return `<div class="s99-session-view">${attemptHeader(attempt, 'Part 1 · Interview', `Question ${index + 1} of ${all.length} · approximately 4–5 minutes`)}
      <section class="s99-question-card"><div class="s99-question-meta"><span>TOPIC · ${esc(item.topic)}</span><span>QUESTION ${index + 1}/${all.length}</span></div><h3>${esc(item.question)}</h3><div class="s99-prompt-actions"><button type="button" class="s99-btn outline" data-s99-action="read-current" ${voice ? '' : 'disabled'}>🔊 Hear examiner question</button><span>${voice ? esc(voice.name) + ' · ' + esc(voice.lang) : 'Text-only prompt'}</span></div><div class="s99-question-nav"><button type="button" class="s99-btn quiet" data-s99-action="prev-p1" ${index === 0 ? 'disabled' : ''}>← Previous</button><span>${index + 1} / ${all.length}</span><button type="button" class="s99-btn primary" data-s99-action="next-p1">${index === all.length - 1 ? 'Finish Part 1 →' : 'Next question →'}</button></div></section>
      ${questionTimerMarkup('part1', index)}
      ${recordingMarkup('part1')}
      <label class="s99-field s99-transcript"><span>Optional manual transcript / notes (not automatic speech recognition)</span><textarea rows="4" data-s99-transcript="part1" placeholder="After recording, type a few key phrases or a transcript for review…">${esc(attempt.transcripts.part1)}</textarea></label>
    </div>`;
  }
  function renderPart2() {
    const attempt = appState.activeAttempt, test = currentTest(), card = test.part2;
    const prepRemaining = attempt.part2PrepEndsAt ? Math.max(0, attempt.part2PrepEndsAt - now()) : 0;
    const prepDone = attempt.part2PrepComplete || (attempt.part2PrepEndsAt && prepRemaining <= 0);
    return `<div class="s99-session-view">${attemptHeader(attempt, 'Part 2 · Individual long turn', '60 seconds to prepare · 120 seconds to speak')}
      <section class="s99-cue-card"><div class="s99-question-meta"><span>CUE CARD</span><span>60 SECOND PREPARATION</span></div><h3>${esc(card.title)}</h3><p>You should say:</p><ul>${card.bullets.map(x => `<li>${esc(x)}</li>`).join('')}</ul><p class="s99-cue-followup">${esc(card.followup)}</p>
      <div class="s99-prep-panel">${prepDone ? `<span class="s99-prep-complete">✓ Preparation complete</span><span class="s99-prep-clock" id="s99-prep-clock">01:00</span>` : attempt.part2PrepEndsAt ? `<span class="s99-prep-label">Preparation time remaining</span><strong class="s99-prep-clock" id="s99-prep-clock">${formatDuration(prepRemaining)}</strong>` : `<span class="s99-prep-label">Prepare your ideas and brief notes</span><strong class="s99-prep-clock" id="s99-prep-clock">01:00</strong>`}
      ${!attempt.part2PrepEndsAt && !attempt.part2PrepComplete ? `<button type="button" class="s99-btn primary" data-s99-action="start-prep">Start 60-second preparation</button>` : ''}</div>
      ${prepDone ? part2SpeechMarkup(attempt) : ''}
      <label class="s99-field"><span>Preparation notes · keywords only</span><textarea rows="3" maxlength="5000" data-s99-notes placeholder="Write a short plan, not a memorised script…">${esc(attempt.notes.part2)}</textarea></label>
      <label class="s99-field s99-transcript"><span>Optional manual transcript / notes (not automatic speech recognition)</span><textarea rows="4" data-s99-transcript="part2" placeholder="After speaking, type key phrases or a transcript for review…">${esc(attempt.transcripts.part2)}</textarea></label>
      <p class="s99-cue-hint">The 120-second clock can run with or without microphone access. If you record, the audio automatically stops and saves when the turn ends.</p>
      </section>
      ${prepDone ? recordingMarkup('part2') : `<section class="s99-record-card s99-record-locked"><b>Recording unlocks after the 60-second preparation.</b><p>Use your preparation time to plan a clear beginning, two or three developed points, and a natural ending.</p></section>`}
      <div class="s99-bottom-actions"><button type="button" class="s99-btn quiet" data-s99-action="back-part1">← Back to Part 1</button><button type="button" class="s99-btn primary" data-s99-action="next-part3" ${!prepDone || !attempt.part2SpeechCompletedAt || (mediaRecorder && recordingPart === 'part2') ? 'disabled' : ''}>Continue to Part 3 →</button></div>
    </div>`;
  }

  function renderPart3() {
    const attempt = appState.activeAttempt, test = currentTest(), index = attempt.part3Index, question = test.part3[index], voice = selectedVoice();
    return `<div class="s99-session-view">${attemptHeader(attempt, 'Part 3 · Discussion', `Question ${index + 1} of ${PART3_COUNT} · approximately 4–5 minutes`)}
      <section class="s99-question-card s99-discussion-card"><div class="s99-question-meta"><span>ABSTRACT DISCUSSION</span><span>QUESTION ${index + 1}/${PART3_COUNT}</span></div><h3>${esc(question)}</h3><div class="s99-prompt-actions"><button type="button" class="s99-btn outline" data-s99-action="read-current" ${voice ? '' : 'disabled'}>🔊 Hear examiner question</button><span>${voice ? esc(voice.name) + ' · ' + esc(voice.lang) : 'Text-only prompt'}</span></div><div class="s99-question-nav"><button type="button" class="s99-btn quiet" data-s99-action="prev-p3" ${index === 0 ? 'disabled' : ''}>← Previous</button><span>${index + 1} / ${PART3_COUNT}</span><button type="button" class="s99-btn primary" data-s99-action="next-p3">${index === PART3_COUNT - 1 ? 'Finish Speaking →' : 'Next question →'}</button></div></section>
      ${questionTimerMarkup('part3', index)}
      ${recordingMarkup('part3')}
      <label class="s99-field s99-transcript"><span>Optional manual transcript / notes (not automatic speech recognition)</span><textarea rows="4" data-s99-transcript="part3" placeholder="Note your examples, arguments and language for review…">${esc(attempt.transcripts.part3)}</textarea></label>
    </div>`;
  }
  function criterionMarkup(key, value, readOnly = false) {
    return `<div class="s99-criterion"><div><b>${esc(CRITERION_LABELS[key])}</b><p>${esc(RUBRIC[key])}</p></div><label class="s99-field"><span>Self-reflection · 1–9</span><select data-s99-rating="${key}" ${readOnly ? 'disabled' : ''}><option value="">Choose…</option>${Array.from({ length: 9 }, (_, i) => i + 1).map(n => `<option value="${n}" ${Number(value) === n ? 'selected' : ''}>${n}</option>`).join('')}</select></label></div>`;
  }
  function reviewMarkup(attempt, readOnly = false) {
    const stats = ['part1', 'part2', 'part3'].map(part => ({ part, words: wordStats(attempt.transcripts[part]).wordCount, duration: attempt.clips[part]?.durationMs || 0 }));
    const ratings = attempt.review.ratings || {};
    const scored = CRITERIA.map(k => Number(ratings[k])).filter(n => Number.isInteger(n) && n >= 1 && n <= 9);
    const mean = scored.length === 4 ? (scored.reduce((a, b) => a + b, 0) / 4).toFixed(1) : '—';
    return `<div class="s99-review-view"><div class="s99-review-hero"><span class="s99-eyebrow">EVIDENCE-LED SELF-REFLECTION</span><h2>${esc(attempt.title)}</h2><p>Finished ${esc(safeDate(attempt.completedAt || attempt.startedAt))} · ${Object.values(attempt.clips || {}).filter(Boolean).length}/3 local audio parts saved · Part 2 speaking ${formatDuration(attempt.part2SpeechElapsedMs || 0)}</p><div class="s99-reflection-score"><strong>${mean}</strong><span>reflection average / 9<br/>not an IELTS band score</span></div></div>
      <section class="s99-card s99-review-card"><div class="s99-card-head"><div><span class="s99-eyebrow">FOUR PUBLIC IELTS CRITERIA</span><h3>Review your speaking evidence</h3></div></div><p class="s99-muted">Har bir mezonni tinglagan daliling asosida bahola. Raqamlar faqat shaxsiy kuzatuv uchun; rasmiy examiner natijasi emas.</p>
      ${CRITERIA.map(k => criterionMarkup(k, ratings[k], readOnly)).join('')}
      <label class="s99-field"><span>What went well? · specific evidence</span><textarea rows="3" maxlength="3000" data-s99-strengths ${readOnly ? 'readonly' : ''} placeholder="For example: I gave a clear reason and a relevant example…">${esc(attempt.review.strengths)}</textarea></label>
      <label class="s99-field"><span>Top priorities for the next attempt</span><textarea rows="3" maxlength="3000" data-s99-targets ${readOnly ? 'readonly' : ''} placeholder="For example: develop Part 3 answers further; check subject–verb agreement…">${esc(attempt.review.targets)}</textarea></label>
      ${!readOnly ? `<div class="s99-review-actions"><button type="button" class="s99-btn primary" data-s99-action="save-review">Save review & finish attempt</button><button type="button" class="s99-btn quiet" data-s99-action="back-part3">← Back to Part 3</button></div>` : `<div class="s99-review-actions"><button type="button" class="s99-btn outline" data-s99-action="export-attempt">Export session report</button><button type="button" class="s99-btn quiet" data-s99-action="back-library">Back to library</button></div>`}
      </section><section class="s99-card s99-evidence-card"><div class="s99-card-head"><h3>Speaking evidence</h3><span class="s99-muted">Local browser storage</span></div><audio class="s99-audio-player" id="s99-audio-player" controls hidden preload="metadata"></audio>${stats.map(s => `<div class="s99-evidence-row" data-s99-evidence-part="${s.part}" data-s99-evidence-attempt="${esc(attempt.id)}"><b>${s.part.toUpperCase()}</b><span>${s.words} transcript words</span><span>${s.duration ? formatDuration(s.duration) : 'No audio saved'}</span>${attempt.clips[s.part] ? `<button type="button" class="s99-btn quiet" data-s99-action="play-clip" data-part="${s.part}">▶ Play</button><button type="button" class="s99-btn quiet" data-s99-action="download-clip" data-part="${s.part}">Download</button><button type="button" class="s99-btn quiet" data-s99-action="delete-review-clip" data-part="${s.part}" data-attempt="${esc(attempt.id)}">Delete</button>` : ''}</div>`).join('')}</section>
      <p class="s99-disclaimer">Transcript counts are calculated from text you typed yourself. The platform does not infer spoken words, accent quality or IELTS band. Accent variety is not a weakness when speech is clear.</p>
    </div>`;
  }
  function renderSession() {
    const body = $('#s99-body', overlay); if (!body || !overlay || overlay.hidden) return;
    const attempt = appState.activeAttempt;
    if (!attempt) { renderLibrary(); return; }
    modalView = 'session';
    if (attempt.phase === 'part1') body.innerHTML = renderPart1();
    else if (attempt.phase === 'part2') body.innerHTML = renderPart2();
    else if (attempt.phase === 'part3') body.innerHTML = renderPart3();
    else body.innerHTML = reviewMarkup(attempt, false);
    if (['part1', 'part2', 'part3'].includes(attempt.phase)) startPrepTicker(); else clearPrepTicker();
  }
  function renderLibrary() { const body = $('#s99-body'); if (!body || !overlay || overlay.hidden || !bank) return; clearPrepTicker(); modalView = 'library'; body.innerHTML = libraryMarkup(); }
  function renderHistoryReview(attempt) { if (!attempt) return; reviewRecord = attempt; modalView = 'history-review'; $('#s99-body', overlay).innerHTML = reviewMarkup(attempt, true); }

  function startAttempt(testId) {
    const test = bank.tests.find(x => x.id === testId); if (!test) return;
    if (mediaRecorder) { notify('Avval joriy recording’ni to‘xtat.'); return; }
    if (appState.activeAttempt && appState.activeAttempt.status === 'active') {
      if (typeof global.confirm === 'function' && !global.confirm('Tugallanmagan Speaking attempt o‘rniga yangi mock boshlansinmi? Avvalgi urinish history’ga kirmaydi.')) return;
      const discarded = appState.activeAttempt;
      pruneOldAttempts([discarded]);
    }
    clearPrepTicker(); global.speechSynthesis?.cancel?.();
    appState.activeAttempt = makeAttempt(test); appState.lastTestId = test.id; persist(); renderSession();
  }
  function resumeAttempt() {
    if (!appState.activeAttempt || !currentTest()) { notify('Davom ettiriladigan attempt topilmadi.'); return; }
    if (appState.activeAttempt.phase === 'part2' && appState.activeAttempt.part2PrepEndsAt && appState.activeAttempt.part2PrepEndsAt <= now()) {
      appState.activeAttempt.part2PrepEndsAt = null; appState.activeAttempt.part2PrepComplete = true; persist();
    }
    if (appState.activeAttempt.phase === 'part2' && appState.activeAttempt.part2SpeechStartedAt && !appState.activeAttempt.part2SpeechCompletedAt && appState.activeAttempt.part2SpeechEndsAt <= now()) completePart2Turn(true);
    renderSession();
  }
  function beginPrep() {
    const attempt = appState.activeAttempt; if (!attempt || attempt.phase !== 'part2' || attempt.part2PrepComplete) return;
    attempt.part2PrepEndsAt = now() + PART2_PREP_SECONDS * 1000; persist(); renderSession();
  }
  function clearPrepTicker() { if (prepInterval) global.clearInterval(prepInterval); prepInterval = null; }
  function startPrepTicker() {
    clearPrepTicker(); tickSessionTimers();
    if (!appState?.activeAttempt || !['part1', 'part2', 'part3'].includes(appState.activeAttempt.phase)) return;
    prepInterval = global.setInterval(tickSessionTimers, 200);
  }
  function tickSessionTimers() {
    const attempt = appState?.activeAttempt;
    if (!attempt) { clearPrepTicker(); return; }
    let needsRender = false;
    if (attempt.phase === 'part2' && attempt.part2PrepEndsAt) {
      const prepRemaining = attempt.part2PrepEndsAt - now();
      const prepClock = $('#s99-prep-clock'); if (prepClock) prepClock.textContent = formatDuration(prepRemaining);
      if (prepRemaining <= 0) {
        attempt.part2PrepEndsAt = null; attempt.part2PrepComplete = true; persist();
        needsRender = true; notify('60 soniyalik tayyorgarlik tugadi. Endi 120 soniyalik long turn boshlashing mumkin.');
      }
    }
    if (attempt.phase === 'part1' || attempt.phase === 'part3') {
      const part = attempt.phase, index = part === 'part1' ? attempt.part1Index : attempt.part3Index;
      const timer = attempt.questionTimers[part][index];
      if (timer && !timer.completedAt) {
        const remaining = timer.endsAt - now();
        const clock = $('#s99-question-clock'); if (clock) clock.textContent = formatDuration(remaining);
        if (remaining <= 0 && !timer.timedOut) {
          timer.timedOut = true; persist();
          const status = $('#s99-question-status'); if (status) status.textContent = 'Suggested time ended · continue when ready';
          const card = $('[data-s99-question-timer]'); if (card) card.classList.add('is-expired');
          // Re-render once so the explicit Restart action becomes available immediately.
          needsRender = true;
        }
      }
    }
    if (attempt.phase === 'part2' && attempt.part2SpeechStartedAt && !attempt.part2SpeechCompletedAt) {
      const remaining = attempt.part2SpeechEndsAt - now();
      const clock = $('#s99-speech-clock'); if (clock) clock.textContent = formatDuration(remaining);
      if (remaining <= 0) completePart2Turn(true);
    }
    if (needsRender && modalView === 'session' && overlay && !overlay.hidden) renderSession();
  }
  function startPart2SpeechTimer() {
    const attempt = appState?.activeAttempt;
    if (!attempt || attempt.phase !== 'part2' || !attempt.part2PrepComplete || attempt.part2SpeechCompletedAt) return false;
    if (!attempt.part2SpeechStartedAt) {
      attempt.part2SpeechStartedAt = now();
      attempt.part2SpeechEndsAt = attempt.part2SpeechStartedAt + PART2_SPEAK_SECONDS * 1000;
      attempt.part2SpeechElapsedMs = 0; persist();
    }
    if (!prepInterval) startPrepTicker();
    return true;
  }
  function completePart2Turn(byTimeout = false) {
    const attempt = appState?.activeAttempt;
    if (!attempt || attempt.phase !== 'part2' || !attempt.part2SpeechStartedAt || attempt.part2SpeechCompletedAt) return false;
    const recordingWasActive = !!mediaRecorder && recordingPart === 'part2';
    markPart2TurnCompleted();
    if (recordingWasActive) stopRecording({ completePart2: false });
    else if (modalView === 'session' && overlay && !overlay.hidden) renderSession();
    if (byTimeout && recordingWasActive) notify('Part 2 uchun 2 daqiqalik speaking vaqti tugadi. Recording to‘xtatildi; audio lokal saqlanadi.');
    else if (byTimeout) notify('Part 2 uchun 2 daqiqalik vaqt tugadi. Audio yozuvi faol emas edi; timing va notes saqlandi.');
    else notify(recordingWasActive ? 'Part 2 turn yakunlandi. Audio lokal saqlanadi; endi Part 3 ga o‘tishing mumkin.' : 'Part 2 speaking turn yakunlandi. Endi Part 3 ga o‘tishing mumkin.');
    return true;
  }

  function currentPrompt() {
    const attempt = appState?.activeAttempt, test = currentTest(attempt); if (!attempt || !test) return '';
    if (attempt.phase === 'part1') return flatPart1(test)[attempt.part1Index]?.question || '';
    if (attempt.phase === 'part2') return `${test.part2.title}. ${test.part2.bullets.join('. ')}`;
    if (attempt.phase === 'part3') return test.part3[attempt.part3Index] || '';
    return '';
  }

  async function startRecording(part) {
    const attempt = appState?.activeAttempt;
    if (!attempt || !['part1', 'part2', 'part3'].includes(part) || mediaRecorder) return false;
    if (part === 'part2' && !attempt.part2PrepComplete) { notify('Avval 60 soniyalik tayyorgarlikni tugat.'); return false; }
    if (part === 'part2' && attempt.part2SpeechCompletedAt) { notify('Part 2 turn yakunlangan. Yangi turn boshlash uchun timer’ni qayta ishga tushir.'); return false; }
    if (part === 'part2' && attempt.part2SpeechStartedAt && attempt.part2SpeechEndsAt <= now()) { completePart2Turn(true); return false; }
    if (!global.isSecureContext || !global.navigator?.mediaDevices?.getUserMedia || !global.MediaRecorder) {
      notify('Mikrofon yozuvi uchun HTTPS/localhost va MediaRecorder kerak. Matnli practice baribir ishlaydi.'); return false;
    }
    try {
      // Microphone permission is requested only after an explicit user click.
      mediaStream = await global.navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
      if (appState?.activeAttempt?.id !== attempt.id || attempt.phase !== part) {
        mediaStream.getTracks().forEach(track => track.stop()); mediaStream = null;
        notify('Speaking attempt o‘zgardi. Mikrofon oqimi xavfsizlik uchun yopildi.'); return false;
      }
      if (part === 'part2' && attempt.part2SpeechStartedAt && attempt.part2SpeechEndsAt <= now()) { mediaStream.getTracks().forEach(track => track.stop()); mediaStream = null; completePart2Turn(true); return false; }
      const candidates = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4'];
      const mime = candidates.find(type => global.MediaRecorder.isTypeSupported?.(type));
      mediaRecorder = mime ? new global.MediaRecorder(mediaStream, { mimeType: mime }) : new global.MediaRecorder(mediaStream);
      recordingPart = part; recordingStartedAt = now(); recordChunks = [];
      mediaRecorder.ondataavailable = event => { if (event.data?.size) recordChunks.push(event.data); };
      mediaRecorder.onerror = event => { notify(`Recording error: ${event.error?.message || 'unknown'}`); stopRecording({ completePart2: true }); };
      mediaRecorder.onstop = async () => {
        const recorder = mediaRecorder;
        const type = recorder?.mimeType || recordChunks[0]?.type || 'audio/webm';
        const blob = new Blob(recordChunks, { type });
        const rawDuration = Math.max(0, now() - recordingStartedAt);
        const durationMs = part === 'part2' ? Math.min(PART2_SPEAK_SECONDS * 1000, rawDuration) : rawDuration;
        const id = `s99-clip-${attempt.id}-${part}`;
        if (blob.size > MAX_CLIP_BYTES) {
          notify('Audio 20 MB limitdan oshdi. Qisqaroq yozuv qil yoki qurilma xotirasini tekshir.');
        } else if (blob.size > 0) {
          const item = { id, attemptId: attempt.id, part, mimeType: type, durationMs, createdAt: new Date().toISOString(), blob };
          const storage = await saveClip(item);
          attempt.clips[part] = { id, part, mimeType: type, bytes: blob.size, durationMs, createdAt: item.createdAt, storage };
          persist();
          notify(storage === 'indexeddb' ? `${part.toUpperCase()} audio IndexedDB’da lokal saqlandi.` : `${part.toUpperCase()} audio faqat shu tab sessiyasida saqlandi. IndexedDB mavjud emas.`);
        } else notify('Audio bo‘sh chiqdi. Mikrofon ruxsati va qurilmani tekshir.');
        if (mediaStream) mediaStream.getTracks().forEach(track => track.stop());
        mediaStream = null; mediaRecorder = null; recordingPart = null; recordChunks = [];
        if (overlay && !overlay.hidden && appState?.activeAttempt?.id === attempt.id && modalView === 'session') renderSession();
      };
      mediaRecorder.start(250);
      if (part === 'part2' && !attempt.part2SpeechStartedAt && !startPart2SpeechTimer()) {
        try { mediaRecorder.stop(); } catch (_) {}
        notify('Part 2 speaking timer ishga tushmadi.'); return false;
      }
      const maxMs = part === 'part2' ? Math.max(0, attempt.part2SpeechEndsAt - now()) : 8 * 60 * 1000;
      recordTimer = global.setTimeout(() => part === 'part2' ? completePart2Turn(true) : stopRecording(), maxMs);
      if (overlay && !overlay.hidden) renderSession();
      notify(`${part.toUpperCase()} recording boshlandi. Mikrofon faol.`);
      return true;
    } catch (error) {
      if (mediaStream) mediaStream.getTracks().forEach(track => track.stop());
      mediaStream = null; mediaRecorder = null; recordingPart = null;
      notify(`Mikrofon ishga tushmadi: ${error.message || error}. Browser permission va HTTPS holatini tekshir.`);
      return false;
    }
  }

  function stopRecording(options = {}) {
    const stoppedPart = recordingPart;
    if (stoppedPart === 'part2' && options.completePart2 !== false) markPart2TurnCompleted();
    if (recordTimer) global.clearTimeout(recordTimer); recordTimer = null;
    if (mediaRecorder && mediaRecorder.state !== 'inactive') { try { mediaRecorder.stop(); } catch (error) { console.warn('[Stage99] recorder stop failed:', error); } }
    else if (mediaStream) { mediaStream.getTracks().forEach(track => track.stop()); mediaStream = null; }
    return true;
  }
  function markPart2TurnCompleted() {
    const attempt = appState?.activeAttempt;
    if (!attempt || attempt.phase !== 'part2' || !attempt.part2SpeechStartedAt || attempt.part2SpeechCompletedAt) return false;
    const finishedAt = now();
    attempt.part2SpeechElapsedMs = clamp(finishedAt - attempt.part2SpeechStartedAt, 0, PART2_SPEAK_SECONDS * 1000);
    attempt.part2SpeechCompletedAt = finishedAt; persist();
    return true;
  }
  async function playClip(part) {
    const clip = modalView === 'history-review' ? reviewRecord?.clips?.[part] : appState?.activeAttempt?.clips?.[part];
    if (!clip) { notify('Bu part uchun audio topilmadi.'); return false; }
    const item = await getClip(clip.id);
    if (!item?.blob) { notify('Audio fayli topilmadi. Brauzer ma’lumotlari tozalangan yoki bu boshqa qurilmada yaratilgan bo‘lishi mumkin.'); return false; }
    revokePreview(); previewUrl = global.URL.createObjectURL(item.blob);
    const player = $('#s99-audio-player');
    if (player) { player.src = previewUrl; player.hidden = false; player.load?.(); const result = player.play?.(); if (result?.catch) result.catch(() => notify('Audio ijrosini brauzer blokladi. Play tugmasini bosing.')); }
    return true;
  }
  async function downloadClip(part) {
    const clip = modalView === 'history-review' ? reviewRecord?.clips?.[part] : appState?.activeAttempt?.clips?.[part];
    if (!clip) { notify('Yuklab olinadigan audio topilmadi.'); return false; }
    const item = await getClip(clip.id); if (!item?.blob) { notify('Audio boshqa qurilmada yoki brauzer xotirasi tozalangan.'); return false; }
    const url = global.URL.createObjectURL(item.blob), a = document.createElement('a');
    a.href = url; a.download = `ielts-boost-${clip.id}.${clip.mimeType.includes('mp4') ? 'mp4' : 'webm'}`;
    document.body.appendChild(a); a.click(); a.remove(); global.setTimeout(() => global.URL.revokeObjectURL(url), 1500); return true;
  }
  async function deleteAttemptClip(part) {
    const attempt = appState?.activeAttempt; const clip = attempt?.clips?.[part]; if (!clip) return;
    await deleteClip(clip.id); attempt.clips[part] = null; persist(); renderSession(); notify(`${part.toUpperCase()} audio o‘chirildi.`);
  }

  async function deleteReviewClip(attemptId, part) {
    const attempt = appState?.history?.find(x => x.id === attemptId) || (appState?.activeAttempt?.id === attemptId ? appState.activeAttempt : null);
    if (!attempt || !['part1', 'part2', 'part3'].includes(part) || !attempt.clips?.[part]) return false;
    const clip = attempt.clips[part];
    if (typeof global.confirm === 'function' && !global.confirm(`${part.toUpperCase()} audio yozuvini butunlay o‘chirasanmi?`)) return false;
    await deleteClip(clip.id); attempt.clips[part] = null;
    if (reviewRecord?.id === attemptId) reviewRecord.clips[part] = null;
    persist();
    if (modalView === 'history-review' && reviewRecord?.id === attemptId) renderHistoryReview(reviewRecord);
    else if (modalView === 'session') renderSession();
    notify(`${part.toUpperCase()} audio lokal ombordan o‘chirildi.`);
    return true;
  }

  function finishSpeaking() { if (mediaRecorder) { notify('Avval recording’ni to‘xtatib saqla.'); return; } const attempt = appState.activeAttempt; if (!attempt) return; completeQuestionTimer('part3', attempt.part3Index); attempt.phase = 'review'; persist(); renderSession(); }
  async function pruneOldAttempts(removed) {
    for (const attempt of removed) for (const clip of Object.values(attempt.clips || {})) if (clip?.id) await deleteClip(clip.id);
  }
  async function saveReview() {
    const attempt = appState?.activeAttempt; if (!attempt) return;
    const missing = CRITERIA.filter(key => !Number.isInteger(Number(attempt.review.ratings[key])) || Number(attempt.review.ratings[key]) < 1 || Number(attempt.review.ratings[key]) > 9);
    if (missing.length) { notify(`To‘rtta mezonning barchasiga 1–9 self-reflection qiymatini tanla: ${missing.map(k => CRITERION_LABELS[k]).join(', ')}.`); return; }
    attempt.status = 'complete'; attempt.completedAt = now(); attempt.phase = 'review';
    const completed = clone(attempt); const nextHistory = [...appState.history, completed];
    const removed = nextHistory.length > MAX_HISTORY ? nextHistory.splice(0, nextHistory.length - MAX_HISTORY) : [];
    appState.history = nextHistory; appState.activeAttempt = null; persist();
    reviewRecord = completed; await pruneOldAttempts(removed); renderHistoryReview(completed);
    notify('Speaking mock va self-review saqlandi. Audio fayllar bu brauzerda qoladi.');
  }
  function exportAttempt(attempt) {
    const test = bank.tests.find(x => x.id === attempt.testId);
    const payload = { app: 'IELTS Boost', stage: 99, release: VERSION, exportedAt: new Date().toISOString(), note: 'Original supplementary mock. Self-reflection is not an IELTS band score. Audio blobs are stored separately and are not embedded in this JSON.', attempt, promptSet: test || null };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = global.URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = `ielts-boost-speaking-${attempt.id}.json`; document.body.appendChild(a); a.click(); a.remove(); global.setTimeout(() => global.URL.revokeObjectURL(url), 1500);
  }

  function onClick(event) {
    const target = event.target.closest?.('[data-s99-open],[data-s99-action],[data-s99-start],[data-s99-resume],[data-s99-profile],[data-s99-review-history]'); if (!target) return;
    if (target.hasAttribute('data-s99-open')) { event.preventDefault(); open(); return; }
    if (!overlay || overlay.hidden) return;
    if (target.dataset.s99Start) { startAttempt(target.dataset.s99Start); return; }
    if (target.hasAttribute('data-s99-resume')) { resumeAttempt(); return; }
    if (target.dataset.s99Profile) { setProfile(target.dataset.s99Profile); renderLibrary(); return; }
    if (target.dataset.s99ReviewHistory) { const row = appState.history.find(x => x.id === target.dataset.s99ReviewHistory); if (row) renderHistoryReview(row); return; }
    const action = target.dataset.s99Action;
    if (action === 'close') { close(); return; }
    if (action === 'retry') { bankPromise = null; loadBank().then(renderLibrary).catch(error => notify(error.message)); return; }
    if (action === 'preview-voice') { speak('Good morning. I will ask you a few questions about familiar topics, then invite you to speak about a topic for up to two minutes.'); return; }
    if (action === 'read-current') { speak(currentPrompt()); return; }
    if (action === 'start-record') { startRecording(target.dataset.part); return; }
    if (action === 'stop-record') { stopRecording(); return; }
    if (action === 'play-clip') { playClip(target.dataset.part); return; }
    if (action === 'download-clip') { downloadClip(target.dataset.part); return; }
    if (action === 'delete-clip') { deleteAttemptClip(target.dataset.part); return; }
    if (action === 'delete-review-clip') { deleteReviewClip(target.dataset.attempt, target.dataset.part); return; }
    if (action === 'restart-question-timer') { restartQuestionTimer(target.dataset.part, clamp(target.dataset.index, 0, 7)); return; }
    if (action === 'start-speech') { startPart2SpeechTimer(); renderSession(); return; }
    if (action === 'restart-speech') {
      const current = appState?.activeAttempt;
      if (!current || current.phase !== 'part2' || mediaRecorder) { notify('Avval joriy recording’ni to‘xtat.'); return; }
      current.part2SpeechStartedAt = null; current.part2SpeechEndsAt = null; current.part2SpeechCompletedAt = null; current.part2SpeechElapsedMs = 0;
      startPart2SpeechTimer(); persist(); renderSession(); return;
    }
    if (action === 'finish-speech') { completePart2Turn(false); return; }
    if (action === 'start-prep') { beginPrep(); return; }
    if (action === 'back-library') { if (mediaRecorder) { notify('Recording to‘xtatilmoqda va saqlanmoqda.'); stopRecording(); } global.speechSynthesis?.cancel?.(); renderLibrary(); return; }
    const attempt = appState?.activeAttempt; if (!attempt) return;
    if (action === 'next-p1') {
      completeQuestionTimer('part1', attempt.part1Index);
      if (mediaRecorder && recordingPart === 'part1') { if (attempt.part1Index === PART1_COUNT - 1) { notify('Part 1 recording’ni avval to‘xtat.'); return; } }
      if (attempt.part1Index < PART1_COUNT - 1) attempt.part1Index++;
      else attempt.phase = 'part2';
      global.speechSynthesis?.cancel?.(); persist(); renderSession(); return;
    }
    if (action === 'prev-p1') { completeQuestionTimer('part1', attempt.part1Index); attempt.part1Index = Math.max(0, attempt.part1Index - 1); persist(); renderSession(); return; }
    if (action === 'back-part1') { if (mediaRecorder) { notify('Avval recording’ni to‘xtat.'); return; } attempt.phase = 'part1'; persist(); renderSession(); return; }
    if (action === 'next-part3') {
      if (mediaRecorder) { notify('Avval Part 2 recording’ni to‘xtat.'); return; }
      if (!attempt.part2SpeechCompletedAt) { notify('Avval Part 2 uchun 2 daqiqalik turnni yakunla.'); return; }
      attempt.phase = 'part3'; persist(); renderSession(); return;
    }
    if (action === 'next-p3') {
      completeQuestionTimer('part3', attempt.part3Index);
      if (mediaRecorder && recordingPart === 'part3') { if (attempt.part3Index === PART3_COUNT - 1) { notify('Part 3 recording’ni avval to‘xtat.'); return; } }
      if (attempt.part3Index < PART3_COUNT - 1) attempt.part3Index++;
      else { finishSpeaking(); return; }
      global.speechSynthesis?.cancel?.(); persist(); renderSession(); return;
    }
    if (action === 'prev-p3') { completeQuestionTimer('part3', attempt.part3Index); attempt.part3Index = Math.max(0, attempt.part3Index - 1); persist(); renderSession(); return; }
    if (action === 'back-part3') { attempt.phase = 'part3'; persist(); renderSession(); return; }
    if (action === 'save-review') { saveReview(); return; }
    if (action === 'export-attempt') { if (reviewRecord) exportAttempt(reviewRecord); return; }
  }
  function onInput(event) {
    const target = event.target; const attempt = appState?.activeAttempt; if (!attempt) return;
    if (target.matches?.('[data-s99-transcript]')) { attempt.transcripts[target.dataset.s99Transcript] = safeText(target.value); schedulePersist(); return; }
    if (target.matches?.('[data-s99-notes]')) { attempt.notes.part2 = safeText(target.value, 5000); schedulePersist(); return; }
    if (target.matches?.('[data-s99-strengths]')) { attempt.review.strengths = safeText(target.value, 3000); schedulePersist(); return; }
    if (target.matches?.('[data-s99-targets]')) { attempt.review.targets = safeText(target.value, 3000); schedulePersist(); }
  }
  function onChange(event) {
    const target = event.target;
    if (target.matches?.('[data-s99-voice]')) { if (appState) { appState.preferences.voiceURI = target.value; persist(); renderLibrary(); } return; }
    if (target.matches?.('[data-s99-rate]')) { if (appState) { appState.preferences.speechRate = clamp(target.value, 0.82, 1.12); persist(); } return; }
    if (target.matches?.('[data-s99-rating]')) { const attempt = appState?.activeAttempt; if (attempt) { attempt.review.ratings[target.dataset.s99Rating] = target.value === '' ? null : clamp(target.value, 1, 9); persist(); } return; }
    if (target.matches?.('[data-s99-strengths]')) { if (appState?.activeAttempt) { appState.activeAttempt.review.strengths = safeText(target.value, 3000); persist(); } return; }
    if (target.matches?.('[data-s99-targets]')) { if (appState?.activeAttempt) { appState.activeAttempt.review.targets = safeText(target.value, 3000); persist(); } }
  }
  function onKeydown(event) {
    if (!overlay || overlay.hidden) return;
    if (event.key === 'Escape') { event.preventDefault(); close(); return; }
    if (event.key === 'Tab') {
      const nodes = $$('button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),audio[controls]', overlay).filter(x => x.offsetParent !== null);
      if (!nodes.length) return; const first = nodes[0], last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  }
  function close() {
    if (mediaRecorder) { stopRecording(); notify('Modal yopilyapti; joriy recording saqlash uchun to‘xtatildi.'); }
    global.speechSynthesis?.cancel?.(); clearPrepTicker(); if (persistTimer) { global.clearTimeout(persistTimer); persistTimer = null; persist(); }
    if (overlay) overlay.hidden = true; revokePreview(); if (lastFocus?.focus) lastFocus.focus();
  }
  function onVisibility() { if (document.hidden) { persist(); if (global.speechSynthesis) global.speechSynthesis.cancel(); } }
  function bootObserver() {
    core = getCore(); const host = $('#app');
    if (host && global.MutationObserver) { observer = new global.MutationObserver(() => mountLauncher()); observer.observe(host, { childList: true, subtree: true }); }
    mountLauncher();
  }

  const api = Object.freeze({
    version: VERSION, examModeVersion: STAGE108_VERSION, timings: Object.freeze({ part1QuestionSeconds: PART1_QUESTION_SECONDS, part3QuestionSeconds: PART3_QUESTION_SECONDS, part2PreparationSeconds: PART2_PREP_SECONDS, part2SpeakingSeconds: PART2_SPEAK_SECONDS }), validateBank, normaliseState, normaliseAttempt, normaliseQuestionTimers, wordStats, formatDuration,
    getBank: () => bank, getState: () => clone(appState || freshState()), open, close,
    speak, startRecording, stopRecording, mountLauncher,
    // Stage 109 reads existing locally stored clips through this narrow, read-only bridge.
    // It never receives the MediaRecorder instance or any write/delete access.
    getClipBlob: async id => { const item = await getClip(id); return item?.blob instanceof Blob ? item.blob : null; }
  });
  global.IELTSBoostStage99SpeakingMock = api;
  document.addEventListener('click', onClick);
  document.addEventListener('change', onChange);
  document.addEventListener('input', onInput);
  document.addEventListener('keydown', onKeydown, true);
  document.addEventListener('visibilitychange', onVisibility);
  global.addEventListener('pagehide', () => { persist(); if (mediaRecorder) stopRecording(); global.speechSynthesis?.cancel?.(); revokePreview(); });
  if (global.speechSynthesis?.addEventListener) global.speechSynthesis.addEventListener('voiceschanged', () => { refreshVoices(); if (modalView === 'library' && overlay && !overlay.hidden) renderLibrary(); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootObserver, { once: true }); else bootObserver();
  if (global.setTimeout) global.setTimeout(() => { refreshVoices(); }, 250);
})(window, document);

  });
})(window);
