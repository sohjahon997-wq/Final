/* IELTS Boost Stage 4 · generated factory bundle · group: assessment */
(function (global) {
  'use strict';
  const registry = global.IELTSBoostBundleFactoryRegistry;
  if (!registry || typeof registry.register !== 'function') throw new Error('Stage 4 bundle factory registry missing.');
  registry.register("assets/js/stages/stage103-acl-collocation.js", function stage4Factory_1() {
/* IELTS Boost Stage 103 · Academic Collocation Learning System
 * Pearson ACL content is learner-imported from a lawful personal copy; no full publisher list is bundled.
 * Recognition and use-in-context are persisted separately. FSRS-6 remains the single scheduler.
 */
(function (g, d) {
  'use strict';
  const VERSION = '103.0.0-academic-collocation-lab';
  const CFG_URL = './data/stage103-acl-manifest.json';
  const SEED_URL = './data/stage103-original-practice.json';
  const CORE = g.__IELTS_BOOST_CORE__;
  const $ = (s, root=d) => root.querySelector(s);
  const $$ = (s, root=d) => Array.from(root.querySelectorAll(s));
  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const POS = new Set(['adj','n','v','adv','vpp']);
  const DAY = 86400000;
  let cfg=null, seed=[], ready=false, overlay=null, tab='overview', search='', category='all', selectedId=null;
  let practice=[], practiceIndex=0, practiceResult=null, practiceRated=false, practiceCorrect=0, practiceAnswered=0, statusMessage='', focusBeforeOpen=null;

  function snapshot(){ return CORE?.getStateSnapshot?.() || {}; }
  function root(){
    const raw=snapshot().stage103Acl;
    if(!raw || typeof raw!=='object') return {schema:1,sourceImport:null,entries:[],progress:{},updatedAt:null};
    return {schema:1,sourceImport:raw.sourceImport||null,entries:Array.isArray(raw.entries)?raw.entries:[],progress:raw.progress&&typeof raw.progress==='object'?raw.progress:{},updatedAt:raw.updatedAt||null};
  }
  function mutate(fn){
    if(!CORE?.updateState) throw new Error('Stage 103: canonical local state mavjud emas.');
    CORE.updateState(state=>{
      const cur=state.stage103Acl&&typeof state.stage103Acl==='object'?state.stage103Acl:{schema:1,sourceImport:null,entries:[],progress:{}};
      cur.schema=1;cur.entries=Array.isArray(cur.entries)?cur.entries:[];cur.progress=cur.progress&&typeof cur.progress==='object'?cur.progress:{};
      fn(cur);cur.updatedAt=new Date().toISOString();state.stage103Acl=cur;
    },false);
  }
  function categoryId(pos1,pos2){ return `${String(pos1||'').toLowerCase()}-${String(pos2||'').toLowerCase()}`; }
  function categoryMeta(id){ return cfg?.categories?.find(c=>c.id===id)||{id,label:'Other POS pattern',pos1:'',pos2:'',source_count:0}; }
  function tidy(value){ return String(value??'').trim().replace(/\s+/g,' '); }
  function normaliseEntry(row){
    const id=typeof row.id==='string'&&/^\d+$/.test(row.id.trim())?Number(row.id):Number(row.id);
    const c1=tidy(row.component1), c2=tidy(row.component2), p1=tidy(row.pos1).toLowerCase(), p2=tidy(row.pos2).toLowerCase();
    if(!Number.isInteger(id)||id<1||id>2469) throw new Error('ID 1–2469 oralig‘idagi butun son bo‘lishi kerak.');
    if(!c1||!c2||c1.length>100||c2.length>100) throw new Error(`ID ${id}: component1/component2 bo‘sh yoki 100 belgidan uzun.`);
    if(!POS.has(p1)||!POS.has(p2)) throw new Error(`ID ${id}: POS kodi qo‘llab-quvvatlanmaydi (${p1}/${p2}).`);
    if(!['adj-n','v-n','adv-adj','adv-vpp','n-n','v-adj','v-adv','adv-v'].includes(categoryId(p1,p2))) throw new Error(`ID ${id}: ACL pattern oilasida mavjud bo‘lmagan POS juftligi (${p1}/${p2}).`);
    return {id,prefix:tidy(row.prefix),component1:c1,pos1:p1,component2:c2,pos2:p2,suffix:tidy(row.suffix),category:categoryId(p1,p2)};
  }
  function splitLayoutLine(line){
    const fields=String(line).trim().split(/\s{2,}/).filter(Boolean);
    if(fields.length!==5&&fields.length!==6) return null;
    const head=fields[0].match(/^(\d{1,4})(?:\s+(\([^)]*\)))?$/);
    if(!head) return null;
    const row={id:Number(head[1]),prefix:head[2]||'',component1:fields[1],pos1:fields[2],component2:fields[3],pos2:fields[4],suffix:fields[5]||''};
    if(!POS.has(row.pos1.toLowerCase())||!POS.has(row.pos2.toLowerCase())) return null;
    return row;
  }
  function parseLayoutText(text){
    const rows=[];const lines=String(text||'').split(/\r?\n/);
    for(const line of lines){const row=splitLayoutLine(line);if(row)rows.push(normaliseEntry(row));}
    return rows;
  }
  function parseCSV(text){
    const lines=String(text||'').split(/\r?\n/).filter(x=>x.trim());
    if(!lines.length) return [];
    function parseLine(line){let out=[],v='',quoted=false;for(let i=0;i<line.length;i++){const ch=line[i];if(ch==='"'){if(quoted&&line[i+1]==='"'){v+='"';i++;}else quoted=!quoted;}else if(ch===','&&!quoted){out.push(v.trim());v='';}else v+=ch;}out.push(v.trim());return out;}
    const head=parseLine(lines[0]).map(x=>x.toLowerCase().replace(/[ _-]/g,''));
    const names=['id','prefix','component1','pos1','component2','pos2','suffix'];
    const hasHeader=head.includes('component1')&&head.includes('component2');
    const rows=[];
    for(const line of lines.slice(hasHeader?1:0)){
      const cols=parseLine(line);let row={};
      if(hasHeader){head.forEach((key,i)=>{if(key)row[key]=cols[i]??'';});}
      else names.forEach((key,i)=>row[key]=cols[i]??'');
      rows.push(normaliseEntry(row));
    }
    return rows;
  }
  function parseJSON(text){
    const data=JSON.parse(text);const rows=Array.isArray(data)?data:data?.entries;
    if(!Array.isArray(rows)) throw new Error('JSON ichida entries massivi topilmadi.');
    return rows.map(normaliseEntry);
  }
  function validateEntries(rows){
    const errors=[],seen=new Set();
    if(!Array.isArray(rows)||!rows.length) return {valid:false,complete:false,count:0,errors:['Importda birorta ham collocation topilmadi.']};
    for(const row of rows){if(seen.has(row.id))errors.push(`Takrorlangan ID: ${row.id}`);seen.add(row.id);}
    const missing=[];for(let id=1;id<=2469;id++)if(!seen.has(id))missing.push(id);
    const unexpected=rows.filter(r=>!Number.isInteger(r.id)||r.id<1||r.id>2469).length;
    if(unexpected)errors.push(`${unexpected} ta ID diapazondan tashqarida.`);
    if(seen.size!==rows.length) errors.push('ID takrorlangan; importni to‘liq deb belgilab bo‘lmaydi.');
    let distribution=null;
    if(rows.length===2469&&missing.length===0){distribution={};for(const row of rows)distribution[row.category]=(distribution[row.category]||0)+1;for(const item of cfg?.categories||[]){const actual=distribution[item.id]||0;if(actual!==item.source_count)errors.push(`${item.label}: kutilgan ${item.source_count}, topilgan ${actual}.`);}}
    const complete=rows.length===2469&&missing.length===0&&errors.length===0;
    return {valid:errors.length===0,complete,count:rows.length,missingCount:missing.length,missingPreview:missing.slice(0,12),distribution,errors};
  }
  function posLabel(code){return ({adj:'adjective',n:'noun',v:'verb',adv:'adverb',vpp:'past participle'})[code]||code;}
  function phrase(row){return [row.prefix,row.component1,row.component2,row.suffix].filter(Boolean).join(' ');}
  function progressFor(id){return root().progress[String(id)]||{recognitionCount:0,correctCount:0,incorrectCount:0,applications:[]};}
  function allEntries(){const r=root();return r.entries.length?r.entries:seed.map(x=>({...x,sourceKind:'original-seed'}));}
  function sourceFull(){const r=root();return !!(r.sourceImport?.complete&&r.entries.length===2469);}
  function stats(){
    const r=root(),rows=allEntries(),progress=Object.values(r.progress);const recognised=progress.filter(p=>(p.correctCount||0)>0).length;
    const applied=progress.filter(p=>(p.applications||[]).some(a=>a.learnerConfirmed)).length;
    const mastered=progress.filter(p=>(p.correctCount||0)>0&&(p.applications||[]).some(a=>a.learnerConfirmed)).length;
    const scheduler=g.IELTSBoostStage89FSRS;
    // Count only cards belonging to this Stage 103 namespace, never all Stage 88/89 cards.
    const recognitionCards=rows.filter(x=>!!scheduler?.getCard?.(`acl:${x.id}`)).length;
    const applicationCards=rows.filter(x=>!!scheduler?.getCard?.(`acl:${x.id}:application`)).length;
    const recognitionDue=rows.filter(x=>{const card=scheduler?.getCard?.(`acl:${x.id}`);return !!card&&Number.isFinite(Number(card.dueAt))&&Number(card.dueAt)<=Date.now();}).length;
    const applicationDue=rows.filter(x=>{const card=scheduler?.getCard?.(`acl:${x.id}:application`);return !!card&&Number.isFinite(Number(card.dueAt))&&Number(card.dueAt)<=Date.now();}).length;
    return {available:rows.length,sourceCount:r.entries.length,fullImport:sourceFull(),recognised,applied,evidenceComplete:mastered,due:recognitionDue+applicationDue,recognitionDue,applicationDue,recognitionCards,applicationCards,fsrsCards:recognitionCards+applicationCards};
  }
  function applicationCheck(text,row){
    const clean=s=>tidy(s).toLowerCase().replace(/[^a-z0-9' ]+/g,' ').replace(/\s+/g,' ').trim();
    const body=clean(text).split(' ').filter(Boolean);
    // Parenthesised additions printed inside a Pearson component are optional forms.
    // Match the two lexical components as one contiguous phrase; distant occurrences
    // elsewhere in a sentence must not count as correct collocation use.
    const componentVariants=value=>{
      let variants=[''],cursor=0;
      const re=/\(([^)]+)\)/g;let match;
      while((match=re.exec(String(value||'')))){
        const before=String(value).slice(cursor,match.index);
        variants=variants.map(v=>v+before);
        variants=variants.flatMap(v=>[v,v+' '+match[1]]);
        cursor=re.lastIndex;
      }
      const tail=String(value||'').slice(cursor);variants=variants.map(v=>v+tail);
      const unique=new Map();
      for(const value of variants){const tokens=clean(value).split(' ').filter(Boolean);if(tokens.length)unique.set(tokens.join(' '),tokens);}
      return Array.from(unique.values());
    };
    const aOptions=componentVariants(row.component1),bOptions=componentVariants(row.component2);
    let matchedAt=-1,matchedPhrase=null;
    outer: for(const a of aOptions){for(const b of bOptions){const pattern=a.concat(b);for(let i=0;i<=body.length-pattern.length;i++){if(pattern.every((word,j)=>body[i+j]===word)){matchedAt=i;matchedPhrase=pattern.join(' ');break outer;}}}}
    const enough=body.length>=6,contiguous=matchedAt>=0;
    return {lexicalOrder:contiguous,contiguous,matchedAt,matchedPhrase,wordCount:body.length,enoughWords:enough,ready:contiguous&&enough};
  }
  function promptFor(row,skill){
    if(row.sourceKind==='original-seed') return skill==='speaking'?row.speaking:row.writing;
    const target=`“${phrase(row)}”`;
    const writing={
      'adj-n':`Writing cue: Describe a trend, issue or research finding for which ${target} is accurate. Support the description with a specific detail.`,
      'v-n':`Writing cue: Explain a policy or action that can naturally use ${target}. State its purpose or likely effect.`,
      'adv-adj':`Writing cue: Describe a result or situation that can truthfully be characterised by ${target}. Explain why.`,
      'adv-vpp':`Writing cue: Describe a process, proposal or decision that could accurately be described using ${target}.`,
      'n-n':`Writing cue: Discuss an issue where ${target} is a natural noun phrase. Explain its relevance in context.`,
      'v-adj':`Writing cue: Describe a situation in which ${target} forms a natural verb–adjective pattern. Explain the result.`,
      'v-adv':`Writing cue: Describe an action or pattern that could naturally be expressed using ${target}.`,
      'adv-v':`Writing cue: Explain an effect or action where ${target} is an accurate adverb–verb choice.`
    };
    const speaking={
      'adj-n':`Speaking cue: Give a real example of something that could accurately be described by ${target}. Explain your example.`,
      'v-n':`Speaking cue: Describe a practical action or experience in which someone might ${target}.`,
      'adv-adj':`Speaking cue: Talk about a result or situation that could genuinely be described as ${target}.`,
      'adv-vpp':`Speaking cue: Describe something that has been ${target} and explain how it happened.`,
      'n-n':`Speaking cue: Explain a familiar topic in which ${target} would be a natural noun phrase.`,
      'v-adj':`Speaking cue: Describe a situation where ${target} expresses the result or judgement accurately.`,
      'v-adv':`Speaking cue: Give an example of an action that could be expressed naturally using ${target}.`,
      'adv-v':`Speaking cue: Explain a real effect or action where ${target} is the precise choice.`
    };
    const prompts=skill==='speaking'?speaking:writing;
    return prompts[row.category]||`Use ${target} naturally in an original ${skill==='speaking'?'Speaking response':'Writing sentence'} about a real issue or experience.`;
  }
  function chooseRows(){
    const entries=allEntries().filter(x=>x&&x.component1&&x.component2);if(!entries.length)return [];
    const pool=entries.slice();for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]];}
    return pool.slice(0,Math.min(10,pool.length));
  }
  function buildQuestion(entry){
    const source=allEntries();const distractors=[];for(const x of source){if(x.id===entry.id||x.pos1!==entry.pos1||x.component1.toLowerCase()===entry.component1.toLowerCase())continue;if(!distractors.some(y=>y.component1.toLowerCase()===x.component1.toLowerCase()))distractors.push(x);if(distractors.length>=3)break;}
    const options=[{value:entry.component1,correct:true},...distractors.map(x=>({value:x.component1,correct:false}))];
    for(let i=options.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[options[i],options[j]]=[options[j],options[i]];}
    return {entry,options,prompt:promptFor(entry,'writing')};
  }
  function updateRecognition(entry,correct){
    mutate(r=>{const p=r.progress[String(entry.id)]||(r.progress[String(entry.id)]={recognitionCount:0,correctCount:0,incorrectCount:0,applications:[]});p.recognitionCount=(p.recognitionCount||0)+1;if(correct){p.correctCount=(p.correctCount||0)+1;p.lastRecognisedAt=new Date().toISOString();}else p.incorrectCount=(p.incorrectCount||0)+1;p.lastRecognitionCorrect=!!correct;});
  }
  function grade(entry,level,dimension='recognition'){
    const map={again:1,hard:2,good:3,easy:4};const api=g.IELTSBoostStage89FSRS;
    if(!map[level])throw new Error('Review bahosi noto‘g‘ri.');
    if(!['recognition','application'].includes(dimension))throw new Error('FSRS dimension faqat recognition yoki application bo‘lishi mumkin.');
    if(!api?.review)throw new Error('Mavjud Stage 89 FSRS-6 scheduler topilmadi; ikkinchi scheduler ishga tushirilmadi.');
    const cardId=dimension==='application'?`acl:${entry.id}:application`:`acl:${entry.id}`;
    const study=g.IELTSBoostStage104StudyPlan;const isNew=dimension==='recognition'&&!api.getCard(cardId);
    if(isNew){const gate=study?.canIntroduceNewWord?.(cardId);if(gate&&!gate.allowed)throw new Error(`Bugungi yangi material limiti ${gate.limit} ta. Avval due review’larni bajaring.`);}
    const result=api.review({cardId,rating:map[level],dimension,source:'stage103-acl'});
    if(isNew&&study?.recordNewWordIntroduction)study.recordNewWordIntroduction(cardId,{source:'stage103-acl-recognition'});
    mutate(r=>{const p=r.progress[String(entry.id)]||(r.progress[String(entry.id)]={recognitionCount:0,correctCount:0,incorrectCount:0,applications:[]});if(dimension==='recognition'){p.lastRecognitionFsrsAt=new Date().toISOString();p.lastRecognitionFsrsGrade=level;}else{p.lastApplicationFsrsAt=new Date().toISOString();p.lastApplicationFsrsGrade=level;const latest=(p.applications||[]).slice(-1)[0];if(latest){latest.fsrsGrade=level;latest.fsrsAt=new Date().toISOString();}}});
    return result;
  }
  function saveApplication(entry,text,skill,confirmed){
    const check=applicationCheck(text,entry);if(!check.ready)throw new Error('Gapda collocation komponentlari to‘g‘ri tartibda ko‘rinmadi yoki gap juda qisqa. Avval gapni qayta yoz.');
    if(!confirmed)throw new Error('Grammatika, ma’no va original kontekstni o‘zing tekshirganingni tasdiqla.');
    if(tidy(text).length>1200)throw new Error('Gap 1,200 belgidan oshmasligi kerak.');
    const saved={id:`ACLAPP-${entry.id}-${Date.now()}`,text:tidy(text),skill,at:new Date().toISOString(),learnerConfirmed:true,lexicalOrderMatched:true,verification:'learner-self-check-not-independent-assessment',fsrsGrade:null,fsrsAt:null};
    mutate(r=>{const p=r.progress[String(entry.id)]||(r.progress[String(entry.id)]={recognitionCount:0,correctCount:0,incorrectCount:0,applications:[]});p.applications=Array.isArray(p.applications)?p.applications:[];p.applications.push(saved);});
    return {...check,savedId:saved.id};
  }
  function filteredEntries(){
    const q=search.toLowerCase().trim();return allEntries().filter(x=>(category==='all'||x.category===category)&&(!q||[x.component1,x.component2,x.prefix,x.suffix,phrase(x),x.theme].some(v=>String(v||'').toLowerCase().includes(q))));
  }
  function close(){if(overlay&&!overlay.hidden){overlay.hidden=true;const prior=focusBeforeOpen;focusBeforeOpen=null;prior?.focus?.();}}
  function open(){if(!ready)throw new Error('Stage 103 hali ishga tushmagan.');focusBeforeOpen=d.activeElement;if(!overlay){overlay=d.createElement('div');overlay.id='s103-overlay';overlay.className='s103-overlay';overlay.innerHTML=`<section class="s103-dialog" role="dialog" aria-modal="true" aria-labelledby="s103-title"><header class="s103-head"><div><span class="s103-eyebrow">IELTS BOOST · STAGE 103</span><h1 id="s103-title">Academic Collocation Lab</h1><p>Recognise it. Choose it. Use it naturally.</p></div><button type="button" id="s103-head-close" data-s103-close aria-label="Close Stage 103">×</button></header><div id="s103-body"></div></section>`;d.body.appendChild(overlay);}overlay.hidden=false;render();$('#s103-head-close',overlay)?.focus?.();}
  function renderOverview(){const s=stats(),m=root().sourceImport;return `<section class="s103-hero"><div><span class="s103-eyebrow">PEARSON ACADEMIC COLLOCATION LIST · SOURCE-AWARE PRACTICE</span><h2>Collocationni yodlamang — gapda ishlating.</h2><p>Academic collocationlar Writing va Speaking’da tabiiy, aniq ifoda tanlashga yordam beradi. Tanish va real gapda qo‘llash alohida kuzatiladi.</p><div class="s103-tags"><span>8 pattern families</span><span>84-day study context</span><span>Local-first progress</span></div></div><div class="s103-hero-kpi"><strong>${s.fullImport?'2,469':'2,469 target'}</strong><span>${s.fullImport?'Full source imported':'Pearson source target'}</span><small>${s.sourceCount.toLocaleString()} imported records</small></div></section>
    <div class="s103-stats"><article><strong>${s.recognised}</strong><span>Recognised</span><small>Tanish dalili bor</small></article><article><strong>${s.applied}</strong><span>Applied</span><small>Gapda qo‘llagan</small></article><article><strong>${s.evidenceComplete}</strong><span>Evidence complete</span><small>Recognition + self-reviewed use</small></article><article><strong>${s.due}</strong><span>Due reviews</span><small>FSRS-6 queue</small></article></div>
    <div class="s103-source-state ${s.fullImport?'is-full':'is-pending'}"><b>${s.fullImport?'To‘liq ACL import tekshirildi':'To‘liq ACL hali import qilinmagan'}</b><p>${m?`Oxirgi import: ${esc(m.fileName||'local source')} · ${Number(m.count||0).toLocaleString()} yozuv · ${m.complete?'1–2469 uzluksiz ID tekshiruvi PASS':'qisman import; to‘liq ACL sifatida belgilanmaydi'}`:'Pearson ACL PDF’ni o‘zingning qonuniy nusxangdan layout-text, CSV yoki Stage 103 JSON formatida import qil. To‘liq publisher ro‘yxati public ZIP’ga ko‘chirilmagan.'}</p><button class="s103-primary" data-s103-tab="import">ACL manbasini import qilish →</button></div>
    <div class="s103-patterns"><div class="s103-section-head"><h3>ACL pattern distribution</h3><span>Source aggregate counts</span></div>${cfg.categories.map(c=>`<div class="s103-bar-row"><div><b>${esc(c.label)}</b><span>${Number(c.source_count).toLocaleString()} · ${(c.source_count/2469*100).toFixed(1)}%</span></div><i><em style="width:${(c.source_count/1773*100).toFixed(2)}%"></em></i></div>`).join('')}</div>
    <p class="s103-note">Source note: The Academic Collocation List is a Pearson PTE Academic resource based on PICAE; it is supplementary academic-English support, not an official IELTS list or IELTS band predictor.</p>`;}
  function renderLearn(){const rows=filteredEntries().slice(0,120);return `<section class="s103-panel"><div class="s103-section-head"><div><span class="s103-eyebrow">COLLOCATION LIBRARY</span><h2>Find a pattern and study its form</h2></div><span class="s103-count">${filteredEntries().length.toLocaleString()} matches</span></div><div class="s103-filters"><label>Search<input type="search" id="s103-search" value="${esc(search)}" placeholder="Search component or phrase…"></label><label>Pattern<select id="s103-category"><option value="all">All patterns</option>${cfg.categories.map(c=>`<option value="${c.id}" ${category===c.id?'selected':''}>${esc(c.label)}</option>`).join('')}</select></label></div><div class="s103-entry-list">${rows.map(entryCard).join('')||'<p class="s103-empty">Hech qanday yozuv topilmadi. To‘liq Pearson ACL uchun import kerak bo‘lishi mumkin.</p>'}</div>${filteredEntries().length>120?'<p class="s103-note">Birinchi 120 natija ko‘rsatildi. Qidiruv orqali ro‘yxatni toraytir.</p>':''}</section>`;}
  function entryCard(row){const m=categoryMeta(row.category),p=progressFor(row.id),apps=(p.applications||[]).length,rec=g.IELTSBoostStage89FSRS?.getCard?.(`acl:${row.id}`),app=g.IELTSBoostStage89FSRS?.getCard?.(`acl:${row.id}:application`);return `<article class="s103-entry"><div class="s103-entry-top"><span>${esc(m.label)}</span><small>${row.sourceKind==='original-seed'?'IELTS Boost original seed':`ACL ID ${row.id}`}</small></div><h3>${esc(phrase(row))}</h3><p class="s103-pos">${esc(posLabel(row.pos1))} + ${esc(posLabel(row.pos2))}${row.prefix?` · prefix/frame ${esc(row.prefix)}`:''}${row.suffix?` · suffix/frame ${esc(row.suffix)}`:''}</p><div class="s103-entry-status"><span>Recognition: ${p.correctCount||0} correct</span><span>Applications: ${apps}</span><span>Tanish FSRS: ${rec?esc(rec.state):'—'}</span><span>Qo‘llash FSRS: ${app?esc(app.state):'—'}</span></div><div class="s103-actions"><button data-s103-apply="${esc(row.id)}">Write / Speak use</button><button data-s103-study="${esc(row.id)}">Review</button></div></article>`;}
  function renderPractice(){
    if(!practice.length)return `<section class="s103-panel"><span class="s103-eyebrow">RECOGNITION PRACTICE</span><h2>Choose the correct collocation component</h2><p>Quiz savollari ${sourceFull()?'import qilingan ACL':'original starter pack'} yozuvlaridan tuziladi. To‘liq ACL uchun Import bo‘limidan 2,469 yozuvni yukla.</p><button class="s103-primary" data-s103-start-practice>Start practice · 10 questions</button></section>`;
    if(practiceIndex>=practice.length)return `<section class="s103-panel s103-result"><span class="s103-eyebrow">SESSION COMPLETE</span><h2>${practiceCorrect}/${practiceAnswered} correct</h2><p>Bu recognition natijasi. Collocation’ni haqiqiy mastery deb hisoblash uchun Apply bo‘limida o‘z gapingni ham yozishing kerak.</p><button class="s103-primary" data-s103-restart>New practice session</button><button data-s103-tab="apply">Go to application →</button></section>`;
    const q=practice[practiceIndex];return `<section class="s103-panel s103-question"><div class="s103-section-head"><div><span class="s103-eyebrow">QUESTION ${practiceIndex+1} / ${practice.length}</span><h2>Complete the academic expression</h2></div><span class="s103-count">${practiceCorrect} correct</span></div><p class="s103-context">${esc(q.prompt)}</p><p class="s103-instruction">Qaysi component1 bu kontekstda component2 bilan to‘g‘ri birikadi?</p><div class="s103-options">${q.options.map((o,i)=>`<button class="s103-option" data-s103-option="${i}" ${practiceResult?'disabled':''}>${String.fromCharCode(65+i)}. ${esc(o.value)}</button>`).join('')}</div>${practiceResult?`<div class="s103-feedback ${practiceResult.correct?'good':'bad'}"><b>${practiceResult.correct?'To‘g‘ri tanlov':'Bu javob mos kelmadi'}</b><p>Target expression: <strong>${esc(phrase(q.entry))}</strong></p><p>Category: ${esc(categoryMeta(q.entry.category).label)}. Bu topshiriq collocation recognition’ni tekshiradi, sentence appropriacy’ni emas.</p><div class="s103-rating"><span>FSRS-6 recall rating:</span>${['again','hard','good','easy'].map(x=>`<button data-s103-grade="${x}" data-s103-id="${esc(q.entry.id)}" ${practiceRated?'disabled':''}>${x[0].toUpperCase()+x.slice(1)}</button>`).join('')}</div><button class="s103-primary" data-s103-next>Next question →</button><button data-s103-apply="${esc(q.entry.id)}">Use it in my own sentence →</button></div>`:''}</section>`;
  }
  function renderApply(){const rows=allEntries().filter(x=>selectedId===null?false:String(x.id)===String(selectedId));const row=rows[0]||allEntries()[0];if(!row)return `<section class="s103-panel"><h2>Application practice</h2><p>Avval library’dan collocation tanla.</p><button data-s103-tab="learn">Open library →</button></section>`;return renderApplyFor(row);}
  function renderApplyFor(row){const p=progressFor(row.id),apps=(p.applications||[]).slice(-3).reverse(),latest=(p.applications||[]).slice(-1)[0],appCard=g.IELTSBoostStage89FSRS?.getCard?.(`acl:${row.id}:application`);return `<section class="s103-panel"><div class="s103-section-head"><div><span class="s103-eyebrow">ACTIVE APPLICATION</span><h2>Use it in an original context</h2></div><span class="s103-count">${esc(categoryMeta(row.category).label)}</span></div><div class="s103-focus-entry"><small>Target collocation</small><strong>${esc(phrase(row))}</strong><span>${esc(posLabel(row.pos1))} + ${esc(posLabel(row.pos2))}</span></div><label class="s103-block-label">Skill context<select id="s103-skill"><option value="writing">IELTS Writing</option><option value="speaking">IELTS Speaking</option></select></label><div class="s103-prompt-box"><b>Original context cue</b><p id="s103-prompt-text">${esc(promptFor(row,'writing'))}</p></div><label class="s103-block-label">Your own sentence<textarea id="s103-sentence" rows="4" placeholder="Write your own complete sentence. Do not copy a dictionary or source example."></textarea></label><div class="s103-selfcheck"><b>Before saving, review:</b><label><input type="checkbox" id="s103-confirm-meaning"> The collocation expresses the meaning I intend.</label><label><input type="checkbox" id="s103-confirm-grammar"> Its grammar and word order fit my sentence.</label><label><input type="checkbox" id="s103-confirm-original"> This is my own original context.</label></div><button class="s103-primary" data-s103-save-application="${esc(row.id)}">Check phrase & save application evidence</button><div id="s103-apply-feedback" aria-live="polite"></div>${latest?`<div class="s103-rating"><span>Qo‘llashni FSRS-6 bilan rejalashtir: latest saved use</span>${['again','hard','good','easy'].map(x=>`<button data-s103-app-grade="${x}" data-s103-id="${esc(row.id)}">${x[0].toUpperCase()+x.slice(1)}</button>`).join('')}<small>${appCard?`Qo‘llash kartasi: ${esc(appCard.state)} · ${esc(appCard.lastGrade||'—')}`:'Qo‘llash uchun hali FSRS bahosi yo‘q'}</small></div>`:''}${apps.length?`<div class="s103-application-history"><h3>Recent applications</h3>${apps.map(a=>`<article><span>${esc(a.skill)} · ${new Date(a.at).toLocaleDateString()}</span><p>${esc(a.text)}</p><small>Learner self-check · not independently assessed${a.fsrsGrade?` · FSRS ${esc(a.fsrsGrade)}`:''}</small></article>`).join('')}</div>`:''}<p class="s103-note">Automatic check only confirms that both components appear in the right order and the sentence is long enough. It does not prove semantic or grammatical correctness; that remains a learner/teacher review. FSRS rating is a review schedule response, not a correctness score.</p></section>`;}
  function renderImport(){const s=stats(),m=root().sourceImport;return `<section class="s103-panel"><span class="s103-eyebrow">PERSONAL SOURCE IMPORT</span><h2>Import your own Pearson ACL copy</h2><p>Full publisher list public ZIP ichiga joylanmagan. O‘zingdagi qonuniy nusxadan ma’lumotni local import qilishing mumkin; hech narsa serverga yuborilmaydi.</p><div class="s103-import-guidance"><b>Supported:</b><span>1) Layout-preserved .txt exported from your PDF (PDF itself is not accepted directly)</span><span>2) CSV: id,prefix,component1,pos1,component2,pos2,suffix</span><span>3) JSON: {"format":"IELTSBoost.ACLImport","entries":[…]}</span></div><label class="s103-file-label">Choose local .txt, .csv or .json<input type="file" id="s103-import-file" accept=".txt,.csv,.json,text/plain,text/csv,application/json"></label><div class="s103-import-status" id="s103-import-status" aria-live="polite">${m?`Last import: ${Number(m.count||0).toLocaleString()} entries · ${m.complete?'complete':'partial'}`:'No source list imported yet.'}</div><div class="s103-import-actions"><button data-s103-template>Download CSV template</button><button data-s103-clear-import ${root().entries.length?'':'disabled'}>Remove imported source list</button></div><div class="s103-callout"><b>Full-source acceptance:</b> exactly 2,469 valid entries, unique IDs, continuous sequence 1–2469, supported POS codes and no parser errors. Partial imports are usable for testing but never shown as complete ACL.</div><p class="s103-note">Parenthetical additions are preserved separately. Component spelling and POS labels are not silently corrected. Always check the imported data against your own copy of the source PDF.</p></section>`;}
  function renderProgress(){const s=stats(),r=root(),list=Object.entries(r.progress).map(([id,p])=>({id,p,entry:allEntries().find(x=>String(x.id)===String(id))})).filter(x=>x.entry).sort((a,b)=>(b.p.correctCount||0)-(a.p.correctCount||0)).slice(0,30);return `<section class="s103-panel"><span class="s103-eyebrow">EVIDENCE, NOT STREAKS</span><h2>Your collocation development</h2><div class="s103-progress-grid"><article><b>${s.recognised}</b><span>Recognised</span></article><article><b>${s.applied}</b><span>Applied with learner confirmation</span></article><article><b>${s.mastered}</b><span>Both recognition + application</span></article><article><b>${s.fsrsCards}</b><span>Cards in shared FSRS-6</span></article></div><div class="s103-application-history"><h3>Recent evidence</h3>${list.map(x=>`<article><b>${esc(phrase(x.entry))}</b><span>${x.p.correctCount||0} correct recognition · ${(x.p.applications||[]).length} saved applications</span></article>`).join('')||'<p>Hozircha practice evidence yo‘q.</p>'}</div><p class="s103-note">“Evidence complete” mustaqil examiner hukmi emas. U kamida bitta to‘g‘ri recognition va o‘quvchining o‘zi tasdiqlagan kamida bitta application saqlanganini bildiradi; gapning semantik/grammatik to‘g‘riligini faqat bu avtomatik tekshiruv isbotlamaydi.</p></section>`;}
  function render(){const body=$('#s103-body',overlay);if(!body)return;const s=stats();body.innerHTML=`<nav class="s103-tabs" aria-label="Stage 103 sections">${[['overview','Overview'],['learn','Library'],['practice','Practise'],['apply','Apply'],['import','Import'],['progress','Progress']].map(([id,label])=>`<button data-s103-tab="${id}" class="${tab===id?'active':''}" ${id==='learn'&&s.available===0?'disabled':''}>${label}</button>`).join('')}</nav>${tab==='overview'?renderOverview():tab==='learn'?renderLearn():tab==='practice'?renderPractice():tab==='apply'?renderApply():tab==='import'?renderImport():renderProgress()}${statusMessage?`<p class="s103-live" role="status">${esc(statusMessage)}</p>`:''}`;}
  async function importFile(file){
    if(file.size>5*1024*1024)throw new Error('Import fayli 5 MB limitdan oshdi.');
    const ext=(file.name.split('.').pop()||'').toLowerCase();const text=await file.text();let rows;
    if(ext==='json')rows=parseJSON(text);else if(ext==='csv')rows=parseCSV(text);else if(ext==='txt')rows=parseLayoutText(text);else throw new Error('Faqat TXT, CSV yoki JSON format qo‘llanadi.');
    const validation=validateEntries(rows);if(!validation.valid)throw new Error(validation.errors.join(' '));
    const sorted=rows.slice().sort((a,b)=>a.id-b.id);
    const fingerprint=await digest(text);
    mutate(r=>{r.entries=sorted;r.sourceImport={fileName:file.name,count:sorted.length,complete:validation.complete,missingCount:validation.missingCount||0,importedAt:new Date().toISOString(),sha256:fingerprint,format:ext,source:'user-supplied personal Pearson ACL copy',validation:'IDs/shape/POS checked locally'};});
    practice=[];practiceIndex=0;practiceResult=null;search='';category='all';
    return validation;
  }
  async function digest(text){try{if(!g.crypto?.subtle)return null;const bytes=new TextEncoder().encode(text);const hash=await g.crypto.subtle.digest('SHA-256',bytes);return Array.from(new Uint8Array(hash)).map(x=>x.toString(16).padStart(2,'0')).join('');}catch(_){return null;}}
  function download(name,content,type){const blob=new Blob([content],{type}),url=URL.createObjectURL(blob),a=d.createElement('a');a.href=url;a.download=name;d.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url);}
  function action(event){const target=event.target;const closeBtn=target.closest?.('[data-s103-close]');if(closeBtn){close();return;}
    const tabBtn=target.closest?.('[data-s103-tab]');if(tabBtn){tab=tabBtn.dataset.s103Tab;statusMessage='';render();return;}
    if(target.closest?.('[data-s103-open]')){open();return;}
    if(target.closest?.('[data-s103-start-practice]')||target.closest?.('[data-s103-restart]')){practice=chooseRows().map(buildQuestion);practiceIndex=0;practiceResult=null;practiceRated=false;practiceCorrect=0;practiceAnswered=0;tab='practice';render();return;}
    const option=target.closest?.('[data-s103-option]');if(option&&!practiceResult){const q=practice[practiceIndex];const selected=q.options[Number(option.dataset.s103Option)];const correct=!!selected?.correct;practiceResult={correct,selected:selected?.value};practiceAnswered++;if(correct)practiceCorrect++;updateRecognition(q.entry,correct);render();return;}
    const next=target.closest?.('[data-s103-next]');if(next){practiceIndex++;practiceResult=null;practiceRated=false;render();return;}
    const apply=target.closest?.('[data-s103-apply]');if(apply){selectedId=apply.dataset.s103Apply;tab='apply';render();return;}
    const study=target.closest?.('[data-s103-study]');if(study){selectedId=study.dataset.s103Study;tab='apply';render();return;}
    const rate=target.closest?.('[data-s103-grade]');if(rate){const id=rate.dataset.s103Id,entry=allEntries().find(x=>String(x.id)===String(id));if(!entry)return;try{if(practiceRated)return;grade(entry,rate.dataset.s103Grade);practiceRated=true;statusMessage=`${rate.dataset.s103Grade} · FSRS-6 review saqlandi.`;render();}catch(e){statusMessage=e.message;render();}return;}
    const appRate=target.closest?.('[data-s103-app-grade]');if(appRate){const id=appRate.dataset.s103Id,entry=allEntries().find(x=>String(x.id)===String(id));if(!entry||!(progressFor(id).applications||[]).length)return;try{grade(entry,appRate.dataset.s103AppGrade,'application');statusMessage=`Qo‘llash review’i ${appRate.dataset.s103AppGrade} sifatida saqlandi.`;render();}catch(e){statusMessage=e.message;render();}return;}
    const save=target.closest?.('[data-s103-save-application]');if(save){const id=save.dataset.s103SaveApplication,entry=allEntries().find(x=>String(x.id)===String(id));if(!entry)return;const text=$('#s103-sentence',overlay)?.value||'',skill=$('#s103-skill',overlay)?.value||'writing',confirmed=['#s103-confirm-meaning','#s103-confirm-grammar','#s103-confirm-original'].every(sel=>$(sel,overlay)?.checked);const check=applicationCheck(text,entry);const feedback=$('#s103-apply-feedback',overlay);if(tidy(text).length>1200){if(feedback)feedback.innerHTML='<div class="s103-feedback bad">Matn 1,200 belgidan oshmasligi kerak. Faqat bitta aniq, to‘liq gap yoz.</div>';return;}if(!check.ready){if(feedback)feedback.innerHTML=`<div class="s103-feedback bad">Ikki komponent to‘g‘ri tartibda topilmadi yoki kamida 6 ta so‘z kerak. Hozirgi matn: ${check.wordCount} so‘z.</div>`;return;}if(!confirmed){if(feedback)feedback.innerHTML='<div class="s103-feedback bad">Uchala self-review bandini ham tekshir va tasdiqla.</div>';return;}saveApplication(entry,text,skill,true);statusMessage='Application evidence lokal ravishda saqlandi. Endi Qo‘llash uchun alohida Again/Hard/Good/Easy bahosini ber.';render();return;}
    if(target.closest?.('[data-s103-template]')){download('stage103-acl-import-template.csv','id,prefix,component1,pos1,component2,pos2,suffix\n1,,first_component,adj,second_component,n,\n','text/csv;charset=utf-8');return;}
    if(target.closest?.('[data-s103-clear-import]')){const ok=g.confirm?g.confirm('Import qilingan ACL source rows olib tashlanadi. Recognition/application progress va FSRS history saqlanadi. Davom etilsinmi?'):false;if(!ok)return;mutate(r=>{r.entries=[];r.sourceImport=null;});statusMessage='Import qilingan source list olib tashlandi; learner progress va FSRS history saqlandi.';render();return;}
  }
  async function change(event){if(event.target?.id==='s103-skill'){const row=allEntries().find(x=>String(x.id)===String(selectedId))||allEntries()[0];const cue=$('#s103-prompt-text',overlay);if(cue&&row)cue.textContent=promptFor(row,event.target.value);return;}if(event.target?.id==='s103-import-file'){const file=event.target.files?.[0];if(!file)return;const box=$('#s103-import-status',overlay);if(box)box.textContent='Fayl tekshirilmoqda…';try{const result=await importFile(file);statusMessage=`Import tekshirildi: ${result.count} yozuv. ${result.complete?'1–2469 complete ACL':'Qisman import'}; progress eski holida saqlandi.`;render();}catch(e){if(box)box.textContent=`Import xatosi: ${e.message}`;statusMessage='Import muvaffaqiyatsiz tugadi. Oldingi dataset va progress saqlab qolindi.';}}else if(event.target?.id==='s103-category'){category=event.target.value;render();}}
  function input(event){if(event.target?.id==='s103-search'){search=event.target.value;const pos=event.target.selectionStart;render();const node=$('#s103-search',overlay);if(node){node.focus();node.setSelectionRange(pos,pos);}}}
  async function init(){if(ready)return info();if(!CORE?.getStateSnapshot||!CORE?.updateState)throw new Error('Stage 103 canonical local state API kerak.');const [cr,sr]=await Promise.all([fetch(CFG_URL,{cache:'no-cache',credentials:'same-origin'}),fetch(SEED_URL,{cache:'no-cache',credentials:'same-origin'})]);if(!cr.ok||!sr.ok)throw new Error('Stage 103 data manifest yoki original seed yuklanmadi.');cfg=await cr.json();const pack=await sr.json();if(cfg.stage!==103||cfg.release!==VERSION||cfg.source.expected_entries!==2469||cfg.categories.reduce((n,c)=>n+c.source_count,0)!==2469||pack.stage!==103||!Array.isArray(pack.entries)||pack.entries.length<12)throw new Error('Stage 103 manifest/data integrity tekshiruvi o‘tmadi.');seed=pack.entries.map(x=>({...x,sourceKind:'original-seed'}));document.addEventListener('click',action,true);document.addEventListener('change',change);document.addEventListener('input',input);document.addEventListener('keydown',e=>{if(e.key==='Escape'){close();return;}if(e.key==='Tab'&&overlay&&!overlay.hidden){const items=$$('[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])',overlay).filter(x=>x.offsetParent!==null);if(!items.length)return;const first=items[0],last=items[items.length-1];if(e.shiftKey&&d.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&d.activeElement===last){e.preventDefault();first.focus();}}});ready=true;return info();}
  function getEntryById(id){const row=allEntries().find(x=>String(x.id)===String(id));return row?JSON.parse(JSON.stringify(row)):null;}
  function getProgressFor(id){return JSON.parse(JSON.stringify(progressFor(id)));}
  function info(){const s=stats();return {ready,version:VERSION,expectedEntries:cfg?.source.expected_entries||0,sourceImported:s.sourceCount,fullImport:s.fullImport,categories:cfg?.categories.length||0,starterEntries:seed.length,recognised:s.recognised,applied:s.applied,evidenceComplete:s.evidenceComplete,scheduler:'single-stage89-fsrs6-stage104-policy',localOnly:true};}
  g.IELTSBoostStage103ACL=Object.freeze({version:VERSION,init,info,open,close,stats,allEntries,getEntryById,getProgressFor,parseLayoutText,parseCSV,parseJSON,validateEntries,applicationCheck,buildQuestion,grade,saveApplication});
})(window,document);

  });
  registry.register("assets/js/stages/stage104-fsrs-study-plan.js", function stage4Factory_2() {
/* IELTS Boost Stage 104 · non-destructive FSRS-6 retention and 84-day exam plan.
 * This is a policy/migration layer around the single Stage 89 scheduler, not a second scheduler.
 */
(function (g) {
  'use strict';
  const VERSION='104.0.0-fsrs6-study-plan';
  const CFG_URL='./data/stage104-fsrs-study-plan.json';
  const CORE=g.__IELTS_BOOST_CORE__;
  const FSRS=()=>g.IELTSBoostStage89FSRS;
  const DAY=86400000;
  let cfg=null,ready=false,initPromise=null;
  const clone=value=>JSON.parse(JSON.stringify(value));
  const validDateOnly=value=>{
    if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value))return false;
    const [y,m,d]=value.split('-').map(Number);
    const parsed=new Date(Date.UTC(y,m-1,d));
    return parsed.getUTCFullYear()===y&&parsed.getUTCMonth()===m-1&&parsed.getUTCDate()===d;
  };
  const dateKey=value=>{
    const d=value instanceof Date?value:new Date(value);
    return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  };
  const utcDay=value=>{
    if(!validDateOnly(value))return NaN;
    const [y,m,d]=value.split('-').map(Number);return Math.floor(Date.UTC(y,m-1,d)/DAY);
  };
  function root(){
    const state=CORE?.getStateSnapshot?.()||{};
    const raw=state.stage104StudyPlan&&typeof state.stage104StudyPlan==='object'?state.stage104StudyPlan:{};
    return {...raw,schema:1,examDate:validDateOnly(raw.examDate)?raw.examDate:null,defaultDesiredRetention:0.9,createdAt:raw.createdAt||new Date().toISOString()};
  }
  function persist(mutator){
    if(!CORE?.updateState)throw new Error('Stage 104: canonical local state API mavjud emas.');
    CORE.updateState(state=>{
      const raw=state.stage104StudyPlan&&typeof state.stage104StudyPlan==='object'?state.stage104StudyPlan:{};
      const next={...raw,schema:1,examDate:validDateOnly(raw.examDate)?raw.examDate:null,defaultDesiredRetention:0.9,createdAt:raw.createdAt||new Date().toISOString()};
      mutator(next);next.updatedAt=new Date().toISOString();state.stage104StudyPlan=next;
    },false);
  }
  function setExamDate(value){
    if(!validDateOnly(value))throw new TypeError('Imtihon sanasi YYYY-MM-DD formatida haqiqiy sana bo‘lishi kerak.');
    const today=utcDay(dateKey(new Date())),target=utcDay(value);
    if(target<today)throw new RangeError('Imtihon sanasi bugundan oldin bo‘lishi mumkin emas.');
    persist(s=>{s.examDate=value;s.examDateSetAt=new Date().toISOString();});
    return getExamPlan();
  }
  function clearExamDate(){persist(s=>{s.examDate=null;s.examDateSetAt=null;});return getExamPlan();}
  function getExamPlan(now=new Date()){
    const examDate=root().examDate;
    if(!examDate)return {configured:false,examDate:null,status:'no-date',windowDays:cfg?.studyWindowDays||84,windowStartDate:null,daysRemaining:null,dayNumber:null,daysInWindow:null,remainingStudyDays:null};
    const today=dateKey(now),remaining=utcDay(examDate)-utcDay(today),window=Number(cfg?.studyWindowDays||84),start=utcDay(examDate)-(window-1);
    const active=remaining>=0&&remaining<window;
    const status=remaining<0?'past':remaining===0?'exam-day':active?'active':'before-window';
    return {configured:true,examDate,status,windowDays:window,windowStartDate:new Date(start*DAY).toISOString().slice(0,10),daysRemaining:remaining,dayNumber:active?window-remaining:null,daysInWindow:active?window-remaining:0,remainingStudyDays:Math.max(0,remaining),startsInDays:remaining>=window?remaining-window+1:0};
  }
  function getRetention(){return FSRS()?.stats?.().desiredRetention??0.9;}
  function getHistory(options={}){return FSRS()?.reviewHistory?.(options)||{total:0,offset:0,limit:50,rows:[],hasMore:false};}
  function dimensionsForAcl(id){
    const api=FSRS();
    return {recognition:api?.getCard?.(`acl:${id}`)||null,application:api?.getCard?.(`acl:${id}:application`)||null};
  }
  async function init(){
    if(initPromise)return initPromise;
    initPromise=(async()=>{
      if(!CORE?.getStateSnapshot||!CORE?.updateState||!FSRS()?.review||!FSRS()?.migrateHistorySchema)throw new Error('Stage 104 uchun yagona Stage 89 FSRS-6 va Core storage kerak.');
      const response=await fetch(CFG_URL,{cache:'no-cache',credentials:'same-origin'});
      if(!response.ok)throw new Error('Stage 104 config HTTP '+response.status);
      cfg=await response.json();
      if(cfg.stage!==104||cfg.release!==VERSION||cfg.algorithm!=='FSRS-6'||cfg.defaultDesiredRetention!==0.9||cfg.studyWindowDays!==84||cfg.schedulerCount!==1||cfg.tsFsrsPackage?.version!=='6.0.1')throw new Error('Stage 104 configuration integrity xatosi.');
      const before=CORE.getStateSnapshot()||{};
      const oldRetention=before.stage89FSRS?.desiredRetention;
      if(!Number.isFinite(Number(oldRetention)))FSRS().setDesiredRetention(0.9);
      const migration=FSRS().migrateHistorySchema();
      if(!migration.preserved)throw new Error('Stage 104 legacy history migration no-loss guard ishlamadi.');
      persist(s=>{
        if(!s.migration104)s.migration104={completedAt:new Date().toISOString(),reviewCount:migration.afterReviews,cardCount:migration.afterCards,nonDestructive:true};
        if(!s.examPlanPolicy)s.examPlanPolicy='84-day-window-before-exam';
      });
      ready=true;return info();
    })();
    try{return await initPromise;}catch(error){initPromise=null;throw error;}
  }
  const learningContract=()=>g.IELTSBoostLearningIntelligenceContract;
  function learningRoot(){
    const state=CORE?.getStateSnapshot?.()||{};
    const raw=state.stage119LearningPolicy&&typeof state.stage119LearningPolicy==='object'?state.stage119LearningPolicy:{};
    return {schema:1,dailyIntroductions:raw.dailyIntroductions&&typeof raw.dailyIntroductions==='object'?raw.dailyIntroductions:{},perceivedStudyLoad:['low','moderate','high'].includes(raw.perceivedStudyLoad)?raw.perceivedStudyLoad:'unknown',allowHigherDailyLoad:raw.allowHigherDailyLoad===true,updatedAt:raw.updatedAt||null};
  }
  function persistLearning(mutator){
    if(!CORE?.updateState)throw new Error('Stage119 learning policy uchun local state API mavjud emas.');
    CORE.updateState(state=>{const raw=state.stage119LearningPolicy&&typeof state.stage119LearningPolicy==='object'?state.stage119LearningPolicy:{};const next={...raw,schema:1,dailyIntroductions:raw.dailyIntroductions&&typeof raw.dailyIntroductions==='object'?raw.dailyIntroductions:{},perceivedStudyLoad:['low','moderate','high'].includes(raw.perceivedStudyLoad)?raw.perceivedStudyLoad:'unknown',allowHigherDailyLoad:raw.allowHigherDailyLoad===true};mutator(next);next.updatedAt=new Date().toISOString();state.stage119LearningPolicy=next;},false);
  }
  function adaptiveSignals(now=new Date()){
    const fsrs=FSRS(),total=fsrs?.reviewHistory?.({limit:1})?.total||0;
    const history=fsrs?.reviewHistory?.({offset:Math.max(0,total-500),limit:500})?.rows||[];
    const cutoff=now.getTime()-7*DAY;
    const vocabularyRows=history.filter(row=>{
      const id=String(row.cardId||'');
      if(!(id.startsWith('vocab:')||id.startsWith('acl:')||id.startsWith('awl:')))return false;
      if(id.endsWith(':application')||row.dimension==='application')return false;
      const at=Date.parse(row.at||'');return Number.isFinite(at)&&at>=cutoff&&at<=now.getTime();
    });
    const good=vocabularyRows.filter(row=>['good','easy'].includes(String(row.rating||'').toLowerCase())).length;
    const recallConfidence=vocabularyRows.length?good/vocabularyRows.length:null;
    const byDay=new Map();
    for(const row of vocabularyRows){const day=dateKey(row.at);if(!byDay.has(day))byDay.set(day,[]);byDay.get(day).push(row);}
    const stableDays=Array.from(byDay.values()).filter(rows=>rows.length>=3&&rows.filter(row=>['good','easy'].includes(String(row.rating||'').toLowerCase())).length/rows.length>=.9).length;
    const dueBacklog=Number(fsrs?.stats?.(now.getTime())?.due);
    const learner=learningRoot();
    return {recentVocabularyAccuracy:recallConfidence,dueBacklog:Number.isInteger(dueBacklog)&&dueBacklog>=0?dueBacklog:null,stableHighAccuracySessions:stableDays,recentCompletionRate:null,perceivedStudyLoad:learner.perceivedStudyLoad,allowHigherDailyLoad:learner.allowHigherDailyLoad,signalMethod:'last-seven-day-fsrs-good-easy-recall-confidence-proxy',sampleSize:vocabularyRows.length,stableDays,confidence: vocabularyRows.length>=5?'limited-proxy-sample':'insufficient-history',note:'Good/Easy ratinglar o‘quvchining eslash qulayligi bo‘yicha o‘z bahosi; mustaqil test accuracy yoki IELTS band emas.'};
  }
  function getDailyNewWordPolicy(now=new Date()){
    const contract=learningContract();
    if(!contract?.deriveDailyNewWordLimit)throw new Error('Stage118 Learning Intelligence policy contract mavjud emas.');
    const signals=adaptiveSignals(now),policy=contract.deriveDailyNewWordLimit(signals),day=dateKey(now),rows=learningRoot().dailyIntroductions[day]||[];
    const introduced=Array.isArray(rows)?new Set(rows.map(row=>String(typeof row==='string'?row:row?.id||'' )).filter(Boolean)).size:0;
    return Object.freeze({...policy,day,introduced,remaining:Math.max(0,policy.newWordsLimit-introduced),signals,accuracyInterpretation:'FSRS recall-confidence proxy; not independently measured accuracy'});
  }
  function canIntroduceNewWord(id,now=new Date()){
    const key=String(id||'').trim();if(!key||key.length>180)throw new TypeError('Yangi material ID bo‘sh yoki juda uzun.');
    const learner=learningRoot(),day=dateKey(now),rows=Array.isArray(learner.dailyIntroductions[day])?learner.dailyIntroductions[day]:[];
    const already=rows.some(row=>String(typeof row==='string'?row:row?.id||'')===key),policy=getDailyNewWordPolicy(now);
    return Object.freeze({allowed:already||policy.introduced<policy.newWordsLimit,alreadyIntroducedToday:already,limit:policy.newWordsLimit,introduced:policy.introduced,remaining:already?policy.remaining:Math.max(0,policy.remaining),day,reasons:policy.reasons});
  }
  function recordNewWordIntroduction(id,options={}){
    const key=String(id||'').trim();const now=options.now instanceof Date?options.now:new Date();
    const gate=canIntroduceNewWord(key,now);if(!gate.allowed)throw new Error(`Bugungi yangi material limiti ${gate.limit} ta. Due review’larni bajarish va ertaga davom etish tavsiya qilinadi.`);
    if(gate.alreadyIntroducedToday)return {recorded:false,alreadyIntroducedToday:true,...gate};
    const source=String(options.source||'unspecified').slice(0,100),day=dateKey(now);
    persistLearning(state=>{const rows=Array.isArray(state.dailyIntroductions[day])?state.dailyIntroductions[day]:[];if(!rows.some(row=>String(typeof row==='string'?row:row?.id||'')===key))rows.push({id:key,source,at:now.toISOString()});state.dailyIntroductions[day]=rows;});
    return {recorded:true,...canIntroduceNewWord(key,now)};
  }
  function setPerceivedStudyLoad(value){if(!['low','moderate','high'].includes(value))throw new TypeError('Study load low, moderate yoki high bo‘lishi kerak.');persistLearning(state=>{state.perceivedStudyLoad=value;});return getDailyNewWordPolicy();}
  function setHigherDailyLoadOptIn(value){if(typeof value!=='boolean')throw new TypeError('Higher-load opt-in boolean bo‘lishi kerak.');persistLearning(state=>{state.allowHigherDailyLoad=value;});return getDailyNewWordPolicy();}
  function info(){
    const stats=FSRS()?.stats?.()||{};const plan=getExamPlan();
    return {ready,version:VERSION,algorithm:'FSRS-6',scheduler:'single-stage89-fsrs6',schedulerCount:1,desiredRetention:stats.desiredRetention??0.9,defaultDesiredRetention:0.9,reviewHistory:stats.reviews||0,historyPolicy:'append-only-unbounded',studyWindowDays:cfg?.studyWindowDays||84,examDate:plan.examDate,examPlanStatus:plan.status,packagePin:cfg?.tsFsrsPackage?.version||null,packageRole:'CI-conformance-only; browser uses one existing Stage89 runtime scheduler',adaptiveNewWordPolicy:getDailyNewWordPolicy()};
  }
  g.IELTSBoostStage104StudyPlan=Object.freeze({version:VERSION,init,info,setExamDate,clearExamDate,getExamPlan,getRetention,getHistory,dimensionsForAcl,getDailyNewWordPolicy,canIntroduceNewWord,recordNewWordIntroduction,setPerceivedStudyLoad,setHigherDailyLoadOptIn});
})(window);

  });
  registry.register("assets/js/stages/stage105-writing-guardrails.js", function stage4Factory_3() {
/* Stage 105 · Deterministic IELTS Academic Writing guardrails. Heuristic flags are advisory, never an automatic band score. */
(function (g) {
  'use strict';
  const VERSION = '105.0.0-writing-programmatic-guardrails';
  const URL = './data/stage105-writing-guardrails.json';
  const WORD_RE = /[A-Za-z0-9]+(?:['’][A-Za-z0-9]+)*(?:-[A-Za-z0-9]+)*/g;
  const NUMBER_RE = /(?<![A-Za-z])\d[\d,]*(?:\.\d+)?\s?%?/g;
  const causalPatterns = [
    /\bbecause\b/i, /\bdue to\b/i, /\bowing to\b/i, /\bas a result of\b/i,
    /\bcaused by\b/i, /\bthe reason (?:for|is)\b/i, /\bthis (?:led|leads) to\b/i,
    /\bresulted in\b/i, /\btherefore\b/i, /\bconsequently\b/i
  ];
  const trendPatterns = [
    /\bincreas(?:e|es|ed|ing)\b/i, /\bris(?:e|es|en|ing)\b/i, /\bgrow(?:s|th|ing|n)?\b/i,
    /\bclimb(?:s|ed|ing)?\b/i, /\bfall(?:s|en|ing)?\b/i, /\bfell\b/i, /\bdeclin(?:e|es|ed|ing)\b/i,
    /\bdropp?(?:s|ed|ing)?\b/i, /\bdecreas(?:e|es|ed|ing)\b/i, /\bfluctuat(?:e|es|ed|ing)\b/i,
    /\bremain(?:s|ed|ing)?\b/i, /\bstay(?:s|ed|ing)?\b/i, /\bstable\b/i, /\bpeak(?:s|ed|ing)?\b/i,
    /\breach(?:es|ed|ing)?\b/i, /\bovertook\b/i, /\bhighest\b/i, /\blowest\b/i,
    /\blargest\b/i, /\bsmallest\b/i, /\bmore than\b/i, /\bless than\b/i, /\bwhereas\b/i,
    /\bwhile\b/i, /\bcompared with\b/i, /\bin contrast\b/i, /\brespectively\b/i
  ];
  const processPatterns = [
    /\bfirst(?:ly)?\b/i, /\binitially\b/i, /\bthen\b/i, /\bnext\b/i, /\bsubsequently\b/i,
    /\bafter(?:wards)?\b/i, /\bbefore\b/i, /\bfinally\b/i, /\bstage\b/i, /\bstep\b/i,
    /\bbegins?\b/i, /\bstarts?\b/i, /\bends?\b/i, /\bis followed by\b/i
  ];
  const mapPatterns = [
    /\bnorth(?:ern)?\b/i, /\bsouth(?:ern)?\b/i, /\beast(?:ern)?\b/i, /\bwest(?:ern)?\b/i,
    /\breplac(?:e|ed|ing)\b/i, /\bconvert(?:ed|s|ing)?\b/i, /\bexpand(?:ed|s|ing)?\b/i,
    /\bconstruct(?:ed|s|ing)?\b/i, /\bdemolish(?:ed|es|ing)?\b/i, /\brelocat(?:e|ed|es|ing)\b/i,
    /\bremain(?:s|ed|ing)?\b/i, /\btransform(?:ed|s|ing)?\b/i, /\bdevelop(?:ed|s|ing)?\b/i,
    /\bwas built\b/i, /\bwas removed\b/i
  ];
  const overviewPatterns = [
    /\boverall\b/i, /\bon the whole\b/i, /\bin general\b/i, /\bgenerally speaking\b/i,
    /\bit is (?:clear|apparent|evident) that\b/i, /\bthe (?:most )?striking feature\b/i,
    /\bthe main (?:feature|trend|pattern)\b/i, /\btaken together\b/i,
    /\bthe process (?:consists|comprises|involves)\b/i, /\bthere are \w+ stages\b/i
  ];
  const comparisonPatterns = [
    /\bwhereas\b/i, /\bwhile\b/i, /\bcompared (?:with|to)\b/i, /\bin contrast\b/i,
    /\bby comparison\b/i, /\bmore than\b/i, /\bless than\b/i, /\bthe highest\b/i,
    /\bthe lowest\b/i, /\brespectively\b/i, /\bdouble(?:d)?\b/i, /\btwice\b/i
  ];
  const bulletLine = /^\s*(?:[•●▪◦‣*]\s+|[-–—]\s+|\(?\d{1,2}[.)]\s+)/;
  const shortName = {
    chart: 'Chart / graph', graph: 'Chart / graph', table: 'Table', process: 'Process', map: 'Map', other: 'Other visual'
  };
  let cfg = null, ready = false;
  const countWords = (text) => (String(text || '').match(WORD_RE) || []).length;
  const words = (text) => countWords(text);
  const numbers = (text) => (String(text || '').match(NUMBER_RE) || []).map((v) => {
    const raw = v.replace(/\s/g, '').replace(/%$/, '').replace(/,/g, '');
    const n = Number(raw);
    return Number.isFinite(n) ? String(n) : raw;
  });
  const occurrences = (text, patterns) => patterns.reduce((n, re) => n + (re.test(text) ? 1 : 0), 0);
  const splitSentences = (text) => String(text || '').replace(/\b(?:e\.g|i\.e|etc)\./gi, (m) => m.replace('.', '¤')).split(/[.!?]+(?:[”’"')\]]*)?(?:\s+|$)/).map((s) => s.replace(/¤/g, '.').trim()).filter(Boolean);
  const splitParagraphs = (text) => String(text || '').trim().split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean);
  function finding(code, severity, title, detail, action) {
    return { code, severity, title, detail, action };
  }
  function analyse(input = {}) {
    const task = input.task === 'task2' ? 'task2' : 'task1';
    const draft = String(input.draft || '');
    const prompt = String(input.prompt || '');
    const visualBrief = String(input.visualBrief || '');
    const visualType = ['chart', 'graph', 'table', 'process', 'map', 'other'].includes(input.visualType) ? input.visualType : 'chart';
    const count = countWords(draft);
    const minimum = task === 'task1' ? cfg?.writing?.task1MinimumWords || 150 : cfg?.writing?.task2MinimumWords || 250;
    const lines = draft.split(/\r?\n/).map((line, index) => ({ line: line.trim(), number: index + 1 })).filter((x) => x.line);
    const paragraphs = splitParagraphs(draft);
    const sentences = splitSentences(draft);
    const findings = [];
    const stats = {
      wordCount: count, minimumWords: minimum, minimumMet: count >= minimum,
      paragraphCount: paragraphs.length, sentenceCount: sentences.length,
      bulletLineCount: 0, noteLikeLineCount: 0, numberCount: 0,
      unsupportedNumberCount: 0, causalClaimSignals: 0, overviewSignals: 0, mainFeatureSignals: 0,
      visualType: task === 'task1' ? visualType : null
    };
    if (!draft.trim()) {
      findings.push(finding('empty-draft', 'blocker', 'Draft kiritilmagan', 'Tekshiruv uchun Writing Studio matni kerak.', 'Draft yozing yoki Writing Studio’dan mavjud matnni oching.'));
    } else if (!stats.minimumMet) {
      findings.push(finding('under-minimum', 'warning', `So‘zlar minimumdan kam: ${count}/${minimum}`, `${task === 'task1' ? 'Academic Task 1' : 'Academic Task 2'} uchun minimal so‘z soni bajarilmagan. Bu avtomatik band chegirmasi emas; javob hajmi va task coverage’ni qayta ko‘rib chiqing.`, `Asosiy fikrlarni tegishli dalil bilan rivojlantiring; takror yoki sun’iy filler qo‘shmang.`));
    }
    const bulletRows = lines.filter((x) => bulletLine.test(x.line));
    stats.bulletLineCount = bulletRows.length;
    if (bulletRows.length) {
      findings.push(finding('bullet-or-numbered-list', 'warning', 'Bullet / numbered-list format topildi', `${bulletRows.length} qator ro‘yxat belgisi bilan boshlangan (qatorlar: ${bulletRows.map((x) => x.number).slice(0, 8).join(', ')}). IELTS Writing javobi to‘liq, bog‘langan matn shaklida bo‘lishi kerak.`, 'Ro‘yxat qatorlarini mazmunini yo‘qotmasdan to‘liq gap va paragrafga aylantiring.'));
    }
    const noteLike = lines.filter((x) => {
      if (bulletLine.test(x.line)) return false;
      const wc = countWords(x.line);
      const hasSentenceEnd = /[.!?][”’"')\]]*\s*$/.test(x.line);
      const looksLikeHeading = /^([A-Z][A-Za-z /&-]{1,34}:\s*)/.test(x.line) && wc <= 8;
      return wc > 0 && wc <= 5 && !hasSentenceEnd && !looksLikeHeading;
    });
    stats.noteLikeLineCount = noteLike.length;
    const noteRatio = lines.length ? noteLike.length / lines.length : 0;
    if (noteLike.length >= 2 && (noteRatio >= 0.25 || noteLike.length >= 4)) {
      findings.push(finding('note-form', 'warning', 'Note-form yoki fragment qatorlari ehtimoli', `${noteLike.length} qisqa, tugallanmagan qator topildi. Bu heuristic signal; sarlavha yoki qisqa, grammatik jihatdan to‘liq gaplar xato deb avtomatik belgilanmaydi.`, 'Har bir fikr grammatik jihatdan to‘liq gap bo‘lib, oldingi/keyingi fikr bilan mantiqan bog‘langanini tekshiring.'));
    }
    if (paragraphs.length === 1 && count >= 100) {
      findings.push(finding('paragraphing-review', 'info', 'Paragraf tuzilishini ko‘rib chiqing', 'Uzun javob bitta paragrafda. Bu o‘z-o‘zidan noto‘g‘ri emas, lekin fikrlarni mantiqiy paragrafga ajratish coherence’ni aniqroq qilishi mumkin.', 'Yangi paragrafni faqat yangi vazifa yoki fikr boshlangan joyda oching.'));
    }

    if (task === 'task1') {
      stats.overviewSignals = occurrences(draft, overviewPatterns);
      let featurePatterns = trendPatterns;
      if (visualType === 'process') featurePatterns = processPatterns;
      else if (visualType === 'map') featurePatterns = mapPatterns;
      else if (visualType === 'other') featurePatterns = [...trendPatterns, ...processPatterns, ...mapPatterns];
      stats.mainFeatureSignals = occurrences(draft, featurePatterns);
      if (!stats.overviewSignals) {
        findings.push(finding('overview-not-detected', 'warning', 'Overview signali aniqlanmadi', 'Dastur aniq overview iborasini topmadi. Bu semantik baho emas: overview boshqa shaklda yozilgan bo‘lishi mumkin, shuning uchun matnni o‘zingiz tekshiring.', 'Academic Task 1’da asosiy umumiy xulosa yoki eng muhim naqsh/o‘zgarishlarni alohida, qisqa overviewda ifodalang.'));
      }
      if (!stats.mainFeatureSignals) {
        findings.push(finding('main-features-not-detected', 'warning', 'Asosiy xususiyat / trend signali kam', `${shortName[visualType]} turi uchun kutiladigan o‘zgarish, taqqoslash yoki bosqich signalini dastur topmadi. Bu topilma mazmunni to‘liq tushunmaydi va inson ko‘rigini almashtirmaydi.`, 'Eng muhim 2–3 xususiyatni tanlab, tegishli taqqoslash yoki jarayon bosqichlari bilan ko‘rsating.'));
      }
      stats.numberCount = numbers(draft).length;
      const sourceNumbers = numbers([visualBrief, prompt].filter(Boolean).join('\n'));
      const draftNumbers = numbers(draft);
      if (visualBrief.trim()) {
        const sourceSet = new Set(sourceNumbers);
        const unmatched = [...new Set(draftNumbers.filter((n) => !sourceSet.has(n)))];
        stats.unsupportedNumberCount = unmatched.length;
        if (unmatched.length) {
          findings.push(finding('unmatched-visual-values', 'warning', 'Visual brief’da aynan topilmagan sonlar', `${unmatched.slice(0, 8).join(', ')} qiymat(lar)i kiritilgan visual brief/prompt’da aynan topilmadi. Bu sonlar grafikdan noto‘g‘ri olingan degani emas: hosila hisob yoki boshqa format ham bo‘lishi mumkin; manba bilan qo‘lda solishtiring.`, 'Har bir qiymat, birlik, yil va foizni grafik bilan tekshiring; hisoblangan qiymat bo‘lsa, hisoblash asosini tekshiring.'));
        }
      } else if (draftNumbers.length) {
        findings.push(finding('visual-data-brief-missing', 'info', 'Raqamlarni tekshirish uchun visual data brief kiritilmagan', 'Dastur essay’dagi raqamlarni manba bilan taqqoslay olmaydi. Task promptning o‘zi grafikdagi qiymatlarni bermasligi mumkin.', 'Grafikdagi asosiy yorliq, qiymat, birlik va vaqt oralig‘ini alohida visual data brief maydoniga yozing.'));
      }
      stats.causalClaimSignals = occurrences(draft, causalPatterns);
      const briefExplainsCause = causalPatterns.some((re) => re.test(visualBrief || prompt));
      if (stats.causalClaimSignals && !briefExplainsCause) {
        findings.push(finding('possible-outside-speculation', 'warning', 'Grafikdan tashqari sababiy izoh ehtimoli', `${stats.causalClaimSignals} ta sabab/oqibat iborasi topildi. Agar sabab grafik yoki task’da bevosita berilmagan bo‘lsa, uni fakt sifatida yozish speculation bo‘lishi mumkin. Dastur mazmunni semantik tasdiqlamaydi.`, 'Faqat grafik ko‘rsatgan ma’lumotni tasvirlang; berilmagan sabablarni fakt sifatida kiritmang.'));
      }
      const numberSentences = sentences.filter((s) => new RegExp(NUMBER_RE.source).test(s));
      const comparisonSignals = occurrences(draft, comparisonPatterns);
      if (stats.numberCount >= 5 && sentences.length >= 3 && numberSentences.length / sentences.length >= 0.6 && comparisonSignals < 2) {
        findings.push(finding('mechanical-number-listing', 'warning', 'Raqamlarni mexanik sanash ehtimoli', `${stats.numberCount} ta son ${sentences.length} gapning ${numberSentences.length} tasida uchraydi, lekin aniq taqqoslash signallari kam. Bu avtomatik xato hukmi emas; raqamlar muhim xususiyatlarni ko‘rsatishi ham mumkin.`, 'Barcha raqamlarni ketma-ket sanash o‘rniga asosiy trendlarni guruhlang, taqqoslang va tanlangan qiymatlar bilan dalillang.'));
      }
      if (visualType === 'chart' || visualType === 'graph' || visualType === 'table') {
        // Chart-type visual summaries are expected to make a general pattern visible, but numeric claims still need human source checking.
        if (stats.overviewSignals && stats.mainFeatureSignals) {
          findings.push(finding('task1-summary-signals-found', 'success', 'Overview va asosiy trend signallari topildi', 'Matnda umumiy xulosa hamda trend/taqqoslashni ifodalovchi til signallari mavjud. Bu overview mazmunan to‘g‘ri yoki barcha key features qamrab olinganini isbotlamaydi.', 'Overview va tanlangan key features grafik bilan mazmunan mosligini tekshiring.'));
        }
      }
    }
    const blocking = findings.filter((x) => x.severity === 'blocker').length;
    const warnings = findings.filter((x) => x.severity === 'warning').length;
    const success = findings.filter((x) => x.severity === 'success').length;
    return {
      release: VERSION, task, visualType: task === 'task1' ? visualType : null,
      reviewAllowed: true, isBandScore: false, canClaimOfficialScore: false,
      status: blocking ? 'needs-draft' : warnings ? 'review-flags' : 'checks-clear',
      statistics: stats, paragraphs: paragraphs.length, sentences: sentences.length,
      counts: { blockers: blocking, warnings, success, total: findings.length },
      findings
    };
  }
  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
  }
  function renderReport(report) {
    if (!report) return '<p class="s105-empty">Matnni tekshirish uchun tugmani bosing.</p>';
    const s = report.statistics;
    const label = report.status === 'checks-clear' ? 'Heuristic tekshiruvlarda flag topilmadi' : report.status === 'needs-draft' ? 'Draft kerak' : 'Qo‘lda ko‘rib chiqish kerak';
    return `<div class="s105-report-head"><strong>${escapeHtml(label)}</strong><span>${s.wordCount}/${s.minimumWords} words · ${report.counts.warnings} warning · ${report.counts.blockers} blocker</span></div>
      <div class="s105-report-stats"><span>Paragraphs <b>${s.paragraphCount}</b></span><span>Bullet lines <b>${s.bulletLineCount}</b></span><span>Note-like lines <b>${s.noteLikeLineCount}</b></span>${report.task === 'task1' ? `<span>Overview signals <b>${s.overviewSignals}</b></span><span>Main feature signals <b>${s.mainFeatureSignals}</b></span><span>Unmatched values <b>${s.unsupportedNumberCount}</b></span>` : ''}</div>
      ${report.findings.length ? `<ul class="s105-findings">${report.findings.map((f) => `<li class="s105-${escapeHtml(f.severity)}"><div><b>${escapeHtml(f.title)}</b><span>${escapeHtml(f.severity.toUpperCase())}</span></div><p>${escapeHtml(f.detail)}</p><small>${escapeHtml(f.action)}</small></li>`).join('')}</ul>` : '<p class="s105-empty">Heuristic flag topilmadi. Bu grammatika, mazmun yoki band avtomatik tasdiqlandi degani emas.</p>'}
      <p class="s105-disclaimer">Bu dasturiy ogohlantirishlar — IELTS band score emas, official examiner bahosi emas va AI/teacher review o‘rnini bosmaydi. “Flag yo‘q” natijasi essay mukammal degani emas.</p>`;
  }
  function weighting(task1, task2) {
    const a = Number(task1), b = Number(task2);
    if (!Number.isFinite(a) || !Number.isFinite(b)) return null;
    return Number(((a + 2 * b) / 3).toFixed(2));
  }
  function promptAddendum(report, visualBrief) {
    if (!report) return 'No programmatic report available; review the full response manually.';
    return [
      `PROGRAMMATIC GUARDRAIL SUMMARY (${report.task}):`,
      `Word count: ${report.statistics.wordCount}; required minimum: ${report.statistics.minimumWords}; minimum met: ${report.statistics.minimumMet}.`,
      `Findings are heuristic, advisory signals only; they are not band deductions and do not prove that a feature is correct or incorrect.`,
      `Visual type: ${report.visualType || 'not applicable'}.`,
      `Visual data brief supplied by learner: ${visualBrief ? 'yes; treat as an unverified learner transcription and compare each claim with it' : 'no; state that numeric/source verification is incomplete'}.`,
      `Findings: ${report.findings.map((f) => `- ${f.severity.toUpperCase()} ${f.title}: ${f.detail}`).join('\n') || '- No deterministic flags; still assess the full content manually.'}`,
      `Task 1 only: assess whether the overview accurately summarises the visual's main pattern and whether selected key features are supported by the provided visual brief. Do not reward an overview phrase by itself. Do not invent or infer causes beyond visual data.`,
      `Connected writing: identify any bullet / note-form material and recommend conversion to full connected prose; do not apply an invented automatic numerical deduction.`,
      `Final Writing task weighting (only when both task scores are available): Task 1 contributes one-third; Task 2 contributes two-thirds. Each of the four criteria remains equally weighted within its task. Do not calculate a final Writing projection from a single task.`
    ].join('\n');
  }
  async function init() {
    if (ready) return info();
    if (!g.IELTSBoostStage87WritingAssessment || !g.IELTSBoostStage86WritingStudio) throw new Error('Stage105 requires Stage86 Writing Studio and Stage87 Assessment.');
    const response = await g.fetch(URL, { cache: 'no-cache', credentials: 'same-origin' });
    if (!response.ok) throw new Error('Stage105 config HTTP ' + response.status);
    cfg = await response.json();
    if (cfg.stage !== 105 || cfg.release !== VERSION || cfg.writing?.task1MinimumWords !== 150 || cfg.writing?.task2MinimumWords !== 250 || cfg.writing?.task1Share !== 1 / 3 || cfg.writing?.task2Share !== 2 / 3 || cfg.checks?.connectedTextRequired !== true) throw new Error('Stage105 Writing Guardrails configuration invalid.');
    ready = true;
    return info();
  }
  function info() {
    return {
      ready, version: VERSION, task1MinimumWords: cfg?.writing?.task1MinimumWords || 150,
      task2MinimumWords: cfg?.writing?.task2MinimumWords || 250,
      task1Weight: cfg?.writing?.task1Share || 1 / 3, task2Weight: cfg?.writing?.task2Share || 2 / 3,
      task1Checks: ['minimum-words','connected-text','overview','main-features','visual-grounding','non-speculation','non-mechanical-reporting'],
      task2Checks: ['minimum-words','connected-text'], heuristicOnly: true, officialBandScore: false
    };
  }
  g.IELTSBoostStage105WritingGuardrails = Object.freeze({ version: VERSION, init, info, analyse, countWords, weighting, promptAddendum, renderReport });
})(window);

  });
  registry.register("assets/js/stages/stage106-ai-writing-scoring.js", function stage4Factory_4() {
/* Stage 106 · Consent-gated serverless AI writing scoring; keys remain server-side. */
(function (g, d) {
  'use strict';
  const VERSION = '106.0.0-calibrated-writing-ai-scoring';
  const CONFIG_URL = './data/stage106-ai-writing-scoring.json';
  const RUBRIC_URL = './data/stage106-writing-rubric-map.json';
  const CORE = g.__IELTS_BOOST_CORE__;
  const $ = (s, root = d) => root.querySelector(s);
  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
  const KEYS = {
    task1: ['task_achievement', 'coherence_cohesion', 'lexical_resource', 'grammatical_range_accuracy'],
    task2: ['task_response', 'coherence_cohesion', 'lexical_resource', 'grammatical_range_accuracy']
  };
  const LABELS = {
    task_achievement: 'Task Achievement', task_response: 'Task Response',
    coherence_cohesion: 'Coherence & Cohesion', lexical_resource: 'Lexical Resource',
    grammatical_range_accuracy: 'Grammatical Range & Accuracy'
  };
  let cfg = null, rubricData = null, ready = false, scriptPromise = null, activeWidget = null, notice = '';
  const widgetIds = new WeakMap();
  const snapshot = () => CORE?.getStateSnapshot?.() || {};
  const taskContext = () => g.IELTSBoostStage86WritingStudio?.getContext?.() || { day: 1, task: 'task1', draft: '' };
  const taskRow = (task, day) => snapshot().stage87WritingAssessment?.byDay?.[String(day)]?.[task] || null;

  function safeEndpoint() {
    const raw = String(cfg?.serverless?.endpoint_url || '').trim();
    if (!raw) return '';
    try {
      const url = new URL(raw);
      if (!['https:', 'http:'].includes(url.protocol) || (url.protocol === 'http:' && !['localhost', '127.0.0.1'].includes(url.hostname))) return '';
      return url.origin.replace(/\/$/, '');
    } catch { return ''; }
  }
  function configured() {
    return Boolean(safeEndpoint() && String(cfg?.serverless?.turnstile_site_key || '').trim());
  }
  function loadTurnstile() {
    if (g.turnstile) return Promise.resolve(true);
    if (scriptPromise) return scriptPromise;
    scriptPromise = new Promise(resolve => {
      const script = d.createElement('script');
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.async = true; script.defer = true;
      script.onload = () => resolve(Boolean(g.turnstile));
      script.onerror = () => resolve(false);
      d.head.appendChild(script);
    });
    return scriptPromise;
  }
  async function mountTurnstile() {
    const target = $('[data-s106-turnstile]');
    if (!target || !configured()) return;
    const ok = await loadTurnstile();
    const fresh = $('[data-s106-turnstile]');
    if (!ok || !fresh || !g.turnstile || widgetIds.has(fresh)) return;
    try {
      const id = g.turnstile.render(fresh, { sitekey: cfg.serverless.turnstile_site_key, theme: 'auto', size: 'normal' });
      widgetIds.set(fresh, id); activeWidget = id;
    } catch { fresh.textContent = 'Anti-bot tekshiruvini yuklab bo‘lmadi. Sahifani yangilang.'; }
  }
  function resetTurnstile() {
    if (activeWidget !== null && g.turnstile?.reset) {
      try { g.turnstile.reset(activeWidget); } catch { /* widget may have been replaced */ }
    }
  }
  function criterionDescriptor(task, key) {
    if (!rubricData) return null;
    if (key === 'task_achievement') return rubricData.task1?.task_achievement || null;
    if (key === 'task_response') return rubricData.task2?.task_response || null;
    return rubricData.shared?.[key] || null;
  }
  function renderRubric(task, criteria) {
    if (!rubricData) return '<p class="s106-small">Band descriptor ma’lumoti hozir yuklanmadi.</p>';
    const sections = criteria.map(key => {
      const descriptor = criterionDescriptor(task, key);
      if (!descriptor?.band_cues) return '';
      const cues = Object.entries(descriptor.band_cues)
        .sort((a, b) => Number(b[0]) - Number(a[0]))
        .map(([band, cue]) => `<li><b>Band ${esc(band)}</b> — ${esc(cue)}</li>`).join('');
      return `<section class="s106-rubric-criterion"><h5>${esc(descriptor.label || LABELS[key])}</h5><ul>${cues}</ul></section>`;
    }).join('');
    return `<details class="s106-rubric"><summary>May 2023 Band Descriptors — mezonlar bo‘yicha qo‘llanma</summary><p>Quyidagi band tavsiflari IELTS’ning 2023-yil may oyida yangilangan public Writing descriptors hujjatidan qisqa parafrazalardir. Ular rasmiy matnning nusxasi ham, avtomatik band hukmi ham emas. <a href="https://ielts.org/cdn/ielts-guides/ielts-writing-band-descriptors.pdf" target="_blank" rel="noopener noreferrer">IELTS.org rasmiy Writing descriptor PDF</a>.</p>${sections}</details>`;
  }
  function renderUI(context = {}) {
    const task = context.task === 'task2' ? 'task2' : 'task1';
    const endpointReady = configured();
    const anchors = (cfg?.calibration?.benchmark_anchors || []).filter(x => x.task === task);
    const criteria = KEYS[task];
    const saved = taskRow(task, Number(context.day || taskContext().day))?.latest;
    const scoreOptions = `<option value="">Tanlanmagan</option>${Array.from({ length: 19 }, (_, i) => `<option value="${i / 2}">${(i / 2).toFixed(i % 2 ? 1 : 0)}</option>`).join('')}`;
    const comparison = `<section class="s106-human" aria-labelledby="s106-human-title">
      <h4 id="s106-human-title">Inson bahosi bilan taqqoslash</h4>
      <p>O‘qituvchi yoki o‘zingiz kiritgan to‘rtta mezon bahosini AI bahosi bilan solishtiring. Taqqoslash faqat lokal qurilmada saqlanadi; AI natijasini o‘zgartirmaydi.</p>
      <label>Baholovchi turi<select data-s106-reviewer><option value="teacher">O‘qituvchi / mentor</option><option value="self_review">O‘zimning self-review bahom</option><option value="other_human">Boshqa inson bahosi</option></select></label>
      <div class="s106-score-grid">${criteria.map(key => `<label>${esc(LABELS[key])}<select data-s106-human-score="${key}">${scoreOptions}</select></label>`).join('')}</div>
      <button type="button" data-s106-action="compare" ${saved?.stage106Calibration ? '' : 'disabled'}>Inson va AI bahosini taqqoslash</button>
      <div class="s106-compare-output" data-s106-compare-output role="status" aria-live="polite">AI review saqlangandan keyin taqqoslash mumkin.</div>
    </section>`;
    const status = endpointReady
      ? 'Serverless endpoint sozlangan. AI baholash faqat rozilik, Turnstile va tugma bosilgandan keyin yuboriladi.'
      : 'Server hali ulanmagan. Cloudflare Worker, site key va API sozlamalari deployment guide bo‘yicha o‘rnatilgandan keyin AI tugmasi faollashadi.';
    const html = `<section class="s106-ai" aria-labelledby="s106-title">
      <header><span class="s106-kicker">STAGE 106 · CALIBRATED WRITING AI SCORING</span><h3 id="s106-title">Serverless AI Writing Review</h3>
        <p>Programmatic checks → AI criterion scoring → server-side evidence validation → uncertainty calibration → local review history.</p></header>
      <div class="s106-status" role="status" aria-live="polite">${esc(status)}</div>
      <div class="s106-policy"><b>Maxfiylik va rozilik</b><p>Tugmani bosish orqali faqat shu Task prompti, draft, Task 1 visual brief va Stage 105 ogohlantirishlari AI provayderiga yuboriladi. Shaxsiy ma’lumot, ism, telefon, manzil yoki login ma’lumotini kiritmang. Cloudflare Turnstile anti-bot tekshiruvi uchun token va mavjud bo‘lsa connecting IP Cloudflare’ga yuborilishi mumkin. Serverless gateway draftni saqlamaydi; AI provayderining standart abuse-monitoring saqlash qoidalari amal qilishi mumkin. AI javobi rasmiy IELTS examiner bahosi emas.</p></div>
      <div class="s106-consent"><label><input type="checkbox" data-s106-consent> Men ushbu draft va task ma’lumotlarini tashqi AI provayderiga yuborishga roziman. Bu yuborish faqat shu tugmani bosganimdan keyin amalga oshadi.</label></div>
      <div class="s106-challenge"><div data-s106-turnstile aria-label="Cloudflare anti-bot verification">${endpointReady ? 'Anti-bot tekshiruvi yuklanmoqda…' : 'Server sozlangandan keyin anti-bot tekshiruvi ko‘rinadi.'}</div></div>
      <div class="s106-actions"><button type="button" class="s106-run" data-s106-action="assess" ${endpointReady ? '' : 'disabled'}>AI bilan mezonlar bo‘yicha baholash</button><button type="button" class="s106-run s106-smart-fix" data-s106-action="smart-fix" ${endpointReady ? '' : 'disabled'}>Smart Fix · individual gap tuzatish</button></div>
      <p class="s106-small">Model: serverda tanlanadi · API key: faqat Worker Secret · Smart Fix butun yozuvga tayyor shablon bermaydi; siz yozgan aniq jumlani task va mezon kontekstida tahlil qiladi. Draft serverda saqlanmaydi. Provider request <code>store:false</code> bilan yuboriladi.</p>
      <div class="s106-result" data-s106-result role="region" aria-live="polite"><p>Hozircha serverdan baholash olinmagan.</p></div>
      <details class="s106-bench"><summary>Benchmark manbalari va cheklovi</summary><p>Yuklangan IELTS sample javoblaridan ${anchors.map(x => `Task ${task === 'task1' ? '1' : '2'} Band ${x.reported_whole_task_band}`).join(' va ')} anchorlari ishlatiladi. Bu umumiy task bandlari; to‘rtta mezon bo‘yicha alohida examiner ballari emas. Shu sababli model statistika bo‘yicha kalibrlangan deb ko‘rsatilmaydi.</p></details>
      ${renderRubric(task, criteria)}
      ${comparison}
      <p class="s106-disclaimer">Indicative practice feedback only · Not an official IELTS score · Confidence and uncertainty are heuristic review signals, not probabilities.</p>
    </section>`;
    setTimeout(mountTurnstile, 80);
    return html;
  }
  function renderResult(payload) {
    const a = payload.assessment || {}, c = a.criteria || {}, cal = payload.calibration || {};
    const rows = (KEYS[a.task] || []).map(key => {
      const item = c[key] || {};
      return `<article><header><b>${esc(LABELS[key])}</b><strong>Band ${Number(item.band).toFixed(1).replace(/\.0$/, '')}</strong></header><blockquote>“${esc(item.evidence_quote)}”</blockquote><p>${esc(item.reason)}</p><small>Keyingi qadam: ${esc(item.next_step)}</small></article>`;
    }).join('');
    return `<div class="s106-result-head"><strong>Four-criterion task mean: ${Number(a.task_mean).toFixed(2)}/9</strong><span>Model self-report: ${esc(a.self_reported_confidence)} · Heuristic label: ${esc(cal.confidence_label)} · Uncertainty index: ${Number(cal.uncertainty_index)}/100</span></div>
      <p class="s106-calibration-note">Bu faqat tanlangan bitta Writing taskidagi to‘rtta mezon taxminlarining oddiy arifmetik o‘rtachasi; rasmiy IELTS Task bandi yoki yakuniy Writing bandi emas. To‘liq Writing natijasida Task 2 Task 1’dan ikki baravar vaznga ega. Ushbu modul Task 1 va Task 2’ni birlashtirib yakuniy band chiqarmaydi.</p>
      <p>${esc(a.summary)}</p><div class="s106-criteria">${rows}</div>
      <h4>Eng muhim revision priority'lar</h4><ol>${(a.priorities || []).map(x => `<li>${esc(x)}</li>`).join('')}</ol>
      <h4>Noaniqlik sabablari</h4><ul>${[...(cal.uncertainty_flags || []), ...(a.uncertainty_notes || [])].map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      <p class="s106-calibration-note">${esc(cal.note || '')} · Evidence validation: ${cal.evidence_integrity?.passed || 0}/4 · Automatic score adjustment: 0 · Uncertainty index ehtimollik yoki statistical confidence emas.</p>`;
  }
  function getInput() {
    const ctx = taskContext();
    const task = ctx.task === 'task2' ? 'task2' : 'task1';
    const draft = $('[data-s87-draft]')?.value || ctx.draft || '';
    const prompt = $('[data-s87-prompt]')?.value || '';
    const visualType = $('[data-s105-visual-type]')?.value || 'chart';
    const visualBrief = $('[data-s105-visual-brief]')?.value || '';
    const report = g.IELTSBoostStage105WritingGuardrails?.analyse?.({ task, draft, prompt, visualType, visualBrief });
    return { task, day: Number(ctx.day || 1), draft, prompt, visualType, visualBrief, report };
  }
  function turnstileToken() {
    const target = $('[data-s106-turnstile]');
    const id = target && widgetIds.get(target);
    try { return id !== undefined && g.turnstile?.getResponse ? g.turnstile.getResponse(id) : ''; } catch { return ''; }
  }
  function showMessage(message, isError = false) {
    notice = message;
    const box = $('[data-s106-result]');
    if (box) box.innerHTML = `<p class="${isError ? 's106-error' : 's106-note'}">${esc(message)}</p>`;
  }
  async function assess() {
    const button = $('[data-s106-action="assess"]');
    const resultBox = $('[data-s106-result]');
    const consent = $('[data-s106-consent]')?.checked === true;
    const input = getInput();
    if (!configured()) return showMessage('Serverless endpoint yoki Turnstile site key sozlanmagan. Deployment guide’ga qarang.', true);
    if (!consent) return showMessage('Avval AI provayderiga yuborish uchun aniq rozilik belgilang.', true);
    if (!input.prompt.trim() || !input.draft.trim()) return showMessage('Aniq task prompt va to‘liq draft kerak.', true);
    if (input.draft.length > cfg.serverless.max_draft_chars || input.prompt.length > cfg.serverless.max_prompt_chars || input.visualBrief.length > cfg.serverless.max_visual_brief_chars) return showMessage('Matn belgilangan xavfsiz hajm limitidan oshdi.', true);
    if (!input.report || input.report.counts?.blockers > 0) return showMessage('Stage 105 tekshiruvida draft bloklandi. Avval draftni to‘ldiring.', true);
    const token = turnstileToken();
    if (!token) return showMessage('Anti-bot tasdig‘ini yakunlang.', true);
    if (button) { button.disabled = true; button.textContent = 'AI baholayapti…'; }
    if (resultBox) resultBox.textContent = 'Serverless baholash so‘rovi bajarilmoqda…';
    const endpoint = safeEndpoint();
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), cfg.serverless.request_timeout_ms || 50000);
    try {
      const response = await fetch(`${endpoint}/api/assess`, {
        method: 'POST', credentials: 'omit', cache: 'no-store', referrerPolicy: 'no-referrer', signal: controller.signal,
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          task: input.task, prompt: input.prompt, draft: input.draft, visualType: input.visualType,
          visualBrief: input.visualBrief,
          consent: true, turnstileToken: token,
          guardrails: {
            status: input.report.status, counts: input.report.counts, statistics: input.report.statistics,
            findings: input.report.findings.map(f => ({ code: f.code, severity: f.severity, title: f.title }))
          }
        })
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok || !payload.ok) throw new Error(payload.message || payload.error || `Server error ${response.status}`);
      const assessment = payload.assessment;
      const checkedResult = {
        task: input.task,
        confidence: payload.calibration?.confidence_label || 'low',
        criteria: assessment?.criteria || {},
        summary: assessment?.summary || '', priorities: assessment?.priorities || []
      };
      const checked = g.IELTSBoostStage87WritingAssessment?.validate?.(checkedResult, input.task, input.draft, input.prompt, {
        task: input.task, draft: input.draft, prompt: input.prompt, visualType: input.visualType, visualBrief: input.visualBrief
      });
      if (!checked?.valid) throw new Error('Server natijasi ilovaning mustaqil dalil validatsiyasidan o‘tmadi: ' + (checked?.errors || []).join(' '));
      const extra = {
        stage106Calibration: {
          version: payload.calibration.version,
          status: payload.calibration.status,
          uncertaintyIndex: payload.calibration.uncertainty_index,
          confidenceLabel: payload.calibration.confidence_label,
          uncertaintyFlags: payload.calibration.uncertainty_flags,
          evidenceIntegrity: payload.calibration.evidence_integrity,
          benchmarkStatus: payload.calibration.benchmark_status,
          benchmarkAnchorIds: payload.calibration.benchmark_anchor_ids,
          scoreAdjustment: payload.calibration.score_adjustment,
          provider: 'OpenAI Responses API', model: payload.model,
          selfReportedConfidence: assessment.self_reported_confidence,
          scoredAt: new Date().toISOString(), source: 'consent-gated-serverless-ai'
        }
      };
      const saved = g.IELTSBoostStage87WritingAssessment?.save?.({ task: input.task, prompt: input.prompt, draft: input.draft }, checked, extra);
      if (!saved?.ok) throw new Error((saved?.errors || ['Review lokal saqlanmadi.']).join(' '));
      if (resultBox) resultBox.innerHTML = renderResult(payload);
      notice = `AI review saqlandi · ${assessment.task_mean.toFixed(2)}/9 indicative · uncertainty ${payload.calibration.uncertainty_index}/100 · rasmiy IELTS band emas.`;
      const status = $('#s87-status'); if (status) status.textContent = notice;
      resetTurnstile();
      const cmpBtn = $('[data-s106-action="compare"]'); if (cmpBtn) cmpBtn.disabled = false;
      return saved;
    } catch (error) {
      const msg = error?.name === 'AbortError' ? 'So‘rov vaqti tugadi. Qayta urinib ko‘ring.' : String(error?.message || error).slice(0, 420);
      showMessage('Baholash saqlanmadi: ' + msg, true);
      resetTurnstile();
      return { ok: false, error: msg };
    } finally {
      clearTimeout(timeout);
      if (button) { button.disabled = !configured(); button.textContent = 'AI bilan mezonlar bo‘yicha baholash'; }
    }
  }
  function renderSmartFix(result) {
    const criterionNames = {
      task_response_or_achievement: 'Task Achievement / Task Response',
      coherence_and_cohesion: 'Coherence & Cohesion',
      lexical_resource: 'Lexical Resource',
      grammatical_range_and_accuracy: 'Grammatical Range & Accuracy'
    };
    const feedback = result.criterionFeedback.map(row => `<article class="s106-smart-criterion"><h4>${esc(criterionNames[row.criterion] || row.criterion)}</h4><p>${esc(row.explanation)}</p><small>Keyingi qadam: ${esc(row.nextStep)}</small></article>`).join('');
    const issues = result.issues.map((issue, index) => `<article class="s106-smart-issue"><h4>${index + 1}. ${esc(criterionNames[issue.criterion] || issue.criterion)}</h4><blockquote>${esc(issue.originalText)}</blockquote><p><b>Muammo:</b> ${esc(issue.diagnosis)}</p><p><b>Kontekstga mos tahrir:</b> ${esc(issue.suggestedRevision)}</p><p><b>Nega:</b> ${esc(issue.rationale)}</p><p><b>Mustaqil mashq:</b> ${esc(issue.transferTask)}</p><small>Dalil: draftdagi ${issue.start + 1}–${issue.end}-belgilar · confidence ${Math.round(issue.confidence * 100)}% · ma’no saqlanishi model tomonidan tasdiqlangan; o‘quvchi tekshiruvi zarur.</small></article>`).join('');
    const source = result.sourceBasis.map(row => `<li>${esc(row.ref)} — ${esc(row.use)}</li>`).join('');
    return `<section class="s106-smart-result"><div class="s106-result-head"><strong>Smart Fix · ${result.status === 'complete' ? 'Tahlil tayyor' : result.status === 'insufficient-evidence' ? 'Dalil yetarli emas' : 'Inson tekshiruvi tavsiya etiladi'}</strong><span>Rasmiy IELTS score emas · avtomatik ball chiqarilmagan</span></div><h4>To‘rtta IELTS mezoni bo‘yicha diagnostika</h4><div class="s106-criteria">${feedback}</div><h4>Matningizdagi aniq muammolar</h4><div class="s106-smart-issues">${issues || '<p>Bu draftda dalil bilan ko‘rsatiladigan, ishonchli darajada aniq tuzatish topilmadi. Bu matn mukammal degani emas.</p>'}</div><h4>Foydalanilgan manba</h4><ul>${source}</ul><p class="s106-calibration-note">Tuzatishlar individual kontekst va May 2023 IELTS Writing Band Descriptors parafrazalariga tayangan. Publisher kitobi yoki examiner shaxsi ishlatilgan deb da’vo qilinmaydi. Taklifni ko‘r-ko‘rona ko‘chirmang: prompt, ma’no va faktlarni o‘zingiz qayta tekshiring.</p></section>`;
  }
  async function smartFix() {
    const button = $('[data-s106-action="smart-fix"]');
    const resultBox = $('[data-s106-result]');
    const input = getInput();
    const consent = $('[data-s106-consent]')?.checked === true;
    if (!configured()) return showMessage('Smart Fix server endpoint yoki Turnstile site key hali sozlanmagan. Cloudflare Worker deployment secrets va site key kerak.', true);
    if (!consent) return showMessage('Smart Fix uchun ham tashqi AI provayderiga yuborishga alohida rozilik belgilang.', true);
    if (!input.prompt.trim() || !input.draft.trim()) return showMessage('Aniq task prompt va o‘zingiz yozgan draft kerak.', true);
    if (input.draft.length < 20 || input.draft.length > cfg.serverless.max_draft_chars || input.prompt.length > cfg.serverless.max_prompt_chars || input.visualBrief.length > cfg.serverless.max_visual_brief_chars) return showMessage('Draft/prompt hajmi xavfsiz limitdan tashqarida yoki juda qisqa.', true);
    if (!input.report || input.report.counts?.blockers > 0) return showMessage('Stage105 tekshiruvida draft bloklandi. Avval vazifani to‘ldiring.', true);
    const contract = g.IELTSBoostLearningIntelligenceContract;
    const allowedSourceRefs = ['IELTS-Writing-Band-Descriptors-May-2023'];
    const contractRequest = { taskType: input.task, prompt: input.prompt, draft: input.draft, rubricVersion: 'IELTS-Writing-May-2023', allowedSourceRefs };
    const requestCheck = contract?.validateSmartFixRequest?.(contractRequest);
    if (!requestCheck?.valid) return showMessage('Smart Fix request contract xatosi: ' + (requestCheck?.errors || []).join(', '), true);
    const token = turnstileToken();
    if (!token) return showMessage('Anti-bot tasdig‘ini yakunlang. Smart Fix ham alohida server so‘rovi yuboradi.', true);
    if (button) { button.disabled = true; button.textContent = 'Matn va dalillar tahlil qilinmoqda…'; }
    if (resultBox) resultBox.textContent = 'Smart Fix xavfsiz serverless tahlilini bajarmoqda…';
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), cfg.serverless.request_timeout_ms || 50000);
    try {
      const response = await fetch(`${safeEndpoint()}/api/smart-fix`, {
        method: 'POST', credentials: 'omit', cache: 'no-store', referrerPolicy: 'no-referrer', signal: controller.signal,
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ task: input.task, prompt: input.prompt, draft: input.draft, visualBrief: input.visualBrief, consent: true, turnstileToken: token })
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok || !payload.ok || !payload.result) throw new Error(payload.message || payload.error || `Smart Fix server error ${response.status}`);
      const validation = contract.validateSmartFixResult(payload.result, contractRequest);
      if (!validation?.valid) throw new Error('Smart Fix javobi mustaqil evidence/source tekshiruvidan o‘tmadi: ' + (validation?.errors || []).join(', '));
      if (resultBox) resultBox.innerHTML = renderSmartFix(payload.result);
      notice = `Smart Fix yakunlandi · ${payload.result.issues.length} ta aniq dalilli issue · rasmiy IELTS score emas.`;
      const status = $('#s87-status'); if (status) status.textContent = notice;
      resetTurnstile();
      return { ok: true, result: payload.result, stored: false };
    } catch (error) {
      const msg = error?.name === 'AbortError' ? 'Smart Fix so‘rovi vaqti tugadi. Anti-bot tasdig‘ini yangilab qayta urinib ko‘ring.' : String(error?.message || error).slice(0, 420);
      showMessage('Smart Fix natijasi qabul qilinmadi: ' + msg, true);
      resetTurnstile();
      return { ok: false, error: msg };
    } finally {
      clearTimeout(timeout);
      if (button) { button.disabled = !configured(); button.textContent = 'Smart Fix · individual gap tuzatish'; }
    }
  }
  function latestAssessment(task, day) {

    const latest = taskRow(task, day)?.latest;
    if (!latest?.stage106Calibration || !latest.criteria) return null;
    return latest;
  }
  function compareHuman() {
    const ctx = taskContext(), task = ctx.task === 'task2' ? 'task2' : 'task1', day = Number(ctx.day || 1);
    const latest = latestAssessment(task, day);
    if (!latest) return showCompare('Avval Stage 106 AI review’ni saqlang.', true);
    const human = {}, keys = KEYS[task];
    for (const key of keys) {
      const value = $(`[data-s106-human-score="${key}"]`)?.value;
      if (value === undefined || value === '') return showCompare(`${LABELS[key]} uchun inson bahosini tanlang.`, true);
      const n = Number(value); if (!Number.isFinite(n) || n < 0 || n > 9 || Math.round(n * 2) !== n * 2) return showCompare('Inson baholaridan biri noto‘g‘ri.', true);
      human[key] = n;
    }
    const ai = Object.fromEntries(keys.map(k => [k, Number(latest.criteria[k]) ]));
    const deltas = Object.fromEntries(keys.map(k => [k, Number((ai[k] - human[k]).toFixed(2))]));
    const abs = keys.map(k => Math.abs(deltas[k]));
    const mae = Number((abs.reduce((a, b) => a + b, 0) / abs.length).toFixed(2));
    const max = Number(Math.max(...abs).toFixed(2));
    const reviewer = $('[data-s106-reviewer]')?.value || 'teacher';
    const record = {
      id: `s106-compare-${task}-${day}-${Date.now()}`, task, day, aiRecordId: latest.id,
      reviewerType: reviewer, aiScores: ai, humanScores: human, criterionDeltas: deltas,
      meanAbsoluteError: mae, maxAbsoluteError: max, savedAt: new Date().toISOString(),
      localOnly: true, usedForModelTraining: false,
      interpretation: 'Comparison only. One review does not calibrate or retrain the AI model.'
    };
    CORE.updateState(state => {
      state.stage106WritingAssessment = state.stage106WritingAssessment || { schema: 1, byDay: {} };
      const root = state.stage106WritingAssessment; root.byDay = root.byDay || {};
      root.byDay[String(day)] = root.byDay[String(day)] || {};
      const bucket = root.byDay[String(day)][task] = root.byDay[String(day)][task] || { comparisons: [] };
      bucket.comparisons = Array.isArray(bucket.comparisons) ? bucket.comparisons : [];
      bucket.comparisons.push(record); bucket.comparisons = bucket.comparisons.slice(-100);
    }, false);
    showCompare(`<strong>Human–AI taqqoslash saqlandi</strong><br>MAE: <b>${mae.toFixed(2)}</b> · Eng katta farq: <b>${max.toFixed(2)}</b><br>${keys.map(k => `${esc(LABELS[k])}: AI ${ai[k]} · Human ${human[k]} · Δ ${deltas[k] > 0 ? '+' : ''}${deltas[k]}`).join('<br>')}<br><small>Bu natija modelni qayta o‘qitmaydi va AI bahosini avtomatik o‘zgartirmaydi.</small>`);
    return record;
  }
  function showCompare(html, error = false) {
    const box = $('[data-s106-compare-output]'); if (box) box.innerHTML = `<div class="${error ? 's106-error' : 's106-note'}">${html}</div>`;
  }
  function action(event) {
    const button = event.target.closest?.('[data-s106-action]');
    if (!button) return;
    const actionName = button.dataset.s106Action;
    if (actionName === 'assess') { event.preventDefault(); assess(); }
    else if (actionName === 'smart-fix') { event.preventDefault(); smartFix(); }
    else if (actionName === 'compare') { event.preventDefault(); compareHuman(); }
  }
  async function init() {
    if (ready) return info();
    if (!CORE?.getStateSnapshot || !CORE?.updateState || !g.IELTSBoostStage87WritingAssessment || !g.IELTSBoostStage105WritingGuardrails) throw new Error('Stage106 requires Stage87 and Stage105 writing modules.');
    const [response, rubricResponse] = await Promise.all([
      fetch(CONFIG_URL, { cache: 'no-cache', credentials: 'same-origin' }),
      fetch(RUBRIC_URL, { cache: 'no-cache', credentials: 'same-origin' })
    ]);
    if (!response.ok) throw new Error('Stage106 config HTTP ' + response.status);
    if (!rubricResponse.ok) throw new Error('Stage106 rubric map HTTP ' + rubricResponse.status);
    [cfg, rubricData] = await Promise.all([response.json(), rubricResponse.json()]);
    const rubricKeys = ['coherence_cohesion', 'lexical_resource', 'grammatical_range_accuracy'];
    const allRubricDescriptors = [rubricData.task1?.task_achievement, rubricData.task2?.task_response, ...rubricKeys.map(k => rubricData.shared?.[k])];
    if (rubricData.release !== VERSION || !String(rubricData.descriptor_source || '').includes('May 2023') || allRubricDescriptors.some(x => !x || Object.keys(x.band_cues || {}).length !== 10)) throw new Error('Stage106 May 2023 rubric map contract invalid.');
    if (cfg.stage !== 106 || cfg.release !== VERSION || cfg.assessment?.criteria_within_task_weight !== 0.25 || cfg.assessment?.task1_share !== 1/3 || cfg.assessment?.task2_share !== 2/3 || cfg.calibration?.benchmark_anchors?.length !== 4 || cfg.privacy?.explicit_consent_required !== true) throw new Error('Stage106 configuration contract invalid.');
    d.addEventListener('click', action, true);
    ready = true;
    return info();
  }
  function info() {
    return { ready, version: VERSION, provider: 'openai-responses', serverConfigured: configured(), serverlessEndpoint: Boolean(safeEndpoint()), turnstileSiteKeyConfigured: Boolean(cfg?.serverless?.turnstile_site_key), task1Criteria: 4, task2Criteria: 4, benchmarkAnchors: cfg?.calibration?.benchmark_anchors?.length || 0, benchmarkStatisticallyCalibrated: false, descriptorUpdate: 'May 2023', rubricBandsPerCriterion: 10, humanComparison: true, explicitConsent: true, serverStoresDraft: false, apiKeyClientSide: false };
  }
  g.IELTSBoostStage106WritingScoring = Object.freeze({ version: VERSION, init, info, renderUI, assess, smartFix, compareHuman });
})(window, document);

  });
  registry.register("assets/js/stages/stage107-writing-revision.js", function stage4Factory_5() {
/* Stage 107 · Evidence-led Writing revision and lexical intelligence.
 * All analysis and revision history stays on-device. No essay is uploaded by this module.
 * Lexical sources are user-imported ACL/AWL or the existing IELTS Boost contextual seed bank.
 */
(function (g, d) {
  'use strict';
  const VERSION = '107.0.0-writing-revision-lexical-intelligence';
  const AWL_EXPECTED = 570;
  const MAX_IMPORT_BYTES = 2 * 1024 * 1024;
  const MAX_FAMILIES = 700;
  const CORE = g.__IELTS_BOOST_CORE__;
  const $ = (s, root = d) => root.querySelector(s);
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const WORD_RE = /[A-Za-z]+(?:['’][A-Za-z]+)*(?:-[A-Za-z]+)*/g;
  const STOP = new Set(('a an the and or but if then than so because as at by for from in into of on onto to with without about above after before between during through under over against around among is are was were be been being am do does did have has had can could may might must shall should will would i you he she it we they me him her us them my your his its our their this that these those there here who whom which what when where why how very more most less least some any many much few several each every both all another other same such own not no yes also just only still even quite rather especially generally overall firstly secondly finally moreover however therefore thus instead while whereas'.split(/\s+/)));
  const VERB_HINTS = new Set(('be am is are was were been being have has had do does did can could may might must shall should will would become becomes became make makes made take takes took give gives gave get gets got go goes went gone work works worked study studies studied learn learns learned learnt improve improves improved increase increases increased decrease decreases decreased rise rises rose fall falls fell remain remains remained affect affects affected cause causes caused lead leads led provide provides provided require requires required support supports supported show shows showed suggest suggests suggested indicate indicates indicated consider considers considered believe believes believed think thinks thought argue argues argued claim claims claimed explain explains explained demonstrate demonstrates demonstrated represent represents represented'.split(/\s+/)));
  const ACADEMIC_ACTIONS = [
    ['clarify-claim', 'Asosiy fikrni aniqroq ayt', 'Paragrafning birinchi yoki ikkinchi gapida bitta asosiy da’vo borligini tekshir.'],
    ['add-reason', 'Sababni rivojlantir', '“Why?” savoliga javob beradigan sabab yoki mexanizmni izohla.'],
    ['add-example', 'Mos dalil yoki misol qo‘sh', 'Misolni mavzuga bog‘la va u da’voni qanday qo‘llab-quvvatlashini tushuntir.'],
    ['explain-effect', 'Natija yoki ta’sirni och', 'Da’vo va uning oqibati o‘rtasidagi bog‘lanishni aniq ko‘rsat.'],
    ['tighten-link', 'Mantiqiy bog‘lanishni kuchaytir', 'Gaplar bir xil fikrni takrorlamasdan, oldingi fikrni keyingi bosqichga olib o‘tsin.'],
    ['check-scope', 'Fikr doirasini tekshir', 'Juda keng, mutlaq yoki dalilsiz umumlashtirishni aniqroq chegarala.'],
    ['verify-data', 'Ma’lumotni manba bilan tekshir', 'Task 1 bo‘lsa, har bir raqam, birlik, yil va trendni o‘quvchi kiritgan visual brief bilan solishtir.'],
    ['improve-precision', 'So‘z tanlovini aniqlashtir', 'Umumiy yoki noaniq so‘z o‘rniga aynan shu kontekstga mos ifodani tanla.']
  ];
  let cfg = null, stage58 = null, ready = false, latest = null, latestInput = null, selectedIndex = 0, message = '';

  function snapshot() { return CORE?.getStateSnapshot?.() || {}; }
  function root() {
    const raw = snapshot().stage107WritingRevision;
    if (!raw || typeof raw !== 'object') return { schema: 1, awl: { entries: [], sourceImport: null }, revisions: [] };
    return {
      schema: 1,
      awl: { entries: Array.isArray(raw.awl?.entries) ? raw.awl.entries : [], sourceImport: raw.awl?.sourceImport || null },
      revisions: Array.isArray(raw.revisions) ? raw.revisions : []
    };
  }
  function mutate(fn) {
    if (!CORE?.updateState) throw new Error('Stage 107: local state API mavjud emas.');
    CORE.updateState(state => {
      const box = state.stage107WritingRevision && typeof state.stage107WritingRevision === 'object'
        ? state.stage107WritingRevision : { schema: 1, awl: { entries: [], sourceImport: null }, revisions: [] };
      box.schema = 1;
      box.awl = box.awl && typeof box.awl === 'object' ? box.awl : { entries: [], sourceImport: null };
      box.awl.entries = Array.isArray(box.awl.entries) ? box.awl.entries : [];
      box.revisions = Array.isArray(box.revisions) ? box.revisions : [];
      fn(box);
      state.stage107WritingRevision = box;
    }, false);
  }
  function tidy(v) { return String(v ?? '').replace(/[\u00a0\t]+/g, ' ').replace(/\s+/g, ' ').trim(); }
  function norm(v) { return tidy(v).toLocaleLowerCase('en-GB').replace(/[’]/g, "'").replace(/[^a-z0-9' -]/g, ' ').replace(/\s+/g, ' ').trim(); }
  function words(v) { return String(v ?? '').match(WORD_RE) || []; }
  function countWords(v) { return words(v).length; }
  function tokens(v) { return words(v).map(x => x.toLocaleLowerCase('en-GB').replace(/[’]/g, "'")); }
  function splitParagraphs(v) { return String(v ?? '').trim().split(/\r?\n\s*\r?\n/).map(x => x.trim()).filter(Boolean); }
  function splitSentences(v) {
    return String(v ?? '').replace(/\b(?:e\.g|i\.e|etc)\./gi, x => x.replace('.', '¤'))
      .split(/[.!?]+(?:[”’"')\]]*)?(?:\s+|$)/).map(x => x.replace(/¤/g, '.').trim()).filter(Boolean);
  }
  function unique(items) { return [...new Set(items)]; }
  function frequency(list) { const out = new Map(); list.forEach(x => out.set(x, (out.get(x) || 0) + 1)); return out; }
  function currentContext() { return g.IELTSBoostStage86WritingStudio?.getContext?.() || { day: 1, task: 'task1', draft: '' }; }
  function currentDraft() {
    const ctx = currentContext();
    return $('[data-s87-draft]')?.value ?? $('[data-s86-draft]')?.value ?? ctx.draft ?? '';
  }
  function currentPrompt() { return $('[data-s87-prompt]')?.value || ''; }
  function currentVisualBrief() { return $('[data-s105-visual-brief]')?.value || ''; }
  function aclRows() {
    try { return g.IELTSBoostStage103ACL?.allEntries?.() || []; } catch (_) { return []; }
  }
  function aclPhrase(row) { return [row.prefix, row.component1, row.component2, row.suffix].filter(Boolean).join(' '); }
  function aclMatches(text) {
    const body = ` ${norm(text)} `;
    return aclRows().filter(row => {
      const phrase = norm(aclPhrase(row));
      if (!phrase) return false;
      return body.includes(` ${phrase} `);
    }).map(row => ({ id: String(row.id), phrase: aclPhrase(row), category: row.category || `${row.pos1}-${row.pos2}`, sourceKind: row.sourceKind || 'imported-acl' }));
  }
  function nearAclCandidates(text) {
    const rows = aclRows();
    if (!rows.length) return [];
    const sentences = splitSentences(text).map(tokens);
    const output = [];
    const exactIds = new Set(aclMatches(text).map(x => x.id));
    // Index sentence-local n-gram positions once. This avoids rescanning every
    // sentence for both components of all 2,469 ACL rows on each paragraph render.
    const componentTokens = rows.flatMap(row => [tokens(row.component1 || '').length, tokens(row.component2 || '').length]);
    const maxN = Math.min(8, Math.max(1, ...componentTokens));
    const indexed = sentences.map(sentence => {
      const positions = new Map();
      for (let n = 1; n <= maxN; n++) {
        for (let i = 0; i + n <= sentence.length; i++) {
          const key = sentence.slice(i, i + n).join(' ');
          if (!positions.has(key)) positions.set(key, []);
          positions.get(key).push(i);
        }
      }
      return positions;
    });
    for (const row of rows) {
      const first = tokens(row.component1 || ''), second = tokens(row.component2 || '');
      if (!first.length || !second.length) continue;
      const firstKey = first.join(' '), secondKey = second.join(' ');
      let match = null;
      for (const positions of indexed) {
        const left = positions.get(firstKey) || [], right = positions.get(secondKey) || [];
        if (!left.length || !right.length) continue;
        const rightSet = new Set(right), leftSet = new Set(left);
        for (const a of left) {
          for (let gap = 0; gap <= 3; gap++) {
            if (rightSet.has(a + first.length + gap)) { match = { phrase: aclPhrase(row), gap, order: 'expected' }; break; }
          }
          if (match) break;
        }
        if (!match) for (const b of right) {
          for (let gap = 0; gap <= 3; gap++) {
            if (leftSet.has(b + second.length + gap)) { match = { phrase: aclPhrase(row), gap, order: 'reversed' }; break; }
          }
          if (match) break;
        }
        if (match) break;
      }
      if (match && !exactIds.has(String(row.id))) output.push({ id: String(row.id), ...match, category: row.category || `${row.pos1}-${row.pos2}` });
      if (output.length >= 24) break;
    }
    return output;
  }
  function awlMatches(text) {
    const bank = root().awl.entries;
    if (!bank.length) return [];
    const body = new Set(tokens(text));
    const found = [];
    for (const row of bank) {
      const variants = [row.headword, ...(row.forms || [])].flatMap(x => tokens(x));
      const hit = unique(variants).filter(x => x && body.has(x));
      if (hit.length) found.push({ headword: row.headword, matchedForms: hit, sublist: row.sublist || null });
    }
    return found;
  }
  function contentTerms(text) {
    return tokens(text).filter(x => x.length >= 4 && !STOP.has(x) && !/^\d+$/.test(x));
  }
  function ngrams(terms, n) {
    const out = [];
    for (let i = 0; i <= terms.length - n; i++) out.push(terms.slice(i, i + n).join(' '));
    return out;
  }
  function promptEcho(prompt, draft) {
    const p = contentTerms(prompt), body = ` ${norm(draft)} `;
    const phrases = [];
    for (const n of [4, 3, 2]) {
      const counts = frequency(ngrams(p, n));
      for (const [phrase, pCount] of counts) {
        const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const hits = (body.match(new RegExp(` ${escaped} `, 'g')) || []).length;
        if (pCount === 1 && hits > 0) phrases.push({ phrase, n, occurrences: hits });
      }
    }
    return phrases.sort((a, b) => b.n - a.n || b.occurrences - a.occurrences).slice(0, 16);
  }
  function repeatedTerms(text, prompt) {
    const counts = frequency(contentTerms(text));
    const promptSet = new Set(contentTerms(prompt));
    return [...counts.entries()].filter(([term, count]) => count >= 3)
      .map(([term, count]) => ({ term, count, alsoInPrompt: promptSet.has(term) }))
      .sort((a, b) => b.count - a.count || a.term.localeCompare(b.term)).slice(0, 20);
  }
  function grammarChecks(text) {
    const findings = [];
    const source = String(text || '');
    const add = (code, severity, title, example, guidance, scope = 'sentence') => findings.push({ code, severity, title, example: String(example || '').slice(0, 150), guidance, scope });
    const duplicate = source.match(/\b([A-Za-z]{2,})\s+\1\b/ig);
    if (duplicate?.length) add('repeated-adjacent-word', 'medium', 'Yonma-yon takrorlangan so‘z', duplicate.slice(0, 3).join('; '), 'Takror tasodifiymi yoki ataylab urg‘u berilganmi, tekshir; tasodifiy bo‘lsa bittasini olib tashla.');
    const badArticles = [...source.matchAll(/\b(an)\s+([bcdfghjklmnpqrstvwxyz][a-z-]{2,})\b|\b(a)\s+([aeiou][a-z-]{2,})\b/ig)];
    if (badArticles.length) add('article-sound-check', 'low', 'A/an artiklini talaffuz bo‘yicha tekshir', badArticles.slice(0, 4).map(m => m[0]).join('; '), 'A/an tanlovi harfga emas, keyingi so‘zning boshlang‘ich tovushiga bog‘liq. Qisqartmalar va istisnolarni qo‘lda tekshir.');
    const thirdPerson = [...source.matchAll(/\b(he|she|it|this|that|the government|the company|the system|each person|every student)\s+(go|do|have|make|take|give|get|work|study|learn|increase|decrease|rise|fall|remain|affect|cause|lead|provide|require|support|show|suggest|indicate|consider|believe|think|argue|claim|explain|demonstrate)\b/ig)];
    if (thirdPerson.length) add('possible-third-person-agreement', 'medium', 'Subject–verb agreement ehtimoli', thirdPerson.slice(0, 4).map(m => m[0]).join('; '), 'Present simple’da he/she/it yoki birlik subject odatda -s/-es shaklidagi fe’lni talab qiladi. Modal fe’l yoki boshqa zamon bo‘lsa, signal mos kelmasligi mumkin.');
    const pluralIs = [...source.matchAll(/\b(people|children|students|governments|companies|individuals|students|many people|these factors|those problems)\s+is\b/ig)];
    if (pluralIs.length) add('possible-plural-copula', 'medium', 'Ko‘plik subject bilan “is” ehtimoli', pluralIs.slice(0, 4).map(m => m[0]).join('; '), 'Subject birlik yoki ko‘plik ekanini va gapdagi haqiqiy ega nimani anglatishini qayta tekshir.');
    const didPast = [...source.matchAll(/\b(did|does|do)\s+([a-z]{3,}ed)\b/ig)];
    if (didPast.length) add('possible-auxiliary-base-form', 'medium', 'Yordamchi fe’ldan keyingi fe’l shaklini tekshir', didPast.slice(0, 3).map(m => m[0]).join('; '), 'Do/does/did’dan keyin odatda base form ishlatiladi; bu signal sifatdosh yoki boshqa konstruksiyani noto‘g‘ri belgilashi mumkin.');
    const doubleComparatives = [...source.matchAll(/\bmore\s+(easier|better|faster|slower|cheaper|bigger|smaller|higher|lower|stronger|weaker|worse|larger|shorter|longer)\b/ig)];
    if (doubleComparatives.length) add('double-comparative-check', 'medium', 'Ikki karra comparative shakl ehtimoli', doubleComparatives.slice(0, 4).map(m => m[0]).join('; '), 'More + -er comparative ko‘pincha ikki karra darajalanish bo‘ladi. Istisno kontekst va so‘z turkumini tekshir.');
    const discussAbout = [...source.matchAll(/\bdiscuss\s+about\b/ig)];
    if (discussAbout.length) add('discuss-about', 'medium', '“Discuss about” birikmasini tekshir', discussAbout.slice(0, 3).map(m => m[0]).join('; '), 'Discuss fe’li odatda bevosita object oladi; “discuss the issue” shaklini tekshir.');
    const despiteOf = [...source.matchAll(/\bdespite\s+of\b/ig)];
    if (despiteOf.length) add('despite-of', 'medium', '“Despite of” birikmasini tekshir', despiteOf.slice(0, 3).map(m => m[0]).join('; '), 'Despite’dan keyin ot/gerund to‘g‘ridan-to‘g‘ri keladi; “in spite of” esa of bilan ishlatiladi.');
    const uncountables = [...source.matchAll(/\b(informations|advices|homeworks|furnitures|equipments|knowledges)\b/ig)];
    if (uncountables.length) add('uncountable-noun-form', 'medium', 'Uncountable noun ko‘plik shaklida ishlatilgan bo‘lishi mumkin', unique(uncountables.map(m => m[0].toLowerCase())).join('; '), 'Information, advice, homework, furniture, equipment va knowledge odatda uncountable. Kerak bo‘lsa “pieces/items of …” ishlat.');
    const althoughBut = [...source.matchAll(/\balthough\b[^.!?]{0,220}\bbut\b/ig)];
    if (althoughBut.length) add('although-but-check', 'low', 'Although + but konstruktsiyasini tekshir', althoughBut.slice(0, 2).map(m => m[0].slice(0, 100)).join(' / '), 'Although bilan boshlangan concessive clause’da but’ni qo‘shish ko‘pincha ortiqcha; gap tuzilishini tekshir.');
    const longSentences = splitSentences(source).filter(s => countWords(s) > 35);
    if (longSentences.length) add('long-sentence-review', 'low', 'Juda uzun gaplar', `${longSentences.length} ta gapda 35+ so‘z bor.`, 'Gapni avtomatik bo‘lish shart emas. Har bir clause aniq, grammatik jihatdan boshqariladigan va mantiqan bog‘langanini tekshir.');
    const fragments = splitSentences(source).filter(s => {
      const ts = tokens(s);
      if (ts.length < 3 || ts.length > 5) return false;
      return !ts.some(t => VERB_HINTS.has(t));
    });
    if (fragments.length) add('possible-fragment', 'low', 'Qisqa fragment ehtimoli', fragments.slice(0, 3).join(' / '), 'Bu to‘liq gap, sarlavha yoki ataylab qisqa konstruktsiya bo‘lishi mumkin. Finite verb va gapning vazifasini qo‘lda tekshir.');
    return findings;
  }
  function paragraphAnalysis(paragraph, index, prompt, task, visualBrief) {
    const pContent = contentTerms(paragraph), sentences = splitSentences(paragraph);
    const freq = frequency(pContent), repeats = [...freq.entries()].filter(([, n]) => n >= 2).map(([term, count]) => ({ term, count }));
    const promptSet = new Set(contentTerms(prompt));
    const echo = unique(pContent.filter(term => promptSet.has(term)));
    const starts = sentences.map(s => tokens(s)[0]).filter(Boolean), starterRepeats = [...frequency(starts).entries()].filter(([, n]) => n >= 2);
    const grammar = grammarChecks(paragraph);
    const collocations = aclMatches(paragraph), nearCollocations = nearAclCandidates(paragraph), awl = awlMatches(paragraph);
    const longSentences = sentences.filter(s => countWords(s) > 35).length;
    const veryShort = sentences.filter(s => countWords(s) <= 5).length;
    const findings = [];
    if (countWords(paragraph) < 35 && task === 'task2') findings.push({ code: 'short-development', severity: 'low', title: 'Paragraf qisqa — rivojlantirishni tekshir', detail: 'Task 2 body paragraph uchun fikr, sabab va izoh yetarliligini ko‘rib chiq.' });
    if (echo.length >= 4) findings.push({ code: 'prompt-echo', severity: 'medium', title: 'Savol leksikasiga yuqori qaytish', detail: `${echo.slice(0, 8).join(', ')} kabi prompt atamalari ushbu paragrafda qayta ishlatilgan. Ba’zilari zarur termin bo‘lishi mumkin.` });
    if (repeats.length) findings.push({ code: 'lexical-repetition', severity: 'low', title: 'Mazmunli so‘z takrorlari', detail: repeats.slice(0, 6).map(x => `${x.term} ×${x.count}`).join(', ') });
    if (starterRepeats.length) findings.push({ code: 'sentence-starter-repetition', severity: 'low', title: 'Bir xil gap boshlanishi takrorlangan', detail: starterRepeats.map(x => `${x[0]} ×${x[1]}`).join(', ') });
    if (longSentences) findings.push({ code: 'long-sentence', severity: 'low', title: 'Uzun gap(lar)ni qayta ko‘rib chiq', detail: `${longSentences} ta gap 35 so‘zdan uzun.` });
    if (veryShort >= 2) findings.push({ code: 'short-sentence-cluster', severity: 'low', title: 'Ko‘p qisqa gaplar', detail: `${veryShort} ta gap 5 yoki undan kam so‘zdan iborat. Qisqa gaplarning vazifasini tekshir.` });
    if (grammar.length) findings.push({ code: 'grammar-review', severity: grammar.some(x => x.severity === 'medium') ? 'medium' : 'low', title: 'Grammatika bo‘yicha tekshiruv signallari', detail: `${grammar.length} ta heuristic signal; avtomatik hukm emas.` });
    if (task === 'task1' && visualBrief.trim()) {
      const values = [...paragraph.matchAll(/\b\d+(?:,\d{3})*(?:\.\d+)?\s?%?\b/g)].map(x => x[0]);
      const briefNorm = norm(visualBrief);
      const unmatched = values.filter(v => !briefNorm.includes(norm(v)));
      if (unmatched.length) findings.push({ code: 'visual-value-check', severity: 'medium', title: 'Visual brief bilan tekshiriladigan qiymatlar', detail: unmatched.slice(0, 5).join(', ') + ' — hosila hisob yoki format farqi bo‘lishi mumkin; qo‘lda solishtir.' });
    }
    const severityWeight = { high: 24, medium: 13, low: 6 };
    let priority = findings.reduce((sum, item) => sum + (severityWeight[item.severity] || 0), 0);
    priority += Math.min(18, repeats.reduce((sum, x) => sum + Math.max(0, x.count - 2) * 3, 0));
    priority += Math.min(12, echo.length * 2);
    priority += Math.min(10, starterRepeats.length * 3);
    // Correct lexical evidence is not a weakness; never increase priority just because ACL/AWL is used.
    priority = Math.min(100, Math.round(priority));
    return {
      index, text: paragraph, wordCount: countWords(paragraph), sentenceCount: sentences.length,
      priorityIndex: priority, findings, repeatedTerms: repeats, promptEcho: echo,
      grammar, collocations, nearCollocations, awl, sentenceStarterRepeats: starterRepeats.map(x => x[0])
    };
  }
  function phraseInText(text, phrase) {
    const target = norm(phrase);
    return !!target && (` ${norm(text)} `).includes(` ${target} `);
  }
  function contextualAlternatives(draft) {
    const bank = stage58?.items || [];
    return bank.filter(item => phraseInText(draft, item.headword.replace(/\s*\([^)]*\)\s*/g, ' ')))
      .map(item => ({ headword: item.headword, category: item.category, alternatives: (item.alternatives || []).slice(0, 4), warning: item.warning || 'Variantlar kontekstga bog‘liq; to‘g‘ridan-to‘g‘ri almashtiriladigan sinonimlar emas.' })).slice(0, 12);
  }
  function contextualReplacementReview(draft) {
    const bank = stage58?.items || [];
    const findings = [];
    // Compare inside each paragraph; using a headword in paragraph 2 must not
    // hide a context shift where a possible substitute appears in paragraph 1.
    splitParagraphs(draft).forEach((paragraph, paragraphIndex) => {
      if (findings.length >= 16) return;
      for (const item of bank) {
        const sourcePresent = phraseInText(paragraph, item.headword.replace(/\s*\([^)]*\)\s*/g, ' '));
        for (const alternative of (item.alternatives || [])) {
          if (phraseInText(paragraph, alternative.term) && !sourcePresent) {
            findings.push({ paragraphIndex, headword: item.headword, alternative: alternative.term, nuance: alternative.nuance, category: item.category, warning: item.warning || 'Mazkur ifoda faqat ma’no va sintaksis mos kelsa ishlatiladi.' });
          }
        }
        if (findings.length >= 16) break;
      }
    });
    return findings;
  }
  function coachingActions(paragraph) {
    const map = {
      'short-development': ['add-reason','add-example','explain-effect'],
      'prompt-echo': ['clarify-claim','improve-precision'],
      'lexical-repetition': ['improve-precision'],
      'sentence-starter-repetition': ['tighten-link'],
      'long-sentence': ['tighten-link'],
      'grammar-review': ['clarify-claim'],
      'visual-value-check': ['verify-data']
    };
    const ids = new Set(paragraph.findings.flatMap(f => map[f.code] || []));
    if (!ids.size) ids.add('check-scope');
    return ACADEMIC_ACTIONS.filter(x => ids.has(x[0])).map(x => ({ id: x[0], title: x[1], guidance: x[2] }));
  }
  function analyse(input = {}) {
    const task = input.task === 'task2' ? 'task2' : 'task1';
    const draft = String(input.draft || '').trim();
    const prompt = String(input.prompt || '').trim();
    const visualBrief = String(input.visualBrief || '').trim();
    const paragraphs = splitParagraphs(draft).map((p, i) => paragraphAnalysis(p, i, prompt, task, visualBrief));
    const weakest = paragraphs.slice().sort((a, b) => b.priorityIndex - a.priorityIndex || a.index - b.index)[0] || null;
    return {
      task, wordCount: countWords(draft), paragraphCount: paragraphs.length,
      weakestParagraphIndex: weakest?.index ?? -1,
      weakestPriorityIndex: weakest?.priorityIndex ?? 0,
      paragraphs,
      repeatedTerms: repeatedTerms(draft, prompt),
      promptEchoPhrases: promptEcho(prompt, draft),
      contextualAlternatives: contextualAlternatives(draft),
      contextualReplacementReview: contextualReplacementReview(draft),
      collocations: aclMatches(draft), nearCollocations: nearAclCandidates(draft), awlMatches: awlMatches(draft),
      aclSourceCount: aclRows().length,
      aclComplete: !!g.IELTSBoostStage103ACL?.info?.().fullImport,
      awlImportedCount: root().awl.entries.length,
      awlShapeVerified: root().awl.entries.length === AWL_EXPECTED && !!root().awl.sourceImport?.shapeVerified,
      awlSourceAuthenticated: false,
      grammar: grammarChecks(draft),
      disclaimers: [
        'Weakest-paragraph priority — local heuristic, not an IELTS band or semantic examiner judgement.',
        'Grammar signals — pattern-based suggestions; false positives and missed errors are possible.',
        'No synonym is automatically substituted. Every alternative requires context review.',
        'ACL matches are evidence of presence, not proof that the collocation is semantically or grammatically correct.'
      ]
    };
  }
  function getSavedRevisions(task, day) {
    return root().revisions.filter(r => r.task === task && Number(r.day) === Number(day)).sort((a, b) => String(b.savedAt).localeCompare(String(a.savedAt))).slice(0, 12);
  }
  function priorityLabel(n) { return n >= 50 ? 'Yuqori revision ustuvorligi' : n >= 25 ? 'O‘rta revision ustuvorligi' : n > 0 ? 'Past revision ustuvorligi' : 'Kuchli signal aniqlanmadi'; }
  function renderAlternatives(items) {
    if (!items.length) return '<p class="s107-muted">Kontekst bankidagi aniq headword’lar topilmadi. Bu sinonim yo‘q degani emas; o‘zboshimchalik bilan sinonim yaratilmadi.</p>';
    return items.map(item => `<article class="s107-alt"><header><b>${esc(item.headword)}</b><small>${esc(item.category)}</small></header><ul>${item.alternatives.map(a => `<li><b>${esc(a.term)}</b> — ${esc(a.nuance)}</li>`).join('')}</ul><p>${esc(item.warning || '')}</p></article>`).join('');
  }
  function renderResults(report) {
    if (!report || !report.paragraphs.length) return '<p class="s107-empty">Avval Writing Studio’da draft yozing va task promptini kiriting.</p>';
    const pCards = report.paragraphs.map(p => `<article class="s107-paragraph ${p.index === report.weakestParagraphIndex ? 'is-weakest' : ''}">
      <div class="s107-paragraph-head"><b>Paragraf ${p.index + 1}</b><span>Revision priority ${p.priorityIndex}/100</span></div>
      <p>${esc(p.text.slice(0, 290))}${p.text.length > 290 ? '…' : ''}</p>
      <small>${p.wordCount} words · ${p.sentenceCount} sentences · ${esc(priorityLabel(p.priorityIndex))}</small>
      ${p.findings.length ? `<ul>${p.findings.map(f => `<li><b>${esc(f.title)}</b> — ${esc(f.detail)}</li>`).join('')}</ul>` : '<p class="s107-ok">Heuristic signal kam; baribir mazmun va dalilni o‘zingiz tekshiring.</p>'}
      <button type="button" data-s107-select="${p.index}">${p.index === report.weakestParagraphIndex ? 'Eng zaif paragrafni qayta ishlash' : 'Ushbu paragrafni tanlash'}</button>
    </article>`).join('');
    const repeats = report.repeatedTerms.length ? report.repeatedTerms.map(x => `<span class="s107-chip">${esc(x.term)} ×${x.count}${x.alsoInPrompt ? ' · prompt' : ''}</span>`).join('') : '<p class="s107-muted">3+ marta takrorlangan mazmunli so‘z topilmadi.</p>';
    const echoes = report.promptEchoPhrases.length ? report.promptEchoPhrases.map(x => `<li><b>${esc(x.phrase)}</b> — draft’da ${x.occurrences} marta uchraydi. Faqat zarur bo‘lsa, fikrni qayta tuzing; muhim terminlarni majburan almashtirmang.</li>`).join('') : '<li>2–4 so‘zli aniq prompt iborasi takrori topilmadi.</li>';
    const grammar = report.grammar.length ? report.grammar.map(x => `<li><b>${esc(x.title)}</b> — ${esc(x.example)}<small>${esc(x.guidance)}</small></li>`).join('') : '<li>Cheklangan local pattern check’da grammatik signal topilmadi. Bu xatosiz degani emas.</li>';
    const colloc = report.collocations.length ? report.collocations.slice(0, 20).map(x => `<span class="s107-chip">${esc(x.phrase)} · ${esc(x.sourceKind)}</span>`).join('') : '<p class="s107-muted">Hozirgi ACL bankida aniq match topilmadi. Import qilinmagan iboralar tekshirilmagan hisoblanadi.</p>';
    const nearColloc = report.nearCollocations.length ? `<p class="s107-muted">Possible separated component pairs — manual check only:</p><ul>${report.nearCollocations.slice(0, 8).map(x => `<li>${esc(x.phrase)} · ${x.order === 'reversed' ? 'component order may be reversed' : `components separated by ${x.gap} word(s)`}; this is not automatically an error.</li>`).join('')}</ul>` : ''; 
    const awl = report.awlMatches.length ? report.awlMatches.slice(0, 30).map(x => `<span class="s107-chip">${esc(x.headword)}${x.matchedForms.length ? ` · ${esc(x.matchedForms.join(', '))}` : ''}</span>`).join('') : '<p class="s107-muted">AWL manbasini import qilmagansiz yoki essay’da match topilmadi.</p>';
    return `<div class="s107-summary"><div><b>${report.wordCount}</b><small>essay words</small></div><div><b>${report.paragraphCount}</b><small>paragraphs</small></div><div><b>${report.aclSourceCount}</b><small>ACL source entries</small></div><div><b>${report.awlImportedCount}</b><small>AWL families imported</small></div></div>
      ${report.weakestParagraphIndex >= 0 ? `<div class="s107-weakest"><span>ENG USTUVOR QAYTA ISHLASH</span><b>Paragraf ${report.weakestParagraphIndex + 1} · ${report.weakestPriorityIndex}/100</b><p>${esc(priorityLabel(report.weakestPriorityIndex))}. Bu IELTS band emas; faqat kuzatilgan signallar bo‘yicha ustuvorlik.</p><button type="button" data-s107-select="${report.weakestParagraphIndex}">Weakest paragraph’ni tanlash</button></div>` : ''}
      <div class="s107-grid">${pCards}</div>
      <details class="s107-detail" open><summary>Prompt repetition & lexical echo</summary><div class="s107-chip-row">${repeats}</div><ul>${echoes}</ul><p class="s107-muted">Paraphrase — ma’noni saqlab, gap tuzilishi yoki ifoda usulini o‘zgartirish; har bir keyword’ni sinonimga almashtirish emas.</p></details>
      <details class="s107-detail"><summary>Contextual paraphrase candidates</summary>${renderAlternatives(report.contextualAlternatives)}</details>
      <details class="s107-detail"><summary>Possible synonym replacement review</summary>${report.contextualReplacementReview.length ? `<ul>${report.contextualReplacementReview.map(x => `<li><b>Paragraf ${x.paragraphIndex + 1}:</b> <b>${esc(x.alternative)}</b> may be used in place of <b>${esc(x.headword)}</b> · ${esc(x.nuance)}<small>${esc(x.warning)} Context and grammar still require human review; this is not an error verdict.</small></li>`).join('')}</ul>` : '<p class="s107-muted">Existing contextual bank alternatives requiring a replacement review were not found. This does not prove that every synonym choice is correct.</p>'}</details>
      <details class="s107-detail"><summary>Grammar pattern review</summary><ul>${grammar}</ul><p class="s107-muted">Ushbu tekshiruv to‘liq grammar checker emas; o‘quvchi yoki ustoz kontekstda tasdiqlashi kerak.</p></details>
      <details class="s107-detail"><summary>ACL collocation evidence</summary><div class="s107-chip-row">${colloc}</div>${nearColloc}<p class="s107-muted">ACL imported: ${report.aclComplete ? '2,469 entries verified' : `${report.aclSourceCount} available entries (partial/source starter)`}. Exact match topilishi birikmaning aynan shu gapda to‘g‘ri ekanini isbotlamaydi; near-match esa faqat qo‘lda tekshirish signali.</p></details>
      <details class="s107-detail"><summary>Academic Word List evidence</summary><div class="s107-chip-row">${awl}</div><p class="s107-muted">AWL import: ${report.awlShapeVerified ? '570-family structure matches expected sublist counts; source authenticity not independently verified' : `${report.awlImportedCount}/570 families imported`}. AWL headword yoki family formasi uchrashi so‘zning kontekstga mosligini o‘zi tasdiqlamaydi.</p></details>`;
  }
  function renderSelected(report, index) {
    const p = report?.paragraphs?.find(x => x.index === index);
    if (!p) return '<p class="s107-muted">Qayta ishlash uchun paragrafni tanlang.</p>';
    const actions = p.findings.length ? p.findings.map(f => `<li>${esc(f.title)}: ${esc(f.detail)}</li>`).join('') : '<li>Hozircha sezilarli local heuristic flag yo‘q. Mazmun, dalil va mantiqni mustaqil ko‘rib chiqing.</li>';
    const coaching = coachingActions(p).map(x => `<li><b>${esc(x.title)}:</b> ${esc(x.guidance)}</li>`).join('');
    return `<section class="s107-editor"><header><div><span>PARAGRAF ${index + 1}</span><h4>Guided revision workspace</h4></div><b>${p.priorityIndex}/100</b></header>
      <div class="s107-before"><b>Original paragraph</b><p>${esc(p.text)}</p></div>
      <div class="s107-coaching"><b>Qayta yozish yo‘riqnomasi</b><ol>${actions}${coaching}<li>Bir paragrafda bitta aniq markaziy fikrni saqla.</li><li>Sabab, izoh yoki misolni asosiy da’voga bevosita bog‘la.</li><li>ACL/AWL birliklarini faqat ma’no, grammatik shakl va collocation mos kelsa ishlat.</li><li>Yangi raqam, fakt yoki sababni task manbasida bo‘lmasa qo‘shma.</li></ol></div>
      <label class="s107-revision-label">Your revised paragraph<textarea rows="7" data-s107-revised>${esc(p.text)}</textarea></label>
      <div class="s107-edit-meta"><span data-s107-revision-count>${countWords(p.text)} words</span><span>Original paragraph avtomatik o‘zgartirilmaydi.</span></div>
      <div class="s107-editor-actions"><button type="button" data-s107-action="save-revision" data-s107-index="${index}">Save revision history</button><button type="button" data-s107-action="apply-revision" data-s107-index="${index}">Replace in essay & save draft</button></div>
      <p class="s107-muted">“Save revision history” faqat revision pair’ni saqlaydi. “Replace” esa tanlangan paragrafni Writing draft’da almashtiradi va Stage 86 Draft History’ga yangi draft sifatida yozadi.</p></section>`;
  }
  function renderHistory(task, day) {
    const list = getSavedRevisions(task, day);
    if (!list.length) return '<p class="s107-muted">Hozircha saqlangan revision yo‘q.</p>';
    return list.map(x => `<article class="s107-history"><header><b>Paragraf ${x.paragraphIndex + 1} · ${x.applied ? 'Essay’ga qo‘llangan' : 'Revision saqlangan'}</b><small>${new Date(x.savedAt).toLocaleString()}</small></header><div><b>Before</b><p>${esc(x.before)}</p></div><div><b>After</b><p>${esc(x.after)}</p></div></article>`).join('');
  }
  function renderUI(context = {}) {
    const task = context.task === 'task2' ? 'task2' : 'task1';
    const day = Number(context.day || currentContext().day || 1);
    const aclCount = aclRows().length, awlCount = root().awl.entries.length;
    return `<section class="s107-revision" aria-labelledby="s107-title">
      <header class="s107-hero"><span>STAGE 107 · WRITING REVISION & LEXICAL INTELLIGENCE</span><h3 id="s107-title">Write, revise, verify — do not just collect a band estimate.</h3><p>Weakest-paragraph diagnosis · prompt echo · contextual paraphrase · ACL/AWL evidence · local grammar patterns · revision history.</p></header>
      <div class="s107-privacy"><b>Local-first:</b> bu modul essay yoki AWL import faylini hech qanday AI/API serveriga yubormaydi. Tahlil va revisionlar shu qurilmaning mavjud progress backup state’ida saqlanadi.</div>
      <div class="s107-source-status"><span>ACL: <b>${aclCount.toLocaleString()} entries available</b></span><span>AWL: <b>${awlCount}/570 families imported</b></span><span>Contextual alternative bank: <b>${stage58?.items?.length || 0} items</b></span></div>
      <div class="s107-actions"><button type="button" data-s107-action="analyse">Analyse current essay</button><button type="button" class="secondary" data-s107-action="refresh">Refresh from draft</button></div>
      <div class="s107-output" data-s107-output aria-live="polite"><p class="s107-empty">Draft va aniq task prompt kiritilgach, “Analyse current essay” tugmasini bosing.</p></div>
      <div class="s107-selected" data-s107-selected>${renderSelected(latest, selectedIndex)}</div>
      <details class="s107-import"><summary>Import personal Academic Word List (AWL)</summary>
        <p>O‘zingiz yuborgan AWL PDF nusxasini local formatga tayyorlab import qiling. PDF bevosita qabul qilinmaydi; CSV, TXT yoki JSON qo‘llanadi. To‘liq manba ommaviy ZIP ichiga ko‘chirilmagan. 570 soni va sublist taqsimoti tekshiriladi, lekin faylning haqiqiy AWL ro‘yxatiga aynan mosligi mustaqil tasdiqlanmaydi.</p>
        <div class="s107-import-format"><b>CSV:</b> <code>headword,forms,sublist</code><br><b>JSON:</b> <code>{"format":"IELTSBoost.AWLImport","entries":[{"headword":"analyse","forms":["analysis","analytical"],"sublist":1}]}</code><br><b>TXT:</b> <code>headword | form1; form2 | sublist</code></div>
        <label>AWL local import<input type="file" data-s107-awl-file accept=".csv,.txt,.json,text/plain,text/csv,application/json"></label>
        <div class="s107-import-actions"><button type="button" data-s107-action="awl-template">Download CSV template</button><button type="button" class="secondary" data-s107-action="clear-awl" ${awlCount ? '' : 'disabled'}>Remove imported AWL</button></div>
        <p class="s107-import-status" data-s107-import-status>${awlCount ? `${awlCount} family loaded · ${root().awl.sourceImport?.shapeVerified ? '570-family structure checked; source identity not authenticated' : 'partial import'}` : 'AWL source has not been imported.'}</p>
      </details>
      <details class="s107-history-wrap"><summary>Saved revision history · ${getSavedRevisions(task, day).length}</summary><div class="s107-history-list" data-s107-history>${renderHistory(task, day)}</div></details>
      <p class="s107-disclaimer">Priority index 0–100 is a local revision triage signal, not an IELTS band. Grammar patterns may be false positives. Contextual alternatives are not interchangeable synonyms. ACL/AWL matches do not prove correct usage. Teacher/examiner review remains valuable.</p>
    </section>`;
  }
  function updateOutput() {
    const out = $('[data-s107-output]'); if (out) out.innerHTML = renderResults(latest);
    const selected = $('[data-s107-selected]'); if (selected) selected.innerHTML = renderSelected(latest, selectedIndex);
    const ctx = currentContext();
    const task = ctx.task === 'task2' ? 'task2' : 'task1';
    const history = $('[data-s107-history]'); if (history) history.innerHTML = renderHistory(task, ctx.day || 1);
    const historySummary = $('details.s107-history-wrap summary');
    if (historySummary) historySummary.textContent = `Saved revision history · ${getSavedRevisions(task, ctx.day || 1).length}`;
    const count = $('[data-s107-revision-count]'); if (count) count.textContent = `${countWords($('[data-s107-revised]')?.value || '')} words`;
  }
  function analyseCurrent() {
    const ctx = currentContext();
    const input = { task: ctx.task, draft: currentDraft(), prompt: currentPrompt(), visualBrief: currentVisualBrief() };
    if (!String(input.draft).trim()) { latest = null; message = 'Avval Writing Studio draft’ini yozing yoki saqlangan matnni oching.'; updateOutput(); return { ok: false, error: message }; }
    latestInput = input; latest = analyse(input); selectedIndex = latest.weakestParagraphIndex >= 0 ? latest.weakestParagraphIndex : 0;
    message = latest.paragraphCount ? `Tahlil: ${latest.paragraphCount} paragraf · eng ustuvor: ${latest.weakestParagraphIndex + 1}` : 'Paragraf topilmadi.';
    updateOutput(); return { ok: true, report: latest };
  }
  async function sha256(text) {
    try { if (!g.crypto?.subtle) return null; const hash = await g.crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)); return [...new Uint8Array(hash)].map(x => x.toString(16).padStart(2, '0')).join(''); } catch (_) { return null; }
  }
  function csvParseLine(line) {
    const out = []; let value = '', quoted = false;
    for (let i = 0; i < line.length; i++) { const ch = line[i]; if (ch === '"') { if (quoted && line[i + 1] === '"') { value += '"'; i++; } else quoted = !quoted; } else if (ch === ',' && !quoted) { out.push(value.trim()); value = ''; } else value += ch; }
    out.push(value.trim()); return out;
  }
  function normaliseFamily(row) {
    const headword = tidy(row.headword || row.word || '');
    if (!headword || headword.length > 80) throw new Error('AWL headword bo‘sh yoki 80 belgidan uzun.');
    const formsRaw = Array.isArray(row.forms) ? row.forms : String(row.forms || row.word_family || '').split(/[;|]/);
    const forms = unique(formsRaw.map(tidy).filter(x => x && norm(x) !== norm(headword))).slice(0, 80);
    const sub = Number(row.sublist || row.sub_list || 0);
    if (!Number.isInteger(sub) || sub < 1 || sub > 10) throw new Error(`AWL ${headword}: sublist 1–10 bo‘lishi kerak.`);
    return { headword, forms, sublist: sub };
  }
  function parseAWL(text, ext) {
    if (ext === 'json') {
      const data = JSON.parse(text); const rows = Array.isArray(data) ? data : data?.entries;
      if (!Array.isArray(rows)) throw new Error('AWL JSON ichida entries massivi kerak.');
      return rows.map(normaliseFamily);
    }
    const lines = String(text).split(/\r?\n/).filter(x => x.trim());
    if (!lines.length) return [];
    if (ext === 'csv') {
      const first = csvParseLine(lines[0]).map(x => x.toLowerCase().replace(/[ _-]/g, ''));
      const hasHeader = first.includes('headword');
      return lines.slice(hasHeader ? 1 : 0).map(line => {
        const values = csvParseLine(line), row = {};
        (hasHeader ? first : ['headword', 'forms', 'sublist']).forEach((key, i) => row[key] = values[i] || '');
        return normaliseFamily(row);
      });
    }
    if (ext === 'txt') return lines.map(line => {
      const parts = line.split('|').map(x => x.trim());
      if (parts.length !== 3) throw new Error('TXT format: headword | form1; form2 | sublist. Har qatorda bitta family.');
      return normaliseFamily({ headword: parts[0], forms: parts[1], sublist: parts[2] });
    });
    throw new Error('AWL import uchun CSV, TXT yoki JSON format kerak.');
  }
  function validateAWL(rows) {
    const errors = [], seen = new Set(), distribution = Array(11).fill(0);
    if (!Array.isArray(rows) || !rows.length) return { valid: false, shapeVerified: false, sourceAuthenticated: false, count: 0, errors: ['AWL import bo‘sh.'] };
    for (const row of rows) {
      if (!row || typeof row.headword !== 'string' || !norm(row.headword)) { errors.push('AWL headword bo‘sh yoki noto‘g‘ri formatda.'); continue; }
      const key = norm(row.headword);
      if (seen.has(key)) errors.push(`Duplicate AWL headword: ${row.headword}`);
      seen.add(key);
      if (!Number.isInteger(row.sublist) || row.sublist < 1 || row.sublist > 10) errors.push(`AWL ${row.headword}: sublist 1–10 bo‘lishi kerak.`);
      else distribution[row.sublist]++;
    }
    if (rows.length > MAX_FAMILIES) errors.push(`AWL import ${MAX_FAMILIES} family limitdan oshdi.`);
    const expected = [0,60,60,60,60,60,60,60,60,60,30];
    const expectedShape = rows.length === AWL_EXPECTED && distribution.slice(1).every((n, i) => n === expected[i + 1]);
    return { valid: errors.length === 0, shapeVerified: errors.length === 0 && expectedShape, sourceAuthenticated: false, count: rows.length, distribution: distribution.slice(1), errors };
  }
  async function importAWL(file) {
    if (!file || file.size > MAX_IMPORT_BYTES) throw new Error('AWL fayli 2 MB limitdan oshdi.');
    const ext = (file.name.split('.').pop() || '').toLowerCase();
    const text = await file.text(); const rows = parseAWL(text, ext); const check = validateAWL(rows);
    if (!check.valid) throw new Error(check.errors.join(' '));
    const sorted = rows.slice().sort((a, b) => a.headword.localeCompare(b.headword));
    const fingerprint = await sha256(text);
    mutate(box => { box.awl.entries = sorted; box.awl.sourceImport = { fileName: file.name, count: sorted.length, shapeVerified: check.shapeVerified, sourceAuthenticated: false, verification: 'expected-570-family-sublist-distribution-only', distribution: check.distribution, importedAt: new Date().toISOString(), sha256: fingerprint, format: ext, source: 'learner-supplied AWL copy', storage: 'local-only' }; });
    return check;
  }
  function saveRevision(index, afterText, apply) {
    if (!latest || !latestInput) return { ok: false, error: 'Avval essay tahlilini ishga tushiring.' };
    const ctx = currentContext(), paragraph = latest.paragraphs.find(x => x.index === index);
    const after = String(afterText || '').trim();
    if (!paragraph) return { ok: false, error: 'Tanlangan paragraf topilmadi; qayta tahlil qiling.' };
    if (after.length < 20) return { ok: false, error: 'Qayta yozilgan paragraf kamida 20 belgi bo‘lsin.' };
    if (after.length > 5000) return { ok: false, error: 'Paragraf 5,000 belgidan oshmasin.' };
    if (norm(after) === norm(paragraph.text)) return { ok: false, error: 'Yangi versiya original paragrafdan farq qilmaydi.' };
    let updatedDraft = null;
    if (apply) {
      const current = currentDraft(); const pieces = splitParagraphs(current);
      if (norm(pieces[index]) !== norm(paragraph.text)) return { ok: false, error: 'Essay tahlildan keyin o‘zgargan. Ma’lumot yo‘qotmaslik uchun qayta tahlil qiling.' };
      pieces[index] = after; updatedDraft = pieces.join('\n\n');
      const studio = g.IELTSBoostStage86WritingStudio;
      const saved = studio?.saveDraft?.(ctx.task, Number(ctx.day || 1), { draft: updatedDraft, sourceId: ctx.sourceId || '', checklist: [] });
      if (!saved?.ok) return { ok: false, error: saved?.error || 'Stage 86 Writing Studio draft’ni saqlamadi.' };
      const s87 = $('[data-s87-draft]'); if (s87) s87.value = updatedDraft;
      const s86 = $('[data-s86-draft]'); if (s86) s86.value = updatedDraft;
    }
    const record = {
      id: `s107-rev-${ctx.task}-${ctx.day}-${Date.now()}`, task: ctx.task === 'task2' ? 'task2' : 'task1', day: Number(ctx.day || 1),
      paragraphIndex: index, before: paragraph.text, after, applied: !!apply,
      beforeDraftFingerprintHint: `length:${latestInput.draft.length};fnv-like:${latestInput.draft.split('').reduce((h, c) => ((h * 31 + c.charCodeAt(0)) >>> 0), 7).toString(16)}`,
      priorityIndex: paragraph.priorityIndex, findingCodes: paragraph.findings.map(x => x.code), savedAt: new Date().toISOString(), localOnly: true,
      provenance: 'learner-edited revision; no AI rewrite or external upload'
    };
    mutate(box => { box.revisions.push(record); if (box.revisions.length > 200) box.revisions = box.revisions.slice(-200); });
    return { ok: true, record, updatedDraft };
  }
  function download(name, content, type) {
    const blob = new Blob([content], { type }); const url = g.URL.createObjectURL(blob); const a = d.createElement('a'); a.href = url; a.download = name; d.body.appendChild(a); a.click(); a.remove(); g.setTimeout(() => g.URL.revokeObjectURL(url), 5000);
  }
  function action(event) {
    const button = event.target.closest?.('[data-s107-action], [data-s107-select]'); if (!button) return;
    if (button.hasAttribute('data-s107-select')) {
      if (!latest) return;
      selectedIndex = Number(button.dataset.s107Select); const host = $('[data-s107-selected]'); if (host) host.innerHTML = renderSelected(latest, selectedIndex); return;
    }
    const key = button.dataset.s107Action;
    if (key === 'analyse' || key === 'refresh') { analyseCurrent(); return; }
    if (key === 'save-revision' || key === 'apply-revision') {
      const index = Number(button.dataset.s107Index), text = $('[data-s107-revised]')?.value || '';
      const result = saveRevision(index, text, key === 'apply-revision');
      const status = $('[data-s107-output]');
      if (!result.ok) { if (status) status.insertAdjacentHTML('afterbegin', `<p class="s107-error">${esc(result.error)}</p>`); return; }
      message = result.record.applied ? 'Revision essay’ga qo‘llandi va Stage 86 Draft History’ga saqlandi.' : 'Revision pair lokal history’da saqlandi.';
      if (result.updatedDraft) { latest = analyse({ task: result.record.task, draft: result.updatedDraft, prompt: currentPrompt(), visualBrief: currentVisualBrief() }); latestInput = { task: result.record.task, draft: result.updatedDraft, prompt: currentPrompt(), visualBrief: currentVisualBrief() }; selectedIndex = Math.min(index, latest.paragraphs.length - 1); }
      updateOutput(); return;
    }
    if (key === 'awl-template') {
      download('stage107-awl-import-template.csv', 'headword,forms,sublist\nanalyse,analysis;analytical;analyst,1\nassume,assumption;assumed;assuming,1\n', 'text/csv;charset=utf-8'); return;
    }
    if (key === 'clear-awl') {
      const confirmed = g.confirm ? g.confirm('Import qilingan AWL family ro‘yxati o‘chiriladi. Writing revision history saqlanadi. Davom etilsinmi?') : false;
      if (!confirmed) return;
      mutate(box => { box.awl.entries = []; box.awl.sourceImport = null; });
      const s = $('[data-s107-import-status]'); if (s) s.textContent = 'AWL import olib tashlandi; revision history saqlanadi.';
    }
  }
  async function change(event) {
    if (event.target?.matches?.('[data-s107-awl-file]')) {
      const file = event.target.files?.[0]; if (!file) return;
      const status = $('[data-s107-import-status]'); if (status) status.textContent = 'AWL family ro‘yxati tekshirilmoqda…';
      try { const result = await importAWL(file); if (status) status.textContent = `${result.count} family import qilindi · ${result.shapeVerified ? '570-family structure checked; exact source content not authenticated' : 'partial import; expected full 570-family structure not met'}`; }
      catch (error) { if (status) status.textContent = 'Import xatosi: ' + String(error.message || error); }
      finally { event.target.value = ''; }
    }
  }
  function input(event) {
    if (event.target?.matches?.('[data-s107-revised]')) { const count = $('[data-s107-revision-count]'); if (count) count.textContent = `${countWords(event.target.value)} words`; }
  }
  async function init() {
    if (ready) return info();
    if (!CORE?.getStateSnapshot || !CORE?.updateState || !g.IELTSBoostStage86WritingStudio || !g.IELTSBoostStage87WritingAssessment || !g.IELTSBoostStage103ACL || !g.IELTSBoostStage105WritingGuardrails || !g.IELTSBoostStage106WritingScoring) throw new Error('Stage107 dependencies missing: Writing Studio, Assessment, ACL, Guardrails or AI scoring.');
    const response = await fetch('./data/stage58-vocabulary.json', { cache: 'no-cache', credentials: 'same-origin' });
    if (!response.ok) throw new Error('Stage107 contextual synonym bank HTTP ' + response.status);
    stage58 = await response.json();
    if (stage58.schemaVersion !== 2 || !Array.isArray(stage58.items) || stage58.items.length !== 50) throw new Error('Stage107 contextual lexical bank integrity check failed.');
    document.addEventListener('click', action, true);
    document.addEventListener('change', change, true);
    document.addEventListener('input', input, true);
    ready = true;
    return info();
  }
  function info() {
    const state = root(), acl = g.IELTSBoostStage103ACL?.info?.() || {};
    return {
      ready, version: VERSION, task1Task2Supported: true,
      weakestParagraph: true, promptEchoAnalysis: true, contextualParaphrase: stage58?.items?.length || 0,
      synonymNuanceRequired: true, noAutomaticSynonymReplacement: true,
      aclEntriesAvailable: Number(acl.sourceImported || 0) || Number(acl.starterEntries || 0),
      awlImportedFamilies: state.awl.entries.length, awlExpectedFamilies: AWL_EXPECTED,
      grammarChecks: ['adjacent-duplicate','article-a-an','third-person-agreement','plural-copula','auxiliary-base','sentence-length','fragment-signal'],
      localOnly: true, revisionHistory: state.revisions.length, noNetworkEssayUpload: true,
      readingCurriculumModified: false
    };
  }
  g.IELTSBoostStage107WritingRevision = Object.freeze({ version: VERSION, init, info, analyse, analyseCurrent, renderUI, parseAWL, validateAWL, importAWL, saveRevision, getSavedRevisions });
})(window, document);

  });
  registry.register("assets/js/stages/stage108-speaking-exam-mode.js", function stage4Factory_6() {
/* IELTS Boost · Stage 108 · Speaking Exam Recording Mode contract and diagnostics.
 * Extends the Stage 99 MediaRecorder and IndexedDB engine without creating another store.
 */
(function (global) {
  'use strict';
  const VERSION = '108.0.0-speaking-exam-recording-mode';
  const ID = 'stage108-speaking-exam-mode';
  const expected = Object.freeze({ part1QuestionSeconds: 30, part3QuestionSeconds: 45, part2PreparationSeconds: 60, part2SpeakingSeconds: 120 });
  function inspect() {
    const base = global.IELTSBoostStage99SpeakingMock;
    const sameTimings = !!base?.timings && Object.keys(expected).every(key => Number(base.timings[key]) === expected[key]);
    return { base, ready: !!base && base.examModeVersion === VERSION && sameTimings && typeof base.normaliseQuestionTimers === 'function' && typeof base.startRecording === 'function' && typeof base.stopRecording === 'function' };
  }
  const api = Object.freeze({
    version: VERSION,
    init() {
      const check = inspect();
      if (!check.ready) return Object.freeze({ ready: false, reason: 'Stage 99 timed speaking extension contract is incomplete.' });
      return Object.freeze({ ready: true, version: VERSION, timings: expected, storage: 'existing-stage99-indexeddb-clips-store', database: 'ielts-boost-stage99-speaking-mock-audio-v1', stateKey: 'stage99SpeakingMock', noSecondRecorder: true, noAudioUpload: true });
    },
    getState: () => inspect().base?.getState?.() || null,
    getEngine: () => inspect().base || null,
    timings: expected
  });
  global.IELTSBoostStage108SpeakingExamMode = api;
  const architecture = global.IELTSBoostArchitecture;
  if (architecture?.registerModule && !architecture.getModule?.(ID)) {
    try { architecture.registerModule({ id: ID, version: VERSION, description: 'Timed Part 1/3 prompts, exact Part 2 timing and local audio controls.', dependencies: ['stage84-speaking-studio'] }); }
    catch (error) { console.error('[Stage108] Module registration failed:', error); }
  }
})(window);

  });
  registry.register("assets/js/stages/stage109-speaking-intelligence.js", function stage4Factory_7() {
/* IELTS Boost · Stage 109 · Speaking Performance Intelligence
 * Uses Stage99's existing local audio store. Local pause metrics work without cloud.
 * Azure is disabled by default; cloud analysis requires owner configuration, guardian
 * approval and per-clip upload consent. No IELTS band score is generated.
 */
(function (g, d) {
  'use strict';
  const VERSION = '109.0.0-speaking-performance-intelligence';
  const ID = 'stage109-speaking-intelligence';
  const CFG_URL = './data/stage109-speaking-intelligence.json';
  const RUBRIC_CRITERIA = ['fluency_coherence', 'lexical_resource', 'grammatical_range_accuracy', 'pronunciation'];
  const RUBRIC_BANDS = ['4', '5', '6', '7', '8', '9'];
  const STATE_KEY = 'stage109SpeakingIntelligence';
  const SDK_VERSION = '1.53.0';
  const TOKEN_TTL_MS = 8 * 60 * 1000;
  const MAX_CLIP_BYTES = 20 * 1024 * 1024;
  const MAX_CLIP_DURATION_MS = 10 * 60 * 1000;
  const WORD_RE = /[A-Za-z]+(?:['’][A-Za-z]+)*(?:-[A-Za-z]+)*/g;
  const $ = (s, root = d) => root.querySelector(s);
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
  const clamp = (n, min, max) => Math.max(min, Math.min(max, Number(n) || min));
  const tidy = v => String(v ?? '').replace(/[\u00a0\t]+/g, ' ').replace(/\s+/g, ' ').trim();
  const norm = v => tidy(v).toLocaleLowerCase('en-GB').replace(/[’]/g, "'").replace(/[^a-z0-9' -]/g, ' ').replace(/\s+/g, ' ').trim();
  const tokens = v => String(v ?? '').match(WORD_RE) || [];
  const wordCount = v => tokens(v).length;
  const formatTime = ms => {
    const seconds = Math.max(0, Math.round(Number(ms || 0) / 1000));
    return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
  };

  function validateCloudConfig(cloud) {
    if (!cloud || typeof cloud.enabled !== 'boolean' || cloud.guardian_approval_required !== true || cloud.guardian_approval_code_required !== true || cloud.explicit_clip_upload_consent_required !== true || cloud.api_key_in_browser !== false) return false;
    const locales = Array.isArray(cloud.allowed_locales) ? cloud.allowed_locales : [];
    if (!locales.includes('en-GB') || !locales.includes('en-US') || !locales.includes(cloud.default_locale || 'en-GB')) return false;
    if (!cloud.enabled) return true;
    try {
      const endpoint = new URL(String(cloud.worker_url || ''));
      return endpoint.protocol === 'https:' && !endpoint.username && !endpoint.password && !endpoint.search && !endpoint.hash && endpoint.pathname.endsWith('/speech/token') && typeof cloud.turnstile_site_key === 'string' && cloud.turnstile_site_key.trim().length >= 10;
    } catch (_) { return false; }
  }

  let cfg = null, ready = false, observer = null, activeContext = null, sdkPromise = null, turnstileWidget = null;
  let runSequence = 0;

  function snapshot() { try { return g.__IELTS_BOOST_CORE__?.getStateSnapshot?.() || {}; } catch (_) { return {}; } }
  function stateRoot() {
    const raw = snapshot()[STATE_KEY];
    return {
      schema: 1,
      analyses: Array.isArray(raw?.analyses) ? raw.analyses.slice(-60) : [],
      updatedAt: raw?.updatedAt || null
    };
  }
  function mutate(fn) {
    const core = g.__IELTS_BOOST_CORE__;
    if (!core?.updateState) throw new Error('Stage109: local progress API mavjud emas.');
    core.updateState(state => {
      const root = state[STATE_KEY] && typeof state[STATE_KEY] === 'object'
        ? state[STATE_KEY] : { schema: 1, analyses: [] };
      root.schema = 1;
      root.analyses = Array.isArray(root.analyses) ? root.analyses : [];
      fn(root);
      root.updatedAt = new Date().toISOString();
      state[STATE_KEY] = root;
    }, false);
  }
  function analysisKey(attemptId, part, clipId) { return `${String(attemptId)}:${String(part)}:${String(clipId)}`; }
  function findAnalysis(key) { return stateRoot().analyses.find(x => x.key === key) || null; }
  function saveAnalysis(row) {
    mutate(root => {
      const index = root.analyses.findIndex(x => x.key === row.key);
      if (index >= 0) root.analyses[index] = row;
      else root.analyses.push(row);
      root.analyses = root.analyses.slice(-60);
    });
    return row;
  }
  function deleteAnalysis(key) { mutate(root => { root.analyses = root.analyses.filter(x => x.key !== key); }); }

  function getAttempt(attemptId) {
    const state = g.IELTSBoostStage99SpeakingMock?.getState?.();
    if (!state) return null;
    if (state.activeAttempt?.id === attemptId) return state.activeAttempt;
    return (state.history || []).find(x => x.id === attemptId) || null;
  }
  async function getClip(context) {
    const bridge = g.IELTSBoostStage99SpeakingMock;
    if (!bridge?.getClipBlob) throw new Error('Stage99 local audio bridge topilmadi. Stage108/Stage99 versiyasini tekshir.');
    const blob = await bridge.getClipBlob(context.clipId);
    if (!(blob instanceof Blob) || !blob.size) throw new Error('Audio clip topilmadi yoki bo‘sh. Avval Stage99/108 playback orqali tekshir.');
    if (blob.size > MAX_CLIP_BYTES) throw new Error('Audio fayl 20 MB limitdan oshgan.');
    if (Number(context.durationMs) > MAX_CLIP_DURATION_MS) throw new Error('Speaking clip 10 daqiqadan uzun. Tahlil uchun qisqaroq Part recording tanla.');
    return blob;
  }

  function analyseFrameRms(rmsValues, durationMs, frameMs = 20, options = {}) {
    const values = Array.from(rmsValues || []).map(x => Math.max(0, Number(x) || 0));
    if (!values.length) return { available: false, reason: 'Audio amplitude frames mavjud emas.' };
    const sorted = values.filter(x => x > 0).sort((a, b) => a - b);
    const p75 = sorted.length ? sorted[Math.floor((sorted.length - 1) * 0.75)] : 0;
    const threshold = clamp(p75 * 0.12, 0.006, 0.025);
    const minimumMs = Number(options.pauseThresholdMs) || 650;
    const longMs = Number(options.longPauseThresholdMs) || 1200;
    const groups = [];
    let start = -1;
    for (let i = 0; i <= values.length; i++) {
      const silent = i < values.length && values[i] < threshold;
      if (silent && start < 0) start = i;
      if (!silent && start >= 0) {
        const from = start * frameMs, to = i * frameMs, length = to - from;
        if (length >= minimumMs && from >= 250 && to <= Number(durationMs) - 250) groups.push({ startMs: from, endMs: to, durationMs: length, long: length >= longMs });
        start = -1;
      }
    }
    const totalPauseMs = groups.reduce((sum, x) => sum + x.durationMs, 0);
    return {
      available: true, method: 'local-waveform-rms-estimate', thresholdRms: Number(threshold.toFixed(5)),
      pauseThresholdMs: minimumMs, longPauseThresholdMs: longMs, pauses: groups,
      pauseCount: groups.length, longPauseCount: groups.filter(x => x.long).length,
      totalPauseMs, averagePauseMs: groups.length ? Math.round(totalPauseMs / groups.length) : 0,
      longestPauseMs: groups.length ? Math.max(...groups.map(x => x.durationMs)) : 0,
      durationMs: Number(durationMs) || 0, activeEstimateMs: Math.max(0, (Number(durationMs) || 0) - totalPauseMs),
      caveat: 'Waveform RMS asosidagi taxminiy sukunat segmentlari; fon shovqini, nafas va past ovozli nutq sabab xato tasnif bo‘lishi mumkin.'
    };
  }

  async function analyseLocalAudio(blob) {
    const AudioCtx = g.AudioContext || g.webkitAudioContext;
    if (!AudioCtx) return { available: false, reason: 'Brauzer AudioContext qo‘llab-quvvatlamaydi.' };
    let ctx;
    try {
      ctx = new AudioCtx();
      const buffer = await ctx.decodeAudioData(await blob.arrayBuffer());
      if (buffer.duration * 1000 > MAX_CLIP_DURATION_MS) return { available: false, reason: 'Speaking clip 10 daqiqadan uzun; lokal tahlil xavfsiz xotira chegarasi uchun to‘xtatildi.' };
      const sampleRate = buffer.sampleRate;
      const frameSamples = Math.max(1, Math.round(sampleRate * 0.02));
      const frames = [];
      const channels = Array.from({ length: buffer.numberOfChannels }, (_, i) => buffer.getChannelData(i));
      for (let start = 0; start < buffer.length; start += frameSamples) {
        const end = Math.min(buffer.length, start + frameSamples);
        let sum = 0, count = 0;
        for (let i = start; i < end; i++) {
          let sample = 0;
          for (const channel of channels) sample += channel[i] || 0;
          sample /= Math.max(1, channels.length);
          sum += sample * sample; count++;
        }
        frames.push(Math.sqrt(sum / Math.max(1, count)));
      }
      const result = analyseFrameRms(frames, buffer.duration * 1000, 20, cfg?.local_analysis || {});
      return { ...result, durationMs: Math.round(buffer.duration * 1000), sampleRate, channels: buffer.numberOfChannels };
    } catch (error) {
      return { available: false, reason: `Audio lokal tahlil qilinmadi: ${String(error?.message || error).slice(0, 180)}` };
    } finally {
      try { await ctx?.close?.(); } catch (_) {}
    }
  }

  function analyseWordTimings(words, durationMs, thresholds = {}) {
    const minGap = Number(thresholds.pauseThresholdMs) || 650;
    const longGap = Number(thresholds.longPauseThresholdMs) || 1200;
    const normalized = (Array.isArray(words) ? words : []).map(row => {
      const offset = Number(row.offset ?? row.Offset);
      const duration = Number(row.duration ?? row.Duration);
      return { word: String(row.word ?? row.Word ?? ''), startMs: offset / 10000, endMs: (offset + duration) / 10000 };
    }).filter(x => x.word && Number.isFinite(x.startMs) && Number.isFinite(x.endMs) && x.endMs >= x.startMs).sort((a, b) => a.startMs - b.startMs);
    const gaps = [];
    for (let i = 1; i < normalized.length; i++) {
      const gap = normalized[i].startMs - normalized[i - 1].endMs;
      if (gap >= minGap && normalized[i - 1].endMs >= 250 && normalized[i].startMs <= durationMs - 250) {
        gaps.push({ startMs: Math.round(normalized[i - 1].endMs), endMs: Math.round(normalized[i].startMs), durationMs: Math.round(gap), long: gap >= longGap });
      }
    }
    const totalPauseMs = gaps.reduce((sum, x) => sum + x.durationMs, 0);
    return {
      available: normalized.length > 1, method: 'azure-word-timestamps', words: normalized,
      pauses: gaps, pauseCount: gaps.length, longPauseCount: gaps.filter(x => x.long).length,
      totalPauseMs, averagePauseMs: gaps.length ? Math.round(totalPauseMs / gaps.length) : 0,
      longestPauseMs: gaps.length ? Math.max(...gaps.map(x => x.durationMs)) : 0,
      durationMs, activeEstimateMs: Math.max(0, durationMs - totalPauseMs),
      caveat: 'Azure word timestamplari orasidagi vaqt farqi; bu IELTS examiner pause judgement emas.'
    };
  }

  function speechRate(text, durationMs, pauseMs = 0) {
    const count = wordCount(text);
    const seconds = Math.max(0, Number(durationMs) || 0) / 1000;
    const activeSeconds = Math.max(0, seconds - Math.max(0, Number(pauseMs) || 0) / 1000);
    return {
      wordCount: count,
      grossWpm: seconds > 0 ? Number((count / seconds * 60).toFixed(1)) : null,
      activeWpm: activeSeconds > 0 ? Number((count / activeSeconds * 60).toFixed(1)) : null,
      durationMs: Number(durationMs) || 0,
      activeEstimateMs: Math.round(activeSeconds * 1000),
      source: 'recognized-transcript-plus-recorded-clip-duration',
      caveat: 'WPM yordamchi tezlik o‘lchovi; IELTS Fluency & Coherence band score emas.'
    };
  }

  function lexicalEvidence(text, awlRows, aclRows) {
    const clean = norm(text), transcriptTokens = clean.split(' ').filter(Boolean);
    const tokenSet = new Set(transcriptTokens);
    const awlMatches = [];
    for (const row of Array.isArray(awlRows) ? awlRows : []) {
      const headword = tidy(row.headword);
      const forms = [headword, ...(Array.isArray(row.forms) ? row.forms : [])].map(norm).filter(Boolean);
      const matched = forms.filter(x => x.includes(' ') ? (` ${clean} `).includes(` ${x} `) : tokenSet.has(x));
      if (matched.length) awlMatches.push({ headword, forms: matched, sublist: Number(row.sublist) || null });
    }
    const aclMatches = [];
    for (const row of Array.isArray(aclRows) ? aclRows : []) {
      const first = norm(row.component1), second = norm(row.component2);
      if (!first || !second) continue;
      const phrase = `${first} ${second}`;
      if ((` ${clean} `).includes(` ${phrase} `)) {
        aclMatches.push({ id: String(row.id), phrase: [row.prefix, row.component1, row.component2, row.suffix].filter(Boolean).join(' '), category: row.category || `${row.pos1}-${row.pos2}`, sourceKind: row.sourceKind || 'learner-imported-or-starter-acl' });
      }
      if (aclMatches.length >= 80) break;
    }
    const fillers = (clean.match(/\b(?:um|uh|erm|er|ah|you know|i mean)\b/g) || []).length;
    return {
      transcriptWordCount: transcriptTokens.length,
      awl: { matches: awlMatches.slice(0, 80), uniqueFamilies: awlMatches.length, importedFamilies: Array.isArray(awlRows) ? awlRows.length : 0, sourceAuthenticated: false },
      acl: { matches: aclMatches, uniqueCollocations: aclMatches.length, availableEntries: Array.isArray(aclRows) ? aclRows.length : 0, fullImportedList: false },
      fillers: { approximateCount: fillers, note: 'To‘ldiruvchi so‘zlarni tanish qoidaga asoslangan taxmin; barcha discourse marker noto‘g‘ri yoki ortiqcha emas.' },
      caveat: 'AWL/ACL match so‘z birikmasi gapda semantik va grammatik jihatdan to‘g‘ri ishlatilganini isbotlamaydi; frequency yoki match soni IELTS bandiga teng emas.'
    };
  }

  function resultJson(result, sdk) {
    try {
      const raw = result?.properties?.getProperty?.(sdk?.PropertyId?.SpeechServiceResponse_JsonResult);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    try { if (typeof result?.json === 'string') return JSON.parse(result.json); } catch (_) {}
    return null;
  }
  function collectRecognized(items, sdk) {
    let text = '';
    const words = [], segments = [];
    for (const item of items) {
      const result = item?.result || item;
      if (result?.reason === sdk?.ResultReason?.NoMatch) continue;
      const detail = resultJson(result, sdk);
      const best = detail?.NBest?.[0] || detail?.Nbest?.[0] || detail?.nBest?.[0] || {};
      const phrase = String(result?.text || best?.Display || best?.display || detail?.DisplayText || '').trim();
      if (phrase) text += (text ? ' ' : '') + phrase;
      const wordRows = Array.isArray(best?.Words) ? best.Words : Array.isArray(best?.words) ? best.words : [];
      for (const row of wordRows) words.push({ word: row.Word || row.word || '', offset: Number(row.Offset ?? row.offset), duration: Number(row.Duration ?? row.duration) });
      const pa = best?.PronunciationAssessment || best?.pronunciationAssessment || detail?.PronunciationAssessment || null;
      if (pa) segments.push({
        accuracy: numberOrNull(pa.AccuracyScore ?? pa.accuracyScore),
        fluency: numberOrNull(pa.FluencyScore ?? pa.fluencyScore),
        prosody: numberOrNull(pa.ProsodyScore ?? pa.prosodyScore),
        pronunciation: numberOrNull(pa.PronScore ?? pa.pronScore),
        wordCount: Math.max(1, wordRows.length)
      });
    }
    return { transcript: tidy(text), words, pronunciationSegments: segments };
  }
  function numberOrNull(value) { const n = Number(value); return Number.isFinite(n) ? n : null; }
  function weightedPronunciation(segments, locale) {
    const keys = ['accuracy', 'fluency', 'pronunciation'];
    const output = {};
    for (const key of keys) {
      const rows = (segments || []).filter(x => Number.isFinite(x[key]));
      output[key] = rows.length ? Number((rows.reduce((sum, x) => sum + x[key] * (x.wordCount || 1), 0) / rows.reduce((sum, x) => sum + (x.wordCount || 1), 0)).toFixed(1)) : null;
    }
    const prosodyRows = locale === 'en-US' ? (segments || []).filter(x => Number.isFinite(x.prosody)) : [];
    output.azureProsody = prosodyRows.length ? Number((prosodyRows.reduce((sum, x) => sum + x.prosody * (x.wordCount || 1), 0) / prosodyRows.reduce((sum, x) => sum + (x.wordCount || 1), 0)).toFixed(1)) : null;
    output.locale = locale;
    output.mode = 'unscripted-pronunciation-assessment';
    output.isIeltsBand = false;
    output.note = locale === 'en-GB'
      ? 'en-GB pronunciation results; Azure ProsodyScore is not enabled for this locale. Pace and pause information is shown separately as local analysis.'
      : 'en-US pronunciation results including Azure prosody where returned. This is not an en-GB result and is not an IELTS band score.';
    return output;
  }

  async function pcmFromBlob(blob, targetRate = 16000) {
    const AudioCtx = g.AudioContext || g.webkitAudioContext;
    if (!AudioCtx) throw new Error('AudioContext topilmadi; PCM konvertatsiya qilishning iloji yo‘q.');
    const context = new AudioCtx();
    try {
      const audio = await context.decodeAudioData(await blob.arrayBuffer());
      if (audio.duration * 1000 > MAX_CLIP_DURATION_MS) throw new Error('Speaking clip 10 daqiqadan uzun; cloud processing uchun qabul qilinmaydi.');
      const channels = Array.from({ length: audio.numberOfChannels }, (_, i) => audio.getChannelData(i));
      const outLength = Math.max(1, Math.floor(audio.length * targetRate / audio.sampleRate));
      const pcm = new Int16Array(outLength);
      const ratio = audio.sampleRate / targetRate;
      for (let i = 0; i < outLength; i++) {
        const position = i * ratio, left = Math.floor(position), right = Math.min(audio.length - 1, left + 1), mix = position - left;
        let sample = 0;
        for (const channel of channels) {
          const a = channel[left] || 0, b = channel[right] || 0;
          sample += a + (b - a) * mix;
        }
        sample /= Math.max(1, channels.length);
        const clipped = Math.max(-1, Math.min(1, sample));
        pcm[i] = clipped < 0 ? clipped * 32768 : clipped * 32767;
      }
      return { pcm, durationMs: Math.round(audio.duration * 1000), sampleRate: targetRate, channels: 1 };
    } finally { try { await context.close(); } catch (_) {} }
  }

  function loadSdk() {
    if (g.SpeechSDK) return Promise.resolve(g.SpeechSDK);
    if (sdkPromise) return sdkPromise;
    const url = cfg?.speech_sdk?.browser_bundle;
    if (!url || !/^https:\/\//.test(url)) return Promise.reject(new Error('Azure Speech SDK xavfsiz HTTPS manzili sozlanmagan.'));
    sdkPromise = new Promise((resolve, reject) => {
      const existing = d.querySelector(`script[data-stage109-sdk="${SDK_VERSION}"]`);
      if (existing) {
        if (g.SpeechSDK) { resolve(g.SpeechSDK); return; }
        existing.addEventListener('load', () => g.SpeechSDK ? resolve(g.SpeechSDK) : reject(new Error('Speech SDK global API topilmadi.')), { once: true });
        existing.addEventListener('error', () => reject(new Error('Speech SDK yuklanmadi.')), { once: true });
        return;
      }
      const script = d.createElement('script');
      script.src = url; script.async = true; script.crossOrigin = 'anonymous';
      script.dataset.stage109Sdk = SDK_VERSION;
      script.onload = () => g.SpeechSDK ? resolve(g.SpeechSDK) : reject(new Error('Speech SDK browser bundle yuklandi, ammo global API topilmadi.'));
      script.onerror = () => reject(new Error('Speech SDK CDN yuklanmadi. Internet ulanishini tekshir.'));
      d.head.appendChild(script);
    }).catch(error => { sdkPromise = null; throw error; });
    return sdkPromise;
  }

  function ensureTurnstile() {
    if (!cfg?.cloud?.enabled || !cfg.cloud.turnstile_site_key) return Promise.reject(new Error('Cloudflare Turnstile site key loyiha egasi tomonidan sozlanmagan.'));
    if (g.turnstile) return Promise.resolve(g.turnstile);
    return new Promise((resolve, reject) => {
      const script = d.createElement('script');
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.async = true; script.defer = true; script.onload = () => g.turnstile ? resolve(g.turnstile) : reject(new Error('Turnstile API global topilmadi.'));
      script.onerror = () => reject(new Error('Turnstile yuklanmadi.'));
      d.head.appendChild(script);
    });
  }
  async function requestSpeechToken(locale, guardianApprovalCode) {
    if (!cfg?.cloud?.enabled || !cfg?.cloud?.worker_url || !cfg?.cloud?.turnstile_site_key) throw new Error('Azure Speech cloud xizmati loyiha egasi tomonidan yoqilmagan. Lokal tahlil ishlayveradi.');
    const turnstile = await ensureTurnstile();
    const container = $('#s109-turnstile');
    if (!container) throw new Error('Turnstile security-check joyi topilmadi.');
    let token = turnstile.getResponse?.(turnstileWidget) || '';
    if (!token) {
      if (turnstileWidget == null) {
        turnstileWidget = turnstile.render(container, { sitekey: cfg.cloud.turnstile_site_key, theme: 'light', size: 'normal', callback: () => setStatus('Security check tugadi. Azure tahlilini qayta bos.') });
      }
      throw new Error('Avval Turnstile xavfsizlik tekshiruvini tugat, keyin Azure tahlilini qayta bos.');
    }
    const response = await g.fetch(cfg.cloud.worker_url, {
      method: 'POST', mode: 'cors', credentials: 'omit', cache: 'no-store',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ locale, turnstileToken: token, guardianApprovalCode, purpose: 'speaking-transcription-and-pronunciation' })
    });
    if (!response.ok) {
      const body = await response.json().catch(() => ({}));
      throw new Error(body.message || `Azure token gateway HTTP ${response.status}`);
    }
    const data = await response.json();
    if (!data.token || !data.region || data.expiresInSeconds > 900 || data.expiresInSeconds <= 0) throw new Error('Speech token javobi noto‘g‘ri yoki TTL xavfsiz chegaradan tashqarida.');
    turnstile.reset?.(turnstileWidget);
    turnstileWidget = null;
    return { token: data.token, region: data.region, receivedAt: Date.now(), expiresAt: Date.now() + Math.min(600, data.expiresInSeconds) * 1000 };
  }

  function sdkConfig(sdk, token, region, locale) {
    const speechConfig = sdk.SpeechConfig.fromAuthorizationToken(token, region);
    speechConfig.speechRecognitionLanguage = locale;
    if (sdk.OutputFormat?.Detailed != null) speechConfig.outputFormat = sdk.OutputFormat.Detailed;
    const property = sdk.PropertyId?.SpeechServiceResponse_RequestWordLevelTimestamps;
    if (property != null && speechConfig.setProperty) speechConfig.setProperty(property, 'true');
    return speechConfig;
  }

  function continuousRecognize(sdk, speechConfig, pcm, onProgress) {
    return new Promise((resolve, reject) => {
      let stream, audioConfig, recognizer, stopped = false, finished = false;
      const results = [];
      const cleanup = () => { try { stream?.close?.(); } catch (_) {} try { recognizer?.close?.(); } catch (_) {} try { audioConfig?.close?.(); } catch (_) {} try { speechConfig?.close?.(); } catch (_) {} };
      const fail = error => { if (finished) return; finished = true; cleanup(); reject(error instanceof Error ? error : new Error(String(error || 'Azure Speech recognition failed.'))); };
      const done = () => { if (finished) return; finished = true; cleanup(); resolve(collectRecognized(results, sdk)); };
      try {
        const format = sdk.AudioStreamFormat.getWaveFormatPCM(16000, 16, 1);
        stream = sdk.AudioInputStream.createPushStream(format);
        audioConfig = sdk.AudioConfig.fromStreamInput(stream);
        recognizer = new sdk.SpeechRecognizer(speechConfig, audioConfig);
        recognizer.recognized = (sender, event) => { if (event?.result) results.push(event.result); };
        recognizer.canceled = (sender, event) => {
          const reason = event?.errorDetails || event?.reason || 'Azure recognition canceled.';
          if (!stopped) fail(new Error(String(reason)));
        };
        recognizer.sessionStopped = () => { if (stopped) done(); };
        recognizer.startContinuousRecognitionAsync(() => {
          try {
            const chunkSize = 8000; // 250 ms at 16 kHz mono PCM16
            for (let offset = 0; offset < pcm.length; offset += chunkSize) {
              const chunk = pcm.slice(offset, Math.min(pcm.length, offset + chunkSize));
              stream.write(chunk.buffer);
              if (offset % (chunkSize * 20) === 0) onProgress?.(Math.min(99, Math.round(offset / Math.max(1, pcm.length) * 100)));
            }
            stream.close();
            stopped = true;
            recognizer.stopContinuousRecognitionAsync(() => { g.setTimeout ? g.setTimeout(done, 180) : done(); }, fail);
          } catch (error) { fail(error); }
        }, fail);
      } catch (error) { fail(error); }
    });
  }

  function readPronunciationSegments(sdk, pronunciationConfig, pcm) {
    return new Promise((resolve, reject) => {
      let stream, audioConfig, recognizer, speechConfig, stopped = false, finished = false;
      const results = [];
      const cleanup = () => { try { stream?.close?.(); } catch (_) {} try { recognizer?.close?.(); } catch (_) {} try { audioConfig?.close?.(); } catch (_) {} try { speechConfig?.close?.(); } catch (_) {} };
      const fail = error => { if (finished) return; finished = true; cleanup(); reject(error instanceof Error ? error : new Error(String(error || 'Pronunciation Assessment failed.'))); };
      const done = () => { if (finished) return; finished = true; cleanup(); const parsed = collectRecognized(results, sdk); resolve(parsed.pronunciationSegments); };
      try {
        const format = sdk.AudioStreamFormat.getWaveFormatPCM(16000, 16, 1);
        stream = sdk.AudioInputStream.createPushStream(format);
        audioConfig = sdk.AudioConfig.fromStreamInput(stream);
        speechConfig = sdk.SpeechConfig.fromAuthorizationToken(pronunciationConfig.token, pronunciationConfig.region);
        speechConfig.speechRecognitionLanguage = pronunciationConfig.locale;
        if (sdk.OutputFormat?.Detailed != null) speechConfig.outputFormat = sdk.OutputFormat.Detailed;
        const timestampProperty = sdk.PropertyId?.SpeechServiceResponse_RequestWordLevelTimestamps;
        if (timestampProperty != null && speechConfig.setProperty) speechConfig.setProperty(timestampProperty, 'true');
        recognizer = new sdk.SpeechRecognizer(speechConfig, audioConfig);
        const pa = new sdk.PronunciationAssessmentConfig('', sdk.PronunciationAssessmentGradingSystem.HundredMark, sdk.PronunciationAssessmentGranularity.Word, false);
        if (pronunciationConfig.locale === 'en-US' && typeof pa.enableProsodyAssessment === 'function') pa.enableProsodyAssessment();
        pa.applyTo(recognizer);
        recognizer.recognized = (sender, event) => { if (event?.result) results.push(event.result); };
        recognizer.canceled = (sender, event) => { if (!stopped) fail(new Error(String(event?.errorDetails || event?.reason || 'Pronunciation assessment canceled.'))); };
        recognizer.sessionStopped = () => { if (stopped) done(); };
        recognizer.startContinuousRecognitionAsync(() => {
          try {
            const chunkSize = 8000;
            for (let offset = 0; offset < pcm.length; offset += chunkSize) stream.write(pcm.slice(offset, Math.min(pcm.length, offset + chunkSize)).buffer);
            stream.close(); stopped = true;
            recognizer.stopContinuousRecognitionAsync(() => { g.setTimeout ? g.setTimeout(done, 180) : done(); }, fail);
          } catch (error) { fail(error); }
        }, fail);
      } catch (error) { fail(error); }
    });
  }

  function contextFromButton(button) {
    const attemptId = button.dataset.attemptId, part = button.dataset.part;
    const attempt = getAttempt(attemptId);
    const clip = attempt?.clips?.[part];
    if (!attempt || !clip?.id || !['part1','part2','part3'].includes(part)) throw new Error('Speaking attempt yoki audio clip metama’lumoti topilmadi.');
    return { attemptId, part, clipId: clip.id, durationMs: Number(clip.durationMs) || 0, mimeType: clip.mimeType || 'audio/webm', attempt, manualTranscript: attempt.transcripts?.[part] || '' };
  }

  function getLexicon() {
    const awl = snapshot().stage107WritingRevision?.awl?.entries;
    let acl = [];
    try { acl = g.IELTSBoostStage103ACL?.allEntries?.() || []; } catch (_) {}
    const awlRows = Array.isArray(awl) ? awl : [];
    const aclRows = Array.isArray(acl) ? acl : [];
    return { awlRows, aclRows, awlSource: awlRows.length ? 'Stage107 learner-imported AWL copy' : 'AWL import missing', aclSource: g.IELTSBoostStage103ACL?.info?.()?.fullImport ? 'full learner-imported ACL' : 'ACL seed/partial import only' };
  }

  function validateSpeakingRubric(rubric) {
    if (!rubric || rubric.schema_version !== 1 || !/^https:\/\//.test(String(rubric.source_url || ''))) return false;
    if (!Array.isArray(rubric.bands) || rubric.bands.map(String).join(',') !== RUBRIC_BANDS.join(',')) return false;
    if (!Array.isArray(rubric.criteria) || rubric.criteria.length !== RUBRIC_CRITERIA.length) return false;
    const ids = rubric.criteria.map(row => row?.id);
    if (new Set(ids).size !== RUBRIC_CRITERIA.length || RUBRIC_CRITERIA.some(id => !ids.includes(id))) return false;
    return rubric.criteria.every(row => row && typeof row.label === 'string' && row.label.trim() &&
      typeof row.focus === 'string' && row.focus.trim() && row.cues &&
      RUBRIC_BANDS.every(band => typeof row.cues[band] === 'string' && row.cues[band].trim()));
  }

  function renderSpeakingRubric() {
    const rubric = cfg?.public_speaking_rubric;
    if (!validateSpeakingRubric(rubric)) return `<div class="s109-rubric-fallback">Rasmiy Speaking descriptor qo‘llanmasi hozir yuklanmadi. Lokal recording tahlili ishlashda davom etadi.</div>`;
    const criteria = RUBRIC_CRITERIA.map(id => {
      const row = rubric.criteria.find(item => item.id === id);
      const cues = RUBRIC_BANDS.map(band => `<li><b>Band ${band}</b><span>${esc(row.cues[band])}</span></li>`).join('');
      return `<details class="s109-rubric-criterion"><summary>${esc(row.label)}</summary><p>${esc(row.focus)}</p><ul>${cues}</ul></details>`;
    }).join('');
    return `<details class="s109-rubric"><summary>IELTS Speaking · 4 rasmiy mezon bo‘yicha descriptorlar</summary>
      <p class="s109-rubric-intro">Quyidagi Band 4–9 tavsiflari IELTS’ning ommaviy Speaking descriptorlaridan tayyorlangan qisqa parafrazalardir. Recordingni qayta tinglab, o‘zingni tahlil qilish uchun foydalan. Bu avtomatik band bahosi emas va rasmiy examiner bahosini almashtirmaydi.</p>
      <div class="s109-rubric-grid">${criteria}</div>
      <p class="s109-rubric-note"><b>Muhim:</b> WPM yoki pauza soni Fluency & Coherence bandini aniqlamaydi. Azure ko‘rsatkichlari IELTS mezonlari bilan teng emas. British yoki American aksentini taqlid qilish talab qilinmaydi — asosiy maqsad tushunarli va samarali nutq.</p>
      <a class="s109-rubric-source" href="${esc(rubric.source_url)}" target="_blank" rel="noopener noreferrer">${esc(rubric.source_title)} · rasmiy descriptor PDF</a>
    </details>`;
  }

  function renderMetrics(result) {
    const local = result.localPauses || {}, pauses = result.pauseAnalysis || {};
    const rate = result.speechRate || {};
    const p = result.pronunciation || {};
    const vocabulary = result.lexical || {};
    const metric = (value, label) => `<article class="s109-metric"><strong>${esc(value ?? '—')}</strong><span>${esc(label)}</span></article>`;
    const pauseSource = pauses.method === 'azure-word-timestamps' ? 'Azure word timing' : 'Local RMS estimate';
    const awl = vocabulary.awl?.matches || [], acl = vocabulary.acl?.matches || [];
    return `<div class="s109-results">
      <div class="s109-notice"><b>Source:</b> ${esc(result.transcriptSource || '—')} · <b>Locale:</b> ${esc(result.locale || '—')} · <b>Provider:</b> ${esc(result.provider || 'Local only')}</div>
      <div class="s109-metrics">${metric(result.transcript ? (rate.wordCount ?? wordCount(result.transcript)) : '—','Transcript words')}${metric(rate.grossWpm != null ? `${rate.grossWpm} WPM` : '—','Words per minute · full clip')}${metric(rate.activeWpm != null ? `${rate.activeWpm} WPM` : '—','Estimated active-speech pace')}${metric(pauses.pauseCount ?? local.pauseCount ?? '—',`Estimated pauses · ${pauseSource}`)}${metric(pauses.longPauseCount ?? local.longPauseCount ?? '—','Long pauses · ≥1.2 seconds')}${metric(formatTime(pauses.longestPauseMs ?? local.longestPauseMs ?? 0),'Longest estimated pause')}</div>
      ${p && (p.accuracy != null || p.fluency != null || p.azureProsody != null) ? `<div class="s109-result-block"><h4>Azure pronunciation assistance · not IELTS scoring</h4><div class="s109-metrics">${metric(p.accuracy != null ? `${p.accuracy}/100` : '—','Azure pronunciation accuracy')}${metric(p.fluency != null ? `${p.fluency}/100` : '—','Azure fluency metric')}${metric(p.azureProsody != null ? `${p.azureProsody}/100` : 'Not available',p.locale === 'en-US' ? 'Azure ProsodyScore · en-US only' : 'Azure ProsodyScore · unavailable for en-GB')}</div><p class="s109-disclaimer">${esc(p.note || '')}</p></div>` : ''}
      <div class="s109-result-block"><h4>AWL / ACL lexical evidence</h4><p>${awl.length} AWL families and ${acl.length} ACL phrase matches were identified in this transcript.</p><div class="s109-chip-list">${awl.slice(0,24).map(x=>`<span class="s109-chip">AWL · ${esc(x.headword)}</span>`).join('')}${acl.slice(0,24).map(x=>`<span class="s109-chip">ACL · ${esc(x.phrase)}</span>`).join('')||(!awl.length?'<span class="s109-chip">No imported matches found</span>':'')}</div><p class="s109-disclaimer">${esc(vocabulary.caveat || 'Match soni to‘g‘ri qo‘llash, tabiiylik yoki IELTS bandini isbotlamaydi.')}</p></div>
      <div class="s109-result-block"><h4>Transcript · ${esc(result.transcriptSource || '—')}</h4><textarea class="s109-transcript" readonly>${esc(result.transcript || 'Transkript mavjud emas. Qo‘lda kiritilgan transcript bo‘lsa, Stage99 maydonini to‘ldir.')}</textarea></div>
      <p class="s109-disclaimer">Bu natija nutqni mashq qilish uchun yordamchi tahlildir. U IELTS Band Score, rasmiy examiner xulosasi yoki British accent standarti emas.</p>
    </div>`;
  }

  function panelMarkup(context) {
    const key = analysisKey(context.attemptId, context.part, context.clipId);
    const saved = findAnalysis(key);
    const cloudReady = !!(cfg?.cloud?.enabled && cfg.cloud.worker_url && cfg.cloud.turnstile_site_key);
    const cloudText = cloudReady
      ? 'Azure Speech faqat shu clip uchun, guardian approval va alohida upload roziligidan keyin ishlaydi. Audio Azure Speech xizmatiga yuboriladi.'
      : 'Azure cloud xizmati hozir loyiha egasi tomonidan faollashtirilmagan. Lokal pause tahlili va mavjud qo‘lda transcript ishlaydi.';
    return `<section class="s109-panel" id="s109-analysis-panel" aria-labelledby="s109-panel-title" data-s109-key="${esc(key)}">
      <span class="s109-eyebrow">STAGE 109 · SPEAKING PERFORMANCE INTELLIGENCE</span>
      <h3 id="s109-panel-title">${esc(context.part.toUpperCase())} · Nutq tahlili</h3>
      <p class="s109-notice">Audio Stage99/108’ning mavjud IndexedDB omborida saqlanadi. Lokal tahlil qurilmadan audio yubormaydi. Azure transcript/pronunciation funksiyasi esa audio faylni Microsoft Azure Speech’ga yuboradi — bu alohida, ixtiyoriy va hozir default holatda o‘chiq.</p>
      <div class="s109-controls"><label>Azure speech locale<select id="s109-locale"><option value="en-GB" selected>English (United Kingdom) · en-GB</option><option value="en-US">English (United States) · en-US</option></select></label><label>Clip details<input value="${formatTime(context.durationMs)} · ${Math.round(context.durationMs/1000)} s · ${Math.round((context.byteLength || 0)/1024)} KB" readonly></label></div>
      <div class="s109-notice warn">${esc(cloudText)} ${cloudReady ? 'Pronunciation scoring IELTS band emas; en-GB uchun Azure ProsodyScore mavjud emas.' : ''}</div>
      ${renderSpeakingRubric()}
      ${cloudReady ? `<div class="s109-privacy-note"><strong>Audio maxfiyligi:</strong> tanlangan clip brauzeringdan to‘g‘ridan-to‘g‘ri Microsoft Azure Speech’ga yuboriladi; IELTS Boost token Worker’i audio yoki transcript olmaydi. Microsoft real-time Speech-to-text va Pronunciation Assessment uchun customer data’ni saqlamasligini bildiradi, lekin Speech logging alohida yoqilishi mumkin va custom endpoint sozlamalari farq qilishi mumkin. Ushbu modul audio logging’ni yoqmaydi; loyiha egasi logging o‘chiqligini tasdiqlashi shart. Transcript va pronunciation uchun ikki alohida cloud processing pass bajariladi. Ovoz shaxsiy ma’lumot bo‘lishi mumkin — ota-ona/vasiy nazorati va ruxsati talab qilinadi.</div>` : ''}
      <div class="s109-actions"><button type="button" class="s109-primary" data-s109-action="local">Run local pause analysis</button><button type="button" class="s109-secondary" data-s109-action="azure" ${cloudReady ? '' : 'disabled'}>Azure transcript + pronunciation</button></div>
      ${cloudReady ? `<div class="s109-consent"><label><input type="checkbox" id="s109-guardian-consent"> <span>Ota-ona/vasiy ushbu audio yozuvni cloud xizmatida qayta ishlashga rozilik bergan va jarayonni nazorat qilmoqda.</span></label><label>Ota-ona/vasiy tomonidan berilgan approval kodi<input id="s109-guardian-code" type="password" minlength="16" maxlength="256" autocomplete="off" spellcheck="false" placeholder="Faqat ota-ona/vasiy kiritsin"></label><label><input type="checkbox" id="s109-upload-consent"> <span>Men aynan shu ${esc(context.part.toUpperCase())} audio clip’ini ikki alohida Azure Speech pass — transcript va pronunciation — uchun yuborishga roziman. Bu audio qurilmadan tashqariga chiqadi.</span></label><div id="s109-turnstile" class="s109-turnstile" aria-label="Cloud security verification"></div></div>` : ''}
      <p class="s109-status" id="s109-status" role="status" aria-live="polite">${saved ? 'Oldingi tahlil mavjud. Uni quyida qayta ko‘rish yoki yangilash mumkin.' : 'Lokal tahlilni istalgan payt, cloud upload qilmasdan boshlash mumkin.'}</p>
      <div id="s109-results">${saved ? renderMetrics(saved) : ''}</div>
      <div class="s109-actions">${saved ? '<button type="button" class="s109-secondary s109-delete" data-s109-action="delete">Delete saved analysis</button>' : ''}<button type="button" class="s109-secondary" data-s109-action="close">Close panel</button></div>
      <p class="s109-disclaimer">AWL/ACL matches faqat matndagi lexicon birliklari topilganini bildiradi; kontekstga mos ishlatilganini tasdiqlamaydi. Pause detector RMS/word timestamp asosidagi taxmin, examiner judgement emas.</p>
    </section>`;
  }

  function ensurePanel(context) {
    const existing = $('#s109-analysis-panel');
    if (existing) existing.remove();
    const evidence = $('.s99-evidence-card');
    if (!evidence) throw new Error('Speaking evidence panel topilmadi. Audio clip review ekranini och.');
    const wrapper = d.createElement('div');
    wrapper.innerHTML = panelMarkup(context);
    const panel = wrapper.firstElementChild;
    evidence.after(panel);
    activeContext = context;
    panel.scrollIntoView?.({ behavior: 'smooth', block: 'nearest' });
    return panel;
  }
  function setStatus(message, isError = false) {
    const node = $('#s109-status'); if (!node) return;
    node.textContent = String(message || ''); node.style.color = isError ? '#a13f3f' : '';
  }
  function enhanceEvidence() {
    const body = $('#s99-body');
    if (!body) return;
    body.querySelectorAll('[data-s99-evidence-part][data-s99-evidence-attempt]').forEach(row => {
      const part = row.dataset.s99EvidencePart;
      const attemptId = row.dataset.s99EvidenceAttempt;
      if (row.querySelector('[data-s109-analyze]')) return;
      const attempt = getAttempt(attemptId), clip = attempt?.clips?.[part];
      if (!clip?.id) return;
      const button = d.createElement('button');
      button.type = 'button'; button.className = 's99-btn s109-analysis-action'; button.textContent = 'Analyse speech';
      button.dataset.s109Analyze = '1'; button.dataset.attemptId = attemptId; button.dataset.part = part;
      row.appendChild(button);
    });
  }
  function openAnalysis(button) {
    const context = contextFromButton(button);
    context.byteLength = Number(getAttempt(context.attemptId)?.clips?.[context.part]?.bytes) || 0;
    ensurePanel(context);
  }

  async function runLocalAnalysis() {
    if (!activeContext) throw new Error('Tahlil qilinadigan clip tanlanmagan.');
    const id = ++runSequence, context = activeContext;
    setStatus('Audio qurilmaning o‘zida tekshirilmoqda…');
    const blob = await getClip(context);
    const localPauses = await analyseLocalAudio(blob);
    if (id !== runSequence) return null;
    const lexicon = getLexicon();
    const transcript = tidy(context.manualTranscript);
    const durationMs = localPauses.durationMs || context.durationMs;
    const lexical = lexicalEvidence(transcript, lexicon.awlRows, lexicon.aclRows);
    const pauseAnalysis = localPauses;
    const speech = transcript ? speechRate(transcript, durationMs, pauseAnalysis.totalPauseMs || 0) : { wordCount: 0, grossWpm: null, activeWpm: null, durationMs, source: 'no-transcript' };
    const result = {
      schema: 1, key: analysisKey(context.attemptId, context.part, context.clipId), attemptId: context.attemptId, part: context.part, clipId: context.clipId,
      createdAt: new Date().toISOString(), durationMs, locale: null, provider: 'Local browser analysis', transcript,
      transcriptSource: transcript ? 'Stage99 learner-entered manual transcript · not ASR' : 'No transcript supplied',
      localPauses, pauseAnalysis, speechRate: speech, lexical, pronunciation: null,
      cloudUploaded: false, isIeltsBand: false
    };
    saveAnalysis(result);
    const output = $('#s109-results'); if (output) output.innerHTML = renderMetrics(result);
    setStatus(localPauses.available ? 'Lokal pauza tahlili saqlandi. Hech qanday audio serverga yuborilmadi.' : `Transcript/lexical tahlil saqlandi. Audio pause decoder: ${localPauses.reason || 'unavailable'}`);
    refreshPanelActions();
    return result;
  }

  function refreshPanelActions() {
    const panel = $('#s109-analysis-panel');
    if (!panel || !activeContext) return;
    const saved = findAnalysis(analysisKey(activeContext.attemptId, activeContext.part, activeContext.clipId));
    const actions = panel.querySelector('.s109-actions:last-of-type');
    if (actions && saved && !actions.querySelector('[data-s109-action="delete"]')) {
      const button = d.createElement('button'); button.type = 'button'; button.className = 's109-secondary s109-delete'; button.dataset.s109Action = 'delete'; button.textContent = 'Delete saved analysis'; actions.prepend(button);
    }
  }

  async function runAzureAnalysis() {
    if (!activeContext) throw new Error('Tahlil qilinadigan clip tanlanmagan.');
    if (!cfg?.cloud?.enabled || !cfg.cloud.worker_url) throw new Error('Azure Speech cloud integratsiyasi hozir o‘chiq.');
    const guardian = $('#s109-guardian-consent')?.checked;
    const upload = $('#s109-upload-consent')?.checked;
    const guardianApprovalCode = String($('#s109-guardian-code')?.value || '').trim();
    if (!guardian || !upload || guardianApprovalCode.length < 16) throw new Error('Ota-ona/vasiy tasdig‘i, guardian approval kodi va aynan shu clip uchun upload roziligi talab qilinadi.');
    const locale = $('#s109-locale')?.value || 'en-GB';
    if (!['en-GB','en-US'].includes(locale)) throw new Error('Qo‘llab-quvvatlanmaydigan locale.');
    const id = ++runSequence, context = activeContext;
    setStatus('Cloud security tekshiruvi va qisqa muddatli Azure token olinmoqda…');
    const token = await requestSpeechToken(locale, guardianApprovalCode);
    if (Date.now() >= token.expiresAt) throw new Error('Azure token muddati tugagan. Qayta security check bajar.');
    const blob = await getClip(context);
    setStatus('Audio mahalliy PCM formatiga o‘tkazilmoqda…');
    const pcmData = await pcmFromBlob(blob, 16000);
    if (id !== runSequence) return null;
    const sdk = await loadSdk();
    setStatus('1/2 · Azure Speech transcript continuous processing…');
    const transcriptionConfig = sdkConfig(sdk, token.token, token.region, locale);
    const transcription = await continuousRecognize(sdk, transcriptionConfig, pcmData.pcm, percent => setStatus(`1/2 · Transcript processing ${percent}%`));
    if (id !== runSequence) return null;
    setStatus('2/2 · Unscripted pronunciation assessment continuous processing…');
    const segments = await readPronunciationSegments(sdk, { token: token.token, region: token.region, locale }, pcmData.pcm);
    if (id !== runSequence) return null;
    const lexicon = getLexicon();
    const transcript = transcription.transcript || '';
    const lexical = lexicalEvidence(transcript, lexicon.awlRows, lexicon.aclRows);
    const durationMs = pcmData.durationMs || context.durationMs;
    const timestampPauses = analyseWordTimings(transcription.words, durationMs, cfg.local_analysis);
    const localPauses = await analyseLocalAudio(blob);
    const pauseAnalysis = timestampPauses.available ? timestampPauses : localPauses;
    const speech = transcript ? speechRate(transcript, durationMs, pauseAnalysis.totalPauseMs || 0) : { wordCount: 0, grossWpm: null, activeWpm: null, durationMs, source: 'empty-asr' };
    const pronunciation = weightedPronunciation(segments, locale);
    const result = {
      schema: 1, key: analysisKey(context.attemptId, context.part, context.clipId), attemptId: context.attemptId, part: context.part, clipId: context.clipId,
      createdAt: new Date().toISOString(), durationMs, locale, provider: 'Microsoft Azure Speech SDK 1.53.0', transcript,
      transcriptSource: 'Azure Speech-to-Text · separate pass from unscripted pronunciation assessment',
      localPauses, pauseAnalysis, speechRate: speech, lexical, pronunciation,
      azureMetadata: { continuousMode: true, longAudioThresholdSeconds: cfg.cloud.long_audio_continuous_threshold_seconds || 30, audioPasses: 2, referenceText: 'unscripted-empty-reference', enableMiscue: false, prosodyEnabled: locale === 'en-US' },
      cloudUploaded: true, isIeltsBand: false
    };
    saveAnalysis(result);
    const output = $('#s109-results'); if (output) output.innerHTML = renderMetrics(result);
    setStatus('Azure Speech tahlili saqlandi. Audio faqat rozilik berilgan ushbu tahlil uchun Azure xizmatiga uzatildi; platforma o‘z serverida audio nusxa saqlamadi.');
    refreshPanelActions();
    return result;
  }

  async function handleClick(event) {
    const analyzeButton = event.target.closest?.('[data-s109-analyze]');
    if (analyzeButton) {
      event.preventDefault(); event.stopImmediatePropagation();
      try { openAnalysis(analyzeButton); } catch (error) { const box = $('#s99-body'); if (box) { const p = d.createElement('p'); p.className = 's109-status'; p.textContent = error.message; box.appendChild(p); } }
      return;
    }
    const actionButton = event.target.closest?.('[data-s109-action]');
    if (!actionButton) return;
    event.preventDefault(); event.stopImmediatePropagation();
    const action = actionButton.dataset.s109Action;
    if (action === 'close') { $('#s109-analysis-panel')?.remove(); activeContext = null; runSequence++; return; }
    if (action === 'delete') {
      if (!activeContext) return;
      const key = analysisKey(activeContext.attemptId, activeContext.part, activeContext.clipId);
      deleteAnalysis(key); $('#s109-results').innerHTML = ''; setStatus('Saved analysis local progress’dan o‘chirildi. Audio clip o‘z joyida qoldi.'); actionButton.remove(); return;
    }
    actionButton.disabled = true;
    try {
      if (action === 'local') await runLocalAnalysis();
      else if (action === 'azure') await runAzureAnalysis();
    } catch (error) { setStatus(String(error?.message || error).slice(0, 400), true); }
    finally { if (actionButton.isConnected) actionButton.disabled = false; }
  }

  async function init() {
    if (ready) return info();
    const core = g.__IELTS_BOOST_CORE__;
    if (!core?.getStateSnapshot || !core?.updateState || !g.IELTSBoostStage99SpeakingMock?.getClipBlob) throw new Error('Stage109: Stage99 local audio bridge yoki core local-state API yetishmaydi.');
    const response = await g.fetch(CFG_URL, { cache: 'no-cache', credentials: 'same-origin' });
    if (!response.ok) throw new Error('Stage109 configuration HTTP ' + response.status);
    cfg = await response.json();
    const cloud = cfg.cloud || {};
    if (cfg.stage !== 109 || cfg.release !== VERSION || cfg.speech_sdk?.version && cfg.speech_sdk.version !== SDK_VERSION || cfg.storage?.database !== 'ielts-boost-stage99-speaking-mock-audio-v1' || cfg.storage?.audio_store !== 'clips' || !validateCloudConfig(cloud) || !validateSpeakingRubric(cfg.public_speaking_rubric)) throw new Error('Stage109 manifest/config integrity tekshiruvi o‘tmadi.');
    d.addEventListener('click', handleClick, true);
    const host = $('#s99-body');
    if (host && g.MutationObserver) {
      observer = new g.MutationObserver(() => enhanceEvidence());
      observer.observe(host, { childList: true, subtree: true });
    }
    enhanceEvidence();
    ready = true;
    return info();
  }
  function info() {
    const root = stateRoot();
    const cloudConfigured = !!(cfg?.cloud?.enabled && cfg.cloud.worker_url && cfg.cloud.turnstile_site_key);
    return {
      ready, version: VERSION, localPauseAnalysis: true, waveformPauseEstimate: true,
      azureEnabledByOwner: !!cfg?.cloud?.enabled, azureConfigured: cloudConfigured,
      azureDefaultLocale: cfg?.cloud?.default_locale || 'en-GB', guardianApprovalCodeRequired: cfg?.cloud?.guardian_approval_code_required === true, allowedLocales: cfg?.cloud?.allowed_locales || ['en-GB','en-US'],
      continuousModeThresholdSeconds: Number(cfg?.cloud?.long_audio_continuous_threshold_seconds) || 30,
      longAudioUsesContinuousMode: true, azureProsodyLocale: 'en-US', enGbProsodyEnabled: false,
      transcriptSource: 'Azure STT when explicitly configured and consented; otherwise Stage99 manual transcript',
      awlSource: 'Stage107 learner-imported local AWL', aclSource: 'Stage103 learner-imported local ACL',
      savedAnalyses: root.analyses.length, audioStoreReused: true, audioCopied: false, automaticUpload: false,
      isIeltsBand: false, noExaminerClaim: true, speakingRubricAvailable: validateSpeakingRubric(cfg?.public_speaking_rubric), speakingCriteria: RUBRIC_CRITERIA.length, descriptorBands: RUBRIC_BANDS.map(Number), noAutomatedSpeakingBand: true
    };
  }

  g.IELTSBoostStage109SpeakingIntelligence = Object.freeze({
    version: VERSION, init, info, analyseFrameRms, analyseWordTimings, speechRate, lexicalEvidence,
    weightedPronunciation, pcmFromBlob, analyseLocalAudio, continuousRecognize, readPronunciationSegments, validateCloudConfig, validateSpeakingRubric, renderSpeakingRubric, maxClipDurationMs: MAX_CLIP_DURATION_MS
  });
  if (documentReady()) enhanceEvidence();
  function documentReady() { return d.readyState === 'interactive' || d.readyState === 'complete'; }
})(window, document);

  });
  registry.register("assets/js/stages/stage110-weekly-mentor-review.js", function stage4Factory_8() {
/* IELTS Boost · Stage 110 · Weekly Mentor Review Export
 * Builds a learner-controlled, local-only weekly evidence packet from existing Stage86/87
 * Writing records and Stage99/109 Speaking records. It never copies or uploads source data.
 * PDF is produced through the browser's native Print → Save as PDF flow; JSON and audio
 * are separately downloadable, and an offline ZIP bundle includes JSON + HTML + audio.
 */
(function (g, d) {
  'use strict';

  const VERSION = '110.0.0-weekly-mentor-review-export';
  const ID = 'stage110-weekly-mentor-review-export';
  const CFG_URL = './data/stage110-weekly-mentor-review.json';
  const STATE_KEY = 'stage110MentorReview';
  const $ = (selector, root = d) => root.querySelector(selector);
  const $$ = (selector, root = d) => Array.from(root.querySelectorAll(selector));
  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[ch]));
  const clone = value => JSON.parse(JSON.stringify(value));
  const tidy = value => String(value ?? '').replace(/\u00a0/g, ' ').replace(/[\t ]+/g, ' ').trim();
  const wordCount = value => (String(value || '').match(/[A-Za-z0-9]+(?:['’][A-Za-z0-9]+)*(?:-[A-Za-z0-9]+)*/g) || []).length;
  const nowIso = () => new Date().toISOString();
  const MONTHS_UZ = ['yanvar','fevral','mart','aprel','may','iyun','iyul','avgust','sentabr','oktabr','noyabr','dekabr'];
  const formatBytes = bytes => { const size = Math.max(0, Number(bytes) || 0); return size < 1024 ? `${size} bytes` : `${(size / 1024).toFixed(1)} KB`; };
  const MAX_AUDIO_BYTES = 20 * 1024 * 1024;

  let cfg = null;
  let ready = false;
  let opened = false;
  let overlay = null;
  let observer = null;
  let lastFocus = null;
  let currentWeekStart = '';
  let currentSelections = { writingA: '', writingB: '', speaking: '' };
  let teacherComment = '';
  let persistTimer = null;
  let exportBusy = false;
  const objectUrls = new Set();

  function localDateString(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }
  function parseLocalDate(value) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value || ''));
    if (!match) return null;
    const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]), 12, 0, 0, 0);
    if (date.getFullYear() !== Number(match[1]) || date.getMonth() !== Number(match[2]) - 1 || date.getDate() !== Number(match[3])) return null;
    return date;
  }
  function mondayOf(dateValue) {
    const date = dateValue instanceof Date ? new Date(dateValue.getTime()) : parseLocalDate(dateValue);
    if (!date || Number.isNaN(date.getTime())) return '';
    date.setHours(12, 0, 0, 0);
    const delta = (date.getDay() + 6) % 7;
    date.setDate(date.getDate() - delta);
    return localDateString(date);
  }
  function weekRange(weekStartValue) {
    const start = parseLocalDate(weekStartValue);
    if (!start) return null;
    const monday = new Date(start.getFullYear(), start.getMonth(), start.getDate(), 0, 0, 0, 0);
    const end = new Date(monday.getTime()); end.setDate(end.getDate() + 7);
    const sunday = new Date(end.getTime()); sunday.setDate(sunday.getDate() - 1);
    return { start: localDateString(monday), end: localDateString(sunday), startMs: monday.getTime(), endExclusiveMs: end.getTime() };
  }
  function parseTimestamp(value) {
    if (typeof value === 'number' && Number.isFinite(value)) return value > 0 && value < 1e12 ? value * 1000 : value;
    if (typeof value !== 'string' || !value.trim()) return null;
    const time = Date.parse(value);
    return Number.isFinite(time) ? time : null;
  }
  function inWeek(value, range) {
    const time = parseTimestamp(value);
    return !!range && time !== null && time >= range.startMs && time < range.endExclusiveMs;
  }
  function safeId(value, max = 180) { return String(value ?? '').replace(/[\u0000-\u001f]/g, '').slice(0, max); }
  function safeFilename(value, max = 80) { return String(value || 'speaking-audio').toLowerCase().replace(/[^a-z0-9._-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, max) || 'speaking-audio'; }
  function dateLabel(value) {
    const ms = parseTimestamp(value);
    if (ms === null) return 'Sana ko‘rsatilmagan';
    const date = new Date(ms);
    return `${date.getDate()}-${MONTHS_UZ[date.getMonth()]}, ${date.getFullYear()}`;
  }
  function snapshot() {
    try { return g.__IELTS_BOOST_CORE__?.getStateSnapshot?.() || {}; }
    catch (_) { return {}; }
  }
  function rootState(state = snapshot()) {
    const raw = state[STATE_KEY];
    return raw && typeof raw === 'object' ? raw : { schema: 1, preferences: {}, weeks: {} };
  }
  function weekState(weekStart = currentWeekStart, state = snapshot()) {
    const row = rootState(state).weeks?.[weekStart];
    return row && typeof row === 'object' ? row : { selections: {}, teacherComment: '', lastExport: null };
  }
  function saveWeekState(mutator) {
    const core = g.__IELTS_BOOST_CORE__;
    if (!core?.updateState) throw new Error('Mahalliy progress API topilmadi. O‘zgarish saqlanmadi.');
    core.updateState(state => {
      const current = state[STATE_KEY] && typeof state[STATE_KEY] === 'object'
        ? state[STATE_KEY] : { schema: 1, preferences: {}, weeks: {} };
      current.schema = 1;
      current.preferences = current.preferences && typeof current.preferences === 'object' ? current.preferences : {};
      current.weeks = current.weeks && typeof current.weeks === 'object' ? current.weeks : {};
      current.weeks[currentWeekStart] = current.weeks[currentWeekStart] || { selections: {}, teacherComment: '', lastExport: null };
      mutator(current, current.weeks[currentWeekStart]);
      current.updatedAt = nowIso();
      state[STATE_KEY] = current;
    }, false);
    return true;
  }
  function scheduleSave() {
    if (persistTimer) g.clearTimeout(persistTimer);
    persistTimer = g.setTimeout(() => {
      persistTimer = null;
      try {
        saveWeekState((root, week) => {
          week.selections = { ...currentSelections };
          week.teacherComment = String(teacherComment).slice(0, cfg.requirements.teacher_comment_max_chars);
          root.preferences.weekStart = currentWeekStart;
        });
      } catch (error) { showStatus(error.message, true); }
    }, 250);
  }

  function assessmentForWriting(state, day, task, draftId) {
    const bucket = state.stage87WritingAssessment?.byDay?.[String(day)]?.[task];
    const history = Array.isArray(bucket?.history) ? bucket.history : [];
    const match = history.filter(item => item?.draftId === draftId).sort((a, b) => (parseTimestamp(b.savedAt) || 0) - (parseTimestamp(a.savedAt) || 0))[0] || null;
    const selfReviews = state.stage86WritingStudio?.days?.[String(day)]?.[task]?.reviews;
    const selfReview = (Array.isArray(selfReviews) ? selfReviews : []).filter(item => item?.draftId === draftId).sort((a,b) => (parseTimestamp(b.reviewedAt) || 0) - (parseTimestamp(a.reviewedAt) || 0))[0] || null;
    const comparisons = state.stage106WritingAssessment?.byDay?.[String(day)]?.[task]?.comparisons;
    const comparison = (Array.isArray(comparisons) ? comparisons : []).filter(item => item?.aiRecordId === match?.id).sort((a,b) => (parseTimestamp(b.savedAt) || 0) - (parseTimestamp(a.savedAt) || 0))[0] || null;
    return { ai: match, self: selfReview, comparison };
  }

  function collectWritingCandidates(state, range) {
    const days = state.stage86WritingStudio?.days || {};
    const rows = [];
    Object.entries(days).forEach(([dayKey, dayValue]) => {
      const dayNumber = Number(dayKey);
      if (!Number.isInteger(dayNumber) || dayNumber < 1 || dayNumber > 84 || !dayValue || typeof dayValue !== 'object') return;
      ['task1', 'task2'].forEach(task => {
        const taskRow = dayValue[task] || {};
        const drafts = Array.isArray(taskRow.drafts) ? taskRow.drafts : [];
        drafts.forEach((draft, index) => {
          if (!draft || typeof draft !== 'object' || !draft.id || !String(draft.draft || '').trim()) return;
          if (String(draft.task || task) !== task || !inWeek(draft.savedAt, range)) return;
          if (String(draft.draft).length > cfg.requirements.writing_draft_max_chars) return;
          const links = assessmentForWriting(state, dayNumber, task, draft.id);
          rows.push({
            id: safeId(draft.id), task, day: dayNumber, week: Math.ceil(dayNumber / 7),
            savedAt: draft.savedAt, sourceId: safeId(draft.sourceId || '', 160), sourceTitle: safeId(draft.sourceTitle || 'Manba nomi saqlanmagan', 220),
            exposureStatus: safeId(draft.exposureStatus || 'not-recorded', 100), wordCount: Number(draft.wordCount) || wordCount(draft.draft),
            paragraphCount: Number(draft.paragraphCount) || String(draft.draft).trim().split(/\n\s*\n/).filter(x => x.trim()).length,
            minimumWords: Number(draft.minimumWords) || (task === 'task1' ? 150 : 250), draft: String(draft.draft),
            assessment: links.ai ? {
              kind: 'ai-assisted-practice-review', id: safeId(links.ai.id), provenance: safeId(links.ai.provenance || 'AI-assisted practice feedback', 260),
              confidence: safeId(links.ai.confidence || 'not-recorded', 20), mean: links.ai.mean !== null && links.ai.mean !== undefined && Number.isFinite(Number(links.ai.mean)) ? Number(links.ai.mean) : null,
              criteria: links.ai.criteria && typeof links.ai.criteria === 'object' ? clone(links.ai.criteria) : null,
              evidence: links.ai.evidence && typeof links.ai.evidence === 'object' ? clone(links.ai.evidence) : null,
              summary: String(links.ai.summary || '').slice(0, 1800), priorities: Array.isArray(links.ai.priorities) ? links.ai.priorities.slice(0, 5).map(x => String(x).slice(0, 300)) : []
            } : null,
            selfReview: links.self ? {
              provenance: safeId(links.self.provenance || 'Learner self-review', 220), score: links.self.score !== null && links.self.score !== undefined && Number.isFinite(Number(links.self.score)) ? Number(links.self.score) : null,
              ratings: links.self.ratings && typeof links.self.ratings === 'object' ? clone(links.self.ratings) : null,
              evidence: links.self.evidence && typeof links.self.evidence === 'object' ? clone(links.self.evidence) : null,
              summary: String(links.self.summary || '').slice(0, 1600)
            } : null,
            humanAiComparison: links.comparison ? {
              reviewerType: safeId(links.comparison.reviewerType || 'teacher', 40), meanAbsoluteError: Number(links.comparison.meanAbsoluteError),
              maxAbsoluteError: Number(links.comparison.maxAbsoluteError), criterionDeltas: clone(links.comparison.criterionDeltas || {})
            } : null,
            draftIndex: index
          });
        });
      });
    });
    return rows.sort((a, b) => (parseTimestamp(b.savedAt) || 0) - (parseTimestamp(a.savedAt) || 0));
  }

  function collectSpeakingCandidates(state, range) {
    const stored = state.stage99SpeakingMock || {};
    const attempts = [];
    if (stored.activeAttempt && typeof stored.activeAttempt === 'object') attempts.push(stored.activeAttempt);
    if (Array.isArray(stored.history)) attempts.push(...stored.history);
    const analysisRows = Array.isArray(state.stage109SpeakingIntelligence?.analyses) ? state.stage109SpeakingIntelligence.analyses : [];
    const uniqueAttempts = new Map();
    attempts.forEach(attempt => { if (attempt?.id) uniqueAttempts.set(String(attempt.id), attempt); });
    const rows = [];
    uniqueAttempts.forEach(attempt => {
      const clips = attempt.clips && typeof attempt.clips === 'object' ? attempt.clips : {};
      ['part1', 'part2', 'part3'].forEach(part => {
        const clip = clips[part];
        if (!clip?.id) return;
        const createdAt = clip.createdAt || attempt.startedAt || attempt.updatedAt;
        if (!inWeek(createdAt, range)) return;
        const analysis = analysisRows.find(item => item?.attemptId === attempt.id && item?.part === part && item?.clipId === clip.id) || null;
        const manualTranscript = String(attempt.transcripts?.[part] || '');
        const transcript = String(analysis?.transcript || manualTranscript).slice(0, cfg.requirements.transcript_max_chars);
        rows.push({
          ref: `${safeId(attempt.id, 120)}|${part}|${safeId(clip.id, 120)}`,
          attemptId: safeId(attempt.id, 120), testId: safeId(attempt.testId || '', 60), attemptTitle: safeId(attempt.title || 'Speaking Mock', 180),
          attemptStatus: safeId(attempt.status || 'unknown', 24), part, clipId: safeId(clip.id, 120),
          createdAt, durationMs: Math.max(0, Number(clip.durationMs) || 0), bytes: Math.max(0, Number(clip.bytes) || 0),
          mimeType: safeId(clip.mimeType || 'audio/webm', 100), storage: safeId(clip.storage || 'unknown', 30),
          fileName: safeFilename(`speaking-${localDateString(new Date(parseTimestamp(createdAt) || Date.now()))}-${part}.${String(clip.mimeType || '').includes('mp4') ? 'mp4' : 'webm'}`),
          transcript, transcriptAvailable: !!transcript.trim(),
          review: attempt.review && typeof attempt.review === 'object' ? {
            ratings: clone(attempt.review.ratings || {}), strengths: String(attempt.review.strengths || '').slice(0, 1600), targets: String(attempt.review.targets || '').slice(0, 1600)
          } : null,
          analysis: analysis ? {
            createdAt: analysis.createdAt || null, locale: safeId(analysis.locale || '', 12), provider: safeId(analysis.provider || '', 120),
            cloudUploaded: !!analysis.cloudUploaded, isIeltsBand: false,
            pauseAnalysis: analysis.pauseAnalysis || analysis.localPauses || null,
            speechRate: analysis.speechRate || null,
            lexical: analysis.lexical || null,
            pronunciation: analysis.pronunciation || null,
            azureMetadata: analysis.azureMetadata || null
          } : null
        });
      });
    });
    return rows.sort((a, b) => (parseTimestamp(b.createdAt) || 0) - (parseTimestamp(a.createdAt) || 0));
  }

  function defaultSelections(writing, speaking, saved = {}) {
    const valid = id => writing.some(item => item.id === id);
    let a = valid(saved.writingA) ? saved.writingA : '';
    let b = valid(saved.writingB) ? saved.writingB : '';
    if (!a) a = writing.find(item => item.task === 'task1')?.id || writing[0]?.id || '';
    if (!b) b = writing.find(item => item.task === 'task2' && item.id !== a)?.id || writing.find(item => item.id !== a)?.id || '';
    if (a === b) b = writing.find(item => item.id !== a)?.id || '';
    const usableSpeaking = speaking.filter(item => item.transcriptAvailable && item.analysis);
    const speakingRef = usableSpeaking.some(item => item.ref === saved.speaking) ? saved.speaking : usableSpeaking[0]?.ref || '';
    return { writingA: a, writingB: b, speaking: speakingRef };
  }

  function validateSelection(writing, speaking, selections) {
    const errors = [];
    const first = writing.find(item => item.id === selections.writingA);
    const second = writing.find(item => item.id === selections.writingB);
    const audio = speaking.find(item => item.ref === selections.speaking);
    if (!first) errors.push('1-Writing ishi tanlanmagan yoki ushbu haftada saqlanmagan.');
    if (!second) errors.push('2-Writing ishi tanlanmagan yoki ushbu haftada saqlanmagan.');
    if (first && second && first.id === second.id) errors.push('Ikki slot uchun bir xil Writing draft tanlangan.');
    if (!audio) errors.push('Speaking audio tanlanmagan yoki ushbu haftada mavjud emas.');
    else {
      if (!audio.transcriptAvailable) errors.push('Speaking transcript mavjud emas. Avval Stage 109 tahlili yoki Stage 99 transcriptini tayyorlang.');
      if (!audio.analysis) errors.push('Tanlangan Speaking audio uchun Stage 109 tahlili topilmadi. Avval lokal Speaking tahlilini bajaring.');
    }
    if (first && second && first.draft === second.draft && first.id !== second.id) errors.push('Ikki Writing yozuvi matni aynan bir xil; ikkinchi boshqa ishni tanlang.');
    return { valid: errors.length === 0, errors, writing: [first, second].filter(Boolean), speaking: audio || null };
  }

  function buildBundle(state, range, writing, speaking, selections, note, audioInfo = {}) {
    const selected = validateSelection(writing, speaking, selections);
    if (!selected.valid) throw new Error(selected.errors.join(' '));
    const comment = String(note || '').trim().slice(0, cfg.requirements.teacher_comment_max_chars);
    return {
      schema: 'IELTS-Boost.WeeklyMentorReview', schemaVersion: 1, release: VERSION,
      generatedAt: nowIso(), timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'browser-local',
      week: { type: 'calendar-week', firstDay: 'Monday', lastDay: 'Sunday', start: range.start, end: range.end, timezone: 'browser-local' },
      privacy: { localOnly: true, automaticUpload: false, userInitiatedExport: true, selectedRecordsOnly: true },
      policy: { officialIeltsExaminerResult: false, learnerPracticeEvidenceOnly: true, missingScoresInferred: false, aiAndHumanReviewsSeparated: true },
      writing: selected.writing.map(item => ({
        id: item.id, task: item.task, day: item.day, curriculumWeek: item.week, savedAt: item.savedAt,
        source: { id: item.sourceId, title: item.sourceTitle, exposureStatus: item.exposureStatus },
        wordCount: item.wordCount, minimumWords: item.minimumWords, wordMinimumMet: item.wordCount >= item.minimumWords,
        paragraphCount: item.paragraphCount, draft: item.draft,
        aiAssessment: item.assessment, learnerSelfReview: item.selfReview, humanAiComparison: item.humanAiComparison
      })),
      speaking: {
        attemptId: selected.speaking.attemptId, testId: selected.speaking.testId, title: selected.speaking.attemptTitle,
        part: selected.speaking.part, recordedAt: selected.speaking.createdAt, durationMs: selected.speaking.durationMs,
        transcript: selected.speaking.transcript || null, transcriptAvailable: selected.speaking.transcriptAvailable,
        learnerReflection: selected.speaking.review, analysis: selected.speaking.analysis,
        audioAttachment: {
          fileName: safeFilename(audioInfo.fileName || selected.speaking.fileName), mimeType: selected.speaking.mimeType,
          bytes: Number(audioInfo.bytes ?? selected.speaking.bytes) || 0, includedInZipBundle: true,
          embeddedInJson: false, downloadAsSeparateFileAvailable: true
        },
        assessmentNotice: 'Speaking transcript and acoustic metrics are supplementary evidence only; they are not an official IELTS band or examiner decision.'
      },
      mentorComment: comment,
      completeness: { writingItems: 2, speakingAudioItems: 1, audioBlobVerified: true, writingAssessmentMayBeMissing: selected.writing.some(item => !item.assessment && !item.selfReview) },
      sourceStateNote: 'Original progress, drafts, assessments and audio were read only. This export did not modify or delete source records.'
    };
  }

  function crc32(bytes) {
    let crc = 0xFFFFFFFF;
    for (let i = 0; i < bytes.length; i++) {
      crc ^= bytes[i];
      for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ ((crc & 1) ? 0xEDB88320 : 0);
    }
    return (crc ^ 0xFFFFFFFF) >>> 0;
  }
  function dosDateTime(date = new Date()) {
    const year = Math.max(1980, date.getFullYear());
    const dosTime = (date.getHours() << 11) | (date.getMinutes() << 5) | Math.floor(date.getSeconds() / 2);
    const dosDate = ((year - 1980) << 9) | ((date.getMonth() + 1) << 5) | date.getDate();
    return { dosTime, dosDate };
  }
  async function createStoredZip(files) {
    const encoder = new TextEncoder();
    const locals = [], centrals = [];
    let offset = 0;
    const { dosTime, dosDate } = dosDateTime();
    for (const file of files) {
      const name = encoder.encode(file.name);
      const data = file.bytes instanceof Uint8Array ? file.bytes : new Uint8Array(await file.bytes.arrayBuffer());
      if (!name.length || name.length > 220 || data.length > 0xFFFFFFFF) throw new Error('ZIP fayl nomi yoki hajmi noto‘g‘ri.');
      const crc = crc32(data);
      const local = new Uint8Array(30 + name.length + data.length);
      const lv = new DataView(local.buffer);
      lv.setUint32(0, 0x04034B50, true); lv.setUint16(4, 20, true); lv.setUint16(6, 0x0800, true);
      lv.setUint16(8, 0, true); lv.setUint16(10, dosTime, true); lv.setUint16(12, dosDate, true);
      lv.setUint32(14, crc, true); lv.setUint32(18, data.length, true); lv.setUint32(22, data.length, true);
      lv.setUint16(26, name.length, true); lv.setUint16(28, 0, true);
      local.set(name, 30); local.set(data, 30 + name.length);
      const central = new Uint8Array(46 + name.length);
      const cv = new DataView(central.buffer);
      cv.setUint32(0, 0x02014B50, true); cv.setUint16(4, 20, true); cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true); cv.setUint16(10, 0, true); cv.setUint16(12, dosTime, true); cv.setUint16(14, dosDate, true);
      cv.setUint32(16, crc, true); cv.setUint32(20, data.length, true); cv.setUint32(24, data.length, true);
      cv.setUint16(28, name.length, true); cv.setUint16(30, 0, true); cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true); cv.setUint16(36, 0, true); cv.setUint32(38, 0, true); cv.setUint32(42, offset, true);
      central.set(name, 46);
      locals.push(local); centrals.push(central); offset += local.length;
    }
    const centralSize = centrals.reduce((sum, row) => sum + row.length, 0);
    const end = new Uint8Array(22); const ev = new DataView(end.buffer);
    ev.setUint32(0, 0x06054B50, true); ev.setUint16(4, 0, true); ev.setUint16(6, 0, true);
    ev.setUint16(8, files.length, true); ev.setUint16(10, files.length, true);
    ev.setUint32(12, centralSize, true); ev.setUint32(16, offset, true); ev.setUint16(20, 0, true);
    return new Blob([...locals, ...centrals, end], { type: 'application/zip' });
  }

  function reportHtml(bundle, printable = true) {
    const writing = bundle.writing.map((item, index) => {
      const assessment = item.aiAssessment || null;
      const self = item.learnerSelfReview || null;
      const scoreBlock = assessment
        ? `<p><b>AI-assisted task mean:</b> ${assessment.mean == null ? 'Not recorded' : `${esc(assessment.mean)} / 9`} · Confidence: ${esc(assessment.confidence || 'not recorded')} · <small>${esc(assessment.provenance || '')}</small></p>`
        : self ? `<p><b>Learner self-review:</b> ${self.score == null ? 'No mean recorded' : `${esc(self.score)} / 9`} · <small>${esc(self.provenance || '')}</small></p>`
          : '<p class="muted">No linked criterion review was found for this exact saved draft. No score was inferred.</p>';
      const criteria = assessment?.criteria || self?.ratings || {};
      const labels = { task_achievement:'Task Achievement', task_response:'Task Response', coherence_cohesion:'Coherence & Cohesion', lexical_resource:'Lexical Resource', grammatical_range_accuracy:'Grammatical Range & Accuracy' };
      const scoreRows = Object.entries(criteria).map(([key, value]) => {
        const band = typeof value === 'object' ? value.band : value;
        const evidence = assessment?.evidence?.[key]?.quote || self?.evidence?.[key] || '';
        const reason = assessment?.evidence?.[key]?.reason || '';
        return `<tr><th>${esc(labels[key] || key)}</th><td>${band == null ? '—' : esc(band)}</td><td>${esc(evidence)}</td><td>${esc(reason)}</td></tr>`;
      }).join('');
      const comparison = item.humanAiComparison ? `<h3>Human / AI comparison</h3><p class="meta">Reviewer: ${esc(item.humanAiComparison.reviewerType)} · Mean absolute error: ${Number.isFinite(item.humanAiComparison.meanAbsoluteError) ? esc(item.humanAiComparison.meanAbsoluteError) : 'Not recorded'} · Maximum absolute error: ${Number.isFinite(item.humanAiComparison.maxAbsoluteError) ? esc(item.humanAiComparison.maxAbsoluteError) : 'Not recorded'}</p><p class="meta">Criterion deltas: ${esc(Object.entries(item.humanAiComparison.criterionDeltas || {}).map(([key,value]) => `${labels[key] || key}: ${value}`).join(' · ') || 'Not recorded')}</p>` : '';
      return `<section class="writing-item"><h2>Writing ${index + 1} · ${item.task === 'task1' ? 'Academic Task 1' : 'Academic Task 2'}</h2><p class="meta">${esc(dateLabel(item.savedAt))} · Day ${item.day} · ${item.wordCount} words · ${item.paragraphCount} paragraphs · Source: ${esc(item.source.title)}</p><p class="meta">Word minimum: ${item.wordMinimumMet ? 'met' : 'not met'} (${item.minimumWords} required)</p>${scoreBlock}${scoreRows ? `<table><thead><tr><th>Criterion</th><th>Score</th><th>Evidence</th><th>Reason</th></tr></thead><tbody>${scoreRows}</tbody></table>` : ''}${assessment?.summary ? `<h3>Assessment summary</h3><p>${esc(assessment.summary)}</p>` : ''}${assessment?.priorities?.length ? `<h3>Next priorities</h3><ol>${assessment.priorities.map(x => `<li>${esc(x)}</li>`).join('')}</ol>` : ''}${comparison}<h3>Candidate response</h3><pre class="draft">${esc(item.draft)}</pre></section>`;
    }).join('');
    const speaking = bundle.speaking;
    const pause = speaking.analysis?.pauseAnalysis;
    const pace = speaking.analysis?.speechRate;
    const metrics = [
      ['Recording', `${esc(speaking.part)} · ${esc(dateLabel(speaking.recordedAt))} · ${Math.round(speaking.durationMs / 1000)}s`],
      ['Transcript', speaking.transcriptAvailable ? `${wordCount(speaking.transcript)} words` : 'Not available'],
      ['Speech rate', pace?.grossWpm == null ? 'Not available' : `${esc(pace.grossWpm)} gross WPM · ${pace.activeWpm == null ? 'active WPM unavailable' : `${esc(pace.activeWpm)} active WPM`}`],
      ['Pause estimate', pause?.available ? `${esc(pause.pauseCount ?? pause.pauses?.length ?? 0)} pauses · ${Math.round(Number(pause.totalPauseMs) / 1000)}s total` : 'Not available'],
      ['Pronunciation', speaking.analysis?.pronunciation ? 'Azure assistive output available (not IELTS score)' : 'No Azure pronunciation result']
    ];
    const ratingLabels = { fluency:'Fluency', lexical:'Lexical Resource', grammar:'Grammar', pronunciation:'Pronunciation' };
    const ratingRows = Object.entries(speaking.learnerReflection?.ratings || {}).map(([key,value]) => `<tr><th>${esc(ratingLabels[key] || key)}</th><td>${esc(value)}</td></tr>`).join('');
    const speakingReview = speaking.learnerReflection ? `<h3>Learner self-review · not examiner scoring</h3>${ratingRows ? `<table><tbody>${ratingRows}</tbody></table>` : '<p class="muted">No self-ratings saved.</p>'}<p><b>Strengths:</b> ${esc(speaking.learnerReflection.strengths || '—')}</p><p><b>Targets:</b> ${esc(speaking.learnerReflection.targets || '—')}</p>` : '';
    const awlMatches = speaking.analysis?.lexical?.awl?.matches || [];
    const aclMatches = speaking.analysis?.lexical?.acl?.matches || [];
    const awlLabels = awlMatches.slice(0,20).map(item => typeof item === 'string' ? item : item?.headword || item?.word || '').filter(Boolean);
    const aclLabels = aclMatches.slice(0,20).map(item => typeof item === 'string' ? item : item?.phrase || '').filter(Boolean);
    const lexicalBlock = speaking.analysis?.lexical ? `<h3>AWL / ACL transcript matches · supplementary evidence</h3><p>AWL: ${awlMatches.length} matched families · ACL: ${aclMatches.length} matched phrases.</p><p>${awlLabels.length ? `AWL: ${esc(awlLabels.join(', '))}` : 'AWL matches: none recorded.'}</p><p>${aclLabels.length ? `ACL: ${esc(aclLabels.join('; '))}` : 'ACL matches: none recorded.'}</p><p class="muted">Lexical matches indicate that items were found in the transcript; they do not establish correct, natural or context-appropriate use.</p>` : '';
    return `<!doctype html><html lang="uz"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Weekly Mentor Review · ${esc(bundle.week.start)}</title><style>
      :root{color-scheme:light}*{box-sizing:border-box}body{font-family:Arial,Helvetica,sans-serif;color:#1a2734;margin:0;background:#fff;font-size:10.5pt;line-height:1.48}main{max-width:850px;margin:0 auto;padding:28px}h1{font-size:23pt;line-height:1.15;margin:0 0 6px}h2{font-size:16pt;margin:22px 0 5px}h3{font-size:11pt;margin:14px 0 4px}.kicker{font-size:8pt;letter-spacing:1.2px;color:#557184;font-weight:bold}.meta,.muted,small{color:#526373;font-size:9pt}.summary{border:1px solid #dce4eb;border-radius:10px;padding:12px;margin:16px 0;background:#f8fafc}.pill{display:inline-block;border:1px solid #cdd9e2;border-radius:20px;padding:3px 8px;margin:2px;font-size:8pt}.writing-item{break-inside:avoid-page;border-top:1px solid #d6e0e8;padding-top:8px;margin-top:22px}table{width:100%;border-collapse:collapse;font-size:8.5pt;margin:8px 0 12px}th,td{border:1px solid #d7e0e7;padding:6px;vertical-align:top;text-align:left;overflow-wrap:anywhere}th{background:#f3f6f8}.draft,.transcript{white-space:pre-wrap;overflow-wrap:anywhere;font-family:Arial,Helvetica,sans-serif;font-size:9.5pt;line-height:1.5;background:#fafbfc;border:1px solid #e0e6eb;border-radius:8px;padding:12px}.notice{background:#fff7e8;border-left:4px solid #b17a2b;padding:10px;margin:12px 0}.footer{margin-top:24px;padding-top:10px;border-top:1px solid #d9e1e8;color:#5a6876;font-size:8pt}.actions{display:flex;gap:8px;margin-bottom:20px}.actions button{padding:10px 14px;border:0;border-radius:8px;background:#176b8c;color:white;font-weight:bold;cursor:pointer}@page{size:A4;margin:14mm}@media print{main{max-width:none;padding:0}.actions{display:none}.writing-item{break-inside:auto}h2,h3{break-after:avoid}.draft,.transcript{break-inside:auto}}
    </style></head><body><main><div class="actions"><button onclick="window.print()">Print / Save as PDF</button><button onclick="window.close()">Close</button></div><div class="kicker">IELTS BOOST · STAGE 110 · LOCAL-ONLY EXPORT</div><h1>Weekly Mentor Review</h1><p class="meta">${esc(bundle.week.start)} — ${esc(bundle.week.end)} · Generated ${esc(dateLabel(bundle.generatedAt))} · Timezone: ${esc(bundle.timezone)}</p>
      <div class="summary"><b>Packet contents</b><div><span class="pill">2 Writing drafts</span><span class="pill">1 Speaking audio attachment</span><span class="pill">JSON evidence</span></div><p class="meta">Speaking file: ${esc(speaking.audioAttachment.fileName)} · ${esc(formatBytes(speaking.audioAttachment.bytes))} · Downloaded as a separate audio file or included in the ZIP evidence bundle.</p></div>
      <div class="notice"><b>Assessment notice:</b> This packet contains practice evidence, learner self-review and (where available) AI-assisted feedback. It is not an official IELTS result and does not represent an official examiner decision. Missing assessment data is not inferred.</div>
      ${writing}<section class="speaking-item"><h2>Speaking evidence · ${esc(speaking.part)}</h2><p class="meta">${esc(speaking.title)} · Attempt ${esc(speaking.attemptId)}</p><table><tbody>${metrics.map(([k,v])=>`<tr><th>${esc(k)}</th><td>${v}</td></tr>`).join('')}</tbody></table>${speakingReview}${lexicalBlock}${speaking.transcriptAvailable ? `<h3>Transcript</h3><pre class="transcript">${esc(speaking.transcript)}</pre>` : '<p class="muted">Transcript is not available for this audio clip. The audio file is still included in the ZIP evidence bundle.</p>'}</section>
      <section><h2>Mentor / teacher notes</h2><pre class="transcript">${esc(bundle.mentorComment || 'No teacher comment was entered.')}</pre></section>
      <div class="footer">Generated locally by IELTS Boost Stage 110. Selected records only. Source Writing records, Speaking recordings and analysis history were read only; nothing was automatically uploaded or deleted.</div></main>${printable ? '<script>window.addEventListener("load",()=>setTimeout(()=>{try{window.focus();window.print()}catch(_){}} ,350));</script>' : ''}</body></html>`;
  }

  function renderSelect(label, name, options, value, placeholder) {
    return `<label class="s110-field"><span>${esc(label)}</span><select data-s110-select="${name}"><option value="">${esc(placeholder)}</option>${options.map(item => `<option value="${esc(item.value)}" ${item.value === value ? 'selected' : ''}>${esc(item.label)}</option>`).join('')}</select></label>`;
  }
  function statusClass(error) { return error ? 's110-status error' : 's110-status'; }
  function showStatus(message, error = false) {
    const node = $('#s110-status', overlay || d);
    if (node) { node.className = statusClass(error); node.textContent = String(message || ''); }
  }
  function createOverlay() {
    if (overlay && overlay.isConnected) return overlay;
    overlay = d.createElement('div'); overlay.id = 's110-overlay'; overlay.className = 's110-overlay'; overlay.hidden = true;
    overlay.innerHTML = `<section class="s110-dialog" role="dialog" aria-modal="true" aria-labelledby="s110-title"><header class="s110-header"><div><span class="s110-kicker">IELTS BOOST · STAGE 110</span><h1 id="s110-title">Weekly Mentor Review</h1><p>Haftalik 2 ta Writing ishi + 1 ta Speaking audio. Barcha ma’lumotlar ushbu brauzerda yig‘iladi.</p></div><button type="button" class="s110-close" data-s110-action="close" aria-label="Hisobot oynasini yopish">×</button></header><div id="s110-body"></div></section>`;
    d.body.appendChild(overlay);
    return overlay;
  }
  function getCandidateLists() {
    const state = snapshot();
    const range = weekRange(currentWeekStart);
    const writing = collectWritingCandidates(state, range);
    const speaking = collectSpeakingCandidates(state, range);
    return { state, range, writing, speaking };
  }
  function normalizeSelections(writing, speaking) {
    const saved = weekState(currentWeekStart).selections || {};
    const next = defaultSelections(writing, speaking, { ...saved, ...currentSelections });
    if (!currentSelections.writingA && !currentSelections.writingB && !currentSelections.speaking) currentSelections = next;
    else {
      currentSelections = {
        writingA: writing.some(x => x.id === currentSelections.writingA) ? currentSelections.writingA : next.writingA,
        writingB: writing.some(x => x.id === currentSelections.writingB && x.id !== currentSelections.writingA) ? currentSelections.writingB : next.writingB,
        speaking: speaking.some(x => x.ref === currentSelections.speaking) ? currentSelections.speaking : next.speaking
      };
    }
    if (currentSelections.writingA === currentSelections.writingB) currentSelections.writingB = writing.find(x => x.id !== currentSelections.writingA)?.id || '';
  }
  function selectedSummary(writing, speaking) {
    const result = validateSelection(writing, speaking, currentSelections);
    if (!result.valid) return `<div class="s110-empty"><b>Eksport uchun ma’lumot yetarli emas</b><p>${result.errors.map(esc).join('<br>')}</p></div>`;
    const rows = result.writing.map((item, index) => `<div class="s110-selected-row"><b>Writing ${index + 1} · ${item.task === 'task1' ? 'Task 1' : 'Task 2'}</b><span>${item.wordCount} words · ${esc(dateLabel(item.savedAt))}</span><small>${item.assessment ? `Assessment linked · mean ${item.assessment.mean ?? 'not recorded'}` : item.selfReview ? 'Learner self-review linked' : 'No linked score; draft will still be included'}</small></div>`).join('');
    const audio = result.speaking;
    return `<div class="s110-selected-grid">${rows}<div class="s110-selected-row"><b>Speaking · ${esc(audio.part.toUpperCase())}</b><span>${Math.round(audio.durationMs / 1000)} sec · ${Math.round(audio.bytes / 1024)} KB</span><small>${audio.transcriptAvailable ? `${wordCount(audio.transcript)} transcript words` : 'No transcript linked'} · ${audio.analysis ? 'Stage109 analysis linked' : 'No Stage109 analysis'}</small></div></div>`;
  }
  function render() {
    if (!opened) return;
    const host = $('#s110-body', overlay);
    if (!host) return;
    const { range, writing, speaking } = getCandidateLists();
    if (!range) { host.innerHTML = '<p class="s110-empty">Hafta sanasi noto‘g‘ri.</p>'; return; }
    normalizeSelections(writing, speaking);
    const aOptions = writing.map(item => ({ value: item.id, label: `${item.task === 'task1' ? 'Task 1' : 'Task 2'} · ${dateLabel(item.savedAt)} · ${item.wordCount} words · ${item.sourceTitle}` }));
    const bOptions = writing.filter(item => item.id !== currentSelections.writingA).map(item => ({ value: item.id, label: `${item.task === 'task1' ? 'Task 1' : 'Task 2'} · ${dateLabel(item.savedAt)} · ${item.wordCount} words · ${item.sourceTitle}` }));
    const sOptions = speaking.filter(item => item.transcriptAvailable && item.analysis).map(item => ({ value: item.ref, label: `${item.part.toUpperCase()} · ${dateLabel(item.createdAt)} · ${Math.round(item.durationMs / 1000)} sec · ${item.attemptTitle}` }));
    const complete = validateSelection(writing, speaking, currentSelections).valid;
    const current = weekState(currentWeekStart);
    host.innerHTML = `<section class="s110-week-card"><div><span class="s110-kicker">CALENDAR WEEK · MONDAY → SUNDAY</span><h2>${esc(dateLabel(range.start))} – ${esc(dateLabel(range.end))}</h2><p>Faqat shu kalendar haftasida saqlangan Writing draftlari va yozilgan Speaking audio yozuvlari ro‘yxatga olinadi.</p></div><label class="s110-field"><span>Haftaning istalgan sanasi</span><input type="date" data-s110-week value="${esc(currentWeekStart)}"></label></section>
      <section class="s110-counts"><div><strong>${writing.length}</strong><span>Saqlangan Writing draft</span></div><div><strong>${speaking.length}</strong><span>Speaking audio clip</span></div><div><strong>${complete ? '3/3' : `${[currentSelections.writingA,currentSelections.writingB,currentSelections.speaking].filter(Boolean).length}/3`}</strong><span>Tanlangan dalil</span></div></section>
      <section class="s110-card"><div class="s110-card-heading"><div><span class="s110-kicker">WRITING EVIDENCE</span><h2>2 ta Writing ishi</h2><p>Draft matni va unga aynan bog‘langan mavjud baholashlar eksport qilinadi. Baholash yo‘q bo‘lsa, ball taxmin qilinmaydi.</p></div></div><div class="s110-form-grid">${renderSelect('Writing 1', 'writingA', aOptions, currentSelections.writingA, 'Birinchi Writing ishini tanlang')}${renderSelect('Writing 2', 'writingB', bOptions, currentSelections.writingB, 'Ikkinchi Writing ishini tanlang')}</div></section>
      <section class="s110-card"><div class="s110-card-heading"><div><span class="s110-kicker">SPEAKING EVIDENCE</span><h2>1 ta Speaking audio</h2><p>Faqat transcripti va aynan shu audio clip’iga bog‘langan Stage 109 tahlili bor yozuvlar eksportga yaroqli. Yetishmasa, avval Stage 109 lokal tahlilini bajaring.</p></div></div>${renderSelect('Speaking clip', 'speaking', sOptions, currentSelections.speaking, 'Speaking audio tanlang')}</section>
      <section class="s110-card"><div class="s110-card-heading"><div><span class="s110-kicker">MENTOR FEEDBACK</span><h2>O‘qituvchi izohi</h2><p>Izoh faqat ushbu haftalik hisobotga tegishli. Asl o‘quv progressi o‘zgartirilmaydi.</p></div></div><label class="s110-field"><span>Teacher / mentor comment (max ${cfg.requirements.teacher_comment_max_chars} belgi)</span><textarea data-s110-comment maxlength="${cfg.requirements.teacher_comment_max_chars}" rows="5" placeholder="O‘qituvchi kuchli tomonlar, keyingi vazifalar yoki tavsiyalarni yozishi mumkin…">${esc(teacherComment)}</textarea></label></section>
      <section class="s110-preview"><h2>Export preview</h2>${selectedSummary(writing, speaking)}<div class="s110-privacy"><b>Maxfiylik:</b> PDF, JSON, audio va ZIP faqat ushbu qurilmaga yuklanadi. Hech qanday tashqi serverga avtomatik yuborilmaydi. JSON ichiga audio binary kiritilmaydi; audio ZIP ichida alohida fayl sifatida bo‘ladi.</div><label class="s110-confirm"><input type="checkbox" data-s110-confirm><span>Men eksport qilinadigan 2 ta Writing ishi, 1 ta Speaking audio, transcript va shaxsiy izohni tekshirdim. Fayllarni o‘zim ulashaman.</span></label><div class="s110-actions"><button type="button" data-s110-action="pdf" ${complete ? '' : 'disabled'}>PDF / Save as PDF</button><button type="button" data-s110-action="json" ${complete ? '' : 'disabled'}>JSON export</button><button type="button" data-s110-action="audio" ${complete ? '' : 'disabled'}>Speaking audio</button><button type="button" class="primary" data-s110-action="bundle" ${complete ? '' : 'disabled'}>ZIP evidence bundle</button></div><p id="s110-status" class="s110-status" role="status" aria-live="polite">${complete ? '3 ta dalil tanlandi. Eksport qilishdan oldin rozilik katagini belgilang.' : 'Eksportni yoqish uchun aynan 2 ta Writing va 1 ta Speaking audio kerak.'}</p></section>`;
    }

  function currentBundleData() {
    const lists = getCandidateLists();
    const selected = validateSelection(lists.writing, lists.speaking, currentSelections);
    if (!selected.valid) throw new Error(selected.errors.join(' '));
    return { ...lists, selected };
  }
  async function buildCurrentBundle() {
    const { range, writing, speaking, selected } = currentBundleData();
    const blob = await g.IELTSBoostStage99SpeakingMock?.getClipBlob?.(selected.speaking.clipId);
    if (!(blob instanceof Blob) || !blob.size) throw new Error('Tanlangan audio blob topilmadi. Original yozuv o‘chirilmagan bo‘lishi mumkin, lekin brauzer xotirasi tozalangan yoki boshqa qurilmada bo‘lishi mumkin. Audio qayta yuklab/yozib oling.');
    if (blob.size > cfg.requirements.audio_max_bytes || blob.size > MAX_AUDIO_BYTES) throw new Error('Audio 20 MB limitdan oshgan. Qisqaroq recording tanlang.');
    const bundle = buildBundle(snapshot(), range, writing, speaking, currentSelections, teacherComment, { fileName: selected.speaking.fileName, bytes: blob.size });
    return { bundle, audioBlob: blob, audioName: selected.speaking.fileName, lists: { writing: writing.length, speaking: speaking.length } };
  }
  function downloadBlob(blob, filename) {
    const url = g.URL.createObjectURL(blob); objectUrls.add(url);
    const link = d.createElement('a'); link.href = url; link.download = filename; link.style.display = 'none'; d.body.appendChild(link); link.click(); link.remove();
    g.setTimeout(() => { g.URL.revokeObjectURL(url); objectUrls.delete(url); }, 30000);
    return true;
  }
  function exportConfirmed() { return !!$('[data-s110-confirm]', overlay)?.checked; }
  function saveExportAudit(type, bundle) {
    const selection = bundle ? {
      writingDraftIds: bundle.writing.map(x => x.id), speakingAttemptId: bundle.speaking.attemptId,
      speakingClipId: bundle.speaking.audioAttachment.fileName, speakingPart: bundle.speaking.part
    } : null;
    saveWeekState((root, week) => {
      week.selections = { ...currentSelections };
      week.teacherComment = teacherComment.slice(0, cfg.requirements.teacher_comment_max_chars);
      week.lastExport = { type, at: nowIso(), selection, recordCount: 3, localOnly: true };
      root.preferences.weekStart = currentWeekStart;
    });
  }
  function selectedBundleHtml(bundle) { return reportHtml(bundle, true); }
  async function handleExport(action) {
    if (exportBusy) return;
    if (!exportConfirmed()) { showStatus('Avval shaxsiy ma’lumotlar va tanlangan fayllar tekshirilganini tasdiqlang.', true); return; }
    exportBusy = true;
    let printWindow = null;
    if (action === 'pdf') {
      // Open synchronously inside the trusted click before asynchronous IndexedDB access.
      printWindow = g.open('', '_blank');
      if (!printWindow) { exportBusy = false; showStatus('Print oynasi bloklandi. Brauzerda pop-up ruxsatini bering va qayta urinib ko‘ring.', true); return; }
      printWindow.document.write('<!doctype html><title>Preparing mentor report…</title><p>Hisobot tayyorlanmoqda…</p>');
    }
    $$('[data-s110-action]', overlay).forEach(button => { button.disabled = true; });
    try {
      const built = await buildCurrentBundle();
      const jsonText = JSON.stringify(built.bundle, null, 2) + '\n';
      const baseName = `mentor-review-${built.bundle.week.start}`;
      if (action === 'pdf') {
        if (!printWindow || printWindow.closed) throw new Error('Print oynasi yopildi. Qayta urinib ko‘ring.');
        printWindow.document.open(); printWindow.document.write(selectedBundleHtml(built.bundle)); printWindow.document.close();
        showStatus('Print oynasi ochildi. Printer maqsadidan “Save as PDF” ni tanlang. Audio ZIP bundle yoki alohida audio fayl sifatida yuklab olinadi.');
        saveExportAudit('pdf-print', built.bundle);
      } else if (action === 'json') {
        downloadBlob(new Blob([jsonText], { type: 'application/json;charset=utf-8' }), `${baseName}.json`);
        showStatus('JSON yuklab olindi. Audio binary JSON ichiga qo‘shilmadi; uni alohida yoki ZIP bundle orqali yuklab oling.');
        saveExportAudit('json', built.bundle);
      } else if (action === 'audio') {
        downloadBlob(built.audioBlob, built.audioName);
        showStatus('Tanlangan Speaking audio yuklab olindi.');
        saveExportAudit('audio', built.bundle);
      } else if (action === 'bundle') {
        const files = [
          { name: `${baseName}.json`, bytes: new TextEncoder().encode(jsonText) },
          { name: `${baseName}-print.html`, bytes: new TextEncoder().encode(reportHtml(built.bundle, false)) },
          { name: built.audioName, bytes: built.audioBlob }
        ];
        const zip = await createStoredZip(files);
        downloadBlob(zip, `${baseName}-evidence-bundle.zip`);
        showStatus('ZIP evidence bundle yuklab olindi: JSON + print-ready HTML + haqiqiy Speaking audio. PDF uchun HTML faylni ochib Print → Save as PDF qiling.');
        saveExportAudit('zip-bundle', built.bundle);
      }
      renderStatusAfterExport();
    } catch (error) {
      if (printWindow && !printWindow.closed) { try { printWindow.close(); } catch (_) {} }
      showStatus(String(error?.message || error).slice(0, 600), true);
    } finally {
      exportBusy = false;
      $$('[data-s110-action]', overlay).forEach(button => { const complete = currentBundleDataSafe().valid; button.disabled = !complete; });
    }
  }
  function currentBundleDataSafe() {
    try { const v = currentBundleData(); return { valid: v.selected.valid }; } catch (_) { return { valid: false }; }
  }
  function renderStatusAfterExport() {
    const status = $('#s110-status', overlay);
    if (status && !status.classList.contains('error')) status.textContent = 'Eksport amali yakunlandi. Manba ma’lumotlar o‘zgartirilmadi; fayllarni o‘zingiz ulashing.';
  }

  function ensureEntry() {
    const nav = $('#nav');
    if (nav && !nav.querySelector('[data-s110-open]')) {
      const button = d.createElement('button'); button.type = 'button'; button.dataset.s110Open = '1'; button.className = 'nav-btn'; button.textContent = 'Mentor Review'; button.setAttribute('aria-haspopup', 'dialog');
      const anchor = nav.querySelector('[data-s86-open]');
      if (anchor) anchor.insertAdjacentElement('afterend', button); else nav.appendChild(button);
    }
    const mobile = $('#mobileBottom');
    if (mobile && !mobile.querySelector('[data-s110-open]')) {
      const button = d.createElement('button'); button.type = 'button'; button.dataset.s110Open = '1'; button.innerHTML = '<b>▣</b>Mentor'; button.setAttribute('aria-haspopup', 'dialog'); mobile.appendChild(button);
    }
  }
  function open() {
    if (!ready) return false;
    lastFocus = d.activeElement;
    const preferred = rootState().preferences?.weekStart;
    currentWeekStart = mondayOf(preferred || new Date());
    const savedWeek = weekState(currentWeekStart);
    currentSelections = { writingA: safeId(savedWeek.selections?.writingA), writingB: safeId(savedWeek.selections?.writingB), speaking: safeId(savedWeek.selections?.speaking, 300) };
    teacherComment = String(savedWeek.teacherComment || '').slice(0, cfg.requirements.teacher_comment_max_chars);
    overlay = createOverlay(); overlay.hidden = false; opened = true; render();
    $('[data-s110-week]', overlay)?.focus();
    return true;
  }
  function close() {
    if (!overlay || !opened) return;
    opened = false; overlay.hidden = true;
    if (persistTimer) { g.clearTimeout(persistTimer); persistTimer = null; scheduleSaveNow(); }
    if (lastFocus?.isConnected) lastFocus.focus();
  }
  function scheduleSaveNow() {
    try { saveWeekState((root, week) => { week.selections = { ...currentSelections }; week.teacherComment = teacherComment.slice(0, cfg.requirements.teacher_comment_max_chars); root.preferences.weekStart = currentWeekStart; }); }
    catch (error) { console.warn('[Stage110] save failed', error); }
  }
  function onClick(event) {
    if (event.target.closest?.('[data-s110-open]')) { event.preventDefault(); event.stopImmediatePropagation(); open(); return; }
    const action = event.target.closest?.('[data-s110-action]');
    if (action) {
      event.preventDefault(); event.stopImmediatePropagation();
      const name = action.dataset.s110Action;
      if (name === 'close') close();
      else if (name === 'writing') g.IELTSBoostStage86WritingStudio?.open?.();
      else if (['pdf','json','audio','bundle'].includes(name)) handleExport(name);
      return;
    }
    if (opened && event.target === overlay) close();
  }
  function onChange(event) {
    if (!opened) return;
    const target = event.target;
    if (target.matches?.('[data-s110-week]')) {
      const nextWeek = mondayOf(target.value);
      if (!nextWeek) { showStatus('Sana formatini tekshiring.', true); return; }
      scheduleSaveNow(); currentWeekStart = nextWeek;
      const saved = weekState(currentWeekStart);
      currentSelections = { writingA: safeId(saved.selections?.writingA), writingB: safeId(saved.selections?.writingB), speaking: safeId(saved.selections?.speaking, 300) };
      teacherComment = String(saved.teacherComment || '').slice(0, cfg.requirements.teacher_comment_max_chars);
      render(); return;
    }
    if (target.matches?.('[data-s110-select]')) {
      currentSelections[target.dataset.s110Select] = safeId(target.value, 300);
      normalizeSelections(getCandidateLists().writing, getCandidateLists().speaking);
      scheduleSave(); render(); return;
    }
  }
  function onInput(event) {
    if (!opened || !event.target.matches?.('[data-s110-comment]')) return;
    teacherComment = String(event.target.value || '').slice(0, cfg.requirements.teacher_comment_max_chars);
    scheduleSave();
  }
  function onKeydown(event) {
    if (!opened) return;
    if (event.key === 'Escape') { event.preventDefault(); close(); return; }
    if (event.key === 'Tab') {
      const nodes = Array.from(overlay.querySelectorAll('button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled])')).filter(node => node.offsetParent !== null);
      if (!nodes.length) return;
      const first = nodes[0], last = nodes[nodes.length - 1];
      if (event.shiftKey && d.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && d.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  }
  async function init() {
    if (ready) return info();
    const core = g.__IELTS_BOOST_CORE__;
    if (!core?.getStateSnapshot || !core?.updateState || !g.IELTSBoostStage86WritingStudio || !g.IELTSBoostStage87WritingAssessment || !g.IELTSBoostStage99SpeakingMock?.getClipBlob || !g.IELTSBoostStage109SpeakingIntelligence) throw new Error('Stage110: Writing/Speaking progress bridges are incomplete.');
    const response = await g.fetch(CFG_URL, { cache: 'no-cache', credentials: 'same-origin' });
    if (!response.ok) throw new Error('Stage110 configuration HTTP ' + response.status);
    cfg = await response.json();
    if (cfg.stage !== 110 || cfg.release !== VERSION || cfg.week_policy?.first_day !== 'monday' || cfg.week_policy?.last_day !== 'sunday' || cfg.requirements?.writing_items !== 2 || cfg.requirements?.speaking_audio_items !== 1 || cfg.privacy?.local_only !== true || cfg.privacy?.automatic_upload !== false || cfg.exports?.audio_is_in_bundle !== true) throw new Error('Stage110 configuration contract invalid.');
    currentWeekStart = mondayOf(new Date());
    documentReadyListeners();
    ensureEntry();
    observer = new MutationObserver(ensureEntry);
    if (d.body) observer.observe(d.body, { childList: true, subtree: true });
    ready = true;
    return info();
  }
  function documentReadyListeners() {
    d.addEventListener('click', onClick, true);
    d.addEventListener('change', onChange, true);
    d.addEventListener('input', onInput, true);
    d.addEventListener('keydown', onKeydown, true);
    g.addEventListener('pagehide', () => { if (opened) scheduleSaveNow(); objectUrls.forEach(url => { try { g.URL.revokeObjectURL(url); } catch (_) {} }); objectUrls.clear(); });
  }
  function info() {
    const state = snapshot();
    return {
      ready, version: VERSION, weekPolicy: 'calendar-monday-to-sunday-browser-local', writingItems: 2, speakingAudioItems: 1,
      writingSource: 'stage86WritingStudio.drafts', writingAssessment: 'exact-draftId-stage87-history', speakingSource: 'stage99SpeakingMock.clip-metadata-and-read-only-IndexedDB-blob', speakingAnalysis: 'exact-attemptId-part-clipId-stage109-analysis',
      exports: ['browser-print-pdf', 'json', 'audio', 'zip-json-html-audio'], localOnly: true, automaticUpload: false,
      sourceRecordsReadOnly: true, explicitExportConfirmation: true, savedWeeklyReports: Object.keys(rootState(state).weeks || {}).length,
      audioInJson: false, audioInZip: true, officialIeltsBand: false, externalDependencies: 0
    };
  }
  function destroy() { if (observer) observer.disconnect(); objectUrls.forEach(url => { try { g.URL.revokeObjectURL(url); } catch (_) {} }); objectUrls.clear(); }

  g.IELTSBoostStage110WeeklyMentorReview = Object.freeze({
    version: VERSION, init, open, close, info, mondayOf, weekRange, parseTimestamp, inWeek,
    collectWritingCandidates, collectSpeakingCandidates, defaultSelections, validateSelection, buildBundle, reportHtml, crc32, createStoredZip, destroy
  });
})(window, document);

  });
  registry.register("assets/js/stages/stage113-writing-calibration.js", function stage4Factory_9() {
/* Stage 113 · Writing source index and evidence calibration contract.
   Stores only source metadata and page locators; learner PDFs remain local. */
(function (global, document) {
  'use strict';
  const VERSION = '113.0.0-writing-evidence-calibration';
  const DATA_URL = './data/stage113-writing-reference-index.json';
  let index = null;
  let initPromise = null;
  const localFiles = new Map();
  const objectUrls = [];
  const $ = (selector, root = document) => root.querySelector(selector);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[c]);
  const clone = value => value == null ? null : JSON.parse(JSON.stringify(value));

  function validate(data) {
    if (!data || data.stage !== 113 || data.release !== VERSION) throw new Error('Stage113 release mismatch.');
    const methods = data.simon_task2?.method_sections;
    const ideas = data.simon_task2?.idea_sections;
    const task1 = data.simon_task1?.examples;
    if (!Array.isArray(methods) || methods.length !== 36) throw new Error('Simon Task 2 method index must contain 36 entries.');
    if (!Array.isArray(ideas) || ideas.length !== 60) throw new Error('Simon Task 2 idea index must contain 60 entries.');
    if (!Array.isArray(task1) || task1.length !== 22) throw new Error('Simon Task 1 visual index must contain 22 entries.');
    if (!Array.isArray(data.simon_task1.visual_types) || data.simon_task1.visual_types.length !== 6) throw new Error('Task 1 visual-type index incomplete.');
    const anchors = data.official_marking_sources?.find(x => x.id === 'IELTS_OFFICIAL_CANDIDATE_EXAMPLES');
    if (!anchors || anchors.whole_task_anchors !== 4 || anchors.criterion_gold_labels !== 0 || anchors.candidate_examples?.length !== 4) {
      throw new Error('Official whole-task benchmark metadata invalid.');
    }
    if (data.calibration_contract?.status !== 'reference-anchored-not-statistically-calibrated' || data.calibration_contract.criterion_level_gold_scripts !== 0) {
      throw new Error('Stage113 must not overstate statistical calibration.');
    }
    if (data.rights_policy?.publisher_payload_included !== false || data.rights_policy?.prompt_text_included !== false ||
        data.rights_policy?.charts_or_visuals_included !== false || data.rights_policy?.candidate_essays_included !== false ||
        data.rights_policy?.answer_keys_included !== false) throw new Error('Stage113 source payload policy failed.');
    const all = [...methods, ...ideas, ...task1];
    const ids = new Set();
    for (const row of all) {
      if (!row.id || ids.has(row.id)) throw new Error('Stage113 resource ID missing or duplicated.');
      ids.add(row.id);
      if (!Number.isInteger(row.pdf_page) || row.pdf_page < 1 || !Number.isInteger(row.printed_page) || row.printed_page < 1) {
        throw new Error(`Invalid PDF page locator for ${row.id}.`);
      }
      if (row.content_included !== false) throw new Error(`Publisher content must not be bundled: ${row.id}.`);
    }
    for (const row of methods.concat(ideas)) {
      if (row.file_name !== data.simon_task2.file_name || row.pdf_page > data.simon_task2.pdf_pages) throw new Error(`Simon locator outside source PDF: ${row.id}.`);
    }
    for (const row of task1) {
      if (row.file_name !== data.simon_task1.file_name || row.pdf_page > data.simon_task1.pdf_pages) throw new Error(`Task 1 locator outside source PDF: ${row.id}.`);
    }
    for (const row of anchors.candidate_examples) {
      if (!Number.isInteger(row.pdf_page) || row.pdf_page < 2 || row.pdf_page > 5) throw new Error(`Official sample locator invalid: ${row.id}.`);
    }
    const visualTotal = data.simon_task1.visual_types.reduce((sum, row) => sum + Number(row.example_count || 0), 0);
    if (visualTotal !== task1.length) throw new Error('Visual type subtotals do not match Task 1 example count.');
    return Object.freeze({
      ready: true, version: VERSION, simonMethods: methods.length, simonTask2Ideas: ideas.length,
      task1Examples: task1.length, visualTypes: data.simon_task1.visual_types.length,
      officialWholeTaskAnchors: anchors.whole_task_anchors, criterionGoldLabels: anchors.criterion_gold_labels,
      statisticalCalibration: false, sourcePayloadIncluded: false
    });
  }

  async function init() {
    if (initPromise) return initPromise;
    initPromise = (async () => {
      const response = await fetch(DATA_URL, { cache: 'no-cache', credentials: 'same-origin' });
      if (!response.ok) throw new Error(`Stage113 data HTTP ${response.status}.`);
      const data = await response.json();
      const info = validate(data);
      index = data;
      document.addEventListener('change', handleFileChange, true);
      document.addEventListener('click', handleOpenClick, true);
      global.addEventListener?.('pagehide', revokeUrls, { once: true });
      return info;
    })();
    try { return await initPromise; }
    catch (error) { initPromise = null; throw error; }
  }

  function getIndex() { return clone(index); }
  function getResource(id) {
    if (!index) return null;
    const rows = [...index.simon_task2.method_sections, ...index.simon_task2.idea_sections, ...index.simon_task1.examples];
    const officialRows = index.official_marking_sources.flatMap(row => [row, ...(row.candidate_examples || [])]);
    return clone(rows.find(row => row.id === id) || officialRows.find(row => row.id === id) || null);
  }
  function status(message, tone = 'info') {
    const node = $('#s113-status');
    if (node) { node.textContent = message; node.dataset.tone = tone; }
  }
  async function handleFileChange(event) {
    const input = event.target?.closest?.('[data-s113-file]');
    if (!input || !index) return;
    const key = input.dataset.s113File;
    const file = input.files?.[0];
    if (!file) { localFiles.delete(key); status('Fayl tanlanmadi.', 'info'); return; }
    const expected = {
      simonT2: index.simon_task2.file_name,
      simonT1: index.simon_task1.file_name,
      officialSamples: 'ielts-academic-writing-example-responses-to-parts-1-and-2-with-band-scores-and-examiner-comments.pdf'
    }[key];
    if (!expected || file.name.toLowerCase() !== expected.toLowerCase()) {
      localFiles.delete(key);
      status(`Fayl nomi mos emas. Kutilgani: ${expected || "tanlangan manba PDF’i"}. Fayl hech qayerga yuborilmadi.`, 'warning');
      return;
    }
    if (!(file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf'))) {
      localFiles.delete(key); status('Faqat PDF fayl tanlang.', 'warning'); return;
    }
    try {
      const header = new TextDecoder().decode(await file.slice(0, 8).arrayBuffer());
      if (!header.includes('%PDF-')) throw new Error('PDF header topilmadi.');
      localFiles.set(key, file);
      status(`${file.name} qabul qilindi · fayl nomi va PDF header tekshirildi; sahifalar soni va mazmuni tekshirilmagan · faqat shu qurilmada.`, 'success');
    } catch (error) {
      localFiles.delete(key); status(`PDF tekshirilmadi: ${error.message}`, 'warning');
    }
  }
  function openPage(fileKey, resource) {
    const file = localFiles.get(fileKey);
    if (!file) { status('Avval shu manbaga tegishli PDF’ni tanlang.', 'warning'); return false; }
    if (!resource || !Number.isInteger(resource.pdf_page) || resource.pdf_page < 1) {
      status('Manbaning PDF sahifasi topilmadi.', 'warning'); return false;
    }
    const url = global.URL.createObjectURL(file);
    objectUrls.push(url);
    const target = `${url}#page=${resource.pdf_page}`;
    const anchor = document.createElement('a');
    anchor.href = target; anchor.target = '_blank'; anchor.rel = 'noopener noreferrer';
    anchor.style.display = 'none'; document.body.appendChild(anchor); anchor.click(); anchor.remove();
    status(`PDF viewer uchun PDF p.${resource.pdf_page} (bosma p.${resource.printed_page || '—'}) havolasi ochildi. Fayl sahifasi/mazmuni tasdiqlanmagan; upload qilinmadi.`, 'success');
    return true;
  }
  function handleOpenClick(event) {
    const button = event.target?.closest?.('[data-s113-open]');
    if (!button || !index) return;
    const kind = button.dataset.s113Open;
    const select = $(button.dataset.s113Select);
    const resource = getResource(select?.value || '');
    if (kind === 'simonT2') openPage('simonT2', resource);
    else if (kind === 'simonT1') openPage('simonT1', resource);
    else if (kind === 'officialSamples') openPage('officialSamples', resource);
  }
  function options(rows, selectedId) {
    return rows.map(row => `<option value="${esc(row.id)}" ${row.id === selectedId ? 'selected' : ''}>${esc(row.title)} · PDF p.${row.pdf_page}</option>`).join('');
  }
  function renderPanel() {
    if (!index) return '';
    const methods = index.simon_task2.method_sections;
    const ideas = index.simon_task2.idea_sections;
    const task1 = index.simon_task1.examples;
    const anchors = index.official_marking_sources.find(x => x.id === 'IELTS_OFFICIAL_CANDIDATE_EXAMPLES');
    return `<section class="s113-library s86-card" aria-labelledby="s113-title">
      <header class="s113-head"><div><span class="s86-kicker">STAGE 113 · WRITING REFERENCE & CALIBRATION</span><h3 id="s113-title">Manbali Writing kutubxonasi</h3><p>Kitobning o‘zidan sahifa ochiladi. Prompt, grafik, essay yoki javob kaliti ilovaga ko‘chirilmaydi.</p></div><span class="s113-status-pill">LOCAL PDF</span></header>
      <div class="s113-counts"><div><b>36</b><span>Simon · metodik bo‘lim</span></div><div><b>60</b><span>Simon · Task 2 idea/topic bo‘limi</span></div><div><b>22</b><span>Task 1 visual misoli</span></div><div><b>4</b><span>Official whole-task anchor</span></div></div>
      <div class="s113-grid">
        <article class="s113-resource"><div><b>Task 2 · Simon metodikasi</b><small>36 ta mundarija bo‘limi · PDF ${esc(index.simon_task2.file_name)}</small></div>
          <label>Metodik bo‘lim<select id="s113-method-select">${options(methods, methods[0]?.id)}</select></label>
          <label class="s113-file">O‘z PDF’ingni tanla<input type="file" accept="application/pdf,.pdf" data-s113-file="simonT2"><small>Fayl faqat qurilmada ochiladi; serverga yuklanmaydi.</small></label>
          <button type="button" data-s113-open="simonT2" data-s113-select="#s113-method-select">Metodik bo‘limni och</button>
        </article>
        <article class="s113-resource"><div><b>Task 2 · 60 ta idea/topic bo‘limi</b><small>Simon PDF’ining “Ideas for IELTS Writing Task 2” qismi · 60 locator</small></div>
          <label>Mavzu / bo‘lim<select id="s113-idea-select">${options(ideas, ideas[0]?.id)}</select></label>
          <label class="s113-file">Simon PDF’ni tanla<input type="file" accept="application/pdf,.pdf" data-s113-file="simonT2"><small>Yuqoridagi tanlov bilan bir fayl ishlatiladi.</small></label>
          <button type="button" data-s113-open="simonT2" data-s113-select="#s113-idea-select">Idea/topic bo‘limini och</button>
        </article>
        <article class="s113-resource"><div><b>Task 1 · Simon visual reference</b><small>22 ta misol · 6 visual turi · ${esc(index.simon_task1.file_name)}</small></div>
          <label>Visual tur / misol<select id="s113-task1-select">${options(task1, task1[0]?.id)}</select></label>
          <label class="s113-file">O‘z PDF’ingni tanla<input type="file" accept="application/pdf,.pdf" data-s113-file="simonT1"><small>Band 9 — fayl nomidagi collection label; alohida examiner verification taqdim etilmagan.</small></label>
          <button type="button" data-s113-open="simonT1" data-s113-select="#s113-task1-select">Task 1 misolini och</button>
        </article>
        <article class="s113-resource"><div><b>Official candidate benchmark</b><small>Task 1: Band 6/4 · Task 2: Band 5.5/7.5 · examiner izohlari</small></div>
          <label>Namuna<select id="s113-official-select">${options(anchors.candidate_examples, anchors.candidate_examples[0]?.id)}</select></label>
          <label class="s113-file">Rasmiy sample PDF’ni tanla<input type="file" accept="application/pdf,.pdf" data-s113-file="officialSamples"><small>To‘rt sample-ning whole-task band label sahifalari.</small></label>
          <button type="button" data-s113-open="officialSamples" data-s113-select="#s113-official-select">Official sample’ni och</button>
        </article>
      </div>
      <div class="s113-calibration"><b>Baholash kalibrlashi — shaffof holat</b><p><strong>4</strong> ta rasmiy whole-task anchor mavjud, lekin <strong>0</strong> ta criterion-level numerical gold label mavjud. Simon’dagi 60 ta bo‘lim essay bahosi emas. Shu sababli AI baholash <strong>statistik kalibrlangan emas</strong>; u descriptor’ga tayangan formative feedback beradi.</p><p>Task 1 collection’dagi “Band 9” nomi alohida examiner tasdig‘i degani emas. Author tavsiyasi kontekstli qo‘llanadi; u IELTS’ning majburiy qoidasi sifatida ko‘rsatilmaydi.</p></div>
      <div class="s113-official-links"><a href="${esc(index.official_marking_sources[0].url)}" target="_blank" rel="noopener noreferrer">Official Writing Band Descriptors ↗</a><a href="${esc(index.official_marking_sources[1].url)}" target="_blank" rel="noopener noreferrer">Writing Key Assessment Criteria ↗</a></div>
      <p class="s113-status" id="s113-status" role="status" aria-live="polite">PDF tanlang. Fayllar qurilmangizdan tashqariga yuborilmaydi.</p>
      <p class="s113-rights">Eslatma: RAR arxivini brauzer ochmaydi. PDF avval qurilmangizda saqlangan bo‘lishi kerak. Fayl nomi va PDF header tekshiriladi; sahifalar soni, title yoki sahifa mazmuni tekshirilmaydi. Ko‘rsatilgan page locator’ni o‘zingiz PDF ichida tasdiqlang. Fayl qurilmadan yuklanmaydi va publisher material app ZIP’iga nusxalanmaydi.</p>
    </section>`;
  }
  function revokeUrls() { while (objectUrls.length) global.URL.revokeObjectURL(objectUrls.pop()); }
  function info() { return index ? validate(index) : { ready: false, version: VERSION }; }

  global.IELTSBoostStage113WritingCalibration = Object.freeze({
    version: VERSION, init, validate, info, getIndex, getResource, renderPanel
  });
})(window, document);

  });
  registry.register("assets/js/stages/stage115-vocabulary-intelligence.js", function stage4Factory_10() {
/* IELTS Boost Stage 115 · Vocabulary Intelligence
 * Uses learner-imported AWL/ACL source data. It does not bundle publisher lists or
 * invent source definitions/examples. Recognition and application use separate
 * cards in the existing Stage 89 FSRS-6 scheduler.
 */
(function (g, d) {
  'use strict';

  const VERSION = '115.0.0-vocabulary-intelligence';
  const CONFIG_URL = './data/stage115-vocabulary-intelligence.json';
  const CORE = g.__IELTS_BOOST_CORE__;
  const FSRS = () => g.IELTSBoostStage89FSRS;
  const $ = (selector, root = d) => root.querySelector(selector);
  const $$ = (selector, root = d) => Array.from(root.querySelectorAll(selector));
  const clone = value => JSON.parse(JSON.stringify(value));
  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const norm = value => String(value ?? '').normalize('NFKC').toLocaleLowerCase('en').replace(/\s+/g, ' ').trim();
  const tidy = value => String(value ?? '').replace(/\s+/g, ' ').trim();
  const RATINGS = ['again', 'hard', 'good', 'easy'];
  const RATING_LABELS = { again: 'Again', hard: 'Hard', good: 'Good', easy: 'Easy' };

  let config = null;
  let ready = false;
  let overlay = null;
  let activeTab = 'overview';
  let currentQuestion = null;
  let questionResult = null;
  let selectedApplicationKey = '';
  let pendingApplication = null;
  let statusMessage = '';
  let returnFocus = null;

  function snapshotState() {
    return CORE?.getStateSnapshot?.() || {};
  }

  function progressRoot() {
    const raw = snapshotState().stage115VocabularyIntelligence;
    return {
      schema: 1,
      awl: raw?.awl && typeof raw.awl === 'object' ? raw.awl : {},
      recognitionPending: Array.isArray(raw?.recognitionPending) ? raw.recognitionPending : [],
      updatedAt: raw?.updatedAt || null
    };
  }

  function persist(mutator) {
    if (!CORE?.updateState) throw new Error('Stage 115: canonical local storage API mavjud emas.');
    CORE.updateState(state => {
      const raw = state.stage115VocabularyIntelligence && typeof state.stage115VocabularyIntelligence === 'object'
        ? state.stage115VocabularyIntelligence : { schema: 1, awl: {} };
      raw.schema = 1;
      raw.awl = raw.awl && typeof raw.awl === 'object' ? raw.awl : {};
      raw.recognitionPending = Array.isArray(raw.recognitionPending) ? raw.recognitionPending : [];
      mutator(raw);
      raw.updatedAt = new Date().toISOString();
      state.stage115VocabularyIntelligence = raw;
    }, false);
  }

  function awlRows() {
    const rows = snapshotState().stage107WritingRevision?.awl?.entries;
    return Array.isArray(rows) ? rows.filter(row => row && typeof row.headword === 'string') : [];
  }

  function awlImportMeta() {
    return snapshotState().stage107WritingRevision?.awl?.sourceImport || null;
  }

  function awlForms(row) {
    const values = [row?.headword, ...(Array.isArray(row?.forms) ? row.forms : [])]
      .map(tidy).filter(Boolean);
    const seen = new Set();
    return values.filter(value => {
      const key = norm(value);
      if (!key || seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  function familyKey(rowOrHeadword) {
    const headword = typeof rowOrHeadword === 'string' ? rowOrHeadword : rowOrHeadword?.headword;
    const value = norm(headword);
    if (!value) throw new TypeError('AWL family headword bo‘sh bo‘lishi mumkin emas.');
    return value;
  }

  function fsrsCardId(row, dimension) {
    const suffix = dimension === 'application' ? ':application' : '';
    const id = `awl:${encodeURIComponent(familyKey(row))}${suffix}`;
    if (id.length > 180) throw new RangeError('AWL FSRS card ID 180 belgidan oshdi.');
    return id;
  }

  function rowProgress(row) {
    const key = familyKey(row);
    const item = progressRoot().awl[key] || {};
    return {
      recognitionAttempts: Number(item.recognitionAttempts) || 0,
      recognitionCorrect: Number(item.recognitionCorrect) || 0,
      recognitionIncorrect: Number(item.recognitionIncorrect) || 0,
      applications: Array.isArray(item.applications) ? item.applications : [],
      applicationAttempts: Number(item.applicationAttempts) || 0,
      applicationGateFailures: Number(item.applicationGateFailures) || 0,
      lastApplicationOutcome: item.lastApplicationOutcome || null,
      lastRecognitionAt: item.lastRecognitionAt || null,
      lastApplicationAt: item.lastApplicationAt || null,
      recognitionFsrs: item.recognitionFsrs || null,
      applicationFsrs: item.applicationFsrs || null
    };
  }

  function getAclStats() {
    const api = g.IELTSBoostStage103ACL;
    if (!api?.stats || !api?.info) return { available: 0, sourceCount: 0, fullImport: false, recognised: 0, applied: 0, evidenceComplete: 0, recognitionDue: 0, applicationDue: 0 };
    return { ...api.stats(), ...{ sourceMeta: api.info() } };
  }

  function actualAwlDistribution(rows = awlRows()) {
    const counts = Array(10).fill(0);
    rows.forEach(row => {
      const sublist = Number(row.sublist);
      if (Number.isInteger(sublist) && sublist >= 1 && sublist <= 10) counts[sublist - 1]++;
    });
    return counts;
  }

  function getSnapshot() {
    const rows = awlRows();
    const meta = awlImportMeta();
    const progress = progressRoot().awl;
    const keys = Object.keys(progress);
    const activeKeys = new Set(rows.map(familyKey));
    const activeProgress = keys.filter(key => activeKeys.has(key)).map(key => progress[key] || {});
    const recognitionAttempts = activeProgress.reduce((sum, row) => sum + (Number(row.recognitionAttempts) || 0), 0);
    const recognitionCorrect = activeProgress.reduce((sum, row) => sum + (Number(row.recognitionCorrect) || 0), 0);
    const applicationRecords = activeProgress.reduce((sum, row) => sum + (Array.isArray(row.applications) ? row.applications.length : 0), 0);
    const applicationFamilies = activeProgress.filter(row => (row.applications || []).some(item => item.learnerConfirmed)).length;
    const applicationAttempts = activeProgress.reduce((sum, row) => sum + (Number(row.applicationAttempts) || 0), 0);
    const applicationGateFailures = activeProgress.reduce((sum, row) => sum + (Number(row.applicationGateFailures) || 0), 0);
    const applicationNeedsPractice = activeProgress.filter(row => {
      const attempts = Number(row.applicationAttempts) || 0;
      const failures = Number(row.applicationGateFailures) || 0;
      const evidence = Array.isArray(row.applications) ? row.applications.length : 0;
      return attempts >= 2 && failures >= 2 && (evidence === 0 || failures / attempts >= 0.4);
    }).length;
    const applicationNeedsPracticePreview = activeProgress
      .map((item, index) => ({ item, key: keys.filter(key => activeKeys.has(key))[index] }))
      .filter(({ item }) => {
        const attempts = Number(item.applicationAttempts) || 0;
        const failures = Number(item.applicationGateFailures) || 0;
        const evidence = Array.isArray(item.applications) ? item.applications.length : 0;
        return attempts >= 2 && failures >= 2 && (evidence === 0 || failures / attempts >= 0.4);
      })
      .map(({ item, key }) => ({ headword: rows.find(row => familyKey(row) === key)?.headword || key, attempts: Number(item.applicationAttempts) || 0, gateFailures: Number(item.applicationGateFailures) || 0 }))
      .sort((a, b) => (b.gateFailures / b.attempts) - (a.gateFailures / a.attempts))
      .slice(0, 5);
    const fsrs = FSRS();
    const cards = fsrs?.dueCards?.(Date.now(), 500) || [];
    const awlDue = cards.filter(card => String(card.cardId || '').startsWith('awl:'));
    const acl = getAclStats();
    const cfg = g.IELTSBoostStage88VocabularyMaster?.getConfig?.();
    const collins = cfg?.source_audit?.collins_vocabulary_for_ielts || {};
    const distribution = actualAwlDistribution(rows);
    const expectedDistribution = Array.isArray(config?.awl?.sublistDistribution) ? config.awl.sublistDistribution : [60,60,60,60,60,60,60,60,60,30];
    const shape = !!(meta?.shapeVerified && rows.length === 570 && distribution.every((count, index) => count === expectedDistribution[index]));
    const recognitionPending = progressRoot().recognitionPending.length;
    const applicationPending = activeProgress.reduce((sum, row) => sum + (Array.isArray(row.applications) ? row.applications.filter(item => !item.fsrsReviewedAt).length : 0), 0);
    return {
      ready,
      version: VERSION,
      source: {
        awl: {
          importedFamilies: rows.length,
          expectedFamilies: Number(config?.awl?.expectedFamilies) || 570,
          shapeVerified: shape,
          sourceAuthenticated: false,
          distribution,
          importedAt: meta?.importedAt || null,
          fileName: meta?.fileName || null,
          sha256: meta?.sha256 || null,
          status: rows.length === 0 ? 'not-imported' : shape ? 'shape-verified-source-not-authenticated' : 'partial-or-unverified'
        },
        acl: {
          importedEntries: Number(acl.sourceCount) || 0,
          availableEntries: Number(acl.available) || 0,
          expectedEntries: Number(config?.acl?.expectedEntries) || 2469,
          fullImport: !!acl.fullImport,
          recognisedFamilies: Number(acl.recognised) || 0,
          appliedFamilies: Number(acl.applied) || 0,
          evidenceComplete: Number(acl.evidenceComplete) || 0,
          recognitionDue: Number(acl.recognitionDue) || 0,
          applicationDue: Number(acl.applicationDue) || 0,
          status: acl.fullImport ? 'complete-structural-validation' : acl.sourceCount ? 'partial-import' : 'starter-pack-only'
        },
        collins: {
          unitCount: Number(collins.units) || 0,
          mapOnly: true,
          publisherTextBundled: false
        }
      },
      learning: {
        awlRecognitionAttempts: recognitionAttempts,
        awlRecognitionCorrect: recognitionCorrect,
        awlRecognitionAccuracy: recognitionAttempts ? Math.round(recognitionCorrect / recognitionAttempts * 100) : null,
        awlApplicationRecords: applicationRecords,
        awlApplicationFamilies: applicationFamilies,
        awlApplicationAttempts: applicationAttempts,
        awlApplicationGateFailures: applicationGateFailures,
        awlApplicationNeedsPractice: applicationNeedsPractice,
        awlApplicationNeedsPracticePreview: applicationNeedsPracticePreview,
        awlPendingRecognitionReviews: recognitionPending,
        awlPendingApplicationReviews: applicationPending,
        awlDueCards: awlDue.length,
        aclRecognitionDue: Number(acl.recognitionDue) || 0,
        aclApplicationDue: Number(acl.applicationDue) || 0
      },
      limitations: {
        pdfDirectImport: false,
        awlDefinitionsBundled: false,
        awlExamplesBundled: false,
        aclSemanticsAutomaticallyVerified: false,
        applicationIsLearnerSelfReview: true,
        sourceDataLocalOnly: true
      }
    };
  }

  function shuffle(items) {
    const rows = items.slice();
    for (let i = rows.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [rows[i], rows[j]] = [rows[j], rows[i]];
    }
    return rows;
  }

  function formOwners(rows = awlRows()) {
    const owners = new Map();
    rows.forEach(row => awlForms(row).forEach(form => {
      const key = norm(form);
      if (!owners.has(key)) owners.set(key, new Set());
      owners.get(key).add(familyKey(row));
    }));
    return owners;
  }

  function recognitionPool() {
    const rows = awlRows();
    const owners = formOwners(rows);
    return rows.filter(row => {
      const key = familyKey(row);
      const answers = awlForms(row).filter(form => norm(form) !== key && owners.get(norm(form))?.size === 1);
      const distractors = new Set(rows.filter(other => familyKey(other) !== key).flatMap(other => awlForms(other))
        .filter(form => owners.get(norm(form))?.size === 1 && !answers.some(answer => norm(answer) === norm(form)))
        .map(norm));
      return answers.length > 0 && distractors.size >= 3;
    });
  }

  function hydratePendingRecognition() {
    if (currentQuestion && questionResult) return true;
    const pending = progressRoot().recognitionPending[0];
    if (!pending) return false;
    currentQuestion = { headword: pending.headword, key: pending.key, answer: pending.answer, options: [] };
    questionResult = {
      correct: !!pending.correct,
      chosen: pending.chosen,
      answer: pending.answer,
      answeredAt: pending.answeredAt,
      pendingId: pending.id,
      rated: false
    };
    return true;
  }

  function startRecognition() {
    if (progressRoot().recognitionPending.length && hydratePendingRecognition()) return getCurrentRecognition();
    const rows = recognitionPool();
    if (!rows.length) throw new Error('Recognition mashqi uchun yetarli va bir-biriga zid bo‘lmagan AWL family forms topilmadi. Source importni tekshiring.');
    const owners = formOwners(awlRows());
    const row = rows[Math.floor(Math.random() * rows.length)];
    const key = familyKey(row);
    const forms = awlForms(row).filter(form => norm(form) !== key && owners.get(norm(form))?.size === 1);
    if (!forms.length) throw new Error('Tanlangan AWL family uchun yagona (ambiguous bo‘lmagan) form topilmadi.');
    const answer = forms[Math.floor(Math.random() * forms.length)];
    const distractorPool = [...new Set(awlRows().filter(candidate => familyKey(candidate) !== key)
      .flatMap(candidate => awlForms(candidate))
      .filter(form => owners.get(norm(form))?.size === 1 && norm(form) !== norm(answer)))];
    const distractors = shuffle(distractorPool).slice(0, 3);
    if (distractors.length !== 3) throw new Error('To‘rtta yagona javob variantini yaratish uchun turli, takrorlanmagan family forms yetarli emas.');
    const options = shuffle([answer, ...distractors]).map(value => ({ value, correct: norm(value) === norm(answer) }));
    currentQuestion = { headword: row.headword, key, answer, options };
    questionResult = null;
    return getCurrentRecognition();
  }

  function getCurrentRecognition() {
    if (!currentQuestion) return null;
    return {
      headword: currentQuestion.headword,
      options: currentQuestion.options.map(item => item.value),
      correctIndex: currentQuestion.options.findIndex(item => item.correct),
      result: questionResult ? clone(questionResult) : null
    };
  }

  function answerRecognition(optionIndex) {
    if (!currentQuestion || questionResult) throw new Error('Avval yangi recognition savolini boshlang.');
    const index = Number(optionIndex);
    if (!Number.isInteger(index) || index < 0 || index >= currentQuestion.options.length) throw new RangeError('Javob varianti noto‘g‘ri.');
    const chosen = currentQuestion.options[index];
    const correct = !!chosen.correct;
    const now = new Date().toISOString();
    const pendingId = `awl-rec-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    persist(state => {
      const current = state.awl[currentQuestion.key] || {};
      current.recognitionAttempts = (Number(current.recognitionAttempts) || 0) + 1;
      current.recognitionCorrect = (Number(current.recognitionCorrect) || 0) + (correct ? 1 : 0);
      current.recognitionIncorrect = (Number(current.recognitionIncorrect) || 0) + (correct ? 0 : 1);
      current.lastRecognitionAt = now;
      state.awl[currentQuestion.key] = current;
      state.recognitionPending.push({ id: pendingId, key: currentQuestion.key, headword: currentQuestion.headword, chosen: chosen.value, answer: currentQuestion.answer, correct, answeredAt: now });
    });
    questionResult = { correct, chosen: chosen.value, answer: currentQuestion.answer, answeredAt: now, pendingId, rated: false };
    return clone(questionResult);
  }

  function recordFsrs(row, dimension, rating) {
    if (!RATINGS.includes(String(rating).toLowerCase())) throw new TypeError('FSRS bahosi Again, Hard, Good yoki Easy bo‘lishi kerak.');
    const api = FSRS();
    if (!api?.review) throw new Error('Mavjud Stage 89 FSRS-6 scheduler topilmadi; yangi scheduler yaratilmaydi.');
    const level = String(rating).toLowerCase();
    const cardId=fsrsCardId(row, dimension),study=g.IELTSBoostStage104StudyPlan,isNew=dimension==='recognition'&&!api.getCard(cardId);
    if(isNew){const gate=study?.canIntroduceNewWord?.(cardId);if(gate&&!gate.allowed)throw new Error(`Bugungi yangi material limiti ${gate.limit} ta. Avval due review’larni bajaring.`);}
    const card = api.review({ cardId, rating: level, dimension, source: 'stage115-awl' });
    if(isNew&&study?.recordNewWordIntroduction)study.recordNewWordIntroduction(cardId,{source:'stage115-awl-recognition'});
    const key = familyKey(row);
    persist(state => {
      const current = state.awl[key] || {};
      const field = dimension === 'application' ? 'applicationFsrs' : 'recognitionFsrs';
      current[field] = {
        grade: level,
        reviewedAt: new Date().toISOString(),
        dueAt: Number(card?.dueAt) || null,
        scheduledDays: Number(card?.scheduledDays) || 0,
        scheduler: 'Stage89-FSRS-6'
      };
      state.awl[key] = current;
    });
    return card;
  }

  function rateRecognition(rating) {
    if (!currentQuestion || !questionResult || questionResult.rated) throw new Error('Avval savolga javob bering; bitta rating bir marta yoziladi.');
    const row = awlRows().find(item => familyKey(item) === currentQuestion.key);
    if (!row) throw new Error('Savolning AWL family manbasi importdan keyin topilmadi.');
    const card = recordFsrs(row, 'recognition', rating);
    const pendingId = questionResult.pendingId;
    persist(state => {
      state.recognitionPending = state.recognitionPending.filter(item => item.id !== pendingId);
    });
    questionResult.rated = true;
    questionResult.rating = String(rating).toLowerCase();
    return card;
  }

  function applicationCheck(sentence, row) {
    const text = tidy(sentence);
    if (!text) return { ready: false, error: 'Gap bo‘sh.' };
    if (text.length > 1200) return { ready: false, error: 'Gap 1,200 belgidan oshmasligi kerak.' };
    const words = text.match(/[A-Za-z0-9]+(?:['’][A-Za-z0-9]+)*/g) || [];
    if (words.length < 6) return { ready: false, error: 'Kamida 6 ta so‘zdan iborat to‘liq gap yozing.', wordCount: words.length };
    const forms = awlForms(row).sort((a, b) => b.length - a.length);
    const lower = text.toLocaleLowerCase('en');
    const matchedForm = forms.find(form => {
      const escaped = form.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');
      const re = new RegExp(`(^|[^A-Za-z0-9'])${escaped}(?=$|[^A-Za-z0-9'])`, 'i');
      return re.test(lower);
    }) || null;
    if (!matchedForm) return { ready: false, error: 'Gapda tanlangan AWL family headword yoki family formasi topilmadi.', wordCount: words.length };
    return { ready: true, wordCount: words.length, matchedForm };
  }

  function recordApplicationAttempt(row, outcome, reasonCode, wordCount = 0) {
    const now = new Date().toISOString();
    persist(state => {
      const current = state.awl[familyKey(row)] || {};
      current.applicationAttempts = (Number(current.applicationAttempts) || 0) + 1;
      if (outcome === 'gate-failure') current.applicationGateFailures = (Number(current.applicationGateFailures) || 0) + 1;
      current.lastApplicationOutcome = { outcome, reasonCode, wordCount, attemptedAt: now };
      current.lastApplicationAt = now;
      state.awl[familyKey(row)] = current;
    });
    return { attemptedAt: now, outcome, reasonCode, wordCount };
  }

  function saveApplication(input) {
    const row = awlRows().find(item => familyKey(item) === familyKey(input?.headword || ''));
    if (!row) throw new Error('AWL family import qilingan manbada topilmadi.');
    const check = applicationCheck(input?.sentence, row);
    const attemptWords = check.wordCount || 0;
    if (!check.ready) {
      recordApplicationAttempt(row, 'gate-failure', check.error.includes('family') ? 'target-form-missing' : check.error.includes('6 ta') ? 'too-short' : check.error.includes('1,200') ? 'too-long' : 'empty-or-invalid', attemptWords);
      return { ok: false, error: check.error, check };
    }
    if (!['writing', 'speaking'].includes(input?.skill)) {
      recordApplicationAttempt(row, 'gate-failure', 'invalid-skill', attemptWords);
      return { ok: false, error: 'Skill Writing yoki Speaking bo‘lishi kerak.', check };
    }
    if (input?.meaningConfirmed !== true || input?.grammarConfirmed !== true || input?.contextConfirmed !== true) {
      recordApplicationAttempt(row, 'gate-failure', 'self-review-incomplete', attemptWords);
      return { ok: false, error: 'Ma’no, grammatik shakl va kontekst bandlarining uchalasi ham learner tomonidan tasdiqlanishi kerak.', check };
    }
    const now = new Date().toISOString();
    const evidence = {
      id: `awl-app-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      sentence: tidy(input.sentence),
      skill: input.skill,
      matchedForm: check.matchedForm,
      wordCount: check.wordCount,
      learnerConfirmed: true,
      confirmedAt: now,
      fsrsReviewedAt: null,
      fsrsRating: null,
      fsrsDueAt: null,
      verification: 'learner-self-review-not-independent-semantic-or-grammar-assessment'
    };
    persist(state => {
      const current = state.awl[familyKey(row)] || {};
      current.applications = Array.isArray(current.applications) ? current.applications : [];
      current.applications.push(evidence);
      current.applicationAttempts = (Number(current.applicationAttempts) || 0) + 1;
      current.lastApplicationOutcome = { outcome: 'learner-confirmed-submission', reasonCode: 'target-form-present-and-self-reviewed', wordCount: check.wordCount, attemptedAt: now };
      current.lastApplicationAt = now;
      state.awl[familyKey(row)] = current;
    });
    pendingApplication = { headword: row.headword, evidenceId: evidence.id, rated: false };
    return { ok: true, evidence: clone(evidence), check };
  }

  function findUnreviewedApplication(preferredKey = '') {
    const rows = awlRows();
    const ordered = preferredKey ? [...rows.filter(row => familyKey(row) === preferredKey), ...rows.filter(row => familyKey(row) !== preferredKey)] : rows;
    for (const row of ordered) {
      const evidence = rowProgress(row).applications.slice().reverse().find(item => !item.fsrsReviewedAt);
      if (evidence) return { row, evidence };
    }
    return null;
  }

  function rateApplication(rating) {
    const preferredKey = pendingApplication?.headword ? familyKey(pendingApplication.headword) : selectedApplicationKey;
    const resume = pendingApplication?.evidenceId
      ? (() => {
          const row = awlRows().find(item => familyKey(item) === preferredKey);
          const evidence = row ? rowProgress(row).applications.find(item => item.id === pendingApplication.evidenceId) : null;
          return row && evidence ? { row, evidence } : null;
        })()
      : findUnreviewedApplication(preferredKey);
    const row = resume?.row;
    const evidence = resume?.evidence;
    if (!row) throw new Error('Avval AWL application evidence yarating yoki mavjud family ni tanlang.');
    if (!evidence || evidence.fsrsReviewedAt) throw new Error('Bu family uchun baholanmagan application evidence topilmadi.');
    const targetKey = familyKey(row);
    const card = recordFsrs(row, 'application', rating);
    const reviewedAt = new Date().toISOString();
    persist(state => {
      const current = state.awl[targetKey] || {};
      current.applications = Array.isArray(current.applications) ? current.applications : [];
      const stored = current.applications.find(item => item.id === evidence.id);
      if (stored) {
        stored.fsrsReviewedAt = reviewedAt;
        stored.fsrsRating = String(rating).toLowerCase();
        stored.fsrsDueAt = Number(card?.dueAt) || null;
      }
      state.awl[targetKey] = current;
    });
    pendingApplication = { headword: row.headword, evidenceId: evidence.id, rated: true, rating: String(rating).toLowerCase() };
    return card;
  }

  async function importAWL(file) {
    if (!file) throw new TypeError('AWL import fayli tanlanmadi.');
    const extension = (file.name.split('.').pop() || '').toLowerCase();
    if (extension === 'pdf') throw new Error('PDF bevosita import qilinmaydi. Shaxsiy AWL nusxangizni Stage 107 qo‘llanmasidagi CSV, TXT yoki JSON strukturasiga tayyorlab, o‘sha faylni tanlang. Original PDF ZIP’ga ko‘chirilmaydi.');
    const importer = g.IELTSBoostStage107WritingRevision;
    if (!importer?.importAWL) throw new Error('Stage 107 AWL importer mavjud emas.');
    const result = await importer.importAWL(file);
    statusMessage = `${result.count} AWL family lokal import qilindi. ${result.shapeVerified ? '570-family sublist structure verified; source identity is not authenticated.' : 'Import qisman; barcha 570 family hali tasdiqlanmagan.'}`;
    return result;
  }

  function openAcl() {
    const api = g.IELTSBoostStage103ACL;
    if (!api?.open) throw new Error('Stage 103 Academic Collocation Lab hozir mavjud emas.');
    api.open();
  }

  function ratingButtons(dimension) {
    return `<div class="s115-rating"><span>FSRS-6 review:</span>${RATINGS.map(value => `<button type="button" data-s115-rate="${dimension}" data-rating="${value}">${RATING_LABELS[value]}</button>`).join('')}</div>`;
  }

  function overviewHTML() {
    const report = getSnapshot();
    const awl = report.source.awl;
    const acl = report.source.acl;
    return `<section class="s115-overview">
      <div class="s115-hero"><div><span>STAGE 115 · VOCABULARY INTELLIGENCE</span><h2>Recognise it. Use it. Retain it.</h2><p>AWL family imports, ACL collocation evidence and one shared FSRS-6 scheduler. Source wordlists remain learner-imported and device-local.</p></div><div class="s115-hero-mark" aria-hidden="true">Aa</div></div>
      <div class="s115-kpis">
        <article><strong>${awl.importedFamilies.toLocaleString()}</strong><span>AWL families imported / 570</span><small>${esc(awl.status)}</small></article>
        <article><strong>${acl.importedEntries.toLocaleString()}</strong><span>ACL source entries / 2,469</span><small>${esc(acl.status)}</small></article>
        <article><strong>${report.learning.awlRecognitionAccuracy == null ? '—' : `${report.learning.awlRecognitionAccuracy}%`}</strong><span>AWL recognition accuracy</span><small>${report.learning.awlRecognitionAttempts} attempts</small></article>
        <article><strong>${report.learning.awlApplicationFamilies}</strong><span>AWL families used in sentences</span><small>${report.learning.awlApplicationRecords} learner-confirmed examples</small></article>
      </div>
      <div class="s115-grid">
        <article class="s115-panel"><div class="s115-panel-head"><div><span class="s115-kicker">ACADEMIC WORD LIST</span><h3>AWL family library</h3></div><span class="s115-status ${awl.importedFamilies ? 'is-ready' : 'is-empty'}">${awl.importedFamilies ? 'Local data present' : 'Import needed'}</span></div>
          <p>${awl.importedFamilies ? `${awl.importedFamilies} family rows are available to practice.` : 'Import your own structured AWL copy to start recognition and application practice.'} Definitions and examples are not invented where the source data does not provide them.</p>
          <label class="s115-file-label">Import personal AWL CSV / TXT / JSON<input id="s115-awl-file" type="file" accept=".csv,.txt,.json,text/csv,text/plain,application/json"></label>
          <button type="button" class="s115-secondary" data-s107-action="awl-template">Download existing Stage 107 CSV template</button>
          <p class="s115-subtle">A complete structural import requires 570 families distributed as 60 in Sublists 1–9 and 30 in Sublist 10. Structural shape does not authenticate every source word. Direct PDF import is not supported.</p>
          <button type="button" class="s115-primary" data-s115-tab="recognition" ${awl.importedFamilies < 2 ? 'disabled' : ''}>Start recognition practice</button>
        </article>
        <article class="s115-panel"><div class="s115-panel-head"><div><span class="s115-kicker">ACADEMIC COLLOCATION LIST</span><h3>Pearson ACL</h3></div><span class="s115-status ${acl.fullImport ? 'is-ready' : 'is-empty'}">${acl.fullImport ? 'Full structure verified' : 'Import / review'}</span></div>
          <p>${acl.fullImport ? 'The imported list has passed the 2,469-ID, duplicate and eight-category integrity gate.' : `${acl.importedEntries} imported source rows; ${acl.availableEntries} entries currently available including original starter practice.`}</p>
          <p class="s115-subtle">Recognition and real-sentence application are separate evidence streams with separate FSRS-6 cards. ACL is academic English support, not an official IELTS list.</p>
          <button type="button" class="s115-secondary" data-s115-open-acl>Open Academic Collocation Lab</button>
        </article>
      </div>
      <div class="s115-panel s115-progress-panel"><div class="s115-panel-head"><div><span class="s115-kicker">LEARNING EVIDENCE</span><h3>Recognition ≠ application</h3></div><b>${report.learning.awlDueCards} AWL due cards</b></div>
        <div class="s115-progress-grid"><div><strong>${report.learning.awlRecognitionCorrect}/${report.learning.awlRecognitionAttempts}</strong><span>Correct recognition</span></div><div><strong>${report.learning.awlApplicationFamilies}</strong><span>Families with application evidence</span></div><div><strong>${report.learning.aclRecognitionDue}</strong><span>ACL recognition due</span></div><div><strong>${report.learning.aclApplicationDue}</strong><span>ACL application due</span></div></div>
        <div class="s115-weak-list"><b>Application practice flags</b><p>These are mechanical gate signals, not an assessment of semantic accuracy.</p>${report.learning.awlApplicationNeedsPracticePreview.length ? report.learning.awlApplicationNeedsPracticePreview.map(item => `<span><strong>${esc(item.headword)}</strong> · ${item.gateFailures}/${item.attempts} gate failure(s)</span>`).join('') : '<span>No repeated application gate difficulty recorded yet.</span>'}</div>
        <p class="s115-subtle">${report.learning.awlApplicationAttempts} application attempts · ${report.learning.awlApplicationGateFailures} mechanical gate failures · ${report.learning.awlApplicationNeedsPractice} families flagged for more practice.</p>
      </div>
      <div class="s115-notice"><b>Source boundary:</b> Collins Vocabulary for IELTS contributes a 20-unit topic / page / skill locator map only. Publisher definitions, book exercises and answer keys are not copied into the release. Your own source files stay under your control.</div>
      ${statusMessage ? `<p class="s115-message" role="status">${esc(statusMessage)}</p>` : ''}
    </section>`;
  }

  function recognitionHTML() {
    const report = getSnapshot();
    if (!currentQuestion) hydratePendingRecognition();
    if (!currentQuestion) return `<section class="s115-panel"><span class="s115-kicker">AWL · RECOGNITION</span><h3>Family-form recognition</h3><p>Choose a form that belongs to the displayed AWL family. This tests family recognition only; it does not claim that you can use the form accurately in a sentence.</p><p class="s115-subtle">Available families: ${recognitionPool().length} with at least one listed form beyond the headword.</p><button type="button" class="s115-primary" data-s115-start-recognition ${recognitionPool().length < 2 ? 'disabled' : ''}>Start / next question</button></section>`;
    const options = currentQuestion.options.map((option, index) => {
      const selected = questionResult && questionResult.chosen === option.value;
      const correct = questionResult && option.correct;
      const cls = questionResult ? (correct ? 'is-correct' : selected ? 'is-wrong' : '') : '';
      return `<button type="button" class="s115-option ${cls}" data-s115-answer="${index}" ${questionResult ? 'disabled' : ''}><span>${String.fromCharCode(65 + index)}</span>${esc(option.value)}${correct ? '<b>Correct family form</b>' : ''}</button>`;
    }).join('');
    return `<section class="s115-panel s115-question"><span class="s115-kicker">AWL · RECOGNITION</span><h3>Which form belongs to this word family?</h3><div class="s115-word-prompt">${esc(currentQuestion.headword)}</div><div class="s115-options">${options}</div>
      ${questionResult ? `<div class="s115-feedback ${questionResult.correct ? 'is-correct' : 'is-wrong'}" role="status"><b>${questionResult.correct ? 'Correct.' : 'Not quite.'}</b> The source family form is <strong>${esc(questionResult.answer)}</strong>. This result measures form recognition, not independent productive ability.</div>${questionResult.rated ? `<p class="s115-message">FSRS review saved: ${esc(questionResult.rating)}.</p><button type="button" class="s115-primary" data-s115-start-recognition>Next question</button>` : ratingButtons('recognition')}` : `<p class="s115-subtle">Choose one answer. After the answer is checked, rate recall quality for FSRS-6.</p>`}
      <p class="s115-subtle">${report.learning.awlRecognitionAttempts} total AWL recognition attempts · ${report.learning.awlRecognitionAccuracy == null ? 'accuracy not yet available' : `${report.learning.awlRecognitionAccuracy}% observed accuracy`}</p></section>`;
  }

  function applicationHTML() {
    const rows = awlRows();
    if (!rows.length) return `<section class="s115-panel"><h3>AWL application practice</h3><p>Import your personal AWL family file first.</p></section>`;
    const selected = rows.find(row => familyKey(row) === selectedApplicationKey)
      || rows.find(row => rowProgress(row).applications.some(item => !item.fsrsReviewedAt))
      || rows[0];
    selectedApplicationKey = familyKey(selected);
    const forms = awlForms(selected);
    const options = rows.slice().sort((a, b) => a.headword.localeCompare(b.headword)).map(row => `<option value="${esc(familyKey(row))}" ${familyKey(row) === selectedApplicationKey ? 'selected' : ''}>${esc(row.headword)} · Sublist ${Number(row.sublist) || '—'}</option>`).join('');
    const existing = rowProgress(selected);
    const lastUnreviewed = existing.applications.slice().reverse().find(item => !item.fsrsReviewedAt);
    const savedPending = pendingApplication && familyKey(pendingApplication.headword) === selectedApplicationKey ? pendingApplication
      : lastUnreviewed ? { headword: selected.headword, evidenceId: lastUnreviewed.id, rated: false, sentence: lastUnreviewed.sentence } : null;
    const pending = !!savedPending;
    const latestApplication = existing.applications[existing.applications.length - 1] || null;
    const latestEvidence = savedPending?.sentence || latestApplication?.sentence || '';
    return `<section class="s115-panel s115-application"><span class="s115-kicker">AWL · APPLICATION</span><h3>Use a family form in your own context</h3><p>This is a learner-created sentence task. It does not copy a textbook example or automatically judge semantic correctness.</p>
      <label class="s115-field">Choose an AWL family<select id="s115-app-family">${options}</select></label>
      <div class="s115-family-box"><b>${esc(selected.headword)}</b><span>Sublist ${Number(selected.sublist) || '—'}</span><p>Forms recorded in your imported source: ${forms.map(esc).join(' · ') || 'No forms recorded'}</p></div>
      <label class="s115-field">Target skill<select id="s115-app-skill"><option value="writing">Writing</option><option value="speaking">Speaking</option></select></label>
      <label class="s115-field">Write one original sentence (at least 6 words)<textarea id="s115-app-sentence" rows="4" maxlength="1200" placeholder="Write your own sentence using the headword or one of its family forms."></textarea></label>
      <div class="s115-confirmations"><label><input type="checkbox" id="s115-confirm-meaning"> The word fits the meaning I intend.</label><label><input type="checkbox" id="s115-confirm-grammar"> The word form and grammar fit my sentence.</label><label><input type="checkbox" id="s115-confirm-context"> The sentence is my own and the context is appropriate.</label></div>
      <button type="button" class="s115-primary" data-s115-save-application>Check and save application evidence</button>
      ${pending ? `<div class="s115-feedback is-correct"><b>${savedPending.rated ? 'Application evidence reviewed.' : 'Unreviewed application evidence is saved locally.'}</b><p>The target form was found in a 6+ word sentence. Meaning and grammar are learner self-review, not independent verification.</p>${latestEvidence ? `<blockquote class="s115-evidence-quote">${esc(latestEvidence)}</blockquote>` : ''}${savedPending.rated ? `<p>Application FSRS review: ${esc(savedPending.rating)}.</p>` : ratingButtons('application')}</div>` : latestApplication?.fsrsReviewedAt ? `<p class="s115-subtle">Most recent application review: ${esc(latestApplication.fsrsRating || 'rated')} · ${esc(latestApplication.fsrsReviewedAt)}</p>` : ''}
      <p class="s115-subtle">Application attempts: ${existing.applicationAttempts} · mechanical gate failures: ${existing.applicationGateFailures} · submitted self-reviewed records: ${existing.applications.length}</p>
      <p id="s115-app-message" class="s115-message" role="status" ${statusMessage ? '' : 'hidden'}>${esc(statusMessage)}</p>
      <div class="s115-history"><b>Existing evidence for this family:</b> ${existing.applications.length} sentence record(s). <span>${existing.recognitionAttempts} recognition attempts.</span></div>
    </section>`;
  }

  function sourcesHTML() {
    const report = getSnapshot();
    const cfg = g.IELTSBoostStage88VocabularyMaster?.getConfig?.();
    const units = cfg?.source_audit?.collins_vocabulary_for_ielts?.unit_map || [];
    return `<section class="s115-panel"><span class="s115-kicker">SOURCE REGISTER</span><h3>What is really integrated?</h3>
      <div class="s115-source-row"><div><b>Academic Word List</b><span>${report.source.awl.importedFamilies}/570 family rows in local Stage 107 storage${report.source.awl.fileName ? ` · ${esc(report.source.awl.fileName)}` : ''}</span></div><b>${esc(report.source.awl.status)}</b></div>
      <p class="s115-subtle">AWL structural check: ${report.source.awl.distribution.map((count, index) => `S${index + 1}: ${count}`).join(' · ')}. Canonical word-by-word source authentication is not claimed.</p>
      <div class="s115-source-row"><div><b>Pearson Academic Collocation List</b><span>${report.source.acl.importedEntries}/2,469 source rows imported${report.source.acl.fullImport ? ' · complete structural gate passed' : ''}</span></div><b>${esc(report.source.acl.status)}</b></div>
      <p class="s115-subtle">A complete ACL import must have IDs 1–2,469 without gaps/duplicates and the eight published category totals. The list is an academic-English resource, not an official IELTS list.</p>
      <div class="s115-source-row"><div><b>Collins Vocabulary for IELTS</b><span>${report.source.collins.unitCount} unit locator records</span></div><b>Metadata map only</b></div>
      <div class="s115-unit-map">${units.map(unit => `<article><b>Unit ${unit.unit} · ${esc(unit.topic)}</b><span>${esc(unit.skill)} · p.${unit.page}</span></article>`).join('')}</div>
      <div class="s115-notice">PDF import is not enabled in this release. AWL accepts the structured CSV / TXT / JSON formats described in Stage 107. ACL accepts layout-preserved TXT, CSV or JSON from the learner's own source copy. The original PDFs are not added to the application package.</div>
    </section>`;
  }

  function render() {
    const host = $('#s115-body', overlay);
    if (!host) return;
    const content = activeTab === 'recognition' ? recognitionHTML()
      : activeTab === 'application' ? applicationHTML()
        : activeTab === 'sources' ? sourcesHTML() : overviewHTML();
    host.innerHTML = `<nav class="s115-tabs" aria-label="Vocabulary intelligence sections">${[['overview', 'Overview'], ['recognition', 'Recognition'], ['application', 'Application'], ['sources', 'Sources']].map(([id, label]) => `<button type="button" data-s115-tab="${id}" aria-current="${activeTab === id ? 'page' : 'false'}">${label}</button>`).join('')}</nav>${content}`;
  }

  async function open() {
    if (!ready) throw new Error('Stage 115 hali tayyor emas.');
    returnFocus = d.activeElement;
    if (!overlay) {
      overlay = d.createElement('div');
      overlay.id = 's115-overlay';
      overlay.className = 's115-overlay';
      overlay.innerHTML = `<section class="s115-dialog" role="dialog" aria-modal="true" aria-labelledby="s115-title"><header class="s115-header"><div><span>IELTS BOOST · STAGE 115</span><h1 id="s115-title">Vocabulary Intelligence</h1><p>Imported word families · collocation use · shared FSRS-6</p></div><button type="button" data-s115-close aria-label="Close Vocabulary Intelligence">×</button></header><div id="s115-body"></div></section>`;
      d.body.appendChild(overlay);
    }
    overlay.hidden = false;
    activeTab = 'overview';
    statusMessage = '';
    render();
    $('[data-s115-close]', overlay)?.focus();
  }

  function close() {
    if (overlay) overlay.hidden = true;
    currentQuestion = null;
    questionResult = null;
    pendingApplication = null;
    if (returnFocus?.focus) returnFocus.focus();
  }

  function action(event) {
    const target = event.target;
    if (target.closest?.('[data-s115-close]')) { close(); return; }
    const tab = target.closest?.('[data-s115-tab]');
    if (tab) { activeTab = tab.dataset.s115Tab; statusMessage = ''; render(); return; }
    if (target.closest?.('[data-s115-open]')) { open().catch(error => { statusMessage = error.message; }); return; }
    if (target.closest?.('[data-s115-open-acl]')) { try { openAcl(); } catch (error) { statusMessage = error.message; render(); } return; }
    if (target.closest?.('[data-s115-start-recognition]')) {
      try { startRecognition(); activeTab = 'recognition'; statusMessage = ''; render(); }
      catch (error) { statusMessage = error.message; render(); }
      return;
    }
    const answer = target.closest?.('[data-s115-answer]');
    if (answer) {
      try { answerRecognition(answer.dataset.s115Answer); render(); }
      catch (error) { statusMessage = error.message; render(); }
      return;
    }
    const grade = target.closest?.('[data-s115-rate]');
    if (grade) {
      try {
        if (grade.dataset.s115Rate === 'recognition') rateRecognition(grade.dataset.rating);
        else rateApplication(grade.dataset.rating);
        if (questionResult && grade.dataset.s115Rate === 'recognition') questionResult.rated = true;
        if (pendingApplication && grade.dataset.s115Rate === 'application') { pendingApplication.rated = true; pendingApplication.rating = grade.dataset.rating; }
        statusMessage = `${grade.dataset.s115Rate} FSRS-6 review saqlandi.`;
        render();
      } catch (error) { statusMessage = error.message; render(); }
      return;
    }
    if (target.closest?.('[data-s115-save-application]')) {
      try {
        const result = saveApplication({
          headword: selectedApplicationKey,
          sentence: $('#s115-app-sentence', overlay)?.value || '',
          skill: $('#s115-app-skill', overlay)?.value || 'writing',
          meaningConfirmed: !!$('#s115-confirm-meaning', overlay)?.checked,
          grammarConfirmed: !!$('#s115-confirm-grammar', overlay)?.checked,
          contextConfirmed: !!$('#s115-confirm-context', overlay)?.checked
        });
        statusMessage = result.ok ? 'Application evidence qurilmada saqlandi. Endi Application uchun alohida FSRS rating bering.' : result.error;
        if (result.ok) render();
        else {
          const message = $('#s115-app-message', overlay);
          if (message) { message.hidden = false; message.textContent = statusMessage; }
        }
      } catch (error) {
        statusMessage = error.message || 'Application saqlanmadi.';
        const message = $('#s115-app-message', overlay);
        if (message) { message.hidden = false; message.textContent = statusMessage; }
      }
      return;
    }
  }

  function change(event) {
    const target = event.target;
    if (target?.id === 's115-awl-file') {
      const file = target.files?.[0];
      if (!file) return;
      importAWL(file).then(result => {
        statusMessage = `${result.count} family import qilindi. Oldingi Stage 115 progress saqlandi; yangi import bilan mos kelmagan tarix o‘chirilmaydi.`;
        activeTab = 'overview'; render();
      }).catch(error => {
        statusMessage = `AWL import xatosi: ${error.message}`;
        render();
      });
      return;
    }
    if (target?.id === 's115-app-family') {
      selectedApplicationKey = target.value;
      pendingApplication = null;
      render();
    }
  }

  function init() {
    if (ready) return info();
    const required = [
      [CORE?.getStateSnapshot && CORE?.updateState, 'Core local state'],
      [FSRS()?.review && FSRS()?.dueCards, 'Stage 89 FSRS-6'],
      [g.IELTSBoostStage88VocabularyMaster?.getConfig, 'Stage 88 Vocabulary Master'],
      [g.IELTSBoostStage103ACL?.stats, 'Stage 103 ACL'],
      [g.IELTSBoostStage107WritingRevision?.importAWL, 'Stage 107 AWL importer'],
      [g.IELTSBoostStage104StudyPlan?.getHistory, 'Stage 104 study plan']
    ];
    const missing = required.filter(([ok]) => !ok).map(([, name]) => name);
    if (missing.length) throw new Error('Stage 115 dependencies missing: ' + missing.join(', '));
    return fetch(CONFIG_URL, { cache: 'no-cache', credentials: 'same-origin' }).then(response => {
      if (!response.ok) throw new Error('Stage 115 manifest HTTP ' + response.status);
      return response.json();
    }).then(data => {
      if (data.stage !== 115 || data.release !== VERSION || data.awl?.expectedFamilies !== 570 || data.acl?.expectedEntries !== 2469 || data.acl?.categories?.length !== 8 || data.scheduler?.runtime !== 'stage89-fsrs6') {
        throw new Error('Stage 115 configuration integrity mismatch.');
      }
      config = data;
      d.addEventListener('click', action, true);
      d.addEventListener('change', change);
      d.addEventListener('keydown', event => {
        if (event.key === 'Escape' && overlay && !overlay.hidden) close();
        if (event.key === 'Tab' && overlay && !overlay.hidden) {
          const items = $$('button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])', overlay).filter(node => node.offsetParent !== null);
          if (!items.length) return;
          const first = items[0], last = items[items.length - 1];
          if (event.shiftKey && d.activeElement === first) { event.preventDefault(); last.focus(); }
          else if (!event.shiftKey && d.activeElement === last) { event.preventDefault(); first.focus(); }
        }
      });
      ready = true;
      return info();
    });
  }

  function info() {
    const report = getSnapshot();
    return {
      ready,
      version: VERSION,
      awlExpectedFamilies: report.source.awl.expectedFamilies,
      awlImportedFamilies: report.source.awl.importedFamilies,
      aclExpectedEntries: report.source.acl.expectedEntries,
      aclFullImport: report.source.acl.fullImport,
      recognitionAndApplicationSeparate: true,
      scheduler: 'single-stage89-fsrs6',
      localOnly: true,
      noPublisherListsBundled: true,
      pdfDirectImport: false,
      sourceAuthenticationClaimed: false
    };
  }

  g.IELTSBoostStage115VocabularyIntelligence = Object.freeze({
    version: VERSION, init, info, getSnapshot, startRecognition, getCurrentRecognition,
    answerRecognition, rateRecognition, applicationCheck, saveApplication, rateApplication,
    importAWL, open, close, openAcl
  });
})(window, document);

  });
  registry.register("assets/js/stages/stage116-platform-optimization.js", function stage4Factory_11() {
/* IELTS Boost Stage 116 · Platform Optimization runtime contract. */
(function (global, document) {
  'use strict';
  const VERSION = '116.0.0-platform-optimization';
  const CONFIG_URL = './data/stage116-platform-optimization.json';
  let state = { ready: false, version: VERSION, warnings: [], checks: {} };

  async function init() {
    const response = await fetch(CONFIG_URL, { cache: 'no-cache', credentials: 'same-origin' });
    if (!response.ok) throw new Error('Stage 116 optimization policy yuklanmadi: HTTP ' + response.status);
    const config = await response.json();
    if (config?.stage !== 116 || config?.version !== VERSION) throw new Error('Stage 116 optimization policy versiyasi mos emas.');
    if (config?.performance?.serviceWorkerShellConcurrency !== 6) throw new Error('Stage 116 service-worker concurrency policy mos emas.');
    if (config?.performance?.bundledAudio?.tracks !== 84 || config?.performance?.bundledAudio?.bytes !== 75563778) throw new Error('Stage 116 audio metadata manifest bilan mos emas.');
    if (config?.storage?.lastResort !== 'memory-only-session' || config?.storage?.memoryOnlyMustWarn !== true) throw new Error('Stage 116 storage safety policy mos emas.');

    const storage = global.IELTSBoostStage95Storage?.getStatus?.() || null;
    const reducedMotion = !!global.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    const viewportWidth = Number(global.innerWidth || document.documentElement?.clientWidth || 0);
    const swSupported = 'serviceWorker' in global.navigator;
    const warnings = [];
    if (!storage?.ready) warnings.push('Stage 95 storage status available emas.');
    if (storage?.sessionOnly || storage?.mode === 'memory-only') warnings.push('Progress faqat joriy tab sessiyasida saqlanadi; backup uchun durable storage talab qilinadi.');
    if (!swSupported) warnings.push('Bu brauzer Service Worker/PWA offline funksiyasini qo‘llamaydi.');

    document.documentElement.dataset.stage116 = 'ready';
    document.documentElement.dataset.reducedMotion = reducedMotion ? 'true' : 'false';
    state = {
      ready: true,
      version: VERSION,
      warnings,
      checks: {
        optimizationPolicy: true,
        storageMode: storage?.mode || 'unavailable',
        storageDurable: storage?.durable === true,
        storageSessionOnly: storage?.sessionOnly === true,
        reducedMotion,
        viewportWidth,
        responsiveProfile: viewportWidth <= 760 ? 'mobile' : viewportWidth <= 1100 ? 'tablet' : 'desktop',
        serviceWorkerSupported: swSupported,
        serviceWorkerShellConcurrency: config.performance.serviceWorkerShellConcurrency,
        lazyVocabularyIndex: config.performance.largeVocabularyIndex,
        audioTracks: config.performance.bundledAudio.tracks,
        audioBytes: config.performance.bundledAudio.bytes
      }
    };
    global.IELTSBoostStage116Status = Object.freeze({
      version: VERSION,
      getStatus: () => JSON.parse(JSON.stringify(state)),
      config: () => JSON.parse(JSON.stringify(config))
    });
    return global.IELTSBoostStage116Status.getStatus();
  }

  global.IELTSBoostStage116PlatformOptimization = Object.freeze({ version: VERSION, init });
})(window, document);

  });
})(window);
