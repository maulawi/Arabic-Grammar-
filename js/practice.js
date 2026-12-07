/* ==========================================================================
   QURRA Grammar — Practice tab (Phase D, stage 1)
   #/practice           landing: five categories, activity, recent sessions
   #/practice/<cat>     a practice session, then its results

   - Questions are the lessons' own practice questions, chosen per category by
     js/practiceData.js. Text, options, answer and explanation are read from
     the lesson content in the active language and shown unchanged; feedback
     uses the lessons' renderAnswerFeedback (js/lessonRender.js).
   - Every question names the lesson it comes from.
   - Practice results are stored under their own key, qurra-grammar:practice:v1.
     Lesson completion (qurra-grammar:progress:v1) is never read for scoring
     or written. A session is saved when it is finished; an unfinished
     session that the learner leaves is not saved.
   - Scoring (Phase 2A rules): the denominator is the number of questions in
     the session; a question left unanswered counts as incorrect; the score is
     rounded down to a whole percent (proposal B-9, not yet confirmed).
     No mastery bands are assigned yet.
   ========================================================================== */

const QG_PRACTICE_LS_KEY = "qurra-grammar:practice:v1";
const PX_SESSION_SIZE = 10;
const PX_HISTORY_MAX = 200;

let pxSession = null; // the session in progress or just finished (memory only)
let pxEndConfirm = false; // "End session?" prompt open

function pxT(key, fallbackEn, params) {
  return qgInterpolate(qgT(`practice.${key}`, fallbackEn, params), params);
}

const pxEsc = qcEsc;

function pxCategoryName(cat) {
  switch (cat) {
    case "identification": return pxT("catIdentification", "Identification");
    case "roles": return pxT("catRoles", "Grammatical Roles");
    case "reasoning": return pxT("catReasoning", "Grammatical Reasoning");
    case "quranic": return pxT("catQuranic", "Qur'anic Application");
    case "concept": return pxT("catConcept", "Concept Check");
    default: return cat;
  }
}

function pxCategoryDesc(cat) {
  switch (cat) {
    case "identification": return pxT("descIdentification", "Identify grammatical elements and categories in given examples.");
    case "roles": return pxT("descRoles", "Identify the grammatical function of a word in a sentence.");
    case "reasoning": return pxT("descReasoning", "Understand why a word is مرفوع, منصوب, مجرور or مجزوم.");
    case "quranic": return pxT("descQuranic", "Apply grammatical concepts to selected Qur'anic examples.");
    case "concept": return pxT("descConcept", "Test your understanding of foundational grammar concepts.");
    default: return "";
  }
}

/* ---------------------------------------------------------------------- */
/* Storage                                                                 */
/* ---------------------------------------------------------------------- */

function pxLoad() {
  try {
    const raw = localStorage.getItem(QG_PRACTICE_LS_KEY);
    if (!raw) return { version: 1, attempts: [] };
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return { version: 1, attempts: [] };
    // Keep anything already stored; only make sure the attempt list exists.
    return Object.assign({}, parsed, { attempts: Array.isArray(parsed.attempts) ? parsed.attempts : [] });
  } catch (e) {
    return { version: 1, attempts: [] };
  }
}

function pxSaveAttempt(attempt) {
  const data = pxLoad();
  if (!data.version) data.version = 1;
  data.attempts = data.attempts.concat([attempt]).slice(-PX_HISTORY_MAX);
  try {
    localStorage.setItem(QG_PRACTICE_LS_KEY, JSON.stringify(data));
    return true;
  } catch (e) {
    return false; // storage unavailable: the result is shown but not kept
  }
}

/** Standard (not "missed questions") attempts of one category, oldest first. */
function pxCategoryAttempts(attempts, cat) {
  return attempts.filter((a) => a && a.category === cat && a.kind !== "review");
}

/** Latest known result per question id, from all saved attempts. */
function pxLastResultByQuestion(attempts) {
  const last = {};
  for (const a of attempts) for (const q of (a && a.questions) || []) last[q.id] = q.correct === true;
  return last;
}

/* ---------------------------------------------------------------------- */
/* Questions                                                               */
/* ---------------------------------------------------------------------- */

