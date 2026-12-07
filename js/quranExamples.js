/* ==========================================================================
   QURRA Grammar — Qur'anic Examples: learner experience (Phase 2B, Phase B)

   Routes (js/router.js):
     #/quran                         Discover: browse by Part, topic, search
     #/quran/example/<T-id>[/<id>]   One passage, seen through one lesson
     #/quran/review                  Reviewer view (js/quranCollection.js)

   What a learner sees here, and where it comes from:
   - A PASSAGE is one distinct Read-view Arabic text (decision D-1): 80
     lesson-linked passages with a verified reference. The Lesson 6.5
     exercise, the Home card and the three stored-only verses are left out
     (D-2); they stay in the reviewer view.
   - Each lesson that shows the passage is a LENS. Lenses are never merged:
     one lesson's notes, focus and questions at a time.
   - Arabic, harakat, references, translations, excerpt labels and source
     labels are read live from the same data the lessons use. Nothing is
     copied, corrected or normalised here.
   - Word notes, questions and feedback are the lessons' own content, shown
     word for word and attributed to their lesson (D-3). They are not
     presented as teacher-verified i'rab. Only entries in
     js/quranWordAnalysis.js with status "teacher-verified" are shown as
     verified analysis (D-6); that file is empty until teachers fill it in.
   - No analysis, explanation or answer is generated. Where none exists the
     page says so ("Grammatical analysis is being prepared.").
   - All state (filters, lens, Read/Explore, selected word, answers) lives in
     memory only. No LocalStorage key is read or written (D-5), and the
     lesson session (qgLessonSession) is never touched.
   ========================================================================== */

const qxState = {
  part: "",          // Discover: selected Part id ("" = all)
  topic: "",         // Discover: selected lesson id used as a topic ("" = all)
  q: "",             // Discover: search text
  lens: {},          // passageId -> lessonId
  view: {},          // passageId -> { mode: "read"|"explore", selected: wordId|null }
  answers: {},       // "<lessonId>:<kind>" -> answer (in memory only)
  revealed: {},      // "<passage>:<lesson>:<part>" -> true once a collapsed explanation is opened
  returnTo: null,    // { exampleHref, lessonHref, label } after "Open lesson" from an example
  current: null      // { passageId } while an example page is mounted
};

/* Questions that rely on earlier steps of their lesson (they refer to what
   "you just learned", to the lesson's own list or book, or to an ayah not
   shown with this passage). They are not offered as stand-alone questions:
   the page shows them with a link back to the lesson (D-3, conditions 4–5).
     1.1 challenge  "according to what you learned"
     1.4 notice     "the same type you just learned"
     2.2 notice     "the property you just learned"
     2.7 challenge  "Does that match what you just learned?"
     4.3 challenge  "Which category from this lesson's list…"
     5.4 challenge  "…الذي يذكره كتابك" (the purpose your book names)
     5.8 challenge  asks about the next ayah (1:7), not shown with 1:6 */
const QX_CONTEXT_DEPENDENT = new Set([
  "1.1:challenge:108:1",
  "1.4:notice:112:2",
  "2.2:notice:112:2",
  "2.7:challenge:96:15",
  "4.3:challenge:7:149",
  "5.4:challenge:1:1",
  "5.8:challenge:1:6"
]);

/* ---------------------------------------------------------------------- */
/* Helpers                                                                 */
/* ---------------------------------------------------------------------- */

function qxT(key, fallbackEn, params) {
  return qgInterpolate(qgT(`quranExamples.${key}`, fallbackEn, params), params);
}

const qxEsc = qcEsc;

function qxLessonOrder(lessonId) {
  const [a, b] = String(lessonId).split(".").map(Number);
  return a * 1000 + b;
}

function qxIsPlaceholderLabel(label) {
  return !label || !String(label).trim() || String(label).trim() === "—";
}

/** "Selected Qur'anic excerpt" chip for one record and view (same rule and
 *  string as the lesson screens: js/quranCollection.js). */
function qxExcerptLabelHtml(entry, view) {
  if (!entry) return "";
  const boundary = view === "explore" && entry.boundaryExplore ? entry.boundaryExplore : entry.boundary;
  if (boundary !== "INTENTIONAL_PARTIAL_EXCERPT" && boundary !== "MULTIPLE_AYAHS_COMBINED") return "";
  return `<span class="qg-excerpt-label">${qxEsc(qgT("quranCollection.excerptLabel", "Selected Qur'anic excerpt"))}</span>`;
}

/* ---------------------------------------------------------------------- */
/* Passage model (language-independent, built once)                        */
/* ---------------------------------------------------------------------- */

let QX_PASSAGES = null;

function qxPassages() {
  if (QX_PASSAGES) return QX_PASSAGES;
  const groups = new Map();
  for (const entry of QG_QURAN_COLLECTION_INDEX) {
    const id = entry.textGroup.split(" + ")[0]; // the Read-view text
    if (!groups.has(id)) groups.set(id, []);
    groups.get(id).push(entry);
  }
  const list = [];
  for (const [id, records] of groups) {
    // D-2: only lesson records with a reference. This leaves out the 6.5
    // exercise (no reference), the Home card and stored-only verses (no lesson).
    const lessonRecords = records.filter((r) => r.lessonId && r.ref);
    if (!lessonRecords.length) continue;
    const lensIds = [...new Set(lessonRecords.map((r) => r.lessonId))].sort((a, b) => qxLessonOrder(a) - qxLessonOrder(b));
    const lenses = lensIds.map((lessonId) => ({
      lessonId,
      info: qcLessonInfo(lessonId),
      records: lessonRecords.filter((r) => r.lessonId === lessonId)
        .sort((a, b) => (a.kind === "challenge") - (b.kind === "challenge")) // lesson order: Connection/Notice, then Challenge
    }));
    const first = lessonRecords[0];
    const storeRec = lessonRecords.find((r) => r.kind === "example" || r.kind === "wordtap") || null;
    list.push({
      id,
      ref: first.ref,
      surah: first.surah,
      surahEn: first.surahEn,
      surahAr: first.surahAr,
      arabic: qcResolveArabic(first).arabic,
      storeRec,
      lenses
    });
  }
  list.sort((a, b) => qxLessonOrder(a.lenses[0].lessonId) - qxLessonOrder(b.lenses[0].lessonId) || a.id.localeCompare(b.id));
  QX_PASSAGES = list;
  return list;
}

function qxGetPassage(id) {
  return qxPassages().find((p) => p.id === id) || null;
}

/** Word notes one lesson gives for this passage, by word id:
 *  { wordId: [{ screen: "connection"|"notice", conceptLabel, explanation }] }.
 *  content = the lesson content object (active language, or English for
 *  language-independent checks). */
function qxLensNotes(lens, content) {
  const notes = {};
  if (!content) return notes;
  const add = (screen, wordNotes) => {
    if (!wordNotes) return;
    for (const [wordId, note] of Object.entries(wordNotes)) {
      (notes[wordId] = notes[wordId] || []).push({ screen, conceptLabel: note.conceptLabel, explanation: note.explanation });
    }
  };
  const kinds = new Set(lens.records.map((r) => r.kind));
  if (kinds.has("example") && content.quranExample) add("connection", content.quranExample.wordNotes);
  if (kinds.has("wordtap") && content.noticeInteraction) add("notice", content.noticeInteraction.wordNotes);
  return notes;
}

