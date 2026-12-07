/* ==========================================================================
   QURRA Grammar — Qur'anic Examples collection (Phase 2B, read-only)
   Reviewer view, at #/quran/review. The learner-facing pages (#/quran,
   #/quran/example/…) are in js/quranExamples.js.

   One page that lists every Qur'anic display record from the Phase 2A audit
   (QG_QURAN_COLLECTION_INDEX, 218 records) so a reviewer can check all of
   them in one place.

   - The Arabic and translations are NOT copied here. Each record reads them
     at runtime from the same source the app displays:
       Qur'an Connection / word-tap notice → verse store (QG_QURAN_VERSES)
       choice notice                         → noticeInteraction.promptAr
       Qur'an Challenge                      → quranChallenge.arabic
       Home page card                        → QG_HOME_QURAN_EXAMPLE
       stored only                           → verse store
   - Nothing is corrected or normalised here, and the app never verifies
     Qur'anic text itself. The verification shown (wording, reference) is the
     content owner's manual check against the Madinah Mushaf on 2026-12-07,
     recorded in the register; the passage-boundary classification is shown
     separately. Diacritic-insensitive matching is used only to find
     records in search; the displayed text is never altered.
   - Filter, search and view state live in memory only (no LocalStorage).
   ========================================================================== */

const QC_TOTAL = QG_QURAN_COLLECTION_INDEX.length;
const qcState = { part: "", lesson: "", surah: "", status: "", q: "", view: "list", reviewIndex: 0 };

/* ---------------------------------------------------------------------- */
/* Helpers                                                                 */
/* ---------------------------------------------------------------------- */

function qcT(key, fallbackEn, params) {
  return qgInterpolate(qgT(`quranCollection.${key}`, fallbackEn, params), params);
}

