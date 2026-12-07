/* ==========================================================================
   QURRA Grammar — Teacher-verified word analysis (Phase 2B, decision D-6)

   This file holds per-word grammatical analysis prepared and checked by a
   teacher. It is EMPTY on purpose: no analysis has been written yet, and
   none may be generated automatically. Teachers add entries from the
   official worklist, docs/content-audit/phase-2b-word-analysis-gaps.csv.

   - Keyed by the verse-store word id (js/quranData.js), e.g. "31-13-w2".
   - Independent of lessons: lesson word notes keep their own framing and are
     shown separately, attributed to their lesson.
   - The Qur'anic Examples page shows an entry ONLY when
     status === "teacher-verified". Draft entries are never shown.
   - Every field is optional except status. Give the Arabic term in "ar";
     "en" / "ms" are the learner-facing explanations in each language. An
     empty en/ms value is simply not shown (nothing is translated or
     inferred by the app).

   Schema (one entry):

   "31-13-w2": {
     status: "draft" | "teacher-verified",
     reviewer: "",                 // who verified it
     reviewDate: "",               // YYYY-MM-DD
     category:  { ar: "", en: "", ms: "" },   // e.g. اسم / فعل / حرف
     role:      { ar: "", en: "", ms: "" },   // grammatical role, e.g. منادى
     irab:      { ar: "", en: "", ms: "" },   // مرفوع / منصوب / مجرور / مجزوم / مبني …
     sign:      { ar: "", en: "", ms: "" },   // علامة (grammatical sign)
     amil:      { ar: "", en: "", ms: "", wordId: "" },  // عامل (governing factor), only where established
     relations: [ { type: { ar: "", en: "", ms: "" }, wordId: "" } ],  // links to other words of the same passage
     why:       { ar: "", en: "", ms: "" }    // why the word has its grammatical state
   }
   ========================================================================== */

const QG_QURAN_WORD_ANALYSIS = {};

/** The teacher-verified analysis for a word, or null (drafts are never returned). */
function qgVerifiedWordAnalysis(wordId) {
  const entry = QG_QURAN_WORD_ANALYSIS[wordId];
  return entry && entry.status === "teacher-verified" ? entry : null;
}