/** { id, lessonId, q } in the active language, or null. id is "<lesson>:<pN>". */
function pxQuestion(id) {
  const [lessonId, pid] = String(id).split(":");
  const content = qgGetActiveLessonContent(lessonId);
  const q = content && Array.isArray(content.practiceQuestions) ? content.practiceQuestions.find((x) => x.id === pid) : null;
  return q ? { id, lessonId, q } : null;
}

function pxIsCorrect(q, value) {
  return q.type === "true-false" ? value === q.correct : value === q.correctOptionId;
}

function pxAnswerLabel(q, value) {
  if (value === undefined || value === null) return "";
  if (q.type === "true-false") {
    return value ? qgT("lessonRender.practiceQuestion.trueFalseOptions.true", "True") : qgT("lessonRender.practiceQuestion.trueFalseOptions.false", "False");
  }
  const o = (q.options || []).find((x) => x.id === value);
  return o ? (o.labelAr ? `<span class="ar">${o.labelAr}</span>` : o.labelEn) : "";
}

function pxShuffle(list) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/** Up to `size` distinct questions: ones never practised first, then ones last answered wrongly, then the rest. */
function pxPickQuestions(cat, size) {
  const last = pxLastResultByQuestion(pxLoad().attempts);
  const rank = (id) => (!(id in last) ? 0 : last[id] ? 2 : 1);
  const pool = pxShuffle((QG_PRACTICE_BANK[cat] || []).filter((id) => pxQuestion(id)));
  pool.sort((a, b) => rank(a) - rank(b));
  return pool.slice(0, Math.min(size, pool.length));
}

function pxStartSession(cat, ids, kind) {
  pxEndConfirm = false;
  pxSession = { category: cat, kind: kind || "standard", ids, index: 0, answers: {}, startedAt: Date.now(), finishedAt: null, saved: null };
}

/* ---------------------------------------------------------------------- */
/* Landing page                                                            */
/* ---------------------------------------------------------------------- */

function pxFormatDate(ms) {
  try {
    return new Date(ms).toLocaleDateString(qgGetLanguage() === "ms" ? "ms-MY" : "en-GB", { day: "numeric", month: "short", year: "numeric" });
  } catch (e) {
    return "";
  }
}

