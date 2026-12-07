# Content audit data — index

These files support [`../QURANIC_EXAMPLES_PRACTICE_CONTENT_AUDIT.md`](../QURANIC_EXAMPLES_PRACTICE_CONTENT_AUDIT.md).
They were generated from source commit `5cb3036` (2026-12-06) by a read-only script that ran outside the repository. Nothing in the application was changed.

Each row points back to its source: a lesson ID plus a line number in `js/lessonContent.js` or `js/quranData.js`. Re-check those line numbers after any content edit.

| File | One row per | Rows | Key columns |
|---|---|---|---|
| `quranic-examples.csv` | Qur'anic display inside a lesson (explanatory example, notice, challenge) | 213 | `exampleId`, `ayahRef`, `lessonId`, `part`, `exampleType`, `sourceLine`, `displayedArabic`, `englishTranslation`, `malayTranslation`, `malaySource`, `focusWordIds`, `focusSource`, `wordNotes`, `ayahCompleteness`, `primaryTopic`, `secondaryTopics`, `standaloneReadiness`, `reviewReasons` |
| `verse-translations.csv` | Verse in the verse store, plus the Home page card | 77 | `ayahRef`, `usedBy`, `englishDisplayed`, `englishOtherVariants`, `malayDisplayed`, `malayDisplayedFrom`, `malayVariants`, `auditCategories`, `reviewFlags` |
| `practice-questions.csv` | Lesson practice question | 345 | `questionId`, `lessonId`, `part`, `sourceLine`, `questionType`, `malay`, `correctAnswer`, `explanationEn`, `explanationMs`, `proposedCategory`, `categoryFit`, `standaloneEligibility`, `reviewNotes` |
| `topic-taxonomy.json` | Proposed controlled topic | 56 | `id`, `termAr`, `labelEn`, `lessons[]` (with each lesson's `concept.termAr` as evidence), `overview`, `secondaryKeywords`, `examples` |
| `summary.json` | — | — | Verified counts and the results of the validation checks |

## Phase 2A files

These support [`../PHASE_2A_CONTENT_VERIFICATION.md`](../PHASE_2A_CONTENT_VERIFICATION.md). The Phase 1 files above are kept unchanged as the historical record.

| File | One row per | Rows | Purpose |
|---|---|---|---|
| `quran-verification-register.csv` | Qur'anic display, plus 3 stored-only verses | 218 | Review against a printed mushaf. Status, priority, rendered vs. stored Arabic, `textGroup` (88 distinct texts), empty reviewer columns. |
| `content-correction-register.csv` | File edit within one of the 12 proposed corrections | 22 | Exact original and proposed text, line numbers, review assessment, alternatives and owner decision. **2026-12-07:** 10 `APPLIED`, 2 `APPROVED` (no change). |
| `source-label-register.csv` | Generic source label in `js/quranData.js` | 59 | Original and new English/Malay labels, line, whether learners see it, status. **Applied 2026-12-06:** 56 `APPLIED`, 3 `NOT_DISPLAYED_DUPLICATE`. |
| `source-reference-inventory.csv` | Generic book reference in lesson content (EN, MS) or Arabic كتابك | 519 | `SR-n` ID, file, line, lesson, language, pattern, original, replacement, action. **Applied 2026-12-06:** 461 replaced, 2 comments retained (together, the 463 generic references), plus 56 Arabic كتابك retained, which is deferred (B-10). Reconciliation: `source-reference-cleanup.md` §1a. |
| `k8-k11-clarification.md` | — | — | Context, analysis and recommended wording for K-8 and K-11. Both approved and applied 2026-12-07. |
| `b2-owner-verification-2026-12-07.md` | All Qur'anic displays (B-2) | 218 records · 88 texts | The owner's manual verification against the Madinah Mushaf (2026-12-07). Covers wording (all verified), references (217 verified, 1 unresolved), and the passage-boundary classification of all 88 texts, the learner excerpt label, and what still needs attention. |
| `archive/` | Audit trail | — | Snapshots of `quran-verification-register.csv`, `b2-p1-verification-register.csv` and the B-2 workspace as they were before the owner's review was recorded. |
| `b2-p1-verification-register.csv` | Priority 1 Qur'anic display (B-2) | 22 | The 22 P1 rows of `quran-verification-register.csv`, recomputed from current source: displayed Arabic (exact), Explore-view text, complete/partial per the records, lesson and verse-store lines, EN/MS translations, empty checklist and decision columns. All `PENDING REVIEW`. The review document is [`../B2_P1_QURAN_VERIFICATION_WORKSPACE.md`](../B2_P1_QURAN_VERIFICATION_WORKSPACE.md). |
| `lesson-6-5-notice-localisation.md` | — | — | Lesson 6.5 Notice practice question localised to EN/BM (heading, question, choices, feedback). Exact before and after text; the Arabic examples are unchanged; B-2 status unchanged (2026-12-07). |
| `phase-2b-decisions-and-implementation.md` | Phase 2B learning experience, Phase B | — | The owner's decisions D-1…D-6 with the D-3 conditions; how each condition is implemented; the 7 questions shown only with a link to their lesson; where the build differs from the design; content gaps that remain (2026-12-07). |
| `phase-2b-final-presentation-audit.md` | Phase 2B, Phase B final presentation audit | — | Three audits with exact sources: challenge and practice feedback shared between correct and incorrect answers; the Malay notes on "QURRA supplementary example" labels; the spoiler classification of collapsed notes and notices. Proposals are kept separate. Owner decisions and their implementation are in `phase-2b-decisions-and-implementation.md` §9 (2026-12-07). |
| `phase-2b-shared-feedback-audit.csv` | Challenge or practice question | 412 | 67 challenges and 345 practice questions: stored EN/MS explanation, opening class, what was shown after a correct and an incorrect answer at audit time, problem, EN/MS source lines. |
| `phase-2b-spoiler-classification-review.csv` | Note or notice collapsed at audit time | 166 | Original EN/MS text, lesson, question id, matched answer, rule, review note, and Claude's assessment (159 clear · 5 possible · 2 likely false positive), not teacher-verified. The 7 borderline cases are open for owner/teacher review. |
| `phase-2b-word-analysis-gaps.csv` | Phase 2B learning experience, Phase A | 229 | One row per word on lesson-linked passages that have a word list: the existing lesson notes, quoted verbatim, and the status. 104 rows are "NO ANALYSIS — teacher content needed". This is a worklist for teachers; it contains no new analysis. The design is in [`../PHASE_2B_LEARNING_EXPERIENCE_DESIGN.md`](../PHASE_2B_LEARNING_EXPERIENCE_DESIGN.md) (2026-12-07, awaiting approval). |
| `lesson-7-5-improvements.md` | — | — | Three extra Lesson 7.5 changes (L7.5-A/B/C), **not** part of the 12. Exact before and after text, validation, and the owner's visual approval (2026-12-07). |
| `source-reference-cleanup.md` | — | — | Report on the lesson-content reference cleanup and the Malay notes for 2:233 and 12:32 |
| `practice-tab-question-bank.csv` | Practice question | 345 | Which questions the Practice tab offers (Phase D, stage 1; 2026-12-07): category, mapping eligibility, `includedInPracticeTab` and the reason for each exclusion. 278 included. Excluded: 55 not "standalone-ready" in the mapping, and 12 Qur'anic-application questions whose Qur'anic text is not in the owner-verified set. Generates `js/practiceData.js`. |
| `practice-category-mapping.csv` | Practice question | 345 | Final five-category mapping, with method and an owner-confirmation column |
| `phase-2a-decisions.md` | — | — | Approved and pending decisions, with sign-off fields |

## Conventions

- **`exampleId`** = `<lessonId>:<example|notice|challenge>:<ayahRef>`. It is unique; a lesson never shows the same ayah twice in the same role.
- **`displayedArabic` / `englishTranslation`.** What the learner actually sees:
  - Explanatory examples and word-tap notices show the verse store's text.
  - Challenges show the lesson's own `arabic` / `translation`.
  - Choice notices show only `promptAr`, with no translation.
- **`malaySource`.** Which Malay lesson package supplied the text that is displayed. The app shows the first Malay rendering it finds for an ayah, in lesson order, for every lesson that displays that ayah.
- **CSV encoding.** UTF-8 with a BOM, so Excel opens the Arabic correctly.
- **No new content.** No translation, focus word, explanation or topic was invented. Empty cells mean the source has no value.