function qcEsc(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/** Search-only folding: removes Arabic vowel and Qur'anic marks, tatweel,
 *  and unifies alef forms. Used for matching, never for display. */
function qcFold(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[ؐ-ًؚ-ٰٟۖ-ۭـ]/g, "")
    .replace(/[آأإٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/\s+/g, " ")
    .trim();
}

function qcAnchorId(recordId) {
  return "qc-rec-" + recordId.replace(/[^a-zA-Z0-9]+/g, "-");
}

function qcLessonInfo(lessonId) {
  if (!lessonId) return null;
  for (const part of QG_CURRICULUM.parts) {
    const lesson = part.lessons.find((l) => l.id === lessonId);
    if (lesson) return { part, lesson, href: `#/lesson/${part.slug}/${lesson.number}` };
  }
  return null;
}

function qcWordsJoined(verseData) {
  if (!verseData || !Array.isArray(verseData.words)) return "";
  return verseData.words.slice().sort((a, b) => a.position - b.position).map((w) => w.text).join(" ");
}

/* ---------------------------------------------------------------------- */
/* Resolve one record from the app's own data                              */
/* ---------------------------------------------------------------------- */

const QC_STATIC = {}; // per-record values that do not depend on language (Arabic, groups)

function qcResolveArabic(entry) {
  if (QC_STATIC[entry.id]) return QC_STATIC[entry.id];
  const base = entry.lessonId ? QG_LESSON_CONTENT[entry.lessonId] : null;
  let arabic = "", explore = "", source = "", lessonField = "";
  if (entry.kind === "challenge") {
    arabic = base && base.quranChallenge ? base.quranChallenge.arabic : "";
    source = "challenge";
  } else if (entry.kind === "choice") {
    arabic = base && base.noticeInteraction ? base.noticeInteraction.promptAr : "";
    source = "choice";
  } else if (entry.kind === "home") {
    arabic = QG_HOME_QURAN_EXAMPLE.arabic;
    source = "home";
  } else {
    const v = qgGetQuranVerse(entry.ref);
    arabic = v ? v.verse.arabic : "";
    const words = qcWordsJoined(v);
    if (words && words !== arabic) explore = words;
    source = "store";
    if (entry.kind === "example" && base && base.quranExample && base.quranExample.arabic && base.quranExample.arabic !== arabic) {
      lessonField = base.quranExample.arabic;
    }
  }
  const groups = entry.textGroup.split(" + ");
  QC_STATIC[entry.id] = { arabic, explore, source, lessonField, readGroup: groups[0], exploreGroup: explore ? groups[1] : null };
  return QC_STATIC[entry.id];
}

/** Language-dependent parts: translation, lesson context. */
function qcResolve(entry) {
  const fixed = qcResolveArabic(entry);
  const ms = qgGetLanguage() === "ms";
  const active = entry.lessonId ? qgGetActiveLessonContent(entry.lessonId) : null;
  const base = entry.lessonId ? QG_LESSON_CONTENT[entry.lessonId] : null;
  let translation = "", translationNote = "", label = "", context = [];

  if (entry.kind === "challenge") {
    const q = active && active.quranChallenge;
    translation = q ? q.translation : "";
    if (ms && base && base.quranChallenge && translation === base.quranChallenge.translation) translationNote = "noMalay";
    if (q && q.question) context.push(["ctxQuestion", "Question on this screen", q.question]);
  } else if (entry.kind === "choice") {
    const n = active && active.noticeInteraction;
    translationNote = "none";
    if (n) {
      label = n.promptContext || "";
      if (n.question) context.push(["ctxQuestion", "Question on this screen", n.question]);
    }
  } else if (entry.kind === "home") {
    const h = qgGetHomeQuranExample();
    translation = h.translation;
    if (ms && translation === QG_HOME_QURAN_EXAMPLE.translation) translationNote = "noMalay";
  } else {
    const v = qgGetLocalizedQuranVerse(entry.ref);
    const vEn = qgGetQuranVerse(entry.ref);
    translation = v ? v.verse.translation : "";
    label = v && v.sourceLabel ? v.sourceLabel : "";
    if (ms && vEn && translation === vEn.verse.translation) translationNote = "noMalay";
    if (entry.kind === "example" && active && active.quranExample && active.quranExample.notice) {
      context.push(["ctxNotice", "What the lesson points out", active.quranExample.notice]);
    }
    if (entry.kind === "wordtap" && active && active.noticeInteraction) {
      const n = active.noticeInteraction;
      if (n.promptContext) context.push(["ctxPrompt", "Context line shown above the Arabic", n.promptContext]);
      if (n.question) context.push(["ctxQuestion", "Question on this screen", n.question]);
    }
  }
  const focus = active && active.concept && active.concept.termAr ? active.concept.termAr : "";
  return { ...fixed, translation, translationNote, label, context, focus, info: qcLessonInfo(entry.lessonId) };
}

/* ---------------------------------------------------------------------- */
/* Distinct texts (computed from the exact strings, never normalised)      */
/* ---------------------------------------------------------------------- */

function qcTextGroups() {
  const map = new Map(); // exact Arabic -> { id, text, members: [{entry, view}] }
  for (const entry of QG_QURAN_COLLECTION_INDEX) {
    const r = qcResolveArabic(entry);
    const add = (text, groupId, view) => {
      if (!map.has(text)) map.set(text, { id: groupId, text, members: [] });
      map.get(text).members.push({ entry, view });
    };
    add(r.arabic, r.readGroup, "read");
    if (r.explore) add(r.explore, r.exploreGroup, "explore");
  }
  return [...map.values()].sort((a, b) => a.id.localeCompare(b.id));
}

function qcSameTextIds(entry) {
  const r = qcResolveArabic(entry);
  return QG_QURAN_COLLECTION_INDEX.filter((other) => {
    if (other.id === entry.id) return false;
    const o = qcResolveArabic(other);
    return o.arabic === r.arabic || (r.explore && (o.arabic === r.explore || o.explore === r.explore)) || (o.explore && o.explore === r.arabic);
  }).map((o) => o.id);
}

/* ---------------------------------------------------------------------- */
/* Filtering                                                               */
/* ---------------------------------------------------------------------- */

function qcMatchesStatus(entry, status) {
  if (!status) return true;
  if (status === "wording") return entry.wording === "verified";
  if (status === "ref-verified") return entry.reference === "verified";
  if (status === "ref-unresolved") return entry.reference !== "verified";
  if (status === "attention") return !!entry.outstanding;
  if (status.startsWith("b:")) return entry.boundary === status.slice(2);
  return false;
}

/* ---------------------------------------------------------------------- */
/* Learner-facing excerpt label (used by lesson screens and the Home card) */
/* ---------------------------------------------------------------------- */

/** Returns the "Selected Qur'anic excerpt" chip when the text visible in the
 *  given view is classified as an intentional excerpt (or ayahs combined),
 *  or "" otherwise. kind: "example" | "notice" | "challenge" | "home".
 *  view: "read" (default) or "explore" — the Explore (tap-a-word) view can
 *  show a shorter word set than Read, with its own classification. */
function qgQuranExcerptLabelHtml(lessonId, kind, view) {
  const entry = QG_QURAN_COLLECTION_INDEX.find((e) =>
    kind === "home" ? e.kind === "home"
      : e.lessonId === lessonId && (kind === "notice" ? (e.kind === "wordtap" || e.kind === "choice") : e.kind === kind));
  if (!entry) return "";
  const boundary = view === "explore" && entry.boundaryExplore ? entry.boundaryExplore : entry.boundary;
  if (boundary !== "INTENTIONAL_PARTIAL_EXCERPT" && boundary !== "MULTIPLE_AYAHS_COMBINED") return "";
  return `<span class="qg-excerpt-label">${qgT("quranCollection.excerptLabel", "Selected Qur'anic excerpt")}</span>`;
}

/** The pair of labels for a QuranVerse display (Read and Explore views). */
function qgQuranExcerptLabelsByView(lessonId, kind) {
  return { read: qgQuranExcerptLabelHtml(lessonId, kind, "read"), explore: qgQuranExcerptLabelHtml(lessonId, kind, "explore") };
}

function qcHaystack(entry) {
  const r = qcResolve(entry);
  const info = r.info;
  return qcFold([
    entry.id, entry.ref, entry.surahEn, entry.surahAr, entry.surah ? `surah ${entry.surah}` : "",
    r.arabic, r.explore, r.translation, r.label, r.focus,
    entry.lessonId, info ? info.lesson.titleEn : "", info ? info.lesson.titleMs : ""
  ].join(" \u0001 "));
}

function qcFiltered() {
  const q = qcFold(qcState.q);
  return QG_QURAN_COLLECTION_INDEX.filter((e) => {
    if (qcState.part) {
      const info = qcLessonInfo(e.lessonId);
      if (!info || String(info.part.id) !== qcState.part) return false;
    }
    if (qcState.lesson && e.lessonId !== qcState.lesson) return false;
    if (qcState.surah) {
      if (qcState.surah === "none" ? e.surah != null : String(e.surah) !== qcState.surah) return false;
    }
    if (!qcMatchesStatus(e, qcState.status)) return false;
    if (q && !qcHaystack(e).includes(q)) return false;
    return true;
  });
}

/* ---------------------------------------------------------------------- */
/* Labels                                                                  */
/* ---------------------------------------------------------------------- */

const QC_KIND_LABELS = {
  example: ["kindExample", "Qur'an Connection"],
  wordtap: ["kindWordtap", "Notice · tap a word"],
  choice: ["kindChoice", "Notice · choice"],
  challenge: ["kindChallenge", "Qur'an Challenge"],
  home: ["kindHome", "Home page card"],
  store: ["kindStore", "Stored only — not displayed"]
};

const QC_AUDIT_LABELS = {
  UNVERIFIED: ["auditUnverified", "Unverified"],
  MISMATCH_REQUIRES_REVIEW: ["auditMismatch", "Text mismatch to review"],
  REFERENCE_UNCONFIRMED: ["auditRefUnconfirmed", "Reference unconfirmed"]
};

const QC_FLAG_LABELS = {
  LESSON_ARABIC_FIELD_DIFFERS_FROM_DISPLAYED_STORE_TEXT: ["flagLessonField", "The lesson's own Arabic field differs from the displayed text"],
  UNLABELLED_FRAGMENT: ["flagFragment", "Fragment shown without a partial label"],
  CHALLENGE_TEXT_DIFFERS_FROM_STORE: ["flagChallengeDiffers", "Challenge text differs from the verse-store text"],
  READ_AND_EXPLORE_VIEWS_SHOW_DIFFERENT_EXTENT: ["flagReadExplore", "Read and Explore views show different extents"],
  NO_AYAH_REFERENCE: ["flagNoRef", "No ayah reference given"],
  TWO_PHRASES_JOINED: ["flagPhrasesJoined", "Two phrases joined"],
  PARTIAL_OR_JOINED: ["flagPartialJoined", "Partial or joined passage"],
  NO_PARTIAL_LABEL: ["flagNoPartialLabel", "No partial label in the app"],
  SEPARATE_DATA: ["flagSeparateData", "Separate data copy (Home page)"],
  STORED_NOT_DISPLAYED: ["flagStoredOnly", "In the verse store but not displayed in any lesson"]
};

function qcFlagLabel(flag) {
  if (flag.startsWith("CITATION_CORRECTED_FROM_BOOK")) {
    return qcT("flagCitation", "Reference changed from the book's citation (the book prints الأحزاب:35)");
  }
  const l = QC_FLAG_LABELS[flag];
  return l ? qcT(l[0], l[1]) : flag;
}

function qcRefText(entry) {
  return entry.ref ? `${entry.surahEn} ${entry.ref}` : "";
}

const QC_BOUNDARY_LABELS = {
  COMPLETE_AYAH: ["boundaryComplete", "Complete ayah", "muted"],
  INTENTIONAL_PARTIAL_EXCERPT: ["boundaryPartial", "Intentional partial excerpt", "partial"],
  MULTIPLE_AYAHS_COMBINED: ["boundaryCombined", "Multiple ayahs combined", "partial"],
  UNCLEAR_REQUIRES_REVIEW: ["boundaryUnclear", "Passage boundary unclear — needs review", "warn"]
};

function qcBoundaryText(code) {
  const l = QC_BOUNDARY_LABELS[code];
  return l ? qcT(l[0], l[1]) : code;
}

/** Boundary tags: the passage-boundary classification, kept separate from
 *  wording and reference verification. */
function qcExtentTags(entry, r) {
  const tags = [];
  const b = QC_BOUNDARY_LABELS[entry.boundary];
  if (b) tags.push([b[2], qcT(b[0], b[1])]);
  if (r.explore) tags.push(["warn", qcT("extentExploreShorter", "Explore view shows a different, shorter excerpt")]);
  return tags;
}

function qcStatusChips(entry, small) {
  const cls = small ? " is-small" : "";
  const chips = [`<span class="qc-status is-verified${cls}">${qcEsc(qcT("wordingVerified", "Wording verified"))}</span>`];
  chips.push(entry.reference === "verified"
    ? `<span class="qc-status is-verified${cls}">${qcEsc(qcT("referenceVerified", "Reference verified"))}</span>`
    : `<span class="qc-status is-unresolved${cls}">${qcEsc(qcT("referenceUnresolved", "Reference unresolved"))}</span>`);
  return chips.join("");
}

/* ---------------------------------------------------------------------- */
/* Rendering                                                               */
/* ---------------------------------------------------------------------- */

function qcArabicBlock(text, extraClass) {
  return `<p class="qc-arabic ${extraClass || ""}" dir="rtl" lang="ar">${qcEsc(text)}</p>`;
}

function qcRecordCard(entry, position, total, opts) {
  const r = qcResolve(entry);
  const kind = QC_KIND_LABELS[entry.kind];
  const info = r.info;
  const same = qcSameTextIds(entry);
  const tags = qcExtentTags(entry, r);

  const refLine = entry.ref
    ? `<span class="qc-ref-en">${qcEsc(entry.surahEn)} ${qcEsc(entry.ref)}</span>
       <span class="qc-ref-ar ar" dir="rtl" lang="ar">${qcEsc(entry.surahAr)}</span>`
    : `<span class="qc-ref-missing">${qcEsc(qcT("missingRef", "Reference missing — needs review"))}</span>`;

  let translationHtml;
  if (r.translationNote === "none") {
    translationHtml = `<p class="qc-note">${qcEsc(qcT("noTranslation", "No translation is shown with this display in the lesson."))}</p>`;
  } else {
    translationHtml = `<p class="qc-translation">${qcEsc(r.translation)}</p>`;
    if (r.translationNote === "noMalay") {
      translationHtml += `<p class="qc-note">${qcEsc(qcT("noMalay", "No Malay translation exists in the data for this display; the English translation is shown."))}</p>`;
    }
  }

  let lessonHtml;
  if (info) {
    lessonHtml = `
      <span>${qcEsc(qcT("partN", "Part {n}", { n: info.part.id }))} · ${qcEsc(qcT("lessonN", "Lesson {id}", { id: info.lesson.id }))} — ${qcEsc(qgLocalizedLessonTitle(info.lesson))}</span>
      <a class="qc-lesson-link" href="${info.href}">${qcEsc(qcT("openLesson", "Open lesson {id}", { id: info.lesson.id }))} →</a>`;
  } else if (entry.kind === "home") {
    lessonHtml = `<span>${qcEsc(qcT("homePage", "Home page"))}</span> <a class="qc-lesson-link" href="#/home">${qcEsc(qcT("openHome", "Open Home page"))} →</a>`;
  } else {
    lessonHtml = `<span>${qcEsc(qcT("noLesson", "Not shown in any lesson"))}</span>`;
  }

  const groupIds = [r.readGroup].concat(r.exploreGroup && r.exploreGroup !== r.readGroup ? [r.exploreGroup] : []);
  const sameHtml = same.length
    ? `${qcEsc(qcT("sameText", "Same Arabic text also in {n} other records:", { n: same.length }))}
       <span class="qc-jump-list">${same.map((id) => `<button type="button" class="qc-jump" data-action="qc-jump" data-id="${qcEsc(id)}">${qcEsc(id)}</button>`).join("")}</span>`
    : qcEsc(qcT("uniqueText", "This text is shown only in this record."));

  const ctxRows = r.context.map(([k, en, val]) => `<dt>${qcEsc(qcT(k, en))}</dt><dd>${qcEsc(val)}</dd>`).join("");
  const audit = QC_AUDIT_LABELS[entry.audit];

  return `
    <article class="qc-card${opts && opts.large ? " is-large" : ""}" id="${qcAnchorId(entry.id)}" data-record-id="${qcEsc(entry.id)}">
      <header class="qc-card-head">
        <span class="qc-pos">${position} / ${total}</span>
        <span class="qc-ref">${refLine}</span>
        <span class="qc-status-group">${qcStatusChips(entry)}</span>
      </header>
      <div class="qc-tags">
        <span class="qc-tag is-kind">${qcEsc(qcT(kind[0], kind[1]))}</span>
        ${tags.map(([cls, text]) => `<span class="qc-tag is-${cls}">${qcEsc(text)}</span>`).join("")}
      </div>
      ${qcArabicBlock(r.arabic)}
      ${r.explore ? `<div class="qc-explore"><span class="qc-sub">${qcEsc(qcT("exploreLabel", "Explore view (tap a word) shows only:"))}</span>${qcArabicBlock(r.explore, "is-explore")}</div>` : ""}
      ${translationHtml}
      <dl class="qc-meta">
        <dt>${qcEsc(qcT("metaLesson", "Lesson"))}</dt><dd>${lessonHtml}</dd>
        ${r.focus ? `<dt>${qcEsc(qcT("metaFocus", "Grammar focus"))}</dt><dd><span class="ar" dir="rtl" lang="ar">${qcEsc(r.focus)}</span></dd>` : ""}
        ${r.label ? `<dt>${qcEsc(qcT("ctxLabel", "Label shown in the app"))}</dt><dd>${qcEsc(r.label)}</dd>` : ""}
        <dt>${qcEsc(qcT("metaText", "Text"))}</dt><dd><span class="qc-group">${groupIds.map(qcEsc).join(" · ")}</span> ${sameHtml}</dd>
      </dl>
      <details class="qc-details"${opts && opts.large ? " open" : ""}>
        <summary>${qcEsc(qcT("details", "Lesson context and audit notes"))}</summary>
        <dl class="qc-meta">
          ${ctxRows}
          ${r.lessonField ? `<dt>${qcEsc(qcT("lessonField", "The lesson's own Arabic field (not displayed)"))}</dt><dd>${qcArabicBlock(r.lessonField, "is-small")}</dd>` : ""}
          ${entry.dupStore ? `<dt>${qcEsc(qcT("dupStoreTitle", "Duplicate entry"))}</dt><dd>${qcEsc(qcT("dupStore", "This reference is defined twice in the verse store; the later definition is the one displayed (open issue B-4)."))}</dd>` : ""}
          <dt>${qcEsc(qcT("ownerReview", "Owner review"))}</dt><dd>${qcEsc(entry.reference === "verified"
            ? qcT("ownerReviewBoth", "Arabic wording and surah/ayah reference checked by the content owner against the Madinah Mushaf ({date}).", { date: entry.reviewDate })
            : qcT("ownerReviewWordingOnly", "Arabic wording checked by the content owner against the Madinah Mushaf ({date}). No reference is given in the data, so the reference remains unresolved.", { date: entry.reviewDate }))}</dd>
          <dt>${qcEsc(qcT("boundaryTitle", "Passage boundary"))}</dt><dd>${qcEsc(qcBoundaryText(entry.boundary))}${entry.boundaryExplore ? ` · ${qcEsc(qcT("exploreSuffix", "Explore view"))}: ${qcEsc(qcBoundaryText(entry.boundaryExplore))}` : ""}<br><span class="qc-sub">${qcEsc(qcT("boundaryBasis", "Classified from the ayah's extent in the Hafs text; the owner confirmed that partial excerpts are intentional. Owner spot-check recommended."))}</span></dd>
          ${entry.outstanding ? `<dt>${qcEsc(qcT("outstanding", "Still to resolve"))}</dt><dd>${qcEsc(entry.outstanding)}</dd>` : ""}
          <dt>${qcEsc(qcT("auditCategory", "Phase 2A audit category (historical)"))}</dt><dd>${qcEsc(audit ? qcT(audit[0], audit[1]) : entry.audit)} · ${qcEsc(qcT("auditPriority", "priority {p}", { p: entry.priority }))}</dd>
          <dt>${qcEsc(qcT("auditExtent", "Extent recorded by the audit"))}</dt><dd>${qcEsc(entry.extent)}</dd>
          ${entry.flags.length ? `<dt>${qcEsc(qcT("auditFlags", "Audit flags"))}</dt><dd><ul class="qc-flags">${entry.flags.map((f) => `<li>${qcEsc(qcFlagLabel(f))}</li>`).join("")}</ul></dd>` : ""}
          <dt>${qcEsc(qcT("metaRecord", "Record ID"))}</dt><dd><code>${qcEsc(entry.id)}</code></dd>
        </dl>
      </details>
    </article>`;
}

function qcGroupCard(group, visibleIds) {
  const members = group.members.filter((m) => visibleIds.has(m.entry.id));
  const rows = members.map(({ entry, view }) => {
    const kind = QC_KIND_LABELS[entry.kind];
    const info = qcLessonInfo(entry.lessonId);
    const where = info ? qcT("lessonN", "Lesson {id}", { id: info.lesson.id }) : entry.kind === "home" ? qcT("homePage", "Home page") : qcT("noLesson", "Not shown in any lesson");
    return `<li>
      <button type="button" class="qc-jump" data-action="qc-jump" data-id="${qcEsc(entry.id)}">${qcEsc(entry.id)}</button>
      <span>${qcEsc(where)} · ${qcEsc(qcT(kind[0], kind[1]))}${view === "explore" ? ` · ${qcEsc(qcT("exploreSuffix", "Explore view"))}` : ""}</span>
      <span class="qc-tag">${qcEsc(qcBoundaryText(view === "explore" ? entry.boundaryExplore : entry.boundary))}</span>
      ${qcStatusChips(entry, true)}
    </li>`;
  }).join("");
  const refs = [...new Set(group.members.map((m) => qcRefText(m.entry) || qcT("missingRefShort", "No reference")))];
  return `
    <article class="qc-card qc-group-card">
      <header class="qc-card-head">
        <span class="qc-pos">${qcEsc(qcT("groupTitle", "Text {id}", { id: group.id }))}</span>
        <span class="qc-ref"><span class="qc-ref-en">${qcEsc(refs.join(" · "))}</span></span>
        <span class="qc-count">${qcEsc(qcT("groupCount", "Shown in {n} records", { n: group.members.length }))}</span>
      </header>
      ${qcArabicBlock(group.text)}
      <ul class="qc-group-members">${rows}</ul>
    </article>`;
}

function qcOptions(list, selected) {
  return list.map(([value, label, disabled]) =>
    `<option value="${qcEsc(value)}"${value === selected ? " selected" : ""}${disabled ? " disabled" : ""}>${qcEsc(label)}</option>`
  ).join("");
}

function qcControlsHtml() {
  const count = (fn) => QG_QURAN_COLLECTION_INDEX.filter(fn).length;
  const parts = QG_CURRICULUM.parts.filter((p) => QG_QURAN_COLLECTION_INDEX.some((e) => { const i = qcLessonInfo(e.lessonId); return i && i.part.id === p.id; }));
  const partOpts = [["", qcT("allParts", "All parts")]].concat(parts.map((p) => [String(p.id), `${qcT("partN", "Part {n}", { n: p.id })} — ${qgLocalizedPartTitle(p)}`]));
  const lessonIds = [...new Set(QG_QURAN_COLLECTION_INDEX.map((e) => e.lessonId).filter(Boolean))]
    .filter((id) => !qcState.part || String(qcLessonInfo(id).part.id) === qcState.part)
    .sort((a, b) => { const [a1, a2] = a.split(".").map(Number), [b1, b2] = b.split(".").map(Number); return a1 - b1 || a2 - b2; });
  const lessonOpts = [["", qcT("allLessons", "All lessons")]].concat(lessonIds.map((id) => [id, `${id} — ${qgLocalizedLessonTitle(qcLessonInfo(id).lesson)}`]));
  const surahs = new Map();
  QG_QURAN_COLLECTION_INDEX.forEach((e) => { if (e.surah != null && !surahs.has(e.surah)) surahs.set(e.surah, e); });
  const surahOpts = [["", qcT("allSurahs", "All surahs")]]
    .concat([...surahs.values()].sort((a, b) => a.surah - b.surah).map((e) => [String(e.surah), `${e.surah}. ${e.surahEn} (${count((x) => x.surah === e.surah)})`]))
    .concat([["none", `${qcT("noReference", "No reference")} (${count((x) => x.surah == null)})`]]);
  const statusOpts = [
    ["", qcT("statusAll", "All records ({n})", { n: QC_TOTAL })],
    ["wording", qcT("statusWording", "Wording verified ({n})", { n: count((e) => e.wording === "verified") })],
    ["ref-verified", qcT("statusRefVerified", "Reference verified ({n})", { n: count((e) => e.reference === "verified") })],
    ["ref-unresolved", qcT("statusRefUnresolved", "Reference unresolved ({n})", { n: count((e) => e.reference !== "verified") })],
    ["attention", qcT("statusAttention", "Still to resolve ({n})", { n: count((e) => !!e.outstanding) })]
  ].concat(Object.keys(QC_BOUNDARY_LABELS).map((code) =>
    ["b:" + code, qcT("statusBoundary", "Boundary · {label} ({n})", { label: qcBoundaryText(code), n: count((e) => e.boundary === code) })]));
  const view = (v, key, en) => `<button type="button" class="qc-view-btn${qcState.view === v ? " is-active" : ""}" data-action="qc-view" data-view="${v}" aria-pressed="${qcState.view === v}">${qcEsc(qcT(key, en))}</button>`;
  return `
    <section class="qc-controls" aria-label="${qcEsc(qcT("controlsLabel", "Filters and search"))}">
      <div class="qc-search">
        <label for="qc-search-input">${qcEsc(qcT("search", "Search this collection"))}</label>
        <input id="qc-search-input" type="search" autocomplete="off" data-action="qc-search" value="${qcEsc(qcState.q)}" placeholder="${qcEsc(qcT("searchPlaceholder", "Arabic, reference, surah, lesson or translation"))}">
        <p class="qc-hint">${qcEsc(qcT("searchHint", "Searches only the {n} records in this collection. Arabic matching ignores vowel marks; the text shown is never changed.", { n: QC_TOTAL }))}</p>
      </div>
      <div class="qc-filters">
        <label>${qcEsc(qcT("filterPart", "Part"))}<select id="qc-f-part" data-action="qc-filter" data-key="part">${qcOptions(partOpts, qcState.part)}</select></label>
        <label>${qcEsc(qcT("filterLesson", "Lesson"))}<select id="qc-f-lesson" data-action="qc-filter" data-key="lesson">${qcOptions(lessonOpts, qcState.lesson)}</select></label>
        <label>${qcEsc(qcT("filterSurah", "Surah"))}<select id="qc-f-surah" data-action="qc-filter" data-key="surah">${qcOptions(surahOpts, qcState.surah)}</select></label>
        <label>${qcEsc(qcT("filterStatus", "Verification status"))}<select id="qc-f-status" data-action="qc-filter" data-key="status">${qcOptions(statusOpts, qcState.status)}</select></label>
      </div>
      <div class="qc-toolbar">
        <div class="qc-views" role="group" aria-label="${qcEsc(qcT("viewLabel", "View"))}">
          ${view("list", "viewList", "All records")}
          ${view("texts", "viewTexts", "Distinct texts")}
          ${view("review", "viewReview", "One at a time")}
        </div>
        <button type="button" class="btn btn-tertiary btn-sm" data-action="qc-clear">${qcEsc(qcT("clear", "Clear filters"))}</button>
      </div>
    </section>`;
}

function qcResultsHtml() {
  const filtered = qcFiltered();
  if (!filtered.length) {
    return `<p class="qc-count-line" id="qc-count">${qcEsc(qcT("showing", "Showing {shown} of {total} records", { shown: 0, total: QC_TOTAL }))}</p>
            <p class="qc-empty">${qcEsc(qcT("noResults", "No records match these filters."))}</p>`;
  }
  const position = new Map(QG_QURAN_COLLECTION_INDEX.map((e, i) => [e.id, i + 1]));

  if (qcState.view === "texts") {
    const visible = new Set(filtered.map((e) => e.id));
    const allGroups = qcTextGroups();
    const groups = allGroups.filter((g) => g.members.some((m) => visible.has(m.entry.id)));
    return `<p class="qc-count-line" id="qc-count">${qcEsc(qcT("showingTexts", "Showing {shown} of {total} distinct texts ({records} records)", { shown: groups.length, total: allGroups.length, records: filtered.length }))}</p>
            <div class="qc-list">${groups.map((g) => qcGroupCard(g, visible)).join("")}</div>`;
  }

  if (qcState.view === "review") {
    if (qcState.reviewIndex >= filtered.length) qcState.reviewIndex = filtered.length - 1;
    if (qcState.reviewIndex < 0) qcState.reviewIndex = 0;
    const entry = filtered[qcState.reviewIndex];
    const nav = (where) => `
      <nav class="qc-review-nav qc-review-nav-${where}">
        <button type="button" class="btn btn-secondary btn-sm" data-action="qc-prev"${qcState.reviewIndex === 0 ? " disabled" : ""}>← ${qcEsc(qcT("prev", "Previous"))}</button>
        <span class="qc-review-pos">${qcEsc(qcT("reviewPos", "{n} of {shown} shown", { n: qcState.reviewIndex + 1, shown: filtered.length }))}</span>
        <button type="button" class="btn btn-secondary btn-sm" data-action="qc-next"${qcState.reviewIndex === filtered.length - 1 ? " disabled" : ""}>${qcEsc(qcT("next", "Next"))} →</button>
      </nav>`;
    return `<p class="qc-count-line" id="qc-count">${qcEsc(qcT("showing", "Showing {shown} of {total} records", { shown: filtered.length, total: QC_TOTAL }))} · ${qcEsc(qcT("reviewHint", "Use the ← and → keys to move between records."))}</p>
            ${nav("top")}
            <div class="qc-list">${qcRecordCard(entry, position.get(entry.id), QC_TOTAL, { large: true })}</div>
            ${nav("bottom")}`;
  }

  return `<p class="qc-count-line" id="qc-count">${qcEsc(qcT("showing", "Showing {shown} of {total} records", { shown: filtered.length, total: QC_TOTAL }))}</p>
          <div class="qc-list">${filtered.map((e) => qcRecordCard(e, position.get(e.id), QC_TOTAL)).join("")}</div>`;
}

function renderQuranCollectionPage() {
  const kinds = {};
  const kindsB = {};
  QG_QURAN_COLLECTION_INDEX.forEach((e) => { kinds[e.kind] = (kinds[e.kind] || 0) + 1; kindsB[e.boundary] = (kindsB[e.boundary] || 0) + 1; });
  const distinct = qcTextGroups().length;
  return `
    <div class="qc-page">
      <a class="back-link" href="#/quran">${QG_ICON_ARROW_LEFT} ${qcEsc(qxT("backToExamples", "Qur'anic Examples"))}</a>
      <header class="page-header">
        <span class="eyebrow">${qcEsc(qxT("reviewEyebrow", "Qur'an · Reviewer view"))}</span>
        <h1>${qcEsc(qcT("title", "Qur'anic Examples"))}</h1>
        <p>${qcEsc(qcT("intro", "Every Qur'anic passage the app displays, collected in one place for review. The Arabic, references and translations below are read directly from the app's lesson data, exactly as learners see them."))}</p>
      </header>

      <aside class="qc-notice" role="note">
        <strong>${qcEsc(qcT("noticeTitle", "Owner review recorded"))}</strong>
        <span>${qcEsc(qcT("noticeBody", "On {date} the content owner checked the Arabic wording and the surah/ayah references against the Madinah Mushaf. The wording was confirmed correct; {unresolved} record has no reference and remains unresolved. Partial excerpts are intentional for grammar teaching. This page itself does not check or correct Qur'anic text.", { date: QG_QURAN_COLLECTION_INDEX[0].reviewDate, unresolved: QG_QURAN_COLLECTION_INDEX.filter((e) => e.reference !== "verified").length }))}</span>
      </aside>

      <section class="qc-stats" aria-label="${qcEsc(qcT("statsLabel", "Collection totals"))}">
        <div class="qc-stat"><span class="qc-stat-n" id="qc-stat-records">${QC_TOTAL}</span><span class="qc-stat-l">${qcEsc(qcT("statRecords", "display records"))}</span></div>
        <div class="qc-stat"><span class="qc-stat-n" id="qc-stat-texts">${distinct}</span><span class="qc-stat-l">${qcEsc(qcT("statTexts", "distinct Arabic texts"))}</span></div>
        <div class="qc-stat"><span class="qc-stat-n" id="qc-stat-wording">${QG_QURAN_COLLECTION_INDEX.filter((e) => e.wording === "verified").length}</span><span class="qc-stat-l">${qcEsc(qcT("statWording", "records with wording verified ({texts} texts)", { texts: qcTextGroups().filter((g) => g.members.every((m) => m.entry.wording === "verified")).length }))}</span></div>
        <div class="qc-stat"><span class="qc-stat-n" id="qc-stat-reference">${QG_QURAN_COLLECTION_INDEX.filter((e) => e.reference === "verified").length}</span><span class="qc-stat-l">${qcEsc(qcT("statReference", "records with reference verified ({n} unresolved)", { n: QG_QURAN_COLLECTION_INDEX.filter((e) => e.reference !== "verified").length }))}</span></div>
      </section>
      <p class="qc-explain is-small" id="qc-boundary-line">${qcEsc(qcT("boundaryBreakdown", "Passage boundaries (records): {complete} complete ayah · {partial} intentional partial excerpt · {combined} multiple ayahs combined · {unclear} unclear", { complete: kindsB.COMPLETE_AYAH || 0, partial: kindsB.INTENTIONAL_PARTIAL_EXCERPT || 0, combined: kindsB.MULTIPLE_AYAHS_COMBINED || 0, unclear: kindsB.UNCLEAR_REQUIRES_REVIEW || 0 }))}</p>
      <p class="qc-explain">${qcEsc(qcT("countsExplain", "A record is one place where a passage is shown: a lesson screen, the Home page card, or the verse store. The same Arabic text can be shown in several places, so {records} records contain {texts} distinct texts. Records are never merged; identical texts are linked to each other.", { records: QC_TOTAL, texts: distinct }))}</p>
      <p class="qc-explain is-small">${qcEsc(qcT("kindBreakdown", "{example} Qur'an Connection · {wordtap} Notice (tap a word) · {choice} Notice (choice) · {challenge} Qur'an Challenge · {home} Home page card · {store} stored only", { example: kinds.example || 0, wordtap: kinds.wordtap || 0, choice: kinds.choice || 0, challenge: kinds.challenge || 0, home: kinds.home || 0, store: kinds.store || 0 }))}</p>

      ${qcControlsHtml()}
      <section class="qc-results" id="qc-results" aria-live="polite">${qcResultsHtml()}</section>
    </div>`;
}

/* ---------------------------------------------------------------------- */
/* Interaction (only active while the collection page is mounted)          */
/* ---------------------------------------------------------------------- */

function qcRerenderResults() {
  const mount = document.getElementById("qc-results");
  if (!mount) return;
  mount.innerHTML = qcResultsHtml();
  qgIsolateArabicText(mount);
}

function qcRerenderPage(focusId) {
  const mount = document.getElementById("page-content");
  if (!mount || !document.getElementById("qc-results")) return;
  const y = window.scrollY;
  mount.innerHTML = renderQuranCollectionPage();
  qgIsolateArabicText(mount);
  window.scrollTo(0, y);
  if (focusId) { const el = document.getElementById(focusId); if (el) el.focus(); }
}

function qcJumpTo(id) {
  const idx = qcFiltered().findIndex((e) => e.id === id);
  if (idx < 0) { // not in the current filtered set: clear filters so it can be shown
    Object.assign(qcState, { part: "", lesson: "", surah: "", status: "", q: "" });
  }
  if (qcState.view === "texts") qcState.view = "list";
  if (qcState.view === "review") qcState.reviewIndex = qcFiltered().findIndex((e) => e.id === id);
  qcRerenderPage();
  const el = document.getElementById(qcAnchorId(id));
  if (el) {
    el.scrollIntoView({ block: "start" });
    el.classList.add("is-highlighted");
    setTimeout(() => el.classList.remove("is-highlighted"), 1600);
  }
}

document.addEventListener("click", (event) => {
  if (!document.getElementById("qc-results")) return;
  const btn = event.target.closest("[data-action^='qc-']");
  if (!btn) return;
  const action = btn.getAttribute("data-action");
  if (action === "qc-view") {
    qcState.view = btn.getAttribute("data-view");
    qcState.reviewIndex = 0;
    qcRerenderPage();
  } else if (action === "qc-clear") {
    Object.assign(qcState, { part: "", lesson: "", surah: "", status: "", q: "", reviewIndex: 0 });
    qcRerenderPage();
  } else if (action === "qc-prev" || action === "qc-next") {
    qcState.reviewIndex += action === "qc-next" ? 1 : -1;
    qcRerenderResults();
    const results = document.getElementById("qc-results");
    if (results && results.getBoundingClientRect().top < 0) results.scrollIntoView({ block: "start" });
  } else if (action === "qc-jump") {
    qcJumpTo(btn.getAttribute("data-id"));
  }
});

document.addEventListener("change", (event) => {
  const sel = event.target.closest("[data-action='qc-filter']");
  if (!sel) return;
  const key = sel.getAttribute("data-key");
  qcState[key] = sel.value;
  if (key === "part" && qcState.lesson) {
    const info = qcLessonInfo(qcState.lesson);
    if (sel.value && (!info || String(info.part.id) !== sel.value)) qcState.lesson = "";
  }
  qcState.reviewIndex = 0;
  qcRerenderPage(sel.id);
});

document.addEventListener("input", (event) => {
  const input = event.target.closest("[data-action='qc-search']");
  if (!input) return;
  qcState.q = input.value;
  qcState.reviewIndex = 0;
  qcRerenderResults();
});

document.addEventListener("keydown", (event) => {
  if (qcState.view !== "review" || !document.getElementById("qc-results")) return;
  const target = event.target;
  if ((target && target.closest && target.closest("input, select, textarea, summary")) || event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  const btn = document.querySelector(`[data-action='${event.key === "ArrowRight" ? "qc-next" : "qc-prev"}']`);
  if (btn && !btn.disabled) { event.preventDefault(); btn.click(); }
});