function renderPracticePage() {
  const attempts = pxLoad().attempts.filter((a) => a && a.category && typeof a.total === "number");
  const totalQuestions = attempts.reduce((n, a) => n + a.total, 0);
  const latest = attempts[attempts.length - 1];

  const activity = attempts.length ? `
    <div class="px-activity" aria-label="${pxEsc(pxT("activityLabel", "Your practice activity"))}">
      <div class="px-stat"><span class="px-stat-num">${attempts.length}</span><span class="px-stat-label">${pxEsc(attempts.length === 1 ? pxT("statSessionOne", "session completed") : pxT("statSessions", "sessions completed"))}</span></div>
      <div class="px-stat"><span class="px-stat-num">${totalQuestions}</span><span class="px-stat-label">${pxEsc(pxT("statQuestions", "questions practised"))}</span></div>
      <div class="px-stat px-stat-latest"><span class="px-stat-num">${latest.percent}%</span><span class="px-stat-label">${pxEsc(pxT("statLatest", "latest session: {cat}", { cat: pxCategoryName(latest.category) }))}</span></div>
    </div>` : `
    <div class="px-activity px-activity-empty"><p>${pxEsc(pxT("noActivity", "You haven't practised yet. Choose a category to begin; each session takes about five minutes."))}</p></div>`;

  const cards = QG_PRACTICE_CATEGORY_IDS.map((cat) => {
    const n = (QG_PRACTICE_BANK[cat] || []).length;
    const mine = pxCategoryAttempts(attempts, cat);
    const last = mine[mine.length - 1];
    const status = last
      ? `<p class="px-card-status"><span class="px-card-score">${last.percent}%</span> ${pxEsc(pxT("lastScore", "last session · {date}", { date: pxFormatDate(last.finishedAt) }))}<br><span class="px-card-meta">${pxEsc(mine.length === 1 ? pxT("oneSession", "1 session") : pxT("nSessions", "{n} sessions", { n: mine.length }))}</span></p>`
      : `<p class="px-card-status"><span class="px-chip">${pxEsc(pxT("notAttempted", "Not attempted yet"))}</span></p>`;
    return `
      <article class="px-card${last ? "" : " is-new"}">
        <h2 class="px-card-title">${pxEsc(pxCategoryName(cat))}</h2>
        <p class="px-card-desc ar-mixed">${pxCategoryDesc(cat)}</p>
        <p class="px-card-count">${pxEsc(pxT("questionsAvailable", "{n} questions", { n }))}</p>
        ${status}
        <a class="btn ${last ? "btn-secondary" : "btn-primary"} px-card-start" href="#/practice/${cat}">${pxEsc(last ? pxT("practiseAgain", "Practise again") : pxT("start", "Start practice"))}</a>
      </article>`;
  }).join("");

  const recent = attempts.slice(-5).reverse();
  const recentHtml = recent.length ? `
    <section class="px-recent" aria-labelledby="px-h-recent">
      <h2 class="qx-section-title" id="px-h-recent">${pxEsc(pxT("recentTitle", "Recent sessions"))}</h2>
      <ul class="px-recent-list">
        ${recent.map((a) => `
          <li class="px-recent-item">
            <span class="px-recent-cat">${pxEsc(pxCategoryName(a.category))}${a.kind === "review" ? ` <span class="px-chip px-chip-quiet">${pxEsc(pxT("reviewTag", "missed questions"))}</span>` : ""}</span>
            <span class="px-recent-date">${pxEsc(pxFormatDate(a.finishedAt))}</span>
            <span class="px-recent-score">${pxEsc(pxT("scoreShort", "{c} of {t}", { c: a.correct, t: a.total }))} · <strong>${a.percent}%</strong></span>
          </li>`).join("")}
      </ul>
    </section>` : "";

  return `
    <div class="page-header">
      <span class="eyebrow">${pxEsc(pxT("eyebrow", "Practice"))}</span>
      <h1>${pxEsc(pxT("title", "Practise what you've learned"))}</h1>
      <p>${pxEsc(pxT("intro", "Short sessions of ten questions taken from the lessons. You get the lesson's own explanation after every answer."))}</p>
    </div>
    ${activity}
    <section class="px-categories" aria-label="${pxEsc(pxT("categoriesLabel", "Practice categories"))}">
      <div class="px-grid">${cards}</div>
    </section>
    ${recentHtml}
    <p class="qx-hint px-footnote">${pxEsc(pxT("footnote", "Practice results are kept on this device, separately from lesson completion. Sentence-construction practice will be added once its answers have been checked by a teacher."))}</p>
  `;
}

/* ---------------------------------------------------------------------- */
/* Session                                                                 */
/* ---------------------------------------------------------------------- */

function pxSessionTitle(cat) {
  return pxCategoryName(cat);
}

