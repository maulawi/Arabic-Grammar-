/* ==========================================================================
   QURRA Grammar — Malay lesson content (runtime merge layer)
   Builds QG_LESSON_CONTENT_MS by deep-merging the Malay leaf translations
   from translations/lessons-partN-ms.json onto a clone of the existing
   English QG_LESSON_CONTENT structure. The English structure (lesson ids,
   step types, Arabic text, ayahRef, correctOptionId/correctWordId/correct,
   interaction config) is the one and only structural source of truth —
   this file never invents structure, never duplicates the lesson engine,
   and never hand-authors any of the 88 lesson objects.

   Also derives a Malay translation layer for js/quranData.js's verses,
   built entirely from the Malay translations already supplied inside each
   lesson's own quranExample/quranChallenge — never invented, never
   manually retyped. See qgGetLocalizedQuranVerse().
   ========================================================================== */

const QG_LESSON_CONTENT_MS = {};
let qgLessonContentMsReady = false;

/** Validation findings from the merge — read this before trusting the
 *  merged content in anything beyond a best-effort fallback sense. */
const qgLessonMsValidationReport = {
  missingInMs: [],              // English lesson ids with no Malay counterpart
  extraInMs: [],                 // Malay lesson ids with no English counterpart
  structuralIssues: [],           // array/object/type mismatches found during merge
  protectedOverridesIgnored: []   // Malay package tried to override a protected field — ignored, logged
};

// Fields that are NEVER overwritten by the Malay package, regardless of
// whether a value is present there — these are structural/answer/Arabic
// fields the English content is the sole source of truth for.
const QG_LESSON_MS_PROTECTED_KEYS = new Set([
  "id", "type", "status", "correct", "correctOptionId", "correctWordId",
  "ayahRef", "instanceId", "surahAr", "surahEn", "termAr", "arabic",
  "promptAr", "labelAr", "transliteration", "kind"
]);

function qgCloneDeep(v) {
  return v === null || typeof v !== "object" ? v : JSON.parse(JSON.stringify(v));
}

/**
 * Recursively merges a Malay leaf-value node onto a clone of the English
 * structure node. Structure (which keys/array slots exist) always comes
 * from enNode; msNode only supplies replacement values for string leaves
 * that aren't in the protected set. Any shape mismatch is recorded in
 * `report`, not silently patched over.
 */
function qgDeepMergeLessonContent(enNode, msNode, pathStr, report) {
  if (msNode === undefined || msNode === null) return qgCloneDeep(enNode);

  if (Array.isArray(enNode)) {
    if (!Array.isArray(msNode)) {
      report.structuralIssues.push(`Array/non-array mismatch at ${pathStr}`);
      return qgCloneDeep(enNode);
    }
    if (enNode.length !== msNode.length) {
      report.structuralIssues.push(`Array length mismatch at ${pathStr}: en=${enNode.length} ms=${msNode.length}`);
    }
    return enNode.map((item, i) => qgDeepMergeLessonContent(item, msNode[i], `${pathStr}[${i}]`, report));
  }

  if (enNode !== null && typeof enNode === "object") {
    if (typeof msNode !== "object" || Array.isArray(msNode)) {
      report.structuralIssues.push(`Object/non-object mismatch at ${pathStr}`);
      return qgCloneDeep(enNode);
    }
    const result = {};
    Object.keys(enNode).forEach((k) => {
      if (QG_LESSON_MS_PROTECTED_KEYS.has(k)) {
        result[k] = enNode[k];
        if (msNode[k] !== undefined && JSON.stringify(msNode[k]) !== JSON.stringify(enNode[k])) {
          report.protectedOverridesIgnored.push(`${pathStr}.${k}`);
        }
        return;
      }
      result[k] = qgDeepMergeLessonContent(enNode[k], msNode[k], `${pathStr}.${k}`, report);
    });
    Object.keys(msNode).forEach((k) => {
      if (!(k in enNode)) report.structuralIssues.push(`Malay-only key ignored at ${pathStr}.${k} (not present in English structure)`);
    });
    return result;
  }

  if (typeof enNode === "string") {
    if (typeof msNode === "string") return msNode; // empty string "" is a valid, meaningful leaf value too
    report.structuralIssues.push(`Expected a Malay string leaf at ${pathStr}, got ${typeof msNode} — kept English`);
    return enNode;
  }

  // Non-string primitive (number/boolean) reaching here means it wasn't in
  // the protected list but also isn't a string — shouldn't normally occur
  // in this content shape; keep English and flag if Malay disagreed.
  if (msNode !== enNode) {
    report.structuralIssues.push(`Non-string leaf differs at ${pathStr}: en=${enNode} ms=${msNode} — kept English`);
  }
  return enNode;
}