function qxPassageWords(p) {
  if (!p.storeRec) return [];
  const v = qgGetQuranVerse(p.ref);
  return v && Array.isArray(v.words) ? v.words.slice().sort((a, b) => a.position - b.position) : [];
}

/** Word ids with a lesson note in any lens, or teacher-verified analysis. */
function qxExplainedWordIds(p) {
  const ids = new Set();
  for (const lens of p.lenses) Object.keys(qxLensNotes(lens, QG_LESSON_CONTENT[lens.lessonId])).forEach((id) => ids.add(id));
  return new Set(qxPassageWords(p).map((w) => w.id).filter((id) => ids.has(id) || qgVerifiedWordAnalysis(id)));
}

function qxQuestionCount(p) {
  return p.lenses.reduce((n, lens) => n + lens.records.filter((r) => r.kind !== "example").length, 0);
}

function qxFocusTerm(lessonId) {
  const c = qgGetActiveLessonContent(lessonId);
  return c && c.concept && c.concept.termAr ? c.concept.termAr : "";
}

function qxActiveLens(p) {
  const chosen = qxState.lens[p.id];
  return p.lenses.find((l) => l.lessonId === chosen) || p.lenses[0];
}

function qxViewState(p) {
  if (!qxState.view[p.id]) qxState.view[p.id] = { mode: "read", selected: null };
  return qxState.view[p.id];
}

function qxExampleHref(p, lessonId) {
  return `#/quran/example/${p.id}${lessonId && lessonId !== p.lenses[0].lessonId ? "/" + lessonId : ""}`;
}

/** What the passage card shows: Arabic, words, translation, labels. */
function qxPassageDisplay(p, lens) {
  const ms = qgGetLanguage() === "ms";
  if (p.storeRec) {
    const v = qgGetLocalizedQuranVerse(p.ref);
    const vEn = qgGetQuranVerse(p.ref);
    return {
      arabic: v.verse.arabic,
      words: qxPassageWords(p),
      translation: v.verse.translation,
      noMalay: ms && v.verse.translation === vEn.verse.translation,
      sourceLabel: v.sourceLabel || "",
      labelRecord: p.storeRec
    };
  }
  const challengeLens = lens.records.some((r) => r.kind === "challenge") ? lens : p.lenses.find((l) => l.records.some((r) => r.kind === "challenge"));
  if (challengeLens) {
    const c = qgGetActiveLessonContent(challengeLens.lessonId).quranChallenge;
    const cEn = QG_LESSON_CONTENT[challengeLens.lessonId].quranChallenge;
    return {
      arabic: c.arabic,
      words: [],
      translation: c.translation,
      noMalay: ms && c.translation === cEn.translation,
      sourceLabel: "",
      labelRecord: challengeLens.records.find((r) => r.kind === "challenge")
    };
  }
  // A choice Notice is the only place this text is shown; the lesson shows
  // it without a translation.
  const choiceRec = lens.records.find((r) => r.kind === "choice");
  return {
    arabic: qgGetActiveLessonContent(lens.lessonId).noticeInteraction.promptAr,
    words: [],
    translation: "",
    noTranslation: true,
    sourceLabel: "",
    labelRecord: choiceRec
  };
}

function qxSearchHaystack(p) {
  const parts = [p.id, p.ref, p.surahEn, p.surahAr, `surah ${p.surah}`, p.arabic];
  const display = qxPassageDisplay(p, p.lenses[0]);
  parts.push(display.translation);
  for (const lens of p.lenses) {
    parts.push(lens.lessonId, lens.info.lesson.titleEn, lens.info.lesson.titleMs || "", lens.info.lesson.titleAr || "", qxFocusTerm(lens.lessonId));
  }
  return qcFold(parts.join(" \u0001 "));
}

/* ---------------------------------------------------------------------- */
/* Discover (#/quran)                                                      */
/* ---------------------------------------------------------------------- */

function qxPassagesInPart(partId) {
  return qxPassages().filter((p) => p.lenses.some((l) => l.info.part.id === partId));
}

function qxFilteredPassages() {
  const q = qcFold(qxState.q);
  return qxPassages().filter((p) => {
    if (qxState.part && !p.lenses.some((l) => String(l.info.part.id) === qxState.part)) return false;
    if (qxState.topic && !p.lenses.some((l) => l.lessonId === qxState.topic)) return false;
    if (q && !qxSearchHaystack(p).includes(q)) return false;
    return true;
  });
}

/** The lens a Discover card opens with: the chosen topic, else the first
 *  lesson in the chosen Part, else the passage's first lesson. */
function qxCardLens(p) {
  if (qxState.topic && p.lenses.some((l) => l.lessonId === qxState.topic)) return qxState.topic;
  if (qxState.part) {
    const l = p.lenses.find((x) => String(x.info.part.id) === qxState.part);
    if (l) return l.lessonId;
  }
  return p.lenses[0].lessonId;
}

function qxPassageCard(p) {
  const lensId = qxCardLens(p);
  const lens = p.lenses.find((l) => l.lessonId === lensId);
  const display = qxPassageDisplay(p, lens);
  const focusTerms = [...new Set(p.lenses.map((l) => qxFocusTerm(l.lessonId)).filter(Boolean))];
  const shownTerms = focusTerms.slice(0, 3);
  const explained = qxExplainedWordIds(p).size;
  const words = qxPassageWords(p).length;
  const questions = qxQuestionCount(p);
  const facts = [];
  if (words) facts.push(qxT("cardWordsExplained", "{n} of {total} words explained", { n: explained, total: words }));
  if (questions) facts.push(questions === 1 ? qxT("cardOneQuestion", "1 question") : qxT("cardQuestions", "{n} questions", { n: questions }));
  return `
    <a class="qx-card" href="${qxExampleHref(p, lensId)}" data-passage-id="${p.id}">
      <span class="qx-card-ref">
        <span class="qx-card-ref-en">${qxEsc(p.surahEn)} ${qxEsc(p.ref)}</span>
        <span class="qx-card-ref-ar ar" dir="rtl" lang="ar">${qxEsc(p.surahAr)}</span>
      </span>
      <span class="qx-card-arabic" dir="rtl" lang="ar">${display.arabic}</span>
      <span class="qx-card-meta">
        <span>${qxEsc(p.lenses.length === 1 ? qxT("seenInOne", "Seen in 1 lesson") : qxT("seenInN", "Seen in {n} lessons", { n: p.lenses.length }))}</span>
        ${shownTerms.length ? `<span class="qx-card-terms">${shownTerms.map((t) => `<span class="qx-term ar" dir="rtl" lang="ar">${qxEsc(t)}</span>`).join("")}${focusTerms.length > shownTerms.length ? `<span class="qx-term-more">+${focusTerms.length - shownTerms.length}</span>` : ""}</span>` : ""}
      </span>
      ${facts.length ? `<span class="qx-card-facts">${facts.map((f) => `<span>${qxEsc(f)}</span>`).join("")}</span>` : ""}
      <span class="qx-card-cta">${qxEsc(qxT("explore", "Explore"))} →</span>
    </a>`;
}