function pxNoteRoute(hash) {
  // Leaving the session route ends the session (an unfinished one is not saved).
  if (!/^#\/practice\/[a-z]+$/.test(hash)) { pxSession = null; pxEndConfirm = false; }
}

function renderPracticeSessionPage(cat) {
  if (!QG_PRACTICE_BANK[cat]) return renderPracticePage();
  if (!pxSession || pxSession.category !== cat) pxStartSession(cat, pxPickQuestions(cat, PX_SESSION_SIZE), "standard");
  if (!pxSession.ids.length) {
    return `<div class="page-header"><h1>${pxEsc(pxCategoryName(cat))}</h1><p>${pxEsc(pxT("noQuestions", "No questions are available in this category yet."))}</p><p><a class="btn btn-tertiary" href="#/practice">${pxEsc(pxT("backToPractice", "Back to Practice"))}</a></p></div>`;
  }
  return pxSession.finishedAt ? pxResultsHtml() : pxQuestionHtml();
}

function pxQuestionHtml() {
  const s = pxSession;
  const total = s.ids.length;
  const item = pxQuestion(s.ids[s.index]);
  const q = item.q;
  const given = s.answers[item.id];
  const answered = given !== undefined;
  const info = qcLessonInfo(item.lessonId);

  const values = q.type === "true-false" ? [true, false] : q.options.map((o) => o.id);
  const optionsHtml = values.map((v) => {
    let cls = "";
    if (answered) {
      if (pxIsCorrect(q, v)) cls = " is-correct";
      else if (given === v) cls = " is-incorrect";
    }
    let label;
    if (q.type === "true-false") label = pxAnswerLabel(q, v);
    else { const o = q.options.find((x) => x.id === v); label = o.labelAr ? `<span class="answer-option-ar ar">${o.labelAr}</span>` : `<span class="answer-option-en">${o.labelEn}</span>`; }
    return `<button type="button" class="answer-option${q.type === "true-false" ? " answer-option-inline" : ""}${cls}" data-action="px-answer" data-value="${pxEsc(String(v))}" ${answered ? "disabled" : ""}${answered && given === v ? ' aria-pressed="true"' : ""}>${label}</button>`;
  }).join("");

  const isLast = s.index === total - 1;
  const feedback = answered ? `
    <div class="px-feedback" aria-live="polite">
      ${renderAnswerFeedback(pxIsCorrect(q, given), q.explanation, q.explanation)}
    </div>
    <div class="px-next-row">
      <button type="button" class="btn btn-primary" data-action="px-next" id="px-next">${pxEsc(isLast ? pxT("seeResults", "See results") : pxT("next", "Next question"))}</button>
    </div>` : `<div class="px-feedback" aria-live="polite"></div>`;

  const answeredCount = Object.keys(s.answers).length;
  const endControl = pxEndConfirm ? `
      <div class="px-end-confirm" role="group" aria-label="${pxEsc(pxT("endSession", "End session"))}">
        <span>${pxEsc(pxT("endConfirm", "End now? Questions you haven't answered count as incorrect."))}</span>
        <button type="button" class="px-link-btn" data-action="px-end-yes">${pxEsc(pxT("endYes", "End session"))}</button>
        <button type="button" class="px-link-btn" data-action="px-end-no">${pxEsc(pxT("endNo", "Keep going"))}</button>
      </div>` : `<button type="button" class="px-link-btn" data-action="px-end">${pxEsc(pxT("endSession", "End session"))}</button>`;

  return `
    <div class="px-session">
      <div class="px-session-head">
        <a class="back-link" href="#/practice">${QG_ICON_ARROW_LEFT} ${pxEsc(pxT("backToPractice", "Back to Practice"))}</a>
        <span class="eyebrow">${pxEsc(pxT("eyebrow", "Practice"))}${s.kind === "review" ? ` · ${pxEsc(pxT("reviewTag", "missed questions"))}` : ""}</span>
        <h1 class="px-session-title">${pxEsc(pxCategoryName(s.category))}</h1>
        ${total < PX_SESSION_SIZE && s.index === 0 && !answered ? `<p class="qx-hint">${pxEsc(s.kind === "review" ? pxT("reviewSize", "This session has the {n} questions you missed.", { n: total }) : pxT("smallSize", "This category has {n} questions available, so this session has {n}.", { n: total }))}</p>` : ""}
        <div class="px-progress">
          <span class="px-progress-label" id="px-progress-label">${pxEsc(pxT("questionNofM", "Question {n} of {m}", { n: s.index + 1, m: total }))}</span>
          <div class="px-progress-bar" role="progressbar" aria-labelledby="px-progress-label" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${answeredCount}"><span style="width:${Math.round((answeredCount / total) * 100)}%"></span></div>
          ${endControl}
        </div>
      </div>
      <article class="practice-question px-question" aria-labelledby="px-q-prompt">
        <p class="px-question-source">${pxEsc(pxT("fromLesson", "From Lesson {id}", { id: info.lesson.id }))} · ${pxEsc(qgLocalizedLessonTitle(info.lesson))}</p>
        <p class="practice-question-prompt ar-mixed" id="px-q-prompt" tabindex="-1">${q.prompt}</p>
        <div class="answer-options${q.type === "true-false" ? " answer-options-row" : ""}">${optionsHtml}</div>
        ${feedback}
      </article>
    </div>
  `;
}

/** Ends the session: saves it once (unanswered = incorrect, denominator = questions shown). */
function pxFinish() {
  const s = pxSession;
  if (!s || s.finishedAt) return;
  s.finishedAt = Date.now();
  const questions = s.ids.map((id) => {
    const item = pxQuestion(id);
    const given = s.answers[id];
    return { id, answer: given === undefined ? null : given, correct: given === undefined ? false : pxIsCorrect(item.q, given) };
  });
  const correct = questions.filter((q) => q.correct).length;
  const total = questions.length;
  const attempt = {
    id: `${s.startedAt}-${Math.random().toString(36).slice(2, 8)}`,
    kind: s.kind,
    category: s.category,
    startedAt: s.startedAt,
    finishedAt: s.finishedAt,
    durationMs: s.finishedAt - s.startedAt,
    lang: qgGetLanguage(),
    total,
    answered: questions.filter((q) => q.answer !== null).length,
    correct,
    percent: total ? Math.floor((correct / total) * 100) : 0,
    endedEarly: questions.some((q) => q.answer === null),
    questions
  };
  s.result = attempt;
  s.saved = pxSaveAttempt(attempt);
}

function pxDuration(ms) {
  const sec = Math.max(0, Math.round(ms / 1000));
  const m = Math.floor(sec / 60), r = sec % 60;
  return m ? pxT("minSec", "{m} min {s} s", { m, s: r }) : pxT("sec", "{s} s", { s: r });
}

function pxResultsHtml() {
  const s = pxSession;
  const a = s.result;
  const unanswered = a.total - a.answered;
  const incorrect = a.total - a.correct;
  const missed = a.questions.filter((q) => !q.correct);

  // group what to revise by lesson, in lesson order
  const byLesson = new Map();
  for (const q of missed) {
    const item = pxQuestion(q.id);
    if (!byLesson.has(item.lessonId)) byLesson.set(item.lessonId, []);
    byLesson.get(item.lessonId).push({ item, answer: q.answer });
  }
  const revise = [...byLesson.entries()].sort((x, y) => qxLessonOrder(x[0]) - qxLessonOrder(y[0])).map(([lessonId, items]) => {
    const info = qcLessonInfo(lessonId);
    const term = (qgGetActiveLessonContent(lessonId).concept || {}).termAr;
    return `
      <li class="px-revise-lesson">
        <div class="px-revise-head">
          <p class="px-revise-title">${term ? `<span class="ar px-revise-term">${term}</span> ` : ""}${pxEsc(pxT("lessonN", "Lesson {id}", { id: info.lesson.id }))} — ${pxEsc(qgLocalizedLessonTitle(info.lesson))}</p>
          <a class="px-link-btn" href="${info.href}">${pxEsc(pxT("openLesson", "Open the lesson"))}</a>
        </div>
        ${items.map(({ item, answer }) => `
          <details class="px-revise-q">
            <summary class="ar-mixed">${item.q.prompt}</summary>
            <dl class="px-revise-detail">
              <dt>${pxEsc(pxT("yourAnswer", "Your answer"))}</dt><dd class="ar-mixed">${answer === null ? pxEsc(pxT("notAnswered", "Not answered")) : pxAnswerLabel(item.q, answer)}</dd>
              <dt>${pxEsc(pxT("correctAnswer", "Correct answer"))}</dt><dd class="ar-mixed">${pxAnswerLabel(item.q, item.q.type === "true-false" ? item.q.correct : item.q.correctOptionId)}</dd>
              <dt>${pxEsc(pxT("explanation", "Explanation"))}</dt><dd class="ar-mixed">${qgFeedbackDisplayText(false, item.q.explanation)}</dd>
            </dl>
          </details>`).join("")}
      </li>`;
  }).join("");

  return `
    <div class="px-session px-results">
      <div class="px-session-head">
        <a class="back-link" href="#/practice">${QG_ICON_ARROW_LEFT} ${pxEsc(pxT("backToPractice", "Back to Practice"))}</a>
        <span class="eyebrow">${pxEsc(pxT("resultsEyebrow", "Session results"))}</span>
        <h1 class="px-session-title">${pxEsc(pxCategoryName(a.category))}</h1>
      </div>
      <section class="px-score" aria-label="${pxEsc(pxT("scoreLabel", "Your score"))}">
        <p class="px-score-big"><span class="px-score-pct">${a.percent}%</span><span class="px-score-sub">${pxEsc(pxT("scoreShort", "{c} of {t}", { c: a.correct, t: a.total }))}</span></p>
        <dl class="px-score-grid">
          <div><dt>${pxEsc(pxT("answered", "Answered"))}</dt><dd>${a.answered}</dd></div>
          <div><dt>${pxEsc(pxT("correct", "Correct"))}</dt><dd>${a.correct}</dd></div>
          <div><dt>${pxEsc(pxT("incorrect", "Incorrect"))}</dt><dd>${incorrect}</dd></div>
          <div><dt>${pxEsc(pxT("time", "Time"))}</dt><dd>${pxEsc(pxDuration(a.durationMs))}</dd></div>
        </dl>
        ${unanswered ? `<p class="qx-hint">${pxEsc(pxT("unansweredNote", "{n} unanswered counted as incorrect.", { n: unanswered }))}</p>` : ""}
        ${s.saved === false ? `<p class="qx-hint">${pxEsc(pxT("notSaved", "This browser didn't allow the result to be saved."))}</p>` : ""}
      </section>
      ${missed.length ? `
        <section class="px-revise" aria-labelledby="px-h-revise">
          <h2 class="qx-section-title" id="px-h-revise">${pxEsc(pxT("reviseTitle", "To revise"))}</h2>
          <p class="qx-hint">${pxEsc(pxT("reviseHint", "These are the questions you missed, grouped by the lesson that teaches them. Open a question to see the answer and the lesson's explanation."))}</p>
          <ul class="px-revise-list">${revise}</ul>
        </section>` : `
        <section class="px-revise"><p class="px-all-correct">${pxEsc(pxT("allCorrect", "Every answer correct. Well done."))}</p></section>`}
      <div class="px-actions">
        ${missed.length ? `<button type="button" class="btn btn-primary" data-action="px-review">${pxEsc(pxT("practiseMissed", "Practise the questions you missed"))}</button>` : ""}
        <button type="button" class="btn ${missed.length ? "btn-secondary" : "btn-primary"}" data-action="px-again">${pxEsc(pxT("practiseAgain", "Practise again"))}</button>
        <a class="btn btn-tertiary" href="#/practice">${pxEsc(pxT("backToPractice", "Back to Practice"))}</a>
      </div>
    </div>
  `;
}

/* ---------------------------------------------------------------------- */
/* Events                                                                  */
/* ---------------------------------------------------------------------- */

function pxRerender(focusId) {
  const mount = document.getElementById("page-content");
  if (!mount || !pxSession) return;
  mount.innerHTML = renderPracticeSessionPage(pxSession.category);
  qgIsolateArabicText(mount);
  if (focusId) { const el = document.getElementById(focusId); if (el) el.focus({ preventScroll: false }); }
}

document.addEventListener("click", (event) => {
  const el = event.target.closest("[data-action^='px-']");
  if (!el || !pxSession) return;
  const action = el.getAttribute("data-action");
  const s = pxSession;
  if (action === "px-answer") {
    const id = s.ids[s.index];
    if (s.answers[id] !== undefined || s.finishedAt) return;
    const raw = el.getAttribute("data-value");
    s.answers[id] = raw === "true" ? true : raw === "false" ? false : raw;
    pxRerender("px-next");
  } else if (action === "px-next") {
    if (s.index < s.ids.length - 1) { s.index++; pxRerender("px-q-prompt"); window.scrollTo({ top: 0 }); }
    else { pxFinish(); pxRerender(); window.scrollTo({ top: 0 }); }
  } else if (action === "px-end") {
    pxEndConfirm = true; pxRerender();
  } else if (action === "px-end-no") {
    pxEndConfirm = false; pxRerender();
  } else if (action === "px-end-yes") {
    pxEndConfirm = false; pxFinish(); pxRerender(); window.scrollTo({ top: 0 });
  } else if (action === "px-again") {
    pxStartSession(s.category, pxPickQuestions(s.category, PX_SESSION_SIZE), "standard"); pxRerender(); window.scrollTo({ top: 0 });
  } else if (action === "px-review") {
    const missed = s.result.questions.filter((q) => !q.correct).map((q) => q.id);
    pxStartSession(s.category, pxShuffle(missed), "review"); pxRerender(); window.scrollTo({ top: 0 });
  }
});