/* ---------------------------------------------------------------------- */
/* Derived Qur'an verse translations (built from the lesson package)     */
/* ---------------------------------------------------------------------- */

// ayahRef -> Malay translation string, derived only from quranExample /
// quranChallenge translations already supplied inside the lesson package.
// Never manually retyped, never invented for a verse the package doesn't
// actually translate somewhere.
//
// As of this build, exactly 4 of the 76 verses in QG_QURAN_VERSES have no
// derivable Malay translation and stay on their existing English text in
// Malay mode (never a learner-facing warning — qgGetLocalizedQuranVerse()
// just silently returns the English verse data unchanged):
//   - 12:32  — reachable: Lesson 9.4's word-tap Notice step uses this verse,
//              so a Malay-mode learner WILL see its English translation here.
//   - 9:90, 2:109, 70:7 — currently unreferenced by any lesson's
//              quranExample/quranChallenge/noticeInteraction, so they are
//              not reachable by a learner at all right now; listed for
//              completeness in case a future lesson addition starts citing
//              one of them.
// This list is derived fresh at init time into qgQuranVerseMsFallbackRefs
// (see qgBuildQuranVerseMsLayer) and logged once to the console for
// developers — see qgLessonContentMsInit()'s final console.info/warn call.
const qgQuranVerseMsTranslations = {};
const qgQuranVerseMsFallbackRefs = []; // ayahRefs present in quranData.js with no derivable Malay translation

function qgBuildQuranVerseMsLayer(msRawById) {
  Object.keys(QG_LESSON_CONTENT).forEach((id) => {
    const enC = QG_LESSON_CONTENT[id];
    const msC = msRawById[id];
    if (!msC) return;
    ["quranExample", "quranChallenge"].forEach((field) => {
      const enBlock = enC[field];
      const msBlock = msC[field];
      if (enBlock && enBlock.ayahRef && msBlock && typeof msBlock.translation === "string" && msBlock.translation.length > 0) {
        if (!qgQuranVerseMsTranslations[enBlock.ayahRef]) {
          qgQuranVerseMsTranslations[enBlock.ayahRef] = msBlock.translation;
        }
      }
    });
  });

  if (typeof QG_QURAN_VERSES === "object") {
    Object.keys(QG_QURAN_VERSES).forEach((ref) => {
      if (!qgQuranVerseMsTranslations[ref]) qgQuranVerseMsFallbackRefs.push(ref);
    });
  }
}

/**
 * Book-cited verse source labels in js/quranData.js all begin with
 * "From Mutammimat al-Ajurrumiyyah (p. N)". In Malay mode only that leading
 * book attribution and its page abbreviation are swapped (ui-ms.json
 * quranRender.sourceLabelBook / sourceLabelPage). The book title itself is
 * identical in both languages. A further explanatory note in the label is
 * swapped only when ui-ms.json quranRender.sourceLabelNotes has an entry for
 * the ayah whose "en" text matches the label's note exactly; otherwise the
 * note is left as is. Labels that don't start with the attribution are
 * returned unchanged.
 */
const QG_SOURCE_LABEL_BOOK_EN = "From Mutammimat al-Ajurrumiyyah";
/* The "QURRA supplementary example" label (owner-approved Malay: "Contoh
   tambahan QURRA", ui-ms.json quranRender.sourceLabelSupplementary). The
   leading phrase is swapped; a note after it is swapped by the same exact-
   match quranRender.sourceLabelNotes lookup as the book label (owner-approved
   Malay for 5:117, 33:1 and 2:255, 2026-12-07), otherwise left as is. */
const QG_SOURCE_LABEL_SUPPLEMENTARY_EN = "QURRA supplementary example";

/** Swaps a label's trailing note for its Malay version when ui-ms.json has
 *  one for this ayah whose "en" matches the note exactly. */
function qgLocalizeSourceLabelNote(rest, ayahRef) {
  const note = qgGetLanguage() === "ms" && ayahRef ? qgUiStringsFlat[`quranRender.sourceLabelNotes.${ayahRef}`] : null;
  if (note && note.ms && rest.endsWith(note.en)) return rest.slice(0, rest.length - note.en.length) + note.ms;
  return rest;
}