function qxResultsHtml() {
  const list = qxFilteredPassages();
  const total = qxPassages().length;
  const bits = [];
  if (qxState.part) {
    const part = QG_CURRICULUM.parts.find((x) => String(x.id) === qxState.part);
    if (part) bits.push(`${qxT("partN", "Part {n}", { n: part.id })} — ${qgLocalizedPartTitle(part)}`);
  }
  if (qxState.topic) {
    const info = qcLessonInfo(qxState.topic);
    if (info) bits.push(`${qxT("lessonN", "Lesson {id}", { id: info.lesson.id })} — ${qxFocusTerm(qxState.topic)}`);
  }
  if (qxState.q) bits.push(`“${qxState.q}”`);
  const heading = `
    <div class="qx-results-head">
      <h2 class="qx-section-title">${qxEsc(qxT("passages", "Passages"))}${bits.length ? ` <span class="qx-results-filter">· ${bits.map(qxEsc).join(" · ")}</span>` : ""}</h2>
      <span class="qx-results-count" id="qx-count">${qxEsc(qxT("countOf", "{n} of {total}", { n: list.length, total }))}</span>
      ${qxState.part || qxState.topic || qxState.q ? `<button type="button" class="btn btn-tertiary btn-sm" data-action="qx-clear">${qxEsc(qxT("clear", "Show all passages"))}</button>` : ""}
    </div>`;
  if (!list.length) return heading + `<p class="qx-empty">${qxEsc(qxT("noResults", "No passages match. Try another word, reference or lesson."))}</p>`;
  return heading + `<div class="qx-grid">${list.map(qxPassageCard).join("")}</div>`;
}

function qxPartCardsHtml() {
  return QG_CURRICULUM.parts.map((part) => {
    const n = qxPassagesInPart(part.id).length;
    const active = qxState.part === String(part.id);
    return `
      <button type="button" class="qx-part${active ? " is-active" : ""}" data-action="qx-part" data-part="${part.id}" aria-pressed="${active}"${n ? "" : " disabled"}>
        <span class="qx-part-num">${String(part.id).padStart(2, "0")}</span>
        <span class="qx-part-title">${qxEsc(qgLocalizedPartTitle(part))}</span>
        <span class="qx-part-ar ar" dir="rtl" lang="ar">${qxEsc(part.titleAr)}</span>
        <span class="qx-part-count">${qxEsc(n === 1 ? qxT("onePassage", "1 passage") : qxT("nPassages", "{n} passages", { n }))}</span>
      </button>`;
  }).join("");
}

function qxTopicsHtml() {
  const used = new Set();
  qxPassages().forEach((p) => p.lenses.forEach((l) => used.add(l.lessonId)));
  const rows = QG_CURRICULUM.parts.map((part) => {
    if (qxState.part && String(part.id) !== qxState.part) return "";
    const lessons = part.lessons.filter((l) => used.has(l.id));
    if (!lessons.length) return "";
    const chips = lessons.map((l) => {
      const active = qxState.topic === l.id;
      const term = qxFocusTerm(l.id);
      return `<button type="button" class="qx-topic${active ? " is-active" : ""}" data-action="qx-topic" data-lesson="${l.id}" aria-pressed="${active}" title="${qxEsc(qxT("lessonN", "Lesson {id}", { id: l.id }) + " — " + qgLocalizedLessonTitle(l))}">
        <span class="qx-topic-ar ar" dir="rtl" lang="ar">${qxEsc(term || l.titleAr)}</span><span class="qx-topic-id">${l.id}</span></button>`;
    }).join("");
    return `<div class="qx-topic-row"><span class="qx-topic-part">${qxEsc(qxT("partN", "Part {n}", { n: part.id }))}</span><div class="qx-topic-chips">${chips}</div></div>`;
  }).join("");
  return rows;
}

function renderQuranDiscoverPage() {
  qxState.current = null;
  const total = qxPassages().length;
  return `
    <div class="qx-page">
      <header class="page-header">
        <span class="eyebrow">${qxEsc(qxT("eyebrow", "Qur'an"))}</span>
        <h1>${qxEsc(qxT("title", "Qur'anic Examples"))}</h1>
        <p>${qxEsc(qxT("intro", "See the grammar you are learning at work in the Qur'an. Each of the {n} passages below is used in the lessons; open one to explore it through the lessons that teach it.", { n: total }))}</p>
      </header>

      <div class="qx-search">
        <label for="qx-search-input">${qxEsc(qxT("searchLabel", "Search passages"))}</label>
        <input id="qx-search-input" type="search" autocomplete="off" data-action="qx-search" value="${qxEsc(qxState.q)}" placeholder="${qxEsc(qxT("searchPlaceholder", "Arabic, surah, reference, lesson or grammar term"))}">
        <p class="qx-hint">${qxEsc(qxT("searchHint", "Arabic matching ignores vowel marks. The text shown is never changed."))}</p>
      </div>

      <section class="qx-browse" aria-labelledby="qx-browse-part">
        <h2 class="qx-section-title" id="qx-browse-part">${qxEsc(qxT("browseByPart", "Browse by Part"))}</h2>
        <div class="qx-parts">${qxPartCardsHtml()}</div>
      </section>

      <section class="qx-browse" aria-labelledby="qx-browse-topic">
        <h2 class="qx-section-title" id="qx-browse-topic">${qxEsc(qxT("browseByTopic", "Browse by grammatical topic"))}</h2>
        <p class="qx-hint">${qxEsc(qxT("topicHint", "Each topic is the grammatical focus of one lesson."))}</p>
        <div class="qx-topics">${qxTopicsHtml()}</div>
      </section>

      <section class="qx-results" id="qx-results" aria-live="polite">${qxResultsHtml()}</section>

      <p class="qx-review-link"><a href="#/quran/review">${qxEsc(qxT("reviewerLink", "Reviewer view: verification details for every Qur'anic display"))} →</a></p>
    </div>`;
}

/* ---------------------------------------------------------------------- */
/* Example page (#/quran/example/<T-id>)                                   */
/* ---------------------------------------------------------------------- */

function qxScreenName(screen) {
  if (screen === "connection") return qxT("screenConnection", "Qur'an Connection");
  if (screen === "notice") return qxT("screenNotice", "Notice");
  return qxT("screenChallenge", "Qur'an Challenge");
}

function qxAttribution(lessonId, screen) {
  return `${qxT("fromLesson", "From Lesson {id}", { id: lessonId })} · ${qxScreenName(screen)}`;
}

