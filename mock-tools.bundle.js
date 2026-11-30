/* IELTS Boost Stage 4 · generated factory bundle · group: mock-tools */
(function (global) {
  'use strict';
  const registry = global.IELTSBoostBundleFactoryRegistry;
  if (!registry || typeof registry.register !== 'function') throw new Error('Stage 4 bundle factory registry missing.');
  registry.register("assets/js/stages/stage97-computer-mode.js", function stage4Factory_1() {
/* IELTS Boost · Stage 97 · IELTS on Computer practice interface
 * Local-first simulation shell. It deliberately contains no publisher test questions.
 */
(function (global, document) {
  'use strict';
  const VERSION = '97.0.0-computer-mode';
  const STORAGE_KEY = 'stage97Computer';
  const QUESTION_COUNT = 40;
  const TOTAL_READING_MS = 60 * 60 * 1000;
  const DEFAULT_WRITING_MS = { task1: 20 * 60 * 1000, task2: 40 * 60 * 1000, full: 60 * 60 * 1000 };
  const HIGHLIGHT_TYPES = [
    { id: 'idea', label: 'Main idea', color: 'yellow', title: 'Asosiy g‘oya' },
    { id: 'example', label: 'Example', color: 'blue', title: 'Misol' },
    { id: 'evidence', label: 'Evidence', color: 'green', title: 'Dalil' },
    { id: 'contrast', label: 'Contrast', color: 'pink', title: 'Qarama-qarshilik' }
  ];
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  const clone = value => JSON.parse(JSON.stringify(value));

  function countWords(text) {
    const matches = String(text || '').match(/[\p{L}\p{N}]+(?:['’‘\-][\p{L}\p{N}]+)*/gu);
    return matches ? matches.length : 0;
  }
  function formatTime(milliseconds) {
    const seconds = Math.max(0, Math.ceil(Number(milliseconds || 0) / 1000));
    const totalMinutes = Math.floor(seconds / 60);
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    const remainder = seconds % 60;
    return totalMinutes < 100 ? `${String(totalMinutes).padStart(2, '0')}:${String(remainder).padStart(2, '0')}` : `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(remainder).padStart(2, '0')}`;
  }
  function emptyQuestion() { return { prompt: '', answer: '', options: [], flagged: false, passage: 1, type: 'short-answer' }; }
  function emptyTimer() { return { status: 'idle', startedAt: null, endsAt: null, pausedMs: 0, elapsedBeforeMs: 0, alerted: [] }; }
  function freshState() {
    return {
      version: 1,
      reading: {
        activePassage: 1,
        activeQuestion: 1,
        passages: ['', '', ''],
        questions: Array.from({ length: QUESTION_COUNT }, emptyQuestion),
        highlights: [[], [], []],
        notes: ['', '', ''],
        textSize: 1,
        colorMode: 'standard',
        timer: emptyTimer(),
        submittedAt: null
      },
      writing: {
        activeTask: 'task1',
        prompts: { task1: '', task2: '' },
        drafts: { task1: '', task2: '' },
        timer: emptyTimer(),
        timerMode: 'full',
        submittedAt: null
      },
      lastOpened: null
    };
  }
  function normaliseQuestion(value) {
    const q = value && typeof value === 'object' ? value : {};
    return {
      prompt: String(q.prompt || ''),
      answer: String(q.answer || ''),
      flagged: !!q.flagged,
      passage: Math.min(3, Math.max(1, Number(q.passage) || 1)),
      type: ['short-answer', 'multiple-choice', 'true-false-ng', 'yes-no-ng', 'matching', 'completion', 'other'].includes(q.type) ? q.type : 'short-answer',
      options: Array.isArray(q.options) ? q.options.map(x => String(x ?? '').trim()).filter(Boolean).slice(0, 10) : []
    };
  }
  function normaliseTimer(value) {
    const t = value && typeof value === 'object' ? value : {};
    return {
      status: ['idle', 'running', 'paused', 'finished'].includes(t.status) ? t.status : 'idle',
      startedAt: Number.isFinite(Number(t.startedAt)) && t.startedAt ? Number(t.startedAt) : null,
      endsAt: Number.isFinite(Number(t.endsAt)) && t.endsAt ? Number(t.endsAt) : null,
      pausedMs: Math.max(0, Number(t.pausedMs) || 0),
      elapsedBeforeMs: Math.max(0, Number(t.elapsedBeforeMs) || 0),
      alerted: Array.isArray(t.alerted) ? t.alerted.map(Number).filter(x => [20, 40].includes(x)) : []
    };
  }
  function normaliseHighlights(value, textLength) {
    if (!Array.isArray(value)) return [];
    return value.map(h => ({ start: Math.max(0, Math.floor(Number(h.start) || 0)), end: Math.min(textLength, Math.floor(Number(h.end) || 0)), type: HIGHLIGHT_TYPES.some(t => t.id === h.type) ? h.type : 'idea' }))
      .filter(h => h.end > h.start && h.start < textLength)
      .sort((a, b) => a.start - b.start || a.end - b.end);
  }
  function normaliseState(value) {
    const base = freshState();
    if (!value || typeof value !== 'object') return base;
    const r = value.reading && typeof value.reading === 'object' ? value.reading : {};
    const w = value.writing && typeof value.writing === 'object' ? value.writing : {};
    base.reading.activePassage = Math.min(3, Math.max(1, Number(r.activePassage) || 1));
    base.reading.activeQuestion = Math.min(QUESTION_COUNT, Math.max(1, Number(r.activeQuestion) || 1));
    base.reading.passages = Array.isArray(r.passages) ? [0, 1, 2].map(i => String(r.passages[i] || '')) : base.reading.passages;
    base.reading.questions = Array.from({ length: QUESTION_COUNT }, (_, i) => normaliseQuestion(Array.isArray(r.questions) ? r.questions[i] : null));
    base.reading.highlights = [0, 1, 2].map(i => normaliseHighlights(Array.isArray(r.highlights) ? r.highlights[i] : [], base.reading.passages[i].length));
    base.reading.notes = Array.isArray(r.notes) ? [0, 1, 2].map(i => String(r.notes[i] || '')) : base.reading.notes;
    base.reading.textSize = Math.min(1.35, Math.max(0.85, Number(r.textSize) || 1));
    base.reading.colorMode = ['standard', 'sepia', 'dark'].includes(r.colorMode) ? r.colorMode : 'standard';
    base.reading.timer = normaliseTimer(r.timer);
    base.reading.submittedAt = Number(r.submittedAt) || null;
    base.writing.activeTask = w.activeTask === 'task2' ? 'task2' : 'task1';
    base.writing.prompts = { task1: String(w.prompts?.task1 || ''), task2: String(w.prompts?.task2 || '') };
    base.writing.drafts = { task1: String(w.drafts?.task1 || ''), task2: String(w.drafts?.task2 || '') };
    base.writing.timer = normaliseTimer(w.timer);
    base.writing.timerMode = ['task1', 'task2', 'full'].includes(w.timerMode) ? w.timerMode : 'full';
    base.writing.submittedAt = Number(w.submittedAt) || null;
    base.lastOpened = ['reading', 'writing'].includes(value.lastOpened) ? value.lastOpened : null;
    return base;
  }
  function questionStatus(question) {
    return question.answer.trim() ? 'answered' : 'unanswered';
  }
  function renderHighlightedText(text, highlights) {
    const raw = String(text || '');
    const sorted = normaliseHighlights(highlights, raw.length);
    const pieces = [];
    let cursor = 0;
    for (const mark of sorted) {
      if (mark.start < cursor) continue;
      pieces.push(esc(raw.slice(cursor, mark.start)));
      pieces.push(`<mark class="s97-mark s97-mark-${mark.type}" data-s97-mark="${mark.type}">${esc(raw.slice(mark.start, mark.end))}</mark>`);
      cursor = mark.end;
    }
    pieces.push(esc(raw.slice(cursor)));
    return pieces.join('');
  }

  const api = {
    version: VERSION,
    countWords,
    formatTime,
    normaliseState,
    questionStatus,
    renderHighlightedText,
    highlightTypes: HIGHLIGHT_TYPES.map(item => ({ ...item })),
    getState: () => clone(appState || freshState()),
    open: mode => openMode(mode),
    close: () => closeMode()
  };
  global.IELTSBoostStage97ComputerMode = api;

  let core = null;
  let appState = null;
  let activeMode = 'reading';
  let view = 'exam';
  let mobilePane = 'text';
  let selectedHighlight = 'idea';
  let activeInterval = null;
  let persistTimeout = null;
  let observer = null;
  let focusBeforeOpen = null;
  let writingVisualUrl = null;
  let ambientContext = null;
  let ambientTimer = null;
  let ambientOn = false;
  let toastTimer = null;

  function getCore() { return global.__IELTS_BOOST_CORE__ || null; }
  function readState() {
    core = getCore();
    if (!core) return freshState();
    const snapshot = core.getStateSnapshot?.() || {};
    return normaliseState(snapshot[STORAGE_KEY]);
  }
  function persistNow() {
    if (persistTimeout) { clearTimeout(persistTimeout); persistTimeout = null; }
    if (!core) core = getCore();
    if (!core || !appState) return false;
    try {
      core.updateState(state => { state[STORAGE_KEY] = clone(appState); }, false);
      const saved = $('[data-s97-save-state]'); if (saved) saved.textContent = 'Saved on this device';
      return true;
    } catch (error) {
      console.warn('[Stage 97] Progress save failed:', error);
      showToast('Saqlash vaqtincha bajarilmadi. Backup/export’dan foydalaning.');
      return false;
    }
  }
  function schedulePersist() {
    if (persistTimeout) clearTimeout(persistTimeout);
    persistTimeout = setTimeout(persistNow, 300);
  }
  function ensureModal() { return $('#s97-computer-modal'); }
  function showToast(message) {
    const host = $('#s97-toast');
    if (!host) return;
    host.textContent = message;
    host.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { host.hidden = true; }, 4200);
  }
  function launcherMarkup() {
    const state = readState();
    const readCount = state.reading.questions.filter(q => q.answer.trim()).length;
    const writingCount = countWords(state.writing.drafts.task1) + countWords(state.writing.drafts.task2);
    return `<section class="card s97-launch-card" aria-labelledby="s97-launch-title">
      <div class="s97-launch-copy"><div class="eyebrow">STAGE 97 · IELTS ON COMPUTER</div><h2 id="s97-launch-title">Computer Exam Simulator</h2>
      <p>Reading’ni split-screen rejimida va Writing’ni imtihon muharririda mashq qiling. Javoblar, belgilar va insholar qurilmangizda saqlanadi.</p>
      <div class="s97-launch-stats"><span><b>${readCount}/40</b> Reading javoblari</span><span><b>${writingCount}</b> Writing so‘zlari</span></div></div>
      <div class="s97-launch-actions"><button type="button" class="btn primary" data-s97-open="reading">Open Reading Computer Mode →</button><button type="button" class="btn outline" data-s97-open="writing">Open Writing Computer Mode →</button></div>
      <p class="s97-disclaimer">Interface practice only · Official IELTS question papers are not bundled. Use your own permitted source material.</p>
    </section>`;
  }
  function mountLauncher() {
    const host = $('#app');
    if (!host || !core) core = getCore();
    if (!host || !core || core.getPage?.() !== 'mock' || $('#s97-launch-card', host)) return;
    const template = document.createElement('template');
    template.innerHTML = launcherMarkup().trim();
    const section = template.content.firstElementChild;
    section.id = 's97-launch-card';
    const miniCheckpoint = $('.grid.two', host);
    if (miniCheckpoint) miniCheckpoint.insertAdjacentElement('beforebegin', section);
    else host.insertAdjacentElement('afterbegin', section);
  }

  function timerRemaining(timer) {
    if (timer.status === 'running' && timer.endsAt) return Math.max(0, timer.endsAt - Date.now());
    if (timer.status === 'paused') return Math.max(0, timer.pausedMs);
    return 0;
  }
  function timerElapsed(timer) {
    if (!timer.startedAt) return Math.max(0, timer.elapsedBeforeMs);
    if (timer.status === 'running') return Math.max(0, timer.elapsedBeforeMs + Date.now() - timer.startedAt);
    if (timer.status === 'paused' || timer.status === 'finished') return Math.max(0, timer.elapsedBeforeMs);
    return 0;
  }
  function timerMarkup(timer, kind) {
    const status = timer.status;
    const label = status === 'running' ? 'RUNNING' : status === 'paused' ? 'PAUSED' : status === 'finished' ? 'TIME COMPLETE' : 'READY';
    const initialMs = kind === 'reading' ? TOTAL_READING_MS : DEFAULT_WRITING_MS[appState?.writing?.timerMode || 'full'];
    const displayMs = status === 'idle' ? initialMs : timerRemaining(timer);
    return `<div class="s97-timer ${status === 'running' ? 'is-running' : ''}" data-s97-timer="${kind}">
      <span class="s97-timer-label">${label}</span><strong data-s97-time>${formatTime(displayMs)}</strong>
      <span class="s97-timer-help">${kind === 'reading' ? '60:00 · 3 passages' : '20 / 40 / 60 min'}</span>
      <div class="s97-timer-controls">${status === 'running' ? `<button type="button" data-s97-action="pause-${kind}">Pause</button>` : status === 'paused' ? `<button type="button" data-s97-action="resume-${kind}">Resume</button>` : `<button type="button" data-s97-action="start-${kind}">${status === 'finished' ? 'Restart' : 'Start timer'}</button>`}<button type="button" data-s97-action="reset-${kind}">Reset</button></div>
    </div>`;
  }
  function questionNavigatorMarkup() {
    return `<div class="s97-question-nav-wrap"><div class="s97-question-nav-head"><div><b>Question navigator</b><small>40 questions · click a number to move</small></div><div class="s97-question-legend"><span class="answered-dot"></span>Answered <span class="flagged-dot"></span>Flagged</div></div><div class="s97-question-nav" role="group" aria-label="Reading question navigator">${appState.reading.questions.map((q, i) => {
      const status = questionStatus(q);
      return `<button type="button" class="s97-qnav ${status} ${q.flagged ? 'flagged' : ''} ${appState.reading.activeQuestion === i + 1 ? 'active' : ''}" data-s97-question="${i + 1}" data-flagged="${q.flagged ? 'true' : 'false'}" aria-label="Question ${i + 1}, ${status}${q.flagged ? ', flagged for review' : ''}" aria-current="${appState.reading.activeQuestion === i + 1 ? 'true' : 'false'}">${i + 1}${q.flagged ? '<span class="s97-qflag">⚑</span>' : ''}</button>`;
    }).join('')}</div><div class="s97-nav-progress"><span>${appState.reading.questions.filter(q => q.answer.trim()).length} answered</span><span>${appState.reading.questions.filter(q => q.flagged).length} flagged</span><span>${appState.reading.questions.filter(q => !q.answer.trim()).length} unanswered</span></div></div>`;
  }
  function questionAnswerMarkup(question, index) {
    const key = `s97-answer-${index + 1}`;
    const selected = String(question.answer ?? '');
    const optionList = question.options || [];
    if (question.type === 'multiple-choice') {
      if (!optionList.length) return '<p class="s97-question-config-needed">Multiple-choice options not configured. Open Edit question text and add one option per line.</p>';
      return `<fieldset class="s97-answer-options"><legend class="s97-field-label">Choose one answer</legend>${optionList.map((option, i) => `<label class="s97-answer-option ${selected === String(i) ? 'selected' : ''}"><input type="radio" name="${key}" value="${i}" data-s97-choice-answer="${index + 1}" ${selected === String(i) ? 'checked' : ''}><span class="s97-option-letter">${String.fromCharCode(65 + i)}</span><span>${esc(option)}</span></label>`).join('')}</fieldset>`;
    }
    if (question.type === 'true-false-ng' || question.type === 'yes-no-ng') {
      const choices = question.type === 'true-false-ng' ? ['TRUE', 'FALSE', 'NOT GIVEN'] : ['YES', 'NO', 'NOT GIVEN'];
      return `<fieldset class="s97-answer-options"><legend class="s97-field-label">Choose one answer</legend>${choices.map((option, i) => `<label class="s97-answer-option ${selected === option ? 'selected' : ''}"><input type="radio" name="${key}" value="${option}" data-s97-choice-answer="${index + 1}" ${selected === option ? 'checked' : ''}><span>${option}</span></label>`).join('')}</fieldset>`;
    }
    if (question.type === 'matching') {
      if (!optionList.length) return '<p class="s97-question-config-needed">Matching options not configured. Open Edit question text and add one option per line.</p>';
      return `<label class="s97-field-label" for="${key}">Choose the matching option</label><select id="${key}" class="s97-answer-select" data-s97-choice-answer="${index + 1}"><option value="">Select an option…</option>${optionList.map((option, i) => `<option value="${i}" ${selected === String(i) ? 'selected' : ''}>${String.fromCharCode(65 + i)} · ${esc(option)}</option>`).join('')}</select>`;
    }
    return `<label class="s97-field-label" for="s97-question-answer">Your answer</label><textarea id="s97-question-answer" rows="2" data-s97-question-field="answer" spellcheck="false" autocorrect="off" autocomplete="off" placeholder="Enter your answer…">${esc(question.answer)}</textarea>`;
  }
  function readingQuestionMarkup() {
    const reading = appState.reading;
    const index = reading.activeQuestion - 1;
    const question = reading.questions[index];
    const typeLabel = ({ 'short-answer': 'Short answer', 'multiple-choice': 'Multiple choice', 'true-false-ng': 'True / False / Not Given', 'yes-no-ng': 'Yes / No / Not Given', matching: 'Matching', completion: 'Completion', other: 'Other' })[question.type] || 'Short answer';
    return `<div class="s97-question-card">
      <div class="s97-question-kicker"><span>QUESTION ${reading.activeQuestion} / 40</span><span>Passage ${question.passage} · ${typeLabel}</span></div>
      <div id="s97-question-prompt" class="s97-question-prompt-view" tabindex="-1">${question.prompt.trim() ? esc(question.prompt).replace(/\n/g, '<br>') : '<span class="s97-question-config-needed">No question prompt entered. Use Edit question text to add it.</span>'}</div>
      <div class="s97-question-answer">${questionAnswerMarkup(question, index)}</div>
      <div class="s97-question-actions"><button type="button" class="btn outline" data-s97-action="toggle-flag">${question.flagged ? '⚑ Remove flag' : '⚐ Flag for review'}</button><div class="s97-question-step"><button type="button" data-s97-action="prev-question" ${reading.activeQuestion === 1 ? 'disabled' : ''}>← Previous</button><button type="button" data-s97-action="next-question" ${reading.activeQuestion === QUESTION_COUNT ? 'disabled' : ''}>Next →</button></div></div>
    </div>`;
  }
  function passageMarkup() {
    const r = appState.reading;
    const index = r.activePassage - 1;
    const text = r.passages[index];
    const marks = r.highlights[index];
    return `<section class="s97-pane s97-passage-pane ${mobilePane === 'text' ? 'mobile-active' : ''}" aria-label="Reading passage ${r.activePassage}">
      <div class="s97-pane-head"><div><span class="s97-eyebrow">READING PASSAGE ${r.activePassage}</span><h2>Passage ${r.activePassage}</h2></div><div class="s97-pane-tools"><button type="button" data-s97-action="text-smaller" aria-label="Decrease passage text size">A−</button><button type="button" data-s97-action="text-larger" aria-label="Increase passage text size">A+</button><label class="s97-display-mode">Display <select data-s97-color-mode aria-label="Reading display colour"><option value="standard" ${r.colorMode === 'standard' ? 'selected' : ''}>Standard</option><option value="sepia" ${r.colorMode === 'sepia' ? 'selected' : ''}>Warm</option><option value="dark" ${r.colorMode === 'dark' ? 'selected' : ''}>Dark</option></select></label><button type="button" data-s97-action="setup-reading">Edit content</button></div></div>
      <div class="s97-highlight-toolbar" aria-label="Highlight tools">${HIGHLIGHT_TYPES.map(t => `<button type="button" class="s97-highlight-btn ${selectedHighlight === t.id ? 'active' : ''} s97-highlight-${t.id}" data-s97-highlight="${t.id}" title="${t.title}">${t.title}</button>`).join('')}<button type="button" class="s97-highlight-apply" data-s97-action="apply-highlight">Highlight selection</button></div>
      <div class="s97-passage-scroll"><div id="s97-passage-text" class="s97-passage-text" style="font-size:${r.textSize}em">${text ? renderHighlightedText(text, marks) : '<span class="s97-empty-text">No passage added yet. Open <b>Edit content</b> and paste a passage from your own permitted material.</span>'}</div></div>
      <div class="s97-notes-wrap"><label class="s97-field-label" for="s97-passage-notes">Notes for Passage ${r.activePassage}</label><textarea id="s97-passage-notes" rows="3" data-s97-notes placeholder="Write keywords, paragraph map or evidence notes…">${esc(r.notes[index])}</textarea></div>
    </section>`;
  }
  function readingMarkup() {
    const r = appState.reading;
    const timer = normaliseTimer(r.timer);
    if (timer.status === 'running' && timer.endsAt && timer.endsAt <= Date.now()) {
      timer.status = 'finished'; timer.endsAt = null; timer.pausedMs = 0; r.timer = timer; schedulePersist();
    }
    const ready = r.passages.some(x => x.trim()) || r.questions.some(q => q.prompt.trim());
    return `<div class="s97-exam-shell s97-reading-shell s97-theme-${r.colorMode}">
      <header class="s97-exam-header"><div class="s97-exam-brand"><span class="s97-brand-mark">IB</span><div><b>IELTS BOOST</b><small>COMPUTER MODE · READING</small></div></div><div class="s97-header-center"><span class="s97-live-chip"><i></i> PRACTICE SIMULATION</span>${timerMarkup(timer, 'reading')}</div><div class="s97-header-actions"><button type="button" class="btn outline" data-s97-action="setup-reading">Setup / content</button><details class="s97-help"><summary>Help</summary><div>Choose a passage and question, use the navigator to move, flag uncertain answers, highlight selected text and keep passage notes. Use Finish to save an answer-sheet record. This simulator does not mark Reading accuracy without an answer key.</div></details><button type="button" class="btn outline" data-s97-action="export-reading">Export answers</button><button type="button" class="btn primary" data-s97-action="finish-reading">Finish</button><button type="button" class="s97-close" data-s97-action="close" aria-label="Close Computer Mode">×</button></div></header>
      <div class="s97-reading-meta"><div class="s97-passage-tabs" role="tablist" aria-label="Reading passage">${[1, 2, 3].map(n => `<button type="button" role="tab" aria-selected="${r.activePassage === n}" class="${r.activePassage === n ? 'active' : ''}" data-s97-passage="${n}">Passage ${n}<small>${r.passages[n - 1].trim() ? 'Content added' : 'Not added'}</small></button>`).join('')}</div><div class="s97-timing-guide"><b>60 minutes total</b><span>20 min · Passage 1</span><span>20 min · Passage 2</span><span>20 min · Passage 3</span></div></div>
      <div class="s97-mobile-pane-tabs"><button type="button" class="${mobilePane === 'text' ? 'active' : ''}" data-s97-mobile-pane="text">Passage</button><button type="button" class="${mobilePane === 'questions' ? 'active' : ''}" data-s97-mobile-pane="questions">Questions</button></div>
      <div class="s97-reading-workspace">${passageMarkup()}<section class="s97-pane s97-questions-pane ${mobilePane === 'questions' ? 'mobile-active' : ''}" aria-label="Reading questions"><div class="s97-pane-head"><div><span class="s97-eyebrow">ANSWER SHEET</span><h2>Questions 1–40</h2></div><button type="button" class="s97-edit-question" data-s97-action="setup-reading">Edit question text</button></div>${readingQuestionMarkup()}<div class="s97-next-hint">Your answer is saved locally as you work. Use <b>Flag for review</b> to return to uncertain questions.</div></section></div>
      ${questionNavigatorMarkup()}
      <footer class="s97-exam-footer"><span>${ready ? 'Use your own source paper; no publisher test content is embedded.' : 'Start by adding your passage and question text.'}</span><span>Stage 97 · Internal practice interface · not an official IELTS exam</span></footer>
    </div>`;
  }
  function writingMarkup() {
    const w = appState.writing;
    const task = w.activeTask;
    const timer = normaliseTimer(w.timer);
    if (timer.status === 'running' && timer.endsAt && timer.endsAt <= Date.now()) {
      timer.status = 'finished'; timer.endsAt = null; timer.pausedMs = 0; w.timer = timer; schedulePersist();
    }
    const target = task === 'task1' ? 150 : 250;
    const wordCount = countWords(w.drafts[task]);
    const percent = Math.min(100, Math.round(wordCount / target * 100));
    const status = wordCount >= target ? 'Minimum reached' : `${target - wordCount} words to minimum`;
    return `<div class="s97-exam-shell s97-writing-shell">
      <header class="s97-exam-header"><div class="s97-exam-brand"><span class="s97-brand-mark">IB</span><div><b>IELTS BOOST</b><small>COMPUTER MODE · WRITING</small></div></div><div class="s97-header-center">${timerMarkup(timer, 'writing')}</div><div class="s97-header-actions"><button type="button" class="btn outline" data-s97-action="setup-writing">Add prompt</button><details class="s97-help"><summary>Help</summary><div>Use Task 1 and Task 2 tabs to switch drafts. The word counter is a practice guide, not a band score. Your writing autosaves locally. Spellcheck and autocorrect are disabled in this exam-practice editor.</div></details><button type="button" class="btn outline" data-s97-action="export-writing">Export writing</button><button type="button" class="btn primary" data-s97-action="finish-writing">Finish</button><button type="button" class="s97-close" data-s97-action="close" aria-label="Close Computer Mode">×</button></div></header>
      <div class="s97-writing-toolbar"><div class="s97-task-tabs" role="tablist" aria-label="Writing task"><button type="button" role="tab" aria-selected="${task === 'task1'}" class="${task === 'task1' ? 'active' : ''}" data-s97-task="task1">Task 1 <small>150+ words · 20 min</small></button><button type="button" role="tab" aria-selected="${task === 'task2'}" class="${task === 'task2' ? 'active' : ''}" data-s97-task="task2">Task 2 <small>250+ words · 40 min</small></button></div>
        <div class="s97-writing-timer-presets"><span>Timer preset:</span><button type="button" data-s97-writing-preset="task1">20 min</button><button type="button" data-s97-writing-preset="task2">40 min</button><button type="button" data-s97-writing-preset="full">60 min</button></div></div>
      <div class="s97-writing-workspace"><section class="s97-writing-source"><div class="s97-pane-head"><div><span class="s97-eyebrow">TASK INSTRUCTIONS</span><h2>${task === 'task1' ? 'Academic Writing Task 1' : 'Academic Writing Task 2'}</h2></div><button type="button" data-s97-action="setup-writing">Edit prompt</button></div>
        <div class="s97-prompt-box">${w.prompts[task].trim() ? `<div class="s97-user-prompt">${esc(w.prompts[task]).replace(/\n/g, '<br>')}</div>` : `<div class="s97-empty-text">No prompt added. Click <b>Add prompt</b> and paste the question from your own permitted source.</div>`}</div>
        ${task === 'task1' ? `<div class="s97-visual-upload"><label for="s97-task1-visual">Attach your own chart / map image (local preview only)</label><input type="file" id="s97-task1-visual" accept="image/*"><div id="s97-visual-preview">${writingVisualUrl ? `<img src="${writingVisualUrl}" alt="User-provided Task 1 visual">` : '<span>No visual attached</span>'}</div></div>` : '<div class="s97-task2-guide"><b>Remember</b><ul><li>Address every part of the question.</li><li>State and maintain a clear position.</li><li>Develop ideas with relevant explanation and examples.</li></ul></div>'}
      </section><section class="s97-writing-editor"><div class="s97-editor-head"><div><span class="s97-eyebrow">YOUR RESPONSE</span><h2>${task === 'task1' ? 'Write your report' : 'Write your essay'}</h2></div><div class="s97-word-count ${wordCount >= target ? 'met' : ''}"><strong data-s97-word-count>${wordCount}</strong><span>/ ${target} words minimum</span></div></div>
        <div class="s97-word-progress"><i style="width:${percent}%"></i></div><div class="s97-word-status" data-s97-word-status>${status} · word count is a guide, not a band score</div>
        <textarea id="s97-writing-draft" class="s97-writing-draft" data-s97-writing-draft="${task}" spellcheck="false" autocorrect="off" autocomplete="off" autocapitalize="off" data-gramm="false" data-enable-grammarly="false" placeholder="Start writing your complete ${task === 'task1' ? 'report' : 'essay'} here…">${esc(w.drafts[task])}</textarea>
        <div class="s97-editor-footer"><span>Auto-save enabled · spellcheck OFF · Ctrl/Cmd+C, V and Z work normally</span><span data-s97-save-state>Saved on this device</span></div>
        <div class="s97-editor-actions"><button type="button" class="btn primary" data-s97-action="save-writing-draft">Save draft</button><button type="button" class="btn outline" data-s97-action="export-writing">Export response</button><label class="s97-ambient-toggle"><input type="checkbox" data-s97-ambient ${ambientOn ? 'checked' : ''}> Synthetic keyboard ambience <small>optional · OFF by default</small></label></div>
      </section></div>
      <footer class="s97-exam-footer"><span>Task 1 minimum: 150 words · Task 2 minimum: 250 words · Task 2 carries greater weight.</span><span>Writing is saved locally; this interface does not assign an official IELTS band.</span></footer>
    </div>`;
  }
  function setupReadingMarkup() {
    const r = appState.reading;
    return `<div class="s97-setup-shell"><header class="s97-exam-header"><div class="s97-exam-brand"><span class="s97-brand-mark">IB</span><div><b>READING SETUP</b><small>YOUR OWN SOURCE MATERIAL</small></div></div><button type="button" class="s97-close" data-s97-action="back-reading" aria-label="Back to Reading">×</button></header><div class="s97-setup-content"><div class="s97-setup-intro"><span class="s97-eyebrow">PERSONAL CONTENT IMPORT</span><h1>Prepare your Reading screen</h1><p>Passage va savol matnlarini o‘zingizdagi qonuniy manbadan kiriting. Platforma publisher testlari yoki audio matnlarini bu ZIP’ga qo‘shmaydi. Har bir savol va javob alohida saqlanadi.</p></div>
      <div class="s97-setup-grid">${[1, 2, 3].map(n => `<label class="s97-setup-card"><b>Passage ${n}</b><textarea rows="10" data-s97-setup-passage="${n}" placeholder="Paste Passage ${n} text…">${esc(r.passages[n - 1])}</textarea><small>${r.passages[n - 1].length.toLocaleString()} characters saved</small></label>`).join('')}</div>
      <section class="s97-setup-questions"><div class="s97-between"><div><h2>Questions 1–40</h2><p>Each question can have its own prompt, passage link and answer type.</p></div><span class="s97-count-badge">40 slots</span></div>
      <div class="s97-question-setup-grid">${r.questions.map((q, i) => `<details class="s97-question-setup" ${i < 2 ? 'open' : ''}><summary><b>Question ${i + 1}</b><span>${q.prompt.trim() ? 'Prompt added' : 'Empty prompt'}</span></summary><label>Prompt<textarea rows="3" data-s97-setup-question="${i + 1}" placeholder="Question text (without answer options)…">${esc(q.prompt)}</textarea></label><div class="s97-setup-question-meta"><label>Passage<select data-s97-setup-passage-link="${i + 1}"><option value="1" ${q.passage === 1 ? 'selected' : ''}>1</option><option value="2" ${q.passage === 2 ? 'selected' : ''}>2</option><option value="3" ${q.passage === 3 ? 'selected' : ''}>3</option></select></label><label>Question type<select data-s97-setup-type="${i + 1}"><option value="short-answer" ${q.type === 'short-answer' ? 'selected' : ''}>Short answer</option><option value="multiple-choice" ${q.type === 'multiple-choice' ? 'selected' : ''}>Multiple choice</option><option value="true-false-ng" ${q.type === 'true-false-ng' ? 'selected' : ''}>True / False / Not Given</option><option value="yes-no-ng" ${q.type === 'yes-no-ng' ? 'selected' : ''}>Yes / No / Not Given</option><option value="matching" ${q.type === 'matching' ? 'selected' : ''}>Matching</option><option value="completion" ${q.type === 'completion' ? 'selected' : ''}>Completion</option><option value="other" ${q.type === 'other' ? 'selected' : ''}>Other</option></select></label></div><label class="s97-options-input">Options for Multiple choice / Matching (one per line)<textarea rows="3" data-s97-setup-options="${i + 1}" placeholder="Option A
Option B
Option C
Option D">${esc((q.options || []).join('\n'))}</textarea><small>True/False/Not Given and Yes/No/Not Given use built-in choices.</small></label></details>`).join('')}</div></section>
      <div class="s97-setup-actions"><button type="button" class="btn primary" data-s97-action="save-reading-setup">Save setup & open exam</button><button type="button" class="btn outline" data-s97-action="back-reading">Cancel</button></div></div></div>`;
  }
  function setupWritingMarkup() {
    const w = appState.writing;
    return `<div class="s97-setup-shell"><header class="s97-exam-header"><div class="s97-exam-brand"><span class="s97-brand-mark">IB</span><div><b>WRITING SETUP</b><small>YOUR OWN SOURCE PROMPTS</small></div></div><button type="button" class="s97-close" data-s97-action="back-writing" aria-label="Back to Writing">×</button></header><div class="s97-setup-content"><div class="s97-setup-intro"><span class="s97-eyebrow">PERSONAL CONTENT IMPORT</span><h1>Add Writing prompts</h1><p>O‘zingizdagi manbadan savol matnini kiriting. Task 1 diagrammasi yoki jadvalini imtihon oynasida alohida rasm sifatida biriktirishingiz mumkin.</p></div>
      <div class="s97-writing-prompts"><label class="s97-setup-card"><b>Academic Task 1 prompt</b><textarea rows="7" data-s97-writing-prompt="task1" placeholder="Paste the Task 1 instruction from your own source…">${esc(w.prompts.task1)}</textarea><small>Minimum response: 150 words · recommended time: 20 minutes</small></label><label class="s97-setup-card"><b>Academic Task 2 prompt</b><textarea rows="7" data-s97-writing-prompt="task2" placeholder="Paste the Task 2 question from your own source…">${esc(w.prompts.task2)}</textarea><small>Minimum response: 250 words · recommended time: 40 minutes</small></label></div>
      <div class="s97-setup-actions"><button type="button" class="btn primary" data-s97-action="save-writing-setup">Save prompts & open editor</button><button type="button" class="btn outline" data-s97-action="back-writing">Cancel</button></div></div></div>`;
  }
  function modalMarkup() {
    return `<div id="s97-computer-modal" class="s97-modal" role="dialog" aria-modal="true" aria-label="IELTS on Computer practice simulator" tabindex="-1"><div class="s97-modal-inner" id="s97-modal-inner">${view === 'setup' ? (activeMode === 'reading' ? setupReadingMarkup() : setupWritingMarkup()) : (activeMode === 'reading' ? readingMarkup() : writingMarkup())}</div></div><div id="s97-toast" class="s97-toast" role="status" aria-live="polite" hidden></div>`;
  }
  function openMode(mode) {
    core = getCore();
    if (!core) { showToast('Asosiy ilova hali yuklanmoqda.'); return false; }
    if (!$('#s97-computer-modal')) {
      appState = readState();
      focusBeforeOpen = document.activeElement;
      activeMode = mode === 'writing' ? 'writing' : 'reading';
      view = 'exam';
      appState.lastOpened = activeMode;
      persistNow();
      document.body.insertAdjacentHTML('beforeend', modalMarkup());
      document.body.classList.add('s97-modal-open');
      renderIntervalStart();
      ($('#s97-computer-modal .s97-close') || $('#s97-computer-modal button'))?.focus();
    } else {
      activeMode = mode === 'writing' ? 'writing' : 'reading'; view = 'exam'; renderModal();
    }
    return true;
  }
  function closeMode() {
    persistNow();
    stopAmbient();
    if (activeInterval) { clearInterval(activeInterval); activeInterval = null; }
    if (writingVisualUrl) { URL.revokeObjectURL(writingVisualUrl); writingVisualUrl = null; }
    $('#s97-computer-modal')?.remove();
    $('#s97-toast')?.remove();
    document.body.classList.remove('s97-modal-open');
    appState = null;
    if (focusBeforeOpen && typeof focusBeforeOpen.focus === 'function') focusBeforeOpen.focus();
  }
  function renderModal() {
    const modal = ensureModal();
    if (!modal) return;
    const oldScroll = modal.querySelector('.s97-reading-workspace, .s97-writing-workspace')?.scrollTop || 0;
    modal.innerHTML = `<div class="s97-modal-inner">${view === 'setup' ? (activeMode === 'reading' ? setupReadingMarkup() : setupWritingMarkup()) : (activeMode === 'reading' ? readingMarkup() : writingMarkup())}</div>`;
    const area = modal.querySelector('.s97-reading-workspace, .s97-writing-workspace');
    if (area) area.scrollTop = oldScroll;
    if (activeInterval) { clearInterval(activeInterval); activeInterval = null; }
    if (view === 'exam') renderIntervalStart();
  }
  function renderIntervalStart() {
    if (activeInterval) clearInterval(activeInterval);
    activeInterval = setInterval(tick, 1000);
    tick();
  }
  function tick() {
    if (!appState || view !== 'exam') return;
    const target = activeMode === 'reading' ? appState.reading.timer : appState.writing.timer;
    if (target.status === 'running' && target.endsAt) {
      const remaining = Math.max(0, target.endsAt - Date.now());
      const output = $(`[data-s97-timer="${activeMode}"] [data-s97-time]`);
      if (output) output.textContent = formatTime(remaining);
      if (remaining <= 0) {
        target.status = 'finished'; target.pausedMs = 0; target.endsAt = null; persistNow();
        showToast(activeMode === 'reading' ? '60-minute Reading timer finished.' : 'Writing timer finished. Save or export your response.');
        renderModal(); return;
      }
      if (activeMode === 'reading') {
        const elapsed = timerElapsed(target);
        for (const milestone of [20, 40]) {
          if (elapsed >= milestone * 60 * 1000 && !target.alerted.includes(milestone)) {
            target.alerted.push(milestone); schedulePersist();
            showToast(milestone === 20 ? '20 minutes passed. Consider moving to Passage 2.' : '40 minutes passed. Consider moving to Passage 3.');
          }
        }
      }
    }
  }
  function startTimer(timer, duration) {
    const now = Date.now();
    timer.status = 'running'; timer.startedAt = now; timer.endsAt = now + duration; timer.pausedMs = 0; timer.elapsedBeforeMs = 0;
    timer.alerted = [];
    schedulePersist(); renderModal();
  }
  function pauseTimer(timer) {
    if (timer.status !== 'running' || !timer.endsAt) return;
    timer.pausedMs = Math.max(0, timer.endsAt - Date.now());
    timer.elapsedBeforeMs = timerElapsed(timer);
    timer.status = 'paused'; timer.endsAt = null; timer.startedAt = null;
    schedulePersist(); renderModal();
  }
  function resumeTimer(timer) {
    if (timer.status !== 'paused') return;
    timer.startedAt = Date.now(); timer.endsAt = Date.now() + Math.max(0, timer.pausedMs); timer.pausedMs = 0; timer.status = 'running';
    schedulePersist(); renderModal();
  }
  function resetTimer(timer) { Object.assign(timer, emptyTimer()); schedulePersist(); renderModal(); }

  function characterOffset(root, node, offset) {
    const range = document.createRange();
    range.selectNodeContents(root);
    try { range.setEnd(node, offset); return range.toString().length; }
    catch (_) { return 0; }
  }
  function applyHighlight() {
    const root = $('#s97-passage-text');
    const selection = global.getSelection?.();
    if (!root || !selection || selection.isCollapsed || !selection.rangeCount) { showToast('Avval passage ichidan matnni belgilang.'); return; }
    const range = selection.getRangeAt(0);
    if (!root.contains(range.startContainer) || !root.contains(range.endContainer)) { showToast('Faqat passage matnini belgilash mumkin.'); return; }
    const start = characterOffset(root, range.startContainer, range.startOffset);
    const end = characterOffset(root, range.endContainer, range.endOffset);
    if (end <= start) { showToast('Tanlangan matnni aniqlab bo‘lmadi.'); return; }
    const list = appState.reading.highlights[appState.reading.activePassage - 1];
    list.push({ start, end, type: selectedHighlight });
    list.sort((a, b) => a.start - b.start);
    const merged = [];
    for (const item of list) {
      const last = merged[merged.length - 1];
      if (last && item.start < last.end) {
        if (item.end > last.end) last.end = item.end;
      } else merged.push({ ...item });
    }
    appState.reading.highlights[appState.reading.activePassage - 1] = merged;
    schedulePersist(); selection.removeAllRanges(); renderModal();
  }
  function removeLastHighlight() {
    const marks = appState.reading.highlights[appState.reading.activePassage - 1];
    if (marks.length) { marks.pop(); schedulePersist(); renderModal(); }
    else showToast('Bu passage’da highlight yo‘q.');
  }
  function downloadJson(filename, data) {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a'); link.href = url; link.download = filename; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }
  function exportReading() {
    persistNow();
    const r = appState.reading;
    downloadJson('ielts-boost-reading-answer-sheet.json', {
      stage: VERSION, exportedAt: new Date().toISOString(), format: 'personal-reading-practice-answer-sheet',
      notice: 'This file contains learner-provided content and answers. It is not an official IELTS result.',
      passages: r.passages, questions: r.questions, notes: r.notes, highlights: r.highlights,
      timer: r.timer, submittedAt: r.submittedAt
    });
    showToast('Reading answer sheet exported.');
  }
  function exportWriting() {
    persistNow();
    downloadJson('ielts-boost-writing-responses.json', {
      stage: VERSION, exportedAt: new Date().toISOString(), format: 'personal-writing-response-pack',
      notice: 'Drafts and word counts are practice records, not official IELTS band scores.',
      prompts: appState.writing.prompts,
      responses: Object.fromEntries(['task1', 'task2'].map(task => [task, { text: appState.writing.drafts[task], words: countWords(appState.writing.drafts[task]) }])),
      timer: appState.writing.timer, submittedAt: appState.writing.submittedAt
    });
    showToast('Writing response pack exported.');
  }
  function finishReading() {
    const unanswered = appState.reading.questions.filter(q => !q.answer.trim()).length;
    const flagged = appState.reading.questions.filter(q => q.flagged).length;
    if (!global.confirm(`Finish Reading practice?\nUnanswered: ${unanswered}\nFlagged: ${flagged}\nYour answers will remain saved for review.`)) return;
    appState.reading.submittedAt = Date.now();
    appState.reading.timer.status = 'finished'; appState.reading.timer.endsAt = null; appState.reading.timer.pausedMs = 0;
    persistNow(); renderModal(); showToast('Reading practice submitted. Your answer sheet is saved; no automatic band score is assigned.');
  }
  function finishWriting() {
    if (!global.confirm('Finish Writing practice? Your drafts will be saved and remain available for review.')) return;
    appState.writing.submittedAt = Date.now();
    if (appState.writing.timer.status === 'running') {
      appState.writing.timer.elapsedBeforeMs = timerElapsed(appState.writing.timer);
    }
    appState.writing.timer.status = 'finished'; appState.writing.timer.endsAt = null; appState.writing.timer.pausedMs = 0;
    persistNow(); renderModal(); showToast('Writing drafts saved. Word counts are not a band score.');
  }
  function startAmbient() {
    const AudioContext = global.AudioContext || global.webkitAudioContext;
    if (!AudioContext) { showToast('Bu brauzer Web Audio’ni qo‘llab-quvvatlamaydi.'); return false; }
    try {
      if (!ambientContext) ambientContext = new AudioContext();
      ambientContext.resume();
      ambientOn = true;
      const tap = () => {
        if (!ambientOn || !ambientContext) return;
        const sampleRate = ambientContext.sampleRate;
        const frameCount = Math.floor(sampleRate * 0.022);
        const buffer = ambientContext.createBuffer(1, frameCount, sampleRate);
        const channel = buffer.getChannelData(0);
        for (let i = 0; i < frameCount; i++) channel[i] = (Math.random() * 2 - 1) * (1 - i / frameCount) ** 5;
        const source = ambientContext.createBufferSource(); source.buffer = buffer;
        const filter = ambientContext.createBiquadFilter(); filter.type = 'highpass'; filter.frequency.value = 1500;
        const gain = ambientContext.createGain(); gain.gain.value = 0.018;
        source.connect(filter); filter.connect(gain); gain.connect(ambientContext.destination); source.start();
      };
      const loop = () => { if (!ambientOn) return; tap(); ambientTimer = setTimeout(loop, 180 + Math.random() * 420); };
      loop(); return true;
    } catch (error) { ambientOn = false; showToast('Keyboard ambience ishga tushmadi.'); return false; }
  }
  function stopAmbient() {
    ambientOn = false;
    if (ambientTimer) clearTimeout(ambientTimer);
    ambientTimer = null;
    if (ambientContext && ambientContext.state !== 'closed') ambientContext.suspend().catch(() => {});
  }
  function onClick(event) {
    const opener = event.target.closest('[data-s97-open]');
    if (opener) { event.preventDefault(); openMode(opener.dataset.s97Open); return; }
    if (!ensureModal()) return;
    const action = event.target.closest('[data-s97-action]')?.dataset.s97Action;
    const passage = event.target.closest('[data-s97-passage]')?.dataset.s97Passage;
    const question = event.target.closest('[data-s97-question]')?.dataset.s97Question;
    const task = event.target.closest('[data-s97-task]')?.dataset.s97Task;
    const highlight = event.target.closest('[data-s97-highlight]')?.dataset.s97Highlight;
    const pane = event.target.closest('[data-s97-mobile-pane]')?.dataset.s97MobilePane;
    const preset = event.target.closest('[data-s97-writing-preset]')?.dataset.s97WritingPreset;
    if (passage) { appState.reading.activePassage = Number(passage); mobilePane = 'text'; schedulePersist(); renderModal(); return; }
    if (question) { appState.reading.activeQuestion = Number(question); mobilePane = 'questions'; schedulePersist(); renderModal(); $('#s97-question-prompt')?.focus(); return; }
    if (task) { appState.writing.activeTask = task; schedulePersist(); renderModal(); return; }
    if (highlight) { selectedHighlight = highlight; $$('.s97-highlight-btn').forEach(button => button.classList.toggle('active', button.dataset.s97Highlight === highlight)); return; }
    if (pane) { mobilePane = pane; $$('.s97-mobile-pane-tabs button').forEach(button => button.classList.toggle('active', button.dataset.s97MobilePane === pane)); $$('.s97-pane').forEach(panel => panel.classList.toggle('mobile-active', panel.classList.contains(pane === 'text' ? 's97-passage-pane' : 's97-questions-pane'))); return; }
    if (preset) {
      const duration = DEFAULT_WRITING_MS[preset];
      appState.writing.timerMode = preset;
      if (preset === 'task1' || preset === 'task2') appState.writing.activeTask = preset;
      startTimer(appState.writing.timer, duration); return;
    }
    if (!action) return;
    event.preventDefault();
    if (action === 'close') { closeMode(); return; }
    if (action === 'setup-reading') { view = 'setup'; activeMode = 'reading'; renderModal(); return; }
    if (action === 'setup-writing') { view = 'setup'; activeMode = 'writing'; renderModal(); return; }
    if (action === 'back-reading' || action === 'back-writing') { view = 'exam'; activeMode = action === 'back-writing' ? 'writing' : 'reading'; renderModal(); return; }
    if (action === 'save-reading-setup') { persistNow(); view = 'exam'; activeMode = 'reading'; renderModal(); showToast('Reading content and question setup saved.'); return; }
    if (action === 'save-writing-setup') { persistNow(); view = 'exam'; activeMode = 'writing'; renderModal(); showToast('Writing prompts saved.'); return; }
    if (action === 'apply-highlight') { applyHighlight(); return; }
    if (action === 'remove-highlight') { removeLastHighlight(); return; }
    if (action === 'text-smaller' || action === 'text-larger') { appState.reading.textSize = Math.min(1.35, Math.max(0.85, appState.reading.textSize + (action === 'text-larger' ? 0.1 : -0.1))); schedulePersist(); renderModal(); return; }
    if (action === 'prev-question' || action === 'next-question') { appState.reading.activeQuestion = Math.min(40, Math.max(1, appState.reading.activeQuestion + (action === 'next-question' ? 1 : -1))); schedulePersist(); renderModal(); return; }
    if (action === 'toggle-flag') { const q = appState.reading.questions[appState.reading.activeQuestion - 1]; q.flagged = !q.flagged; schedulePersist(); renderModal(); return; }
    if (action === 'start-reading') { startTimer(appState.reading.timer, TOTAL_READING_MS); return; }
    if (action === 'pause-reading') { pauseTimer(appState.reading.timer); return; }
    if (action === 'resume-reading') { resumeTimer(appState.reading.timer); return; }
    if (action === 'reset-reading') { resetTimer(appState.reading.timer); return; }
    if (action === 'start-writing') { startTimer(appState.writing.timer, DEFAULT_WRITING_MS[appState.writing.timerMode] || DEFAULT_WRITING_MS.full); return; }
    if (action === 'pause-writing') { pauseTimer(appState.writing.timer); return; }
    if (action === 'resume-writing') { resumeTimer(appState.writing.timer); return; }
    if (action === 'reset-writing') { resetTimer(appState.writing.timer); return; }
    if (action === 'save-writing-draft') { persistNow(); showToast('Writing draft saved on this device.'); return; }
    if (action === 'finish-reading') { finishReading(); return; }
    if (action === 'finish-writing') { finishWriting(); return; }
    if (action === 'export-reading') { exportReading(); return; }
    if (action === 'export-writing') { exportWriting(); return; }
  }
  function onInput(event) {
    if (!ensureModal() || !appState) return;
    const target = event.target;
    if (target.matches('[data-s97-setup-passage]')) {
      appState.reading.passages[Number(target.dataset.s97SetupPassage) - 1] = target.value;
      appState.reading.highlights[Number(target.dataset.s97SetupPassage) - 1] = [];
      schedulePersist();
      const note = target.parentElement.querySelector('small'); if (note) note.textContent = `${target.value.length.toLocaleString()} characters · saved`; return;
    }
    if (target.matches('[data-s97-setup-question]')) { appState.reading.questions[Number(target.dataset.s97SetupQuestion) - 1].prompt = target.value; schedulePersist(); return; }
    if (target.matches('[data-s97-setup-options]')) { const q=appState.reading.questions[Number(target.dataset.s97SetupOptions)-1]; q.options=target.value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean).slice(0,10); if(q.answer!=='' && Number(q.answer)>=q.options.length) q.answer=''; schedulePersist(); return; }
    if (target.matches('[data-s97-setup-passage-link]')) { appState.reading.questions[Number(target.dataset.s97SetupPassageLink) - 1].passage = Number(target.value); schedulePersist(); return; }
    if (target.matches('[data-s97-setup-type]')) { appState.reading.questions[Number(target.dataset.s97SetupType) - 1].type = target.value; schedulePersist(); return; }
    if (target.matches('[data-s97-writing-prompt]')) { appState.writing.prompts[target.dataset.s97WritingPrompt] = target.value; schedulePersist(); return; }
    if (target.matches('[data-s97-question-field]')) {
      const q = appState.reading.questions[appState.reading.activeQuestion - 1];
      q[target.dataset.s97QuestionField] = target.dataset.s97QuestionField === 'passage' ? Number(target.value) : target.value;
      schedulePersist();
      if (target.dataset.s97QuestionField === 'answer') updateNavState();
      return;
    }
    if (target.matches('[data-s97-notes]')) { appState.reading.notes[appState.reading.activePassage - 1] = target.value; schedulePersist(); return; }
    if (target.matches('[data-s97-writing-draft]')) {
      const key = target.dataset.s97WritingDraft;
      appState.writing.drafts[key] = target.value;
      schedulePersist();
      const words = countWords(target.value), minimum = key === 'task1' ? 150 : 250;
      const count = $('[data-s97-word-count]'), status = $('[data-s97-word-status]'), bar = $('.s97-word-progress i');
      if (count) count.textContent = words;
      if (status) status.textContent = words >= minimum ? `Minimum reached · ${words} words` : `${minimum - words} words to minimum · not a band score`;
      if (bar) bar.style.width = `${Math.min(100, Math.round(words / minimum * 100))}%`;
      const box = $('.s97-word-count'); if (box) box.classList.toggle('met', words >= minimum);
      const saved = $('[data-s97-save-state]'); if (saved) saved.textContent = 'Saving…';
      return;
    }
  }
  function onChange(event) {
    if (event.target.matches('[data-s97-question-field], [data-s97-setup-passage-link], [data-s97-setup-type]')) { onInput(event); return; }
    if (event.target.matches('[data-s97-choice-answer]')) { const q=appState.reading.questions[Number(event.target.dataset.s97ChoiceAnswer)-1]; if(q){q.answer=String(event.target.value);schedulePersist();updateNavState();} return; }
    if (event.target.matches('[data-s97-color-mode]')) { appState.reading.colorMode=['standard','sepia','dark'].includes(event.target.value)?event.target.value:'standard';schedulePersist();renderModal();return; }
    if (event.target.matches('[data-s97-ambient]')) {
      if (event.target.checked) startAmbient(); else stopAmbient();
      return;
    }
    if (event.target.matches('#s97-task1-visual')) {
      const file = event.target.files?.[0];
      if (!file) return;
      if (!file.type.startsWith('image/')) { showToast('Faqat image fayl tanlang.'); return; }
      if (file.size > 8 * 1024 * 1024) { showToast('Rasm 8 MB dan kichik bo‘lishi kerak.'); return; }
      if (writingVisualUrl) URL.revokeObjectURL(writingVisualUrl);
      writingVisualUrl = URL.createObjectURL(file);
      const preview = $('#s97-visual-preview'); if (preview) preview.innerHTML = `<img src="${writingVisualUrl}" alt="Your local Task 1 visual preview">`;
      return;
    }
  }
  function updateNavState() {
    $$('.s97-qnav').forEach(button => {
      const q = appState.reading.questions[Number(button.dataset.s97Question) - 1];
      const status = questionStatus(q);
      button.classList.remove('answered', 'flagged', 'unanswered'); button.classList.add(status);
      const flagged = !!q.flagged; button.classList.toggle('flagged', flagged);
      button.setAttribute('aria-label', `Question ${button.dataset.s97Question}, ${status}${flagged ? ', flagged for review' : ''}`);
    });
    const answered = appState.reading.questions.filter(q => q.answer.trim()).length;
    const flagged = appState.reading.questions.filter(q => q.flagged).length;
    const unanswered = QUESTION_COUNT - answered;
    const status = $('.s97-nav-progress');
    if (status) status.innerHTML = `<span>${answered} answered</span><span>${flagged} flagged</span><span>${unanswered} unanswered</span>`;
  }
  function onKeydown(event) {
    const modal = ensureModal();
    if (!modal) return;
    if (event.key === 'Escape') { event.preventDefault(); closeMode(); return; }
    if (event.key === 'Tab') {
      const focusable = $$('button:not([disabled]), a[href], input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])', modal)
        .filter(node => !node.hidden && node.getAttribute('aria-hidden') !== 'true' && node.getClientRects().length > 0);
      if (!focusable.length) { event.preventDefault(); modal.focus(); return; }
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (event.shiftKey && (document.activeElement === first || document.activeElement === modal)) {
        event.preventDefault(); last.focus(); return;
      }
      if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault(); first.focus(); return;
      }
    }
    if (activeMode === 'reading' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) {
      if (event.key === 'ArrowRight' && appState.reading.activeQuestion < QUESTION_COUNT) { appState.reading.activeQuestion++; schedulePersist(); renderModal(); }
      if (event.key === 'ArrowLeft' && appState.reading.activeQuestion > 1) { appState.reading.activeQuestion--; schedulePersist(); renderModal(); }
    }
  }
  function onSubmit(event) { if (event.target?.id === 's97-reading-setup-form' || event.target?.id === 's97-writing-setup-form') event.preventDefault(); }

  document.addEventListener('click', onClick);
  document.addEventListener('input', onInput);
  document.addEventListener('change', onChange);
  document.addEventListener('keydown', onKeydown, true);
  document.addEventListener('submit', onSubmit);
  document.addEventListener('visibilitychange', () => { if (document.hidden) persistNow(); });
  global.addEventListener('pagehide', persistNow);

  function bootObserver() {
    core = getCore();
    const host = $('#app');
    if (host && global.MutationObserver) {
      observer = new MutationObserver(() => mountLauncher());
      observer.observe(host, { childList: true, subtree: true });
    }
    mountLauncher();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootObserver, { once: true }); else bootObserver();
})(window, document);

  });
  registry.register("assets/js/stages/stage98-listening-mock-voice.js", function stage4Factory_2() {
/* IELTS Boost · Stage 98 · Listening Mock Engine + dual native-voice profiles.
 * Browser-native speech is selected locally from installed device voices. Bundled
 * two-speaker MP3s remain the offline fallback. No publisher or official IELTS media.
 */
(function (global, document) {
  'use strict';
  const VERSION = '98.0.0-listening-mock-voice';
  const STORAGE_KEY = 'stage98Listening';
  const MANIFEST_URL = './data/stage98-listening-mocks.json';
  const EXAM_MINUTES = 30;
  const ANSWER_REVIEW_MINUTES = 2;
  const QUESTION_COUNT = 40;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const esc = value => String(value == null ? '' : value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const clone = value => JSON.parse(JSON.stringify(value));
  const now = () => Date.now();

  function freshState() {
    return {
      schemaVersion: 1,
      preferences: { engine: 'auto', femaleVoiceURI: '', maleVoiceURI: '', volume: 1 },
      activeAttempt: null,
      history: [],
      lastTestId: 'mock-01'
    };
  }
  function normaliseAttempt(value) {
    if (!value || typeof value !== 'object') return null;
    const days = Array.isArray(value.days) ? value.days.map(Number).filter(n => Number.isInteger(n) && n >= 1 && n <= 84).slice(0, 8) : [];
    if (days.length !== 8 || new Set(days).size !== 8) return null;
    const answers = {};
    if (value.answers && typeof value.answers === 'object') {
      for (const [key, answer] of Object.entries(value.answers)) {
        const q = Number(key), a = Number(answer);
        if (Number.isInteger(q) && q >= 1 && q <= QUESTION_COUNT && Number.isInteger(a) && a >= 0 && a <= 3) answers[q] = a;
      }
    }
    const flags = Array.isArray(value.flags) ? [...new Set(value.flags.map(Number).filter(n => Number.isInteger(n) && n >= 1 && n <= 40))] : [];
    const phase = value.phase === 'review' ? 'review' : 'test';
    const playedSections = Array.isArray(value.playedSections) ? [0, 1, 2, 3].map(i => !!value.playedSections[i]) : [false, false, false, false];
    const completedSections = Array.isArray(value.completedSections) ? [0, 1, 2, 3].map(i => !!value.completedSections[i]) : [false, false, false, false];
    return {
      id: String(value.id || ''), testId: String(value.testId || 'adaptive'), title: String(value.title || 'Listening practice'), days,
      engine: value.engine === 'native' ? 'native' : 'bundled',
      voiceAssignments: value.voiceAssignments && typeof value.voiceAssignments === 'object' ? {
        femaleVoiceURI: String(value.voiceAssignments.femaleVoiceURI || ''), maleVoiceURI: String(value.voiceAssignments.maleVoiceURI || ''),
        femaleName: String(value.voiceAssignments.femaleName || ''), maleName: String(value.voiceAssignments.maleName || '')
      } : { femaleVoiceURI: '', maleVoiceURI: '', femaleName: '', maleName: '' },
      answers, flags, activeQuestion: Math.max(1, Math.min(40, Number(value.activeQuestion) || 1)),
      currentSection: Math.max(0, Math.min(3, Number(value.currentSection) || 0)),
      playedSections, completedSections, phase,
      startedAt: Number(value.startedAt) || now(), endsAt: Number(value.endsAt) || now() + EXAM_MINUTES * 60000,
      reviewStartedAt: Number(value.reviewStartedAt) || null,
      reviewEndsAt: Number(value.reviewEndsAt) || (phase === 'review' ? now() + ANSWER_REVIEW_MINUTES * 60000 : null),
      submittedAt: Number(value.submittedAt) || null,
      score: Number.isInteger(value.score) ? Math.max(0, Math.min(40, value.score)) : null,
      sectionScores: Array.isArray(value.sectionScores) ? [0, 1, 2, 3].map(i => Math.max(0, Math.min(10, Number(value.sectionScores[i]) || 0))) : null,
      playbackError: String(value.playbackError || '')
    };
  }
  function normaliseState(value) {
    const base = freshState();
    if (!value || typeof value !== 'object') return base;
    const pref = value.preferences && typeof value.preferences === 'object' ? value.preferences : {};
    base.preferences = {
      engine: ['auto', 'native', 'bundled'].includes(pref.engine) ? pref.engine : 'auto',
      femaleVoiceURI: String(pref.femaleVoiceURI || ''), maleVoiceURI: String(pref.maleVoiceURI || ''),
      volume: Math.max(0, Math.min(1, Number.isFinite(Number(pref.volume)) ? Number(pref.volume) : 1))
    };
    base.activeAttempt = normaliseAttempt(value.activeAttempt);
    base.history = Array.isArray(value.history) ? value.history.filter(x => x && typeof x === 'object' && Array.isArray(x.days) && x.days.length === 8).slice(-30).map(x => ({
      id: String(x.id || ''), testId: String(x.testId || ''), title: String(x.title || 'Listening practice'), days: x.days.map(Number),
      answers: normaliseAttempt({ ...x, days: x.days })?.answers || {}, flags: normaliseAttempt({ ...x, days: x.days })?.flags || [],
      submittedAt: Number(x.submittedAt) || null, score: Math.max(0, Math.min(40, Number(x.score) || 0)),
      sectionScores: Array.isArray(x.sectionScores) ? [0, 1, 2, 3].map(i => Math.max(0, Math.min(10, Number(x.sectionScores[i]) || 0))) : [0, 0, 0, 0],
      engine: x.engine === 'native' ? 'native' : 'bundled',
      phase: x.phase === 'review' ? 'review' : 'test',
      reviewStartedAt: Number(x.reviewStartedAt) || null,
      reviewSeconds: Math.max(0, Math.min(ANSWER_REVIEW_MINUTES * 60, Math.floor(Number(x.reviewSeconds) || 0)))
    })) : [];
    base.lastTestId = String(value.lastTestId || 'mock-01');
    return base;
  }
  function formatTime(ms) {
    const total = Math.max(0, Math.ceil(Number(ms || 0) / 1000));
    return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
  }
  function voiceKey(voice) { return voice ? String(voice.voiceURI || `${voice.name}|${voice.lang}`) : ''; }
  function sortEnglishVoices(voices) {
    return (voices || []).filter(v => v && /^en([_-]|$)/i.test(String(v.lang || ''))).slice().sort((a, b) => {
      const rank = v => /^en[-_]gb/i.test(v.lang) ? 0 : /^en[-_]au/i.test(v.lang) ? 1 : /^en[-_]nz/i.test(v.lang) ? 2 : /^en[-_]us/i.test(v.lang) ? 3 : 4;
      return rank(a) - rank(b) || String(a.name).localeCompare(String(b.name));
    });
  }
  function chooseEngine(preference, femaleURI, maleURI, voices) {
    const list = sortEnglishVoices(voices);
    const f = list.find(v => voiceKey(v) === femaleURI);
    const m = list.find(v => voiceKey(v) === maleURI);
    const canUseNative = !!(global.speechSynthesis && global.SpeechSynthesisUtterance && f && m && voiceKey(f) !== voiceKey(m));
    if (preference === 'bundled') return { engine: 'bundled', canUseNative, reason: 'Bundled MP3 tanlangan.' };
    if (preference === 'native' && canUseNative) return { engine: 'native', canUseNative, reason: 'Ikki xil qurilma ovozi tayyor.' };
    if (preference === 'auto' && canUseNative) return { engine: 'native', canUseNative, reason: 'Ikki xil qurilma ovozi avtomatik tanlandi.' };
    return { engine: 'bundled', canUseNative, reason: preference === 'native' ? 'Ikki xil inglizcha qurilma ovozi topilmadi; offline MP3 ishlatiladi.' : 'Qurilmada ikkita alohida inglizcha ovoz topilmadi; offline MP3 ishlatiladi.' };
  }
  function parseSpeakerSegments(script, genderProfiles) {
    const blocks = String(script || '').split(/\n\s*\n/).map(x => x.trim()).filter(Boolean);
    const rows = []; let current = 'Host'; let host = 0, guest = 0;
    for (const block of blocks) {
      const match = block.match(/^(Host|Guest):\s*/);
      let text = block;
      if (match) { current = match[1]; text = block.slice(match[0].length).trim(); if (current === 'Host') host++; else guest++; }
      text = text.replace(/\s+/g, ' ').trim();
      if (text) rows.push({ role: current, gender: genderProfiles?.[current] === 'female' ? 'female' : 'male', text });
    }
    return { rows, hostLabels: host, guestLabels: guest };
  }
  function scoreAnswers(questions, answers) {
    const perSection = [0, 0, 0, 0]; let correct = 0;
    questions.forEach((q, i) => {
      if (Number(answers[String(i + 1)]) === q.answer) { correct++; perSection[Math.floor(i / 10)]++; }
    });
    return { correct, total: questions.length, sectionScores: perSection, unanswered: questions.length - Object.keys(answers || {}).length };
  }

  let core = null, appState = null, manifest = null, manifestPromise = null;
  let voices = [], loadedDays = new Map(), loadedExam = null, reviewRecord = null;
  let overlay = null, modalView = 'library', lastFocus = null, timerInterval = null, playback = null, playbackToken = 0;
  let observer = null, toastTimer = null, voicesReady = false;

  const api = {
    version: VERSION, formatTime, normaliseState, normaliseAttempt, voiceKey, sortEnglishVoices, chooseEngine, parseSpeakerSegments, scoreAnswers,
    examMinutes: EXAM_MINUTES, answerReviewMinutes: ANSWER_REVIEW_MINUTES,
    getState: () => clone(appState || freshState()), open, close, getManifest: () => manifest
  };
  global.IELTSBoostStage98Listening = Object.freeze(api);

  function getCore() { return global.__IELTS_BOOST_CORE__ || null; }
  function readState() {
    core = getCore();
    if (!core) return freshState();
    try { return normaliseState(core.getStateSnapshot?.()?.[STORAGE_KEY]); } catch (_) { return freshState(); }
  }
  function persist() {
    if (!appState) return false;
    if (!core) core = getCore();
    if (!core?.updateState) return false;
    try { core.updateState(state => { state[STORAGE_KEY] = clone(appState); }, false); return true; }
    catch (error) { console.warn('[Stage98] save failed:', error); toast('Progress saqlanmadi. Qurilma xotirasi yoki backup holatini tekshir.'); return false; }
  }
  function toast(message) {
    const node = $('#s98-toast'); if (!node) return;
    node.textContent = message; node.hidden = false;
    if (toastTimer) global.clearTimeout(toastTimer);
    toastTimer = global.setTimeout(() => { node.hidden = true; }, 4500);
  }
  async function loadManifest() {
    if (manifest) return manifest;
    if (manifestPromise) return manifestPromise;
    manifestPromise = (async () => {
      const response = await fetch(MANIFEST_URL, { cache: 'default', credentials: 'same-origin' });
      if (!response.ok) throw new Error(`Stage98 manifest HTTP ${response.status}`);
      const parsed = await response.json();
      if (parsed.schema_version !== 1 || parsed.stage !== 98 || parsed.release !== VERSION || parsed.tests?.length !== 10 || parsed.day_catalog?.length !== 84) throw new Error('Stage98 manifest schema yoki release mos emas.');
      const ids = new Set();
      for (let i = 0; i < parsed.tests.length; i++) {
        const test = parsed.tests[i];
        if (test.id !== `mock-${String(i + 1).padStart(2, '0')}` || test.days?.length !== 8 || test.question_count !== 40 || test.sections?.length !== 4) throw new Error('Stage98 mock manifest tartibi yaroqsiz.');
        for (const day of test.days) { if (!Number.isInteger(day) || day < 1 || day > 84 || ids.has(day)) throw new Error('Stage98 manifest’da takrorlangan yoki yaroqsiz audio kuni.'); ids.add(day); }
      }
      manifest = parsed; return parsed;
    })().catch(error => { manifestPromise = null; throw error; });
    return manifestPromise;
  }
  async function getDay(dayNo) {
    if (loadedDays.has(dayNo)) return loadedDays.get(dayNo);
    let payload;
    const loader = global.IELTSBoostStage96Data;
    if (loader?.ensureDay && loader?.getDayPayload) {
      await loader.ensureDay(dayNo);
      payload = loader.getDayPayload(dayNo);
    } else {
      const response = await fetch(`./data/days/day-${String(dayNo).padStart(2, '0')}.json`, { cache: 'default', credentials: 'same-origin' });
      if (!response.ok) throw new Error(`Listening day ${dayNo} HTTP ${response.status}`);
      payload = await response.json();
    }
    const root = payload?.core ? payload : { core: payload.core || payload };
    const listening = root.core?.listening;
    if (Number(root.day || root.core?.day) !== dayNo || !listening || !Array.isArray(listening.questions) || listening.questions.length !== 5 || typeof listening.script !== 'string') throw new Error(`Day ${dayNo}: Listening content schema xato.`);
    if (!/^\.\/audio\/listening-day-\d{2}\.mp3$/.test(String(listening.audio_asset || ''))) throw new Error(`Day ${dayNo}: audio asset path yaroqsiz.`);
    if (!listening.script.includes('Host:') || !listening.script.includes('Guest:')) throw new Error(`Day ${dayNo}: Host/Guest transcript label topilmadi.`);
    for (const [i, q] of listening.questions.entries()) {
      if (!q || typeof q.question !== 'string' || !Array.isArray(q.options) || q.options.length !== 4 || !Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) throw new Error(`Day ${dayNo}: question ${i + 1} answer key invalid.`);
    }
    const out = { day: dayNo, listening, theme: root.core?.theme || '', profile: listening.audio_gender_profiles || { Host: dayNo % 2 ? 'male' : 'female', Guest: dayNo % 2 ? 'female' : 'male' } };
    loadedDays.set(dayNo, out); return out;
  }
  async function loadAttempt(attempt) {
    const dayRows = await Promise.all(attempt.days.map(getDay));
    const sections = [];
    let no = 1;
    for (let sectionIndex = 0; sectionIndex < 4; sectionIndex++) {
      const tracks = dayRows.slice(sectionIndex * 2, sectionIndex * 2 + 2);
      const questions = tracks.flatMap(track => track.listening.questions.map((q, qIndex) => ({
        no: no++, day: track.day, dayQuestion: qIndex + 1, type: String(q.type || 'Multiple choice'), prompt: String(q.question),
        options: q.options.map(x => String(x)), answer: q.answer, explanation: String(q.explanation || ''), evidence: String(q.evidence || ''), instruction: String(q.instruction || '')
      })));
      sections.push({ index: sectionIndex, number: sectionIndex + 1, tracks, questions, title: `Section ${sectionIndex + 1}` });
    }
    const questions = sections.flatMap(x => x.questions);
    if (questions.length !== 40 || new Set(questions.map(q => q.no)).size !== 40) throw new Error('Listening test 40-question bank xato.');
    loadedExam = { sections, questions, days: dayRows };
    return loadedExam;
  }
  function englishVoices() { return sortEnglishVoices(voices); }
  function refreshVoices() {
    try { voices = global.speechSynthesis?.getVoices?.() || []; } catch (_) { voices = []; }
    const list = englishVoices();
    if (appState && list.length >= 2) {
      const f = list.find(v => voiceKey(v) === appState.preferences.femaleVoiceURI);
      const m = list.find(v => voiceKey(v) === appState.preferences.maleVoiceURI);
      if (!f && !appState.preferences.femaleVoiceURI) appState.preferences.femaleVoiceURI = voiceKey(list[0]);
      if (!m && !appState.preferences.maleVoiceURI) appState.preferences.maleVoiceURI = voiceKey(list[1]);
    }
    voicesReady = true;
    if (overlay && modalView === 'library') renderLibrary();
  }
  function assignedVoices() {
    const list = englishVoices();
    const female = list.find(v => voiceKey(v) === appState?.preferences.femaleVoiceURI) || null;
    const male = list.find(v => voiceKey(v) === appState?.preferences.maleVoiceURI) || null;
    return { female, male, distinct: !!(female && male && voiceKey(female) !== voiceKey(male)), list };
  }
  function voiceSelectMarkup(role, selected) {
    const list = englishVoices();
    const options = list.map(v => `<option value="${esc(voiceKey(v))}" ${voiceKey(v) === selected ? 'selected' : ''}>${esc(v.name)} · ${esc(v.lang)}${v.localService ? ' · local' : ' · network'}</option>`).join('');
    return `<select data-s98-voice="${role}" aria-label="${role === 'female' ? 'Female role voice' : 'Male role voice'}">${options || '<option value="">No English voices found</option>'}</select>`;
  }
  function voicePanelMarkup() {
    const prefs = appState.preferences, assigned = assignedVoices();
    const option = (value, label) => `<option value="${value}" ${prefs.engine === value ? 'selected' : ''}>${label}</option>`;
    let status = 'Ovozlar aniqlanmoqda…';
    if (voicesReady) status = assigned.distinct ? `2 ta alohida inglizcha voice tayyor: ${assigned.female.name} / ${assigned.male.name}. Preview orqali ayol/erkak rolini tekshiring.` : 'Ikki xil inglizcha voice biriktirilmagan. Auto mode hozircha dual-voice MP3’ni tanlaydi.';
    return `<section class="s98-voice-card" aria-labelledby="s98-voice-title">
      <div class="s98-card-head"><div><span class="s98-eyebrow">VOICE STUDIO · STAGE 98</span><h3 id="s98-voice-title">Female & Male speaker profiles</h3></div><span class="s98-voice-count">${voicesReady ? `${assigned.list.length} English voices` : 'Scanning device…'}</span></div>
      <p class="s98-muted">Brauzer ovozlarining jinsi har doim metadata’da ko‘rsatilmaydi. Har ikkisini Preview qiling va Female/Male role’lariga o‘zingiz moslang. Alohida voice tanlansa, dialog navbatida ovoz ham almashadi.</p>
      <div class="s98-voice-grid"><label>Female speaker role${voiceSelectMarkup('female', prefs.femaleVoiceURI)}<button type="button" class="s98-btn quiet" data-s98-preview="female" ${assigned.female ? '' : 'disabled'}>▶ Preview female</button></label>
      <label>Male speaker role${voiceSelectMarkup('male', prefs.maleVoiceURI)}<button type="button" class="s98-btn quiet" data-s98-preview="male" ${assigned.male ? '' : 'disabled'}>▶ Preview male</button></label></div>
      <label class="s98-engine-label">Playback engine<select data-s98-engine>${option('auto', 'Automatic · native when two distinct voices exist')}${option('native', 'Device-native voices · two separately assigned voices')}${option('bundled', 'Bundled offline MP3 · male/female synthetic profiles')}</select></label>
      <p class="s98-voice-status" role="status" aria-live="polite">${esc(status)}</p>
      <div class="s98-voice-actions"><button type="button" class="s98-btn outline" data-s98-action="refresh-voices">Refresh device voices</button><button type="button" class="s98-btn outline" data-s98-action="swap-voices" ${assigned.list.length < 2 ? 'disabled' : ''}>Swap roles</button></div>
    </section>`;
  }
  function launcherMarkup() {
    const state = readState(); const attempts = state.history.length; const latest = state.history[state.history.length - 1];
    return `<section class="card s98-launch-card" id="s98-launch-card" aria-labelledby="s98-launch-title">
      <div class="s98-launch-copy"><div class="s98-eyebrow">STAGE 98 · SUPPLEMENTARY LISTENING PRACTICE</div><h2 id="s98-launch-title">Listening Practice Lab</h2>
      <p>40 savolli, 4 blokli qo‘shimcha Listening mashqlari. ZIP ichidagi mavjud eSpeak MP3’lari yoki qurilmadagi ikki alohida native voice ishlatiladi; bular rasmiy IELTS audio yozuvlari emas.</p>
      <div class="s98-launch-stats"><span><b>10 × 40</b> curated practice sets</span><span><b>420</b> daily-bank questions</span><span><b>${attempts}</b> saved attempts${latest ? ` · last ${latest.score}/40` : ''}</span></div></div>
      <div class="s98-launch-actions"><button type="button" class="btn primary" data-s98-open>Open Listening Practice Lab →</button></div>
      <p class="s98-launch-note">ZIP’dagi oldindan mavjud sintetik audio · bir martalik bo‘lim ijrosi · raw score · rasmiy IELTS audio yoki band bahosi emas.</p>
    </section>`;
  }
  function mountLauncher() {
    const host = $('#app');
    if (!host) return;
    if (!core) core = getCore();
    if (!core || core.getPage?.() !== 'mock' || $('#s98-launch-card', host)) return;
    const template = document.createElement('template'); template.innerHTML = launcherMarkup().trim();
    const section = template.content.firstElementChild;
    const prior = $('#s97-launch-card', host);
    if (prior) prior.insertAdjacentElement('afterend', section);
    else { const checkpoint = $('.grid.two', host); if (checkpoint) checkpoint.insertAdjacentElement('beforebegin', section); else host.insertAdjacentElement('afterbegin', section); }
  }
  function getTest(testId) { return manifest?.tests?.find(x => x.id === testId) || null; }
  function practiceTitle(value) { return String(value || 'Listening practice').replace(/^Listening Mock\s*/i, 'Supplementary Practice Set ').replace(/^Adaptive Listening Mock$/i, 'Adaptive Listening Practice'); }
  function durationLabel(seconds) { const minutes = Math.round(Number(seconds || 0) / 60); return `~${minutes} min audio`; }
  function historyMarkup() {
    if (!appState.history.length) return '<p class="s98-muted">Hali Listening attempt saqlanmagan.</p>';
    return `<div class="s98-history-list">${appState.history.slice().reverse().slice(0,5).map(row => `<div class="s98-history-row"><span><b>${esc(practiceTitle(row.title))}</b><small>${row.submittedAt ? new Date(row.submittedAt).toLocaleString() : 'Saved attempt'}</small></span><strong>${row.score}/40</strong><button type="button" class="s98-btn quiet" data-s98-review="${esc(row.id)}">Review</button></div>`).join('')}</div>`;
  }
  function testCardMarkup(test) {
    return `<article class="s98-test-card"><div class="s98-test-index">${esc(test.id.replace('mock-', 'SET '))}</div><div class="s98-test-content"><h3>${esc(practiceTitle(test.title))}</h3><p>40 savol · 4 ta mashq bloki · ZIP’dagi 8 ta qo‘shimcha trek · ${durationLabel(test.audio_seconds)}</p><small>${test.sections.map(s => esc(s.title.replace(/^Section \d+: /, ''))).join(' / ')}</small></div><button type="button" class="s98-btn primary" data-s98-start="${esc(test.id)}">Start practice</button></article>`;
  }
  function libraryMarkup() {
    const active = appState.activeAttempt && !appState.activeAttempt.submittedAt ? appState.activeAttempt : null;
    const latest = appState.history[appState.history.length - 1];
    return `<div class="s98-library-view"><section class="s98-intro-card"><div><span class="s98-eyebrow">10 CURATED SUPPLEMENTARY SETS</span><h2>Listening Practice Engine</h2><p>Har bir to‘plam 40 ta original IELTS Boost savolidan tuzilgan. Har blokda ikkita 5-savollik ZIP audio treki ketma-ket ijro etiladi. Bu to‘plamlar rasmiy IELTS testi emas va rasmiy test audiosini almashtirmaydi.</p></div><div class="s98-intro-metrics"><b>40</b><small>questions</small><b>4</b><small>sections</small><b>30:00</b><small>timer</small></div></section>
      ${voicePanelMarkup()}
      ${active ? `<section class="s98-resume-card"><div><b>Unfinished attempt saved</b><p>${esc(active.title)} · ${Object.keys(active.answers).length}/40 answered · section ${active.currentSection + 1}</p></div><button type="button" class="s98-btn primary" data-s98-resume>Resume attempt →</button></section>` : ''}
      <section class="s98-set-section"><div class="s98-card-head"><div><span class="s98-eyebrow">CURATED PRACTICE</span><h3>10 supplementary 40-question sets</h3></div><span class="s98-muted">400 questions · 80 tracks</span></div><div class="s98-test-list">${manifest.tests.map(testCardMarkup).join('')}</div></section>
      <section class="s98-adaptive-card"><div><span class="s98-eyebrow">ADAPTIVE MODE</span><h3>Build a fresh 40-question test</h3><p>84 kunlik audio bankidan takrorlanmaydigan 8 track tanlanadi. 81–84-kunlar ham ushbu pool ichida.</p></div><button type="button" class="s98-btn outline" data-s98-start="adaptive">Build adaptive test</button></section>
      <section class="s98-history-card"><div class="s98-card-head"><h3>Recent results</h3>${latest ? `<span class="s98-muted">Best practice evidence · not band score</span>` : ''}</div>${historyMarkup()}</section>
      <p class="s98-disclaimer">Manba va cheklov: ushbu mashqlar ZIP ichidagi 84 ta oldindan mavjud eSpeak sintetik MP3 va IELTS Boost kundalik skript/savollaridan foydalanadi. Ular rasmiy IELTS recording, rasmiy mock test yoki inson yozib olgan audio emas. These are not official IELTS recordings. Qurilma-native voice ham OS/brauzer TTS hisoblanadi. Natija faqat raw accuracy; IELTS band konvertatsiyasi yo‘q.</p>
    </div>`;
  }
  function ensureOverlay() {
    if (overlay && overlay.isConnected) return overlay;
    const node = document.createElement('div'); node.id = 's98-overlay'; node.className = 's98-overlay'; node.hidden = true;
    node.innerHTML = `<section class="s98-modal" role="dialog" aria-modal="true" aria-labelledby="s98-modal-title"><header class="s98-modal-head"><div><span class="s98-eyebrow">IELTS BOOST · STAGE 98</span><h1 id="s98-modal-title">Listening Practice Lab</h1></div><button type="button" class="s98-close" data-s98-action="close" aria-label="Close Listening Practice Lab">×</button></header><div id="s98-body" class="s98-modal-body"></div><div id="s98-toast" class="s98-toast" role="status" aria-live="polite" hidden></div></section>`;
    document.body.appendChild(node); overlay = node; return node;
  }
  async function open() {
    lastFocus = document.activeElement; appState = readState();
    const node = ensureOverlay(); node.hidden = false; modalView = 'library';
    const body = $('#s98-body', node); body.innerHTML = '<p class="s98-loading" role="status">Listening bank yuklanmoqda…</p>';
    try {
      await loadManifest(); refreshVoices(); renderLibrary();
      $('.s98-close', node)?.focus();
    } catch (error) { body.innerHTML = `<div class="s98-error" role="alert">${esc(error.message || error)}<button type="button" class="s98-btn outline" data-s98-action="retry-library">Retry</button></div>`; }
  }
  function renderLibrary() {
    const body = $('#s98-body'); if (!body || !overlay || overlay.hidden || !manifest) return;
    modalView = 'library'; body.innerHTML = libraryMarkup();
  }
  function activeVoicesSnapshot() {
    const a = assignedVoices();
    return { femaleVoiceURI: voiceKey(a.female), maleVoiceURI: voiceKey(a.male), femaleName: a.female?.name || '', maleName: a.male?.name || '' };
  }
  function confirmDiscard() {
    if (!appState.activeAttempt || appState.activeAttempt.submittedAt) return true;
    return typeof global.confirm === 'function' ? global.confirm('Joriy tugallanmagan Listening attempt o‘rniga yangi test boshlansinmi? Javoblar shu urinishdan olib tashlanadi.') : true;
  }
  function makeAdaptiveDays() {
    const pool = Array.from({ length: 84 }, (_, i) => i + 1);
    for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    return pool.slice(0, 8);
  }
  async function startTest(testId) {
    if (!confirmDiscard()) return;
    let days, title;
    if (testId === 'adaptive') { days = makeAdaptiveDays(); title = 'Adaptive Listening Practice'; }
    else { const test = getTest(testId); if (!test) { toast('Mock topilmadi.'); return; } days = test.days.slice(); title = practiceTitle(test.title); }
    const prefs = appState.preferences;
    const selected = chooseEngine(prefs.engine, prefs.femaleVoiceURI, prefs.maleVoiceURI, voices);
    const voiceAssignments = activeVoicesSnapshot();
    appState.activeAttempt = normaliseAttempt({ id: `s98-${now()}-${Math.random().toString(36).slice(2,8)}`, testId, title, days,
      engine: selected.engine, voiceAssignments, answers: {}, flags: [], currentSection: 0, activeQuestion: 1,
      playedSections: [false,false,false,false], completedSections: [false,false,false,false], phase: 'test', startedAt: now(), endsAt: now() + EXAM_MINUTES * 60000, reviewStartedAt: null, reviewEndsAt: null });
    appState.lastTestId = testId; persist();
    if(prefs.engine==='native'&&selected.engine!=='native')toast(selected.reason);
    await enterExam();
  }
  async function resumeAttempt() {
    const attempt = appState.activeAttempt; if (!attempt) return;
    await enterExam();
  }
  async function enterExam() {
    const body = $('#s98-body'); if (body) body.innerHTML = '<p class="s98-loading" role="status">8 audio track va 40 savol tayyorlanmoqda…</p>';
    try {
      await loadAttempt(appState.activeAttempt);
      if (!appState.activeAttempt.submittedAt && appState.activeAttempt.phase === 'test' && appState.activeAttempt.endsAt <= now()) beginAnswerReview(true);
      if (!appState.activeAttempt.submittedAt && appState.activeAttempt.phase === 'review' && appState.activeAttempt.reviewEndsAt <= now()) submitAttempt(true);
      modalView = appState.activeAttempt.submittedAt ? 'review' : 'exam';
      if (modalView === 'exam') renderExam(); else renderReview(appState.activeAttempt);
      startTimer();
    } catch (error) { if (body) body.innerHTML = `<div class="s98-error" role="alert">${esc(error.message || error)}<button type="button" class="s98-btn outline" data-s98-action="back-library">Back to library</button></div>`; }
  }
  function activeQuestion() { return loadedExam?.questions?.[appState.activeAttempt.activeQuestion - 1] || null; }
  function questionNavigatorMarkup(attempt) {
    return `<div class="s98-qnav" role="group" aria-label="Listening questions 1 to 40">${Array.from({length:40},(_,i)=>{
      const n=i+1, status=Object.prototype.hasOwnProperty.call(attempt.answers,String(n))?'answered':'unanswered';
      return `<button type="button" class="s98-qnav-item ${status} ${attempt.flags.includes(n)?'flagged':''} ${attempt.activeQuestion===n?'active':''}" data-s98-nav="${n}" aria-label="Question ${n}, ${status}${attempt.flags.includes(n)?', flagged':''}" aria-current="${attempt.activeQuestion===n?'true':'false'}">${n}</button>`;
    }).join('')}</div>`;
  }
  function currentQuestionMarkup() {
    const q=activeQuestion(), attempt=appState.activeAttempt; if(!q)return '<p class="s98-error">Question topilmadi.</p>';
    return `<article class="s98-question-panel"><div class="s98-question-meta"><span>QUESTION ${q.no} OF 40</span><span>${esc(q.type)}</span><button type="button" class="s98-flag-btn ${attempt.flags.includes(q.no)?'is-flagged':''}" data-s98-flag="${q.no}" aria-pressed="${attempt.flags.includes(q.no)}">${attempt.flags.includes(q.no)?'⚑ Flagged':'⚐ Flag for review'}</button></div>
      <h2>${esc(q.prompt)}</h2><p class="s98-muted">Select one answer. Your choice is saved on this device.</p>
      <div class="s98-options">${q.options.map((option,i)=>`<label class="s98-option ${attempt.answers[String(q.no)]===i?'selected':''}"><input type="radio" name="s98-answer-${q.no}" value="${i}" data-s98-answer="${q.no}" ${attempt.answers[String(q.no)]===i?'checked':''}><span class="s98-option-letter">${String.fromCharCode(65+i)}</span><span>${esc(option)}</span></label>`).join('')}</div>
      <div class="s98-question-nav-actions"><button type="button" class="s98-btn outline" data-s98-nav="${Math.max(1,q.no-1)}" ${q.no===1?'disabled':''}>← Previous</button><span>${Object.keys(attempt.answers).length}/40 answered</span><button type="button" class="s98-btn primary" data-s98-nav="${Math.min(40,q.no+1)}" ${q.no===40?'disabled':''}>Next →</button></div>
    </article>`;
  }
  function renderExam() {
    const body=$('#s98-body'), attempt=appState.activeAttempt; if(!body||!loadedExam||!attempt)return;
    const section=loadedExam.sections[attempt.currentSection], completed=attempt.completedSections.filter(Boolean).length;
    const playbackDone=attempt.completedSections[attempt.currentSection];
    const inAnswerReview=attempt.phase === 'review';
    const timerDeadline=inAnswerReview ? attempt.reviewEndsAt : attempt.endsAt;
    const voiceText=attempt.engine==='native' ? `Device voices · ${esc(attempt.voiceAssignments.femaleName)} / ${esc(attempt.voiceAssignments.maleName)}` : 'Bundled offline · dual synthetic voices';
    body.innerHTML=`<div class="s98-exam-view"><div class="s98-exam-top"><div><span class="s98-eyebrow">${esc(attempt.title)}</span><h2>Listening practice session</h2><p>${voiceText} · One-play audio sections</p></div><div class="s98-exam-clock ${inAnswerReview?'is-review':''}"><small>${inAnswerReview?'ANSWER CHECK · 2 MIN':'TIME REMAINING'}</small><strong id="s98-time">${formatTime(timerDeadline-now())}</strong></div></div>
      <div class="s98-exam-progress"><span>${completed}/4 sections completed</span><span>${Object.keys(attempt.answers).length}/40 answers</span><div><i style="width:${Object.keys(attempt.answers).length/40*100}%"></i></div></div>
      <div class="s98-section-tabs" role="group" aria-label="Listening sections">${loadedExam.sections.map((s,i)=>`<button type="button" data-s98-section="${i}" class="${i===attempt.currentSection?'active':''} ${attempt.completedSections[i]?'done':''}" aria-current="${i===attempt.currentSection?'step':'false'}">Section ${i+1}<small>Q ${s.questions[0].no}–${s.questions[9].no}</small></button>`).join('')}</div>
      <section class="s98-audio-card"><div class="s98-audio-head"><div><span class="s98-eyebrow">SECTION ${section.number} AUDIO</span><h3>Listen carefully before moving on</h3></div><span class="s98-oneplay">${attempt.playedSections[section.index]?'PLAYED ONCE':'ONE PLAY ONLY'}</span></div>
        <p>${section.tracks.map(t=>esc(t.listening.title.replace(/^In-App Listening · /,''))).join(' → ')}</p>
        <p class="s98-muted">Two source tracks · 10 linked questions · transcript hidden until submission</p>
        <div class="s98-audio-controls">${inAnswerReview?'<span class="s98-done-pill warning">Audio closed · answer review only</span>':playbackDone?'<span class="s98-done-pill">✓ Section audio completed</span>':attempt.playedSections[section.index]?'<span class="s98-done-pill warning">Audio already started; it cannot be replayed</span>':`<button type="button" class="s98-btn primary s98-play" data-s98-action="play-section" data-section="${section.index}">▶ Play Section ${section.number} audio once</button>`}<span id="s98-playback-status" role="status" aria-live="polite">${inAnswerReview?'2-minute check: change or review your answers.':attempt.playedSections[section.index]?'Audio section used': 'Ready · '+(attempt.engine==='native'?'native device voices':'bundled dual voice MP3')}</span>${inAnswerReview?'':`<label class="s98-volume-control">Volume <input type="range" min="0" max="1" step="0.05" value="${appState.preferences.volume}" data-s98-volume aria-label="Listening audio volume"><output id="s98-volume-value">${Math.round(appState.preferences.volume*100)}%</output></label>`}</div>
      </section>
      ${questionNavigatorMarkup(attempt)}${currentQuestionMarkup()}
      <div class="s98-exam-footer"><button type="button" class="s98-btn outline" data-s98-action="back-library">Save & close</button><button type="button" class="s98-btn danger" data-s98-action="finish">${inAnswerReview?'Submit answers & finish':'Finish now'}</button></div>
      <p class="s98-disclaimer">Bu IELTS uslubidan ilhomlangan qo‘shimcha mashq, rasmiy IELTS testi emas. Audio ZIP ichidagi mavjud sintetik MP3 yoki qurilma TTS’dan olinadi; yangi audio bu modul tomonidan yaratilmaydi. Har blok faqat bir marta ijro etiladi. 30 daqiqalik test bosqichidan keyin 2 daqiqagacha javob tekshiruvi ochiladi; bu vaqtda audio qayta ijro etilmaydi.</p>
    </div>`;
    if(playback?.sectionIndex===attempt.currentSection) updatePlaybackStatus(playback.statusText || 'Audio is playing…');
  }
  function updatePlaybackStatus(text) { const n=$('#s98-playback-status'); if(n)n.textContent=text; }
  function setActiveQuestion(number) {
    const attempt=appState.activeAttempt; const q=Math.max(1,Math.min(40,Number(number)||1)); attempt.activeQuestion=q; attempt.currentSection=Math.floor((q-1)/10); persist(); renderExam();
    $(`[data-s98-nav="${q}"]`, overlay)?.focus();
  }
  function playSection(index) {
    const attempt=appState.activeAttempt; const section=loadedExam?.sections?.[index];
    if(!attempt||!section||attempt.playedSections[index])return;
    if(index>0&&!attempt.playedSections[index-1]){toast(`Avval Section ${index} audio’sini boshlang.`);return;}
    if(index>0&&attempt.playedSections[index-1]&&!attempt.completedSections[index-1]){toast(`Oldingi audio tugallanmagan; uni qayta tinglamasdan davom etyapsiz.`);}
    attempt.playedSections[index]=true; attempt.currentSection=index; attempt.activeQuestion=index*10+1; persist();
    renderExam();
    const runId=++playbackToken;
    playback={token:runId,sectionIndex:index,statusText:'Starting audio…',audio:null};
    const engineNow=attempt.engine==='native'?chooseEngine('native',attempt.voiceAssignments.femaleVoiceURI,attempt.voiceAssignments.maleVoiceURI,voices):{engine:'bundled'};
    if(attempt.engine==='native'&&engineNow.engine==='native') playNativeSection(section,runId,attempt.voiceAssignments);
    else {
      if(attempt.engine==='native'){attempt.engine='bundled';attempt.playbackError='Device voices unavailable after resume; bundled MP3 fallback used.';persist();toast('Qurilma voice’i mavjud emas. Keyingi bo‘limlar offline MP3 bilan davom etadi.');}
      playBundledSection(section,runId);
    }
  }
  function parseSectionQueue(section) {
    const queue=[];
    for(const track of section.tracks){
      const parsed=parseSpeakerSegments(track.listening.script,track.profile);
      for(const row of parsed.rows)queue.push({gender:row.gender,text:row.text,day:track.day});
    }
    return queue;
  }
  function playNativeSection(section,runId,assignments) {
    const female=englishVoices().find(v=>voiceKey(v)===assignments.femaleVoiceURI), male=englishVoices().find(v=>voiceKey(v)===assignments.maleVoiceURI);
    if(!female||!male||voiceKey(female)===voiceKey(male)){playbackError(runId,'Ikki xil device voice topilmadi.');return;}
    const queue=parseSectionQueue(section); let cursor=0;
    playback.statusText=`Native voice playback · 0/${queue.length} dialogue segments`;
    updatePlaybackStatus(playback.statusText);
    const synth=global.speechSynthesis;
    function next(){
      if(runId!==playbackToken)return;
      if(cursor>=queue.length){finishPlayback(runId,section.index);return;}
      const row=queue[cursor++], voice=row.gender==='female'?female:male;
      let utterance;
      try { utterance=new global.SpeechSynthesisUtterance(row.text); }
      catch(error){playbackError(runId,`Speech synthesis: ${error.message||error}`);return;}
      utterance.voice=voice; utterance.lang=voice.lang||'en-GB'; utterance.rate=0.96; utterance.pitch=1; utterance.volume=Math.max(0,Math.min(1,Number(appState?.preferences?.volume ?? 1)));
      if(playback)playback.utterance=utterance;
      utterance.onend=()=>{if(runId!==playbackToken)return;playback.statusText=`Native voice playback · ${cursor}/${queue.length} dialogue segments`;updatePlaybackStatus(playback.statusText);global.setTimeout(next,180);};
      utterance.onerror=event=>playbackError(runId,`Device voice error: ${event.error||'speech synthesis failed'}`);
      try{synth.speak(utterance);}catch(error){playbackError(runId,`Device voice error: ${error.message||error}`);}
    }
    next();
  }
  function playBundledSection(section,runId) {
    const tracks=section.tracks; let cursor=0;
    playback.statusText='Bundled MP3 playback · 0/2 tracks';updatePlaybackStatus(playback.statusText);
    function next(){
      if(runId!==playbackToken)return;
      if(cursor>=tracks.length){finishPlayback(runId,section.index);return;}
      const track=tracks[cursor++]; let audio;
      try{audio=new global.Audio(new URL(track.listening.audio_asset,document.baseURI).href);}catch(error){playbackError(runId,`MP3 player error: ${error.message||error}`);return;}
      playback.audio=audio;audio.preload='none';audio.playbackRate=1;audio.volume=Math.max(0,Math.min(1,Number(appState?.preferences?.volume ?? 1)));
      audio.onended=()=>{if(runId!==playbackToken)return;playback.statusText=`Bundled MP3 playback · ${cursor}/2 tracks`;updatePlaybackStatus(playback.statusText);next();};
      audio.onerror=()=>playbackError(runId,'MP3 faylni brauzer ijro eta olmadi. Internet/cache yoki audio faylni tekshir.');
      const result=audio.play();if(result&&typeof result.catch==='function')result.catch(error=>playbackError(runId,`Audio playback blocked: ${error.message||error}`));
    }
    next();
  }
  function finishPlayback(runId,sectionIndex){
    if(runId!==playbackToken)return;
    const attempt=appState.activeAttempt;attempt.completedSections[sectionIndex]=true;persist();
    playback={token:runId,sectionIndex,statusText:'Audio section completed · one play used',audio:null};
    renderExam();updatePlaybackStatus('✓ Audio complete · answers can be reviewed until submission');
  }
  function playbackError(runId,message){
    if(runId!==playbackToken)return;
    const attempt=appState.activeAttempt;attempt.playbackError=String(message).slice(0,300);persist();
    playback={token:runId,sectionIndex:attempt.currentSection,statusText:'Playback error · this section remains used',audio:null};
    updatePlaybackStatus(message);toast('Audio playback xatoligi. Bu section bir marta boshlangan deb belgilandi; yangi attempt orqali qayta boshlash mumkin.');
  }
  function stopPlayback(){
    playbackToken++;
    try{global.speechSynthesis?.cancel?.();}catch(_){}
    if(playback?.audio){try{playback.audio.pause();playback.audio.src='';}catch(_){}}
    playback=null;
  }
  function beginAnswerReview(auto=false){
    const attempt=appState?.activeAttempt;
    if(!attempt||attempt.submittedAt||attempt.phase==='review')return false;
    stopPlayback();
    attempt.phase='review';
    attempt.reviewStartedAt=now();
    attempt.reviewEndsAt=attempt.reviewStartedAt+ANSWER_REVIEW_MINUTES*60000;
    persist();
    modalView='exam';
    renderExam();
    if(!auto)toast('2-minute answer review boshlandi. Javoblarni tekshirib, yakunlang.');
    startTimer();
    return true;
  }
  function startTimer(){
    if(timerInterval)global.clearInterval(timerInterval);
    if(modalView!=='exam')return;
    timerInterval=global.setInterval(()=>{
      const attempt=appState?.activeAttempt;if(!attempt||attempt.submittedAt)return;
      const deadline=attempt.phase==='review'?attempt.reviewEndsAt:attempt.endsAt;
      const remaining=Number(deadline||0)-now();const n=$('#s98-time');if(n)n.textContent=formatTime(remaining);
      if(remaining<=0){submitAttempt(true);return;}
      if(Math.floor(remaining/1000)%10===0)persist();
    },1000);
  }
  function submitAttempt(auto=false){
    const attempt=appState?.activeAttempt;if(!attempt||attempt.submittedAt||!loadedExam)return;
    if(attempt.phase!=='review'){beginAnswerReview(auto);return;}
    if(!auto){
      const unanswered=40-Object.keys(attempt.answers).length;
      if(unanswered>0 && typeof global.confirm==='function' && !global.confirm(`${unanswered} ta savol javobsiz. Tekshiruvni tugatib javoblarni topshirasizmi?`))return;
    }
    stopPlayback();if(timerInterval){global.clearInterval(timerInterval);timerInterval=null;}
    const score=scoreAnswers(loadedExam.questions,attempt.answers);attempt.submittedAt=now();attempt.score=score.correct;attempt.sectionScores=score.sectionScores;
    const snapshot={id:attempt.id,testId:attempt.testId,title:attempt.title,days:attempt.days.slice(),answers:clone(attempt.answers),flags:attempt.flags.slice(),submittedAt:attempt.submittedAt,score:score.correct,sectionScores:score.sectionScores,engine:attempt.engine,phase:'review',reviewStartedAt:attempt.reviewStartedAt,reviewSeconds:Math.max(0,Math.min(ANSWER_REVIEW_MINUTES*60,Math.floor((now()-Number(attempt.reviewStartedAt||now()))/1000)))};
    appState.history=appState.history.filter(x=>x.id!==snapshot.id);appState.history.push(snapshot);appState.history=appState.history.slice(-30);persist();
    modalView='review';renderReview(attempt);
  }
  function renderReview(record){
    const body=$('#s98-body');if(!body||!loadedExam||!record)return;
    const score=scoreAnswers(loadedExam.questions,record.answers||{});
    body.innerHTML=`<div class="s98-review-view"><section class="s98-result-hero"><span class="s98-eyebrow">ATTEMPT COMPLETE</span><h2>${score.correct}<span>/40</span></h2><p>${Math.round(score.correct/40*100)}% raw accuracy · This is not an IELTS band score.</p><div class="s98-section-scores">${score.sectionScores.map((x,i)=>`<div><b>Part ${i+1}</b><strong>${x}/10</strong></div>`).join('')}</div></section>
      <div class="s98-review-toolbar"><h3>Answer review · 40 questions</h3><button type="button" class="s98-btn outline" data-s98-action="back-library">Back to test library</button></div>
      <div class="s98-review-list">${loadedExam.questions.map(q=>{const chosen=record.answers?.[String(q.no)],ok=Number(chosen)===q.answer;return `<article class="s98-review-item ${ok?'correct':'incorrect'}"><div class="s98-review-qhead"><b>Q${q.no} · ${esc(q.type)}</b><span>${chosen==null?'Not answered':ok?'Correct':'Incorrect'}</span></div><h4>${esc(q.prompt)}</h4><p><b>Correct answer:</b> ${esc(q.options[q.answer])}</p>${chosen==null?'':`<p><b>Your answer:</b> ${esc(q.options[chosen])}</p>`}<p>${esc(q.explanation)}</p>${q.evidence?`<blockquote>${esc(q.evidence)}</blockquote>`:''}</article>`;}).join('')}</div>
      <div class="s98-exam-footer"><button type="button" class="s98-btn primary" data-s98-action="back-library">Return to Listening Practice Lab</button></div>
      <p class="s98-disclaimer">Correct answers and explanations are sourced from the original IELTS Boost practice bank. The score is descriptive raw accuracy only; no official band estimate is inferred.</p></div>`;
  }
  async function reviewHistory(id){
    const row=appState.history.find(x=>x.id===id);if(!row)return;
    const record={...clone(row),submittedAt:Number(row.submittedAt)||now()};
    const body=$('#s98-body');if(body)body.innerHTML='<p class="s98-loading" role="status">Review ma’lumotlari yuklanmoqda…</p>';
    try{await loadAttempt(record);modalView='review';reviewRecord=record;renderReview(record);}
    catch(error){toast(error.message||'Review load error');renderLibrary();}
  }
  function changeVoice(role,value){
    const other=role==='female'?'male':'female';
    appState.preferences[role==='female'?'femaleVoiceURI':'maleVoiceURI']=String(value||'');
    if(appState.preferences.femaleVoiceURI&&appState.preferences.femaleVoiceURI===appState.preferences.maleVoiceURI){toast('Female va Male role uchun ikkita boshqa voice tanla.');appState.preferences[role==='female'?'femaleVoiceURI':'maleVoiceURI']='';}
    persist();renderLibrary();
  }
  function previewVoice(role){
    const assigned=assignedVoices(),voice=role==='female'?assigned.female:assigned.male;
    if(!voice||!global.speechSynthesis||!global.SpeechSynthesisUtterance){toast('Native preview bu brauzerda mavjud emas.');return;}
    try{
      global.speechSynthesis.cancel();const text=role==='female'?'Hello. I will be the female speaker in this Listening practice conversation. Please listen to the voice and accent.':'Hello. I will be the male speaker in this Listening practice conversation. Please listen to the voice and accent.';
      const u=new global.SpeechSynthesisUtterance(text);u.voice=voice;u.lang=voice.lang||'en-GB';u.rate=0.95;u.pitch=1;global.speechSynthesis.speak(u);
    }catch(error){toast(`Voice preview error: ${error.message||error}`);}
  }
  function close(){
    stopPlayback();if(timerInterval){global.clearInterval(timerInterval);timerInterval=null;}
    if(overlay)overlay.hidden=true;
    if(lastFocus?.focus)lastFocus.focus();
  }
  function onClick(event){
    const target=event.target.closest?.('[data-s98-open],[data-s98-action],[data-s98-start],[data-s98-resume],[data-s98-review],[data-s98-nav],[data-s98-flag],[data-s98-section],[data-s98-preview]');if(!target)return;
    if(target.hasAttribute('data-s98-open')){event.preventDefault();open();return;}
    if(!overlay||overlay.hidden)return;
    if(target.dataset.s98Preview){previewVoice(target.dataset.s98Preview);return;}
    if(target.dataset.s98Start){startTest(target.dataset.s98Start);return;}
    if(target.hasAttribute('data-s98-resume')){resumeAttempt();return;}
    if(target.dataset.s98Review){reviewHistory(target.dataset.s98Review);return;}
    if(target.dataset.s98Nav){setActiveQuestion(Number(target.dataset.s98Nav));return;}
    if(target.dataset.s98Flag){const n=Number(target.dataset.s98Flag),attempt=appState.activeAttempt;attempt.flags=attempt.flags.includes(n)?attempt.flags.filter(x=>x!==n):attempt.flags.concat(n);persist();renderExam();$(`[data-s98-flag="${n}"]`,overlay)?.focus();return;}
    if(target.dataset.s98Section!=null){const index=Number(target.dataset.s98Section);if(index>=0&&index<4){appState.activeAttempt.currentSection=index;appState.activeAttempt.activeQuestion=index*10+1;persist();renderExam();}return;}
    const action=target.dataset.s98Action;
    if(action==='close'){close();return;}
    if(action==='play-section'){playSection(Number(target.dataset.section));return;}
    if(action==='finish'){submitAttempt(false);return;}
    if(action==='back-library'){stopPlayback();if(timerInterval){global.clearInterval(timerInterval);timerInterval=null;}renderLibrary();return;}
    if(action==='refresh-voices'){refreshVoices();renderLibrary();toast(`${englishVoices().length} ta inglizcha voice aniqlandi.`);return;}
    if(action==='swap-voices'){
      const f=appState.preferences.femaleVoiceURI;appState.preferences.femaleVoiceURI=appState.preferences.maleVoiceURI;appState.preferences.maleVoiceURI=f;persist();renderLibrary();return;
    }
    if(action==='retry-library'){manifestPromise=null;loadManifest().then(renderLibrary).catch(error=>toast(error.message));return;}
  }
  function onChange(event){
    const target=event.target;
    if(target.matches?.('[data-s98-voice]')){changeVoice(target.dataset.s98Voice,target.value);return;}
    if(target.matches?.('[data-s98-engine]')){appState.preferences.engine=['auto','native','bundled'].includes(target.value)?target.value:'auto';persist();renderLibrary();return;}
    if(target.matches?.('[data-s98-volume]')){const volume=Math.max(0,Math.min(1,Number(target.value)||0));appState.preferences.volume=volume;if(playback?.audio)playback.audio.volume=volume;if(playback?.utterance)playback.utterance.volume=volume;const output=$('#s98-volume-value');if(output)output.textContent=`${Math.round(volume*100)}%`;persist();return;}
    if(target.matches?.('[data-s98-answer]')){
      const no=Number(target.dataset.s98Answer),answer=Number(target.value);if(no>=1&&no<=40&&answer>=0&&answer<=3){appState.activeAttempt.answers[String(no)]=answer;persist();const active=appState.activeAttempt.activeQuestion;renderExam();$(`[data-s98-nav="${active}"]`,overlay)?.focus();}
    }
  }
  function onKeydown(event){
    if(!overlay||overlay.hidden)return;
    if(event.key==='Escape'){event.preventDefault();close();return;}
    if(event.key==='Tab'){
      const nodes=$$('button:not([disabled]),select:not([disabled]),input:not([disabled])',overlay).filter(x=>x.offsetParent!==null);
      if(!nodes.length)return;const first=nodes[0],last=nodes[nodes.length-1];
      if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
      else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
    }
  }
  function onVisibility(){if(document.hidden){persist();if(playback){stopPlayback();toast('Sahifa yashiringani uchun audio to‘xtatildi. Boshlangan section qayta tinglanmaydi.');}}}
  function bootObserver(){core=getCore();const host=$('#app');if(host&&global.MutationObserver){observer=new global.MutationObserver(()=>mountLauncher());observer.observe(host,{childList:true,subtree:true});}mountLauncher();}
  document.addEventListener('click',onClick);
  document.addEventListener('change',onChange);
  document.addEventListener('keydown',onKeydown,true);
  document.addEventListener('visibilitychange',onVisibility);
  global.addEventListener('pagehide',()=>{persist();stopPlayback();});
  if(global.speechSynthesis){global.speechSynthesis.addEventListener?.('voiceschanged',refreshVoices);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bootObserver,{once:true});else bootObserver();
  if(global.setTimeout)global.setTimeout(()=>{if(global.speechSynthesis)refreshVoices();},250);
})(window, document);

  });
  registry.register("assets/js/stages/stage100-full-mock.js", function stage4Factory_3() {
/* IELTS Boost · Stage 100 · Full Academic Mock Conductor.
 * Coordinates the existing Stage97 Reading/Writing, Stage98 Listening and Stage99 Speaking engines.
 * It records only completion evidence and transparent section-level summaries; no composite IELTS band.
 */
(function (global, document) {
  'use strict';
  const VERSION = '100.1.0-full-mock-timed-sequence';
  const STORAGE_KEY = 'stage100FullMock';
  const CONFIG_URL = './data/stage100-full-mock.json';
  const SECTION_ORDER = ['listening', 'reading', 'writing', 'speaking'];
  const DEFAULT_TOTAL_MS = 166 * 60 * 1000;
  const TICK_MS = 1000;
  const LABELS = { listening: 'Listening', reading: 'Reading', writing: 'Writing', speaking: 'Speaking' };
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const clone = value => JSON.parse(JSON.stringify(value));
  const esc = value => String(value == null ? '' : value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const asTime = value => Number.isFinite(Number(value)) ? Number(value) : 0;
  const iso = value => value ? new Date(value).toISOString() : null;

  function emptyState() { return { schemaVersion: 2, activeSession: null, history: [] }; }
  function normaliseSection(value) {
    const v = value && typeof value === 'object' ? value : {};
    return {
      status: ['pending', 'in_progress', 'completed'].includes(v.status) ? v.status : 'pending',
      launchedAt: asTime(v.launchedAt) || null,
      completedAt: asTime(v.completedAt) || null,
      launchCount: Math.max(0, Math.min(100, Math.floor(asTime(v.launchCount)))),
      firstStartedAt: asTime(v.firstStartedAt) || null,
      lastStartedAt: asTime(v.lastStartedAt) || null,
      baseline: v.baseline && typeof v.baseline === 'object' ? {
        ids: Array.isArray(v.baseline.ids) ? v.baseline.ids.map(String).slice(-40) : [],
        activeId: String(v.baseline.activeId || ''),
        submittedAt: asTime(v.baseline.submittedAt) || 0,
        fingerprint: String(v.baseline.fingerprint || '').slice(0, 80)
      } : { ids: [], activeId: '', submittedAt: 0, fingerprint: '' },
      result: v.result && typeof v.result === 'object' ? clone(v.result) : null
    };
  }
  function normaliseSession(value) {
    if (!value || typeof value !== 'object') return null;
    const sections = {};
    SECTION_ORDER.forEach(key => { sections[key] = normaliseSection(value.sections?.[key]); });
    const status = ['active', 'completed', 'partial', 'timed_out'].includes(value.status) ? value.status : 'active';
    const timerMode = value.timerMode === 'timed' ? 'timed' : 'untimed';
    const remainingMs = timerMode === 'timed' ? Math.max(0, Number.isFinite(Number(value.remainingMs)) ? Number(value.remainingMs) : DEFAULT_TOTAL_MS) : null;
    return {
      id: String(value.id || '').slice(0, 100),
      title: String(value.title || 'IELTS Academic Full Mock').slice(0, 120),
      status,
      startedAt: asTime(value.startedAt) || Date.now(),
      updatedAt: asTime(value.updatedAt) || Date.now(),
      completedAt: asTime(value.completedAt) || null,
      timerMode, remainingMs, paused: timerMode === 'timed' ? !!value.paused : false,
      lastResumedAt: timerMode === 'timed' && !value.paused ? (asTime(value.lastResumedAt) || asTime(value.startedAt) || Date.now()) : null,
      pausedAt: asTime(value.pausedAt) || null, pauseCount: Math.max(0, Math.min(500, Math.floor(asTime(value.pauseCount)))),
      pauseReason: String(value.pauseReason || '').slice(0, 80),
      timedOutAt: asTime(value.timedOutAt) || null,
      activeSection: SECTION_ORDER.includes(value.activeSection) ? value.activeSection : '',
      sections,
      completionOrder: Array.isArray(value.completionOrder) ? value.completionOrder.filter(x => SECTION_ORDER.includes(x)).slice(0, 4) : [],
      note: String(value.note || '').slice(0, 800)
    };
  }
  function normaliseState(value) {
    const base = emptyState();
    if (!value || typeof value !== 'object') return base;
    base.activeSession = normaliseSession(value.activeSession);
    base.history = Array.isArray(value.history)
      ? value.history.slice(-20).map(normaliseSession).filter(Boolean).filter(x => x.status !== 'active')
      : [];
    return base;
  }
  function validateConfig(config) {
    if (!config || config.stage !== 100 || config.schema_version !== 2 || config.release !== VERSION) return false;
    if (!Array.isArray(config.order) || config.order.join('|') !== SECTION_ORDER.join('|')) return false;
    if (!config.sections || !config.rules || config.rules.all_sections_required_for_complete !== true || config.rules.composite_band_estimate !== false || config.rules.ordered_sections_required !== true) return false;
    if (config.total_duration_minutes !== 166 || config.practice_sequence_total_minutes !== 166 || config.computer_delivered_core_minutes !== 152 || config.speaking_practice_addon_minutes !== 14 || config.rules.timed_mode_enabled !== true || config.rules.listening_includes_two_minute_answer_review !== true || config.rules.speaking_is_practice_addon !== true) return false;
    return SECTION_ORDER.every(key => Number.isInteger(config.sections[key]?.duration_minutes) && config.sections[key].duration_minutes > 0 && config.sections[key].module_stage === ({ listening: 98, reading: 97, writing: 97, speaking: 99 }[key]));
  }
  function wordCount(value) {
    const matches = String(value || '').match(/[\p{L}\p{N}]+(?:['’‘\-][\p{L}\p{N}]+)*/gu);
    return matches ? matches.length : 0;
  }
  function fingerprint(value) {
    const text = JSON.stringify(value || null);
    let hash = 2166136261;
    for (let i = 0; i < text.length; i++) { hash ^= text.charCodeAt(i); hash = Math.imul(hash, 16777619); }
    return (hash >>> 0).toString(16).padStart(8, '0');
  }
  function makeBaseline(snapshot) {
    const listening = snapshot?.stage98Listening || {};
    const speaking = snapshot?.stage99SpeakingMock || {};
    const computer = snapshot?.stage97Computer || {};
    const r = computer.reading || {}, w = computer.writing || {};
    return {
      listening: { ids: (listening.history || []).map(x => x.id).filter(Boolean), activeId: String(listening.activeAttempt?.id || '') },
      reading: { submittedAt: asTime(r.submittedAt), fingerprint: fingerprint({ passages: r.passages, questions: r.questions?.map(q => [q.prompt, q.answer]), timer: r.timer }) },
      writing: { submittedAt: asTime(w.submittedAt), fingerprint: fingerprint({ prompts: w.prompts, drafts: w.drafts, timer: w.timer }) },
      speaking: { ids: (speaking.history || []).map(x => x.id).filter(Boolean), activeId: String(speaking.activeAttempt?.id || '') }
    };
  }
  function createSession(snapshot, timestamp = Date.now(), mode = 'timed', totalBudgetMs = DEFAULT_TOTAL_MS) {
    const baseline = makeBaseline(snapshot || {});
    const timerMode = mode === 'untimed' ? 'untimed' : 'timed';
    const sections = {};
    SECTION_ORDER.forEach(key => { sections[key] = normaliseSection({ status: 'pending', baseline: baseline[key] }); });
    return normaliseSession({
      id: `s100-${timestamp}-${Math.random().toString(36).slice(2, 8)}`,
      title: 'IELTS Academic Full Mock', status: 'active', startedAt: timestamp, updatedAt: timestamp,
      timerMode, remainingMs: timerMode === 'timed' ? Math.max(60000, Number(totalBudgetMs) || DEFAULT_TOTAL_MS) : null,
      paused: false, lastResumedAt: timerMode === 'timed' ? timestamp : null, pauseCount: 0, pauseReason: '',
      activeSection: '', sections, completionOrder: [], note: ''
    });
  }
  function detectSectionEvidence(key, snapshot, session) {
    const section = session.sections[key];
    const wasLaunched = !!(section.launchCount > 0 && section.firstStartedAt);
    const sectionStart = asTime(section.firstStartedAt || section.launchedAt);
    const base = section.baseline || { ids: [], activeId: '', submittedAt: 0, fingerprint: '' };
    if (key === 'listening') {
      const state = snapshot?.stage98Listening || {};
      const row = wasLaunched ? (state.history || []).filter(x => x && x.id && !base.ids.includes(String(x.id)) && String(x.id) !== base.activeId && asTime(x.submittedAt) >= sectionStart).sort((a, b) => asTime(b.submittedAt) - asTime(a.submittedAt))[0] : null;
      if (row) return { status: 'completed', completedAt: asTime(row.submittedAt), result: {
        score: Math.max(0, Math.min(40, Number(row.score) || 0)), total: 40,
        sectionScores: Array.isArray(row.sectionScores) ? row.sectionScores.slice(0, 4).map(x => Math.max(0, Math.min(10, Number(x) || 0))) : null,
        engine: row.engine === 'native' ? 'native' : 'bundled', testTitle: String(row.title || 'Listening mock'), interpretation: 'Raw score only; not an IELTS band.'
      } };
      const active = state.activeAttempt;
      if (wasLaunched && active?.id && active.id !== base.activeId && asTime(active.startedAt) >= sectionStart) return { status: 'in_progress', completedAt: null, result: { answered: Object.keys(active.answers || {}).length, total: 40, testTitle: String(active.title || 'Listening mock') } };
      return { status: section.status === 'completed' ? 'completed' : section.status, completedAt: section.completedAt, result: section.result };
    }
    if (key === 'reading') {
      const state = snapshot?.stage97Computer?.reading || {};
      const submittedAt = asTime(state.submittedAt);
      const answered = Array.isArray(state.questions) ? state.questions.filter(q => String(q?.answer || '').trim()).length : 0;
      const passageCount = Array.isArray(state.passages) ? state.passages.filter(x => String(x || '').trim()).length : 0;
      const result = { answered, unanswered: 40 - answered, passageCount, interpretation: 'Answer coverage only. No automatic correctness or band score is available without an answer key.' };
      if (wasLaunched && submittedAt >= sectionStart && submittedAt !== base.submittedAt) return { status: 'completed', completedAt: submittedAt, result };
      const currentFingerprint = fingerprint({ passages: state.passages, questions: state.questions?.map(q => [q.prompt, q.answer]), timer: state.timer });
      if (wasLaunched && currentFingerprint !== base.fingerprint) return { status: 'in_progress', completedAt: null, result };
      return { status: section.status, completedAt: section.completedAt, result: section.result };
    }
    if (key === 'writing') {
      const state = snapshot?.stage97Computer?.writing || {};
      const submittedAt = asTime(state.submittedAt);
      const task1 = wordCount(state.drafts?.task1), task2 = wordCount(state.drafts?.task2);
      const result = { task1Words: task1, task2Words: task2, task1ReferenceMinimumMet: task1 >= 150, task2ReferenceMinimumMet: task2 >= 250, interpretation: 'Word counts are process checks, not Writing band scores.' };
      if (wasLaunched && submittedAt >= sectionStart && submittedAt !== base.submittedAt) return { status: 'completed', completedAt: submittedAt, result };
      const currentFingerprint = fingerprint({ prompts: state.prompts, drafts: state.drafts, timer: state.timer });
      if (wasLaunched && currentFingerprint !== base.fingerprint) return { status: 'in_progress', completedAt: null, result };
      return { status: section.status, completedAt: section.completedAt, result: section.result };
    }
    if (key === 'speaking') {
      const state = snapshot?.stage99SpeakingMock || {};
      const row = wasLaunched ? (state.history || []).filter(x => x && x.id && !base.ids.includes(String(x.id)) && String(x.id) !== base.activeId && asTime(x.completedAt) >= sectionStart && x.status === 'complete').sort((a, b) => asTime(b.completedAt) - asTime(a.completedAt))[0] : null;
      if (row) {
        const ratings = row.review?.ratings || {};
        const keys = ['fluency', 'lexical', 'grammar', 'pronunciation'];
        const values = keys.map(k => Number(ratings[k])).filter(n => Number.isFinite(n) && n >= 1 && n <= 9);
        return { status: 'completed', completedAt: asTime(row.completedAt), result: {
          title: String(row.title || 'Speaking mock'), audioParts: Object.values(row.clips || {}).filter(Boolean).length,
          selfReflectionMean: values.length === 4 ? Number((values.reduce((a, b) => a + b, 0) / 4).toFixed(2)) : null,
          selfRatings: Object.fromEntries(keys.map(k => { const n = Number(ratings[k]); return [k, Number.isFinite(n) && n >= 1 && n <= 9 ? n : null]; })),
          ratedCriteria: values.length, interpretation: 'Learner reflection only; not an examiner-assigned band.'
        } };
      }
      const active = state.activeAttempt;
      if (wasLaunched && active?.id && active.id !== base.activeId && asTime(active.startedAt) >= sectionStart) return { status: 'in_progress', completedAt: null, result: { phase: String(active.phase || 'part1'), recordings: Object.values(active.clips || {}).filter(Boolean).length } };
      return { status: section.status, completedAt: section.completedAt, result: section.result };
    }
    return { status: 'pending', completedAt: null, result: null };
  }
  function analyseSession(snapshot, value) {
    const session = normaliseSession(value);
    if (!session) return null;
    SECTION_ORDER.forEach(key => {
      const before = session.sections[key];
      const detected = detectSectionEvidence(key, snapshot || {}, session);
      if (detected.status === 'completed') {
        if (before.status !== 'completed') session.completionOrder.push(key);
        before.status = 'completed'; before.completedAt = detected.completedAt || before.completedAt || Date.now(); before.result = detected.result;
      } else if (before.status !== 'completed' && detected.status === 'in_progress') {
        before.status = 'in_progress'; before.result = detected.result;
      }
    });
    session.updatedAt = Date.now();
    const complete = SECTION_ORDER.every(key => session.sections[key].status === 'completed');
    if (complete) { session.status = 'completed'; session.completedAt = session.completedAt || Math.max(...SECTION_ORDER.map(key => session.sections[key].completedAt || 0)); }
    return session;
  }
  function buildReport(sessionValue) {
    const session = normaliseSession(sessionValue);
    if (!session) return null;
    return {
      release: VERSION, sessionId: session.id, status: session.status,
      startedAt: iso(session.startedAt), completedAt: iso(session.completedAt),
      timerMode: session.timerMode, timedOutAt: iso(session.timedOutAt),
      timeBudgetMs: session.timerMode === 'timed' ? DEFAULT_TOTAL_MS : null,
      remainingMs: session.timerMode === 'timed' ? (session.status === 'active' ? remainingTime(session) : session.remainingMs) : null,
      pauseCount: session.pauseCount || 0,
      durationElapsedMs: session.timerMode === 'timed' ? Math.max(0, DEFAULT_TOTAL_MS - (session.remainingMs || 0)) : (session.completedAt ? Math.max(0, session.completedAt - session.startedAt) : null),
      sections: Object.fromEntries(SECTION_ORDER.map(key => [key, {
        label: LABELS[key], status: session.sections[key].status,
        completedAt: iso(session.sections[key].completedAt), result: clone(session.sections[key].result)
      }])),
      interpretation: 'This is a completion and practice-evidence report, not an official IELTS result. Section metrics retain their own scales; no overall band or cross-skill average is calculated.'
    };
  }
  function formatDuration(milliseconds) {
    const minutes = Math.max(0, Math.round(Number(milliseconds || 0) / 60000));
    return `${Math.floor(minutes / 60)}h ${String(minutes % 60).padStart(2, '0')}m`;
  }
  function formatClock(milliseconds) {
    const seconds = Math.max(0, Math.ceil(Number(milliseconds || 0) / 1000));
    const h = Math.floor(seconds / 3600), m = Math.floor(seconds % 3600 / 60), s = seconds % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }
  function remainingTime(session, now = Date.now()) {
    if (!session || session.timerMode !== 'timed') return null;
    const stored = Math.max(0, Number(session.remainingMs) || 0);
    if (session.paused || !session.lastResumedAt) return stored;
    return Math.max(0, stored - Math.max(0, now - session.lastResumedAt));
  }
  function checkpointTimer(session, now = Date.now()) {
    if (!session || session.timerMode !== 'timed' || session.paused) return remainingTime(session, now);
    const remaining = remainingTime(session, now);
    session.remainingMs = remaining; session.lastResumedAt = remaining > 0 ? now : null;
    return remaining;
  }
  function nextSectionKey(session) {
    return SECTION_ORDER.find(key => session?.sections?.[key]?.status !== 'completed') || '';
  }
  function timerDeadline(session) {
    return session?.timerMode === 'timed' && !session.paused && session.lastResumedAt ? session.lastResumedAt + Math.max(0, Number(session.remainingMs) || 0) : null;
  }

  let core = null, config = null, overlay = null, observer = null, focusBeforeOpen = null, toastTimer = null, timerInterval = null;
  let selectedReport = null, viewSessionId = '';
  function snapshot() { core = global.__IELTS_BOOST_CORE__ || core; try { return core?.getStateSnapshot?.() || {}; } catch (_) { return {}; } }
  function readState() { return normaliseState(snapshot()[STORAGE_KEY]); }
  function saveState(next) {
    core = global.__IELTS_BOOST_CORE__ || core;
    if (!core?.updateState) throw new Error('Stage 100 requires the local core storage adapter.');
    core.updateState(root => { root[STORAGE_KEY] = clone(normaliseState(next)); }, false);
    return readState();
  }
  function toast(message) {
    const node = $('#s100-toast');
    if (!node) return;
    node.textContent = message; node.hidden = false;
    if (toastTimer) global.clearTimeout(toastTimer);
    toastTimer = global.setTimeout(() => { node.hidden = true; }, 4200);
  }
  function currentSession() { return readState().activeSession; }
  function refreshSession(silent = false) {
    const state = readState();
    if (!state.activeSession) return null;
    const before = state.activeSession;
    const deadline = timerDeadline(before);
    const updated = analyseSession(snapshot(), before);
    if (updated.timerMode === 'timed' && !updated.paused) checkpointTimer(updated);
    const exhausted = updated.timerMode === 'timed' && remainingTime(updated) <= 0;
    const completedBeforeDeadline = updated.status === 'completed' && (!deadline || (updated.completedAt || Date.now()) <= deadline);
    if (exhausted && !completedBeforeDeadline) return archiveAsTimedOut(updated);
    if (updated.status === 'completed') {
      state.activeSession = null;
      state.history = state.history.filter(x => x.id !== updated.id);
      state.history.push(updated); state.history = state.history.slice(-20);
      saveState(state); selectedReport = updated; viewSessionId = updated.id; updateTimerWidget();
      if (!silent) toast('To‘rtta bo‘lim yakunlandi. Full Mock report tayyor.');
      return updated;
    }
    if (updated.activeSection && updated.sections[updated.activeSection]?.status === 'completed') updated.activeSection = '';
    state.activeSession = updated; saveState(state); updateTimerWidget();
    if (!silent) toast('Progress yangilandi. Yangi Finish/Submit dalili asosida keyingi bo‘lim ochildi.');
    return updated;
  }
  function archiveAsTimedOut(session) {
    const state = readState();
    const timedOut = normaliseSession(session);
    timedOut.status = 'timed_out'; timedOut.timedOutAt = Date.now(); timedOut.updatedAt = timedOut.timedOutAt;
    timedOut.remainingMs = 0; timedOut.lastResumedAt = null; timedOut.paused = true;
    state.activeSession = null; state.history = state.history.filter(x => x.id !== timedOut.id); state.history.push(timedOut); state.history = state.history.slice(-20);
    saveState(state); selectedReport = timedOut; viewSessionId = timedOut.id; updateTimerWidget();
    try {
      if (timedOut.activeSection === 'listening') global.IELTSBoostStage98Listening?.close?.();
      else if (timedOut.activeSection === 'reading' || timedOut.activeSection === 'writing') global.IELTSBoostStage97ComputerMode?.close?.();
      else if (timedOut.activeSection === 'speaking') global.IELTSBoostStage99SpeakingMock?.close?.();
    } catch (error) { console.warn('[Stage100] Native module close after timeout failed:', error); }
    toast('Global mock vaqti tugadi. Sessiya partial report sifatida saqlandi; native modul yopildi.');
    return timedOut;
  }
  function pauseActiveSession(reason = 'manual') {
    const state = readState(), session = state.activeSession;
    if (!session || session.timerMode !== 'timed' || session.paused) return session;
    const remaining = checkpointTimer(session);
    if (remaining <= 0) return archiveAsTimedOut(session);
    session.paused = true; session.pausedAt = Date.now(); session.lastResumedAt = null;
    session.pauseCount += 1; session.pauseReason = reason === 'visibility' ? 'tab hidden / app switched' : reason === 'centre closed' ? 'mock centre closed' : 'manual pause';
    session.updatedAt = Date.now(); state.activeSession = session; saveState(state); updateTimerWidget();
    if (overlay && !overlay.hidden) renderDialog();
    return session;
  }
  function resumeActiveSession() {
    const state = readState(), session = state.activeSession;
    if (!session || session.timerMode !== 'timed' || !session.paused) return session;
    if (Number(session.remainingMs) <= 0) return archiveAsTimedOut(session);
    session.paused = false; session.lastResumedAt = Date.now(); session.pausedAt = null; session.pauseReason = '';
    session.updatedAt = Date.now(); state.activeSession = session; saveState(state); updateTimerWidget();
    if (overlay && !overlay.hidden) renderDialog();
    return session;
  }
  function timerTick() {
    const session = currentSession();
    if (!session || session.timerMode !== 'timed') { updateTimerWidget(); return; }
    const remaining = remainingTime(session);
    if (remaining <= 0) { refreshSession(); return; }
    updateTimerWidget();
  }
  function updateTimerWidget() {
    const session = currentSession();
    let widget = $('#s100-global-timer');
    if (!session || session.timerMode !== 'timed') { if (widget) widget.hidden = true; return; }
    if (!widget) {
      widget = document.createElement('aside'); widget.id = 's100-global-timer'; widget.className = 's100-global-timer'; widget.setAttribute('role', 'status'); widget.setAttribute('aria-live', 'off');
      widget.innerHTML = '<span class="s100-global-timer-label">FULL MOCK</span><strong data-s100-clock></strong><button type="button" data-s100-action="timer-toggle"></button>';
      document.body.appendChild(widget);
    }
    widget.hidden = false;
    const remain = remainingTime(session);
    const clock = $('[data-s100-clock]', widget); if (clock) clock.textContent = formatClock(remain);
    const button = $('[data-s100-action="timer-toggle"]', widget);
    if (button) { button.textContent = session.paused ? 'Resume' : 'Pause'; button.setAttribute('aria-label', session.paused ? 'Resume full mock timer' : 'Pause full mock timer'); }
    widget.classList.toggle('paused', session.paused);
    widget.classList.toggle('urgent', remain <= 5 * 60 * 1000);
  }
  function startTimerTicker() {
    if (timerInterval || !global.setInterval) return;
    timerInterval = global.setInterval(timerTick, TICK_MS);
  }
  function onVisibilityChange() {
    if (document.hidden) pauseActiveSession('visibility');
    else { updateTimerWidget(); if (overlay && !overlay.hidden) renderDialog(); }
  }

  function sectionMetric(key, section) {
    const r = section.result || {};
    if (section.status === 'pending') return 'Hali boshlanmagan';
    if (key === 'listening') return r.score != null ? `${r.score}/40 · ${r.sectionScores ? r.sectionScores.join(' / ') + ' (4×10)' : 'raw score'}` : `${r.answered || 0}/40 javob kiritilgan`;
    if (key === 'reading') return `${r.answered || 0}/40 javob · ${r.passageCount || 0}/3 passage`;
    if (key === 'writing') return `Task 1: ${r.task1Words || 0} · Task 2: ${r.task2Words || 0} words`;
    if (key === 'speaking') return `${r.audioParts || 0}/3 audio · ${r.selfReflectionMean == null ? 'self-rating yo‘q' : r.selfReflectionMean + '/9 self-reflection'}`;
    return '';
  }
  function sectionCardsMarkup(session) {
    const next = nextSectionKey(session);
    return SECTION_ORDER.map((key, index) => {
      const section = session.sections[key], cfg = config.sections[key];
      const unlocked = key === next && !session.paused && (session.timerMode !== 'timed' || remainingTime(session) > 0);
      const statusText = section.status === 'completed' ? 'Completed' : section.status === 'in_progress' ? 'In progress' : unlocked ? 'Unlocked' : 'Locked';
      const action = section.status === 'completed' ? 'Completed' : unlocked ? (section.status === 'in_progress' ? 'Continue section' : 'Open section') : session.paused ? 'Resume timer first' : 'Finish previous section';
      return `<article class="s100-section-card ${section.status} ${unlocked ? 'unlocked' : 'locked'}" data-s100-card="${key}">
        <div class="s100-section-number">0${index + 1}</div>
        <div class="s100-section-main"><div class="s100-section-head"><h3>${esc(cfg.label)}</h3><span class="s100-status ${section.status}">${statusText}</span></div>
          <p>${cfg.duration_minutes} min ${cfg.duration_note ? '· ' + esc(cfg.duration_note) : ''} · Stage ${cfg.module_stage}</p>
          <small>${esc(sectionMetric(key, section))}</small></div>
        <button type="button" class="s100-btn ${unlocked ? 'primary' : 'quiet'}" data-s100-open-section="${key}" ${unlocked ? '' : 'disabled'}>${action}${unlocked ? ' →' : ''}</button>
      </article>`;
    }).join('');
  }
  function reportMarkup(session) {
    const report = buildReport(session);
    const count = SECTION_ORDER.filter(key => session.sections[key].status === 'completed').length;
    const complete = session.status === 'completed';
    const timedOut = session.status === 'timed_out';
    return `<section class="s100-report">
      <div class="s100-report-hero ${complete ? 'complete' : ''}"><span class="s100-eyebrow">${complete ? 'FULL MOCK COMPLETED' : timedOut ? 'TIME EXPIRED · PARTIAL RESULT' : 'FULL MOCK REPORT'}</span><h2>${count}/4 <small>sections complete</small></h2><p>${complete ? 'Barcha bo‘limlar o‘z amaliy modulida yakunlangan.' : timedOut ? 'Global timer tugadi. Yakunlanmagan bo‘limlar to‘liq imtihon natijasi hisoblanmaydi.' : 'Bu sessiya to‘liq yakunlanmagan. Tugallanmagan bo‘limlar aniq ko‘rsatilgan.'}</p></div>
      <div class="s100-report-grid">${SECTION_ORDER.map(key => { const s = session.sections[key]; return `<article><b>${LABELS[key]}</b><span>${s.status === 'completed' ? 'Completed' : s.status === 'in_progress' ? 'In progress' : 'Not started'}</span><small>${esc(sectionMetric(key, s))}</small></article>`; }).join('')}</div>
      <p class="s100-policy">${esc(report.interpretation)}</p>
      <div class="s100-actions"><button type="button" class="s100-btn primary" data-s100-export="${esc(session.id)}">Export JSON report</button><button type="button" class="s100-btn quiet" data-s100-action="start-new">Start a new full mock</button></div>
    </section>`;
  }
  function latestHistory() { const s = readState(); return s.history.slice().sort((a, b) => b.startedAt - a.startedAt)[0] || null; }
  function dialogMarkup() {
    const state = readState();
    const active = state.activeSession;
    const latest = !active ? (selectedReport || latestHistory()) : null;
    if (latest && !active) return `<div class="s100-body">${reportMarkup(latest)}${state.history.length > 1 ? `<section class="s100-history"><h3>Oldingi sessiyalar</h3>${state.history.slice().reverse().slice(1, 6).map(row => `<button type="button" data-s100-history="${esc(row.id)}"><span>${esc(new Date(row.startedAt).toLocaleDateString())}</span><b>${SECTION_ORDER.filter(k => row.sections[k].status === 'completed').length}/4</b><small>${esc(row.status)}</small></button>`).join('')}</section>` : ''}</div>`;
    if (!active) return `<div class="s100-body"><section class="s100-intro"><span class="s100-eyebrow">STAGE 100 · FOUR-SKILL EXAM FLOW</span><h2>One session. Four skills. Clear evidence.</h2><p>Listening, Reading, Writing va Speaking practice’ni bitta tartibli, saqlanadigan sessiyada bajaring. Speaking bu yerda 14 daqiqalik qo‘shimcha mashq; rasmiy Speaking suhbatini taqlid qilmaydi. Yangi sessiya ketma-ketlikni boshqaradi va timed rejimda yagona 166 daqiqalik practice countdown ishlatadi.</p><div class="s100-duration"><b>32 + 60 + 60 + 14 = 166</b><span>minut · Listening 32 (30+2 review) → Reading 60 → Writing 60 → Speaking 14 practice add-on</span></div></section>
      <div class="s100-prep-grid"><article><b>Before you start</b><p>Reading uchun ruxsatli 3 passage va 40 savolingizni; Writing uchun Task 1/2 promptlarini o‘zingiz kiriting.</p></article><article><b>How progress is counted</b><p>Har bir modul o‘zidagi Finish/Submit yoki yakunlangan attempt tarixini saqlagandagina bo‘lim tugallangan hisoblanadi.</p></article></div>
      <section class="s100-order">${SECTION_ORDER.map((key, i) => `<div><span>0${i + 1}</span><b>${LABELS[key]}</b><small>${config.sections[key].duration_minutes} min</small></div>`).join('')}</section>
      <p class="s100-policy">Bu IELTS Boost practice conductor, rasmiy IELTS imtihoni yoki rasmiy baholash emas. Listening’dagi 2 daqiqa javoblarni tekshirish bosqichi hisoblanadi. Speaking 14 daqiqasi practice add-on; rasmiy Speaking alohida examiner bilan o‘tkazilishi mumkin. Umumiy band, Reading accuracy yoki examiner score uydirib chiqarilmaydi.</p>
      <div class="s100-start-options"><button type="button" class="s100-btn primary s100-start" data-s100-action="start" data-s100-mode="timed">Start timed mock · 166:00 →</button><button type="button" class="s100-btn quiet s100-start" data-s100-action="start" data-s100-mode="untimed">Start untimed practice</button></div>
    </div>`;
    const completed = SECTION_ORDER.filter(key => active.sections[key].status === 'completed').length;
    const ratio = Math.round(completed / 4 * 100);
    const current = nextSectionKey(active);
    const remaining = remainingTime(active);
    const modeText = active.timerMode === 'timed' ? (active.paused ? 'PAUSED' : 'TIMED MOCK') : 'UNTIMED PRACTICE';
    return `<div class="s100-body"><section class="s100-active-hero"><div><span class="s100-eyebrow">${modeText} · ${esc(active.id)}</span><h2>${completed}/4 sections completed</h2><p>Started ${esc(new Date(active.startedAt).toLocaleString())} · ${active.timerMode === 'timed' ? `Remaining ${formatClock(remaining)} · ${active.pauseCount} pauses` : 'No global time limit'}</p></div><div class="s100-ring" style="--s100-progress:${ratio}%"><b>${ratio}%</b></div></section>
      ${active.timerMode === 'timed' ? `<section class="s100-timer-panel ${active.paused ? 'paused' : ''}"><div><span class="s100-eyebrow">GLOBAL EXAM TIMER</span><strong>${formatClock(remaining)}</strong><small>${active.paused ? `Paused${active.pauseReason ? ' · ' + esc(active.pauseReason) : ''}` : 'Counts down while this tab is active'}</small></div><button type="button" class="s100-btn ${active.paused ? 'primary' : 'quiet'}" data-s100-action="${active.paused ? 'resume' : 'pause'}">${active.paused ? 'Resume timer' : 'Pause timer'}</button></section>` : `<section class="s100-timer-panel untimed"><div><span class="s100-eyebrow">UNTIMED PRACTICE</span><strong>∞</strong><small>Section order is still enforced</small></div></section>`}
      <div class="s100-progress-track"><i style="width:${ratio}%"></i></div>
      <section class="s100-next-hint"><b>Next unlocked section:</b> ${current ? LABELS[current] : 'All sections complete'} · Finish each part in its native module to unlock the next one.</section>
      <section class="s100-section-list">${sectionCardsMarkup(active)}</section>
      <div class="s100-actions"><button type="button" class="s100-btn quiet" data-s100-action="refresh">Refresh progress</button><button type="button" class="s100-btn quiet" data-s100-action="export-active">Export current record</button><button type="button" class="s100-btn danger" data-s100-action="archive">Archive incomplete</button></div>
      <p class="s100-hint" role="status" aria-live="polite">Tartib: Listening → Reading → Writing → Speaking. Keyingi bo‘lim avvalgisi o‘z modulida Finish/Submit bo‘lgandan keyingina ochiladi. Tab yashirilganda timed mock avtomatik pauzalanadi.</p>
    </div>`;
  }
  function ensureOverlay() {
    if (overlay && overlay.isConnected) return overlay;
    const node = document.createElement('div'); node.id = 's100-overlay'; node.className = 's100-overlay'; node.hidden = true;
    node.innerHTML = `<section class="s100-dialog" role="dialog" aria-modal="true" aria-labelledby="s100-dialog-title" tabindex="-1"><header class="s100-header"><div><span class="s100-eyebrow">IELTS BOOST · STAGE 100</span><h1 id="s100-dialog-title">Full Academic Mock Centre</h1></div><button type="button" class="s100-close" data-s100-action="close" aria-label="Close Full Mock Centre">×</button></header><main id="s100-content" class="s100-content"></main><div id="s100-toast" class="s100-toast" role="status" aria-live="polite" hidden></div></section>`;
    document.body.appendChild(node); overlay = node; return node;
  }
  function renderDialog() { const node = ensureOverlay(); const content = $('#s100-content', node); if (content) content.innerHTML = dialogMarkup(); }
  function openDialog() { focusBeforeOpen = document.activeElement; const node = ensureOverlay(); node.hidden = false; renderDialog(); updateTimerWidget(); $('.s100-close', node)?.focus(); }
  function closeDialog() { if (!overlay) return; if (readState().activeSession?.timerMode === 'timed') pauseActiveSession('centre closed'); overlay.hidden = true; if (focusBeforeOpen?.focus) focusBeforeOpen.focus(); }
  function mountLauncher() {
    const host = $('#app');
    if (!host || !core || core.getPage?.() !== 'dashboard' || $('#s100-launch-card', host)) return;
    const state = readState(), active = state.activeSession, latest = state.history.slice().sort((a, b) => b.startedAt - a.startedAt)[0];
    const card = document.createElement('section'); card.id = 's100-launch-card'; card.className = 's100-launch-card card';
    card.innerHTML = `<div class="s100-launch-copy"><span class="s100-eyebrow">STAGE 100 · FULL ACADEMIC MOCK</span><h2>Full IELTS Mock Centre</h2><p>Stage 97 Reading/Writing, Stage 98 Listening va Stage 99 Speaking’ni yagona sessiyada boshqar.</p><div class="s100-launch-stats"><span><b>4</b> skills</span><span><b>4</b> independent engines</span><span><b>${active ? SECTION_ORDER.filter(k => active.sections[k].status === 'completed').length + '/4' : latest ? SECTION_ORDER.filter(k => latest.sections[k].status === 'completed').length + '/4 last' : '—'}</b> progress</span></div></div><button type="button" class="s100-btn primary" data-s100-action="open">${active ? 'Resume full mock →' : latest ? 'Open latest report →' : 'Start full mock →'}</button>`;
    const hero = $('.hero', host); if (hero) hero.insertAdjacentElement('afterend', card); else host.insertAdjacentElement('afterbegin', card);
  }
  function openSection(key) {
    const state = readState(), session = state.activeSession;
    if (!session || !SECTION_ORDER.includes(key)) return;
    if (session.timerMode === 'timed' && session.paused) { toast('Avval global taymerni davom ettir.'); return; }
    if (session.timerMode === 'timed' && remainingTime(session) <= 0) { refreshSession(); return; }
    if (key !== nextSectionKey(session)) { toast('Bo‘limlar tartibi saqlanadi. Avval oldingi bo‘limni yakunlang.'); return; }
    const sec = session.sections[key]; sec.status = 'in_progress';
    sec.launchedAt = Date.now(); sec.firstStartedAt = sec.firstStartedAt || sec.launchedAt; sec.lastStartedAt = sec.launchedAt; sec.launchCount += 1; session.activeSection = key; session.updatedAt = Date.now(); state.activeSession = session; saveState(state); renderDialog();
    try {
      if (key === 'listening') {
        if (!global.IELTSBoostStage98Listening?.open) throw new Error('Stage 98 Listening Engine topilmadi.');
        Promise.resolve(global.IELTSBoostStage98Listening.open()).catch(error => toast(error.message || String(error)));
      } else if (key === 'reading' || key === 'writing') {
        if (!global.IELTSBoostStage97ComputerMode?.open) throw new Error('Stage 97 Computer Mode topilmadi.');
        global.IELTSBoostStage97ComputerMode.open(key);
      } else if (key === 'speaking') {
        if (!global.IELTSBoostStage99SpeakingMock?.open) throw new Error('Stage 99 Speaking Engine topilmadi.');
        Promise.resolve(global.IELTSBoostStage99SpeakingMock.open()).catch(error => toast(error.message || String(error)));
      }
    } catch (error) { toast(error.message || String(error)); }
  }
  function exportJson(session) {
    const blob = new Blob([JSON.stringify(buildReport(session), null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob); const anchor = document.createElement('a');
    anchor.href = url; anchor.download = `ielts-boost-full-mock-${session.id}.json`; anchor.click();
    global.setTimeout(() => URL.revokeObjectURL(url), 1500);
  }
  function onClick(event) {
    const button = event.target.closest?.('[data-s100-action], [data-s100-open-section], [data-s100-export], [data-s100-history]');
    if (!button) return;
    if (button.dataset.s100Action === 'open') { openDialog(); return; }
    if (button.dataset.s100Action === 'close') { closeDialog(); return; }
    if (button.dataset.s100Action === 'back-home') { selectedReport = null; renderDialog(); return; }
    if (button.dataset.s100Action === 'start' || button.dataset.s100Action === 'start-new') {
      const state = readState();
      if (state.activeSession && !global.confirm('Active session archive qilinadi va yangi Full Mock boshlanadi. Davom etilsinmi?')) return;
      if (state.activeSession) { state.activeSession.status = 'partial'; state.activeSession.updatedAt = Date.now(); state.activeSession.paused = true; state.activeSession.lastResumedAt = null; state.history.push(state.activeSession); }
      const mode = button.dataset.s100Mode === 'untimed' ? 'untimed' : 'timed';
      const session = createSession(snapshot(), Date.now(), mode, (config.total_duration_minutes || 166) * 60000); state.activeSession = session; state.history = state.history.slice(-20); saveState(state); selectedReport = null; renderDialog(); updateTimerWidget(); return;
    }
    if (button.dataset.s100Action === 'refresh') { refreshSession(); renderDialog(); mountLauncher(); return; }
    if (button.dataset.s100Action === 'pause') { pauseActiveSession('manual'); return; }
    if (button.dataset.s100Action === 'resume') { resumeActiveSession(); return; }
    if (button.dataset.s100Action === 'timer-toggle') { const active = currentSession(); if (active?.paused) resumeActiveSession(); else pauseActiveSession('manual'); return; }
    if (button.dataset.s100Action === 'archive') {
      const state = readState(); if (!state.activeSession) return;
      if (!global.confirm('Bu sessiya partial deb saqlanadi. Keyin yangi full mock boshlash mumkin.')) return;
      state.activeSession.status = 'partial'; state.activeSession.updatedAt = Date.now(); state.activeSession.paused = true; state.activeSession.lastResumedAt = null; state.history = state.history.filter(x => x.id !== state.activeSession.id); state.history.push(state.activeSession); state.history = state.history.slice(-20); state.activeSession = null; saveState(state); selectedReport = latestHistory(); renderDialog(); mountLauncher(); return;
    }
    if (button.dataset.s100OpenSection) { openSection(button.dataset.s100OpenSection); return; }
    if (button.dataset.s100Export) { const session = readState().history.find(x => x.id === button.dataset.s100Export) || selectedReport; if (session) exportJson(session); return; }
    if (button.dataset.s100Action === 'export-active') { const session = currentSession(); if (session) exportJson(session); return; }
    if (button.dataset.s100History) { const row = readState().history.find(x => x.id === button.dataset.s100History); if (row) { selectedReport = row; renderDialog(); } }
  }
  function onKeydown(event) {
    if (!overlay || overlay.hidden || event.defaultPrevented) return;
    if (event.key === 'Escape') { event.preventDefault(); closeDialog(); return; }
    if (event.key !== 'Tab') return;
    const nodes = $$('button:not([disabled]),a[href],input:not([disabled]),textarea:not([disabled]),select:not([disabled]),[tabindex]:not([tabindex="-1"])', overlay).filter(x => x.offsetParent !== null);
    if (!nodes.length) { event.preventDefault(); $('.s100-dialog', overlay)?.focus(); return; }
    const first = nodes[0], last = nodes[nodes.length - 1];
    if (event.shiftKey && (document.activeElement === first || document.activeElement === $('.s100-dialog', overlay))) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }
  function refreshOnReturn() { if (overlay && !overlay.hidden && readState().activeSession) { refreshSession(true); renderDialog(); mountLauncher(); } }
  async function init() {
    if (!core) core = global.__IELTS_BOOST_CORE__ || null;
    if (!core?.getStateSnapshot || !core?.updateState) throw new Error('Stage100 requires core state snapshot/updateState.');
    const response = await fetch(CONFIG_URL, { cache: 'no-cache', credentials: 'same-origin' });
    if (!response.ok) throw new Error(`Stage100 config HTTP ${response.status}`);
    const parsed = await response.json();
    if (!validateConfig(parsed)) throw new Error('Stage100 full mock config contract invalid.');
    config = parsed;
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKeydown, true);
    global.addEventListener('focus', refreshOnReturn);
    document.addEventListener('visibilitychange', onVisibilityChange);
    global.addEventListener('pagehide', () => { if (readState().activeSession?.timerMode === 'timed') pauseActiveSession('visibility'); else if (readState().activeSession) refreshSession(true); });
    const host = $('#app');
    if (host && global.MutationObserver) { observer = new global.MutationObserver(() => mountLauncher()); observer.observe(host, { childList: true, subtree: true }); }
    mountLauncher(); updateTimerWidget(); startTimerTicker();
    return { ready: true, release: VERSION, sections: SECTION_ORDER.length, localState: STORAGE_KEY, timedDurationMinutes: config.total_duration_minutes, orderedSections: true };
  }
  const api = Object.freeze({
    version: VERSION, validateConfig, normaliseState, normaliseSession, createSession,
    detectSectionEvidence, analyseSession, buildReport, formatDuration, formatClock, wordCount, makeBaseline,
    remainingTime, checkpointTimer, nextSectionKey, timerDeadline, pause: pauseActiveSession, resume: resumeActiveSession,
    getState: readState, open: openDialog, close: closeDialog, refresh: refreshSession, init
  });
  global.IELTSBoostStage100FullMock = api;
  // Stage119 registry invokes init exactly once after lazy dependency loading.
})(window, document);

  });
  registry.register("assets/js/stages/stage101-mock-diagnostic.js", function stage4Factory_4() {
/* IELTS Boost · Stage 101 · Full Mock Diagnostic & 7-day Action Plan.
 * Uses only completed Stage100 section evidence. It never predicts an IELTS band.
 * Stores concise diagnostic metadata and learner notes; never copies essays or audio clips.
 */
(function (global, document) {
  'use strict';
  const VERSION = '101.0.0-mock-diagnostic-action-plan';
  const STORAGE_KEY = 'stage101Diagnostic';
  const CONFIG_URL = './data/stage101-mock-diagnostic.json';
  const SECTION_KEYS = ['listening', 'reading', 'writing', 'speaking'];
  const CRITERIA = [
    ['fluency', 'Fluency & Coherence'], ['lexical', 'Lexical Resource'],
    ['grammar', 'Grammatical Range & Accuracy'], ['pronunciation', 'Pronunciation']
  ];
  const LABELS = { listening: 'Listening', reading: 'Reading', writing: 'Writing', speaking: 'Speaking' };
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const clone = v => JSON.parse(JSON.stringify(v));
  const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const finite = (v, fallback = null) => Number.isFinite(Number(v)) ? Number(v) : fallback;
  const clamp = (v, min, max) => Math.max(min, Math.min(max, Number(v) || 0));
  const iso = v => v ? new Date(v).toISOString() : null;
  const dateLabel = v => { const n = finite(v); return n ? new Date(n).toLocaleString(undefined, { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : 'Sana mavjud emas'; };
  const criterionLabel = key => CRITERIA.find(x => x[0] === key)?.[1] || key;

  function emptyState() { return { schemaVersion: 1, activePlanId: '', plans: [] }; }
  function normaliseAction(value, index) {
    const v = value && typeof value === 'object' ? value : {};
    return {
      id: String(v.id || `d${index + 1}`).slice(0, 80),
      day: clamp(v.day || index + 1, 1, 7),
      skill: SECTION_KEYS.includes(v.skill) ? v.skill : 'reading',
      title: String(v.title || `Day ${index + 1} practice`).slice(0, 140),
      instruction: String(v.instruction || '').slice(0, 1200),
      rationale: String(v.rationale || '').slice(0, 600),
      evidence: String(v.evidence || '').slice(0, 320),
      status: v.status === 'done' ? 'done' : 'pending',
      note: String(v.note || '').slice(0, 600),
      completedAt: finite(v.completedAt)
    };
  }
  function normalisePlan(value) {
    if (!value || typeof value !== 'object') return null;
    const actions = Array.isArray(value.actions) ? value.actions.slice(0, 7).map(normaliseAction) : [];
    if (actions.length !== 7) return null;
    return {
      id: String(value.id || '').slice(0, 100),
      sourceSessionId: String(value.sourceSessionId || '').slice(0, 100),
      sourceStartedAt: finite(value.sourceStartedAt),
      sourceCompletedAt: finite(value.sourceCompletedAt),
      createdAt: finite(value.createdAt, Date.now()),
      status: actions.every(x => x.status === 'done') ? 'completed' : 'active',
      diagnostic: value.diagnostic && typeof value.diagnostic === 'object' ? clone(value.diagnostic) : {},
      actions
    };
  }
  function normaliseState(value) {
    const base = emptyState();
    if (!value || typeof value !== 'object') return base;
    base.plans = Array.isArray(value.plans) ? value.plans.slice(-20).map(normalisePlan).filter(Boolean) : [];
    base.activePlanId = base.plans.some(x => x.id === value.activePlanId) ? String(value.activePlanId) : (base.plans.at(-1)?.id || '');
    return base;
  }
  function validateConfig(config) {
    return !!(config && config.stage === 101 && config.schema_version === 1 && config.release === VERSION &&
      config.source_stage === 100 && config.completed_sessions_only === true && config.official_band_prediction === false &&
      config.plan_days === 7 && Array.isArray(config.evidence_rules) && config.evidence_rules.length >= 4);
  }
  function isCompletedMock(session) {
    return !!(session && session.status === 'completed' && SECTION_KEYS.every(key => session.sections?.[key]?.status === 'completed'));
  }
  function extractEvidence(session) {
    if (!isCompletedMock(session)) return null;
    const sections = session.sections || {};
    const l = sections.listening?.result || {};
    const r = sections.reading?.result || {};
    const w = sections.writing?.result || {};
    const s = sections.speaking?.result || {};
    const sectionScores = Array.isArray(l.sectionScores) && l.sectionScores.length === 4 && l.sectionScores.every(x => Number.isFinite(Number(x)))
      ? l.sectionScores.map(x => clamp(x, 0, 10)) : null;
    const ratings = {};
    for (const [key] of CRITERIA) {
      const n = finite(s.selfRatings?.[key]);
      ratings[key] = n !== null && n >= 1 && n <= 9 ? n : null;
    }
    const hasAnyRating = Object.values(ratings).some(x => x !== null);
    return {
      sessionId: String(session.id || ''), startedAt: finite(session.startedAt), completedAt: finite(session.completedAt),
      timerMode: session.timerMode === 'timed' ? 'timed' : 'untimed',
      listening: {
        score: finite(l.score) === null ? null : clamp(l.score, 0, 40), total: 40,
        sectionScores,
        testTitle: String(l.testTitle || 'Listening mock').slice(0, 100)
      },
      reading: {
        answered: finite(r.answered) === null ? null : clamp(r.answered, 0, 40),
        unanswered: finite(r.unanswered) === null ? null : clamp(r.unanswered, 0, 40),
        passages: finite(r.passageCount) === null ? null : clamp(r.passageCount, 0, 3)
      },
      writing: {
        task1Words: finite(w.task1Words) === null ? null : clamp(w.task1Words, 0, 10000),
        task2Words: finite(w.task2Words) === null ? null : clamp(w.task2Words, 0, 10000),
        task1MinimumMet: typeof w.task1ReferenceMinimumMet === 'boolean' ? w.task1ReferenceMinimumMet : null,
        task2MinimumMet: typeof w.task2ReferenceMinimumMet === 'boolean' ? w.task2ReferenceMinimumMet : null
      },
      speaking: {
        ratings,
        ratedCriteria: Object.values(ratings).filter(x => x !== null).length,
        audioParts: finite(s.audioParts) === null ? null : clamp(s.audioParts, 0, 3)
      }
    };
  }
  function analyseEvidence(evidence) {
    if (!evidence) return null;
    const findings = [];
    const l = evidence.listening;
    let lowestListeningPart = null;
    if (l.score !== null) {
      if (l.sectionScores) {
        const min = Math.min(...l.sectionScores), max = Math.max(...l.sectionScores);
        const idx = l.sectionScores.indexOf(min);
        lowestListeningPart = { part: idx + 1, score: min, maximum: max, spread: max - min };
        if (max - min >= 2) findings.push({ skill: 'listening', level: 'relative', label: `Part ${idx + 1} ushbu testdagi boshqa Listening qismlaridan pastroq`, evidence: `Part ${idx + 1}: ${min}/10; eng yuqori qism: ${max}/10`, explanation: 'Bu faqat shu mock ichidagi nisbiy farq; band darajasi yoki umumiy benchmark emas.' });
      }
    }
    const r = evidence.reading;
    if (r.unanswered !== null && r.unanswered > 0) findings.push({ skill: 'reading', level: 'coverage', label: `${r.unanswered} ta Reading savoliga javob kiritilmagan`, evidence: `${r.answered}/40 answered`, explanation: 'Bu javob qamrovi, to‘g‘rilik ko‘rsatkichi emas.' });
    else if (r.answered === 40) findings.push({ skill: 'reading', level: 'coverage', label: '40 ta Reading savolining barchasiga javob kiritilgan', evidence: '40/40 answered', explanation: 'Answer key yo‘qligi sabab javoblarning to‘g‘riligi bu hisobotda tekshirilmaydi.' });
    if (evidence.writing.task1MinimumMet === false) findings.push({ skill: 'writing', level: 'task-requirement', label: 'Writing Task 1 reference minimum yetmagan', evidence: `${evidence.writing.task1Words ?? '—'} / 150 words`, explanation: '150 so‘z — topshiriq bo‘yicha reference minimum; bu band score emas.' });
    if (evidence.writing.task2MinimumMet === false) findings.push({ skill: 'writing', level: 'task-requirement', label: 'Writing Task 2 reference minimum yetmagan', evidence: `${evidence.writing.task2Words ?? '—'} / 250 words`, explanation: '250 so‘z — topshiriq bo‘yicha reference minimum; bu band score emas.' });
    const rated = CRITERIA.filter(([key]) => evidence.speaking.ratings[key] !== null);
    let lowestSpeaking = null;
    if (rated.length) {
      const min = Math.min(...rated.map(([key]) => evidence.speaking.ratings[key]));
      const keys = rated.filter(([key]) => evidence.speaking.ratings[key] === min).map(([key]) => key);
      lowestSpeaking = { criteria: keys, score: min, ratedCount: rated.length };
      if (rated.length === 4) findings.push({ skill: 'speaking', level: 'self-report', label: `Speaking self-review’da eng past mezon: ${keys.map(criterionLabel).join(', ')}`, evidence: `${min}/9 (learner self-rating)`, explanation: 'Bu o‘quvchining o‘z bahosi; examiner bahosi yoki avtomatik pronunciation tahlili emas.' });
      else findings.push({ skill: 'speaking', level: 'incomplete-self-report', label: `Speaking self-review to‘liq emas: ${rated.length}/4 mezon baholangan`, evidence: `${rated.length}/4 rated criteria`, explanation: 'Speaking bo‘yicha ustuvor mezon chiqarishdan oldin qolgan mezonlarni ham o‘zingiz baholang.' });
    } else findings.push({ skill: 'speaking', level: 'missing-self-report', label: 'Speaking self-review ma’lumoti yo‘q', evidence: '0/4 rated criteria', explanation: 'Yangi speaking mock’ni tinglab, to‘rtta mezon bo‘yicha o‘zingiz baho kiriting.' });
    return { findings, lowestListeningPart, lowestSpeaking, evidenceTypes: { listening: l.sectionScores ? 'raw-and-relative-section' : 'raw-only', reading: 'answer-coverage-only', writing: 'word-count-process-only', speaking: 'learner-self-report-only' } };
  }
  function selectPlanFocus(evidence, analysis) {
    if (evidence.writing.task1MinimumMet === false || evidence.writing.task2MinimumMet === false) return 'writing';
    if (evidence.reading.unanswered !== null && evidence.reading.unanswered > 0) return 'reading';
    if (analysis.lowestListeningPart && analysis.lowestListeningPart.spread >= 2) return 'listening';
    if (evidence.speaking.ratedCriteria === 4 && analysis.lowestSpeaking) return 'speaking';
    return 'mixed';
  }
  function buildActions(evidence, analysis) {
    const listenPart = analysis.lowestListeningPart?.part;
    const speakCriterion = analysis.lowestSpeaking?.criteria?.[0];
    const focus = selectPlanFocus(evidence, analysis);
    const readingTask = evidence.reading.unanswered > 0
      ? `Oldingi mock’da javobsiz qolgan ${evidence.reading.unanswered} savolga e’tibor bering. Yangi Reading practice’da 60 daqiqani uch passage orasida rejalashtiring; har bir tanlov uchun matndan dalil satrini yozib qo‘ying.`
      : 'Yangi Reading practice bajaring: 60 daqiqani uch passage bo‘yicha taqsimlang, javob tanloviga asos bo‘lgan matn satrlarini belgilang va yakunda barcha 40 savolga javob borligini tekshiring.';
    const speakingTask = speakCriterion
      ? `${criterionLabel(speakCriterion)} mezoniga e’tibor qarating. Saqlangan javoblaringizni qayta tinglang, shu mezonda kuchli va yaxshilanishi kerak bo‘lgan 2 ta aniq joyni yozing; keyin bitta javobni qayta yozib, farqni solishtiring.`
      : 'Speaking yozuvlaringizni qayta tinglang. Fluency, Lexical Resource, Grammar va Pronunciation bo‘yicha alohida self-review kiriting; avtomatik band deb qabul qilmang.';
    const focusTask = focus === 'writing'
      ? { skill: 'writing', title: 'Writing — asosiy bo‘shliqni qayta ishlash', instruction: 'Eng kam reference minimumga yetmagan writing taskni qayta yozing. Avval promptga javob beradigan reja tuzing, asosiy g‘oyalarni dalil va misollar bilan rivojlantiring, so‘ng task talabini va so‘z sonini tekshiring.', evidence: `Task 1: ${evidence.writing.task1Words ?? '—'}/150; Task 2: ${evidence.writing.task2Words ?? '—'}/250` }
      : focus === 'reading'
        ? { skill: 'reading', title: 'Reading — javob qamrovini yaxshilash', instruction: readingTask, evidence: `${evidence.reading.answered ?? '—'}/40 answered; ${evidence.reading.unanswered ?? '—'} unanswered` }
        : focus === 'listening'
          ? { skill: 'listening', title: 'Listening — pastroq chiqqan qismga e’tibor', instruction: `Part ${listenPart} uchun alohida mashq bajaring. Audio’ni birinchi tinglashda umumiy ma’noni, ikkinchi tahlilda kalit so‘zlar va distractorlarni qayd eting. Xatoni transcript va savol dalili bilan izohlang.`, evidence: `Part ${listenPart}: ${analysis.lowestListeningPart.score}/10; relative within this mock` }
          : focus === 'speaking'
            ? { skill: 'speaking', title: 'Speaking — o‘z self-review’ingizga qaytish', instruction: speakingTask, evidence: `${criterionLabel(speakCriterion)}: ${analysis.lowestSpeaking.score}/9, self-rating` }
            : { skill: 'mixed', title: 'Eng foydali ko‘ringan skill’ni mustahkamlash', instruction: 'Oxirgi mock’ni qayta ko‘rib chiqing va Listening, Reading, Writing yoki Speaking’dan birini o‘zingiz tanlang. Bitta aniq maqsad belgilang, 30 daqiqa mashq bajaring va ishlatgan dalilingizni yozing.', evidence: 'Aniq bitta zaiflikni dalil bilan ajratish uchun yetarli signal yo‘q.' };
    const tasks = [
      { skill: 'listening', title: 'Listening — natijani dalil bilan tahlil qilish', instruction: listenPart ? `Part ${listenPart} savollari va transcript’ni ko‘rib chiqing. Javobdagi xatolarni “eshitmadim / distractor / spelling / savolni noto‘g‘ri tushundim” kabi o‘zingiz aniqlagan sabab bilan belgilang.` : 'Listening mock’dagi javoblaringizni va transcript’ni ko‘rib chiqing. O‘zingiz aniqlagan xatolarni sabab bo‘yicha guruhlang; savol javoblari bo‘lmasa, taxminiy xato sonini yozmang.', rationale: 'Raw score va mavjud section breakdown faqat mashq signali; to‘g‘ri javoblar bo‘yicha xato diagnostikasi transcript/answer key tekshirilgandagina aniq bo‘ladi.', evidence: evidence.listening.score === null ? 'Listening raw score unavailable' : `${evidence.listening.score}/40 raw${listenPart ? `; Part ${listenPart}=${analysis.lowestListeningPart.score}/10` : ''}` },
      { skill: 'reading', title: 'Reading — pacing va javob qamrovi', instruction: readingTask, rationale: 'Full Mock hisobotida faqat javob kiritilganlari sanaladi; correctness hisoblanmaydi.', evidence: `${evidence.reading.answered ?? '—'}/40 answered; ${evidence.reading.unanswered ?? '—'} unanswered` },
      { skill: 'writing', title: 'Writing Task 1 — aniq overview va tanlangan dalillar', instruction: 'Task 1 promptni qayta o‘qing. 3–4 daqiqada asosiy trend/overview yoki asosiy taqqoslashlarni rejalang, keyin javobni yozing. Matnni taskga moslik, aniq dalil va mantiqiy guruhlash bo‘yicha tekshiring; 150 so‘z reference minimumini alohida nazorat qiling.', rationale: 'Task 1 so‘z soni jarayon signali xolos; javob sifati bu hisobotda baholanmaydi.', evidence: `${evidence.writing.task1Words ?? '—'} words; reference minimum ${evidence.writing.task1MinimumMet === true ? 'met' : evidence.writing.task1MinimumMet === false ? 'not met' : 'unknown'}` },
      { skill: 'writing', title: 'Writing Task 2 — pozitsiya va argumentlar', instruction: 'Task 2 savoliga aniq pozitsiya tanlang. Ikki asosiy argumentni sabab va misol bilan rejalang, har body paragraph bitta asosiy g‘oyani rivojlantirsin. Yakunda taskga javob berganingizni, mantiqiy bog‘lanishni va 250 so‘z reference minimumini tekshiring.', rationale: 'Task 2 so‘z soni jarayon signali xolos; band score chiqarilmaydi.', evidence: `${evidence.writing.task2Words ?? '—'} words; reference minimum ${evidence.writing.task2MinimumMet === true ? 'met' : evidence.writing.task2MinimumMet === false ? 'not met' : 'unknown'}` },
      { skill: 'speaking', title: 'Speaking — audio asosida self-review', instruction: speakingTask, rationale: 'To‘rtta mezon bo‘yicha baho faqat o‘quvchining o‘z refleksiyasi sifatida ishlatiladi.', evidence: evidence.speaking.ratedCriteria === 4 ? `4/4 criteria rated; lowest self-rating ${analysis.lowestSpeaking.score}/9` : `${evidence.speaking.ratedCriteria}/4 criteria rated` },
      { skill: focusTask.skill, title: focusTask.title, instruction: focusTask.instruction, rationale: 'Bu kun uchun yo‘nalish mavjud dalildagi eng yaqqol amaliy signalga qarab tanlandi; turli skill shkalalari bir-biriga qo‘shilmadi.', evidence: focusTask.evidence },
      { skill: 'mixed', title: 'Yangi Full Mock bilan qayta tekshirish', instruction: 'Stage 100’da yangi timed Full Mock topshiring. Avvalgi sessiya bilan bir xil turdagi dalillarni solishtiring: Listening raw/40 va section breakdown, Reading answered count, Writing task word counts, Speaking self-ratings. Faqat mavjud o‘lchovlarni qiyoslang; umumiy IELTS band hisoblamang.', rationale: 'Qayta o‘lchash reja natijasini kuzatadi, ammo bitta mashq rasmiy IELTS natijasini kafolatlamaydi.', evidence: 'New Stage100 completed session required.' }
    ];
    return tasks.map((task, index) => ({ id: `day-${index + 1}`, day: index + 1, ...task }));
  }
  function buildDiagnostic(session) {
    const evidence = extractEvidence(session);
    if (!evidence) return null;
    return { evidence, analysis: analyseEvidence(evidence) };
  }
  function createPlan(session, timestamp = Date.now()) {
    const diagnostic = buildDiagnostic(session);
    if (!diagnostic) throw new Error('Faqat to‘liq yakunlangan Stage100 Full Mock’dan diagnostika tuzish mumkin.');
    const id = `s101-${timestamp}-${Math.random().toString(36).slice(2, 8)}`;
    const actions = buildActions(diagnostic.evidence, diagnostic.analysis).map(normaliseAction);
    return normalisePlan({ id, sourceSessionId: String(session.id || ''), sourceStartedAt: session.startedAt, sourceCompletedAt: session.completedAt, createdAt: timestamp, diagnostic, actions });
  }
  function progress(plan) {
    const done = plan.actions.filter(x => x.status === 'done').length;
    return { done, total: 7, percent: Math.round(done / 7 * 100) };
  }

  let core = null, config = null, overlay = null, observer = null, launcherObserver = null, focusBeforeOpen = null;
  let selectedSessionId = '', selectedPlanId = '';
  function snapshot() { core = global.__IELTS_BOOST_CORE__ || core; try { return core?.getStateSnapshot?.() || {}; } catch (_) { return {}; } }
  function readState() { return normaliseState(snapshot()[STORAGE_KEY]); }
  function saveState(value) {
    core = global.__IELTS_BOOST_CORE__ || core;
    if (!core?.updateState) throw new Error('Stage101 requires the local core updateState adapter.');
    core.updateState(root => { root[STORAGE_KEY] = clone(normaliseState(value)); }, false);
  }
  function fullMockHistory() {
    const api = global.IELTSBoostStage100FullMock;
    const state = api?.getState?.();
    return (Array.isArray(state?.history) ? state.history : []).filter(isCompletedMock).sort((a, b) => finite(b.completedAt, 0) - finite(a.completedAt, 0)).slice(0, 10);
  }
  function currentPlan() { const state = readState(); return state.plans.find(x => x.id === selectedPlanId) || state.plans.find(x => x.id === state.activePlanId) || null; }
  function currentSession() { return fullMockHistory().find(x => x.id === selectedSessionId) || fullMockHistory()[0] || null; }
  function notify(message) {
    const node = $('#s101-toast', overlay || document);
    if (node) { node.textContent = message; node.hidden = false; }
    const appToast = $('#toast'); if (appToast) { appToast.textContent = message; appToast.classList.add('show'); global.setTimeout(() => appToast.classList.remove('show'), 2400); }
  }
  function findingMarkup(row) {
    const klass = row.level === 'coverage' || row.level === 'task-requirement' ? 'signal' : row.level === 'relative' ? 'relative' : 'reflect';
    return `<article class="s101-finding ${klass}"><span class="s101-evidence-tag">${esc(row.level)}</span><h4>${esc(row.label)}</h4><p class="s101-finding-evidence">${esc(row.evidence)}</p><p>${esc(row.explanation)}</p></article>`;
  }
  function evidenceMarkup(diagnostic) {
    const e = diagnostic.evidence, a = diagnostic.analysis;
    const ratings = CRITERIA.map(([key, label]) => `${label}: ${e.speaking.ratings[key] === null ? 'not rated' : `${e.speaking.ratings[key]}/9 (self)`}`).join(' · ');
    return `<div class="s101-evidence-grid">
      <article><span>LISTENING</span><strong>${e.listening.score === null ? '—' : `${e.listening.score}/40`}</strong><small>${e.listening.sectionScores ? e.listening.sectionScores.map((v, i) => `P${i + 1} ${v}/10`).join(' · ') : 'Section breakdown unavailable'}</small></article>
      <article><span>READING</span><strong>${e.reading.answered === null ? '—' : `${e.reading.answered}/40`}</strong><small>${e.reading.unanswered === null ? 'Coverage unavailable' : `${e.reading.unanswered} unanswered · correctness not checked`}</small></article>
      <article><span>WRITING</span><strong>${e.writing.task1Words ?? '—'} / ${e.writing.task2Words ?? '—'}</strong><small>Task 1 / Task 2 words · reference minima 150 / 250</small></article>
      <article><span>SPEAKING</span><strong>${e.speaking.ratedCriteria}/4</strong><small>${esc(ratings)}</small></article>
    </div>
    <div class="s101-findings"><h3>Dalilga asoslangan kuzatuvlar</h3>${a.findings.length ? a.findings.map(findingMarkup).join('') : '<p class="s101-empty-inline">Ushbu mock’dan aniqlangan alohida qamrov/so‘z soni/self-review signali yo‘q. Quyidagi reja umumiy mustahkamlash va qayta tekshirishga yo‘naltirilgan.</p>'}</div>
    <p class="s101-limits">Talqin chegarasi: Listening — raw natija va mavjud qism taqqoslanishi; Reading — javob qamrovi, to‘g‘rilik emas; Writing — so‘z soni, band bahosi emas; Speaking — o‘quvchi self-review’i. Umumiy band yoki skill’lararo o‘rtacha hisoblanmaydi.</p>`;
  }
  function diagnosticView(session) {
    const diagnostic = buildDiagnostic(session);
    const history = fullMockHistory();
    const state = readState();
    const related = state.plans.filter(p => p.sourceSessionId === session.id).sort((a, b) => b.createdAt - a.createdAt);
    return `<section class="s101-session-select"><label for="s101-session">Yakunlangan Full Mock</label><select id="s101-session" data-s101-session>${history.map(row => `<option value="${esc(row.id)}" ${row.id === session.id ? 'selected' : ''}>${esc(dateLabel(row.completedAt))} · ${esc(row.timerMode === 'timed' ? 'Timed' : 'Untimed')} · ${esc(row.id.slice(-8))}</option>`).join('')}</select></section>
      <section class="s101-diagnostic-head"><div><span class="s101-eyebrow">SOURCE SESSION</span><h2>Mock natijasi va diagnostika</h2><p>${esc(dateLabel(session.completedAt))} · Session ${esc(session.id)}</p></div><span class="s101-status">4/4 yakunlangan</span></section>
      ${evidenceMarkup(diagnostic)}
      <section class="s101-plan-cta">${related.length ? `<p>${related.length} ta saqlangan reja mavjud.</p><button class="s101-btn primary" data-s101-action="open-plan" data-s101-plan="${esc(related[0].id)}">Oxirgi rejani ochish</button><button class="s101-btn quiet" data-s101-action="create-plan">Yangi 7 kunlik reja yaratish</button>` : '<button class="s101-btn primary" data-s101-action="create-plan">Dalillarga asoslangan 7 kunlik reja yaratish</button>'}</section>`;
  }
  function planView(plan) {
    const p = progress(plan);
    const diagnostic = plan.diagnostic && plan.diagnostic.evidence ? plan.diagnostic : null;
    return `<section class="s101-plan-head"><div><span class="s101-eyebrow">7-DAY ACTION PLAN</span><h2>Shaxsiy mashg‘ulot rejasi</h2><p>Manba: ${esc(dateLabel(plan.sourceCompletedAt))} · ${esc(plan.sourceSessionId)}</p></div><div class="s101-progress"><strong>${p.done}/7</strong><span>vazifa bajarildi</span><div class="s101-progress-track"><i style="width:${p.percent}%"></i></div></div></section>
      ${diagnostic ? `<div class="s101-mini-evidence">${evidenceMarkup(diagnostic)}</div>` : ''}
      <div class="s101-day-list">${plan.actions.map(task => `<article class="s101-day ${task.status === 'done' ? 'done' : ''}"><div class="s101-day-number">DAY ${task.day}</div><div class="s101-day-body"><span class="s101-skill-tag ${esc(task.skill)}">${esc(LABELS[task.skill] || 'Review')}</span><h3>${esc(task.title)}</h3><p>${esc(task.instruction)}</p><p class="s101-rationale"><b>Nega:</b> ${esc(task.rationale)}</p><p class="s101-proof"><b>Dalil:</b> ${esc(task.evidence)}</p><label for="s101-note-${task.day}">Shaxsiy qayd</label><textarea id="s101-note-${task.day}" data-s101-note="${esc(task.id)}" maxlength="600" rows="2" placeholder="Nimani bajardingiz yoki nimani o‘zgartirish kerak?">${esc(task.note)}</textarea></div><button type="button" class="s101-btn ${task.status === 'done' ? 'quiet' : 'primary'} s101-done-btn" data-s101-action="toggle-task" data-s101-task="${esc(task.id)}">${task.status === 'done' ? 'Bajarildi ✓' : 'Bajarildi deb belgilash'}</button></article>`).join('')}</div>
      <div class="s101-plan-actions"><button class="s101-btn quiet" data-s101-action="back">← Diagnostikaga qaytish</button><button class="s101-btn quiet" data-s101-action="export">Rejani JSON eksport qilish</button></div>`;
  }
  function dialogMarkup() {
    const sessions = fullMockHistory();
    if (!selectedPlanId && !selectedSessionId && sessions.length) selectedSessionId = sessions[0].id;
    const plan = selectedPlanId ? currentPlan() : null;
    const selected = currentSession();
    return `<div class="s101-intro"><span class="s101-eyebrow">STAGE 101 · EVIDENCE FIRST</span><h2>Mock Diagnostic & 7-Day Action Plan</h2><p>Yakunlangan Stage 100 imtihoningizdan aniq dalillarni ajratadi va keyingi 7 kun uchun bajariladigan reja tuzadi.</p><div class="s101-rule-row"><span>Local-first</span><span>No band prediction</span><span>Editable plan</span></div></div>
      <div class="s101-content">${plan ? planView(plan) : selected ? diagnosticView(selected) : `<section class="s101-empty"><div class="s101-empty-icon">◎</div><h2>Yakunlangan Full Mock topilmadi</h2><p>Diagnostika faqat Stage 100’da to‘rtta bo‘limi ham Finish/Submit dalili bilan yakunlangan sessiyadan tuziladi.</p><p>Avval Full Academic Mock Centre’da bitta to‘liq sessiyani yakunlang. Tugallanmagan yoki timed-out urinishlardan kuchli va zaif tomonlar taxmin qilinmaydi.</p></section>`}</div><div id="s101-toast" class="s101-toast" role="status" aria-live="polite" hidden></div>`;
  }
  function ensureOverlay() {
    if (overlay && overlay.isConnected) return overlay;
    const node = document.createElement('div'); node.id = 's101-overlay'; node.className = 's101-overlay'; node.hidden = true;
    node.innerHTML = `<section class="s101-dialog" role="dialog" aria-modal="true" aria-labelledby="s101-dialog-title" tabindex="-1"><header class="s101-header"><div><span class="s101-eyebrow">IELTS BOOST · STAGE 101</span><h1 id="s101-dialog-title">Diagnostic Lab</h1></div><button type="button" class="s101-close" data-s101-action="close" aria-label="Close Diagnostic Lab">×</button></header><main id="s101-main" class="s101-main"></main></section>`;
    document.body.appendChild(node); overlay = node; return node;
  }
  function render() { const node = ensureOverlay(); const main = $('#s101-main', node); if (main) main.innerHTML = dialogMarkup(); }
  function open() { focusBeforeOpen = document.activeElement; selectedPlanId = ''; selectedSessionId = fullMockHistory()[0]?.id || ''; const node = ensureOverlay(); node.hidden = false; render(); $('.s101-close', node)?.focus(); }
  function close() { if (!overlay) return; overlay.hidden = true; if (focusBeforeOpen?.focus) focusBeforeOpen.focus(); }
  function mountLauncher() {
    const host = $('#app');
    if (!host || !core || core.getPage?.() !== 'dashboard') return;
    const existing = $('#s101-launch-card', host);
    const s100 = $('#s100-launch-card', host);
    // Stage100 and Stage101 load asynchronously; always restore the intended
    // dashboard order once the Stage100 launcher appears, even after first mount.
    if (existing) {
      if (s100 && existing.previousElementSibling !== s100) s100.insertAdjacentElement('afterend', existing);
      return;
    }
    const history = fullMockHistory();
    const state = readState();
    const activePlan = state.plans.find(p => p.id === state.activePlanId);
    const done = activePlan ? progress(activePlan).done : 0;
    const card = document.createElement('section'); card.id = 's101-launch-card'; card.className = 's101-launch-card card';
    card.innerHTML = `<div class="s101-launch-copy"><span class="s101-eyebrow">STAGE 101 · MOCK DIAGNOSTICS</span><h2>Mock Diagnostic Lab</h2><p>Yakunlangan Full Mock dalillarini tahlil qil va keyingi 7 kunlik rejangni boshqar.</p><div class="s101-launch-stats"><span><b>${history.length}</b> completed mocks</span><span><b>${state.plans.length}</b> saved plans</span><span><b>${activePlan ? `${done}/7` : '—'}</b> plan tasks</span></div></div><button type="button" class="s101-btn primary" data-s101-action="open">${activePlan ? 'Rejani davom ettirish →' : 'Diagnostikani ochish →'}</button>`;
    if (s100) s100.insertAdjacentElement('afterend', card); else host.insertAdjacentElement('afterbegin', card);
  }
  function updatePlan(mutator) {
    const state = readState();
    const index = state.plans.findIndex(x => x.id === selectedPlanId);
    if (index < 0) return;
    const plan = state.plans[index]; mutator(plan);
    plan.status = plan.actions.every(x => x.status === 'done') ? 'completed' : 'active';
    state.plans[index] = normalisePlan(plan); state.activePlanId = state.plans[index].id; saveState(state);
  }
  function exportPlan(plan) {
    const report = { release: VERSION, exportedAt: new Date().toISOString(), plan: clone(plan), interpretation: 'Study plan generated from section-specific Stage100 evidence; not an IELTS band estimate.' };
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = `ielts-boost-stage101-${plan.sourceSessionId}.json`; a.click();
    global.setTimeout(() => URL.revokeObjectURL(url), 1500);
  }
  function handleClick(event) {
    const button = event.target.closest?.('[data-s101-action]'); if (!button) return;
    const action = button.dataset.s101Action;
    try {
      if (action === 'open') { open(); return; }
      if (action === 'close') { close(); return; }
      if (action === 'back') { selectedPlanId = ''; render(); return; }
      if (action === 'create-plan') {
        const session = currentSession(); if (!session) return;
        const state = readState();
        const existing = state.plans.find(p => p.sourceSessionId === session.id);
        if (existing && !global.confirm('Bu Full Mock uchun avval reja yaratilgan. Yangi nusxa yaratilsinmi?')) { selectedPlanId = existing.id; render(); return; }
        const plan = createPlan(session); state.plans.push(plan); state.plans = state.plans.slice(-20); state.activePlanId = plan.id; saveState(state); selectedPlanId = plan.id; render(); return;
      }
      if (action === 'open-plan') { selectedPlanId = button.dataset.s101Plan; render(); return; }
      if (action === 'toggle-task') {
        const id = button.dataset.s101Task;
        updatePlan(plan => { const task = plan.actions.find(x => x.id === id); if (!task) return; task.status = task.status === 'done' ? 'pending' : 'done'; task.completedAt = task.status === 'done' ? Date.now() : null; });
        render(); return;
      }
      if (action === 'export') { const plan = currentPlan(); if (plan) exportPlan(plan); return; }
    } catch (error) { notify(error.message || String(error)); }
  }
  function handleChange(event) {
    const select = event.target.closest?.('[data-s101-session]');
    if (select) { selectedSessionId = select.value; selectedPlanId = ''; render(); return; }
    const note = event.target.closest?.('[data-s101-note]');
    if (note) { const id = note.dataset.s101Note; const value = note.value; updatePlan(plan => { const task = plan.actions.find(x => x.id === id); if (task) task.note = value.slice(0, 600); }); notify('Shaxsiy qayd saqlandi.'); }
  }
  function handleKeydown(event) {
    if (!overlay || overlay.hidden || event.defaultPrevented) return;
    if (event.key === 'Escape') { event.preventDefault(); close(); return; }
    if (event.key !== 'Tab') return;
    const nodes = $$('button:not([disabled]),a[href],input:not([disabled]),textarea:not([disabled]),select:not([disabled]),[tabindex]:not([tabindex="-1"])', overlay).filter(x => x.offsetParent !== null);
    if (!nodes.length) { event.preventDefault(); $('.s101-dialog', overlay)?.focus(); return; }
    if (event.shiftKey && (document.activeElement === nodes[0] || document.activeElement === $('.s101-dialog', overlay))) { event.preventDefault(); nodes.at(-1).focus(); }
    else if (!event.shiftKey && document.activeElement === nodes.at(-1)) { event.preventDefault(); nodes[0].focus(); }
  }
  async function init() {
    core = global.__IELTS_BOOST_CORE__ || null;
    if (!core?.getStateSnapshot || !core?.updateState) throw new Error('Stage101 requires Stage95 core storage.');
    if (!global.IELTSBoostStage100FullMock?.getState) throw new Error('Stage101 requires Stage100 Full Mock API.');
    const response = await fetch(CONFIG_URL, { cache: 'no-cache', credentials: 'same-origin' });
    if (!response.ok) throw new Error(`Stage101 config HTTP ${response.status}`);
    config = await response.json();
    if (!validateConfig(config)) throw new Error('Stage101 diagnostic config contract invalid.');
    document.addEventListener('click', handleClick);
    document.addEventListener('change', handleChange);
    document.addEventListener('keydown', handleKeydown, true);
    const host = $('#app');
    if (host && global.MutationObserver) { observer = new global.MutationObserver(() => mountLauncher()); observer.observe(host, { childList: true, subtree: true }); }
    mountLauncher();
    return { ready: true, release: VERSION, sourceStage: 100, planDays: 7, completedSessions: fullMockHistory().length, localState: STORAGE_KEY };
  }
  const api = Object.freeze({
    version: VERSION, validateConfig, isCompletedMock, normaliseState, extractEvidence, analyseEvidence,
    buildDiagnostic, buildActions, createPlan, progress, getState: readState, getCompletedMocks: fullMockHistory, open, close, init
  });
  global.IELTSBoostStage101Diagnostic = api;
  // Stage119 registry invokes init exactly once after lazy dependency loading.
})(window, document);

  });
  registry.register("assets/js/stages/stage102-mock-progress-timeline.js", function stage4Factory_5() {
/* IELTS Boost · Stage 102 · Longitudinal Mock Review.
 * Compares completed Stage100 Full Mocks using only comparable, explicit evidence.
 * Never predicts an IELTS band or treats process/self-report metrics as proficiency scores.
 */
(function (global, document) {
  'use strict';
  const VERSION = '102.0.0-mock-progress-evidence-timeline';
  const STORAGE_KEY = 'stage102MockProgress';
  const CONFIG_URL = './data/stage102-mock-progress.json';
  const SKILLS = ['listening', 'reading', 'writing', 'speaking'];
  const CRITERIA = [
    ['fluency', 'Fluency & Coherence'], ['lexical', 'Lexical Resource'],
    ['grammar', 'Grammatical Range & Accuracy'], ['pronunciation', 'Pronunciation']
  ];
  const LABELS = { listening: 'Listening', reading: 'Reading', writing: 'Writing', speaking: 'Speaking' };
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const clone = v => JSON.parse(JSON.stringify(v));
  const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const finite = (v, fallback = null) => Number.isFinite(Number(v)) ? Number(v) : fallback;
  const clamp = (v, min, max) => Math.max(min, Math.min(max, Number(v) || 0));
  const stamp = v => finite(v, 0);
  const dateLabel = v => v ? new Date(v).toLocaleString(undefined, { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : 'Sana mavjud emas';
  const criterionLabel = key => CRITERIA.find(x => x[0] === key)?.[1] || key;

  function emptyState() { return { schemaVersion: 1, baselineSessionId: '', targetSessionId: '', notes: {}, updatedAt: null }; }
  function normaliseState(value) {
    const base = emptyState();
    if (!value || typeof value !== 'object') return base;
    const notes = {};
    if (value.notes && typeof value.notes === 'object' && !Array.isArray(value.notes)) {
      Object.entries(value.notes).slice(-10).forEach(([id, note]) => {
        const key = String(id).slice(0, 100);
        if (key) notes[key] = String(note || '').slice(0, 600);
      });
    }
    return {
      schemaVersion: 1,
      baselineSessionId: String(value.baselineSessionId || '').slice(0, 100),
      targetSessionId: String(value.targetSessionId || '').slice(0, 100),
      notes,
      updatedAt: finite(value.updatedAt)
    };
  }
  function validateConfig(config) {
    return !!(config && config.stage === 102 && config.schema_version === 1 && config.release === VERSION &&
      config.source_stage === 100 && config.completed_sessions_only === true && config.max_sessions === 10 &&
      config.official_band_prediction === false && config.cross_skill_average === false &&
      config.listening_comparison_requires_same_form_id === true && config.reading_metric === 'answer_coverage_only' &&
      config.writing_metric === 'word_count_process_only' && config.speaking_metric === 'learner_self_report_only');
  }
  function isCompletedMock(session) {
    return !!(session && session.status === 'completed' && SKILLS.every(key => session.sections?.[key]?.status === 'completed'));
  }
  function extractSession(session, diagnosticApi, sourceSnapshot = {}) {
    if (!isCompletedMock(session)) return null;
    const evidence = diagnosticApi?.extractEvidence?.(session);
    if (!evidence) return null;
    const listeningResult = session.sections?.listening?.result || {};
    const listeningCompletedAt = stamp(session.sections?.listening?.completedAt);
    const listeningAttempt = (sourceSnapshot.stage98Listening?.history || []).find(row => stamp(row.submittedAt) === listeningCompletedAt) || null;
    return {
      id: String(session.id || '').slice(0, 100),
      startedAt: stamp(evidence.startedAt || session.startedAt),
      completedAt: stamp(evidence.completedAt || session.completedAt),
      timerMode: evidence.timerMode === 'timed' ? 'timed' : 'untimed',
      listening: {
        score: finite(evidence.listening.score) === null ? null : clamp(evidence.listening.score, 0, 40),
        total: 40,
        testId: String(listeningAttempt?.testId || listeningResult.testId || '').slice(0, 100),
        testTitle: String(listeningAttempt?.title || listeningResult.testTitle || evidence.listening.testTitle || 'Listening mock').slice(0, 120),
        sectionScores: Array.isArray(evidence.listening.sectionScores) && evidence.listening.sectionScores.length === 4
          ? evidence.listening.sectionScores.map(x => clamp(x, 0, 10)) : null
      },
      reading: {
        answered: finite(evidence.reading.answered) === null ? null : clamp(evidence.reading.answered, 0, 40),
        unanswered: finite(evidence.reading.unanswered) === null ? null : clamp(evidence.reading.unanswered, 0, 40)
      },
      writing: {
        task1Words: finite(evidence.writing.task1Words) === null ? null : clamp(evidence.writing.task1Words, 0, 10000),
        task2Words: finite(evidence.writing.task2Words) === null ? null : clamp(evidence.writing.task2Words, 0, 10000),
        task1MinimumMet: typeof evidence.writing.task1MinimumMet === 'boolean' ? evidence.writing.task1MinimumMet : null,
        task2MinimumMet: typeof evidence.writing.task2MinimumMet === 'boolean' ? evidence.writing.task2MinimumMet : null
      },
      speaking: {
        ratings: Object.fromEntries(CRITERIA.map(([key]) => {
          const n = finite(evidence.speaking.ratings?.[key]);
          return [key, n !== null && n >= 1 && n <= 9 ? n : null];
        })),
        ratedCriteria: clamp(evidence.speaking.ratedCriteria || 0, 0, 4)
      }
    };
  }
  function buildTimeline(sessions, diagnosticApi, sourceSnapshot = {}) {
    return (Array.isArray(sessions) ? sessions : []).filter(isCompletedMock)
      .map(row => extractSession(row, diagnosticApi, sourceSnapshot)).filter(Boolean)
      .sort((a, b) => b.completedAt - a.completedAt).slice(0, 10);
  }
  function metric(label, before, after, delta, status, interpretation, group) {
    return { label, before, after, delta, status, interpretation, group };
  }
  function compareSessions(before, after) {
    if (!before || !after || before.id === after.id) return { valid: false, reason: 'Ikki xil yakunlangan mock tanlang.', metrics: [] };
    const rows = [];
    const lb = before.listening, la = after.listening;
    if (lb.score !== null && la.score !== null) {
      const sameForm = !!lb.testId && lb.testId !== 'adaptive' && lb.testId === la.testId;
      rows.push(metric('Listening raw score', `${lb.score}/40`, `${la.score}/40`, sameForm ? la.score - lb.score : null,
        sameForm ? 'comparable' : 'not-comparable', sameForm
          ? 'Bir xil test-form ID. Bu qayta urinish natijasi; testni oldin ko‘rish ta’siri bo‘lishi mumkin.'
          : 'Test form ID bir xil va aniq emas (yoki adaptive). Turli testlar qiyinligi tasdiqlanmagan, delta ko‘rsatilmaydi.', 'listening'));
      if (sameForm && lb.sectionScores && la.sectionScores) {
        lb.sectionScores.forEach((value, index) => rows.push(metric(`Listening Section ${index + 1}`, `${value}/10`, `${la.sectionScores[index]}/10`, la.sectionScores[index] - value,
          'comparable', 'Bir xil test form ichidagi qayta urinish; band yoki umumiy qobiliyat ko‘rsatkichi emas.', 'listening')));
      }
    } else rows.push(metric('Listening raw score', lb.score === null ? 'Mavjud emas' : `${lb.score}/40`, la.score === null ? 'Mavjud emas' : `${la.score}/40`, null, 'missing', 'Bir yoki ikkala sessiyada raw natija mavjud emas.', 'listening'));

    const rb = before.reading.answered, ra = after.reading.answered;
    rows.push(metric('Reading answered coverage', rb === null ? 'Mavjud emas' : `${rb}/40`, ra === null ? 'Mavjud emas' : `${ra}/40`, rb !== null && ra !== null ? ra - rb : null,
      rb !== null && ra !== null ? 'process-comparable' : 'missing', 'Faqat javob qamrovi. To‘g‘rilik yoki Reading proficiency emas.', 'reading'));
    [['Task 1 word count', 'task1Words'], ['Task 2 word count', 'task2Words']].forEach(([label, key]) => {
      const b = before.writing[key], a = after.writing[key];
      rows.push(metric(label, b === null ? 'Mavjud emas' : `${b} words`, a === null ? 'Mavjud emas' : `${a} words`, b !== null && a !== null ? a - b : null,
        b !== null && a !== null ? 'process-comparable' : 'missing', 'Faqat matn uzunligi. Ko‘proq so‘z yozish sifat yoki band oshganini bildirmaydi.', 'writing'));
    });
    [['Task 1 · 150-word reference', 'task1MinimumMet'], ['Task 2 · 250-word reference', 'task2MinimumMet']].forEach(([label, key]) => {
      const b = before.writing[key], a = after.writing[key];
      rows.push(metric(label, b === null ? 'Mavjud emas' : b ? 'Minimum met' : 'Below minimum', a === null ? 'Mavjud emas' : a ? 'Minimum met' : 'Below minimum', null,
        b !== null && a !== null ? 'requirement-status' : 'missing', 'Bu topshiriq reference minimumi holati, Writing band bahosi emas.', 'writing'));
    });
    CRITERIA.forEach(([key, label]) => {
      const b = before.speaking.ratings[key], a = after.speaking.ratings[key];
      rows.push(metric(`Speaking · ${label}`, b === null ? 'Not rated' : `${b}/9 self`, a === null ? 'Not rated' : `${a}/9 self`, b !== null && a !== null ? a - b : null,
        b !== null && a !== null ? 'self-report' : 'missing', 'O‘quvchining o‘z bahosi. O‘zini baholash kalibrovkasi o‘zgarishi mumkin; examiner bahosi emas.', 'speaking'));
    });
    return { valid: true, beforeId: before.id, afterId: after.id, metrics: rows,
      summary: 'Skill’lar alohida shkalada ko‘rsatiladi. Overall band, skill’lararo o‘rtacha yoki avtomatik progress balli hisoblanmaydi.' };
  }
  function recurringSignals(rows) {
    const list = Array.isArray(rows) ? rows.slice(0, 10) : [];
    const signals = [];
    if (list.length < 2) return signals;
    const readRepeated = list.filter(x => x.reading.unanswered !== null && x.reading.unanswered > 0);
    if (readRepeated.length >= 2) signals.push({ skill: 'reading', label: `So‘nggi ${readRepeated.length} ta mock’da javobsiz savollar bo‘lgan`, evidence: readRepeated.map(x => `${x.reading.unanswered}/40 blank`).join(' · '), limit: 'Javob qamrovi signali; javoblar to‘g‘riligini bildirmaydi.' });
    for (const [key, label, min] of [['task1MinimumMet', 'Writing Task 1', 150], ['task2MinimumMet', 'Writing Task 2', 250]]) {
      const repeated = list.filter(x => x.writing[key] === false);
      if (repeated.length >= 2) signals.push({ skill: 'writing', label: `${label} reference minimumi ${repeated.length} ta mock’da bajarilmagan`, evidence: repeated.map(x => `${x.writing[key.replace('MinimumMet', 'Words')]} words`).join(' · '), limit: `${min} so‘z reference minimumi; bu sifat yoki band xulosasi emas.` });
    }
    const lowCounts = {};
    list.forEach(row => {
      const rated = CRITERIA.filter(([key]) => row.speaking.ratings[key] !== null);
      if (rated.length !== 4) return;
      const min = Math.min(...rated.map(([key]) => row.speaking.ratings[key]));
      rated.filter(([key]) => row.speaking.ratings[key] === min).forEach(([key]) => { lowCounts[key] = (lowCounts[key] || 0) + 1; });
    });
    Object.entries(lowCounts).filter(([, count]) => count >= 2).forEach(([key, count]) => signals.push({ skill: 'speaking', label: `${criterionLabel(key)} self-rating ${count} ta mock’da eng past mezonlardan biri bo‘lgan`, evidence: `${count} ta to‘liq 4/4 self-review`, limit: 'Faqat takrorlangan learner self-rating signali; examiner bahosi emas.' }));
    const partCounts = [0, 0, 0, 0];
    list.forEach(row => {
      const scores = row.listening.sectionScores;
      if (!scores || scores.length !== 4) return;
      const min = Math.min(...scores), max = Math.max(...scores);
      if (max - min < 2) return;
      scores.forEach((value, index) => { if (value === min) partCounts[index] += 1; });
    });
    partCounts.forEach((count, index) => { if (count >= 2) signals.push({ skill: 'listening', label: `Part ${index + 1} kamida ${count} mock’da o‘sha mock ichida eng past natija bo‘lgan`, evidence: 'Faqat mavjud 4-part sectionScores bo‘yicha ichki taqqoslash.', limit: 'Mocklar o‘rtasidagi difficulty bir xil deb olinmaydi.' }); });
    return signals;
  }
  function buildReport(rows, beforeId, afterId) {
    const history = Array.isArray(rows) ? rows : [];
    const before = history.find(x => x.id === beforeId) || null;
    const after = history.find(x => x.id === afterId) || null;
    const comparison = compareSessions(before, after);
    return {
      release: VERSION,
      exportedAt: new Date().toISOString(),
      sessions: history.map(row => clone(row)),
      comparison,
      recurringSignals: recurringSignals(history),
      methodology: {
        listening: 'Raw /40 only compared when the exact non-adaptive test form ID matches. Different forms are not directly compared.',
        reading: 'Answered coverage /40 only; no correctness inference.',
        writing: 'Task word counts and reference minimum flags only; no quality inference.',
        speaking: 'Learner self-ratings only; subjective and not examiner-assigned.',
        composite: 'No overall IELTS band, cross-skill average or composite progress score.'
      }
    };
  }
  function csvEscape(value) { const text = String(value == null ? '' : value); return `"${text.replace(/"/g, '""')}"`; }
  function buildCSV(rows) {
    const header = ['session_id', 'completed_at', 'timer_mode', 'listening_raw_40', 'listening_test_id', 'reading_answered_40', 'reading_unanswered_40', 'writing_task1_words', 'writing_task1_minimum_met', 'writing_task2_words', 'writing_task2_minimum_met', 'speaking_fluency_self', 'speaking_lexical_self', 'speaking_grammar_self', 'speaking_pronunciation_self'];
    const lines = [header.map(csvEscape).join(',')];
    (Array.isArray(rows) ? rows : []).forEach(row => lines.push([
      row.id, row.completedAt ? new Date(row.completedAt).toISOString() : '', row.timerMode,
      row.listening.score, row.listening.testId, row.reading.answered, row.reading.unanswered,
      row.writing.task1Words, row.writing.task1MinimumMet, row.writing.task2Words, row.writing.task2MinimumMet,
      row.speaking.ratings.fluency, row.speaking.ratings.lexical, row.speaking.ratings.grammar, row.speaking.ratings.pronunciation
    ].map(csvEscape).join(',')));
    return '\uFEFF' + lines.join('\r\n') + '\r\n';
  }

  let core = null, config = null, overlay = null, observer = null, focusBeforeOpen = null;
  let historyCache = [], baselineId = '', targetId = '';
  function snapshot() { core = global.__IELTS_BOOST_CORE__ || core; try { return core?.getStateSnapshot?.() || {}; } catch (_) { return {}; } }
  function readState() { return normaliseState(snapshot()[STORAGE_KEY]); }
  function saveState(value) {
    core = global.__IELTS_BOOST_CORE__ || core;
    if (!core?.updateState) throw new Error('Stage102 requires the local Stage95 updateState adapter.');
    core.updateState(root => { root[STORAGE_KEY] = clone(normaliseState({ ...value, updatedAt: Date.now() })); }, false);
  }
  function completedHistory() {
    const api = global.IELTSBoostStage100FullMock;
    const diagnostic = global.IELTSBoostStage101Diagnostic;
    const raw = api?.getState?.()?.history || [];
    return buildTimeline(raw, diagnostic, snapshot());
  }
  function refreshHistory() {
    historyCache = completedHistory();
    const saved = readState();
    baselineId = historyCache.some(x => x.id === saved.baselineSessionId) ? saved.baselineSessionId : (historyCache[1]?.id || historyCache[0]?.id || '');
    targetId = historyCache.some(x => x.id === saved.targetSessionId) ? saved.targetSessionId : (historyCache[0]?.id || '');
    if (baselineId === targetId && historyCache.length > 1) baselineId = historyCache[1].id;
    return historyCache;
  }
  function currentBefore() { return historyCache.find(x => x.id === baselineId) || null; }
  function currentAfter() { return historyCache.find(x => x.id === targetId) || null; }
  function notify(message) {
    const node = $('#s102-toast', overlay || document);
    if (node) { node.textContent = message; node.hidden = false; }
    const appToast = $('#toast');
    if (appToast) { appToast.textContent = message; appToast.classList.add('show'); global.setTimeout(() => appToast.classList.remove('show'), 2400); }
  }
  function download(name, content, type) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a'); anchor.href = url; anchor.download = name; anchor.hidden = true;
    document.body.appendChild(anchor); anchor.click(); anchor.remove();
    global.setTimeout(() => URL.revokeObjectURL(url), 1500);
  }
  function timelineMarkup(rows) {
    if (!rows.length) return '<section class="s102-empty"><h3>Yakunlangan Full Mock topilmadi</h3><p>Stage 100’da kamida bitta 4/4 yakunlangan imtihon bo‘lishi kerak. Partial va timed-out urinishlar progress taqqoslashiga qo‘shilmaydi.</p></section>';
    return `<div class="s102-table-wrap"><table class="s102-table"><thead><tr><th>Sana</th><th>Listening</th><th>Reading</th><th>Writing · min</th><th>Speaking · self</th><th>Mode</th></tr></thead><tbody>${rows.map(row => {
      const minima = [row.writing.task1MinimumMet, row.writing.task2MinimumMet].filter(x => x === true).length;
      return `<tr><td><b>${esc(dateLabel(row.completedAt))}</b><small>${esc(row.id.slice(-10))}</small></td><td><b>${row.listening.score === null ? '—' : `${row.listening.score}/40`}</b><small>${esc(row.listening.testTitle)}</small></td><td><b>${row.reading.answered === null ? '—' : `${row.reading.answered}/40`}</b><small>${row.reading.unanswered === null ? 'coverage unavailable' : `${row.reading.unanswered} blank`}</small></td><td><b>${minima}/2</b><small>T1 ${row.writing.task1Words ?? '—'} · T2 ${row.writing.task2Words ?? '—'}</small></td><td><b>${row.speaking.ratedCriteria}/4</b><small>learner self-review</small></td><td>${row.timerMode === 'timed' ? 'Timed' : 'Untimed'}</td></tr>`;
    }).join('')}</tbody></table></div>`;
  }
  function selectMarkup(id, label) {
    return `<label class="s102-select-field"><span>${label}</span><select data-s102-select="${id}">${historyCache.map(row => `<option value="${esc(row.id)}" ${row.id === (id === 'baseline' ? baselineId : targetId) ? 'selected' : ''}>${esc(dateLabel(row.completedAt))} · ${esc(row.id.slice(-8))}</option>`).join('')}</select></label>`;
  }
  function comparisonMarkup() {
    const before = currentBefore(), after = currentAfter();
    if (historyCache.length < 2) return '<div class="s102-empty-inline">Taqqoslash uchun kamida ikkita to‘liq Full Mock kerak. Bitta yakunlangan sessiya timeline’da saqlanadi.</div>';
    const comparison = compareSessions(before, after);
    if (!comparison.valid) return `<div class="s102-empty-inline">${esc(comparison.reason)}</div>`;
    const rows = comparison.metrics;
    const groupNames = { listening: 'Listening · raw form evidence', reading: 'Reading · coverage only', writing: 'Writing · process only', speaking: 'Speaking · self-report only' };
    return `<div class="s102-comparison-head"><div>${selectMarkup('baseline', 'Oldingi mock')}${selectMarkup('target', 'Taqqoslanayotgan mock')}</div><p>${esc(comparison.summary)}</p></div>
      ${SKILLS.map(skill => `<section class="s102-metric-group"><h3>${groupNames[skill]}</h3><div class="s102-metric-list">${rows.filter(row => row.group === skill).map(row => `<article class="s102-metric ${row.status}"><div class="s102-metric-title"><b>${esc(row.label)}</b><span class="s102-status ${row.status}">${row.status === 'comparable' ? 'Same form ID' : row.status === 'process-comparable' ? 'Process metric' : row.status === 'self-report' ? 'Self-report' : row.status === 'requirement-status' ? 'Requirement status' : row.status === 'not-comparable' ? 'Not comparable' : 'Unavailable'}</span></div><div class="s102-values"><span>${esc(row.before)}</span><span aria-hidden="true">→</span><span>${esc(row.after)}</span><strong>${row.delta === null ? '—' : `${row.delta > 0 ? '+' : ''}${row.delta}`}</strong></div><p>${esc(row.interpretation)}</p></article>`).join('')}</div></section>`).join('')}`;
  }
  function signalsMarkup(rows) {
    const signals = recurringSignals(rows);
    if (!signals.length) return '<div class="s102-empty-inline">Hozircha kamida ikki mock’da qaytalangan process/self-review signali aniqlanmadi. Bu muammo yo‘q degani emas; mavjud dalil cheklangan bo‘lishi mumkin.</div>';
    return `<div class="s102-signals">${signals.map(row => `<article class="s102-signal"><span class="s102-skill ${esc(row.skill)}">${esc(LABELS[row.skill])}</span><h4>${esc(row.label)}</h4><b>${esc(row.evidence)}</b><p>${esc(row.limit)}</p></article>`).join('')}</div>`;
  }
  function noteMarkup() {
    const row = currentAfter();
    if (!row) return '';
    const note = readState().notes[row.id] || '';
    return `<section class="s102-note"><label for="s102-note-text">Shu mock uchun o‘quvchi qaydi · ${esc(dateLabel(row.completedAt))}</label><textarea id="s102-note-text" data-s102-note maxlength="600" rows="3" placeholder="Masalan: internet uzilib qoldi, Listening’ni birinchi marta eshitdim…">${esc(note)}</textarea><small>Faqat sizning qaydingiz. Essay, transcript yoki audio saqlanmaydi.</small></section>`;
  }
  function dialogMarkup() {
    const rows = historyCache;
    const state = readState();
    const summary = `${rows.length} ta to‘liq sessiya · oxirgi 10 ta ko‘rsatiladi`;
    return `<section class="s102-intro"><span class="s102-eyebrow">STAGE 102 · LONGITUDINAL EVIDENCE</span><h2>Mock Progress Timeline & Evidence Comparison</h2><p>Bir nechta to‘liq Academic Mock natijasini vaqt bo‘yicha ko‘ring. Har bir skill o‘zining dalil turi bilan alohida talqin qilinadi.</p><div class="s102-rule-row"><span>${esc(summary)}</span><span>Local-first</span><span>No composite band</span></div></section>
      <div class="s102-content"><section class="s102-section"><div class="s102-section-head"><div><h2>Mock’lar tarixi</h2><p>Faqat Stage 100’da 4/4 yakunlangan sessiyalar.</p></div></div>${timelineMarkup(rows)}</section>
      <section class="s102-section"><div class="s102-section-head"><div><h2>Ikki mock’ni taqqoslash</h2><p>Delta faqat mos o‘lchovlarda chiqariladi.</p></div></div>${comparisonMarkup()}</section>
      <section class="s102-section"><div class="s102-section-head"><div><h2>Qaytalangan kuzatuvlar</h2><p>Oxirgi 10 ta mock’dan kamida ikkitasida uchragan process yoki self-review signallari.</p></div></div>${signalsMarkup(rows)}</section>
      ${noteMarkup()}
      <div class="s102-actions"><button type="button" class="s102-btn quiet" data-s102-action="export-csv" ${rows.length ? '' : 'disabled'}>CSV eksport</button><button type="button" class="s102-btn primary" data-s102-action="export-json" ${rows.length ? '' : 'disabled'}>JSON hisobot</button></div>
      <p class="s102-limits">Talqin chegaralari: Listening raw /40 faqat bir xil, non-adaptive test form ID tasdiqlanganda taqqoslanadi. Reading javob qamrovi — to‘g‘rilik emas. Writing so‘z soni — sifat emas. Speaking — o‘quvchining subyektiv self-rating’i. Bir xil mock’ni qayta topshirishda eslab qolish ta’siri mumkin. Overall IELTS band, skill’lararo o‘rtacha yoki progress balli chiqarilmaydi.</p></div><div id="s102-toast" class="s102-toast" role="status" aria-live="polite" hidden></div>`;
  }
  function ensureOverlay() {
    if (overlay && overlay.isConnected) return overlay;
    const node = document.createElement('div'); node.id = 's102-overlay'; node.className = 's102-overlay'; node.hidden = true;
    node.innerHTML = `<section class="s102-dialog" role="dialog" aria-modal="true" aria-labelledby="s102-dialog-title" tabindex="-1"><header class="s102-header"><div><span class="s102-eyebrow">IELTS BOOST · STAGE 102</span><h1 id="s102-dialog-title">Mock Progress Review</h1></div><button type="button" class="s102-close" data-s102-action="close" aria-label="Close progress review">×</button></header><main id="s102-main" class="s102-main"></main></section>`;
    document.body.appendChild(node); overlay = node; return node;
  }
  function render() { const node = ensureOverlay(); const main = $('#s102-main', node); if (main) main.innerHTML = dialogMarkup(); }
  function open() {
    focusBeforeOpen = document.activeElement; refreshHistory();
    const node = ensureOverlay(); node.hidden = false; render(); $('.s102-close', node)?.focus();
  }
  function close() { if (!overlay) return; overlay.hidden = true; if (focusBeforeOpen?.focus) focusBeforeOpen.focus(); }
  function mountLauncher() {
    const host = $('#app'); if (!host || !core || core.getPage?.() !== 'dashboard') return;
    const stage101 = $('#s101-launch-card', host); if (!stage101) return;
    const existing = $('#s102-launch-card', host);
    if (existing) { if (existing.previousElementSibling !== stage101) stage101.insertAdjacentElement('afterend', existing); return; }
    const card = document.createElement('section'); card.id = 's102-launch-card'; card.className = 's102-launch-card';
    card.innerHTML = `<div class="s102-launch-copy"><span class="s102-eyebrow">STAGE 102 · PROGRESS INTELLIGENCE</span><h2>Mock Progress Timeline & Evidence Comparison</h2><p>Yakunlangan to‘liq mock’lar orasidagi o‘zgarishlarni skill bo‘yicha tekshiring — faqat o‘lchangan dalil doirasida.</p><div class="s102-launch-stats"><span><b>${completedHistory().length}</b> completed mocks</span><span><b>10</b> session history</span><span><b>4</b> separate skills</span></div></div><button type="button" class="s102-btn primary" data-s102-action="open">Progress’ni ko‘rish →</button>`;
    stage101.insertAdjacentElement('afterend', card);
  }
  function persistSelection() {
    const value = readState(); value.baselineSessionId = baselineId; value.targetSessionId = targetId;
    saveState(value);
  }
  function handleChange(event) {
    const target = event.target;
    if (target.matches('[data-s102-select="baseline"]')) {
      baselineId = String(target.value || '');
      if (baselineId === targetId && historyCache.length > 1) { targetId = historyCache.find(x => x.id !== baselineId)?.id || ''; }
      persistSelection(); render(); return;
    }
    if (target.matches('[data-s102-select="target"]')) {
      targetId = String(target.value || '');
      if (targetId === baselineId && historyCache.length > 1) { baselineId = historyCache.find(x => x.id !== targetId)?.id || ''; }
      persistSelection(); render(); return;
    }
    if (target.matches('[data-s102-note]')) {
      const row = currentAfter(); if (!row) return;
      const state = readState(); state.notes[row.id] = String(target.value || '').slice(0, 600); saveState(state);
      notify('Mock qaydi saqlandi.');
    }
  }
  function handleClick(event) {
    const target = event.target.closest('[data-s102-action]'); if (!target) return;
    const action = target.dataset.s102Action;
    try {
      if (action === 'open') { open(); return; }
      if (action === 'close') { close(); return; }
      if (action === 'export-json') {
        const report = buildReport(historyCache, baselineId, targetId);
        download('ielts-boost-stage102-progress-report.json', JSON.stringify(report, null, 2), 'application/json;charset=utf-8');
        notify('JSON hisobot eksport qilindi.'); return;
      }
      if (action === 'export-csv') {
        download('ielts-boost-stage102-mock-timeline.csv', buildCSV(historyCache), 'text/csv;charset=utf-8');
        notify('CSV timeline eksport qilindi.'); return;
      }
    } catch (error) { notify(error.message || String(error)); }
  }
  function handleKeydown(event) {
    if (!overlay || overlay.hidden || event.defaultPrevented) return;
    if (event.key === 'Escape') { event.preventDefault(); close(); return; }
    if (event.key !== 'Tab') return;
    const nodes = $$('button:not([disabled]),a[href],input:not([disabled]),textarea:not([disabled]),select:not([disabled]),[tabindex]:not([tabindex="-1"])', overlay).filter(x => x.offsetParent !== null);
    if (!nodes.length) { event.preventDefault(); $('.s102-dialog', overlay)?.focus(); return; }
    if (event.shiftKey && (document.activeElement === nodes[0] || document.activeElement === $('.s102-dialog', overlay))) { event.preventDefault(); nodes.at(-1).focus(); }
    else if (!event.shiftKey && document.activeElement === nodes.at(-1)) { event.preventDefault(); nodes[0].focus(); }
  }
  async function init() {
    core = global.__IELTS_BOOST_CORE__ || null;
    if (!core?.getStateSnapshot || !core?.updateState || !core?.getPage) throw new Error('Stage102 requires Stage95 core storage adapter.');
    if (!global.IELTSBoostStage100FullMock?.getState || !global.IELTSBoostStage101Diagnostic?.extractEvidence) throw new Error('Stage102 requires Stage100 and Stage101 APIs.');
    const response = await fetch(CONFIG_URL, { cache: 'no-cache', credentials: 'same-origin' });
    if (!response.ok) throw new Error(`Stage102 config HTTP ${response.status}`);
    config = await response.json();
    if (!validateConfig(config)) throw new Error('Stage102 progress config contract invalid.');
    document.addEventListener('click', handleClick);
    document.addEventListener('change', handleChange);
    document.addEventListener('keydown', handleKeydown, true);
    const host = $('#app');
    if (host && global.MutationObserver) { observer = new global.MutationObserver(() => mountLauncher()); observer.observe(host, { childList: true, subtree: true }); }
    mountLauncher();
    return { ready: true, release: VERSION, completedSessions: completedHistory().length, maxSessions: 10, localState: STORAGE_KEY };
  }
  const api = Object.freeze({
    version: VERSION, validateConfig, isCompletedMock, normaliseState, extractSession,
    buildTimeline, compareSessions, recurringSignals, buildReport, buildCSV,
    getHistory: completedHistory, getState: readState, open, close, init
  });
  global.IELTSBoostStage102Progress = api;
  // Stage119 registry invokes init exactly once after lazy dependency loading.
})(window, document);

  });
})(window);