function qgLocalizeQuranSourceLabel(label, ayahRef) {
  if (typeof label === "string" && label.startsWith(QG_SOURCE_LABEL_SUPPLEMENTARY_EN)) {
    return qgT("quranRender.sourceLabelSupplementary", QG_SOURCE_LABEL_SUPPLEMENTARY_EN) + qgLocalizeSourceLabelNote(label.slice(QG_SOURCE_LABEL_SUPPLEMENTARY_EN.length), ayahRef);
  }
  if (typeof label !== "string" || !label.startsWith(QG_SOURCE_LABEL_BOOK_EN)) return label;
  const rest = label
    .slice(QG_SOURCE_LABEL_BOOK_EN.length)
    .replace(/^ \(pp?\. /, () => ` (${qgT("quranRender.sourceLabelPage", "p.")} `);
  return qgT("quranRender.sourceLabelBook", QG_SOURCE_LABEL_BOOK_EN) + qgLocalizeSourceLabelNote(rest, ayahRef);
}

/**
 * Returns the same shape as qgGetQuranVerse(ayahRef), with verse.translation
 * swapped to the derived Malay translation when the active language is
 * "ms" and one is available, and the book source label localized; otherwise
 * returns the English verse data completely unchanged. Never mutates
 * js/quranData.js's own objects.
 */
function qgGetLocalizedQuranVerse(ayahRef) {
  const base = qgGetQuranVerse(ayahRef);
  if (!base) return base;
  if (qgGetLanguage() !== "ms") return base;
  const msTranslation = qgQuranVerseMsTranslations[ayahRef];
  const sourceLabel = qgLocalizeQuranSourceLabel(base.sourceLabel, ayahRef);
  if (!msTranslation && sourceLabel === base.sourceLabel) return base;
  return {
    ...base,
    sourceLabel,
    verse: msTranslation ? { ...base.verse, translation: msTranslation } : base.verse
  };
}

/* ---------------------------------------------------------------------- */
/* Active-language content selection                                      */
/* ---------------------------------------------------------------------- */

/** The one call site router.js uses to fetch a lesson's content object —
 *  returns the Malay-merged object when active and available, English
 *  otherwise. Every downstream render function receives the same shape
 *  either way, so none of them need to know which language is active. */
function qgGetActiveLessonContent(lessonId) {
  if (qgGetLanguage() === "ms" && qgLessonContentMsReady && QG_LESSON_CONTENT_MS[lessonId]) {
    return QG_LESSON_CONTENT_MS[lessonId];
  }
  return QG_LESSON_CONTENT[lessonId];
}

/* ---------------------------------------------------------------------- */
/* Boot                                                                    */
/* ---------------------------------------------------------------------- */

/**
 * Fetches all 10 translations/lessons-partN-ms.json files, deep-merges each
 * lesson, runs structural validation, and builds the derived Qur'an
 * translation layer. Always resolves — a fetch/parse failure leaves
 * QG_LESSON_CONTENT_MS empty and qgGetActiveLessonContent() simply falls
 * back to English for every lesson (never breaks the app).
 */
function qgLessonContentMsInit() {
  const files = Array.from({ length: 10 }, (_, i) => `translations/lessons-part${i + 1}-ms.json`);
  return Promise.all(
    files.map((f) =>
      fetch(f)
        .then((res) => { if (!res.ok) throw new Error(f + " HTTP " + res.status); return res.json(); })
        .catch((err) => {
          console.warn(`[lessonContentMs] Could not load ${f} — lessons in that part stay English-only.`, err);
          return {};
        })
    )
  ).then((parts) => {
    const msRawById = {};
    parts.forEach((partData) => Object.assign(msRawById, partData));

    const enIds = Object.keys(QG_LESSON_CONTENT);
    const msIds = Object.keys(msRawById);
    enIds.forEach((id) => { if (!msRawById[id]) qgLessonMsValidationReport.missingInMs.push(id); });
    msIds.forEach((id) => { if (!QG_LESSON_CONTENT[id]) qgLessonMsValidationReport.extraInMs.push(id); });

    enIds.forEach((id) => {
      QG_LESSON_CONTENT_MS[id] = qgDeepMergeLessonContent(
        QG_LESSON_CONTENT[id],
        msRawById[id],
        id,
        qgLessonMsValidationReport
      );
    });

    qgBuildQuranVerseMsLayer(msRawById);

    qgLessonContentMsReady = true;

    if (qgLessonMsValidationReport.structuralIssues.length > 0 ||
        qgLessonMsValidationReport.missingInMs.length > 0 ||
        qgLessonMsValidationReport.extraInMs.length > 0) {
      console.warn("[lessonContentMs] Validation found issues — see qgLessonMsValidationReport.", qgLessonMsValidationReport);
    } else {
      console.info("[lessonContentMs] Malay lesson content merged cleanly for all 88 lessons.");
    }

    // Developer-facing only — never shown to learners. See the comment
    // above qgQuranVerseMsFallbackRefs for why these specific refs fall back.
    console.info(
      `[lessonContentMs] Qur'an verse Malay coverage: ${Object.keys(qgQuranVerseMsTranslations).length}/${Object.keys(QG_QURAN_VERSES).length} verses. ` +
      `Falling back to English (no translation derivable from the lesson package):`,
      qgQuranVerseMsFallbackRefs.slice()
    );
  });
}