function qxLensBar(p, lens) {
  const label = qxEsc(p.lenses.length === 1 ? qxT("lensOne", "Taught in this lesson") : qxT("lensMany", "Seen in {n} lessons. Choose a lesson to learn this passage through:", { n: p.lenses.length }));
  const chips = p.lenses.map((l) => {
    const active = l.lessonId === lens.lessonId;
    return `<button type="button" class="qx-lens${active ? " is-active" : ""}" data-action="qx-lens" data-lesson="${l.lessonId}" aria-pressed="${active}">
      <span class="qx-lens-id">${qxEsc(qxT("lessonN", "Lesson {id}", { id: l.lessonId }))}</span>
      <span class="qx-lens-term ar" dir="rtl" lang="ar">${qxEsc(qxFocusTerm(l.lessonId))}</span></button>`;
  }).join("");
  const options = p.lenses.map((l) =>
    `<option value="${l.lessonId}"${l.lessonId === lens.lessonId ? " selected" : ""}>${qxEsc(qxT("lessonN", "Lesson {id}", { id: l.lessonId }))} — ${qxEsc(qxFocusTerm(l.lessonId))}</option>`).join("");
  return `
    <div class="qx-lensbar${p.lenses.length === 1 ? " is-single" : ""}">
      <p class="qx-lensbar-label" id="qx-lens-label">${label}</p>
      <div class="qx-lens-chips" role="group" aria-labelledby="qx-lens-label">${chips}</div>
      ${p.lenses.length > 1 ? `<div class="qx-lens-select"><select data-action="qx-lens-select" aria-labelledby="qx-lens-label">${options}</select></div>` : ""}
    </div>`;
}

/** Explore-mode word button. State: explained in this lens, explained only
 *  in another lens, or not yet prepared. */
function qxWordState(p, lens, lensNotes, wordId) {
  if (qgVerifiedWordAnalysis(wordId) || (lensNotes[wordId] && lensNotes[wordId].length)) return "explained";
  const others = p.lenses.filter((l) => l !== lens && qxLensNotes(l, QG_LESSON_CONTENT[l.lessonId])[wordId]);
  return others.length ? "elsewhere" : "pending";
}

function qxVerifiedAnalysisHtml(a, words) {
  const lang = qgGetLanguage();
  const text = (field) => field ? [field.ar ? `<span class="ar" dir="rtl" lang="ar">${qxEsc(field.ar)}</span>` : "", field[lang] ? qxEsc(field[lang]) : ""].filter(Boolean).join(" — ") : "";
  const wordText = (id) => { const w = words.find((x) => x.id === id); return w ? `<span class="ar" dir="rtl" lang="ar">${qxEsc(w.text)}</span>` : ""; };
  const rows = [
    ["fieldCategory", "Category", text(a.category)],
    ["fieldRole", "Grammatical role", text(a.role)],
    ["fieldIrab", "I'rab", text(a.irab)],
    ["fieldSign", "Grammatical sign (علامة)", text(a.sign)],
    ["fieldAmil", "Governing factor (عامل)", [text(a.amil), a.amil && a.amil.wordId ? wordText(a.amil.wordId) : ""].filter(Boolean).join(" · ")],
    ["fieldRelations", "Related words", (a.relations || []).map((r) => [text(r.type), wordText(r.wordId)].filter(Boolean).join(": ")).filter(Boolean).join("<br>")],
    ["fieldWhy", "Why it has this state", text(a.why)]
  ].filter((r) => r[2]);
  return `
    <div class="qx-verified">
      <span class="qx-verified-badge">${qxEsc(qxT("verifiedBadge", "Teacher-verified analysis"))}</span>
      <dl class="qx-verified-fields">${rows.map(([k, en, v]) => `<dt>${qxEsc(qxT(k, en))}</dt><dd>${v}</dd>`).join("")}</dl>
    </div>`;
}

/* ---------------------------------------------------------------------- */
/* Spoiler protection                                                      */
/* ---------------------------------------------------------------------- */
/* A lesson note (or the lesson's "what it points out" text) is collapsed
   behind "View lesson explanation" when it would give away the answer to a
   question in the same lesson on this page, until that question is
   answered. The rule only compares text; nothing is rewritten:
   - a targeted tap-a-word question: every note ON the correct word, and any
     note or notice that names the correct word;
   - a choice or Challenge question with an Arabic correct option: any note
     or notice containing that option's wording (a leading و/ف/ب/ك/ل is
     allowed, vowel marks are ignored).
   Yes/No and English-only options cannot be matched by text; they are used
   only through an explicit association (below).
   Both the English and the active-language text are checked.

   Owner decisions, 2026-12-07 (docs/content-audit/
   phase-2b-final-presentation-audit.md §3; Claude's review, not
   teacher-verified). Keys: "<lesson>:note:<wordId>:<screen>" or
   "<lesson>:notice". */
// Likely false positives: shown open by default.
const QX_SPOILER_SHOW = new Set(["1.6:note:112-3-w2:connection", "1.6:note:112-3-w4:connection"]);
// Possible spoilers: kept collapsible, provisional until owner/teacher review.
const QX_SPOILER_PROVISIONAL = new Set(["1.6:note:112-3-w3:connection", "1.6:note:112-3-w3:notice", "2.4:note:112-3-w3:notice", "4.8:notice", "4.16:note:110-2-w6:notice"]);
// Explicit question association: this text stays collapsed until these questions are answered.
const QX_SPOILER_ASSOCIATED = { "4.13:notice": ["4.13:challenge"] };

