/* IELTS Boost Stage 4 · generated factory bundle · group: foundation */
(function (global) {
  'use strict';
  const registry = global.IELTSBoostBundleFactoryRegistry;
  if (!registry || typeof registry.register !== 'function') throw new Error('Stage 4 bundle factory registry missing.');
  registry.register("assets/js/stages/stage59-scoring-engine.js", function stage4Factory_1() {
/* IELTS Boost Stage 59 · Precision Scoring Core
   Deterministic formative scoring helpers. Never predicts or guarantees an official IELTS band. */
(function (global) {
  'use strict';

  const SOURCES = Object.freeze({
    self: 'Learner self-review',
    peer: 'Study partner / peer feedback',
    teacher: 'Teacher feedback',
    examiner: 'Examiner feedback reported by learner'
  });

  const GUIDES = Object.freeze({
    writing1: [
      { name: 'Task Achievement', anchors: {
        5: 'Main information may be incomplete; description can be mechanical or lack a clear overview.',
        6: 'The task is addressed; an overview is present and key features are adequately selected, though details may be uneven.',
        7: 'Main requirements are covered, with a clear overview and relevant key features; some extension may be limited.',
        8: 'All requirements are covered sufficiently; key features are selected and illustrated clearly.',
        9: 'The task is fully and appropriately satisfied, with a fully developed response.'
      }},
      { name: 'Coherence & Cohesion', anchors: {
        5: 'Some organisation is visible, but progression or linking may be weak or mechanical.',
        6: 'There is an overall coherent progression, although links or paragraphing may sometimes be faulty.',
        7: 'Information is logically organised and progression is clear; cohesive devices are used with some flexibility.',
        8: 'Information is logically sequenced and cohesion is well managed.',
        9: 'The message is effortless to follow and paragraphing is skilfully managed.'
      }},
      { name: 'Lexical Resource', anchors: {
        5: 'Vocabulary is limited but adequate for the task; repetition and noticeable word-form errors may occur.',
        6: 'Vocabulary is adequate, with some attempts at less common wording and occasional imprecision.',
        7: 'Vocabulary allows some flexibility and precision; style and collocation are generally controlled.',
        8: 'A wide vocabulary range is used flexibly and precisely, with only occasional inaccuracies.',
        9: 'Vocabulary is wide, precise, natural and sophisticated within the task.'
      }},
      { name: 'Grammatical Range & Accuracy', anchors: {
        5: 'Structures are limited; frequent grammar or punctuation errors may make reading difficult.',
        6: 'Simple and complex forms are mixed; errors occur but rarely reduce communication.',
        7: 'A variety of complex structures is used; error-free sentences are frequent.',
        8: 'A wide range of structures is controlled; most sentences are error-free.',
        9: 'A wide range of structures is used flexibly and accurately, with only rare slips.'
      }}
    ],
    writing2: [
      { name: 'Task Response', anchors: {
        5: 'The task may be only partly addressed; the position or development of ideas can be unclear.',
        6: 'All parts are addressed, but some may be less developed; a relevant position is present.',
        7: 'All parts are addressed; the position is clear and main ideas are extended and supported.',
        8: 'All parts are sufficiently addressed with a well-developed, relevant and supported response.',
        9: 'The task is fully addressed and the position is fully developed with relevant, well-supported ideas.'
      }},
      { name: 'Coherence & Cohesion', anchors: {
        5: 'Some organisation is visible, but progression or linking may be weak or mechanical.',
        6: 'There is an overall coherent progression, though some links or paragraphing may be mechanical.',
        7: 'Ideas are logically organised with clear progression and a clear central topic in each paragraph.',
        8: 'Ideas are logically sequenced and cohesion is well managed.',
        9: 'The response is effortless to follow and paragraphing is skilfully managed.'
      }},
      { name: 'Lexical Resource', anchors: {
        5: 'Vocabulary is limited but adequate; repetition and noticeable word-form errors may occur.',
        6: 'Vocabulary is adequate, with attempts at less common wording and some inaccuracy.',
        7: 'Vocabulary allows flexibility and precision, with awareness of style and collocation.',
        8: 'A wide vocabulary range is used flexibly and precisely, with occasional inaccuracies.',
        9: 'Vocabulary is wide, precise, natural and sophisticated.'
      }},
      { name: 'Grammatical Range & Accuracy', anchors: {
        5: 'Structures are limited; frequent grammar or punctuation errors may cause difficulty.',
        6: 'Simple and complex forms are mixed; some errors occur but rarely reduce communication.',
        7: 'A variety of complex structures is used; error-free sentences are frequent.',
        8: 'A wide range of structures is controlled; most sentences are error-free.',
        9: 'A wide range of structures is used flexibly and accurately, with only rare slips.'
      }}
    ],
    speaking: [
      { name: 'Fluency & Coherence', anchors: {
        5: 'The speaker can usually continue, but pauses, repetition or self-correction may be frequent.',
        6: 'The speaker can talk at length, though repetition or hesitation may sometimes affect coherence.',
        7: 'Longer turns are produced with generally clear progression and flexible linking.',
        8: 'Speech is fluent and topics are developed coherently, with only occasional language-search pauses.',
        9: 'Speech is effortless, coherent and appropriately extended; hesitation is rarely language-related.'
      }},
      { name: 'Lexical Resource', anchors: {
        5: 'Vocabulary covers familiar topics but has limited flexibility and frequent word-search difficulty.',
        6: 'Vocabulary is adequate for longer discussion, although some word choice may be inaccurate.',
        7: 'Vocabulary is flexible across topics; less common language and paraphrase are used with some control.',
        8: 'A wide resource is used flexibly and precisely, with effective paraphrase.',
        9: 'Vocabulary is precise and flexible across contexts, with natural idiomatic control.'
      }},
      { name: 'Grammatical Range & Accuracy', anchors: {
        5: 'Basic forms are used; attempts at complex language often contain errors.',
        6: 'Simple and complex forms are used, but flexibility is limited and errors remain.',
        7: 'A range of structures is used flexibly; frequent sentences are error-free.',
        8: 'A wide range of structures is used flexibly and most sentences are accurate.',
        9: 'Structures are precise and accurate with only rare slips.'
      }},
      { name: 'Pronunciation', anchors: {
        5: 'Some pronunciation features are evident, but lapses can make parts of the speech difficult to follow.',
        6: 'A range of features is used with mixed control; the speaker is generally understood.',
        7: 'Most speech is easy to understand; stress, rhythm or intonation may have occasional lapses.',
        8: 'Speech is easy to understand throughout, with effective rhythm, stress and intonation.',
        9: 'A full range of features is used flexibly; speech is effortless to understand.'
      }}
    ]
  });

  function cleanLines(value, keepTrailing) {
    const lines = String(value ?? '').replace(/\r/g, '').split('\n');
    if (!keepTrailing) while (lines.length && !lines[lines.length - 1].trim()) lines.pop();
    return lines;
  }

  function normalizeAnswer(value) {
    return String(value ?? '')
      .normalize('NFKC')
      .replace(/[‘’‛`]/g, "'")
      .replace(/[“”]/g, '"')
      .replace(/[‐‑‒–—]/g, '-')
      .toLocaleLowerCase('en')
      .trim()
      .replace(/^[.,!?;:]+|[.,!?;:]+$/g, '')
      .replace(/\s+/g, ' ');
  }

  function unorderedAnswer(value) {
    return normalizeAnswer(value)
      .split(/[\s,;/+]+/)
      .filter(Boolean)
      .sort()
      .join('|');
  }

  function answerMatches(keyLine, response, unordered) {
    const variants = String(keyLine ?? '').split('||').map(x => x.trim()).filter(Boolean);
    if (!variants.length) return false;
    const actual = unordered ? unorderedAnswer(response) : normalizeAnswer(response);
    return variants.some(variant => (unordered ? unorderedAnswer(variant) : normalizeAnswer(variant)) === actual);
  }

  function scoreAnswerKey(options) {
    const opts = options || {};
    const keys = cleanLines(opts.keysText, false).map(x => x.trim());
    let responses = cleanLines(opts.answersText, true);
    const weightsInput = String(opts.marksText ?? '').trim();
    const weights = weightsInput ? cleanLines(weightsInput, true).map(x => x.trim()) : [];
    if (!keys.length || keys.length > 40) throw new Error('Answer key 1–40 savol oralig‘ida bo‘lishi kerak.');
    if (keys.some(x => !x)) throw new Error('Answer key ichida bo‘sh savol qatori bor.');
    if (responses.length > keys.length) throw new Error('Javob qatorlari answer key savollaridan ko‘p.');
    while (responses.length < keys.length) responses.push('');
    if (weights.length && weights.length !== keys.length) throw new Error('Marks qatorlari savollar soniga teng bo‘lishi kerak.');
    const marks = keys.map((_, i) => {
      if (!weights.length || !weights[i]) return 1;
      const n = Number(weights[i]);
      if (!Number.isInteger(n) || n < 1 || n > 4) throw new Error(`Q${i + 1}: marks 1–4 oralig‘idagi butun son bo‘lsin.`);
      return n;
    });
    const items = keys.map((key, i) => {
      const response = String(responses[i] ?? '').trim();
      const correct = answerMatches(key, response, !!opts.unordered);
      return { question: i + 1, key, response, marks: marks[i], awarded: correct ? marks[i] : 0, correct };
    });
    const correctQuestions = items.filter(x => x.correct).length;
    const correctMarks = items.reduce((n, x) => n + x.awarded, 0);
    const totalMarks = marks.reduce((n, x) => n + x, 0);
    const accuracyPct = totalMarks ? correctMarks / totalMarks * 100 : 0;
    const blankQuestions = items.filter(x => !x.response).length;
    return {
      questionCount: keys.length,
      correctQuestions,
      blankQuestions,
      correctMarks,
      totalMarks,
      accuracyPct: Number(accuracyPct.toFixed(2)),
      practiceIndex10: Number((accuracyPct / 10).toFixed(2)),
      items,
      incorrect: items.filter(x => !x.correct)
    };
  }

  function countWords(text) {
    const matches = String(text ?? '').match(/[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*/gu);
    return matches ? matches.length : 0;
  }

  function rubricScore(options) {
    const opts = options || {};
    const type = opts.type;
    if (!['writing1', 'writing2', 'speaking'].includes(type)) throw new Error('Rubric skill turi noto‘g‘ri.');
    const expected = GUIDES[type];
    const criteria = Array.isArray(opts.criteria) ? opts.criteria : [];
    if (criteria.length !== 4) throw new Error('To‘rtta mezon ham baholanishi kerak.');
    const allowedSources = Object.keys(SOURCES);
    const normalized = criteria.map((row, i) => {
      const rating = Number(row.rating);
      if (!Number.isFinite(rating) || rating < 0 || rating > 9 || Math.round(rating * 2) !== rating * 2) {
        throw new Error(`${expected[i].name}: 0–9 oralig‘ida 0.5 qadam bilan baho tanla.`);
      }
      const evidence = String(row.evidence ?? '').trim();
      if (evidence.length < 12) throw new Error(`${expected[i].name}: kuzatilgan dalil kamida 12 belgidan iborat bo‘lsin.`);
      const source = String(row.source || 'self');
      if (!allowedSources.includes(source)) throw new Error(`${expected[i].name}: dalil manbasi tanlanmagan.`);
      return { criterion: expected[i].name, rating, evidence, source, sourceLabel: SOURCES[source] };
    });

    const responseText = String(opts.responseText ?? '').trim();
    const words = countWords(responseText);
    const target = type === 'writing1' ? 150 : type === 'writing2' ? 250 : 0;
    if (type.startsWith('writing') && words < 20) throw new Error('Writing rubric uchun javob matnini kiriting (kamida 20 so‘z; to‘liq task javobi bo‘lishi tavsiya qilinadi).');
    if (responseText.length > 20000) throw new Error('Javob matni 20,000 belgidan oshmasin.');
    if (type === 'speaking') {
      if (!opts.audioId) throw new Error('Speaking pronunciation uchun saqlangan audio yozuvni tanla.');
      if (opts.audioReviewed !== true) throw new Error('Tanlangan real audioni tinglab chiqqaningni tasdiqla.');
    }
    const score = normalized.reduce((sum, row) => sum + row.rating, 0) / 4;
    const sources = [...new Set(normalized.map(x => x.source))];
    const onlySelf = sources.length === 1 && sources[0] === 'self';
    const includesExternal = sources.some(x => x !== 'self');
    return {
      score: Number(score.toFixed(3)),
      criteria: normalized,
      evidenceCoverage: normalized.filter(x => x.evidence.length >= 12).length,
      evidenceSources: sources,
      sourceLabel: onlySelf ? 'Learner self-review · independent verification absent' : 'Additional feedback source reported · reviewer credentials are not verified by this app',
      wordCount: words,
      wordTarget: target || null,
      wordTargetReached: target ? words >= target : null,
      responseText,
      audioId: type === 'speaking' ? String(opts.audioId) : null,
      audioReviewed: type === 'speaking' ? true : null,
      scoreMeaning: 'Descriptor-anchored formative practice rating; not an official IELTS examiner score.'
    };
  }

  function writingOverall(task1, task2) {
    if (task1 === null || task1 === undefined || task1 === '' || task2 === null || task2 === undefined || task2 === '' || !Number.isFinite(Number(task1)) || !Number.isFinite(Number(task2))) return null;
    return Number(((Number(task1) + 2 * Number(task2)) / 3).toFixed(3));
  }

  global.IELTSBoostStage59Scoring = Object.freeze({
    version: '59.0.0',
    sources: SOURCES,
    guides: GUIDES,
    cleanLines,
    normalizeAnswer,
    answerMatches,
    scoreAnswerKey,
    countWords,
    rubricScore,
    writingOverall
  });
})(window);

  });
  registry.register("assets/js/stages/stage58-adaptive.js", function stage4Factory_2() {
/* IELTS Boost Stage 58 · Intelligent Adaptive Learning
 * Adds an optional learning layer. The original 84-day curriculum and its routes remain untouched.
 * All learner content stays local and is stored inside the existing Advanced Studio backup payload.
 */
(function (window, document) {
  'use strict';
  const API = window.__IELTS_BOOST_ADVANCED_STUDIO__;
  const CORE = window.__IELTS_BOOST_CORE__;
  const STORE_KEY = 'IELTSBoost_Stage58_Fallback_v1';
  const S95 = () => global.IELTSBoostStage95Storage || null;
  const storageGet = key => S95() ? S95().getItem(key) : localStorage.getItem(key);
  const storageSet = (key, value) => S95() ? S95().setItem(key, value) : localStorage.setItem(key, value);
  const VOCAB_URL = './data/stage58-vocabulary.json';
  const SKILLS = ['reading', 'listening', 'writing', 'speaking'];
  const LABEL = {reading:'Reading', listening:'Listening', writing:'Writing', speaking:'Speaking'};
  const CRITERIA = {
    writing: [
      ['Task response', 'Savolning barcha qismlariga javob berdimmi?'],
      ['Coherence & cohesion', 'Fikrlar mantiqiy tartibda va aniq bog‘langanmi?'],
      ['Lexical precision', 'So‘zlarni ma’nosi va collocation’iga mos ishlatdimmi?'],
      ['Grammar control', 'Gaplarimda grammatik aniqlikni tekshirdimmi?']
    ],
    speaking: [
      ['Fluency & coherence', 'Javobni tabiiy davom ettirdimmi va fikrni bog‘ladimmi?'],
      ['Lexical resource', 'Aniq va kontekstga mos so‘z tanladimmi?'],
      ['Grammar range & accuracy', 'Gap tuzilishini nazorat qildimmi?'],
      ['Pronunciation reflection', 'Ovoz yozuvimni tinglab, tushunarlilik va urg‘uni tekshirdimmi?']
    ]
  };
  const PHASES = [
    {name:'Foundation reset', weeks:[1,2,3], aim:'Asosiy tushunish, gap qurish va xato sababini aniqlash.', methods:['Eng ko‘p uchraydigan 2 xatoni ajratish','Bir savol turini alohida mashq qilish','Har javobga qisqa dalil yozish']},
    {name:'Accuracy & control', weeks:[4,5,6], aim:'Aniqlik, so‘z shakli, paraphrase va grammatik nazoratni oshirish.', methods:['Distractor va correction cue’larni ajratish','Javobni source evidence bilan tekshirish','Yozma va og‘zaki javobni qayta tahrirlash']},
    {name:'Transfer & range', weeks:[7,8,9], aim:'O‘rgangan usulni yangi mavzu va yangi promptga ko‘chirish.', methods:['Yangi passage yoki audio bilan transfer','Bir mavzuda 2 xil paraphrase sinash','Speaking’da sabab + misol + izoh bilan rivojlantirish']},
    {name:'Exam integration', weeks:[10,11,12], aim:'To‘rtta skillni birgalikda qo‘llash va zaif nuqtani nazorat qilish.', methods:['Aralash skill mashqi','Xatolarni qayta sinash','Mock natijasidan keyingi aniq repair rejasini tanlash']}
  ];
  const STOP = new Set(('the a an and or but if then than to of in on at by for from with about as is are was were be been being it its this that these those they them their he she we you i my our your his her who which what when where why how do does did have has had can could would should will may might must not no yes very more most much many some any each every another other also only own same such into over under between across through after before because while during against without up down out all both few several there here than'.split(' ')));
  const $ = (selector, root=document) => root.querySelector(selector);
  const $$ = (selector, root=document) => Array.from(root.querySelectorAll(selector));
  const esc = value => String(value == null ? '' : value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const words = text => String(text || '').match(/[A-Za-z]+(?:['’-][A-Za-z]+)*/g) || [];
  const today = () => { const d=new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; };
  const addDays = (date, days) => { const d = new Date((date || today()) + 'T12:00:00'); d.setDate(d.getDate()+days); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; };
  const cap = (n, lo, hi) => Math.min(hi, Math.max(lo, Number(n) || 0));
  const norm = text => String(text || '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
  const deepCopy = value => JSON.parse(JSON.stringify(value));
  const defaults = () => ({
    schemaVersion:1, activeTab:'overview', goal:{baseline:'5.0',target:'6.5'},
    diagnostics:{reading:null,listening:null,writing:null,speaking:null},
    vocabulary:{starter:[1,2,3,4,5],activeId:1,progress:{},pressureChecks:[]},
    crossSkill:{checks:{},lastSource:''}, createdAt:new Date().toISOString(), updatedAt:new Date().toISOString()
  });
  let state = loadState();
  let vocabulary = null;
  let vocabularyError = '';
  let overlay = null;
  let lastTrigger = null;
  let isOpen = false;
  let toastTimer = null;

  function loadState() {
    try {
      const saved = API && API.getExtensionState ? API.getExtensionState('stage58') : null;
      if (saved && typeof saved === 'object') return migrate(saved);
    } catch (error) { console.warn('Stage 58 backup-state read:', error); }
    try {
      const saved = JSON.parse(storageGet(STORE_KEY) || 'null');
      return saved && typeof saved === 'object' ? migrate(saved) : defaults();
    } catch (_) { return defaults(); }
  }
  function migrate(saved) {
    const base = defaults();
    const next = Object.assign(base, saved);
    next.schemaVersion = 1;
    next.goal = Object.assign(base.goal, saved.goal || {});
    next.diagnostics = Object.assign(base.diagnostics, saved.diagnostics || {});
    next.vocabulary = Object.assign(base.vocabulary, saved.vocabulary || {});
    next.vocabulary.progress = Object.assign({}, saved.vocabulary && saved.vocabulary.progress || {});
    next.vocabulary.starter = Array.isArray(next.vocabulary.starter) ? next.vocabulary.starter.slice(0,5) : [1,2,3,4,5];
    next.vocabulary.pressureChecks = Array.isArray(next.vocabulary.pressureChecks) ? next.vocabulary.pressureChecks : [];
    next.crossSkill = Object.assign(base.crossSkill, saved.crossSkill || {});
    next.crossSkill.checks = Object.assign({}, next.crossSkill.checks || {});
    return next;
  }
  function save() {
    state.updatedAt = new Date().toISOString();
    let saved = false;
    try {
      if (API && API.setExtensionState) { API.setExtensionState('stage58', state); saved = true; }
    } catch (error) { console.warn('Stage 58 unified backup save:', error); }
    try { storageSet(STORE_KEY, JSON.stringify(state)); saved = true; } catch (_) { /* quota: keep current in-memory session */ }
    return saved;
  }
  function notify(message) {
    const node = $('#s58-toast');
    if (!node) return;
    node.textContent = message;
    node.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => node.classList.remove('show'), 2600);
  }
  function initNav() {
    const nav = $('#nav');
    if (nav && !nav.querySelector('[data-s58-open]')) {
      const button = document.createElement('button');
      button.type = 'button'; button.dataset.s58Open = '1'; button.setAttribute('aria-haspopup','dialog');
      button.innerHTML = '<span class="nav-icon">✦</span>Adaptive';
      nav.appendChild(button);
    }
    const mobile = $('#mobileBottom');
    if (mobile && !mobile.querySelector('[data-s58-open]')) {
      const button = document.createElement('button');
      button.type = 'button'; button.dataset.s58Open = '1'; button.setAttribute('aria-haspopup','dialog');
      button.innerHTML = '<b>✦</b>Adapt';
      mobile.appendChild(button);
    }
  }
  function createOverlay() {
    if (overlay) return overlay;
    overlay = document.createElement('div');
    overlay.id = 's58-overlay'; overlay.className = 's58-overlay'; overlay.hidden = true;
    overlay.setAttribute('role','dialog'); overlay.setAttribute('aria-modal','true'); overlay.setAttribute('aria-label','Stage 58 Intelligent Adaptive Learning');
    document.body.appendChild(overlay);
    return overlay;
  }
  function open(trigger) {
    if(trigger && trigger.matches && trigger.matches('[data-s58-open]')) lastTrigger=trigger;
    createOverlay(); isOpen = true; overlay.hidden = false; document.body.classList.add('s58-open');
    render();
    const close = $('[data-s58-close]', overlay); if (close) close.focus();
  }
  function close() {
    if (!overlay) return;
    isOpen = false; overlay.hidden = true; document.body.classList.remove('s58-open');
    const trigger = lastTrigger && lastTrigger.isConnected ? lastTrigger : $('[data-s58-open]'); if (trigger) trigger.focus();
  }
  function routeFromRate(rate) { return rate < 55 ? 'foundation' : rate < 80 ? 'core' : 'stretch'; }
  function routeLabel(route) { return ({unassessed:'Diagnostika kerak',foundation:'Foundation · asoslarni tiklash',core:'Core · aniqlik va nazorat',stretch:'Stretch · transfer va murakkablik'})[route] || 'Diagnostika kerak'; }
  function reflectionLabel(value) { return ({support:'Ko‘proq yordam kerak',developing:'Ba’zan mustaqil bajara olaman',secure:'Odatda mustaqil bajara olaman'})[value] || 'Tanlanmagan'; }
  function sampleStats(text) {
    const tokens = words(text); const sentences = String(text || '').split(/[.!?]+/).filter(x=>x.trim());
    const paras = String(text || '').split(/\n\s*\n/).map(x=>x.trim()).filter(Boolean);
    const content = tokens.map(x=>x.toLowerCase()).filter(x=>x.length>3 && !STOP.has(x));
    const counts = new Map(); content.forEach(x=>counts.set(x,(counts.get(x)||0)+1));
    const repeats = Array.from(counts.entries()).filter(([,n])=>n>=3).sort((a,b)=>b[1]-a[1]).slice(0,6);
    const unique = new Set(content).size;
    return {wordCount:tokens.length,sentenceCount:sentences.length,paragraphCount:paras.length,contentWordCount:content.length,lexicalVariety:content.length?unique/content.length:0,repeated:repeats};
  }
  function studioSnapshot() { try { return API && API.getStateSnapshot ? API.getStateSnapshot() : {}; } catch (_) { return {}; } }
  function mainSnapshot() { try { return CORE && CORE.getStateSnapshot ? CORE.getStateSnapshot() : {}; } catch (_) { return {}; } }
  function errorSignals() {
    const main = mainSnapshot(); const studio = studioSnapshot();
    const records = [...(Array.isArray(main.errors)?main.errors:[]), ...(Array.isArray(studio.errors)?studio.errors:[])].filter(x=>x && !x.resolved);
    const map = Object.fromEntries(SKILLS.map(s=>[s,[]]));
    records.forEach(error=>{
      const raw = norm(error.skill || error.type || '');
      const target = SKILLS.find(s=>raw.includes(s));
      if (target) map[target].push(error);
    });
    return map;
  }
  function objectiveSignals(skill) {
    const studio = studioSnapshot();
    const main = mainSnapshot();
    const rows = [];
    // Repeated, answer-key-verified diagnostics entered in this adaptive layer.
    const localAttempts = state.diagnostics[skill]?.attempts || [];
    localAttempts.forEach(x => {
      if (x && x.verified === true && Number.isFinite(Number(x.rate)) && x.total > 0) {
        rows.push({key:`manual:${norm(x.source)}`, date:x.attemptId||x.date||'', rate:Number(x.rate), source:x.source||'Answer-key diagnostic'});
      }
    });
    // Legacy Reading records are retained as before; Stage 59 adds answer-key-verified
    // Reading AND Listening attempts with accuracy stored as a 0–1 ratio.
    const scores = (Array.isArray(studio.scores)?studio.scores:[]).filter(x => {
      if (!x || x.objective !== true || !x.promptId || !Number.isFinite(Number(x.accuracy))) return false;
      const type = String(x.type||'').toLowerCase();
      if (x.format === 'stage59-answer-key-v1') return type === skill;
      return skill === 'reading' && type === 'reading';
    });
    scores.forEach(x => rows.push({key:`studio:${String(x.promptId)}`,date:x.date||'',rate:Number(x.accuracy)*(x.format === 'stage59-answer-key-v1' ? 100 : 10),source:`Studio ${x.promptId}`}));
    // Licensed mock answer sheets store objective correct/attempted counts for both Reading and Listening.
    (Array.isArray(main.licensedMockHistory)?main.licensedMockHistory:[]).forEach((x,i) => {
      const part=x && x[skill];
      if (part && Number(part.attempted)>0 && Number.isFinite(Number(part.accuracy))) {
        rows.push({key:`licensed:${norm(x.source)}:${x.at||i}`,date:x.at||'',rate:Number(part.accuracy),source:x.source||'Licensed answer sheet'});
      }
    });
    const unique = new Map();
    rows.forEach(x => { if (x.key) unique.set(x.key,x); });
    const latest = Array.from(unique.values()).sort((a,b)=>String(a.date).localeCompare(String(b.date))).slice(-12);
    if (latest.length < 3) return {available:false,count:latest.length,rate:null,sources:latest.map(x=>x.source)};
    return {available:true,count:latest.length,rate:latest.reduce((sum,x)=>sum+cap(x.rate,0,100),0)/latest.length,sources:latest.map(x=>x.source)};
  }
  function focusPractice(skill, focus, weakCriteria=[]) {
    const key=norm(focus);
    if (skill==='reading') {
      if (key.includes('true') || key.includes('false') || key.includes('not given')) return 'TFNG: har bir statement uchun exact supporting line top; “false” bilan “not given”ni farqlab, dalilni o‘z so‘zing bilan yoz.';
      if (key.includes('yes') || key.includes('no')) return 'Writer’s views: muallif fikri, fakt va boshqa odamning qarashini ajrat; Yes/No/Not Given qarorini muallif pozitsiyasi bilan asosla.';
      if (key.includes('heading')) return 'Matching headings: har paragrafning asosiy vazifasini 5–8 so‘zda ifoda et; misolni main idea deb qabul qilma.';
      if (key.includes('matching information') || key.includes('matching features') || key.includes('sentence endings')) return 'Matching: ism, sana va maxsus detail’ni skan qil; paraphrase orqali moslikni tekshir, faqat bir xil so‘zga ishonma.';
      if (key.includes('summary') || key.includes('completion') || key.includes('table') || key.includes('note') || key.includes('flow')) return 'Completion: javobdan oldin kerakli so‘z turini taxmin qil; word limit, singular/plural va passage’dagi ayni iborani tekshir.';
      if (key.includes('diagram')) return 'Diagram labelling: diagramdagi label tartibini kuzat; passage’dan joylashuv/part nomini dalil bilan top.';
      if (key.includes('multiple choice')) return 'Multiple choice: har bir variant uchun passage dalilini top; qisman to‘g‘ri distractor va butunlay mos javobni farqla.';
      if (key.includes('short-answer')) return 'Short answer: savolning grammatik shakliga mos qisqa javob yoz; word limit va spelling’ni tekshir.';
      if (key) return `Selected task focus: ${focus}. Har javob uchun passage’dan aniq dalil top va noto‘g‘ri variant nega mos emasligini izohla.`;
    }
    if (skill==='listening') {
      if (key.includes('map') || key.includes('plan') || key.includes('diagram')) return 'Map/plan: audio boshlanishidan oldin yo‘nalish so‘zlarini ko‘r; left/right, opposite, beyond va turning point’larni kuzat.';
      if (key.includes('multiple choice')) return 'Multiple choice: variantlarni oldindan solishtir; speaker fikri o‘zgargan paytni va distractor’ni tingla.';
      if (key.includes('matching')) return 'Matching: variantlar farqini oldindan belgila; sinonim, referent va keyingi correction’ni tinglab moslashtir.';
      if (key.includes('correction') || key.includes('distractor')) return 'Correction cues: “actually”, “rather”, “sorry”, “instead” kabi tuzatish signallaridan keyin yakuniy javobni tanla.';
      if (key.includes('spelling') || key.includes('word form')) return 'Spelling/word form: javobning singular/plural, tense va word ending’ini tekshir; keyin transcript bilan xatoni tasnifla.';
      if (key.includes('inference') || key.includes('attitude')) return 'Inference/attitude: faqat faktni emas, speaker’ning munosabati, ohang va sababini ham tingla.';
      if (key.includes('completion') || key.includes('form') || key.includes('note') || key.includes('table') || key.includes('flow')) return 'Completion: audio’dan oldin javob turi va word limit’ni bashorat qil; eshitilgan so‘zni grammatik shaklga mos yoz.';
      if (key.includes('short-answer')) return 'Short answer: kerakli detail’ni eshit, ortiqcha so‘z qo‘shma va spelling’ni transcript bilan keyin tekshir.';
      if (key) return `Selected task focus: ${focus}. Birinchi tinglashda javobni belgila, keyin transcript bilan exact signal va distractor’ni top.`;
    }
    const first=(weakCriteria[0]||'').toLowerCase();
    if (skill==='writing') {
      if (first.includes('coherence')) return 'Coherence repair: paragraph purpose’ni aniqlab, topic sentence → explanation → example → link zanjirini tekshir.';
      if (first.includes('task response')) return 'Task Response repair: promptning har bir talabini ajrat; aniq pozitsiya, rivojlangan sabab va relevant example bilan javobni to‘liq qil.';
      if (first.includes('lexical')) return 'Lexical repair: collocation va ma’no aniqligini tekshir; sinonimni faqat kontekst mos bo‘lsa almashtir.';
      if (first.includes('grammar')) return 'Grammar repair: o‘zingda takrorlanadigan 1–2 xatoni tanla; clause boundary, tense va subject–verb agreement’ni tahrir qil.';
    }
    if (skill==='speaking') {
      if (first.includes('fluency')) return 'Fluency repair: javobni direct answer → reason → specific example → short reflection tartibida tabiiy rivojlantir.';
      if (first.includes('lexical')) return 'Lexical repair: 5 ta foydali iborani kontekstda o‘rgan; ularni majburlamasdan aniq va tabiiy ishlat.';
      if (first.includes('grammar')) return 'Grammar repair: qisqa va murakkab gaplarni aralashtir; aniqlikni buzadigan uzun gaplarni qayta tuz.';
      if (first.includes('pronunciation')) return 'Pronunciation repair: audio’ni qayta tinglab word stress, sentence stress, chunking va intelligibility bo‘yicha qayd yoz; transcript yetarli dalil emas.';
    }
    return '';
  }
  function diagnosticRoute(skill, errors) {
    const dx = state.diagnostics[skill];
    const errorCount = (errors[skill] || []).length;
    if (skill === 'reading' || skill === 'listening') {
      const objective = objectiveSignals(skill);
      const focus = dx?.focus || '';
      const task = focusPractice(skill,focus);
      if (objective.available) {
        const route=routeFromRate(objective.rate);
        return {route,score:objective.rate,focus,focusTask:task,confidence:`Repeated answer-key evidence · ${objective.count} unique attempts`,reason:`${objective.count} ta noyob answer-key natijasi birlashtirildi. ${focus?`Oxirgi tanlangan zaif task: ${focus}.`:''} Manbalar: ${objective.sources.slice(-3).join('; ')}. Bu xom aniqlik, IELTS bandi emas.`,errorCount};
      }
      if (!dx) return {route:'unassessed',score:null,focus:'',focusTask:'',confidence:'No diagnostic yet',reason:'Boshlang‘ich diagnostika hali saqlanmagan.',errorCount};
      const route = routeFromRate(dx.rate);
      return {route,score:dx.rate,focus,focusTask:task,confidence:`Single answer-key sample · ${objective.count}/3 repeated attempts`,reason:`${dx.source} · ${dx.correct}/${dx.total} javob · answer key tekshirilgan. ${focus?`Zaif task: ${focus}.`:''}`,errorCount};
    }
    if (!dx) return {route:'unassessed',score:null,focus:'',focusTask:'',weakCriteria:[],confidence:'No diagnostic yet',reason:'Namuna va reflection hali kiritilmagan.',errorCount};
    const criteria = dx.reflections || {};
    const reflectionValues = Object.entries(criteria).filter(([key,value])=>value && !(skill==='speaking' && key==='r3' && value==='not-reviewed')).map(([,value])=>value);
    const weak = reflectionValues.filter(x=>x==='support').length;
    const developing = reflectionValues.filter(x=>x==='developing').length;
    const weakCriteria = ['support','developing'].flatMap(level=>CRITERIA[skill].filter((_,i)=>criteria['r'+i]===level).map(x=>x[0]));
    const missingPronunciationEvidence = skill==='speaking' && !dx.audioReviewed;
    const sampleNeedsRepair = skill==='writing'
      ? dx.stats.paragraphCount<3 || dx.stats.repeated.length>=3 || dx.stats.lexicalVariety<0.42
      : (dx.stats.sentenceCount<3 || (dx.stats.wordCount/Math.max(1,dx.stats.sentenceCount))>28);
    let route = weak >= 2 || dx.stats.wordCount < (skill==='writing'?120:70) ? 'foundation' : (weak + developing > 0 || missingPronunciationEvidence || sampleNeedsRepair ? 'core' : 'stretch');
    if (errorCount >= 3 && route === 'stretch') route = 'core';
    const task = focusPractice(skill,'',weakCriteria);
    const evidenceNote = missingPronunciationEvidence ? ' · pronunciation audio review yo‘q' : '';
    const sampleNote = sampleNeedsRepair ? ' · sample structure/repetition bo‘yicha repair signali' : '';
    const criteriaNote = weakCriteria.length ? ` · Fokus: ${weakCriteria.join(', ')}` : '';
    return {route,score:null,focus:weakCriteria.join(', '),focusTask:task,weakCriteria,confidence:'Learner sample + structured self-reflection (not examiner assessed)',reason:`${dx.stats.wordCount} so‘z · ${reflectionValues.length}/4 kuzatilgan mezon${criteriaNote}${evidenceNote}${sampleNote} · self-review, examiner bahosi emas.`,errorCount};
  }
  function profile() {
    const errors = errorSignals();
    return SKILLS.map(skill=>{
      const d=diagnosticRoute(skill,errors); const dx=state.diagnostics[skill];
      let priority = d.route==='unassessed'?4:(d.route==='foundation'?3:d.route==='core'?2:1);
      priority += Math.min(3,d.errorCount)*0.8;
      if (d.confidence.startsWith('Single answer-key')) priority += 0.35;
      if (d.focus || (Array.isArray(d.weakCriteria) && d.weakCriteria.length)) priority += 0.25;
      return {skill,...d,priority};
    }).sort((a,b)=>b.priority-a.priority);
  }
  function trackInstruction(skill, route) {
    if(route==='unassessed') return ({reading:'3 ta passage savolini mustaqil ishlab, answer key bilan tekshir; manba va savol turini qayd et.',listening:'Official sample yoki o‘zingdagi testdan bir section tingla; birinchi urinishdan keyin answer key bilan tekshir.',writing:'Bitta Task 2 promptga 120+ so‘zli diagnostik sample yoz; bu to‘liq IELTS essay bahosi emas.',speaking:'Part 2 promptga javobni yozib ol, transcript tayyorla va audio’ni qayta tingla.'})[skill];
    const content = {
      reading:{foundation:'Main idea va paragraph purpose’ni topish; savolni passage bilan so‘zma-so‘z emas, ma’no orqali bog‘lash.',core:'Paraphrase, inference va TFNG dalillarini qator/paragraph bilan asoslash.',stretch:'Aralash savol turlari va yangi passage’da evidence transfer; javobni taxmin bilan emas, matn bilan tasdiqlash.'},
      listening:{foundation:'Keywords, numbers, spelling va word form’ni alohida mashq qilish; transcriptni faqat urinishdan keyin ochish.',core:'Distractor, correction cue va paraphrase’ni ajratish; eshitilgan javobning yakuniy variantini tekshirish.',stretch:'Turli speaker/aksentlarda note-taking, inference va birinchi tinglashda umumiy ma’noni tutish.'},
      writing:{foundation:'Aniq topic sentence, sodda grammatik to‘g‘rilik va savolning barcha qismlariga javob.',core:'Paragraph progression, sabab–misol–izoh zanjiri va collocation aniqligi.',stretch:'Nuans, qualification, cohesion va grammatik diapazonni tabiiy boshqarish; fikrni ortiqcha murakkablashtirmaslik.'},
      speaking:{foundation:'Savolga to‘g‘ridan-to‘g‘ri javob, sodda to‘liq gaplar va tushunarli talaffuzga e’tibor.',core:'Javobni sabab, misol va izoh bilan kengaytirish; takrorlanishni kamaytirish.',stretch:'Fikrni spontan rivojlantirish, aniq leksika, mos grammatik o‘zgarish va tabiiy chunking.'}
    };
    return content[skill][route];
  }
  function focusReason(row) {
    const bits=[];
    if (row.route==='foundation') bits.push('foundation amaliyot kerak');
    else if (row.route==='core') bits.push('aniqlikni mustahkamlash kerak');
    else bits.push('transfer mashqlari mos');
    if(row.errorCount) bits.push(`${row.errorCount} ta ochiq xato`);
    if(row.focus) bits.push(`fokus: ${row.focus}`);
    return bits.join(' · ');
  }
  function pageHead(kicker,title,description) { return `<div class="s58-page-head"><div><span class="s58-kicker">${esc(kicker)}</span><h2>${esc(title)}</h2><p>${esc(description)}</p></div></div>`; }
  function card(title,content,extra='') { return `<section class="s58-card ${extra}"><h3>${title}</h3>${content}</section>`; }
  function overviewView() {
    const rows=profile(); const done=SKILLS.filter(s=>state.diagnostics[s]).length; const selected=rows[0];
    const totalDue=Object.values(state.vocabulary.progress).filter(x=>x && x.due && x.due<=today()).length;
    const weeks=Object.values(state.crossSkill.checks).filter(Boolean).length;
    return `${pageHead('STAGE 58 · ADAPTIVE LEARNING','Senga mos o‘rganish yo‘li','Stage 57 ning 84 kunlik asosiy rejasiga tegmaydi. Ushbu qatlam diagnostika, tavsiya va qo‘shimcha mashqlarni individual tartiblaydi.')}
      <section class="s58-hero"><div><span class="s58-chip">PERSONALISED LEARNING LAYER</span><h3>O‘rganishni taxmin bilan emas, dalil bilan moslashtir.</h3><p>Har bir skill alohida ko‘riladi. Reading/Listening xom natijasi IELTS bandi emas; Writing/Speaking sample tahlili ham examiner score emas.</p><div class="s58-actions"><button class="s58-primary" data-s58-tab="diagnostics">Diagnostikani boshlash →</button><button class="s58-secondary" data-s58-tab="plan">Adaptive reja</button></div></div><div class="s58-hero-stat"><strong>${done}/4</strong><span>Skill diagnostikasi saqlangan</span><strong>${totalDue}</strong><span>Vocabulary review due</span></div></section>
      <div class="s58-grid four">${rows.map(r=>`<article class="s58-skill-card"><div class="s58-row"><span class="s58-skill-name">${LABEL[r.skill]}</span><span class="s58-badge ${r.route}">${r.route.toUpperCase()}</span></div><p>${esc(focusReason(r))}</p><small>${esc(r.confidence)}</small>${r.score===null?'':`<div class="s58-meter"><i style="width:${cap(r.score,0,100)}%"></i></div><b>${r.score.toFixed(1)}% · xom natija</b>`}</article>`).join('')}</div>
      ${card('Hozirgi eng muhim fokus',`<p><b>${LABEL[selected.skill]} · ${routeLabel(selected.route)}</b></p><p>${esc(trackInstruction(selected.skill,selected.route))}</p><p class="s58-muted">Sabab: ${esc(selected.reason)}</p>`)}
      <div class="s58-grid two">${card('O‘quvchi uchun qanday ishlaydi',`<ol class="s58-list"><li>Har skill bo‘yicha kichik diagnostika saqlaysan.</li><li>Platforma zaif yo‘nalish va qayd etilgan xatolarni ajratadi.</li><li>84 kunlik reja o‘zgarmaydi; adaptiv qo‘shimcha topshiriqlar ustuvorlikka ko‘ra beriladi.</li><li>Natija va tavsiyalar qurilmangda saqlanadi.</li></ol>`)}${card('Halollik va ishonchlilik',`<p>“Diagnostika kerak / Foundation / Core / Stretch” — mashq yo‘li. Raw percentage, sample statistics va self-reflection IELTS Band Score emas.</p><p>Bir martalik xom natija ishonchliligi cheklangan. Kamida 3 ta noyob answer-key urinish birlashtirilganda objective signal kuchayadi; manbalar alohida ko‘rsatiladi.</p><p>Writing/Speaking sample tahlili word count, paragraph, sentence va reflection’ga yordam beradi; avtomatik examiner bahosi bermaydi.</p>`)}</div>
      ${card('PDF metodikasiga tayangan cross-skill sikl',`<p>Bir manbani to‘rtta skill bilan qayta ishlash: <b>Read → Note → Paraphrase → Speak/Record → Transcribe → Correct → Repeat.</b></p><button class="s58-primary" data-s58-tab="transfer">Siklni bajarish →</button>`)}
      ${card('Tekshirilgan rasmiy IELTS manbalari',`<p><a href="https://www.ielts.org/take-a-test/preparation-resources/sample-test-questions/academic-test" target="_blank" rel="noopener noreferrer">IELTS Academic — official sample tasks</a></p><p><a href="https://ielts.org/take-a-test/preparation-resources/writing-test-resources" target="_blank" rel="noopener noreferrer">Writing assessment criteria and examiner guidance</a></p><p><a href="https://ielts.org/cdn/ielts-guides/ielts-speaking-band-descriptors.pdf" target="_blank" rel="noopener noreferrer">Speaking public band descriptors (PDF)</a></p><small>Bu havolalar format va mezonlarni o‘rganish uchun. Stage 58 ichki yo‘l tanlashini rasmiy band score bilan almashtirmaydi.</small>`)}
    `;
  }
  function diagnosticFormRL(skill) {
    const dx=state.diagnostics[skill]||{}; const isRead=skill==='reading';
    const options=isRead?['Multiple choice (one / more answers)','Identifying information · True / False / Not Given','Writer’s views · Yes / No / Not Given','Matching headings','Matching information','Matching features','Matching sentence endings','Summary completion · words from text','Summary completion · word list','Note / table / flow-chart completion','Sentence completion','Diagram label completion','Short-answer questions','Mixed question types']:['Multiple choice · one / more answers','Matching','Plan / map / diagram labelling','Form completion','Note completion','Table completion','Flow-chart completion','Summary completion','Sentence completion','Short-answer questions','Distractors / correction cues','Spelling / word form','Inference / speaker attitude','Mixed section'];
    return `<form class="s58-form" data-s58-form="${skill}"><div class="s58-form-head"><div><span class="s58-kicker">${isRead?'TEXT EVIDENCE':'AUDIO COMPREHENSION'}</span><h3>${LABEL[skill]} · answer-key diagnostikasi</h3></div><span class="s58-badge ${dx.route||'neutral'}">${dx.rate==null?'Not saved':routeFromRate(dx.rate).toUpperCase()}</span></div>
      <label>Test / manba nomi<input class="s58-input" name="source" required maxlength="100" placeholder="Masalan: Practice Test 2 · Section 3" value="${esc(dx.source||'')}"><small>Har bir yangi va mustaqil testga alohida nom ber. Bir testni qayta yechish yangi mustaqil dalil hisoblanmaydi.</small></label>
      <div class="s58-form-grid"><label>To‘g‘ri javob<input class="s58-input" type="number" name="correct" min="0" max="80" step="1" required value="${dx.correct??''}"></label><label>Jami savol<input class="s58-input" type="number" name="total" min="1" max="80" step="1" required value="${dx.total??''}"></label></div>
      <label>Eng ko‘p qiynalgan savol turi<select class="s58-input" name="focus">${options.map(x=>`<option ${dx.focus===x?'selected':''}>${esc(x)}</option>`).join('')}</select></label>
      <label class="s58-check"><input type="checkbox" name="verified" ${dx.verified?'checked':''} required><span>Javoblarni testning answer key’i bilan tekshirdim. Bu self-mark emas.</span></label>
      <button class="s58-primary" type="submit">${dx.rate==null?'Diagnostikani saqlash':'Natijani yangilash'}</button>
      ${dx.rate==null?'':`<div class="s58-result"><b>${dx.rate.toFixed(1)}% · Raw accuracy</b><p>${routeLabel(dx.route)} — faqat qo‘shimcha mashqni tanlash uchun ichki threshold. Bu IELTS band conversion emas.</p><small>${esc(dx.savedAt||'')}</small></div>`}
    </form>`;
  }
  function reflectionSelect(skill, key, value) {
    return `<label class="s58-reflection"><span><b>${esc(CRITERIA[skill][key][0])}</b><small>${esc(CRITERIA[skill][key][1])}</small></span><select class="s58-input" name="r${key}"><option value="">Tanla…</option><option value="support" ${value==='support'?'selected':''}>Ko‘proq yordam kerak</option><option value="developing" ${value==='developing'?'selected':''}>Ba’zan mustaqil</option><option value="secure" ${value==='secure'?'selected':''}>Odatda mustaqil</option>${skill==='speaking'&&key===3?`<option value="not-reviewed" ${value==='not-reviewed'?'selected':''}>Audio hali tinglanmagan</option>`:''}</select></label>`;
  }
  function diagnosticFormWriting() {
    const dx=state.diagnostics.writing||{};
    return `<form class="s58-form" data-s58-form="writing"><div class="s58-form-head"><div><span class="s58-kicker">ACADEMIC WRITING · TASK 2</span><h3>Writing sample diagnostikasi</h3></div><span class="s58-badge neutral">${dx.stats?dx.stats.wordCount+' words':'Not saved'}</span></div>
      <label>Original practice prompt<textarea class="s58-input s58-textarea" name="prompt" required placeholder="Masalan: Some people think public transport should be free. To what extent do you agree or disagree?">${esc(dx.prompt||'')}</textarea></label>
      <label>O‘zing yozgan sample<textarea class="s58-input s58-textarea tall" name="sample" required placeholder="Kamida 120 ta so‘z va kamida 2 paragraf yoz. Bu qisqa diagnostika sample’i, to‘liq IELTS Task 2 emas (rasmiy Task 2 kamida 250 so‘z).">${esc(dx.sample||'')}</textarea></label>
      <div class="s58-reflection-list">${CRITERIA.writing.map((x,i)=>reflectionSelect('writing',i,dx.reflections?.['r'+i])).join('')}</div>
      <button class="s58-primary" type="submit">Sample va reflection’ni saqlash</button>
      ${dx.stats?`<div class="s58-result"><b>${dx.stats.wordCount} words · ${dx.stats.paragraphCount} paragraphs · ${dx.stats.sentenceCount} sentences</b><p>Content-word variety (oddiy ichki kuzatuv): ${(dx.stats.lexicalVariety*100).toFixed(0)}%. Bu Lexical Resource bandi emas.</p>${dx.stats.repeated.length?`<p>3+ marta takrorlangan content words: ${dx.stats.repeated.map(x=>esc(x[0])+' ('+x[1]+')').join(', ')}</p>`:'<p>Ko‘p takrorlangan content word topilmadi.</p>'}<small>Saqlangan sample o‘zingizning qurilmangizda qoladi.</small></div>`:''}
    </form>`;
  }
  function diagnosticFormSpeaking() {
    const dx=state.diagnostics.speaking||{};
    return `<form class="s58-form" data-s58-form="speaking"><div class="s58-form-head"><div><span class="s58-kicker">SPEAKING · PART 2 / EXTENDED RESPONSE</span><h3>Speaking transcript diagnostikasi</h3></div><span class="s58-badge neutral">${dx.stats?dx.stats.wordCount+' words':'Not saved'}</span></div>
      <label>Prompt / mavzu<input class="s58-input" name="prompt" maxlength="160" required value="${esc(dx.prompt||'')}" placeholder="Describe a skill you would like to learn"></label>
      <label>Ovoz yozuvingdan transcript (yoki o‘zing aytgan javob)<textarea class="s58-input s58-textarea tall" name="sample" required placeholder="Kamida 70 ta so‘z bilan javob transcriptini yoz. Bu diagnostika namunasi, to‘liq 11–14 daqiqalik IELTS Speaking testi emas. Transcript talaffuzni baholamaydi.">${esc(dx.sample||'')}</textarea></label>
      <div class="s58-reflection-list">${CRITERIA.speaking.map((x,i)=>reflectionSelect('speaking',i,dx.reflections?.['r'+i])).join('')}</div>
      <label class="s58-check"><input type="checkbox" name="audioReviewed" ${dx.audioReviewed?'checked':''}><span>Men o‘z audio yozuvimni qayta tinglab, pronunciation/intelligibility’ni alohida tekshirdim. Transcriptning o‘zi talaffuzni ko‘rsatmaydi.</span></label>
      <button class="s58-primary" type="submit">Transcript va reflection’ni saqlash</button>
      ${dx.stats?`<div class="s58-result"><b>${dx.stats.wordCount} words · ${dx.stats.sentenceCount} sentences</b><p>Average sentence length: ${dx.stats.sentenceCount?(dx.stats.wordCount/dx.stats.sentenceCount).toFixed(1):'—'} words. Bu fluency score emas, faqat matn ko‘rsatkichi.</p>${dx.audioReviewed?'<small>Audio qayta tinglanganligi learner tomonidan tasdiqlandi; platforma audio talaffuzni avtomatik baholamadi.</small>':'<small>Pronunciation evidence yo‘q. Ovoz yozuvini qayta tinglashni rejalashtir.</small>'}</div>`:''}
    </form>`;
  }
  function diagnosticsView() {
    return `${pageHead('FOUR-SKILL DIAGNOSTIC','Boshlang‘ich nuqtani aniqlash','Har bir skillni alohida saqla. Birinchi kunda to‘rtta formani birdan to‘ldirish shart emas; mavjud dalilingdan boshlashing mumkin.')}
      <div class="s58-grid two">${diagnosticFormRL('reading')}${diagnosticFormRL('listening')}${diagnosticFormWriting()}${diagnosticFormSpeaking()}</div>
      <div class="s58-callout"><b>Natijani to‘g‘ri talqin qil:</b> Reading/Listening foizi faqat shu testning raw accuracy’si. Writing/Speaking reflection’i self-report. Hech biri alohida holda IELTS Band Score yoki rasmiy prediction emas.</div>`;
  }
  function weeklyPlan(rows) {
    const rank=rows.map(x=>x.skill); const lead=rank[0],second=rank[1];
    return PHASES.map(phase=>`<details class="s58-week"><summary><b>${phase.weeks[0]}–${phase.weeks[2]}-haftalar · ${esc(phase.name)}</b><span>${esc(phase.aim)}</span></summary><div class="s58-week-body"><p><b>Asosiy fokus:</b> ${LABEL[lead]} · ${LABEL[second]}</p><ol>${phase.methods.map(x=>`<li>${esc(x)}</li>`).join('')}</ol><div class="s58-mini-grid">${SKILLS.map(skill=>`<div><b>${LABEL[skill]}</b><small>${esc(trackInstruction(skill,rows.find(x=>x.skill===skill).route))}</small></div>`).join('')}</div></div></details>`).join('');
  }
  function planView() {
    const rows=profile(); const main=rows[0];
    const objective = SKILLS.filter(s=>state.diagnostics[s]).length;
    const taskBank={
      reading:['Main idea va supporting line top','Paraphrase/synonym matching','TFNG uchun True/False/Not Given dalili'],
      listening:['Numbers va word forms dictation','Correction cue/distractor ajratish','Transcriptni first listen’dan keyin tahlil qilish'],
      writing:['Prompt barcha qismlarini belgilash','Claim → reason → example paragraph','Collocation va grammar self-edit'],
      speaking:['45–60 soniyalik reason + example','Part 2: note → speak → transcript','Audio’ni qayta tinglab stress/chunking belgilash']
    };
    const nextSeven=[];
    const usage={reading:0,listening:0,writing:0,speaking:0};
    const lead=rows[0];
    rows.forEach(row=>{
      const task=row.route==='unassessed'?trackInstruction(row.skill,'unassessed'):(row.focusTask||taskBank[row.skill][0]);
      nextSeven.push({day:nextSeven.length+1,skill:row.skill,task,kind:row.route==='unassessed'?'DIAGNOSTIC':'REPAIR'});
      usage[row.skill]++;
    });
    // Three extra sessions are assigned only after each skill has had one place in the plan.
    // If no diagnostics exist yet, use source-neutral foundation tasks rather than inventing a weakest skill.
    const assessed=rows.filter(row=>row.route!=='unassessed');
    for(let i=0;i<3;i++){
      const row=assessed.length?assessed[i%Math.min(assessed.length,2)]:rows[i%rows.length];
      const skill=row.skill; const idx=usage[skill]++;
      const task=assessed.length?taskBank[skill][idx%taskBank[skill].length]:[
        'Vocabulary starter 5: kontekstli alternativani tanla va original gap tuz',
        'Bitta manbani Read → Note → Paraphrase siklidan o‘tkaz',
        'Bir xatoni qayta ko‘rib, tuzatilgan javobni qayta yoz yoki ayt'
      ][i];
      nextSeven.push({day:nextSeven.length+1,skill,task,kind:assessed.length?'PRIORITY BOOSTER':'FOUNDATION BOOSTER'});
    }
    return `${pageHead('ADAPTIVE ROADMAP · 84 DAYS','Shaxsiy qo‘shimcha reja','Bu 84 kunlik Stage 57 curriculum’ni almashtirmaydi. U asosiy rejaga qo‘shiladigan adaptiv booster bo‘lib, ustuvor skillga ko‘proq repair amaliyoti beradi.')}
      <section class="s58-plan-hero"><div><span class="s58-chip">CURRENT PRIORITY</span><h3>${LABEL[main.skill]} · ${routeLabel(main.route)}</h3><p>${esc(trackInstruction(main.skill,main.route))}</p><small>${objective}/4 diagnostika saqlangan · ${esc(main.confidence)}</small></div><div class="s58-goals"><label>Hozirgi taxminiy boshlanish nuqtasi<select class="s58-input" data-s58-goal="baseline">${['5.0','5.5','6.0','6.5','7.0','Not sure'].map(x=>`<option ${state.goal.baseline===x?'selected':''}>${x}</option>`).join('')}</select></label><label>Maqsad band<select class="s58-input" data-s58-goal="target">${['6.5','7.0','7.5','8.0'].map(x=>`<option ${state.goal.target===x?'selected':''}>${x}</option>`).join('')}</select></label><small>Bu o‘quvchining maqsad tanlovi; diagnostika band score emas.</small></div></section>
      <div class="s58-grid two">${rows.map((r,i)=>card(`${i+1}. ${LABEL[r.skill]} · ${r.route.toUpperCase()}`,`<p>${esc(focusReason(r))}</p><p>${esc(trackInstruction(r.skill,r.route))}</p><small>${esc(r.reason)}</small>`)).join('')}</div>
      <h3 class="s58-section-title">Keyingi 7 kun uchun booster tasks</h3><div class="s58-next-seven">${nextSeven.map(x=>`<article><span>DAY ${x.day} · ${x.kind}</span><b>${LABEL[x.skill]}</b><p>${esc(x.task)}</p></article>`).join('')}</div>
      <h3 class="s58-section-title">84 kunlik 12 haftalik bosqichlar</h3>${weeklyPlan(rows)}
      <p class="s58-muted">Adaptiv qoidalar ochiq: Reading/Listening’da answer key’li raw score va takroriy objective attempts muhim; Writing/Speaking’da sample va learner reflection faqat mashq yo‘naltiradi. Examiner tasdiqlangan rubric paydo bo‘lmaguncha rasmiy band xulosasi qilinmaydi.</p>`;
  }
  function currentVocab() {
    if (!vocabulary || !Array.isArray(vocabulary.items)) return null;
    const id = Number(state.vocabulary.activeId) || state.vocabulary.starter[0] || 1;
    return vocabulary.items.find(x=>x.id===id) || vocabulary.items[0];
  }
  function vocabProgress(item) { return state.vocabulary.progress[String(item.id)] || {attempts:0,correct:0,status:'new',due:null}; }
  function vocabView() {
    const item=currentVocab(); const selected=state.vocabulary.starter || []; const progress=state.vocabulary.progress || {};
    const due=Object.entries(progress).filter(([,x])=>x && x.due && x.due<=today());
    if (!item) return `${pageHead('VOCABULARY CONTEXT LAB','Vocabulary yuklanmadi',vocabularyError||'data/stage58-vocabulary.json faylini tekshir.')}`;
    const p=vocabProgress(item); const answered=p.lastAnswer || ''; const revealed=!!p.revealed;
    const list=vocabulary.items.map(x=>`<label class="s58-word-pick"><input type="checkbox" data-s58-word-pick="${x.id}" ${selected.includes(x.id)?'checked':''} ${selected.length>=5&&!selected.includes(x.id)?'disabled':''}><span><b>${esc(x.headword)}</b><small>${esc(x.category)}</small></span></label>`).join('');
    return `${pageHead('50 CONTEXTUAL VOCABULARY CONCEPTS','So‘zni emas, kontekstni o‘rgan','PDF metodikasi: boshlash uchun 5 ta tanla, ma’noni turli vaziyatda mashq qil, keyin original yozuvga tabiiy qo‘sh. Sinonimlar har doim bir-birini almashtirmaydi.')}
      <div class="s58-grid two">${card('1 · Boshlang‘ich 5 talik',`<p>Tanlangan: <b>${selected.length}/5</b>. Avval o‘zingga eng kerakli 5 tushunchani tanla. Keyin yana 5 tadan qo‘shishing mumkin.</p><div class="s58-word-list">${list}</div><button class="s58-primary" data-s58-action="save-starter" ${selected.length!==5?'disabled':''}>Boshlang‘ich 5 ni saqlash</button>`)}${card('Review queue',`<div class="s58-review-stat"><b>${due.length}</b><span>Bugun qayta ko‘rish kerak</span></div>${due.length?due.map(([id,x])=>{const it=vocabulary.items.find(v=>v.id===Number(id));return `<button class="s58-due-word" data-s58-open-word="${id}">${esc(it?.headword||'Word')} · ${esc(x.due)}</button>`}).join(''):'<p class="s58-muted">Hozircha due card yo‘q. Birinchi 5 ta kartani ishlashdan boshla.</p>'}`)}</div>
      <section class="s58-vocab-study"><div class="s58-row"><div><span class="s58-kicker">CONTEXT PRACTICE · ${item.id}/50</span><h3>${esc(item.headword)}</h3></div><span class="s58-badge ${p.status==='mastered'?'stretch':'core'}">${esc(p.status||'new')}</span></div><p class="s58-muted">${esc(item.category)}</p>
        <div class="s58-vocab-context"><p>${esc(item.prompt)}</p><form data-s58-vocab-answer="${item.id}"><div class="s58-choice-list">${item.choices.map(choice=>`<label class="s58-choice"><input type="radio" name="answer" value="${esc(choice)}" ${answered===choice?'checked':''} ${revealed?'disabled':''}><span>${esc(choice)}</span></label>`).join('')}</div><button class="s58-primary" type="submit" ${revealed?'disabled':''}>Javobni tekshirish</button></form>
          ${revealed?`<div class="s58-result ${p.correct===true?'good':'review'}"><b>${p.correct?'To‘g‘ri tanlov':'Bu kontekst uchun mosroq tanlov bor'}</b><p><b>Best fit:</b> ${esc(item.best)}</p><p>${esc(item.explanation)}</p><div class="s58-nuances">${item.alternatives.map(a=>`<p><b>${esc(a.term)}</b> — ${esc(a.nuance)}</p>`).join('')}</div>${item.warning?`<p class="s58-warn">${esc(item.warning)}</p>`:''}${!p.correct?`<button class="s58-secondary" data-s58-action="retry-word">Yana urinib ko‘r</button>`:''}<label>O‘zingning original gaping<input class="s58-input" data-s58-own-sentence="${item.id}" value="${esc(p.ownSentence||'')}" placeholder="Use ${esc(item.best)} in a new, natural sentence."></label><label class="s58-check"><input type="checkbox" data-s58-natural-check="${item.id}" ${p.naturalChecked?'checked':''}><span>Men bu gapdagi ma’no, grammar va collocation’ni o‘zim tekshirdim.</span></label><button class="s58-primary" data-s58-action="save-own-sentence" data-id="${item.id}" ${!p.correct?'disabled':''}>Original gapni saqlash</button></div>`:''}
        </div><div class="s58-vocab-controls"><button class="s58-secondary" data-s58-action="previous-word">← Oldingi</button><button class="s58-secondary" data-s58-action="next-word">Keyingi →</button><small>${selected.length} ta starter concept · ${Object.values(progress).filter(x=>x.status==='practised'||x.status==='mastered').length} ta practiced</small></div>
        ${revealed && p.correct?`<div class="s58-srs"><b>Spaced review</b><p>Original gap saqlangach, eslab qolishni quyidagi interval bilan rejalashtir:</p>${['again','hard','good','easy'].map(x=>`<button class="s58-secondary" data-s58-grade="${x}" data-id="${item.id}">${({again:'Again · 1 day',hard:'Hard · 2 days',good:'Good · 4 days',easy:'Easy · 7 days'})[x]}</button>`).join('')}</div>`:''}
      </section>
      ${card('2 · Pressure test: kontekstga integratsiya',`<p>70+ so‘zli original paragraf yoz. Tanlagan 5 tushunchangdan 2–5 tasini faqat tabiiy mos tushsa ishlat. Maqsad synonym stuffing emas — aniqlik.</p><textarea class="s58-input s58-textarea tall" data-s58-pressure placeholder="Write a short paragraph on education, technology, society or the environment…">${esc(state.vocabulary.lastPressure||'')}</textarea><div class="s58-actions"><button class="s58-primary" data-s58-action="pressure-check">Paragrafni tekshirish</button><span class="s58-muted">Word count + target concepts only; grammar/naturalness avtomatik band sifatida baholanmaydi.</span></div>${state.vocabulary.lastPressureResult?`<div class="s58-result"><b>${state.vocabulary.lastPressureResult.wordCount} words · ${state.vocabulary.lastPressureResult.found.length} target concepts</b><p>${state.vocabulary.lastPressureResult.found.map(x=>esc(x)).join(', ')||'Hali target expression topilmadi.'}</p><p>${state.vocabulary.lastPressureResult.message}</p></div>`:''}`)}
    `;
  }
  function transferView() {
    const steps=[['read','Read','Maqola yoki passage’ni diqqat bilan o‘qi. Asosiy g‘oya va yangi iboralarni belgila.'],['note','Note','5–7 ta qisqa note tuz; matndan gaplarni ko‘chirib yozma.'],['paraphrase','Paraphrase','Asosiy fikrni o‘z so‘zlaring bilan 2–3 gapda qayta ifoda et.'],['speak','Speak / record','Paraphrase asosida qisqa og‘zaki izoh yozib ol.'],['transcribe','Transcribe','Ovoz yozuvingdan transcript tayyorla.'],['correct','Correct','Grammar, word choice, meaning va pronunciation (audio qayta tinglab) xatolarini top.'],['repeat','Repeat','Tuzatilgan javobni qayta yoz yoki ayt; eski va yangi versiyani solishtir.']];
    const allDone=steps.every(x=>state.crossSkill.checks[x[0]]);
    return `${pageHead('CROSS-SKILL TRANSFER LOOP','Bitta materialdan 4 skill mashqi','Yuklangan IELTS self-study bo‘limidagi integratsiyalashgan yondashuv: o‘qishdan boshlab, o‘z nutqingni yozib, transcript va xatolar orqali qayta ishlash.')}
      <section class="s58-card"><label>Manba / mavzu nomi<input class="s58-input" data-s58-source value="${esc(state.crossSkill.lastSource||'')}" placeholder="Article, passage, podcast episode yoki topic"></label><div class="s58-transfer-steps">${steps.map((x,i)=>`<label class="s58-transfer-step"><input type="checkbox" data-s58-transfer-check="${x[0]}" ${state.crossSkill.checks[x[0]]?'checked':''}><span><b>${i+1}. ${x[1]}</b><small>${x[2]}</small></span></label>`).join('')}</div><div class="s58-actions"><button class="s58-primary" data-s58-action="save-transfer">Sikl progressini saqlash</button><span class="s58-badge ${allDone?'stretch':'core'}">${steps.filter(x=>state.crossSkill.checks[x[0]]).length}/7 completed</span></div>${allDone?'<p class="s58-result good">Sikl yakunlandi. Keyingi materialda yana shu jarayonni takrorla.</p>':''}</section>
      ${card('Nega bu metod foydali?',`<p>Bu jarayon bir xil mavzuni Reading, Writing, Speaking va Listening orqali qayta ishlashga yordam beradi. Matnni yodlash shart emas: ma’noni saqlab, o‘z gaping bilan qayta tuz.</p><p>Audio yozuvning talaffuzini transcript emas, audio’ni tinglash orqali ko‘rib chiq.</p>`)}`;
  }
  function render() {
    if (!overlay || !isOpen) return;
    const tabs=[['overview','Overview'],['diagnostics','Diagnostics'],['plan','Adaptive plan'],['vocabulary','Vocabulary 50'],['transfer','Cross-skill loop']];
    const views={overview:overviewView,diagnostics:diagnosticsView,plan:planView,vocabulary:vocabView,transfer:transferView};
    overlay.innerHTML=`<div class="s58-shell"><header class="s58-header"><div><span class="s58-kicker">IELTS BOOST · STAGE 58</span><h1>Intelligent Adaptive Learning</h1><p>Individual focus · source-aware diagnostics · local-first progress</p></div><button type="button" class="s58-close" data-s58-close aria-label="Close Stage 58">×</button></header><nav class="s58-tabs" aria-label="Stage 58 sections">${tabs.map(([id,label])=>`<button type="button" data-s58-tab="${id}" class="${state.activeTab===id?'active':''}" aria-current="${state.activeTab===id?'page':'false'}">${label}</button>`).join('')}</nav><main class="s58-content">${(views[state.activeTab]||overviewView)()}</main><footer class="s58-footer">Stage 58 · Supplementary adaptive layer · Not an official IELTS score · Local device storage</footer></div><div class="s58-toast" id="s58-toast" role="status" aria-live="polite"></div>`;
  }
  function handleRL(form, skill) {
    const fd=new FormData(form); const source=String(fd.get('source')||'').trim(); const correct=Number(fd.get('correct')); const total=Number(fd.get('total')); const verified=fd.get('verified')==='on';
    if(!source) throw new Error('Test/manba nomini kiriting.');
    if(!Number.isInteger(correct)||!Number.isInteger(total)||total<1||total>80||correct<0||correct>total) throw new Error('Correct/total qiymatini tekshir. Jami 1–80, correct esa total’dan katta bo‘lmasin.');
    if(!verified) throw new Error('Natijani answer key bilan tekshirganingni tasdiqla.');
    const rate=correct/total*100;
    const savedAt=new Date().toLocaleString(); const attemptId=new Date().toISOString();
    const previous=state.diagnostics[skill]||{};
    const attempt={source,correct,total,rate,route:routeFromRate(rate),verified:true,focus:String(fd.get('focus')||''),savedAt,attemptId};
    const attempts=[...(Array.isArray(previous.attempts)?previous.attempts:[]),attempt].slice(-12);
    state.diagnostics[skill]={...attempt,attempts};
    save(); state.activeTab='diagnostics'; render(); notify('Answer-key diagnostikasi saqlandi.');
  }
  function handleWriting(form, skill) {
    const fd=new FormData(form); const sample=String(fd.get('sample')||'').trim(), prompt=String(fd.get('prompt')||'').trim();
    const stats=sampleStats(sample); if(stats.wordCount<120) throw new Error(`Kamida 120 so‘z yoz. Hozir: ${stats.wordCount}.`);
    if(stats.paragraphCount<2) throw new Error('Sample kamida 2 paragrafdan iborat bo‘lsin (paragraflar orasida bo‘sh qator qoldir).');
    if(!prompt) throw new Error('Practice promptni kiriting.');
    const reflections={}; CRITERIA[skill].forEach((_,i)=>reflections['r'+i]=String(fd.get('r'+i)||''));
    if(Object.values(reflections).some(x=>!x)) throw new Error('To‘rtta reflection mezonining har birini tanla.');
    state.diagnostics[skill]={prompt,sample,stats,reflections,savedAt:new Date().toLocaleString(),evidence:'learner-sample-and-self-reflection'};
    save(); render(); notify('Writing sample va reflection saqlandi.');
  }
  function handleSpeaking(form) {
    const fd=new FormData(form); const sample=String(fd.get('sample')||'').trim(), prompt=String(fd.get('prompt')||'').trim();
    const stats=sampleStats(sample); if(stats.wordCount<70) throw new Error(`Kamida 70 so‘zli transcript kiriting. Hozir: ${stats.wordCount}.`);
    if(!prompt) throw new Error('Speaking promptni kiriting.');
    const reflections={}; CRITERIA.speaking.forEach((_,i)=>reflections['r'+i]=String(fd.get('r'+i)||''));
    const audioReviewed=fd.get('audioReviewed')==='on';
    if(!reflections.r0||!reflections.r1||!reflections.r2||(audioReviewed&&!reflections.r3)) throw new Error('Speaking uchun dastlabki 3 reflection tanla; audio qayta tinglansa, pronunciation reflection’ni ham tanla.');
    if(!audioReviewed) reflections.r3='not-reviewed';
    state.diagnostics.speaking={prompt,sample,stats,reflections,audioReviewed,savedAt:new Date().toLocaleString(),evidence:'learner-transcript-and-self-reflection'};
    save(); render(); notify('Speaking transcript va reflection saqlandi.');
  }
  function saveAnswer(form,id) {
    const fd=new FormData(form); const answer=String(fd.get('answer')||''); if(!answer) throw new Error('Javob variantini tanla.');
    const item=vocabulary.items.find(x=>x.id===Number(id)); if(!item) throw new Error('Vocabulary item topilmadi.');
    const p=vocabProgress(item); p.attempts=(p.attempts||0)+1; p.lastAnswer=answer; p.correct=norm(answer)===norm(item.best); p.revealed=true; p.status=p.correct?'answer-correct':'review-needed';
    state.vocabulary.progress[String(id)]=p; save(); render();
    notify(p.correct?'Javob to‘g‘ri. Endi o‘zingning gapingni tuz.':'Izohni o‘qib, kontekst farqini o‘rgan.');
  }
  function saveOwnSentence(id) {
    const item=vocabulary.items.find(x=>x.id===Number(id)); const p=vocabProgress(item);
    const input=$(`[data-s58-own-sentence="${id}"]`,overlay); const check=$(`[data-s58-natural-check="${id}"]`,overlay);
    const sentence=String(input?.value||'').trim(); const tokenCount=words(sentence).length;
    if(!p.correct) throw new Error('Avval to‘g‘ri kontekst variantini tanla.');
    if(tokenCount<6) throw new Error('Original gap kamida 6 so‘zdan iborat bo‘lsin.');
    if(!norm(sentence).includes(norm(item.best))) throw new Error(`Gap ichida “${item.best}” iborasi bo‘lishi kerak.`);
    if(!check?.checked) throw new Error('Ma’no, grammar va collocation’ni o‘zing tekshirganingni belgila.');
    p.ownSentence=sentence; p.naturalChecked=true; p.status='practised'; p.due=addDays(today(),1); p.lastPractised=today();
    state.vocabulary.progress[String(id)]=p; save(); render(); notify('Original gap saqlandi; ertaga qayta ko‘rish rejalashtirildi.');
  }
  function gradeWord(id,grade) {
    const p=state.vocabulary.progress[String(id)]; if(!p) return;
    const intervals={again:1,hard:2,good:4,easy:7};
    p.due=addDays(today(),intervals[grade]||1); p.lastGrade=grade;
    p.status=grade==='again'?'review-needed':'practised';
    save(); render(); notify(`Keyingi review: ${p.due}`);
  }
  function pressureCheck() {
    const text=String($('[data-s58-pressure]',overlay)?.value||'').trim(); const stats=sampleStats(text);
    if(stats.wordCount<70) throw new Error(`Kamida 70 so‘z yoz. Hozir: ${stats.wordCount}.`);
    const selected=new Set(state.vocabulary.starter||[]); const found=[];
    vocabulary.items.filter(x=>selected.has(x.id)).forEach(item=>{
      // Count contextual alternatives, not the common base headword itself.
      const matched=item.alternatives.map(a=>a.term).filter(term=>
        new RegExp('(^|[^a-z])'+term.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/\s+/g,'\\s+')+'([^a-z]|$)','i').test(text)
      );
      if(matched.length) found.push(`${item.headword} → ${matched.slice(0,2).join(', ')}`);
    });
    const result={wordCount:stats.wordCount,found,message:found.length>=2&&found.length<=5?'2–5 ta target concept ishlatilgan. Ularning tabiiy va aniq ekanini o‘zing qayta o‘qi.':found.length<2?'Hozircha 2 tadan kam concept topildi. Faqat mazmunga mos bo‘lsa qo‘sh; majburlab ishlatma.':'5 tadan ko‘p concept topildi. Soddalik va aniqlikni ustun qo‘y.'};
    state.vocabulary.lastPressure=text; state.vocabulary.lastPressureResult=result; state.vocabulary.pressureChecks.push({date:today(),...result});
    if(state.vocabulary.pressureChecks.length>50)state.vocabulary.pressureChecks=state.vocabulary.pressureChecks.slice(-50);
    save(); render(); notify('Pressure test tahlili saqlandi.');
  }
  function chooseNextWord(direction) {
    const starter=state.vocabulary.starter || []; if(!starter.length) throw new Error('Avval boshlang‘ich 5 ta concept tanla.');
    let idx=starter.indexOf(Number(state.vocabulary.activeId)); if(idx<0)idx=0;
    state.vocabulary.activeId=starter[(idx+direction+starter.length)%starter.length]; save(); render();
  }
  function handleAction(action,button) {
    if(action==='retry-word') {
      const item=currentVocab(); const p=vocabProgress(item); p.revealed=false; p.lastAnswer=''; p.status='review-needed'; state.vocabulary.progress[String(item.id)]=p; save(); render(); notify('Qayta urinishga tayyor.');
    } else if(action==='save-starter') {
      if(state.vocabulary.starter.length!==5) throw new Error('Aynan 5 ta concept tanla.');
      state.vocabulary.activeId=state.vocabulary.starter[0]; save(); render(); notify('Boshlang‘ich 5 ta concept saqlandi.');
    } else if(action==='save-own-sentence') saveOwnSentence(button.dataset.id);
    else if(action==='previous-word') chooseNextWord(-1);
    else if(action==='next-word') chooseNextWord(1);
    else if(action==='pressure-check') pressureCheck();
    else if(action==='save-transfer') {
      state.crossSkill.lastSource=String($('[data-s58-source]',overlay)?.value||'').trim();
      if(!state.crossSkill.lastSource) throw new Error('Avval manba yoki mavzu nomini yoz.');
      state.crossSkill.checks={}; $$('[data-s58-transfer-check]',overlay).forEach(x=>state.crossSkill.checks[x.dataset.s58TransferCheck]=x.checked);
      save(); render(); notify('Cross-skill sikl progressi saqlandi.');
    }
  }
  function onDocumentClick(event) {
    const target=event.target;
    const openButton=target.closest && target.closest('[data-s58-open]');
    if(openButton){event.preventDefault();event.stopImmediatePropagation();open(openButton);return;}
    const closeButton=target.closest && target.closest('[data-s58-close]');
    if(closeButton){event.preventDefault();close();return;}
    const tab=target.closest && target.closest('[data-s58-tab]');
    if(tab){event.preventDefault();state.activeTab=tab.dataset.s58Tab;save();render();return;}
    const action=target.closest && target.closest('[data-s58-action]');
    if(action){event.preventDefault();try{handleAction(action.dataset.s58Action,action);}catch(error){notify(error.message||'Amal bajarilmadi.');}return;}
    const grade=target.closest && target.closest('[data-s58-grade]');
    if(grade){event.preventDefault();gradeWord(grade.dataset.id,grade.dataset.s58Grade);return;}
    const openWord=target.closest && target.closest('[data-s58-open-word]');
    if(openWord){event.preventDefault();state.vocabulary.activeId=Number(openWord.dataset.s58OpenWord);state.activeTab='vocabulary';save();render();return;}
  }
  function onDocumentSubmit(event) {
    const form=event.target;
    if(!form || !form.matches('[data-s58-form],[data-s58-vocab-answer]')) return;
    event.preventDefault();
    try {
      const kind=form.dataset.s58Form;
      if(kind==='reading'||kind==='listening') handleRL(form,kind);
      else if(kind==='writing') handleWriting(form,'writing');
      else if(kind==='speaking') handleSpeaking(form);
      else if(form.hasAttribute('data-s58-vocab-answer')) saveAnswer(form,form.dataset.s58VocabAnswer);
    } catch(error) { notify(error.message || 'Ma’lumotni tekshir.'); }
  }
  function onDocumentChange(event) {
    const el=event.target;
    if(el.matches('[data-s58-word-pick]')) {
      const id=Number(el.dataset.s58WordPick); let selected=state.vocabulary.starter.slice();
      if(el.checked) { if(selected.length>=5){el.checked=false;notify('Bir vaqtda faqat 5 ta starter concept tanlanadi.');return;} selected.push(id); }
      else selected=selected.filter(x=>x!==id);
      state.vocabulary.starter=selected; save();
      if(overlay && isOpen) render();
    } else if(el.matches('[data-s58-goal]')) {
      state.goal[el.dataset.s58Goal]=el.value; save(); notify('Maqsad sozlamasi saqlandi.');
    }
  }
  function onKeydown(event) {
    if(!isOpen)return;
    if(event.key==='Escape'){close();return;}
    if(event.key==='Tab'&&overlay){
      const list=$$('button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])',overlay).filter(x=>x.offsetParent!==null);
      if(!list.length)return; const first=list[0],last=list[list.length-1];
      if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
      else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
    }
  }
  async function loadVocabulary() {
    try {
      const response=await fetch(VOCAB_URL,{cache:'no-cache'});
      if(!response.ok) throw new Error(`HTTP ${response.status}`);
      const data=await response.json();
      if(data.schemaVersion!==2||!Array.isArray(data.items)||data.items.length!==50) throw new Error('50-item schema validation failed');
      const ids=new Set();
      data.items.forEach(item=>{
        if(!Number.isInteger(item.id)||ids.has(item.id)||!item.headword||!item.prompt||!Array.isArray(item.choices)||item.choices.length!==3||!item.choices.includes(item.best)) throw new Error(`Invalid vocabulary entry ${item.id}`);
        ids.add(item.id);
      });
      vocabulary=data;
    } catch(error) { vocabularyError=error.message; console.error('Stage 58 vocabulary load:',error); }
    if(isOpen && state.activeTab==='vocabulary') render();
  }
  function installEvents() {
    document.addEventListener('click',onDocumentClick,true);
    document.addEventListener('submit',onDocumentSubmit,true);
    document.addEventListener('change',onDocumentChange,true);
    document.addEventListener('keydown',onKeydown,true);
    const observer=new MutationObserver(initNav);
    ['nav','mobileBottom'].forEach(id=>{const node=$('#'+id);if(node)observer.observe(node,{childList:true});});
    initNav();
  }
  function init() {
    if (window.__IELTS_BOOST_STAGE58_READY__) return;
    if (!API || typeof API.getExtensionState!=='function' || typeof API.setExtensionState!=='function') {
      console.error('Stage 58 requires the Stage 55+ Advanced Studio extension API.'); return;
    }
    window.__IELTS_BOOST_STAGE58_READY__=true;
    installEvents();
    loadVocabulary();
  }
  window.IELTSBoostStage58=Object.freeze({version:'58.0.0',init,open,close,getState:()=>deepCopy(state),getProfile:()=>deepCopy(profile()),getVocabularyStatus:()=>({loaded:!!vocabulary,count:vocabulary?.items?.length||0,error:vocabularyError}),reset:()=>{state=defaults();save();if(isOpen)render();}});
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init,{once:true}); else init();
})(window,document);

  });
  registry.register("assets/js/stages/stage60-listening-hub.js", function stage4Factory_3() {
/* IELTS Boost Stage 60 · Real Listening & Resource Hub
 * Local-first natural-audio library, timed transcripts, exam-mode playback,
 * dictation/WER, shadowing recordings, answer-key quizzes and error intelligence.
 * User media is kept in the existing Stage 55-backed Advanced Studio audio DB.
 */
(function (global, document) {
  'use strict';
  const VERSION = '60.0.0';
  const API = global.__IELTS_BOOST_ADVANCED_STUDIO__;
  const STORE_NAME = 'IELTSBoostPlanA_Audio_v1';
  const OBJECT_STORE = 'clips';
  const EXTENSION = 'stage60';
  const MAX_FILE_BYTES = 60 * 1024 * 1024;
  const MAX_STAGE60_AUDIO_BYTES = 120 * 1024 * 1024;
  const MAX_TOTAL_AUDIO_BYTES = 175 * 1024 * 1024; // below Stage 55's 200 MB full-backup ceiling
  const MAX_TRANSCRIPT_CHARS = 220000;
  const MAX_SEGMENTS = 5000;
  const MAX_ITEMS = 200;
  const MAX_QUESTIONS = 40;
  const $ = (selector, root=document) => root.querySelector(selector);
  const $$ = (selector, root=document) => Array.from(root.querySelectorAll(selector));
  const esc = value => String(value == null ? '' : value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const clamp = (n, min, max) => Math.max(min, Math.min(max, Number(n) || 0));
  const uid = prefix => `${prefix}-${Date.now().toString(36)}-${global.crypto?.randomUUID?.() || Math.random().toString(36).slice(2, 12)}`;
  const now = () => new Date().toISOString();
  const bytesLabel = bytes => bytes >= 1048576 ? `${(bytes / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;
  const wordTokens = text => (String(text || '').toLowerCase().normalize('NFKC').match(/[a-z0-9]+(?:['’-][a-z0-9]+)*/g) || []);
  const RESOURCES = [
    {id:'ielts-format',name:'IELTS.org · Listening test format',type:'Official exam specification',level:'All',accent:'British · Australian · New Zealand · North American',url:'https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-listening',detail:'4 parts, 40 questions, one-play recordings and official question-type descriptions.'},
    {id:'bc-audio-zone',name:'British Council · Audio zone',type:'Natural speech + transcript + exercises',level:'B2–C1',accent:'Speakers from different parts of the world',url:'https://learnenglish.britishcouncil.org/free-resources/general/audio-zone',detail:'Natural recordings, international accents, transcripts and interactive comprehension exercises.'},
    {id:'bc-listening',name:'British Council · Listening skills',type:'Guided listening practice',level:'A2–C1',accent:'Varied',url:'https://learnenglish.britishcouncil.org/skills/listening',detail:'Structured listening practice with lessons and level-based tasks.'},
    {id:'common-voice',name:'Mozilla Common Voice · Datasets',type:'Open speech dataset',level:'Varies by clip',accent:'Depends on selected English locale and speaker',url:'https://commonvoice.mozilla.org/en/datasets',detail:'CC0 dataset for speech diversity and focused accent familiarisation. It is not an IELTS mock test; use the dataset page to inspect locale, size and terms before downloading.'},
    {id:'ielts-samples',name:'IELTS.org · Sample test questions',type:'Official sample materials',level:'IELTS',accent:'Exam format',url:'https://ielts.org/take-a-test/preparation-resources/sample-test-questions',detail:'Official sample tasks and preparation information.'}
  ];
  const ERROR_TYPES = [
    ['paraphrase','Paraphrase not recognised'],['distractor','Distractor / correction cue'],['number-name','Numbers, names or spelling'],['word-form','Word form / plural / ending'],
    ['connected-speech','Connected speech / reduced sounds'],['accent','Accent / unfamiliar pronunciation'],['attention','Attention / next-question tracking'],['memory','Working-memory / note-taking'],['other','Other / not yet identified']
  ];
  const PARTS = [
    {id:'1',label:'Part 1',kind:'Social conversation',speakers:'Two speakers',focus:'Everyday arrangements, names, numbers and practical details.'},
    {id:'2',label:'Part 2',kind:'Social monologue',speakers:'One main speaker',focus:'A talk about a local place, service, facility or event.'},
    {id:'3',label:'Part 3',kind:'Academic conversation',speakers:'Two to four speakers',focus:'Students and/or a tutor discussing study, research or training.'},
    {id:'4',label:'Part 4',kind:'Academic monologue',speakers:'One main speaker',focus:'An extended academic talk or lecture.'}
  ];
  const ACCENTS = ['British','Australian','New Zealand','North American','International / mixed','Unknown / not labelled'];
  const LEVELS = ['A2','B1','B1+','B2','C1','Native / natural','Unknown'];
  const TYPES = ['Multiple choice','Matching','Form / note / table completion','Map / plan / diagram labelling','Sentence completion','Short answer','Mixed / custom'];
  const defaults = () => ({
    schemaVersion:1, activeItemId:'builtin-day-01', activeTab:'library', items:[], attempts:[], dictations:[], errors:[], shadows:[],
    preferences:{transcriptHidden:true,playbackRate:1}, createdAt:now(), updatedAt:now()
  });
  let state = loadState();
  let overlay = null, lastTrigger = null, openState = false;
  let dbPromise = null, objectUrls = new Map(), activeAudioId = '', loopCue = null, activeCueIndex = -1;
  let pendingRecorder = null, pendingStream = null, pendingShadowChunks = [], pendingShadowMeta = null;
  let examState = {enabled:false,started:false,locked:false};
  let toastTimer = 0;

  function safeState(saved) {
    const base = defaults();
    const out = Object.assign(base, saved || {});
    out.schemaVersion = 1;
    out.items = Array.isArray(out.items) ? out.items.filter(x => x && typeof x.id === 'string' && typeof x.blobId === 'string').slice(-MAX_ITEMS) : [];
    out.attempts = Array.isArray(out.attempts) ? out.attempts.slice(-500) : [];
    out.dictations = Array.isArray(out.dictations) ? out.dictations.slice(-500) : [];
    out.errors = Array.isArray(out.errors) ? out.errors.slice(-500) : [];
    out.shadows = Array.isArray(out.shadows) ? out.shadows.slice(-200) : [];
    out.preferences = Object.assign(base.preferences, out.preferences || {});
    out.preferences.playbackRate = [0.65,0.75,0.85,0.9,1,1.1,1.2,1.25,1.5].includes(Number(out.preferences.playbackRate)) ? Number(out.preferences.playbackRate) : 1;
    if (!out.items.some(x => x.id === out.activeItemId) && !/^builtin-day-\d{2}$/.test(String(out.activeItemId || ''))) out.activeItemId = out.items[0]?.id || 'builtin-day-01';
    return out;
  }
  function loadState() {
    try {
      const saved = API?.getExtensionState?.(EXTENSION);
      return safeState(saved && typeof saved === 'object' ? saved : null);
    } catch (error) { console.warn('Stage 60 state read:', error); return defaults(); }
  }
  function save() {
    state.updatedAt = now();
    try {
      if (!API?.setExtensionState) throw new Error('Advanced Studio extension storage is unavailable.');
      API.setExtensionState(EXTENSION, state);
      return true;
    } catch (error) {
      notify(`Saqlash amalga oshmadi: ${error.message || error}. Storage va backup holatini tekshir.`);
      return false;
    }
  }
  function notify(message) {
    let node = $('#s60-toast');
    if (!node) { node = document.createElement('div'); node.id = 's60-toast'; node.className = 's60-toast'; node.setAttribute('role','status'); node.setAttribute('aria-live','polite'); document.body.appendChild(node); }
    node.textContent = message; node.classList.add('show'); global.clearTimeout(toastTimer); toastTimer = global.setTimeout(() => node.classList.remove('show'), 4200);
  }
  function getDB() {
    if (!global.indexedDB) return Promise.reject(new Error('IndexedDB bu brauzerda mavjud emas.'));
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve,reject) => {
      const req = indexedDB.open(STORE_NAME, 1);
      req.onupgradeneeded = () => { const db = req.result; if (!db.objectStoreNames.contains(OBJECT_STORE)) db.createObjectStore(OBJECT_STORE,{keyPath:'id'}); };
      req.onsuccess = () => { const db = req.result; if (!db.objectStoreNames.contains(OBJECT_STORE)) { db.close(); reject(new Error('Stage 55 bilan umumiy audio store topilmadi.')); return; } db.onversionchange = () => { db.close(); dbPromise = null; }; resolve(db); };
      req.onerror = () => { dbPromise = null; reject(req.error || new Error('Audio database ochilmadi.')); };
      req.onblocked = () => { dbPromise = null; reject(new Error('Audio database boshqa tabda band. Boshqa IELTS Boost oynalarini yoping.')); };
    });
    return dbPromise;
  }
  async function getAllRows() {
    const db = await getDB();
    return new Promise((resolve,reject) => { const tx=db.transaction(OBJECT_STORE,'readonly'); const req=tx.objectStore(OBJECT_STORE).getAll(); req.onsuccess=()=>resolve(req.result||[]); req.onerror=()=>reject(req.error||new Error('Audio yozuvlari o‘qilmadi.')); tx.onerror=()=>reject(tx.error); });
  }
  async function getBlob(id) {
    const db = await getDB();
    return new Promise((resolve,reject) => { const req=db.transaction(OBJECT_STORE,'readonly').objectStore(OBJECT_STORE).get(id); req.onsuccess=()=>resolve(req.result?.blob instanceof Blob ? req.result.blob : null); req.onerror=()=>reject(req.error||new Error('Audio blob topilmadi.')); });
  }
  async function putBlob(id, blob) {
    const db = await getDB();
    return new Promise((resolve,reject) => {
      const tx=db.transaction(OBJECT_STORE,'readwrite');
      tx.objectStore(OBJECT_STORE).put({id,blob,updatedAt:now()});
      tx.oncomplete=()=>resolve(true); tx.onerror=()=>reject(tx.error||new Error('Audio yozilmadi.')); tx.onabort=()=>reject(tx.error||new Error('Audio yozish bekor qilindi.'));
    });
  }
  async function deleteBlob(id) {
    const db=await getDB();
    return new Promise((resolve,reject)=>{const tx=db.transaction(OBJECT_STORE,'readwrite');tx.objectStore(OBJECT_STORE).delete(id);tx.oncomplete=()=>resolve(true);tx.onerror=()=>reject(tx.error||new Error('Audio o‘chirilmadi.'));});
  }
  async function storageCheck(incomingBytes) {
    if (incomingBytes > MAX_FILE_BYTES) throw new Error(`Bitta audio fayl ${bytesLabel(MAX_FILE_BYTES)} limitidan oshmasin.`);
    const rows = await getAllRows();
    const current = rows.reduce((sum,row)=>sum+(row?.blob instanceof Blob?row.blob.size:0),0);
    if (current + incomingBytes > MAX_TOTAL_AUDIO_BYTES) throw new Error(`Umumiy audio ombori ${bytesLabel(MAX_TOTAL_AUDIO_BYTES)} limitiga yaqin. Avval keraksiz kliplarni eksport qiling yoki o‘chiring. Full backup limiti 200 MB.`);
    const own = state.items.reduce((sum,row)=>sum+(Number(row.size)||0),0) + state.shadows.reduce((sum,row)=>sum+(Number(row.size)||0),0);
    if (own + incomingBytes > MAX_STAGE60_AUDIO_BYTES) throw new Error(`Stage 60 audio kutubxonasi ${bytesLabel(MAX_STAGE60_AUDIO_BYTES)} chegarasidan oshmaydi.`);
    try { const estimate=await navigator.storage?.estimate?.(); if (estimate?.quota && estimate?.usage && estimate.usage + incomingBytes > estimate.quota * .92) throw new Error('Qurilma storage quota’si deyarli to‘lgan. Keraksiz fayllarni olib tashlang.'); } catch (error) { if (/quota/i.test(error.message)) throw error; }
  }
  function parseTimestamp(value) {
    const s=String(value||'').trim().replace(',','.');
    const m=s.match(/^(?:(\d{1,2}):)?(\d{2}):(\d{2})(?:\.(\d{1,3}))?$/);
    if(!m)return null;
    return (Number(m[1]||0)*3600)+(Number(m[2])*60)+Number(m[3])+Number(('0.'+(m[4]||'0')).slice(0,5));
  }
  function parseTranscript(raw, filename='transcript.txt') {
    const text=String(raw||'').replace(/^\uFEFF/,'').replace(/\r/g,'').trim();
    if(text.length>MAX_TRANSCRIPT_CHARS)throw new Error(`Transcript ${bytesLabel(text.length)} chegarasidan uzun (limit ${bytesLabel(MAX_TRANSCRIPT_CHARS)}).`);
    const ext=String(filename).split('.').pop().toLowerCase();
    if(ext==='json'){
      let data;try{data=JSON.parse(text);}catch{throw new Error('Transcript JSON sintaksisi noto‘g‘ri.');}
      const rows=Array.isArray(data)?data:(Array.isArray(data.segments)?data.segments:null);
      if(!rows)throw new Error('JSON ichida segments array bo‘lishi kerak.');
      const segments=rows.map((x,i)=>({start:Number(x.start??x.startTime),end:Number(x.end??x.endTime),text:String(x.text??x.caption??'').trim()})).filter(x=>Number.isFinite(x.start)&&Number.isFinite(x.end)&&x.start>=0&&x.end>x.start&&x.text);
      if(segments.length>MAX_SEGMENTS)throw new Error(`Segmentlar ${MAX_SEGMENTS} tadan ko‘p bo‘lmasin.`);
      if(!segments.length)throw new Error('JSON’da start, end va text maydonlari bilan kamida bitta valid segment bo‘lishi kerak.');
      return {format:'json-timed',text:segments.map(x=>x.text).join('\n'),segments};
    }
    if(ext==='vtt'||ext==='srt'){
      const lines=text.split('\n'),segments=[];let i=0;
      while(i<lines.length){
        const line=lines[i].trim();
        const match=line.match(/(?:(\d{1,2}:)?\d{2}:\d{2}[,.]\d{1,3})\s*-->\s*((?:\d{1,2}:)?\d{2}:\d{2}[,.]\d{1,3})/);
        if(match){const start=parseTimestamp(match[0].split('-->')[0]),end=parseTimestamp(match[2]);i++;const body=[];while(i<lines.length&&lines[i].trim()&&!/^NOTE\b/i.test(lines[i].trim()))body.push(lines[i++].trim());if(Number.isFinite(start)&&Number.isFinite(end)&&end>start&&body.length)segments.push({start,end,text:body.join(' ')});}
        i++;
      }
      if(segments.length){if(segments.length>MAX_SEGMENTS)throw new Error(`Segmentlar ${MAX_SEGMENTS} tadan ko‘p bo‘lmasin.`);return {format:ext+'-timed',text:segments.map(x=>x.text).join('\n'),segments};}
    }
    return {format:'plain-text',text,segments:[]};
  }
  function wer(reference,hypothesis) {
    const a=wordTokens(reference),b=wordTokens(hypothesis); if(!a.length)return {referenceWords:0,hypothesisWords:b.length,edits:b.length,rate:null,accuracy:null};
    let prev=Array.from({length:b.length+1},(_,i)=>i);
    for(let i=1;i<=a.length;i++){const curr=[i];for(let j=1;j<=b.length;j++)curr[j]=Math.min(curr[j-1]+1,prev[j]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));prev=curr;}
    const edits=prev[b.length],rate=edits/a.length;
    return {referenceWords:a.length,hypothesisWords:b.length,edits,rate:Number(rate.toFixed(4)),accuracy:Number(Math.max(0,1-rate).toFixed(4))};
  }
  function timedSegments(item) { return Array.isArray(item?.segments)?item.segments.filter(x=>Number.isFinite(Number(x.start))&&Number.isFinite(Number(x.end))&&Number(x.end)>Number(x.start)&&String(x.text||'').trim()):[]; }
  let builtInCache = null;
  function builtInSummaries() {
    const loader = global.IELTSBoostStage96Data;
    if (loader?.getDaySummaries) return loader.getDaySummaries();
    const node = $('#appData');
    try { return JSON.parse(node?.textContent || '{}').stage96Index?.daySummaries || []; } catch (_) { return []; }
  }
  function itemFromDay(dayData) {
    const day = dayData?.core;
    if (!day) return null;
    const listen = day.listening || {};
    const sourceQuestions = Array.isArray(listen.questions) ? listen.questions : [];
    const questionChoices = sourceQuestions.map(q => Array.isArray(q.options) ? q.options.map(String) : []);
    const quizKeys = sourceQuestions.map(q => {
      const options = Array.isArray(q.options) ? q.options : [];
      const answer = q.answer;
      if (Number.isInteger(answer) && answer >= 0 && answer < options.length) return String(options[answer]);
      return String(answer ?? '').trim();
    });
    const dayNo = Number(day.day || dayData.day);
    return {
      id: `builtin-day-${String(dayNo).padStart(2,'0')}`, builtin: true,
      title: String(listen.title || `Daily Listening · Day ${dayNo}`),
      audioUrl: String(listen.audio_asset || `./audio/listening-day-${String(dayNo).padStart(2,'0')}.mp3`),
      part: '0', level: 'B1–B2 practice', accent: listen.audio_gender_profiles ? `British English · ${listen.audio_gender_profiles.Host} Host / ${listen.audio_gender_profiles.Guest} Guest` : 'Synthetic voice · profile not verified',
      taskType: String(listen.format || 'Daily IELTS Boost practice').replace(/_/g,' '),
      sourceName: 'IELTS Boost original daily practice', sourceUrl: '',
      transcript: String(listen.script || ''), transcriptFormat: 'plain-text', segments: [],
      questions: sourceQuestions.map(q => String(q.question || q.prompt || 'Listening question')),
      questionChoices, questionExplanations: sourceQuestions.map(q => String(q.explanation || '')),
      questionEvidence: sourceQuestions.map(q => String(q.evidence || '')),
      quizKeys, answerKeyChecked: sourceQuestions.length > 0 && quizKeys.every(Boolean),
      sourceNote: String(listen.source_note || listen.audio_provenance || 'Original IELTS Boost scripted practice; synthetic voice, not official IELTS audio.'),
      day: dayNo, size: 0, mime: 'audio/mpeg'
    };
  }
  function builtInItems() {
    if (builtInCache) return builtInCache;
    const loader = global.IELTSBoostStage96Data;
    builtInCache = builtInSummaries().map(summary => {
      const loaded = loader?.getDayPayload?.(summary.day);
      if (loaded) return itemFromDay(loaded);
      const dayNo = Number(summary.day);
      return {
        id: `builtin-day-${String(dayNo).padStart(2,'0')}`, builtin: true,
        title: String(summary.listening_title || `Daily Listening · Day ${dayNo}`),
        audioUrl: String(summary.audio_asset || summary.audio_url || `./audio/listening-day-${String(dayNo).padStart(2,'0')}.mp3`),
        part: '0', level: 'B1–B2 practice', accent: 'Synthetic voice · profile not yet loaded',
        taskType: 'Daily IELTS Boost practice', sourceName: 'IELTS Boost original daily practice', sourceUrl: '',
        transcript: '', transcriptFormat: 'plain-text', segments: [], questions: Array.from({length:Number(summary.listening_question_count)||5},()=>''),
        questionChoices: [], questionExplanations: [], questionEvidence: [], quizKeys: [], answerKeyChecked: false,
        sourceNote: 'Day-specific transcript and quiz load only when this day is opened.',
        day: dayNo, size: 0, mime: 'audio/mpeg', lazy: true
      };
    }).filter(Boolean);
    return builtInCache;
  }
  async function ensureBuiltInItem(dayNo) {
    const loader = global.IELTSBoostStage96Data;
    if (!loader?.ensureDay) throw new Error('Stage 96 day loader unavailable; refresh the app and retry.');
    const payload = await loader.ensureDay(dayNo);
    const full = itemFromDay(payload);
    if (!full || !full.transcript || !full.audioUrl) throw new Error(`Day ${dayNo}: daily listening data incomplete.`);
    const current = builtInItems();
    const index = current.findIndex(x => x.day === Number(dayNo));
    if (index >= 0) current[index] = full; else current.push(full);
    return full;
  }
  async function hydrateActiveBuiltin() {
    const id = String(state.activeItemId || '');
    const match = /^builtin-day-(\d{2})$/.exec(id);
    if (!match) return activeItem();
    const current = builtInItems().find(x => x.id === id);
    if (current && !current.lazy) return current;
    return ensureBuiltInItem(Number(match[1]));
  }
  function allItems() { return [...builtInItems(), ...state.items]; }
  function activeItem() { const items=allItems(); return items.find(x=>x.id===state.activeItemId)||state.items[0]||items[0]||null; }
  function partInfo(id) { return String(id)==='0' ? {id:'0',label:'Daily practice',kind:'In-app listening practice',speakers:'Varies',focus:'Original IELTS Boost daily practice.'} : PARTS.find(x=>x.id===String(id))||PARTS[0]; }
  function close() {
    if(!overlay||!openState)return;
    stopShadowRecorder(true);openState=false;overlay.hidden=true;document.body.classList.remove('s60-open');
    const focus=lastTrigger?.isConnected?lastTrigger:$('[data-s60-open]');if(focus)focus.focus();
  }
  function createOverlay() {
    if(overlay)return overlay;
    overlay=document.createElement('div');overlay.id='s60-overlay';overlay.className='s60-overlay';overlay.hidden=true;overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-label','IELTS Boost Stage 60 Real Listening and Resource Hub');
    document.body.appendChild(overlay);return overlay;
  }
  function open(trigger) {
    if(trigger?.matches?.('[data-s60-open]'))lastTrigger=trigger;
    const node=createOverlay();openState=true;node.hidden=false;document.body.classList.add('s60-open');
    render();$('[data-s60-close]',node)?.focus();
    if(state.activeTab!=='library')hydrateActiveBuiltin().then(()=>{if(openState){render();loadActiveAudio().catch(e=>notify(e.message));}}).catch(e=>notify(e.message));
  }
  async function setTab(tab) {
    if(!['library','player','dictation','shadowing','insights','resources'].includes(tab))return;
    state.activeTab=tab;save();
    if(tab==='player'||tab==='dictation'||tab==='shadowing'){try{await hydrateActiveBuiltin();}catch(e){notify(e.message);}}
    render();
    if(tab==='player'||tab==='dictation'||tab==='shadowing')loadActiveAudio().catch(e=>notify(e.message));
  }
  function selectedPartLabel(item) { return item ? `${partInfo(item.part).label} · ${partInfo(item.part).kind}` : 'Part tanlanmagan'; }
  function shell() {
    const item=activeItem();
    return `<div class="s60-shell"><header class="s60-head"><div><span class="s60-eyebrow">IELTS BOOST · STAGE 60 · REAL LISTENING</span><h1>Listening Intelligence Hub</h1><p>Natural audio · synced transcript · dictation · shadowing · evidence-based error repair</p></div><button type="button" class="s60-close" data-s60-close aria-label="Listening Hub’ni yopish">×</button></header>
      <nav class="s60-tabs" aria-label="Listening Hub sections">${[['library','▣','Audio library'],['player','♫','Player & test'],['dictation','Aa','Dictation'],['shadowing','◉','Shadowing'],['insights','⌁','Error intelligence'],['resources','↗','Resources']].map(([id,ic,label])=>`<button type="button" role="tab" aria-selected="${state.activeTab===id?'true':'false'}" class="${state.activeTab===id?'active':''}" data-s60-tab="${id}"><span>${ic}</span>${label}</button>`).join('')}</nav>
      <main class="s60-main" id="s60-tabpanel" role="tabpanel">${view()}</main>
      <footer class="s60-foot"><span>${state.items.length} audio · ${state.attempts.length} quiz attempts · ${state.errors.length} listening errors</span><span>Local-only · Full-device backup includes imported audio in Stage 55 IndexedDB store</span></footer></div>`;
  }
  function view() {
    const views={library:libraryView,player:playerView,dictation:dictationView,shadowing:shadowingView,insights:insightsView,resources:resourcesView};
    return (views[state.activeTab]||libraryView)();
  }
  function libraryView() {
    const total=state.items.reduce((sum,x)=>sum+(Number(x.size)||0),0);
    return `<section class="s60-hero"><div><span class="s60-kicker">NATURAL SPEECH TRAINING</span><h2>Tabiiy inglizcha audioni o‘zingning IELTS mashqingga aylantir.</h2><p>O‘zingga tegishli yoki ishlatishga ruxsating bor MP3/WAV/M4A/OGG/WEBM faylni import qil. VTT/SRT/JSON transcriptni sinxronla; har bir audio uchun quiz, dictation va shadowing urinishlarini saqla.</p><div class="s60-metrics"><div><b>${state.items.length}</b><span>Audio resources</span></div><div><b>${bytesLabel(total)}</b><span>Stage 60 audio</span></div><div><b>${state.attempts.length}</b><span>Quiz attempts</span></div><div><b>${state.shadows.length}</b><span>Shadow clips</span></div></div></div><div class="s60-hero-side"><b>IELTS Listening map</b>${PARTS.map(p=>`<div class="s60-part-mini"><span>${p.label}</span><b>${p.kind}</b><small>${p.speakers}</small></div>`).join('')}<small>4 parts × 10 questions · 40 questions · recordings heard once in the official test.</small></div></section>
      <div class="s60-callout"><b>Audio source honesty:</b> Stage 57/59’dagi 84 synthetic practice MP3 fayl saqlanadi va qo‘shimcha mashq uchun foydali. Ular tabiiy speaker, real accent yoki rasmiy IELTS recording o‘rnini bosmaydi. Natural audio uchun pastdagi manbalarni och yoki ruxsatli audio import qil.</div>
      <section class="s60-card s60-builtin-library"><div class="s60-title"><div><span class="s60-kicker">ALREADY INCLUDED · 84 ORIGINAL DAYS</span><h2>Daily Listening practice bank</h2><p>84 ta mavjud MP3, original script va har kuni uchun 5 ta quiz savoli shu yerda. Ovozi synthetic; Part 1–4 rasmiy audio deb talqin qilinmaydi.</p></div><span class="s60-chip">84 × 5 questions</span></div><details><summary>84 kunlik audio bankni ochish</summary><div class="s60-library-list">${builtInItems().map(item=>`<article class="s60-resource-item"><div class="s60-resource-top"><div><b>Day ${item.day} · ${esc(item.title)}</b><p>Original script · Synthetic practice voice · ${item.questions.length} questions · Male + female synthetic British English</p><small>${esc(item.taskType)} · ${esc(item.sourceNote)}</small></div><span class="s60-badge">${item.questions.length} Q</span></div><div class="s60-actions"><button type="button" class="s60-btn primary small" data-s60-builtin="${esc(item.id)}">Open daily audio</button><button type="button" class="s60-btn small" data-s60-tab="dictation" data-s60-builtin-tab="1">Dictation Lab</button></div></article>`).join('')}</div></details></section>
      <section class="s60-grid two"><article class="s60-card"><div class="s60-title"><div><span class="s60-kicker">IMPORT YOUR RESOURCE</span><h2>Audio + transcript + task pack</h2></div><span class="s60-chip">Offline after import</span></div>
        <form id="s60-import-form" class="s60-form">
          <label>Audio title<input class="s60-input" name="title" required maxlength="100" placeholder="Example: University library orientation"></label>
          <div class="s60-row"><label>IELTS part<select class="s60-input" name="part">${PARTS.map(p=>`<option value="${p.id}">${p.label} · ${p.kind}</option>`).join('')}<option value="0">General / not IELTS</option></select></label><label>Level<select class="s60-input" name="level">${LEVELS.map(x=>`<option>${x}</option>`).join('')}</select></label></div>
          <div class="s60-row"><label>Accent (only when known)<select class="s60-input" name="accent">${ACCENTS.map(x=>`<option>${x}</option>`).join('')}</select></label><label>Question type<select class="s60-input" name="taskType">${TYPES.map(x=>`<option>${x}</option>`).join('')}</select></label></div>
          <label>Audio file<input class="s60-input" type="file" name="audio" accept="audio/*,.mp3,.wav,.m4a,.aac,.ogg,.oga,.opus,.webm,.flac" required><small>Max 60 MB per file. Supported playback depends on the browser/codec.</small></label>
          <label>Transcript file (optional)<input class="s60-input" type="file" name="transcriptFile" accept=".txt,.vtt,.srt,.json,text/plain,text/vtt,application/json"><small>Timed VTT/SRT/JSON cues can sync to playback. Plain text is also supported.</small></label>
          <label>Or paste transcript<textarea class="s60-textarea" name="transcriptText" rows="4" maxlength="220000" placeholder="Paste your permitted transcript here…"></textarea></label>
          <div class="s60-row"><label>Source / author / publisher<input class="s60-input" name="sourceName" maxlength="120" placeholder="British Council / own recording / other"></label><label>Source URL (optional)<input class="s60-input" name="sourceUrl" type="url" maxlength="500" placeholder="https://…"></label></div>
          <label>Usage basis<select class="s60-input" name="usage"><option value="own">My own recording / I have permission</option><option value="cc0">CC0 / public-domain resource (checked)</option><option value="open">Open licence (terms checked)</option><option value="personal">Personal study copy / source terms checked</option></select></label>
          <div class="s60-divider"></div><b>Optional: build a mini Listening quiz</b><p class="s60-muted">Savol promptlari va answer key’ni bir xil tartibda, har qatorda bittadan kiriting. Variantlar double-pipe (ikki vertikal chiziq) bilan yoziladi. 1–40 savol. Javoblar Stage 59 raw-mark engine orqali tekshiriladi.</p>
          <label>Question prompts<textarea class="s60-textarea" name="questions" rows="3" placeholder="1. What is the registration fee?\n2. Which day is the tour?" maxlength="12000"></textarea></label>
          <label>Answer key<textarea class="s60-textarea" name="answerKey" rows="3" placeholder="£25\nThursday" maxlength="6000"></textarea></label>
          <label class="s60-check"><input type="checkbox" name="answerKeySource"> <span>Answer key is checked against the source material (I have verified it).</span></label>
          <label class="s60-check"><input type="checkbox" name="rights" required> <span>I have the right to use this audio/transcript in this private learning library, and it does not contain someone else’s private or sensitive information.</span></label>
          <button class="s60-btn primary" type="submit">Import to my Listening Library</button><p id="s60-import-status" class="s60-status" role="status" aria-live="polite">Audio fayl IndexedDB’da, transcript va metama’lumot backup qilinadigan Stage 55 local state’da saqlanadi.</p>
        </form></article>
        <article class="s60-card"><div class="s60-title"><div><span class="s60-kicker">YOUR LIBRARY</span><h2>Saved audio resources</h2></div><button type="button" class="s60-btn small" data-s60-action="refresh-library">Refresh</button></div>
          ${state.items.length?`<div class="s60-library-list">${state.items.slice().sort((a,b)=>String(b.createdAt).localeCompare(String(a.createdAt))).map(item=>`<article class="s60-resource-item"><div class="s60-resource-top"><div><b>${esc(item.title)}</b><p>${esc(selectedPartLabel(item))} · ${esc(item.accent||'Unknown')} · ${esc(item.level||'Unknown')}</p><small>${esc(item.sourceName||'Source not recorded')} · ${bytesLabel(item.size||0)} · ${item.segments?.length||0} timed cues</small></div><span class="s60-badge">${item.quizKeys?.length||0} Q</span></div><div class="s60-actions"><button type="button" class="s60-btn primary small" data-s60-item="${esc(item.id)}">Open player</button><button type="button" class="s60-btn small" data-s60-export="${esc(item.id)}">Export audio</button><button type="button" class="s60-btn danger small" data-s60-delete="${esc(item.id)}">Delete</button></div></article>`).join('')}</div>`:'<div class="s60-empty">Hali audio import qilinmagan.<br>Ruxsatli MP3/WAV audio faylni chap tomondagi formadan qo‘sh.</div>'}
          <div class="s60-storage-note"><b>Storage:</b> Stage 60 audio limit ${bytesLabel(MAX_STAGE60_AUDIO_BYTES)}; total IndexedDB audio limit ${bytesLabel(MAX_TOTAL_AUDIO_BYTES)}. Full backup manager limit 200 MB. Backupni muntazam eksport qilib xavfsiz joyda saqla.</div>
        </article></section>`;
  }
  function playerView() {
    const item=activeItem();
    if(!item)return `<section class="s60-empty"><h2>Player bo‘sh</h2><p>Daily Listening bankdan track tanlang yoki ruxsatli audio import qiling.</p><button class="s60-btn primary" data-s60-tab="library">Open audio library</button></section>`;
    const cues=timedSegments(item),questions=Array.isArray(item.questions)?item.questions:[];
    return `<section class="s60-section-head"><div><span class="s60-kicker">LISTENING PLAYER</span><h2>${esc(item.title)}</h2><p>${esc(selectedPartLabel(item))} · ${esc(item.accent)} · ${esc(item.level)}</p></div><select class="s60-input s60-select" id="s60-active-item" aria-label="Choose audio">${allItems().map(x=>`<option value="${esc(x.id)}" ${x.id===item.id?'selected':''}>${esc(x.title)}</option>`).join('')}</select></section>
      <section class="s60-card s60-player-card"><div class="s60-player-art"><span>♫</span><b>${esc(partInfo(item.part).label||'General')}</b><small>${esc(item.taskType||'Listening practice')}</small></div><div class="s60-player-main"><div class="s60-player-controls"><button type="button" class="s60-btn primary" data-s60-action="play-toggle" id="s60-play">▶ Play</button><button type="button" class="s60-btn" data-s60-action="repeat-cue" id="s60-loop" ${cues.length?'':'disabled'}>↻ Repeat cue</button><label class="s60-speed">Speed<select class="s60-input" id="s60-speed" ${examState.enabled?'disabled':''}>${[0.65,0.75,0.85,0.9,1,1.1,1.2,1.25,1.5].map(x=>`<option value="${x}" ${Number(state.preferences.playbackRate)===x?'selected':''}>${x}×</option>`).join('')}</select></label></div>
        <audio id="s60-audio" preload="metadata" playsinline></audio><div class="s60-progress-row"><progress id="s60-progress" max="100" value="0"></progress><span id="s60-time">0:00 / --:--</span></div>
        <div class="s60-player-bottom"><label class="s60-check"><input type="checkbox" id="s60-exam-mode" ${examState.enabled?'checked':''}> <span>Strict one-play mode (no seeking or replay)</span></label><span id="s60-audio-status" class="s60-status" role="status" aria-live="polite">${examState.locked?'Exam playback completed. Switch to practice mode to replay.':'Audio loading…'}</span></div>
      </div></section>
      <section class="s60-grid two"><article class="s60-card"><div class="s60-title"><div><span class="s60-kicker">TRANSCRIPT CONTROL</span><h3>Synced transcript</h3></div><button type="button" class="s60-btn small" data-s60-action="toggle-transcript" id="s60-transcript-toggle">${state.preferences.transcriptHidden?'Reveal transcript':'Hide transcript'}</button></div>
        <p class="s60-muted">Timed cues audio vaqtiga bog‘lanadi. Har qatorni bosib o‘sha joydan tinglash mumkin (exam mode’da seeking o‘chiriladi).</p>
        <div id="s60-transcript-box" class="s60-transcript ${state.preferences.transcriptHidden?'is-hidden':''}">${cues.length?cues.map((cue,i)=>`<button type="button" class="s60-cue" data-s60-cue="${i}"><time>${fmtTime(cue.start)}</time><span>${esc(cue.text)}</span></button>`).join(''):`<p>${esc(item.transcript||'No transcript imported for this audio.')}</p>`}</div>
        <p class="s60-storage-note">${cues.length?`${cues.length} timed cues imported · click a cue to jump to its timestamp`:'Plain transcript only or not imported. You can still use full-clip dictation.'}</p>
      </article>
      <article class="s60-card"><div class="s60-title"><div><span class="s60-kicker">QUESTION SET</span><h3>${questions.length?`${questions.length} questions`:'No question set attached'}</h3></div><span class="s60-chip">${esc(item.taskType||'Custom')}</span></div>
        ${questions.length?`<form id="s60-quiz-form" class="s60-quiz">${questions.map((q,i)=>{const options=item.questionChoices?.[i]||[];return `<label class="s60-question"><b>${i+1}. ${esc(q)}</b>${options.length?`<select class="s60-input" name="answer-${i}"><option value="">Choose an answer…</option>${options.map((v,j)=>`<option value="${esc(v)}">${String.fromCharCode(65+j)} · ${esc(v)}</option>`).join('')}</select>`:`<input class="s60-input" name="answer-${i}" autocomplete="off" placeholder="Your answer…">`}</label>`;}).join('')}<button class="s60-btn primary" type="submit">Check answers with Stage 59</button><div id="s60-quiz-result" class="s60-quiz-result" aria-live="polite"></div><small>Raw marks and accuracy only. This is not an IELTS band prediction. Answer-key source: ${item.answerKeyChecked?'bundled source key / marked checked':'not independently verified'}.</small></form>`:'<div class="s60-empty compact">Add prompts + answer key when you import audio to enable automatic raw scoring.</div>'}
      </article></section>`;
  }
  function dictationView() {
    const item=activeItem(); if(!item)return `<div class="s60-empty">Audio import qiling, keyin Dictation Lab’ni oching.</div>`;
    const cues=timedSegments(item);
    return `<section class="s60-section-head"><div><span class="s60-kicker">ACTIVE LISTENING · DICTATION</span><h2>Listen → write → compare</h2><p>Transcript javob yozilmaguncha yashiriladi. Natija Word Error Rate (WER) va token farqi bilan ko‘rsatiladi, IELTS bandi emas.</p></div><select class="s60-input s60-select" id="s60-dictation-cue"><option value="-1">Full transcript / whole clip</option>${cues.map((c,i)=>`<option value="${i}">Cue ${i+1} · ${fmtTime(c.start)}</option>`).join('')}</select></section>
      <section class="s60-grid two"><article class="s60-card"><h3>1. Listen carefully</h3><p class="s60-muted">Current resource: ${esc(item.title)}</p><button class="s60-btn primary" data-s60-action="dictation-play">▶ Play selected segment</button><div class="s60-mini-progress" id="s60-dictation-status">Audio tayyorlanmoqda…</div><label class="s60-label" for="s60-dictation-answer">2. Write exactly what you hear</label><textarea class="s60-textarea" id="s60-dictation-answer" rows="7" placeholder="Write the words you heard. Keep spelling and word endings accurate."></textarea><div class="s60-actions"><button class="s60-btn primary" data-s60-action="dictation-check">Compare with transcript</button><button class="s60-btn" data-s60-action="dictation-reveal">Reveal reference</button></div></article><article class="s60-card"><h3>3. Diagnose the gap</h3><div id="s60-dictation-result" class="s60-result-placeholder">Comparison natijasi shu yerda paydo bo‘ladi.</div><div id="s60-dictation-reference" class="s60-reference" hidden></div><div class="s60-divider"></div><label>Asosiy xato turi<select class="s60-input" id="s60-dictation-error">${ERROR_TYPES.map(([id,label])=>`<option value="${id}">${label}</option>`).join('')}</select></label><label>Repair strategy<textarea class="s60-textarea" rows="3" id="s60-dictation-repair" placeholder="Masalan: plural endings'ni eshitganda signal so‘z va noun ending’ga e’tibor qilaman."></textarea></label><button class="s60-btn" data-s60-action="dictation-save-error">Save error pattern</button></article></section>`;
  }
  function shadowingView() {
    const item=activeItem();if(!item)return `<div class="s60-empty">Audio import qiling, keyin Shadowing Lab’ni oching.</div>`;
    const cues=timedSegments(item);
    return `<section class="s60-section-head"><div><span class="s60-kicker">SPEECH RHYTHM · SHADOWING</span><h2>Listen, imitate, replay</h2><p>Original gapni tingla, ritm va chunking’ga e’tibor ber, so‘ng o‘zingni yozib solishtir. Bu avtomatik pronunciation score emas.</p></div></section>
      <section class="s60-grid two"><article class="s60-card"><h3>Source audio</h3><label>Segment<select class="s60-input" id="s60-shadow-cue"><option value="-1">Whole clip</option>${cues.map((c,i)=>`<option value="${i}">Cue ${i+1} · ${fmtTime(c.start)} · ${esc(c.text.slice(0,50))}</option>`).join('')}</select></label><button class="s60-btn primary" data-s60-action="shadow-play">▶ Listen to segment</button><div id="s60-shadow-source-status" class="s60-status">Source audio tayyorlanmoqda.</div><div class="s60-callout small">Shadowing checklist: stressed words · thought groups · linking · weak forms · sentence rhythm · intelligibility.</div></article>
      <article class="s60-card"><h3>Record your own attempt</h3><p class="s60-muted">Microphone faqat Record tugmasini bosgandan keyin so‘raladi. Yozuv faqat shu qurilmada saqlanadi; serverga yuborilmaydi.</p><div class="s60-actions"><button class="s60-btn primary" data-s60-action="shadow-record">● Record</button><button class="s60-btn" data-s60-action="shadow-stop" disabled id="s60-shadow-stop">■ Stop & save</button></div><div id="s60-shadow-status" class="s60-status" role="status" aria-live="polite">HTTPS + microphone permission talab qilinadi. Recording ixtiyoriy.</div><audio id="s60-shadow-playback" controls preload="none" class="s60-audio-native"></audio><label>Self-review<textarea id="s60-shadow-note" class="s60-textarea" rows="3" placeholder="Qaysi so‘zlar stressed? Qayerda pause yoki linkingni boshqacha qilding?"></textarea></label></article></section>
      <section class="s60-card"><div class="s60-title"><div><span class="s60-kicker">RECORDING HISTORY</span><h3>My shadowing attempts (${state.shadows.filter(x=>x.itemId===item.id).length})</h3></div></div>${renderShadowHistory(item)}</section>`;
  }
  function renderShadowHistory(item) {
    const rows=state.shadows.filter(x=>x.itemId===item.id).slice().reverse().slice(0,12);
    if(!rows.length)return '<div class="s60-empty compact">Hali recording yo‘q.</div>';
    return rows.map(row=>`<article class="s60-history"><div><b>${new Date(row.createdAt).toLocaleString()}</b><small>${Math.round((row.durationMs||0)/1000)}s · ${bytesLabel(row.size||0)} · ${esc(row.note||'No review note')}</small></div><div class="s60-actions"><button class="s60-btn small" data-s60-shadow-play="${esc(row.id)}">Play</button><button class="s60-btn small" data-s60-shadow-export="${esc(row.id)}">Export</button></div></article>`).join('');
  }
  function insightsView() {
    const counts={}; ERROR_TYPES.forEach(([id,label])=>counts[id]={label,count:0,last:''});
    state.errors.forEach(x=>{if(counts[x.kind]){counts[x.kind].count++;counts[x.kind].last=x.createdAt;}});
    const sorted=Object.entries(counts).sort((a,b)=>b[1].count-a[1].count);
    const top=sorted.find(([,x])=>x.count>0);
    const attempts=state.attempts.slice(-10), dict=state.dictations.slice(-10);
    return `<section class="s60-section-head"><div><span class="s60-kicker">LISTENING ERROR INTELLIGENCE</span><h2>Repeated listening problems → targeted repair</h2><p>Bu dashboard saqlangan quiz/dictation natijalari va o‘quvchi tanlagan xato turlariga asoslanadi; hidden AI diagnosis yoki examiner score emas.</p></div></section>
      <section class="s60-grid four"><article class="s60-stat-card"><b>${state.items.length}</b><span>Audio resources</span></article><article class="s60-stat-card"><b>${state.attempts.length}</b><span>Answer-key attempts</span></article><article class="s60-stat-card"><b>${state.dictations.length}</b><span>Dictation comparisons</span></article><article class="s60-stat-card"><b>${state.errors.length}</b><span>Saved error patterns</span></article></section>
      <section class="s60-grid two"><article class="s60-card"><h3>Most repeated error category</h3>${top?`<div class="s60-focus"><b>${esc(top[1].label)}</b><strong>${top[1].count}</strong><p>Recommended next step: shu xato turini boshqa audio yoki yangi cue bilan qayta sinab ko‘r.</p></div>`:'<div class="s60-empty compact">Xato pattern hali saqlanmagan. Dictation Lab’dan xatoni qayd qil.</div>'}<div class="s60-bars">${sorted.map(([id,x])=>`<div class="s60-bar-row"><span>${esc(x.label)}</span><div><i style="width:${state.errors.length?Math.round(x.count/state.errors.length*100):0}%"></i></div><b>${x.count}</b></div>`).join('')}</div></article>
      <article class="s60-card"><h3>Repair protocol</h3><ol class="s60-steps"><li><b>Notice:</b> transcript va eshitgan javobing orasidagi farqni top.</li><li><b>Classify:</b> paraphrase, distractor, word form, connected speech yoki accent turini tanla.</li><li><b>Repair:</b> bitta amaliy strategiyani yoz.</li><li><b>Transfer:</b> boshqa audio/cue’da qayta sinab ko‘r.</li><li><b>Review:</b> xato takrorlanmadimi, tarixga qayd et.</li></ol><p class="s60-muted">Adaptive 84-kunlik core plan o‘zgarmaydi; Stage 60 o‘z listening repair tarixini saqlaydi.</p></article></section>
      <section class="s60-grid two"><article class="s60-card"><h3>Recent answer-key attempts</h3>${attempts.length?attempts.reverse().map(x=>`<div class="s60-history"><div><b>${esc(x.title)}</b><small>${new Date(x.createdAt).toLocaleString()} · ${x.correctMarks}/${x.totalMarks} marks · ${Number(x.accuracyPct).toFixed(1)}%</small></div><span class="s60-chip">Raw</span></div>`).join(''):'<p class="s60-muted">No quiz attempts yet.</p>'}</article><article class="s60-card"><h3>Recent dictation comparisons</h3>${dict.length?dict.reverse().map(x=>`<div class="s60-history"><div><b>${esc(x.title)}</b><small>${new Date(x.createdAt).toLocaleString()} · ${x.werRate==null?'No reference':(x.werRate*100).toFixed(1)+'% WER'} · ${esc(x.kindLabel)}</small></div><span class="s60-chip">Dictation</span></div>`).join(''):'<p class="s60-muted">No dictations yet.</p>'}</article></section>`;
  }
  function resourcesView() {
    return `<section class="s60-section-head"><div><span class="s60-kicker">CURATED NATURAL LISTENING</span><h2>Real voices and trusted IELTS references</h2><p>External source pages open in a new tab. Audio stays on the provider’s site unless you separately import a file whose use is permitted.</p></div></section>
      <div class="s60-callout"><b>Exam format reference:</b> Listening 4 parts, 10 questions per part (40 total). Recordings are heard once in the official test, and accents may include British, Australian, New Zealand and North American. Use a mix of practice and strict one-play sessions.</div>
      <section class="s60-grid two">${RESOURCES.map(r=>`<article class="s60-resource-card"><span class="s60-kicker">${esc(r.type)}</span><h3>${esc(r.name)}</h3><div class="s60-tags"><span>${esc(r.level)}</span><span>${esc(r.accent)}</span></div><p>${esc(r.detail)}</p><a class="s60-btn link" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">Open source ↗</a></article>`).join('')}</section>
      <section class="s60-card"><h3>How to use an external natural-audio lesson</h3><ol class="s60-steps"><li>Open the provider’s lesson and listen on the original site.</li><li>Use its transcript and exercises there first; note the difficult phrase, accent or paraphrase.</li><li>Download/import a copy only where the provider’s terms allow it, or use your own recording.</li><li>When importing, record the source, licence/usage basis and speaker accent only if the page identifies it.</li><li>For an IELTS-style simulation, create 1–40 original prompts and an answer key on the Audio Library form.</li></ol><p class="s60-muted">Common Voice is for additional speech diversity, not a substitute for full IELTS multi-speaker tasks. Check dataset locale and file size before downloading.</p></section>`;
  }
  function fmtTime(seconds) { const n=Math.max(0,Math.floor(Number(seconds)||0));return `${Math.floor(n/60)}:${String(n%60).padStart(2,'0')}`; }
  function updateAudioUI() {
    const audio=$('#s60-audio');if(!audio)return;
    const progress=$('#s60-progress'),time=$('#s60-time'),play=$('#s60-play');
    if(progress)progress.value=audio.duration?audio.currentTime/audio.duration*100:0;
    if(time)time.textContent=`${fmtTime(audio.currentTime)} / ${fmtTime(audio.duration)}`;
    if(play)play.textContent=audio.paused?'▶ Play':'Ⅱ Pause';
    const cues=timedSegments(activeItem());
    if(cues.length){const index=cues.findIndex(x=>audio.currentTime>=x.start&&audio.currentTime<x.end);if(index!==activeCueIndex){activeCueIndex=index;$$('[data-s60-cue]').forEach((el,i)=>el.classList.toggle('active',i===index));}}
    if(loopCue&&audio.currentTime>=loopCue.end){audio.currentTime=loopCue.start;audio.play().catch(()=>{});}
    if(examState.enabled&&examState.started&&audio.ended){examState.locked=true;setStatus('One-play session completed. To replay, switch to practice mode and start again.');const t=$('#s60-transcript-toggle');if(t)t.disabled=false;}
  }
  function setStatus(text, selector='#s60-audio-status') { const node=$(selector);if(node)node.textContent=text; }
  async function loadActiveAudio() {
    const item=activeItem(),audio=$('#s60-audio');if(!item||!audio)return;
    let url, mime=item.mime||'audio';
    if(item.builtin){url=new URL(item.audioUrl,document.baseURI).href;}
    else {const blob=await getBlob(item.blobId);if(!blob)throw new Error('Audio blob yo‘q. Full-device backup restore qiling yoki audio faylni qayta import qiling.');const old=objectUrls.get('player');if(old)URL.revokeObjectURL(old);url=URL.createObjectURL(blob);objectUrls.set('player',url);mime=blob.type||mime;}
    audio.src=url;audio.playbackRate=examState.enabled?1:Number(state.preferences.playbackRate)||1;
    audio.onloadedmetadata=()=>{updateAudioUI();setStatus(`Ready · ${fmtTime(audio.duration)} · ${mime}${item.builtin?' · bundled synthetic practice':''}`);};
    audio.ontimeupdate=updateAudioUI;
    audio.onended=()=>{updateAudioUI();if(examState.enabled){examState.locked=true;setStatus('One-play completed. Switch off exam mode to replay.');}};
    audio.onerror=()=>setStatus('Browser bu codec’ni playback qila olmayapti. MP3/WAV yoki browser qo‘llaydigan formatdan foydalan.');
  }
  async function playSelected(start=null,end=null) {
    const audio=$('#s60-audio');if(!audio||!audio.src)await loadActiveAudio();
    const el=$('#s60-audio');if(!el)return;
    if(examState.enabled){if(examState.locked){notify('Exam mode: this recording has already played once. Switch to practice mode to replay.');return;}if(!examState.started){el.currentTime=0;examState.started=true;}}
    else if(start!=null)el.currentTime=Math.max(0,Number(start)||0);
    if(end!=null&&end>0)loopCue={start:Number(start)||0,end:Number(end)};else loopCue=null;
    el.playbackRate=examState.enabled?1:Number(state.preferences.playbackRate)||1;
    await el.play();updateAudioUI();
  }
  function getSelectedCue(selector) {
    const item=activeItem(),cues=timedSegments(item),idx=Number($(selector)?.value??-1);
    if(idx>=0&&idx<cues.length)return {cue:cues[idx],index:idx};
    return {cue:null,index:-1};
  }
  function dictationReference() {
    const item=activeItem();if(!item)return '';
    const selected=getSelectedCue('#s60-dictation-cue');return selected.cue?.text||item.transcript||'';
  }
  function renderDictationResult(result) {
    const box=$('#s60-dictation-result');if(!box)return;
    if(!result.referenceWords){box.innerHTML='<p>Reference transcript is empty. Add transcript before comparing.</p>';return;}
    box.innerHTML=`<div class="s60-result-metrics"><div><b>${result.edits}</b><small>Word edits</small></div><div><b>${result.rate==null?'—':(result.rate*100).toFixed(1)+'%'}</b><small>Word Error Rate</small></div><div><b>${result.accuracy==null?'—':(result.accuracy*100).toFixed(1)+'%'}</b><small>Token similarity indicator</small></div></div><p class="s60-muted">WER is an educational text-comparison metric, not IELTS scoring. Punctuation/capitalisation are normalised; it does not assess pronunciation or meaning.</p>`;
  }
  function showDictationReference() {
    const ref=dictationReference(),box=$('#s60-dictation-reference');if(!box)return;
    box.hidden=false;box.textContent=ref||'No transcript available.';
  }
  function saveDictation() {
    const reference=dictationReference(),answer=$('#s60-dictation-answer')?.value||'',item=activeItem();
    if(!item||!reference.trim()||!answer.trim())throw new Error('Audio, reference transcript va o‘zing yozgan javob kerak.');
    const comparison=wer(reference,answer);
    const selected=getSelectedCue('#s60-dictation-cue');
    const row={id:uid('dict'),itemId:item.id,title:item.title,reference,answer,werRate:comparison.rate,edits:comparison.edits,referenceWords:comparison.referenceWords,hypothesisWords:comparison.hypothesisWords,kind:$('#s60-dictation-error')?.value||'other',kindLabel:ERROR_TYPES.find(x=>x[0]===($('#s60-dictation-error')?.value||'other'))?.[1]||'Other',cueIndex:selected.index,createdAt:now()};
    state.dictations.push(row);state.dictations=state.dictations.slice(-500);save();renderDictationResult(comparison);showDictationReference();notify('Dictation comparison saved. Keyingi audio cue’da xatoni transfer qilib ko‘r.');
  }
  function saveErrorFromDictation() {
    const item=activeItem(),dict=state.dictations.slice().reverse().find(x=>x.itemId===item?.id);
    const repair=$('#s60-dictation-repair')?.value.trim()||'';
    if(!item||!dict)throw new Error('Avval dictation comparison bajaring.');
    if(repair.length<12)throw new Error('Repair strategy kamida 12 belgidan iborat bo‘lsin.');
    const kind=$('#s60-dictation-error')?.value||'other';
    state.errors.push({id:uid('err'),itemId:item.id,dictationId:dict.id,kind,kindLabel:ERROR_TYPES.find(x=>x[0]===kind)?.[1]||'Other',heard:dict.answer,reference:dict.reference,repair,createdAt:now(),resolved:false});
    state.errors=state.errors.slice(-500);save();notify('Listening error pattern saved. Boshqa audio’da transfer retest qil.');
  }
  async function saveQuiz(event) {
    event.preventDefault();const item=activeItem();if(!item||!item.quizKeys?.length)throw new Error('This audio has no answer key.');
    const form=$('#s60-quiz-form');const answers=item.quizKeys.map((_,i)=>form.elements[`answer-${i}`]?.value||'');
    if(answers.every(x=>!x.trim()))throw new Error('At least one learner answer is needed.');
    const engine=global.IELTSBoostStage59Scoring;if(!engine?.scoreAnswerKey)throw new Error('Stage 59 scoring engine is not loaded.');
    const raw=engine.scoreAnswerKey({keysText:item.quizKeys.join('\n'),answersText:answers.join('\n')});
    const attempt={id:uid('attempt'),itemId:item.id,title:item.title,day:item.day||null,questionCount:raw.questionCount,correctQuestions:raw.correctQuestions,blankQuestions:raw.blankQuestions,correctMarks:raw.correctMarks,totalMarks:raw.totalMarks,accuracyPct:raw.accuracyPct,source:item.builtin?'IELTS Boost bundled original answer key':(item.answerKeyChecked?'Learner-marked checked source':'Unverified / user supplied'),keySourceVerified:!!item.answerKeyChecked,adaptiveSynced:false,createdAt:now()};
    if(item.builtin||item.answerKeyChecked){
      const studio=global.__IELTS_BOOST_ADVANCED_STUDIO__;
      if(typeof studio?.recordObjectiveAnswerKeyScore==='function'){
        studio.recordObjectiveAnswerKeyScore({type:'listening',promptId:item.id,source:item.title,accuracy:raw.accuracyPct/100,correct:raw.correctMarks,total:raw.totalMarks,correctQuestions:raw.correctQuestions,questionCount:raw.questionCount,verified:true,sourceLabel:item.builtin?'IELTS Boost bundled original script + answer key':'Learner-marked answer key; user confirmed source',format:'stage59-answer-key-v1',stage60AttemptId:attempt.id,day:item.day||null});
        attempt.adaptiveSynced=true;
      }
    }
    state.attempts.push(attempt);state.attempts=state.attempts.slice(-500);save();
    const result=$('#s60-quiz-result');if(result){result.innerHTML=`<div class="s60-result-metrics"><div><b>${raw.correctMarks}/${raw.totalMarks}</b><small>Raw marks</small></div><div><b>${raw.correctQuestions}/${raw.questionCount}</b><small>Correct questions</small></div><div><b>${raw.accuracyPct.toFixed(1)}%</b><small>Accuracy</small></div></div><div class="s60-review-list">${raw.items.map((row,i)=>`<article class="s60-review-row ${row.correct?'is-correct':'is-incorrect'}"><b>Q${i+1} · ${row.correct?'Correct':'Review'}</b><p>Your answer: ${esc(row.response||'Blank')} · Key: ${esc(row.key)}</p>${item.questionExplanations?.[i]?`<small>${esc(item.questionExplanations[i])}</small>`:''}${item.questionEvidence?.[i]?`<small>Evidence: ${esc(item.questionEvidence[i])}</small>`:''}</article>`).join('')}</div><p class="s60-muted">This is a raw practice result, not an IELTS band prediction.</p>`;}
    notify(`Raw result: ${raw.correctMarks}/${raw.totalMarks} marks · ${raw.accuracyPct.toFixed(1)}%. This is not an IELTS band score.`);
  }
  function fileExt(name) { return String(name||'').split('.').pop().toLowerCase(); }
  async function saveImport(event) {
    event.preventDefault();const form=event.target,fd=new FormData(form),audioFile=fd.get('audio'),transcriptFile=fd.get('transcriptFile');
    if(!(audioFile instanceof File)||!audioFile.size)throw new Error('Audio file tanlang.');
    if(fd.get('rights')!=='on')throw new Error('Audio/transcriptdan foydalanish huquqini tasdiqlang.');
    if(audioFile.size>MAX_FILE_BYTES)throw new Error(`Audio fayl ${bytesLabel(MAX_FILE_BYTES)} limitidan oshmasin.`);
    const allowedAudioExt=new Set(['mp3','wav','m4a','aac','ogg','oga','opus','webm','flac']);
    const ext=fileExt(audioFile.name);
    if(!allowedAudioExt.has(ext)|| (audioFile.type && !/^audio\//i.test(audioFile.type) && !(ext==='webm'&&/webm/i.test(audioFile.type))))throw new Error('Fayl audio formatida bo‘lishi kerak. MP3, WAV, M4A, AAC, OGG, OPUS, WEBM yoki FLAC tanla.');
    const title=String(fd.get('title')||'').trim();if(!title)throw new Error('Audio title kiriting.');
    let transcript='';
    if(transcriptFile instanceof File&&transcriptFile.size){if(transcriptFile.size>MAX_TRANSCRIPT_CHARS)throw new Error('Transcript file juda katta.');const parsed=parseTranscript(await transcriptFile.text(),transcriptFile.name);transcript=parsed.text;}
    else if(String(fd.get('transcriptText')||'').trim())transcript=parseTranscript(fd.get('transcriptText'),'transcript.txt').text;
    let segments=[];
    if(transcriptFile instanceof File&&transcriptFile.size){segments=parseTranscript(await transcriptFile.text(),transcriptFile.name).segments;}
    const prompts=String(fd.get('questions')||'').split(/\n/).map(x=>x.trim()).filter(Boolean);
    const keys=String(fd.get('answerKey')||'').split(/\n/).map(x=>x.trim()).filter(Boolean);
    if((prompts.length||keys.length)&&(prompts.length!==keys.length||!prompts.length||prompts.length>MAX_QUESTIONS))throw new Error('Question prompts va answer key qatorlari teng bo‘lsin (1–40).');
    if(prompts.some(x=>x.length>500))throw new Error('Har bir question prompt 500 belgidan oshmasin.');
    if(keys.some(x=>x.length>250||!x))throw new Error('Answer key qatori bo‘sh yoki 250 belgidan uzun.');
    const sourceUrl=String(fd.get('sourceUrl')||'').trim();if(sourceUrl&&!/^https:\/\//i.test(sourceUrl))throw new Error('Source URL HTTPS bo‘lishi kerak.');
    await storageCheck(audioFile.size);
    const id=uid('audio'),blobId=`s60-${id}`;
    const record={id,blobId,title,filename:audioFile.name.slice(0,180),mime:audioFile.type||'application/octet-stream',size:audioFile.size,part:String(fd.get('part')||'0'),level:String(fd.get('level')||'Unknown'),accent:String(fd.get('accent')||'Unknown / not labelled'),taskType:String(fd.get('taskType')||'Mixed / custom'),sourceName:String(fd.get('sourceName')||'').trim().slice(0,120),sourceUrl,usage:String(fd.get('usage')||'own'),transcript,transcriptFormat:segments.length?'timed':'plain-text',segments:segments.slice(0,MAX_SEGMENTS),questions:prompts,quizKeys:keys,answerKeyChecked:fd.get('answerKeySource')==='on',createdAt:now(),lastPlayedAt:null,playCount:0};
    const status=$('#s60-import-status');if(status)status.textContent='Audio storage’ga yozilmoqda…';
    await putBlob(blobId,audioFile);
    state.items.push(record);state.items=state.items.slice(-MAX_ITEMS);state.activeItemId=id;state.activeTab='player';
    if(!save()){await deleteBlob(blobId);state.items=state.items.filter(x=>x.id!==id);throw new Error('Metadata saqlanmadi; audio rollback qilindi. Storage bo‘shating.');}
    form.reset();notify('Audio imported. Player, timed transcript va quiz tayyor.');render();await loadActiveAudio();
  }
  async function checkSourceAudioBatch(files) {
    const selected=Array.from(files||[]);
    if(!selected.length)throw new Error('Avval audio fayllarni tanlang.');
    if(state.items.length+selected.length>MAX_ITEMS)throw new Error(`Audio kutubxonasida maksimal ${MAX_ITEMS} ta fayl saqlanadi. Avval keraksizlarini eksport qiling yoki o‘chiring.`);
    const allowed=new Set(['mp3','wav','m4a','aac','ogg','oga','opus','webm','flac']);
    for(const file of selected){
      if(!(file instanceof Blob)||!Number(file.size))throw new Error('Tanlangan ro‘yxatda bo‘sh yoki yaroqsiz fayl bor.');
      const ext=fileExt(file.name);
      if(!allowed.has(ext)||(file.type&&!/^audio\//i.test(file.type)&&!(ext==='webm'&&/webm/i.test(file.type))))throw new Error(`Audio format qo‘llanmaydi: ${file.name||'unknown'}`);
      if(file.size>MAX_FILE_BYTES)throw new Error(`${file.name} ${bytesLabel(MAX_FILE_BYTES)} limitidan katta.`);
    }
    const incoming=selected.reduce((n,file)=>n+file.size,0),rows=await getAllRows();
    const current=rows.reduce((n,row)=>n+(row?.blob instanceof Blob?row.blob.size:0),0);
    if(current+incoming>MAX_TOTAL_AUDIO_BYTES)throw new Error(`IndexedDB audio omborida joy yetarli emas. Jami limit ${bytesLabel(MAX_TOTAL_AUDIO_BYTES)}.`);
    const own=state.items.reduce((n,row)=>n+(Number(row.size)||0),0)+state.shadows.reduce((n,row)=>n+(Number(row.size)||0),0);
    if(own+incoming>MAX_STAGE60_AUDIO_BYTES)throw new Error(`Stage 60 audio kutubxonasida joy yetarli emas. Limit ${bytesLabel(MAX_STAGE60_AUDIO_BYTES)}.`);
    try{const estimate=await navigator.storage?.estimate?.();if(estimate?.quota&&estimate?.usage&&estimate.usage+incoming>estimate.quota*.92)throw new Error('Qurilma storage quota’si deyarli to‘lgan. Keraksiz fayllarni olib tashlang.');}catch(error){if(/quota/i.test(error.message))throw error;}
    return {ok:true,fileCount:selected.length,incomingBytes:incoming,stage60UsedBytes:own,stage60RemainingBytes:Math.max(0,MAX_STAGE60_AUDIO_BYTES-own),indexedDbUsedBytes:current,indexedDbRemainingBytes:Math.max(0,MAX_TOTAL_AUDIO_BYTES-current)};
  }
  function isSourceAudioImported(audioId){return state.items.some(row=>row.sourceAudioId===String(audioId));}
  async function importSourceAudio(file,descriptor,rightsConfirmed){
    if(rightsConfirmed!==true)throw new Error('Shaxsiy foydalanish huquqi tasdiqlanmagan.');
    if(!(file instanceof Blob)||!file.size)throw new Error('Import uchun audio fayl yaroqsiz.');
    const d=descriptor&&typeof descriptor==='object'?descriptor:{};
    const audioId=String(d.audioId||'').trim(),title=String(d.title||'').trim();
    if(!audioId||audioId.length>180||!title||title.length>180)throw new Error('Source audio manifest metadata missing or invalid.');
    if(isSourceAudioImported(audioId))throw new Error('Bu source audio allaqachon import qilingan; duplicate import bloklandi.');
    await checkSourceAudioBatch([file]);
    const id=uid('source-audio'),blobId=`s60-${id}`,meta={};
    for(const key of ['sourceId','sourceName','sourceType','testNumber','sectionNumber','questionRange','archiveMember','archiveName','sourcePdf','questionPdfPages','audioScriptPdfPages','audioRuntimeSeconds','audioIntegrity','mappingStatus','audioContentVerification','isModelAnswer']){
      const value=d[key];if(value!==undefined&&value!==null)meta[key]=value;
    }
    const record={id,blobId,sourceAudioId:audioId,title,filename:String(file.name||'source-audio.mp3').slice(0,180),mime:file.type||'audio/mpeg',size:file.size,part:String(d.part||'0'),level:'Unknown / source not level-rated',accent:'Unknown / not labelled',taskType:String(d.taskType||'IELTS source audio').slice(0,120),sourceName:String(d.sourceName||d.sourceId||'User-supplied IELTS source').slice(0,120),sourceUrl:'',usage:'own',transcript:'',transcriptFormat:'plain-text',segments:[],questions:[],quizKeys:[],answerKeyChecked:false,sourceMetadata:meta,createdAt:now(),lastPlayedAt:null,playCount:0};
    await putBlob(blobId,file);state.items.push(record);state.items=state.items.slice(-MAX_ITEMS);state.activeItemId=id;state.activeTab='library';
    if(!save()){await deleteBlob(blobId);state.items=state.items.filter(x=>x.id!==id);throw new Error('Metadata saqlanmadi; audio blob rollback qilindi. Storage va backup holatini tekshiring.');}
    render();return {ok:true,id,sourceAudioId:audioId,size:file.size,title:record.title};
  }
  async function openImportedItem(id){
    const item=state.items.find(row=>row.id===String(id));if(!item)throw new Error('Imported source audio item topilmadi.');
    state.activeItemId=item.id;state.activeTab='player';examState={enabled:false,started:false,locked:false};
    if(!save())throw new Error('Active audio state saqlanmadi.');
    if(!openState)open();else render();
    await loadActiveAudio();return true;
  }
  function getSourceAudioStatus(){return {count:state.items.filter(x=>x.sourceAudioId).length,items:state.items.filter(x=>x.sourceAudioId).map(x=>({id:x.id,sourceAudioId:x.sourceAudioId,title:x.title,size:x.size,sourceName:x.sourceName,taskType:x.taskType})),maxItems:MAX_ITEMS,maxFileBytes:MAX_FILE_BYTES,maxStage60Bytes:MAX_STAGE60_AUDIO_BYTES,maxIndexedDbBytes:MAX_TOTAL_AUDIO_BYTES};}

  async function deleteItem(id) {
    const item=state.items.find(x=>x.id===id);if(!item)return;
    if(!global.confirm(`“${item.title}” audio va unga bog‘langan shadowing fayllarini o‘chirasizmi? Buni backup’siz qaytarib bo‘lmaydi.`))return;
    const shadows=state.shadows.filter(x=>x.itemId===id);
    await Promise.all([deleteBlob(item.blobId),...shadows.map(x=>deleteBlob(x.blobId).catch(()=>{}))]);
    state.items=state.items.filter(x=>x.id!==id);state.shadows=state.shadows.filter(x=>x.itemId!==id);state.attempts=state.attempts.filter(x=>x.itemId!==id);state.dictations=state.dictations.filter(x=>x.itemId!==id);state.errors=state.errors.filter(x=>x.itemId!==id);if(state.activeItemId===id)state.activeItemId=state.items[0]?.id||'builtin-day-01';
    save();render();notify('Audio resource and linked local data deleted.');
  }
  function download(blob,name) { const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name.replace(/[\\/:*?"<>|]/g,'_');document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2500); }
  async function exportAudio(id) { const item=state.items.find(x=>x.id===id);if(!item)throw new Error('Audio resource not found.');const blob=await getBlob(item.blobId);if(!blob)throw new Error('Audio blob missing.');const ext=fileExt(item.filename)||'audio';download(blob,`IELTS-Boost-Stage60-${item.title}.${ext}`); }
  async function openShadowRecording() {
    if(!global.isSecureContext)throw new Error('Microphone recording requires HTTPS or localhost.');
    if(!navigator.mediaDevices?.getUserMedia||!global.MediaRecorder)throw new Error('MediaRecorder/microphone API unavailable in this browser.');
    if(pendingRecorder&&pendingRecorder.state!=='inactive')throw new Error('Avval joriy recordingni to‘xtating.');
    pendingStream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});
    const mimeChoices=['audio/webm;codecs=opus','audio/webm','audio/mp4','audio/ogg;codecs=opus'];
    const mime=mimeChoices.find(x=>MediaRecorder.isTypeSupported?.(x))||'';
    pendingRecorder=mime?new MediaRecorder(pendingStream,{mimeType:mime}):new MediaRecorder(pendingStream);
    pendingShadowChunks=[];const item=activeItem(),selected=getSelectedCue('#s60-shadow-cue');
    pendingShadowMeta={id:uid('shadow'),itemId:item?.id||'',title:item?.title||'',cueIndex:selected.index,startedAt:Date.now(),mime};
    pendingRecorder.ondataavailable=e=>{if(e.data&&e.data.size)pendingShadowChunks.push(e.data);};
    pendingRecorder.onerror=e=>setStatus(`Recording error: ${e.error?.message||'unknown'}`,'#s60-shadow-status');
    pendingRecorder.onstop=async()=>{
      const chunks=pendingShadowChunks.slice(),meta=pendingShadowMeta;pendingShadowChunks=[];pendingShadowMeta=null;const blob=new Blob(chunks,{type:mime||chunks[0]?.type||'audio/webm'});
      if(meta&&blob.size){try{await storageCheck(blob.size);const blobId=`s60-shadow-${meta.id}`;await putBlob(blobId,blob);const row={id:meta.id,blobId,itemId:meta.itemId,title:meta.title,size:blob.size,mime:blob.type,durationMs:Date.now()-meta.startedAt,note:$('#s60-shadow-note')?.value.trim()||'',createdAt:now()};state.shadows.push(row);state.shadows=state.shadows.slice(-200);save();const player=$('#s60-shadow-playback');if(player){const old=objectUrls.get('shadow-playback');if(old)URL.revokeObjectURL(old);const url=URL.createObjectURL(blob);objectUrls.set('shadow-playback',url);player.src=url;}setStatus(`Shadowing recording saved · ${bytesLabel(blob.size)}`,'#s60-shadow-status');}catch(err){setStatus(`Recording saqlanmadi: ${err.message}`,'#s60-shadow-status');}}
      if(pendingStream){pendingStream.getTracks().forEach(t=>t.stop());pendingStream=null;}pendingRecorder=null;
      const stop=$('#s60-shadow-stop');if(stop)stop.disabled=true;
    };
    pendingRecorder.start(1000);const stop=$('#s60-shadow-stop');if(stop)stop.disabled=false;setStatus('Recording in progress… Stop & save tugmasini bos.','#s60-shadow-status');
  }
  function stopShadowRecorder(silent=false) {
    if(pendingRecorder&&pendingRecorder.state!=='inactive'){try{pendingRecorder.stop();if(!silent)setStatus('Recording saving…','#s60-shadow-status');}catch(e){console.warn(e);}}
    else if(pendingStream){pendingStream.getTracks().forEach(t=>t.stop());pendingStream=null;}
  }
  async function playShadow(id) {
    const row=state.shadows.find(x=>x.id===id);if(!row)throw new Error('Shadowing recording metadata missing.');
    const blob=await getBlob(row.blobId);if(!blob)throw new Error('Shadowing audio blob missing.');const player=$('#s60-shadow-playback');if(!player)throw new Error('Shadowing player not found.');
    const old=objectUrls.get('shadow-playback');if(old)URL.revokeObjectURL(old);const url=URL.createObjectURL(blob);objectUrls.set('shadow-playback',url);player.src=url;await player.play();
  }
  async function exportShadow(id) { const row=state.shadows.find(x=>x.id===id);if(!row)throw new Error('Shadowing record missing.');const blob=await getBlob(row.blobId);if(!blob)throw new Error('Audio blob missing.');download(blob,`IELTS-Boost-Shadow-${id}.${blob.type.includes('mp4')?'m4a':'webm'}`); }
  async function handleAction(action, button) {
    const item=activeItem();
    switch(action){
      case 'refresh-library':render();break;
      case 'play-toggle':{const audio=$('#s60-audio');if(!audio)break;if(examState.enabled&&examState.started&&!audio.paused){notify('Strict one-play mode: playback cannot be paused after it starts. Switch to practice mode for pause, replay or cue controls.');break;}if(audio.paused)await playSelected();else audio.pause();updateAudioUI();break;}
      case 'repeat-cue':{if(examState.enabled)throw new Error('Repeat is disabled in strict one-play mode.');const cues=timedSegments(item);if(activeCueIndex<0||!cues[activeCueIndex])throw new Error('Play the audio and select a timed cue first.');const c=cues[activeCueIndex];await playSelected(c.start,c.end);break;}
      case 'toggle-transcript':{if(examState.enabled&&!examState.locked)throw new Error('Strict one-play mode hides transcript until the complete recording has finished.');state.preferences.transcriptHidden=!state.preferences.transcriptHidden;save();const node=$('#s60-transcript-box'),btn=$('#s60-transcript-toggle');node?.classList.toggle('is-hidden',state.preferences.transcriptHidden);if(btn)btn.textContent=state.preferences.transcriptHidden?'Reveal transcript':'Hide transcript';break;}
      case 'dictation-play':{const {cue}=getSelectedCue('#s60-dictation-cue');if(cue)await playSelected(cue.start,cue.end);else await playSelected();setStatus('Listen once, then write what you heard.','#s60-dictation-status');break;}
      case 'dictation-check':{const reference=dictationReference(),answer=$('#s60-dictation-answer')?.value||'';if(!answer.trim())throw new Error('Write the words you heard first.');const result=wer(reference,answer);renderDictationResult(result);showDictationReference();state.dictations.push({id:uid('dict'),itemId:item?.id,title:item?.title||'',reference,answer,werRate:result.rate,edits:result.edits,referenceWords:result.referenceWords,kind:'unclassified',kindLabel:'Not yet classified',createdAt:now()});state.dictations=state.dictations.slice(-500);save();break;}
      case 'dictation-reveal':showDictationReference();break;
      case 'dictation-save-error':saveErrorFromDictation();break;
      case 'shadow-play':{const {cue}=getSelectedCue('#s60-shadow-cue');if(cue)await playSelected(cue.start,cue.end);else await playSelected();setStatus('Listen to the source, then record your own attempt.','#s60-shadow-source-status');break;}
      case 'shadow-record':await openShadowRecording();break;
      case 'shadow-stop':stopShadowRecorder(false);break;
      default:break;
    }
  }
  function bind() {
    if(!overlay||overlay.dataset.bound==='1')return;overlay.dataset.bound='1';
    overlay.addEventListener('click',async event=>{
      const closeBtn=event.target.closest('[data-s60-close]');if(closeBtn){close();return;}
      const tab=event.target.closest('[data-s60-tab]');if(tab){setTab(tab.dataset.s60Tab);return;}
      const openItem=event.target.closest('[data-s60-item],[data-s60-builtin]');if(openItem){if(openItem.dataset.s60Builtin){const match=/^builtin-day-(\d{2})$/.exec(openItem.dataset.s60Builtin);if(match){try{await openDay(Number(match[1]));}catch(e){notify(e.message);}return;}}state.activeItemId=openItem.dataset.s60Item;state.activeTab='player';examState={enabled:false,started:false,locked:false};save();render();loadActiveAudio().catch(e=>notify(e.message));return;}
      const del=event.target.closest('[data-s60-delete]');if(del){deleteItem(del.dataset.s60Delete).catch(e=>notify(e.message));return;}
      const exp=event.target.closest('[data-s60-export]');if(exp){exportAudio(exp.dataset.s60Export).catch(e=>notify(e.message));return;}
      const cue=event.target.closest('[data-s60-cue]');if(cue){if(examState.enabled) {notify('Cue seeking is disabled in strict exam mode.');return;}const cues=timedSegments(activeItem()),c=cues[Number(cue.dataset.s60Cue)];if(c){activeCueIndex=Number(cue.dataset.s60Cue);playSelected(c.start).catch(e=>notify(e.message));}return;}
      const shadowPlay=event.target.closest('[data-s60-shadow-play]');if(shadowPlay){playShadow(shadowPlay.dataset.s60ShadowPlay).catch(e=>notify(e.message));return;}
      const shadowExport=event.target.closest('[data-s60-shadow-export]');if(shadowExport){exportShadow(shadowExport.dataset.s60ShadowExport).catch(e=>notify(e.message));return;}
      const action=event.target.closest('[data-s60-action]');if(action){try{await handleAction(action.dataset.s60Action,action);}catch(e){notify(e.message||'Action failed.');}return;}
    });
    overlay.addEventListener('change',async event=>{
      const select=event.target;
      if(select.id==='s60-active-item'){const match=/^builtin-day-(\d{2})$/.exec(select.value);examState={enabled:false,started:false,locked:false};if(match){try{await ensureBuiltInItem(Number(match[1]));state.activeItemId=select.value;state.activeTab='player';save();render();await loadActiveAudio();}catch(e){notify(e.message);} }else{state.activeItemId=select.value;save();render();try{await loadActiveAudio();}catch(e){notify(e.message);}} }
      if(select.id==='s60-speed'){state.preferences.playbackRate=Number(select.value)||1;save();const audio=$('#s60-audio');if(audio&&!examState.enabled)audio.playbackRate=state.preferences.playbackRate;}
      if(select.id==='s60-exam-mode'){examState={enabled:select.checked,started:false,locked:false};if(select.checked){state.preferences.transcriptHidden=true;save();}const audio=$('#s60-audio');if(audio){audio.pause();audio.currentTime=0;audio.playbackRate=1;}render();loadActiveAudio().catch(e=>notify(e.message));}
    });
    overlay.addEventListener('submit',event=>{
      if(event.target.id==='s60-import-form'){const status=$('#s60-import-status');if(status)status.textContent='Validating and storing…';saveImport(event).catch(e=>{if(status)status.textContent=e.message;notify(e.message);});}
      else if(event.target.id==='s60-quiz-form')saveQuiz(event).catch(e=>notify(e.message));
    });
  }
  function ensureEntry() {
    const nav=$('#nav');
    if(nav&&!nav.querySelector('[data-s60-open]')){
      const button=document.createElement('button');button.type='button';button.className='s51-nav-item s60-nav-entry';button.dataset.s60Open='1';button.setAttribute('aria-haspopup','dialog');button.innerHTML='<span class="nav-icon">♫</span><span>Listening Hub</span>';
      const library=nav.querySelector('[data-page="library"]');if(library)library.insertAdjacentElement('afterend',button);else nav.appendChild(button);
    }
    const mobile=$('#mobileBottom');
    if(mobile&&!mobile.querySelector('[data-s60-open]')){
      const button=document.createElement('button');button.type='button';button.dataset.s60Open='1';button.setAttribute('aria-haspopup','dialog');button.innerHTML='<b>♫</b>Listen';mobile.appendChild(button);
    }
    const app=$('#app');
    const listeningActive=!!app?.querySelector('.s51-hub-tabs[aria-label="practice"] [data-value="listening"][aria-selected="true"]');
    const priorCta=app?.querySelector('[data-s60-listening-cta]');
    if(!listeningActive){priorCta?.remove();return;}
    if(app&&!priorCta){
      const card=document.createElement('section');card.className='s60-practice-cta';card.dataset.s60ListeningCta='1';card.innerHTML='<div><span>STAGE 60 · REAL LISTENING</span><b>Listening Intelligence Hub</b><small>84 bundled daily tracks · imported natural audio · timed transcript · dictation · shadowing</small></div><button type="button" data-s60-open aria-haspopup="dialog">Open Listening Hub ↗</button>';
      const intro=app.querySelector('.s51-section-intro');if(intro)intro.insertAdjacentElement('afterend',card);else app.prepend(card);
    }
  }
  function render() {
    if(!overlay)return;
    overlay.innerHTML=shell();
    bind();
  }
  async function openDay(day, options={}) {
    const dayNo=Number(day);
    if(!Number.isInteger(dayNo)||dayNo<1||dayNo>84||!builtInItems().some(x=>x.day===dayNo)) throw new Error('Day 1–84 original audio topilmadi.');
    await ensureBuiltInItem(dayNo);
    state.activeItemId=`builtin-day-${String(dayNo).padStart(2,'0')}`;
    state.activeTab='player';
    examState={enabled:!!options.examMode,started:false,locked:false};
    if(examState.enabled)state.preferences.transcriptHidden=true;
    save();
    if(!openState)open(); else render();
    await loadActiveAudio();
    return true;
  }
  function init() {
    if(!API?.getExtensionState||!API?.setExtensionState){console.error('Stage 60 requires Advanced Studio extension storage.');return;}
    ensureEntry();
    const oldRender=global.render;
    if(typeof oldRender==='function'&&!oldRender.__s60Wrapped){
      const wrapped=function(){const result=oldRender.apply(this,arguments);global.requestAnimationFrame(ensureEntry);return result;};wrapped.__s60Wrapped=true;global.render=wrapped;
    }
    new MutationObserver(ensureEntry).observe(document.body,{childList:true,subtree:true});
    document.addEventListener('click',event=>{const trigger=event.target.closest?.('[data-s60-open]');if(trigger){event.preventDefault();event.stopImmediatePropagation();open(trigger);}},true);
    document.addEventListener('keydown',event=>{
      if(!openState||!overlay)return;
      if(event.key==='Escape'){close();return;}
      if(event.key==='Tab'){
        const items=$$('button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])',overlay).filter(x=>x.offsetParent!==null);
        if(!items.length)return;const first=items[0],last=items[items.length-1];
        if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
      }
    });
    global.addEventListener('pagehide',()=>{stopShadowRecorder(true);for(const url of objectUrls.values())URL.revokeObjectURL(url);objectUrls.clear();});
    global.__IELTS_BOOST_STAGE60_READY__=true;
  }
  global.IELTSBoostStage60=Object.freeze({version:VERSION,open,openDay,close,getState:()=>JSON.parse(JSON.stringify(state)),parseTranscript,wordErrorRate:wer,checkSourceAudioBatch,importSourceAudio,isSourceAudioImported,openImportedItem,getSourceAudioStatus,getBuiltInItems:()=>builtInItems().map(x=>({id:x.id,title:x.title,day:x.day,audioUrl:x.audioUrl,questionCount:x.questions.length,accent:x.accent,sourceNote:x.sourceNote})),resources:RESOURCES,parts:PARTS});
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})(window,document);

  });
  registry.register("assets/js/stages/stage65-reading-studio.js", function stage4Factory_4() {
/* IELTS Boost Stage 65 · Reading Intelligence Studio
 * Public-release-safe source-reference edition.
 * Copyrighted source text, exercise content, and answer keys are not bundled.
 * Learners open their own lawful PDF copy locally and record their own notes.
 */
(function (global, document) {
  'use strict';
  const VERSION = '65.2.0-source-sha-verified';
  const CORE = global.__IELTS_BOOST_CORE__;
  const APP_NODE = document.getElementById('appData');
  const DATA = APP_NODE ? JSON.parse(APP_NODE.textContent) : null;
  const CURRICULUM = DATA?.stage64Curriculum?.days || [];
  const SOURCE_FILES = DATA?.stage64Curriculum?.reading_source_policy?.source_file_identity?.sources || {};
  const ARTICLES = DATA?.library?.articles || [];
  const ERROR_CODES = {
    L: 'Vocabulary / lexical meaning', P: 'Paraphrase recognition',
    T: 'Distractor / trap', V: 'Time management', F: 'Question format',
    X: 'Instruction / word limit'
  };
  let ngBank = null;
  let observer = null;
  let saveTimer = null;
  let initialized = false;
  let pdfObjectUrl = null;
  let activePdfType = null;
  let activePdfName = '';
  let activePdfDay = null;
  let activePdfPage = null;
  let activePdfVerified = false;
  let activePdfSourceId = null;
  let activePdfSha256 = null;
  let activePdfBytes = null;

  function esc(value) { return String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch])); }
  function normalize(value) { return String(value ?? '').toLocaleLowerCase().normalize('NFKC').replace(/[’‘`]/g,"'").replace(/[‐‑‒–—]/g,'-').replace(/[^a-z0-9' -]/g,' ').replace(/\s+/g,' ').trim(); }
  function getDay() { return Math.max(1, Math.min(84, Number(CORE?.getDay?.()) || 1)); }
  function getSessionState(dayNumber = getDay()) { return CORE?.getStateSnapshot?.()?.stage65Reading?.[String(dayNumber)] || {}; }
  function mutateSession(dayNumber, mutator) {
    if (!CORE?.updateState) return false;
    CORE.updateState(state => { state.stage65Reading = state.stage65Reading || {}; const key=String(dayNumber); const current=state.stage65Reading[key]||{}; mutator(current,state); current.updatedAt=new Date().toISOString(); state.stage65Reading[key]=current; }, false);
    return true;
  }
  function articleForDay(dayNumber) {
    const rd=CURRICULUM[dayNumber-1]?.reading;
    if (!rd || rd.type!=='user_pdf_article_reference') return null;
    return ARTICLES.find(item=>Number(item.number)===Number(rd.article_id)) || null;
  }
  function articleSourceDay(articleNumber) { return CURRICULUM.findIndex(d=>d.reading?.type==='user_pdf_article_reference' && Number(d.reading.article_id)===Number(articleNumber))+1; }
  function dueArticleForDay(dayNumber) {
    const i=CURRICULUM.findIndex(d=>d.reading?.type==='user_pdf_article_reference' && Number(d.reading.spaced_review_day)===Number(dayNumber));
    return i>=0 ? articleForDay(i+1) : null;
  }
  function ngForDay(dayNumber) { return (ngBank?.sessions||[]).find(x=>Number(x.day)===Number(dayNumber))||null; }
  function paragraphFields(count, notes={}) {
    const n=Math.max(1,Math.min(24,Number(count)||1));
    return `<div class="s65-paragraph-grid">${Array.from({length:n},(_,i)=>`<label class="s65-paragraph"><span>P${i+1}</span><textarea class="textarea" rows="2" data-s65-paragraph="${i}" placeholder="P${i+1}: paragraph function / one-sentence gist">${esc(notes[i]||'')}</textarea></label>`).join('')}</div>`;
  }
  function vocabFields(session) {
    const words=Array.isArray(session.sourceWords)?session.sourceWords:[];
    return `<div class="s65-source-word-table">${Array.from({length:12},(_,i)=>{const w=words[i]||{};return `<div class="s65-source-word-row"><b class="s65-word-number">${String(i+1).padStart(2,'0')}</b><label class="field"><span class="label">Source word / phrase</span><input class="input" data-s65-word-term="${i}" value="${esc(w.term||'')}" placeholder="Enter from your PDF"></label><label class="field"><span class="label">Meaning / Uzbek note</span><input class="input" data-s65-word-meaning="${i}" value="${esc(w.meaning||'')}" placeholder="Your own definition / translation"></label><label class="field"><span class="label">Your example / collocation</span><input class="input" data-s65-word-example="${i}" value="${esc(w.example||'')}" placeholder="Write your own sentence"></label></div>`;}).join('')}</div>`;
  }
  function sourcePdfPicker(article, rd) {
    const pdfPage=Number(article?.pdf_page||rd?.pdf_page||1);
    return `<section class="s65-section s65-pdf-section"><div class="between"><h3>Open your own PDF copy</h3><span class="pill info">Local only</span></div>
      <p class="muted small">Kitobning o‘zidagi maqola, 12 so‘zli word-list, B · Match the words, C · Complete the summary va Answer key bilan ishlang. Bu materiallar GitHub paketiga ko‘chirilmagan. PDF fayli aniq SHA-256 fingerprint bilan lokal tekshiriladi.</p>
      <p class="s65-page-locator"><b>Printed page:</b> ${esc(article?.printed_page||rd?.printed_page||'—')} · <b>Uploaded PDF page:</b> ${pdfPage} · <b>Expected length:</b> ${esc(article?.expected_word_count||rd?.expected_word_count||'—')} words</p>
      <label class="field"><span class="label">Select your personal 61 Articles PDF</span><input class="input" type="file" accept="application/pdf,.pdf" data-s65-source-file data-s65-source-id="${esc(rd?.source_id||'USER_61_ARTICLES')}" data-pdf-page="${pdfPage}"></label>
      <p class="muted tiny" data-s65-pdf-status role="status">PDF is not uploaded to a server. Choose it again after a page refresh; only your study notes are saved.</p>
      <iframe class="s65-pdf-preview" data-s65-pdf-preview title="Your local source PDF preview" loading="lazy" hidden></iframe>
      <p class="muted tiny">Agar telefon brauzeri ichki PDF preview’ni qo‘llamasa, PDF’ni alohida viewer’da ochib yuqoridagi sahifaga o‘ting. Platforma faylni serverga yubormaydi.</p>
    </section>`;
  }
  function renderSrsReview(dayNumber) {
    const due=dueArticleForDay(dayNumber); if(!due) return '';
    const originalDay=articleSourceDay(due.number); const sourceSession=getSessionState(originalDay);
    const words=(sourceSession.sourceWords||[]).filter(w=>String(w.term||'').trim()).slice(0,5);
    const current=getSessionState(dayNumber); const answers=current.srsAnswers||{};
    return `<section class="s65-subcard s65-review" data-s65-review-day="${dayNumber}">
      <div class="between"><h3>7-day retrieval review</h3><span class="pill info">Article ${due.number}</span></div>
      <p class="muted small">${esc(due.title)} · Avvalgi mashg‘ulotda o‘zing yozgan ta’riflarga qarab so‘zlarni xotiradan esla. Eski qaydlaringni ko‘rmasdan javob ber.</p>
      ${words.length ? `<div class="s65-review-list">${words.map((w,i)=>`<label><span>${i+1}. ${esc(w.meaning||'Your own meaning note')}</span><input class="input" type="text" data-s65-srs="${i}" value="${esc(answers[i]||'')}" placeholder="Recall your source word"></label>`).join('')}</div>` : `<p class="muted small">Article ${due.number} uchun oldingi sessiyada saqlangan so‘zlar topilmadi. PDF’ni ochib, o‘sha 5 ta so‘zni mustaqil qayta esla va quyidagi qayd maydonidan foydalan.</p><textarea class="textarea" rows="3" data-s65-field="srsFallback" placeholder="Write five recalled terms from your previous notes"></textarea>`}
      <label class="check-row"><input type="checkbox" data-s65-field="srsSelfChecked" ${current.srsSelfChecked?'checked':''}> Men javoblarimni avvalgi shaxsiy lug‘at qaydlarim bilan solishtirdim.</label>
      <button class="btn outline small" type="button" data-s65-action="check-srs">Mark retrieval review complete</button>
      ${current.srsResult ? `<p class="s65-result">Review marked complete · ${esc(current.srsResult.reviewedAt||'')}</p>` : ''}
    </section>`;
  }
  function renderErrorLab(dayNumber, session) {
    return `<section class="s65-subcard s65-error-lab"><div class="between"><h3>Error Lab</h3><span class="pill info">L · P · T · V · F · X</span></div>
      <p class="muted small">Bu manba bo‘yicha xato topilsa, aniq sahifa/dalilni va sababini qayd et. Ilova kitobdagi javoblarni ko‘rmaydi va avtomatik answer key bahosi bermaydi.</p>
      <div class="s65-error-form">
        <label class="field"><span class="label">Error category</span><select class="input" data-s65-error="code">${Object.entries(ERROR_CODES).map(([c,l])=>`<option value="${c}">${c} — ${esc(l)}</option>`).join('')}</select></label>
        <label class="field"><span class="label">Question / observed difficulty / PDF page</span><textarea class="textarea" rows="2" data-s65-error="observed" placeholder="e.g. TFNG Q4 · inferred beyond the evidence · PDF p. 5"></textarea></label>
        <label class="field"><span class="label">Why did it happen?</span><textarea class="textarea" rows="2" data-s65-error="cause" placeholder="Write the actual cause, not a guess."></textarea></label>
        <label class="field"><span class="label">Repair action</span><textarea class="textarea" rows="2" data-s65-error="fix" placeholder="One concrete action for the next attempt."></textarea></label>
        <button class="btn outline small" type="button" data-s65-action="add-error">Add to common Error Log</button>
      </div>
      <div class="s65-error-list">${(session.loggedErrors||[]).map(x=>`<div class="s65-error-item"><b>${esc(x.code)} · ${esc(x.label)}</b><small>${esc(x.cause)}</small></div>`).join('')||'<p class="muted tiny">Hozircha Reading xatosi qayd etilmagan.</p>'}</div>
    </section>`;
  }
  function renderArticlePanel(dayNumber, article, reading, session) {
    const rd=reading||CURRICULUM[dayNumber-1]?.reading||{};
    const paragraphCount=Number(article.paragraph_count||1);
    return `<section class="card s65-reading-panel" data-s65-panel data-s65-type="article" data-s65-source-id="${esc(rd.source_id||'USER_61_ARTICLES')}">
      <div class="between s65-heading"><div><div class="eyebrow">STAGE 65 · SOURCE-BASED READING · DAY ${dayNumber}</div><h2>Article practice lab</h2><p class="muted small">Article ${article.number} · ${esc(article.title)} · ${article.expected_word_count} words expected · ${paragraphCount} numbered paragraphs</p></div><span class="pill info">Personal PDF reference</span></div>
      <p class="s65-notice">Manba: <b>61 Articles for IELTS</b>. Maqola matni, mualliflik huquqi bilan himoyalangan 12 so‘zli ro‘yxat, matching variants, summary matni va answer key ushbu GitHub paketida yo‘q. O‘zingiz yuklagan PDF nusxangiz bilan ishlang. Ilova o‘zingiz kiritgan qaydlarni saqlaydi.</p>
      ${sourcePdfPicker(article,rd)}
      <div class="s65-section"><h3>Open exact book section</h3><p class="muted small">Lokatorlar 61 Articles PDF’ining fizik sahifa raqamlariga asoslangan. Kitob matni va answer key paketga ko‘chirilmagan.</p><div class="s65-locator-row">${(()=>{const p=rd.activity_pages||{};const rows=[['Article',p.article_pages?.[0]],['A · Word-list',p.word_list_page],['B · Match the words',p.match_words_page],['C · Complete the summary',p.complete_summary_page],['Answer key',p.answer_key_page]];return rows.map(([label,a])=>`<button type="button" class="btn small outline" data-s65-open-page="${Number(a)||1}" data-s65-open-type="article">${esc(label)} · PDF p.${Number(a)||1}</button>`).join('');})()}</div></div>
      <div class="s65-section"><div class="between"><h3>1. Paragraph map / gist</h3><span class="pill info">${paragraphCount} paragraphs</span></div><p class="muted small">Har bir numbered paragraph uchun bitta jumlada vazifasini yoz. Oxirida umumiy sarlavha va asosiy g‘oyani ifodala.</p>
        ${paragraphFields(paragraphCount,session.paragraphNotes||{})}
        <label class="field"><span class="label">Overall heading / article gist</span><input class="input" data-s65-field="overallHeading" value="${esc(session.overallHeading||'')}" placeholder="Write your own concise heading"></label>
      </div>
      <div class="s65-section"><div class="between"><h3>2. Source vocabulary · 12 items</h3><span class="pill info">Enter from your PDF</span></div><p class="muted small">Kitobdagi A · Word-list bo‘limidan so‘z, ma’no va misolni o‘zing yoz. Har bir so‘zni alohida yodlash emas, kontekst bilan o‘rgan.</p>${vocabFields(session)}</div>
      <div class="s65-section"><h3>3. Original book exercises · progress log</h3><p class="muted small">PDF ichidagi B · Match the words va C · Complete the summary mashqlarini bajargin. Javoblarni kitob oxiridagi answer key bilan o‘zing tekshir. Bu yerda prompt yoki javob kaliti qayta chop etilmaydi.</p>
        <div class="s65-exercise-track"><label class="check-row"><input type="checkbox" data-s65-field="matchingDone" ${session.matchingDone?'checked':''}> B · Match the words completed</label><label class="field"><span class="label">Matching raw correct (0–12)</span><input class="input" type="number" min="0" max="12" step="1" data-s65-field="matchingRaw" value="${esc(session.matchingRaw??'')}" placeholder="Enter after checking the book answer key"></label>
          <label class="check-row"><input type="checkbox" data-s65-field="summaryDone" ${session.summaryDone?'checked':''}> C · Complete the summary completed</label><div class="s65-score-pair"><label class="field"><span class="label">Summary correct</span><input class="input" type="number" min="0" step="1" data-s65-field="summaryRaw" value="${esc(session.summaryRaw??'')}" placeholder="0"></label><label class="field"><span class="label">Summary total blanks</span><input class="input" type="number" min="1" step="1" data-s65-field="summaryTotal" value="${esc(session.summaryTotal??'')}" placeholder="e.g. 8"></label></div><p class="muted tiny">Summary bo‘sh joylari maqolaga qarab farq qiladi. Kitobdagi haqiqiy totalni kirit; platforma oldindan taxmin qilmaydi.</p>
          <label class="field"><span class="label">Answer-key check / mistakes noticed</span><textarea class="textarea" rows="3" data-s65-field="exerciseNotes" placeholder="Record question numbers, paraphrases and why you missed them.">${esc(session.exerciseNotes||'')}</textarea></label>
        </div>
      </div>
      <div class="s65-section"><h3>4. Evidence and paraphrase bank</h3><label class="field"><span class="label">Evidence: paragraph + your paraphrase pair</span><textarea class="textarea" rows="4" data-s65-field="evidenceNotes" placeholder="Question keyword → source paraphrase → paragraph/page evidence. Use your own wording.">${esc(session.evidenceNotes||'')}</textarea></label><label class="field"><span class="label">Time / confidence / format notes</span><textarea class="textarea" rows="2" data-s65-field="strategyNotes" placeholder="Confidence high/medium/low; timing; instruction checks.">${esc(session.strategyNotes||'')}</textarea></label></div>
      ${renderSrsReview(dayNumber)}
      ${renderErrorLab(dayNumber,session)}
      <div class="s65-section s65-save-row"><div><b>Save source-work log</b><p class="muted tiny">Bu bosqich PDF bilan ishlaganing va o‘z qaydlaringni saqlaydi. 0–10 ichki sifat rubrikasi alohida Stage 80 bo‘limida; u faqat shu source log saqlangandan keyin ochiladi.</p></div><button class="btn primary" type="button" data-s65-action="save-session">Save source-work log</button><span class="muted tiny" aria-live="polite" data-s65-save-status>${session.savedAt?'Source log saved locally':'Source log not saved yet'}</span></div>
    </section>`;
  }
  function renderNationalGeographicPanel(dayNumber, reading, session) {
    const source=ngForDay(dayNumber); const extra=session.extraWords||[{term:'',page:''},{term:'',page:''},{term:'',page:''}]; const vocab=source?.vocabulary||[];
    const pageLabel=source?.page_label||`PDF ${reading.pdf_pages?.join('–')||''}`;
    return `<section class="card s65-reading-panel" data-s65-panel data-s65-type="national-geographic" data-s65-source-id="${esc(reading.source_id||'USER_NATIONAL_GEOGRAPHIC_JAN_2026')}">
      <div class="between s65-heading"><div><div class="eyebrow">STAGE 65 · READING INTELLIGENCE STUDIO</div><h2>National Geographic reading lab</h2><p class="muted small">Day ${dayNumber} · ${esc(reading.title)} · ${esc(pageLabel)}</p></div><span class="pill info">Your PDF copy</span></div>
      <div class="s65-notice"><b>Assigned PDF pages:</b> ${esc(pageLabel)}. PDF page numbers are 1-indexed; magazine print page numbers are separate. The issue text is not bundled.</div>
      <div class="s65-section s65-pdf-section"><h3>Open your own National Geographic PDF</h3><label class="field"><span class="label">Select your personal National Geographic PDF</span><input class="input" type="file" accept="application/pdf,.pdf" data-s65-source-file data-s65-source-id="${esc(reading.source_id||'USER_NATIONAL_GEOGRAPHIC_JAN_2026')}" data-pdf-page="${Number(reading.pdf_pages?.[0]||1)}"></label><div class="s65-locator-row">${(reading.pdf_pages||[]).map((pg,i)=>`<button type="button" class="btn small outline" data-s65-open-page="${Number(pg)}" data-s65-open-type="national-geographic">${i?'End':'Start'} · PDF p.${Number(pg)}</button>`).join('')}</div><p class="muted tiny" data-s65-pdf-status role="status">Local file only; choose again after refresh.</p><iframe class="s65-pdf-preview" data-s65-pdf-preview title="Your local National Geographic PDF preview" loading="lazy" hidden></iframe></div>
      <div class="s65-section"><h3>1. Source vocabulary · 5 verified terms</h3><p class="muted small">Quyidagi atamalar tayinlangan PDF sahifalari oralig‘ida tekshirildi. Izohlar tahririy o‘quv yordami, nashriyot glossariysi emas.</p><div class="s65-vocab-grid">${vocab.map((item,i)=>`<article class="s65-word-card is-open"><div><span class="s65-word-number">${i+1}</span><b>${esc(item.term)}</b><small>${esc(item.part_of_speech)}</small></div><div class="s65-word-meaning"><p>${esc(item.meaning_en)}</p><p><b>O‘zbekcha:</b> ${esc(item.uzbek)}</p><p class="muted tiny"><b>Context clue:</b> ${esc(item.context_hint)} · PDF p.${item.pdf_page}</p></div></article>`).join('')}</div><p class="muted tiny">Maqoladan yana 0–3 ta so‘z/collocation kiritib, shaxsiy 5–8 item bankni to‘ldir.</p><div class="s65-extra-words">${extra.map((item,i)=>`<div class="s65-extra-row"><input class="input" type="text" data-s65-extra-word="${i}" value="${esc(item.term)}" placeholder="Additional word / phrase ${i+1}"><input class="input" type="text" data-s65-extra-page="${i}" value="${esc(item.page)}" placeholder="PDF page"></div>`).join('')}</div></div>
      <div class="s65-section"><h3>2. Paragraph map & evidence</h3><label class="field"><span class="label">Paragraph map / main argument</span><textarea class="textarea" rows="5" data-s65-field="paragraphMap" placeholder="P1 — …\nP2 — …\nP3 — …">${esc(session.paragraphMap||'')}</textarea></label><label class="field"><span class="label">Evidence / key detail in your own words</span><textarea class="textarea" rows="3" data-s65-field="evidence" placeholder="Evidence and the exact PDF page.">${esc(session.evidence||'')}</textarea></label><label class="field"><span class="label">Author’s purpose / stance</span><textarea class="textarea" rows="2" data-s65-field="authorStance" placeholder="Explain the writer’s purpose or attitude.">${esc(session.authorStance||'')}</textarea></label><label class="field"><span class="label">One-sentence summary / heading</span><textarea class="textarea" rows="2" data-s65-field="overallHeading" placeholder="Summarise the section in your own words.">${esc(session.overallHeading||'')}</textarea></label></div>
      ${renderSrsReview(dayNumber)}${renderErrorLab(dayNumber,session)}
      <div class="s65-section s65-save-row"><div><b>Save source-work log</b><p class="muted tiny">Bu bosqich jurnal maqolasini o‘qish va shaxsiy dalil/qaydlaringni saqlaydi. 0–10 ichki sifat rubrikasi alohida Stage 80 bo‘limida; u faqat source log saqlangandan keyin ochiladi.</p></div><button class="btn primary" type="button" data-s65-action="save-session">Save source-work log</button><span class="muted tiny" aria-live="polite" data-s65-save-status>${session.savedAt?'Source log saved locally':'Source log not saved yet'}</span></div>
    </section>`;
  }
  function addPanel() {
    if (!CORE || CORE.getPage()!=='reading') return;
    const host=document.querySelector('#app .stage64-reading-source'); if(!host||host.parentNode.querySelector('[data-s65-panel]'))return;
    const dayNumber=getDay(), rd=CURRICULUM[dayNumber-1]?.reading; if(!rd)return;
    const session=getSessionState(dayNumber); const article=articleForDay(dayNumber);
    const html=article?renderArticlePanel(dayNumber,article,rd,session):renderNationalGeographicPanel(dayNumber,rd,session);
    host.insertAdjacentHTML('afterend',html); restoreValues(host.nextElementSibling,session);
  }
  function restoreValues(panel,session){
    if(!panel)return;
    panel.querySelectorAll('[data-s65-field]').forEach(n=>{const k=n.dataset.s65Field;if(session[k]!==undefined&&n.type!=='checkbox'&&n.value==='')n.value=session[k];if(n.type==='checkbox')n.checked=!!session[k];});
    panel.querySelectorAll('[data-s65-paragraph]').forEach(n=>{const k=n.dataset.s65Paragraph;if(session.paragraphNotes?.[k]!==undefined&&n.value==='')n.value=session.paragraphNotes[k];});
    panel.querySelectorAll('[data-s65-word-term],[data-s65-word-meaning],[data-s65-word-example]').forEach(n=>{const i=Number(n.dataset.s65WordTerm??n.dataset.s65WordMeaning??n.dataset.s65WordExample);const f=n.hasAttribute('data-s65-word-term')?'term':n.hasAttribute('data-s65-word-meaning')?'meaning':'example';if(session.sourceWords?.[i]?.[f]!==undefined&&n.value==='')n.value=session.sourceWords[i][f];});
    panel.querySelectorAll('[data-s65-extra-word],[data-s65-extra-page]').forEach(n=>{const i=Number(n.dataset.s65ExtraWord??n.dataset.s65ExtraPage);const f=n.hasAttribute('data-s65-extra-word')?'term':'page';if(session.extraWords?.[i]?.[f]!==undefined&&n.value==='')n.value=session.extraWords[i][f];});
    panel.querySelectorAll('[data-s65-srs]').forEach(n=>{const k=n.dataset.s65Srs;if(session.srsAnswers?.[k]!==undefined)n.value=session.srsAnswers[k];});
  }
  function snapshotPanel(panel){
    const fields={};panel.querySelectorAll('[data-s65-field]').forEach(n=>{fields[n.dataset.s65Field]=n.type==='checkbox'?n.checked:n.value;});
    const paragraphs={};panel.querySelectorAll('[data-s65-paragraph]').forEach(n=>{paragraphs[n.dataset.s65Paragraph]=n.value;});
    const srs={};panel.querySelectorAll('[data-s65-srs]').forEach(n=>{srs[n.dataset.s65Srs]=n.value;});
    const extra={};panel.querySelectorAll('[data-s65-extra-word],[data-s65-extra-page]').forEach(n=>{const i=Number(n.dataset.s65ExtraWord??n.dataset.s65ExtraPage);extra[i]=extra[i]||{term:'',page:''};if(n.hasAttribute('data-s65-extra-word'))extra[i].term=n.value;else extra[i].page=n.value;});
    const words={};panel.querySelectorAll('[data-s65-word-term],[data-s65-word-meaning],[data-s65-word-example]').forEach(n=>{const i=Number(n.dataset.s65WordTerm??n.dataset.s65WordMeaning??n.dataset.s65WordExample);words[i]=words[i]||{term:'',meaning:'',example:''};if(n.hasAttribute('data-s65-word-term'))words[i].term=n.value;else if(n.hasAttribute('data-s65-word-meaning'))words[i].meaning=n.value;else words[i].example=n.value;});
    return {fields,paragraphs,srs,extra,words};
  }
  function persistSnapshot(dayNumber,panel){
    const p=snapshotPanel(panel);
    mutateSession(dayNumber,s=>{Object.assign(s,p.fields);if(Object.keys(p.paragraphs).length)s.paragraphNotes={...(s.paragraphNotes||{}),...p.paragraphs};if(Object.keys(p.srs).length)s.srsAnswers={...(s.srsAnswers||{}),...p.srs};if(Object.keys(p.extra).length){const a=s.extraWords||[];Object.keys(p.extra).forEach(k=>a[Number(k)]={...(a[Number(k)]||{}),...p.extra[k]});s.extraWords=a;}if(Object.keys(p.words).length){const a=s.sourceWords||[];Object.keys(p.words).forEach(k=>a[Number(k)]={...(a[Number(k)]||{}),...p.words[k]});s.sourceWords=a;}});
  }
  function storeError(dayNumber,code,cause,fix,observed){
    if(!ERROR_CODES[code])return {ok:false,message:'Xato kategoriyasini tanla.'};
    if(String(observed||'').trim().length<5||String(cause||'').trim().length<6||String(fix||'').trim().length<6)return {ok:false,message:'Kuzatuv, xato sababi va tuzatish rejasini aniq yoz.'};
    const rd=CURRICULUM[dayNumber-1]?.reading||{}; const now=new Date(); const schedule=[1,3,7,14,30].map(n=>{const d=new Date(now);d.setDate(d.getDate()+n);return d.toISOString().slice(0,10);});
    const item={id:`s65-reading-${dayNumber}-${Date.now()}`,day:dayNumber,skill:'Reading',type:`Stage 65 Reading · ${code} — ${ERROR_CODES[code]}`,what:String(observed).trim(),cause:String(cause).trim(),fix:String(fix).trim(),resolved:false,reviewSchedule:schedule,nextReview:schedule[0],source:rd.source_title||'National Geographic / 61 Articles for IELTS',sourceId:rd.source_id||'USER_PDF_REFERENCE',at:now.toISOString()};
    CORE.updateState(state=>{state.errors=[...(state.errors||[]),item];},false);
    mutateSession(dayNumber,s=>{s.loggedErrors=[...(s.loggedErrors||[]),{code,label:ERROR_CODES[code],cause:String(cause).trim(),fix:String(fix).trim(),count:1,at:now.toISOString()}];});
    return {ok:true,count:1};
  }
  function buildManualNGErrorItem(observed){const t=String(observed||'').trim();return t.length>=5?{group:'Source reading observation',number:'manual',actual:t,expected:'Learner verifies using their personal PDF copy'}:null;}
  function action(event){
    const trigger=event.target.closest('[data-s65-action]');if(!trigger)return;const panel=trigger.closest('[data-s65-panel]');if(!panel)return;
    const dayNumber=getDay();persistSnapshot(dayNumber,panel);const session=getSessionState(dayNumber);const name=trigger.dataset.s65Action;
    if(name==='check-srs'){
      const due=dueArticleForDay(dayNumber);if(!due)return;
      const originalDay=articleSourceDay(due.number);const prior=getSessionState(originalDay);const saved=(prior.sourceWords||[]).filter(w=>String(w.term||'').trim()).slice(0,5);
      const answers=session.srsAnswers||{};const selfChecked=!!session.srsSelfChecked;
      const result={completed:saved.length?Object.keys(answers).filter(k=>String(answers[k]||'').trim()).length===saved.length&&selfChecked:String(session.srsFallback||'').trim().length>=5&&selfChecked,available:saved.length,reviewedAt:new Date().toISOString(),mode:'self-check-against-own-notes'};
      if(!result.completed){const status=panel.querySelector('[data-s65-save-status]');if(status)status.textContent='Reviewni yakunlash uchun barcha recall javoblarini yoz va o‘zing tekshirganingni belgila.';event.preventDefault();return;}
      mutateSession(dayNumber,s=>{s.srsResult=result;s.srsCompleted=true;});event.preventDefault();CORE.render();return;
    }
    if(name==='save-session'){
      if(!localPdfReadyForDay(dayNumber)){alert('Avval bugungi Reading manbasi uchun o‘zingdagi PDF nusxani tanla va tayinlangan PDF sahifasini och. Fayl faqat shu qurilmada qoladi.');return;}
      const summaryCorrect=panel.querySelector('[data-s65-field="summaryRaw"]')?.value??'';const summaryTotal=panel.querySelector('[data-s65-field="summaryTotal"]')?.value??'';const matchingRaw=panel.querySelector('[data-s65-field="matchingRaw"]')?.value??'';
      if(matchingRaw!==''&&(!Number.isInteger(Number(matchingRaw))||Number(matchingRaw)<0||Number(matchingRaw)>12)){alert('Matching raw correct 0–12 oralig‘ida bo‘lishi kerak.');return;}
      if(matchingRaw!==''&&!session.matchingDone){alert('Matching raw natijasini kiritishdan oldin B · Match the words mashqini bajarganingni belgila.');return;}
      if((summaryCorrect!==''||summaryTotal!=='')&&(summaryCorrect===''||summaryTotal===''||!Number.isInteger(Number(summaryCorrect))||!Number.isInteger(Number(summaryTotal))||Number(summaryTotal)<1||Number(summaryCorrect)<0||Number(summaryCorrect)>Number(summaryTotal))){alert('Summary uchun ikkala maydonni ham kiriting: haqiqiy total bilan 0 ≤ correct ≤ total.');return;}
      if((summaryCorrect!==''||summaryTotal!=='')&&!session.summaryDone){alert('Summary raw natijasini kiritishdan oldin C · Complete the summary mashqini bajarganingni belgila.');return;}
      const paragraphText=Object.values(session.paragraphNotes||{}).join(' ').trim();
      const paragraphNoteCount=Object.values(session.paragraphNotes||{}).filter(x=>String(x||'').trim().length>=10).length;const articleEvidence=String(session.overallHeading||'').trim().length>=15||paragraphNoteCount>=2||String(session.evidenceNotes||'').trim().length>=24||String(session.exerciseNotes||'').trim().length>=24||(session.sourceWords||[]).filter(w=>String(w.term||'').trim()&&String(w.meaning||'').trim()).length>=3;
      const ngEvidence=String(session.paragraphMap||'').trim().length>=30||String(session.evidence||'').trim().length>=30||String(session.overallHeading||'').trim().length>=20;
      if(article?!articleEvidence:!ngEvidence){alert(article?'Saqlash uchun kamida bitta mazmunli Reading dalili kiriting: gist, ikki paragraph qaydi, uchta source-word ma’nosi yoki exercise xato izohi.':'Saqlash uchun PDF sahifalaridan olingan kamida 30 belgilik paragraph map, evidence yoki summary yozing.');return;}
      mutateSession(dayNumber,s=>{s.savedAt=new Date().toISOString();s.saved=true;s.sourceId=source.source_id||source.sourceId||source.type||'assigned-reading-pdf';s.sourceType=source.type||'user_pdf_reference';s.sourceTitle=source.source_title||source.sourceTitle||'';s.sourceFileVerified=true;s.sourceFileIdentityVersion=1;s.sourceFileSourceId=activePdfSourceId;s.sourceFileName=activePdfName;s.sourceFileBytes=activePdfBytes;s.sourceFileSha256=activePdfSha256;s.sourceFileVerifiedAt=new Date().toISOString();s.sourcePdfPage=activePdfPage;s.sourceIdentityAlgorithm='SHA-256';});const status=panel.querySelector('[data-s65-save-status]');if(status)status.textContent='Source-work log saved locally · next: Stage 80 evidence rubric';event.preventDefault();return;
    }
    if(name==='add-error'){
      const code=panel.querySelector('[data-s65-error="code"]')?.value||'L';const observed=panel.querySelector('[data-s65-error="observed"]')?.value||'';const cause=panel.querySelector('[data-s65-error="cause"]')?.value||'';const fix=panel.querySelector('[data-s65-error="fix"]')?.value||'';
      const result=storeError(dayNumber,code,cause,fix,observed);const status=panel.querySelector('[data-s65-save-status]');if(status)status.textContent=result.ok?`${result.count} error added to common Error Log`:result.message;if(result.ok)CORE.render();event.preventDefault();
    }
  }
  function onInput(event){const node=event.target;const panel=node.closest?.('[data-s65-panel]');if(!panel)return;if(!(node.matches('[data-s65-field],[data-s65-paragraph],[data-s65-word-term],[data-s65-word-meaning],[data-s65-word-example],[data-s65-extra-word],[data-s65-extra-page],[data-s65-srs]')))return;clearTimeout(saveTimer);saveTimer=setTimeout(()=>persistSnapshot(getDay(),panel),250);}
  async function onChange(event){const node=event.target;if(node.matches?.('[data-s65-field],[data-s65-paragraph],[data-s65-word-term],[data-s65-word-meaning],[data-s65-word-example],[data-s65-extra-word],[data-s65-extra-page],[data-s65-srs]')){const panel=node.closest?.('[data-s65-panel]');if(panel)persistSnapshot(getDay(),panel);return;}if(node.matches?.('[data-s65-source-file]')){
      const panel=node.closest('[data-s65-panel]');const file=node.files?.[0];const status=panel?.querySelector('[data-s65-pdf-status]');const frame=panel?.querySelector('[data-s65-pdf-preview]');
      clearActivePdf();if(frame){frame.removeAttribute('src');frame.hidden=true;}if(!file)return;if(file.type!=='application/pdf'&&!/\.pdf$/i.test(file.name)){if(status)status.textContent='PDF fayl tanla.';node.value='';return;}
      const sourceId=node.dataset.s65SourceId||panel?.dataset.s65SourceId||'';const identity=SOURCE_FILES[sourceId];if(!identity){if(status)status.textContent='Bu kun uchun source fingerprint topilmadi. Save bloklandi.';node.value='';return;}
      if(typeof URL==='undefined'||!URL.createObjectURL){if(status)status.textContent='Bu brauzer PDF preview’ni qo‘llamaydi. Source identity baribir tasdiqlanishi kerak.';return;}
      if(status)status.textContent=`Local-only source check · ${file.name} · ${(file.size/1048576).toFixed(1)} MB. Exact SHA-256 tekshirilmoqda; upload qilinmaydi.`;
      try{const verified=await verifySourcePdf(file,sourceId);if(!panel?.isConnected&&panel?.isConnected!==undefined)throw new Error('Reading panel o‘zgardi; PDF’ni qayta tanla.');pdfObjectUrl=URL.createObjectURL(file);activePdfType=panel?.dataset.s65Type||null;activePdfName=file.name;activePdfDay=getDay();activePdfPage=Math.max(1,Number(node.dataset.pdfPage)||1);activePdfVerified=true;activePdfSourceId=sourceId;activePdfSha256=verified.sha256;activePdfBytes=verified.bytes;if(frame){frame.src=`${pdfObjectUrl}#page=${activePdfPage}`;frame.hidden=false;}if(status)status.textContent=`Verified source PDF · ${file.name} · ${verified.bytes} bytes · SHA-256 matched. File stays on this device.`;global.dispatchEvent(new CustomEvent('ielts-boost:source-pdf-selected',{detail:{type:activePdfType,name:activePdfName,page:activePdfPage,day:activePdfDay,sourceId:activePdfSourceId,verified:true,sha256:activePdfSha256,bytes:activePdfBytes}}));}
      catch(error){clearActivePdf();if(status)status.textContent=`Source PDF verification failed · ${error.message}`;node.value='';}
    }}
  function onClick(event){const jump=event.target.closest?.('[data-s65-open-page]');if(jump){event.preventDefault();const type=jump.dataset.s65OpenType||document.querySelector('#app [data-s65-panel]')?.dataset.s65Type||'article';const ok=openPdfPage(Number(jump.dataset.s65OpenPage),type);const status=document.querySelector('#app [data-s65-pdf-status]');if(!ok&&status)status.textContent=type==='article'?'Avval 61 Articles PDF nusxangni tanla; keyin kerakli fizik PDF sahifasini och.':'Avval National Geographic PDF nusxangni tanla; keyin kerakli fizik PDF sahifasini och.';return;}action(event);}
  async function loadNGGlossary(){try{const r=await fetch('./data/stage65-national-geographic-vocabulary.json',{cache:'no-cache',credentials:'same-origin'});if(!r.ok)throw new Error(`HTTP ${r.status}`);const j=await r.json();if(j.schema_version!==1||!Array.isArray(j.sessions)||j.sessions.length!==23)throw new Error('Stage65 NG vocabulary schema invalid');ngBank=j;}catch(e){console.warn('Stage65 NG vocabulary unavailable; own PDF locator remains usable.',e);ngBank={sessions:[]};}}
  function init(){
    if(initialized)return true;if(!CORE||!DATA||CURRICULUM.length!==84||!CORE.updateState)throw new Error('Stage 65 requires Stage 64 curriculum and state update API.');
    initialized=true;document.addEventListener('input',onInput);document.addEventListener('change',onChange);document.addEventListener('click',onClick);
    loadNGGlossary().finally(()=>{observer=new MutationObserver(()=>{if(CORE.getPage()==='reading')addPanel();});const root=document.getElementById('app');if(root)observer.observe(root,{childList:true,subtree:true});global.addEventListener('ielts-boost:day-change',addPanel);global.addEventListener('pagehide',()=>{if(pdfObjectUrl&&typeof URL!=='undefined'){URL.revokeObjectURL(pdfObjectUrl);pdfObjectUrl=null;}activePdfType=null;activePdfName='';activePdfDay=null;activePdfPage=null;activePdfVerified=false;activePdfSourceId=null;activePdfSha256=null;activePdfBytes=null;});addPanel();});return true;
  }
  function getPdfState(){return pdfObjectUrl?Object.freeze({type:activePdfType,name:activePdfName,day:activePdfDay,page:activePdfPage,selected:true,verified:activePdfVerified,sourceId:activePdfSourceId,sha256:activePdfSha256,bytes:activePdfBytes}):null;}
  function allowedPdfPagesForDay(dayNumber){const n=Number(dayNumber),rd=CURRICULUM[n-1]?.reading||{},article=articleForDay(n);if(article){const a=rd.activity_pages||{},pages=[...(a.article_pages||[article.pdf_page||rd.pdf_page||0]),a.word_list_page,a.match_words_page,a.complete_summary_page,a.answer_key_page];return Array.from(new Set(pages.map(Number).filter(p=>Number.isInteger(p)&&p>0)));}return Array.from(new Set((rd.pdf_pages||[]).map(Number).filter(p=>Number.isInteger(p)&&p>0)));}
  function sourceIdentityForDay(dayNumber){const rd=CURRICULUM[Number(dayNumber)-1]?.reading||{};return SOURCE_FILES[rd.source_id]||null;}
  function validateLocalPdfForDay(dayNumber,pdfState){const n=Number(dayNumber),rd=CURRICULUM[n-1]?.reading||{},article=articleForDay(n),expectedType=article?'article':'national-geographic',identity=sourceIdentityForDay(n);return !!identity&&!!pdfState?.selected&&pdfState.verified===true&&pdfState.type===expectedType&&Number(pdfState.day)===n&&pdfState.sourceId===rd.source_id&&Number(pdfState.bytes)===Number(identity.bytes)&&String(pdfState.sha256||'').toLowerCase()===String(identity.sha256).toLowerCase()&&allowedPdfPagesForDay(n).includes(Number(pdfState.page));}
  function localPdfReadyForDay(dayNumber=getDay()){return validateLocalPdfForDay(dayNumber,{...(getPdfState()||{}),selected:!!pdfObjectUrl});}
  function clearActivePdf(){if(pdfObjectUrl&&typeof URL!=='undefined')URL.revokeObjectURL(pdfObjectUrl);pdfObjectUrl=null;activePdfType=null;activePdfName='';activePdfDay=null;activePdfPage=null;activePdfVerified=false;activePdfSourceId=null;activePdfSha256=null;activePdfBytes=null;}
  async function verifySourcePdf(file,sourceId){const identity=SOURCE_FILES[sourceId];if(!identity)throw new Error('Ushbu PDF uchun tasdiqlangan manba fingerprint’i topilmadi.');if(Number(file.size)!==Number(identity.bytes))throw new Error(`Fayl hajmi mos emas: ${file.size} bytes; kutilgani ${identity.bytes} bytes.`);if(!global.isSecureContext||!global.crypto?.subtle?.digest)throw new Error('Aniq PDF SHA-256 tekshiruvi uchun GitHub Pages HTTPS kabi secure context kerak. Bu holatda source completion tasdiqlanmaydi.');if(typeof file.arrayBuffer!=='function')throw new Error('Brauzer lokal PDF bytes’ini tekshira olmadi.');const buffer=await file.arrayBuffer();const digest=await global.crypto.subtle.digest('SHA-256',buffer);const actual=Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('');if(actual!==identity.sha256)throw new Error('PDF SHA-256 mos kelmadi. Bu boshqa nashr/nusxa yoki o‘zgartirilgan fayl. Tayinlangan aynan shu manba PDF’ini tanla.');return {identity,sha256:actual,bytes:file.size};}
  function openPdfPage(page,expectedType){const panel=document.querySelector('#app [data-s65-panel]');if(!pdfObjectUrl||!activePdfVerified||!panel||!panel.querySelector('[data-s65-pdf-preview]')||(expectedType&&activePdfType!==expectedType)||panel.dataset.s65Type!==activePdfType||panel.dataset.s65SourceId!==activePdfSourceId)return false;const target=Math.floor(Number(page)||0),dayNumber=getDay();if(!allowedPdfPagesForDay(dayNumber).includes(target))return false;const frame=panel.querySelector('[data-s65-pdf-preview]');frame.src=`${pdfObjectUrl}#page=${target}`;frame.hidden=false;activePdfDay=dayNumber;activePdfPage=target;const status=panel.querySelector('[data-s65-pdf-status]');if(status)status.textContent=`Verified local PDF · ${activePdfName} · page ${target} · SHA-256 matched. File remains on this device.`;frame.scrollIntoView?.({behavior:'smooth',block:'nearest'});return true;}
  global.IELTSBoostStage65Reading=Object.freeze({version:VERSION,init,normalize,getDueArticleForDay:dueArticleForDay,getArticleForDay:articleForDay,getNationalGeographicSession:ngForDay,getSessionState,getPdfState,allowedPdfPagesForDay,sourceIdentityForDay,verifySourcePdf,validateLocalPdfForDay,localPdfReadyForDay,openPdfPage,buildManualNGErrorItem,storeError,renderArticlePanel,renderSrsReview});
})(window,document);

  });
  registry.register("assets/js/stages/stage66-speaking-studio.js", function stage4Factory_5() {
/* IELTS Boost Stage 66 · Speaking Intelligence Studio
 * Source-led navigator, rehearsal timers, two-card Part 2 workflow,
 * source-indexed phrase notebook, and evidence-aware self-review.
 * No copyrighted test prompts are embedded or generated here.
 */
(function (global, document) {
  'use strict';
  const VERSION = '66.0.0';
  const CORE = global.__IELTS_BOOST_CORE__;
  if (!CORE || CORE.contractVersion !== '1.0.0') throw new Error('Stage 66 requires IELTS Boost Core API 1.0.0.');
  const REGISTRY_URL = './data/stage66-speaking-source-registry.json';
  let registry = null;
  let phraseBank = null;
  let activeTimer = null;
  let timerEnd = 0;
  let timerLabel = '';
  let currentPhraseList = [];
  let sourcePdfObjectUrl = null;
  let sourcePdfFileName = '';
  const TIMER_PRESETS = {
    part1: {seconds: 4 * 60, label: 'Part 1 rehearsal · 4:00'},
    prep: {seconds: 60, label: 'Part 2 preparation · 1:00'},
    talk: {seconds: 120, label: 'Part 2 long turn · 2:00'},
    part3: {seconds: 4 * 60, label: 'Part 3 discussion · 4:00'},
    full: {seconds: 12 * 60, label: 'Full Speaking rehearsal · 12:00'}
  };
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const safeHref = value => {
    if (typeof value !== 'string' || !value.trim()) return '';
    try { const u = new URL(value, global.location.href); return ['https:'].includes(u.protocol) ? u.href : ''; }
    catch (_) { return ''; }
  };
  const dayState = (day) => {
    const snapshot = CORE.getStateSnapshot();
    return snapshot.speaking?.[String(day)] || {};
  };
  function updateDay(day, updater, rerender = false) {
    return CORE.updateState(state => {
      state.speaking = state.speaking || {};
      const row = state.speaking[String(day)] || (state.speaking[String(day)] = {});
      updater(row, state);
    }, rerender);
  }
  const weekdayIndex = day => (Number(day) - 1) % 7;
  const weekNumber = day => Math.ceil(Number(day) / 7);
  function getDailyPattern(day) {
    return registry?.daily_pattern?.[weekdayIndex(day)] || registry?.daily_pattern?.[0] || null;
  }
  function getRotation(day) {
    const week = weekNumber(day);
    return registry?.weekly_source_rotation?.find(x => Number(x.week) === week) || registry?.weekly_source_rotation?.[0] || null;
  }
  function currentSourceChoice(day) {
    const saved = dayState(day).stage66SourceSet;
    if (saved) return saved;
    const rotation = getRotation(day);
    return rotation?.source_id === 'ielts_sample_p1' ? 'official_ielts_sample' : (rotation?.source_id || 'cam10_test1');
  }
  function sourceById(id) { return registry?.user_uploaded_sources?.find(x => x.id === id) || null; }
  function officialById(id) { return registry?.official_sources?.find(x => x.id === id) || null; }
  function sourceSetForDay(day) {
    const choice = currentSourceChoice(day);
    if (choice === 'official_ielts_sample') {
      return {
        id: choice,
        label: 'IELTS.org official Speaking sample tasks',
        mode: 'Official public sample',
        parts: [
          {part:'Part 1', ref:officialById('ielts_sample_p1')},
          {part:'Part 2', ref:officialById('ielts_sample_p2')},
          {part:'Part 3', ref:officialById('ielts_sample_p3')}
        ]
      };
    }
    const ref = sourceById(choice) || sourceById(getRotation(day)?.source_id) || sourceById('cam10_test1');
    return {id:ref?.id || 'cam10_test1',label:ref?.title || 'Cambridge IELTS 10',mode:getRotation(day)?.mode || 'Source practice',parts:[
      {part:'Part 1',ref},{part:'Part 2',ref},{part:'Part 3',ref}
    ]};
  }
  function sourceLocator(ref) {
    if (!ref) return 'Manba locatori topilmadi.';
    const p = ref.pdf_page ? `PDF sahifasi ${ref.pdf_page}` : '';
    const printed = ref.printed_page ? `bosma sahifa ${ref.printed_page}` : '';
    const page = [p, printed].filter(Boolean).join(' · ');
    const url = safeHref(ref.document_url);
    return `${esc(page || ref.locator || 'Sahifa ko‘rsatilmagan')}${url ? ` · <a href="${esc(url)}" target="_blank" rel="noopener">Rasmiy PDF’ni och ↗</a>` : ' · Siz yuklagan Cambridge IELTS 10 PDF nusxasini oching.'}`;
  }
  function renderSourcePanel(day) {
    const d = Number(day), rotation = getRotation(d), pattern = getDailyPattern(d), src = sourceSetForDay(d);
    const s = dayState(d);
    const selected = currentSourceChoice(d);
    const partRefs = src.parts.map(x => `<div class="s66-source-part"><b>${esc(x.part)}</b><span>${sourceLocator(x.ref)}</span></div>`).join('');
    const weekly = rotation ? `${rotation.mode} · ${rotation.focus}` : 'Source practice';
    const dayTask = pattern?.task || 'Manbadan savol tanlang va nutqni yozib oling.';
    const focus = (pattern?.part_focus || []).map(x => x.toUpperCase()).join(' + ');
    return `<section class="card s66-card" id="s66-source-navigator">
      <div class="s66-head"><div><div class="eyebrow">STAGE 66 · SOURCE NAVIGATOR</div><h2>Bugungi Speaking manbasi</h2><p class="muted small">Savol matnlari platformaga ko‘chirilmagan. O‘zingizdagi litsenziyali kitob yoki rasmiy sample PDF’dan aynan promptni oching.</p></div><span class="pill info">Week ${weekNumber(d)} · Day ${d}</span></div>
      <div class="s66-source-controls"><label class="field"><span class="label">Manba to‘plami</span><select class="select" data-s66-source-select>
        ${[1,2,3,4].map(n=>`<option value="cam10_test${n}" ${selected===`cam10_test${n}`?'selected':''}>Cambridge IELTS 10 · Test ${n}</option>`).join('')}
        <option value="official_ielts_sample" ${selected==='official_ielts_sample'?'selected':''}>IELTS.org · Official Speaking Sample Tasks</option>
      </select></label><div class="s66-rotation"><b>${esc(weekly)}</b><small>${esc(rotation?.source_id || 'Source not specified')} · ${rotation?.mode==='revision'?'Revision — yangi savol to‘plami emas':''}</small></div></div>
      <div class="s66-source-parts">${partRefs}</div>
      ${selected==='official_ielts_sample' ? `<div class="s66-callout"><b>Rasmiy sample PDF</b><p>Yuqoridagi Part 1, Part 2 va Part 3 havolalari IELTS.org PDF’ning tegishli sahifalarini ochadi. Yuklab olingan PDF’ni o‘zingizning viewer’ingizda ham ochishingiz mumkin.</p></div>` : `<div class="s66-source-pdf"><div class="between"><b>Cambridge IELTS 10 · legacy local PDF preview</b><span class="pill info">Only on this device</span></div><label class="field"><span class="label">Cambridge IELTS 10 PDF nusxangizni tanlang (yangi ko‘p-manbali navigator pastda)</span><input class="input" type="file" accept="application/pdf,.pdf" data-s66-cambridge-file></label><p class="s66-note" data-s66-pdf-status role="status">${sourcePdfFileName ? `Local PDF selected: ${esc(sourcePdfFileName)}. Sahifa almashtirish uchun source testini tanlang.` : 'PDF serverga yuklanmaydi. Faylni tanlagach, bugungi test sahifasi shu oynada ochiladi.'}</p><iframe id="s66-pdf-preview" class="s66-pdf-preview" data-s66-pdf-preview title="Cambridge IELTS 10 local PDF page preview" loading="lazy" ${sourcePdfObjectUrl?'':'hidden'}></iframe></div>`}
      <div class="s66-callout"><b>Bugungi format · ${esc(focus)}</b><p>${esc(dayTask)}</p></div>
      <div class="s66-source-actions"><a class="btn outline small" href="https://ielts.org/cdn/ielts-sample-tests/ielts-speaking-sample-tasks-2023.pdf" target="_blank" rel="noopener">Official sample tasks ↗</a><a class="btn outline small" href="https://ielts.org/cdn/ielts-guides/ielts-speaking-band-descriptors.pdf" target="_blank" rel="noopener">Official band descriptors ↗</a></div>
      <p class="s66-note">Cambridge IELTS 10 savol matnlari bu ZIP’ga qayta ko‘chirilmagan. PDF sahifasi ko‘rsatiladi; promptni o‘zingizdagi nusxadan kiriting. Stage 72 quyida Cambridge IELTS 10/18 va Barron’s uchun tekshirilgan ko‘p-manbali local PDF navigatorni taqdim etadi. Collins PDF bu loyihada yo‘q.</p>
      <div class="s66-callout"><b>Recording va maxfiylik</b><p>Mikrofon faqat siz ruxsat berganingizda ishlaydi. Browser SpeechRecognition ayrim qurilmalarda ishlamasligi yoki audioni online recognition xizmatiga yuborishi mumkin. ASR ishlatishni xohlamasangiz, transcriptni qo‘lda kiriting. Audio fayllar browser IndexedDB’da saqlanadi va JSON progress backup’iga kirmaydi; muhim yozuvlarni alohida yuklab oling.</p></div>
      <div class="s66-source-input-grid">
        <button class="btn outline small" data-s66-focus="sourcePart1Questions">Part 1 savollariga o‘tish</button>
        <button class="btn outline small" data-s66-focus="sourceCueCard">Part 2 cue card’ga o‘tish</button>
        <button class="btn outline small" data-s66-focus="sourcePart3Questions">Part 3 savollariga o‘tish</button>
      </div>
    </section>
    <section class="card s66-card" id="s66-daily-route"><div class="eyebrow">DAILY EXECUTION · USER CURRICULUM</div><h2>Haftalik Speaking tartibi</h2><div class="s66-week-grid">
      ${registry.daily_pattern.map((x,i)=>`<article class="s66-day ${i===weekdayIndex(d)?'is-current':''}"><b>${esc(x.weekday)}</b><span>${esc(x.part_focus.map(v=>v.toUpperCase()).join(' + '))}</span><p>${esc(x.task)}</p></article>`).join('')}
    </div></section>`;
  }
  function renderPart2SecondAttempt(day) {
    if (weekdayIndex(day) !== 0) return '';
    const s = dayState(day);
    return `<section class="speaking28-part s66-second-attempt" id="s66-part2-second"><div class="speaking28-parthead"><div><div class="speaking28-partbadge">MONDAY · PART 2 · SECOND SOURCE CARD</div><h2>Ikkinchi cue card — alohida urinish</h2><p class="muted">Dushanbadagi rejangiz bo‘yicha ikkinchi haqiqiy manba kartochkasini ishlang. Birinchi va ikkinchi kartochka transcriptlarini aralashtirmang.</p></div><span class="pill info">1 min prep · 1–2 min talk</span></div>
      <div class="field"><label class="label">Second source cue card · exact prompt</label><textarea class="textarea" data-speak-field="sourceCueCard2" placeholder="O‘zingizdagi Cambridge / rasmiy / litsenziyali manbadan aynan ikkinchi cue cardni kiriting…">${esc(s.sourceCueCard2||'')}</textarea></div>
      <div class="grid two"><div class="field"><label class="label">Second card plan · 4–5 keywords</label><textarea class="textarea" data-speak-field="part2notes2" placeholder="Faqat kalit so‘zlar…">${esc(s.part2notes2||'')}</textarea></div><div class="field"><label class="label">Second attempt reflection</label><textarea class="textarea" data-speak-field="part2Reflection2" placeholder="What improved? What still needs repair?">${esc(s.part2Reflection2||'')}</textarea></div></div>
      <div class="field"><label class="label">Second Part 2 raw transcript</label><textarea class="textarea" data-speak-field="part2Transcript2" placeholder="Ikkinchi urinishda aynan aytgan so‘zlaringiz…">${esc(s.part2Transcript2||'')}</textarea></div>
      <div class="row"><button class="btn outline small" data-s66-asr="part2Transcript2">🎙 Start transcript for attempt 2</button><button class="btn outline small" data-s66-asr-stop>Stop ASR</button></div>
      <div class="s66-second-audio"><div class="between"><b>Part 2 · attempt 2 audio</b><span class="pill info" id="clipStatus-part2b">${s.part2bClipName?'Audio saved':'Audio not recorded'}</span></div><div class="row"><button class="btn primary small" data-action="speaking-clip-start" data-slot="part2b">● Ikkinchi urinishni yozish</button><button class="btn outline small" data-action="speaking-clip-stop" data-slot="part2b">To‘xtatish va saqlash</button><button class="btn outline small" data-action="speaking-clip-download" data-slot="part2b">Audio yuklab olish</button><label class="btn outline small" for="clipUpload-part2b">Audio yuklash</label><input id="clipUpload-part2b" type="file" accept="audio/*" data-speaking-audio="part2b" hidden></div><audio controls class="audio-player" data-speaking-player="part2b" preload="none"></audio></div>
      <p class="s66-note">Ikkinchi cue card uchun audio, transcript, reja va reflection mustaqil saqlanadi. Birinchi urinish bilan aralashmaydi.</p>
    </section>`;
  }
  function renderTimers() {
    return `<section class="card s66-card" id="s66-timers"><div class="eyebrow">TIMED REHEARSAL · NOT A BAND SCORE</div><h2>Speaking rehearsal timers</h2><p class="muted small">Timerlar rasmiy formatga mos mashq intervallaridir. Rasmiy Speaking odatda 11–14 daqiqa; quyidagi 12 daqiqalik timer faqat bitta rehearsal presetidir.</p>
      <div class="s66-timer-grid">${Object.entries(TIMER_PRESETS).map(([id,x])=>`<button class="s66-timer-btn" data-s66-timer="${id}"><b>${esc(x.label)}</b><small>${id==='prep'?'Note-taking only':id==='talk'?'Long turn':id==='full'?'12-minute practice run':'Timed practice segment'}</small></button>`).join('')}</div>
      <div class="s66-timer-display"><output id="s66-timer-output" aria-live="polite">00:00</output><span id="s66-timer-label">Timer tayyor</span><div class="row"><button class="btn small outline" data-s66-timer-stop>Stop</button><button class="btn small outline" data-s66-timer-reset>Reset</button></div></div>
    </section>`;
  }
  function flatPhrases() {
    if (!phraseBank?.groups) return [];
    return phraseBank.groups.flatMap(group => (group.items || []).map(item => ({
      ...item,
      category:item.category || group.category,
      sourcePage:item.source_pdf_page || registry?.phrase_source?.category_pages?.find(x=>x.category===(item.category || group.category))?.pdf_page || '—'
    })));
  }
  function phraseState() {
    const snapshot = CORE.getStateSnapshot();
    const saved = snapshot.stage66PhraseNotebook || {};
    return {
      practised:Array.isArray(saved.practised)?saved.practised:[],
      examples:saved.examples || {},
      entries:saved.entries || {},
      selected:Number(saved.selected)||1
    };
  }
  function updatePhraseNotebook(mutator) {
    return CORE.updateState(state => {
      state.stage66PhraseNotebook = state.stage66PhraseNotebook || {practised:[],examples:{},entries:{},selected:1};
      mutator(state.stage66PhraseNotebook, state);
    }, false);
  }
  function migratePhraseNotebook() {
    CORE.updateState(state => {
      if (state.stage66PhraseNotebook) return;
      const merged = {practised:new Set(),examples:{},entries:{},selected:1};
      Object.values(state.speaking || {}).forEach(row => {
        const legacy = row?.stage66PhraseUse || {};
        (legacy.practised || []).forEach(id => merged.practised.add(Number(id)));
        Object.assign(merged.examples, legacy.examples || {});
        Object.assign(merged.entries, legacy.entries || {});
        if (legacy.selected) merged.selected = Number(legacy.selected);
      });
      state.stage66PhraseNotebook = {practised:Array.from(merged.practised).filter(Number.isFinite).sort((a,b)=>a-b),examples:merged.examples,entries:merged.entries,selected:merged.selected};
    }, false);
  }
  function renderPhraseExplorer(day) {
    const all = flatPhrases();
    const prog = phraseState();
    const categories = phraseBank?.groups?.map(g=>g.category) || [];
    const selected = all.find(x=>Number(x.id)===Number(prog.selected)) || all[0];
    const example = selected ? (prog.examples?.[selected.id] || '') : '';
    const learnerPhrase = selected ? (prog.entries?.[selected.id] || '') : '';
    const phrasePage = selected ? selected.sourcePage : '—';
    return `<section class="card s66-card" id="s66-phrase-explorer"><div class="s66-head"><div><div class="eyebrow">USER-UPLOADED PDF · 100 ESSENTIAL PHRASES</div><h2>100 ta manba kartochkasi</h2><p class="muted small">Qo‘llanmaning 10 kategoriyasi va 100 ta raqamlangan joyi xaritalangan. To‘liq iboralar o‘z PDF nusxangizda; tanlagan iborani quyida shaxsiy daftar uchun kiriting.</p></div><span class="pill good">${prog.practised.length}/100 practised</span></div>
      <div class="s66-callout"><b>Manba bilan ishlash</b><p>PDF matnining to‘liq ro‘yxati ommaviy paketda qayta chop etilmaydi. Kategoriya va sahifa ko‘rsatkichidan foydalanib, o‘zingizdagi qo‘llanmadan iborani kiriting. Uni yodlangan javob sifatida emas, ma’noga mos kelganda tabiiy ishlating.</p></div>
      <div class="s66-phrase-tools"><label class="field"><span class="label">Search category or your saved phrase</span><input class="input" data-s66-phrase-search placeholder="Search category, ID or your own entry…" value=""></label><label class="field"><span class="label">Category</span><select class="select" data-s66-phrase-category><option value="all">All 10 categories</option>${categories.map(c=>`<option value="${esc(c)}">${esc(c)}</option>`).join('')}</select></label></div>
      <div id="s66-phrase-list" class="s66-phrase-list"></div>
      <div class="s66-phrase-selected" id="s66-phrase-selected"><div class="between"><div><div class="eyebrow">SELECTED SOURCE SLOT</div><h3>${selected?`Phrase reference #${String(selected.id).padStart(3,'0')}`:'Phrase reference unavailable'}</h3><p class="muted tiny">${selected?esc(selected.category):''}</p></div>${selected?`<button class="btn small ${prog.practised.includes(selected.id)?'teal':'outline'}" data-s66-phrase-toggle="${selected.id}">${prog.practised.includes(selected.id)?'✓ Practised':'Mark practised'}</button>`:''}</div>
       ${selected?`<div class="s66-source-locator">O‘z PDF nusxangiz: <b>100 Essential Words and Phrases for Band 7–9 Success</b> · kategoriya sahifasi PDF p.${esc(phrasePage)}</div><div class="field"><label class="label">Iborani o‘z PDF nusxangizdan kiriting</label><input class="input" data-s66-phrase-entry="${selected.id}" maxlength="180" value="${esc(learnerPhrase)}" placeholder="Type the selected expression from your own copy…"></div><div class="field"><label class="label">Your own natural example (do not copy a model answer)</label><textarea class="textarea" rows="2" data-s66-phrase-example="${selected.id}" placeholder="Write a sentence of your own…">${esc(example)}</textarea></div><p class="s66-note">The entry is saved locally in your progress. Use it only when it fits your intended meaning. Forced or memorised language can sound unnatural.</p>`:''}
      </div>
    </section>`;
  }
  function renderDescriptorReview() {
    const a = registry.assessment;
    const anchors = a.criterion_anchors || {};
    const bands = ['5','6','7','8','9'];
    const cards = a.criteria.map(name => {
      const row = anchors[name] || {};
      return `<article class="s66-criterion"><b>${esc(name)}</b><span>IELTS criterion · equal contribution</span><p>${esc(row['7'] || 'Official descriptor reference available in the linked source.')}</p></article>`;
    }).join('');
    const tables = a.criteria.map(name => {
      const row = anchors[name] || {};
      return `<details class="s66-criterion-detail"><summary>${esc(name)} · Band 5–9</summary><div class="s66-anchor-rows">${bands.map(b=>`<div><b>Band ${b}</b><p>${esc(row[b] || 'Descriptor summary unavailable.')}</p></div>`).join('')}</div></details>`;
    }).join('');
    return `<section class="card s66-card" id="s66-descriptors"><div class="eyebrow">OFFICIAL SPEAKING ASSESSMENT · FOUR CRITERIA</div><h2>Evidence-based criterion review</h2><p class="muted small">IELTS Speaking to‘rtta mezon bilan baholanadi. Quyidagi Band 5–9 izohlari IELTS rasmiy deskriptorlarining o‘zbekcha mazmuniy bayoni; bu avtomatik band bahosi emas.</p><div class="s66-criteria-grid">${cards}</div><h3>Band descriptor reference</h3><div class="s66-criterion-details">${tables}</div><div class="s66-callout"><b>Pronunciation guard</b><p>${esc(a.pronunciation_guard)}</p></div><p class="s66-note">Manba: <a href="https://ielts.org/cdn/ielts-guides/ielts-speaking-band-descriptors.pdf" target="_blank" rel="noopener">IELTS Speaking Band Descriptors ↗</a> · <a href="https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-speaking" target="_blank" rel="noopener">Speaking test format ↗</a></p></section>`;
  }
  function renderTopPanel(day) {
    if (!registry || !phraseBank) return '<section class="card"><p class="muted">Stage 66 Speaking manba banki yuklanmoqda…</p></section>';
    return renderPart2SecondAttempt(day) + renderTimers();
  }
  function renderBottomPanel(day) {
    if (!registry || !phraseBank) return '';
    global.setTimeout(renderPhraseList, 0);
    return renderPhraseExplorer(day) + renderDescriptorReview();
  }
  function renderPanel(day) { return renderTopPanel(day) + renderBottomPanel(day); }
  function renderPhraseList() {
    const host = $('#s66-phrase-list');
    if (!host) return;
    const query = ($('#s66-phrase-search')?.value || '').trim().toLowerCase();
    const category = $('#s66-phrase-category')?.value || 'all';
    const day = CORE.getDay();
    const progress = phraseState();
    currentPhraseList = flatPhrases().filter(item => {
      const saved = progress.entries?.[item.id] || '';
      return (category==='all'||item.category===category) && (!query||`${item.id} ${saved} ${item.category}`.toLowerCase().includes(query));
    });
    host.innerHTML = currentPhraseList.length ? currentPhraseList.map(item=>`<article class="s66-phrase-item ${Number(progress.selected)===Number(item.id)?'is-selected':''}"><button class="s66-phrase-select" data-s66-phrase-select="${item.id}"><span class="s66-phrase-id">${String(item.id).padStart(3,'0')}</span><b>${esc(progress.entries?.[item.id] || 'Open source reference')}</b><small>${esc(item.category)} · PDF p.${esc(item.sourcePage)}</small></button><span class="s66-practised-indicator">${progress.practised?.includes(item.id)?'✓ Practised':'Not practised'}</span></article>`).join('') : '<p class="muted">Mos manba kartochkasi topilmadi.</p>';
  }
  function updateSelectedPhrase(id) {
    updatePhraseNotebook(saved => { saved.selected=Number(id); });
    const full = renderPhraseExplorer(CORE.getDay());
    const current = $('#s66-phrase-selected');
    if(current){ const temp=document.createElement('div'); temp.innerHTML=full; const next=temp.querySelector('#s66-phrase-selected'); if(next)current.replaceWith(next); }
    renderPhraseList();
    const prog=phraseState(),counter=$('#s66-phrase-explorer .pill.good'); if(counter)counter.textContent=`${prog.practised.length}/100 practised`;
  }
  function togglePhrase(id) {
    updatePhraseNotebook(saved=>{const set=new Set(saved.practised||[]);set.has(Number(id))?set.delete(Number(id)):set.add(Number(id));saved.practised=Array.from(set).sort((a,b)=>a-b);saved.selected=Number(id);});
    const selected=$('#s66-phrase-selected'); if(selected){const tmp=document.createElement('div');tmp.innerHTML=renderPhraseExplorer(CORE.getDay());selected.replaceWith(tmp.querySelector('#s66-phrase-selected'));}
    renderPhraseList();
    const counter=$('#s66-phrase-explorer .pill.good');if(counter)counter.textContent=`${phraseState().practised.length}/100 practised`;
  }
  function startTimer(id) {
    const preset=TIMER_PRESETS[id]; if(!preset)return;
    stopTimer(); timerLabel=preset.label; timerEnd=Date.now()+preset.seconds*1000;
    const label=$('#s66-timer-label'); if(label)label.textContent=timerLabel;
    updateTimerDisplay(); activeTimer=global.setInterval(updateTimerDisplay,250);
  }
  function stopTimer(){if(activeTimer){global.clearInterval(activeTimer);activeTimer=null;} }
  function updateTimerDisplay(){const out=$('#s66-timer-output');if(!out){stopTimer();return;}const remaining=Math.max(0,Math.ceil((timerEnd-Date.now())/1000));out.textContent=`${String(Math.floor(remaining/60)).padStart(2,'0')}:${String(remaining%60).padStart(2,'0')}`;if(remaining===0){stopTimer();const label=$('#s66-timer-label');if(label)label.textContent='Vaqt tugadi · recordingni to‘xtatib, transcriptni tekshiring.';}}
  function restoreSourcePdfPreview() {
    const frame=$('#s66-pdf-preview');
    const page=Number($('#s66-source-navigator [data-s66-cambridge-file]')?.dataset.pdfPage || sourceById(currentSourceChoice(CORE.getDay()))?.pdf_page || 1);
    if(frame && sourcePdfObjectUrl && currentSourceChoice(CORE.getDay())!=='official_ielts_sample'){
      frame.src=`${sourcePdfObjectUrl}#page=${page}`;frame.hidden=false;
      const status=$('#s66-pdf-status');if(status)status.textContent=`Local PDF preview · ${sourcePdfFileName} · PDF page ${page}. File remains on this device.`;
    }
  }
  function onClick(event) {
    const focus=event.target.closest('[data-s66-focus]');if(focus){const field=$(`[data-speak-field="${focus.dataset.s66Focus}"]`);field?.focus();field?.scrollIntoView({behavior:'smooth',block:'center'});return;}
    const timer=event.target.closest('[data-s66-timer]');if(timer){startTimer(timer.dataset.s66Timer);return;}
    if(event.target.closest('[data-s66-timer-stop]')){stopTimer();const lbl=$('#s66-timer-label');if(lbl)lbl.textContent='Timer to‘xtatildi.';return;}
    if(event.target.closest('[data-s66-timer-reset]')){stopTimer();$('#s66-timer-output').textContent='00:00';$('#s66-timer-label').textContent='Timer tayyor';return;}
    const phrase=event.target.closest('[data-s66-phrase-select]');if(phrase){updateSelectedPhrase(phrase.dataset.s66PhraseSelect);return;}
    const toggle=event.target.closest('[data-s66-phrase-toggle]');if(toggle){togglePhrase(toggle.dataset.s66PhraseToggle);return;}
    const asr=event.target.closest('[data-s66-asr]');if(asr){const target=asr.dataset.s66Asr;const bridge=global.__IELTS_BOOST_SPEAKING__;if(bridge?.startASR)bridge.startASR(target);else global.alert('SpeechRecognition hozir mavjud emas. Transcriptni qo‘lda kiriting.');return;}
    if(event.target.closest('[data-s66-asr-stop]')){global.__IELTS_BOOST_SPEAKING__?.stopASR?.();return;}
  }
  function onInput(event) {
    const search=event.target.closest('[data-s66-phrase-search]');if(search){renderPhraseList();return;}
    const entry=event.target.closest('[data-s66-phrase-entry]');if(entry){const id=Number(entry.dataset.s66PhraseEntry);updatePhraseNotebook(saved=>{saved.entries=saved.entries||{};saved.entries[id]=entry.value;});renderPhraseList();return;}
    const example=event.target.closest('[data-s66-phrase-example]');if(example){const id=Number(example.dataset.s66PhraseExample);updatePhraseNotebook(saved=>{saved.examples=saved.examples||{};saved.examples[id]=example.value;});}
  }
  function onChange(event) {
    const source=event.target.closest('[data-s66-source-select]');
    if(source){const day=CORE.getDay();updateDay(day,row=>{row.stage66SourceSet=source.value;});const panel=$('#s66-source-navigator');if(panel){const temp=document.createElement('div');temp.innerHTML=renderSourcePanel(day);const next=temp.querySelector('#s66-source-navigator');if(next)panel.replaceWith(next);}restoreSourcePdfPreview();return;}
    const pdf=event.target.closest('[data-s66-cambridge-file]');
    if(pdf){const file=pdf.files?.[0];const status=$('#s66-pdf-status');if(!file)return;if(file.type!=='application/pdf'&&!/\.pdf$/i.test(file.name)){if(status)status.textContent='PDF fayl tanlang.';pdf.value='';return;}if(typeof URL==='undefined'||!URL.createObjectURL){if(status)status.textContent='Bu brauzer local PDF preview’ni qo‘llamaydi; o‘z PDF viewer’ingizda kerakli sahifani oching.';return;}if(sourcePdfObjectUrl&&URL.revokeObjectURL)URL.revokeObjectURL(sourcePdfObjectUrl);sourcePdfObjectUrl=URL.createObjectURL(file);sourcePdfFileName=file.name;restoreSourcePdfPreview();return;}
    if(event.target.matches('[data-s66-phrase-category]'))renderPhraseList();
  }
  async function init() {
    const [r,p] = await Promise.all([
      fetch(REGISTRY_URL,{cache:'no-cache',credentials:'same-origin'}),
      fetch('./data/stage63-speaking-phrase-bank.json',{cache:'no-cache',credentials:'same-origin'})
    ]);
    if(!r.ok)throw new Error('Stage 66 source registry HTTP '+r.status);
    if(!p.ok)throw new Error('Speaking phrase bank HTTP '+p.status);
    registry=await r.json(); phraseBank=await p.json();
    if(registry.release!== '66.0.0-speaking-intelligence-studio')throw new Error('Stage 66 source registry release mismatch.');
    const count=flatPhrases().length;
    if(count!==100)throw new Error('Speaking phrase reference index must contain exactly 100 slots; got '+count+'.');
    if(flatPhrases().some(item=>typeof item.phrase==='string'))throw new Error("Phrase source text must remain in the learner's own PDF, not in the public package.");
    if(registry.user_uploaded_sources?.filter(x=>x.id.startsWith('cam10_')).length!==4)throw new Error('Expected four visually verified Cambridge IELTS 10 Speaking locators.');
    migratePhraseNotebook();
    document.addEventListener('click',onClick);
    document.addEventListener('input',onInput);
    document.addEventListener('change',onChange);
    global.addEventListener('pagehide',()=>{stopTimer();if(sourcePdfObjectUrl&&typeof URL!=='undefined'&&URL.revokeObjectURL)URL.revokeObjectURL(sourcePdfObjectUrl);});
    global.IELTSBoostStage66Speaking=Object.freeze({version:VERSION,initState:'ready',renderPanel,renderTopPanel,renderBottomPanel,sourceCount:registry.user_uploaded_sources.length,phraseCount:count,registry});
    return {version:VERSION,ready:true,sourceCount:registry.user_uploaded_sources.length,phraseCount:count};
  }
  global.IELTSBoostStage66Speaking=Object.freeze({version:VERSION,init,renderPanel:()=>'',renderTopPanel:()=>'',renderBottomPanel:()=>''});
})(window, document);

  });
})(window);