function qxTokens(text) {
  return qcFold(String(text == null ? "" : text).replace(/<[^>]*>/g, " ")).replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

function qxContainsTokens(hay, needle) {
  if (!needle) return false;
  const esc = needle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp("(^| )[وفبكل]?" + esc + "( |$)", "u").test(" " + hay + " ");
}

/** The questions of this lens that a note could give away. */
function qxSpoilerTargets(p, lens) {
  const content = qgGetActiveLessonContent(lens.lessonId);
  const records = lens.records.filter((r) => r.kind !== "example");
  return records.map((r, i) => {
    const data = r.kind === "challenge" ? content.quranChallenge : content.noticeInteraction;
    const t = { key: `${lens.lessonId}:${r.kind}`, record: r, data, number: i + 1, wordId: null, needle: "" };
    if (r.kind === "wordtap") {
      if (!data.correctWordId) return null; // every word is right: nothing to give away
      const w = qxPassageWords(p).find((x) => x.id === data.correctWordId);
      t.wordId = data.correctWordId;
      t.needle = w ? qxTokens(w.text) : "";
    } else {
      const o = data.options.find((x) => x.id === data.correctOptionId);
      const label = o ? (o.labelAr || o.labelEn || "") : "";
      // no Arabic wording to match: kept with an empty needle, for explicit associations only
      t.needle = /[؀-ۿ]/.test(label) ? qxTokens(label) : "";
    }
    return t;
  }).filter(Boolean);
}

/** Resolved = the learner has seen the answer here (a choice/Challenge was
 *  answered, or the right word was tapped). Lesson-context questions are
 *  answered in their lesson, so they never resolve on this page. */
function qxQuestionResolved(target) {
  if (QX_CONTEXT_DEPENDENT.has(target.record.id)) return false;
  const a = qxState.answers[target.key];
  if (!a) return false;
  return target.record.kind === "wordtap" ? a === target.data.correctWordId : true;
}

/** The first unresolved question this text (or this word's note) gives away, or null.
 *  spoilerKey: the text's key in the owner-decision lists above. */
function qxSpoiledQuestion(targets, texts, wordId, spoilerKey) {
  if (spoilerKey && QX_SPOILER_SHOW.has(spoilerKey)) return null;
  const associated = (spoilerKey && QX_SPOILER_ASSOCIATED[spoilerKey]) || [];
  const hays = texts.map(qxTokens);
  for (const t of targets) {
    const hit = associated.includes(t.key) || (wordId && t.wordId === wordId) || hays.some((h) => qxContainsTokens(h, t.needle));
    if (hit && !qxQuestionResolved(t)) return t;
  }
  return null;
}

function qxRevealKey(p, lens, part) {
  return `${p.id}:${lens.lessonId}:${part}`;
}

/** Wraps lesson text that would spoil a question behind a reveal button.
 *  The attribution line (passed separately) always stays visible. */
function qxRevealable(p, lens, part, spoiled, innerHtml) {
  if (!spoiled) return innerHtml;
  const key = qxRevealKey(p, lens, part);
  const open = !!qxState.revealed[key];
  return `
    <div class="qx-reveal${open ? " is-open" : ""}">
      <button type="button" class="qx-reveal-btn" data-action="qx-reveal" data-reveal="${qxEsc(key)}" aria-expanded="${open}">
        ${qxEsc(open ? qxT("hideExplanation", "Hide lesson explanation") : qxT("viewExplanation", "View lesson explanation"))}
      </button>
      <span class="qx-reveal-why">${qxEsc(qxT("spoilerWhy", "It gives the answer to Question {n} below. Try the question first if you like.", { n: spoiled.number }))}</span>
      ${open ? `<div class="qx-reveal-body">${innerHtml}</div>` : ""}
    </div>`;
}

function qxWordPanel(p, lens, lensNotes, words, selectedId) {
  if (!selectedId) {
    return `<div class="qx-word-panel is-empty" aria-live="polite"><p>${qxEsc(qxT("tapPrompt", "Tap a word to see what the lesson says about it."))}</p></div>`;
  }
  const word = words.find((w) => w.id === selectedId);
  if (!word) return "";
  const verified = qgVerifiedWordAnalysis(word.id);
  const notes = lensNotes[word.id] || [];
  let body = "";
  if (verified) body += qxVerifiedAnalysisHtml(verified, words);
  if (notes.length) {
    const targets = qxSpoilerTargets(p, lens);
    const enNotes = qxLensNotes(lens, QG_LESSON_CONTENT[lens.lessonId])[word.id] || [];
    body += notes.map((n, i) => {
      const en = enNotes[i] || {};
      const spoilerKey = `${lens.lessonId}:note:${word.id}:${n.screen}`;
      const spoiled = qxSpoiledQuestion(targets, [n.conceptLabel + " " + n.explanation, (en.conceptLabel || "") + " " + (en.explanation || "")], word.id, spoilerKey);
      const inner = `
        ${qxIsPlaceholderLabel(n.conceptLabel) ? "" : `<p class="qv-word-detail-concept">${n.conceptLabel}</p>`}
        <p class="qv-word-detail-explanation">${n.explanation}</p>`;
      return `
      <div class="qx-note${spoiled ? " is-spoiler" : ""}" data-qx-spoiler-key="${spoilerKey}"${QX_SPOILER_PROVISIONAL.has(spoilerKey) ? ' data-qx-provisional="1"' : ""}>
        ${qxRevealable(p, lens, `note:${word.id}:${n.screen}`, spoiled, inner)}
        <p class="qx-note-source">${qxEsc(qxAttribution(lens.lessonId, n.screen))}</p>
      </div>`;
    }).join("");
  }
  if (!verified && !notes.length) {
    const others = p.lenses.filter((l) => l !== lens && qxLensNotes(l, QG_LESSON_CONTENT[l.lessonId])[word.id]);
    if (others.length) {
      body += `
        <p class="qx-panel-msg">${qxEsc(qxT("notInThisLesson", "Lesson {id} does not explain this word. It is explained in:", { id: lens.lessonId }))}</p>
        <div class="qx-panel-switch">${others.map((l) => `<button type="button" class="btn btn-secondary btn-sm" data-action="qx-lens" data-lesson="${l.lessonId}" data-keep-word="1">${qxEsc(qxT("lessonN", "Lesson {id}", { id: l.lessonId }))} — <span class="ar" dir="rtl" lang="ar">${qxEsc(qxFocusTerm(l.lessonId))}</span></button>`).join("")}</div>`;
    } else {
      body += `<p class="qx-panel-msg qx-pending-msg">${qxEsc(qxT("analysisPreparing", "Grammatical analysis is being prepared."))}</p>`;
    }
  }
  const disclaimer = notes.length
    ? `<p class="qx-panel-disclaimer">${qxEsc(qxT("notesDisclaimer", "Lesson notes are shown exactly as written in the lesson. They are not a separate, teacher-verified analysis."))}</p>`
    : "";
  return `
    <div class="qx-word-panel qv-word-detail" role="region" aria-live="polite" aria-label="${qxEsc(qxT("wordPanelLabel", "Word notes"))}">
      <p class="qv-word-detail-ar ar-display" dir="rtl" lang="ar">${word.text}</p>
      ${body}
      ${disclaimer}
    </div>`;
}

function qxPassageSection(p, lens, display, lensNotes) {
  const view = qxViewState(p);
  const hasWords = display.words.length > 0;
  const mode = hasWords ? view.mode : "read";
  const toggle = hasWords ? `
    <div class="qv-mode-toggle" role="group" aria-label="${qxEsc(qgT("quranRender.modeToggleAriaLabel", "Verse display mode"))}">
      <button type="button" class="qv-mode-btn${mode === "read" ? " is-active" : ""}" data-action="qx-mode" data-mode="read" aria-pressed="${mode === "read"}">${qxEsc(qgT("quranRender.modeReadButton", "Read"))}</button>
      <button type="button" class="qv-mode-btn${mode === "explore" ? " is-active" : ""}" data-action="qx-mode" data-mode="explore" aria-pressed="${mode === "explore"}">${qxEsc(qgT("quranRender.modeExploreButton", "Explore"))}</button>
    </div>` : "";

  let arabicHtml;
  let exploreExtras = "";
  if (mode === "explore") {
    arabicHtml = display.words.map((w) => {
      const state = qxWordState(p, lens, lensNotes, w.id);
      const selected = view.selected === w.id;
      const stateText = state === "explained" ? qxT("stateExplained", "explained in this lesson") : state === "elsewhere" ? qxT("stateElsewhere", "explained in another lesson") : qxT("statePending", "analysis being prepared");
      return `<button type="button" class="qv-word qx-word is-${state}${selected ? " is-selected" : ""}" data-action="qx-word" data-word-id="${w.id}" aria-pressed="${selected}" aria-label="${qxEsc(w.text)} — ${qxEsc(stateText)}">${w.text}</button>`;
    }).join(" ");
    exploreExtras = `
      <ul class="qx-legend" aria-label="${qxEsc(qxT("legendLabel", "Word key"))}">
        <li><span class="qx-swatch is-explained" aria-hidden="true"></span>${qxEsc(qxT("legendExplained", "Explained in this lesson"))}</li>
        <li><span class="qx-swatch is-elsewhere" aria-hidden="true"></span>${qxEsc(qxT("legendElsewhere", "Explained in another lesson"))}</li>
        <li><span class="qx-swatch is-pending" aria-hidden="true"></span>${qxEsc(qxT("legendPending", "Grammatical analysis is being prepared"))}</li>
      </ul>`;
  } else {
    arabicHtml = `<span class="qv-static">${display.arabic}</span>`;
  }

  let translationHtml = "";
  if (display.noTranslation) {
    translationHtml = `<p class="qx-translation-note">${qxEsc(qxT("noTranslation", "The lesson shows this passage without a translation."))}</p>`;
  } else if (display.translation) {
    translationHtml = `<p class="qv-translation">&ldquo;${display.translation}&rdquo;</p>`;
    if (display.noMalay) translationHtml += `<p class="qx-translation-note">${qxEsc(qxT("noMalay", "No Malay translation is available for this passage yet; the English translation is shown."))}</p>`;
  }

  const helper = mode === "explore"
    ? `<p class="qv-helper">${qxEsc(qxT("exploreHelper", "Tap a word. Words underlined in gold are explained in the lesson you chose."))}</p>`
    : hasWords ? `<p class="qv-helper">${qxEsc(qxT("readHelper", "Choose Explore to tap individual words."))}</p>` : "";

  const panel = mode === "explore" ? qxWordPanel(p, lens, lensNotes, display.words, view.selected) : "";

  return `
    <section class="qx-section" id="qx-sec-passage" aria-labelledby="qx-h-passage">
      <h2 class="qx-section-title" id="qx-h-passage">${qxEsc(qxT("secPassage", "The passage"))}</h2>
      <div class="quran-verse qx-verse" data-qx-passage="${p.id}">
        <div class="qv-header">
          <span class="qv-ref">${qxEsc(p.surahEn)} &middot; ${qxEsc(p.ref)}</span>
          ${qxExcerptLabelHtml(display.labelRecord, mode)}
          ${display.sourceLabel ? `<span class="qv-source-label">${display.sourceLabel}</span>` : ""}
        </div>
        <div class="qv-body${panel ? " has-detail" : ""}">
          <div class="qv-arabic-wrap">
            ${toggle}
            <p class="qv-arabic ar-display" dir="rtl" lang="ar">${arabicHtml}</p>
            ${helper}
            ${exploreExtras}
            ${translationHtml}
          </div>
          ${panel}
        </div>
      </div>
    </section>`;
}

function qxFocusSection(p, lens) {
  const content = qgGetActiveLessonContent(lens.lessonId);
  const info = lens.info;
  const term = qxFocusTerm(lens.lessonId);
  const hasExample = lens.records.some((r) => r.kind === "example");
  const notice = hasExample && content.quranExample ? content.quranExample.notice : "";
  const noticeEn = hasExample && QG_LESSON_CONTENT[lens.lessonId].quranExample ? QG_LESSON_CONTENT[lens.lessonId].quranExample.notice : "";
  const noticeKey = `${lens.lessonId}:notice`;
  const spoiled = notice ? qxSpoiledQuestion(qxSpoilerTargets(p, lens), [notice, noticeEn], null, noticeKey) : null;
  return `
    <section class="qx-section" id="qx-sec-focus" aria-labelledby="qx-h-focus">
      <h2 class="qx-section-title" id="qx-h-focus">${qxEsc(qxT("secFocus", "Grammatical focus"))}</h2>
      <div class="qx-focus">
        ${term ? `<p class="qx-focus-term ar" dir="rtl" lang="ar">${qxEsc(term)}</p>` : ""}
        <p class="qx-focus-lesson">${qxEsc(qxT("partN", "Part {n}", { n: info.part.id }))} · ${qxEsc(qgLocalizedPartTitle(info.part))}<br>
          <strong>${qxEsc(qxT("lessonN", "Lesson {id}", { id: info.lesson.id }))} — ${qxEsc(qgLocalizedLessonTitle(info.lesson))}</strong></p>
        ${notice ? `
          <div class="qx-focus-notice${spoiled ? " is-spoiler" : ""}" data-qx-spoiler-key="${noticeKey}"${QX_SPOILER_PROVISIONAL.has(noticeKey) ? ' data-qx-provisional="1"' : ""}>
            <p class="qx-focus-notice-label">${qxEsc(qxT("lessonPointsOut", "What the lesson points out"))}</p>
            ${qxRevealable(p, lens, "notice", spoiled, `<p class="ar-mixed">${notice}</p>`)}
            <p class="qx-note-source">${qxEsc(qxAttribution(lens.lessonId, "connection"))}</p>
          </div>` : `<p class="qx-hint">${qxEsc(qxT("noNotice", "In this lesson the passage is used for a question, below."))}</p>`}
      </div>
    </section>`;
}

function qxOptionButtons(options, correctId, answered, key) {
  return options.map((opt) => {
    let cls = "";
    if (answered) {
      if (opt.id === correctId) cls = "is-correct";
      else if (answered === opt.id) cls = "is-incorrect";
    }
    const label = opt.labelAr
      ? `<span class="answer-option-ar ar">${opt.labelAr}</span>`
      : `<span class="answer-option-en">${opt.labelEn}</span>`;
    return `<button type="button" class="answer-option ${cls}" data-action="qx-answer" data-key="${key}" data-option-id="${opt.id}" ${answered ? "disabled" : ""}>${label}</button>`;
  }).join("");
}

function qxQuestionCard(p, lens, record, index, total, display) {
  const content = qgGetActiveLessonContent(lens.lessonId);
  const key = `${lens.lessonId}:${record.kind}`;
  const screen = record.kind === "challenge" ? "challenge" : "notice";
  const data = record.kind === "challenge" ? content.quranChallenge : content.noticeInteraction;
  const head = `
    <p class="qx-q-head">
      <span>${qxEsc(qxT("questionNofM", "Question {n} of {m}", { n: index + 1, m: total }))}</span>
      <span class="qx-note-source">${qxEsc(qxAttribution(lens.lessonId, screen))}</span>
    </p>`;

  if (QX_CONTEXT_DEPENDENT.has(record.id)) {
    return `
      <article class="qx-question is-context">
        ${head}
        <p class="lesson-step-lead">${data.question}</p>
        <p class="qx-context-msg">${qxEsc(qxT("contextDependent", "This question builds on earlier steps of Lesson {id}, so it is answered inside the lesson.", { id: lens.lessonId }))}</p>
        <a class="btn btn-secondary btn-sm" href="${lens.info.href}" data-qx-return="1">${qxEsc(qxT("answerInLesson", "Answer it in Lesson {id}", { id: lens.lessonId }))} →</a>
      </article>`;
  }

  const answered = qxState.answers[key] || null;
  let interaction = "";
  let feedback = "";
  if (record.kind === "wordtap") {
    const targeted = !!data.correctWordId;
    interaction = `
      <p class="qv-arabic ar-display qx-q-words" dir="rtl" lang="ar">${display.words.map((w) => {
        const cls = answered === w.id ? (targeted ? (w.id === data.correctWordId ? " is-correct" : " is-incorrect") : " is-selected") : "";
        return `<button type="button" class="qv-word qx-q-word${cls}" data-action="qx-answer" data-key="${key}" data-option-id="${w.id}" aria-pressed="${answered === w.id}">${w.text}</button>`;
      }).join(" ")}</p>`;
    if (answered) feedback = targeted ? renderAnswerFeedback(answered === data.correctWordId, data.correctFeedback, data.incorrectFeedback) : renderAnswerFeedback(true, data.correctFeedback, data.correctFeedback);
  } else {
    const opts = qxOptionButtons(data.options, data.correctOptionId, answered, key);
    interaction = `<div class="answer-options${record.kind === "challenge" ? " answer-options-row" : ""}">${opts}</div>`;
    if (answered) {
      feedback = record.kind === "challenge"
        ? renderAnswerFeedback(answered === data.correctOptionId, data.explanation, data.explanation)
        : renderAnswerFeedback(answered === data.correctOptionId, data.correctFeedback, data.incorrectFeedback);
    }
  }
  const tryAgain = answered ? `<button type="button" class="btn btn-tertiary btn-sm qx-retry" data-action="qx-retry" data-key="${key}">${qxEsc(qxT("tryAgain", "Try again"))}</button>` : "";
  return `
    <article class="qx-question" data-question-key="${key}">
      ${head}
      ${data.promptContext && record.kind !== "challenge" ? `<p class="notice-context">${data.promptContext}</p>` : ""}
      <p class="lesson-step-lead">${data.question}</p>
      ${interaction}
      ${feedback}
      ${tryAgain}
    </article>`;
}

function qxApplySection(p, lens, display) {
  const records = lens.records.filter((r) => r.kind !== "example");
  const body = records.length
    ? records.map((r, i) => qxQuestionCard(p, lens, r, i, records.length, display)).join("")
    : `<p class="qx-hint">${qxEsc(qxT("noQuestions", "Lesson {id} has no question on this passage. Another lesson may have one: choose it above.", { id: lens.lessonId }))}</p>`;
  return `
    <section class="qx-section qx-apply" id="qx-sec-apply" aria-labelledby="qx-h-apply">
      <h2 class="qx-section-title" id="qx-h-apply">${qxEsc(qxT("secApply", "Apply what you learned"))}</h2>
      <p class="qx-hint">${qxEsc(qxT("applyHint", "These are the lesson's own questions. Answers here are not saved and do not affect your lesson progress."))}</p>
      ${body}
    </section>`;
}

function qxContinueSection(p, lens) {
  const list = qxPassages();
  const i = list.indexOf(p);
  const prev = i > 0 ? list[i - 1] : null;
  const next = i < list.length - 1 ? list[i + 1] : null;
  const others = p.lenses.filter((l) => l !== lens);
  return `
    <section class="qx-section" id="qx-sec-continue" aria-labelledby="qx-h-continue">
      <h2 class="qx-section-title" id="qx-h-continue">${qxEsc(qxT("secContinue", "Continue learning"))}</h2>
      <div class="qx-continue">
        <a class="btn btn-primary" href="${lens.info.href}" data-qx-return="1">${qxEsc(qxT("openLesson", "Open Lesson {id}", { id: lens.lessonId }))} →</a>
        <span class="qx-hint">${qxEsc(qgLocalizedLessonTitle(lens.info.lesson))}</span>
      </div>
      ${others.length ? `
        <p class="qx-others-label">${qxEsc(qxT("otherLessons", "Other lessons that use this passage"))}</p>
        <ul class="qx-others">${others.map((l) => `
          <li>
            <button type="button" class="qx-link-btn" data-action="qx-lens" data-lesson="${l.lessonId}">${qxEsc(qxT("lessonN", "Lesson {id}", { id: l.lessonId }))} — ${qxEsc(qgLocalizedLessonTitle(l.info.lesson))}</button>
            <a class="qx-lesson-open" href="${l.info.href}" data-qx-return="1">${qxEsc(qxT("openLessonShort", "Open lesson"))} →</a>
          </li>`).join("")}</ul>` : ""}
      <nav class="qx-prevnext" aria-label="${qxEsc(qxT("prevNextLabel", "Other passages"))}">
        ${prev ? `<a href="${qxExampleHref(prev)}" class="qx-prev">‹ ${qxEsc(qxT("prevPassage", "Previous passage"))}<span>${qxEsc(prev.surahEn)} ${qxEsc(prev.ref)}</span></a>` : "<span></span>"}
        ${next ? `<a href="${qxExampleHref(next)}" class="qx-next">${qxEsc(qxT("nextPassage", "Next passage"))} ›<span>${qxEsc(next.surahEn)} ${qxEsc(next.ref)}</span></a>` : "<span></span>"}
      </nav>
    </section>`;
}

function renderQuranExamplePage(passageId, lessonId) {
  const p = qxGetPassage(passageId);
  if (!p) return renderNotFoundPage();
  if (lessonId && p.lenses.some((l) => l.lessonId === lessonId)) qxState.lens[p.id] = lessonId;
  qxState.current = { passageId: p.id };
  const lens = qxActiveLens(p);
  const content = qgGetActiveLessonContent(lens.lessonId);
  const lensNotes = qxLensNotes(lens, content);
  const display = qxPassageDisplay(p, lens);
  const view = qxViewState(p);
  if (view.selected && !display.words.some((w) => w.id === view.selected)) view.selected = null;
  const anchor = (id, key, en) => `<button type="button" class="qx-anchor" data-action="qx-anchor" data-target="${id}">${qxEsc(qxT(key, en))}</button>`;
  return `
    <div class="qx-page qx-example" data-passage-id="${p.id}" data-lens="${lens.lessonId}">
      <a class="back-link" href="#/quran">${QG_ICON_ARROW_LEFT} ${qxEsc(qxT("backToExamples", "Qur'anic Examples"))}</a>
      <header class="qx-example-head">
        <span class="eyebrow">${qxEsc(qxT("eyebrow", "Qur'an"))}</span>
        <h1><span>${qxEsc(p.surahEn)} ${qxEsc(p.ref)}</span> <span class="qx-head-ar ar" dir="rtl" lang="ar">${qxEsc(p.surahAr)}</span></h1>
        <nav class="qx-anchors" aria-label="${qxEsc(qxT("sectionsLabel", "Sections on this page"))}">
          ${anchor("qx-sec-passage", "secPassage", "The passage")}
          ${anchor("qx-sec-focus", "secFocus", "Grammatical focus")}
          ${anchor("qx-sec-apply", "secApply", "Apply what you learned")}
          ${anchor("qx-sec-continue", "secContinue", "Continue learning")}
        </nav>
      </header>
      ${qxLensBar(p, lens)}
      ${qxPassageSection(p, lens, display, lensNotes)}
      ${qxFocusSection(p, lens)}
      ${qxApplySection(p, lens, display)}
      ${qxContinueSection(p, lens)}
    </div>`;
}

function qxExampleTitle(passageId) {
  const p = qxGetPassage(passageId);
  return p ? `${p.surahEn} ${p.ref} · ${qxT("title", "Qur'anic Examples")}` : qgT("router.notFoundFallbackTitle", "Not found");
}

/* ---------------------------------------------------------------------- */
/* Interaction (only while a Qur'anic Examples page is mounted)            */
/* ---------------------------------------------------------------------- */

function qxRerenderExample() {
  const mount = document.getElementById("page-content");
  if (!mount || !qxState.current) return;
  const p = qxGetPassage(qxState.current.passageId);
  const y = window.scrollY;
  // Remember the focused control so keyboard users keep their place.
  let focusSelector = null;
  const active = document.activeElement;
  if (active && active.getAttribute && active.getAttribute("data-action")) {
    focusSelector = `[data-action="${active.getAttribute("data-action")}"]`;
    for (const attr of ["data-word-id", "data-option-id", "data-lesson", "data-mode", "data-key"]) {
      if (active.hasAttribute(attr)) focusSelector += `[${attr}="${active.getAttribute(attr)}"]`;
    }
  }
  mount.innerHTML = renderQuranExamplePage(p.id);
  qgIsolateArabicText(mount);
  window.scrollTo(0, y);
  // Keep the lesson choice in the address bar (no navigation, no reload).
  const href = qxExampleHref(p, qxActiveLens(p).lessonId);
  if (window.location.hash !== href) history.replaceState(null, "", href);
  if (focusSelector) {
    const el = mount.querySelector(focusSelector);
    if (el && !el.disabled) el.focus({ preventScroll: true });
  }
}

function qxRerenderDiscoverResults() {
  const mount = document.getElementById("qx-results");
  if (!mount) return;
  mount.innerHTML = qxResultsHtml();
  qgIsolateArabicText(mount);
}

function qxRerenderDiscover(focusSelector) {
  const mount = document.getElementById("page-content");
  if (!mount || !document.getElementById("qx-results")) return;
  const y = window.scrollY;
  mount.innerHTML = renderQuranDiscoverPage();
  qgIsolateArabicText(mount);
  window.scrollTo(0, y);
  if (focusSelector) { const el = mount.querySelector(focusSelector); if (el) el.focus({ preventScroll: true }); }
}

/* ---------------------------------------------------------------------- */
/* Return from a lesson to the Qur'anic example                            */
/* ---------------------------------------------------------------------- */
/* "Open lesson" links on an example page remember the example (in memory
   only). The lesson page then shows a "Back to the Qur'anic example" link
   above the lesson. The browser's Back button works as well. */

function qxReturnLinkHtml(hash) {
  const r = qxState.returnTo;
  if (!r || hash !== r.lessonHref) return "";
  return `<a class="back-link qx-return-link" href="${qxEsc(r.exampleHref)}">${QG_ICON_ARROW_LEFT} ${qxEsc(qxT("backToExample", "Back to the Qur'anic example: {ref}", { ref: r.label }))}</a>`;
}

/** Called by the router for every route: forget the return target once the
 *  learner goes somewhere other than that lesson or a Qur'anic example. */
function qxNoteRoute(hash) {
  const r = qxState.returnTo;
  if (r && hash !== r.lessonHref && !hash.startsWith("#/quran/example/")) qxState.returnTo = null;
}

document.addEventListener("click", (event) => {
  const link = event.target.closest && event.target.closest("a[data-qx-return]");
  if (!link || !qxState.current) return;
  const p = qxGetPassage(qxState.current.passageId);
  if (!p) return;
  qxState.returnTo = { exampleHref: qxExampleHref(p, qxActiveLens(p).lessonId), lessonHref: link.getAttribute("href"), label: `${p.surahEn} ${p.ref}` };
});

document.addEventListener("click", (event) => {
  const btn = event.target.closest && event.target.closest("[data-action^='qx-']");
  if (!btn) return;
  const action = btn.getAttribute("data-action");

  // Discover
  if (document.getElementById("qx-results")) {
    if (action === "qx-part") {
      const part = btn.getAttribute("data-part");
      qxState.part = qxState.part === part ? "" : part;
      if (qxState.topic && qxState.part) {
        const info = qcLessonInfo(qxState.topic);
        if (!info || String(info.part.id) !== qxState.part) qxState.topic = "";
      }
      qxRerenderDiscover(`[data-action="qx-part"][data-part="${part}"]`);
    } else if (action === "qx-topic") {
      const lesson = btn.getAttribute("data-lesson");
      qxState.topic = qxState.topic === lesson ? "" : lesson;
      qxRerenderDiscover(`[data-action="qx-topic"][data-lesson="${lesson}"]`);
    } else if (action === "qx-clear") {
      Object.assign(qxState, { part: "", topic: "", q: "" });
      qxRerenderDiscover("#qx-search-input");
    }
    return;
  }

  // Example page
  if (!qxState.current || !document.querySelector(".qx-example")) return;
  const p = qxGetPassage(qxState.current.passageId);
  if (!p) return;
  const view = qxViewState(p);
  if (action === "qx-anchor") {
    const target = document.getElementById(btn.getAttribute("data-target"));
    if (target) target.scrollIntoView({ block: "start", behavior: "smooth" });
    return;
  }
  if (action === "qx-mode") {
    view.mode = btn.getAttribute("data-mode") === "explore" ? "explore" : "read";
    if (view.mode === "read") view.selected = null;
  } else if (action === "qx-word") {
    const id = btn.getAttribute("data-word-id");
    view.selected = view.selected === id ? null : id;
  } else if (action === "qx-lens") {
    qxState.lens[p.id] = btn.getAttribute("data-lesson"); // the selected word stays selected across lenses
  } else if (action === "qx-answer") {
    qxState.answers[btn.getAttribute("data-key")] = btn.getAttribute("data-option-id");
  } else if (action === "qx-retry") {
    delete qxState.answers[btn.getAttribute("data-key")];
  } else if (action === "qx-reveal") {
    const key = btn.getAttribute("data-reveal");
    qxState.revealed[key] = !qxState.revealed[key];
  } else {
    return;
  }
  qxRerenderExample();
});

document.addEventListener("change", (event) => {
  const sel = event.target.closest && event.target.closest("[data-action='qx-lens-select']");
  if (!sel || !qxState.current) return;
  qxState.lens[qxState.current.passageId] = sel.value;
  qxRerenderExample();
  const again = document.querySelector("[data-action='qx-lens-select']");
  if (again) again.focus({ preventScroll: true });
});

document.addEventListener("input", (event) => {
  const input = event.target.closest && event.target.closest("[data-action='qx-search']");
  if (!input) return;
  qxState.q = input.value;
  qxRerenderDiscoverResults();
});
