# Phase 2B — Qur'anic Examples learning experience: decisions and Phase B record

2026-12-07 · Working tree on top of commit `5cb3036` · **Not committed, not pushed, not deployed.**

- Design: [`../PHASE_2B_LEARNING_EXPERIENCE_DESIGN.md`](../PHASE_2B_LEARNING_EXPERIENCE_DESIGN.md) (Phase A).
- Teacher worklist: [`phase-2b-word-analysis-gaps.csv`](phase-2b-word-analysis-gaps.csv).

## 1. Owner decisions (2026-12-07)

All six Phase A decisions were approved by the content owner.

| # | Decision | Owner's conditions |
|---|---|---|
| D-1 | **Approved.** The learner collection is the 80 lesson-linked passages. The lessons that use a passage act as learning lenses. | The same passage may appear under several lessons, because each lesson teaches a different concept. The reviewer view keeps the 218 display records and 88 distinct texts. |
| D-2 | **Approved.** Excluded from the learner collection: the Lesson 6.5 practice exercise, the Home page Qur'anic card, and the three stored-only verses. | They stay in the reviewer view. Their existing records are preserved. |
| D-3 | **Approved with conditions.** Existing lesson notes, explanations, questions and feedback are shown in the example view. | 1. Preserve existing content word for word.<br>2. Attribute every note and explanation to its lesson (for example "From Lesson 4.3").<br>3. Do not present lesson notes as independently teacher-verified Qur'anic i‘rab.<br>4. Only show questions suitable for independent use.<br>5. Context-dependent questions keep their lesson context or link back to the lesson.<br>6. Never invent explanations, analyses or correct answers.<br>7. Show a clear message when analysis is not available: EN "Grammatical analysis is being prepared." / BM "Analisis tatabahasa sedang disediakan." |
| D-4 | **Approved.** Routes: `#/quran` (Discover), `#/quran/example/:id`, `#/quran/review` (reviewer view). | The reviewer view stays separate from the learner experience. |
| D-5 | **Approved.** No new storage in Phase B. | The lesson progress key is not modified. No example-level progress tracking. |
| D-6 | **Approved.** The teacher schema and `phase-2b-word-analysis-gaps.csv` are the official worklist for future analysis. | The schema covers category, grammatical role, i‘rab, sign (علامة), governing factor (عامل), relationships, why the word has its state, and draft / teacher-verified status. Only teacher-verified content may be shown as verified analysis. Missing analysis is never filled automatically. |

## 2. How each condition is implemented

| Condition | Implementation |
|---|---|
| D-1 | `qxPassages()` groups the 218 records by their Read-view text and keeps groups with a lesson and a reference: **80 passages, 134 lenses** (one per lesson × passage). |
| D-2 | The 6.5 record has no reference; the Home and stored-only records have no lesson. None of them reaches the learner view (tested: T084–T088 absent). `#/quran/review` still shows 218 / 88. |
| D-3.1 | Notes, notices, questions, options and feedback are inserted from the lesson data exactly as the lessons insert them. The test compares every displayed note (273), notice, question and option with the source. |
| D-3.2 | Every note, notice and question carries "From Lesson X · Qur'an Connection / Notice / Qur'an Challenge" (BM "Daripada Pelajaran X · …"). |
| D-3.3 | Every word panel with lesson notes ends with: "Lesson notes are shown exactly as written in the lesson. They are not a separate, teacher-verified analysis." Only `js/quranWordAnalysis.js` entries with status `teacher-verified` are labelled "Teacher-verified analysis"; that file is empty. |
| D-3.4 / D-3.5 | 125 of the 132 questions are offered as interactive. **7 depend on earlier lesson steps.** They are shown with their question text and a link, "Answer it in Lesson X" (list in §3). |
| D-3.6 | Nothing is generated. Words with no note show the owner's message; words explained only in another lesson show a link to that lesson's lens. |
| D-3.7 | EN "Grammatical analysis is being prepared." / BM "Analisis tatabahasa sedang disediakan." exactly, on every word with no analysis (166 word-views per language tested). |
| D-4 | `js/router.js`: `#/quran` → Discover, `#/quran/example/T###[/lesson]` → example view, `#/quran/review` → the existing collection page (unchanged apart from a back link and the eyebrow "Qur'an · Reviewer view"). The Qur'an nav item stays active on all three. |
| D-5 | No storage code. Tested: LocalStorage holds only `qurra-grammar:lang:v1` and `qurra-grammar:progress:v1`, unchanged after every interaction; `qgLessonSession` is never read or written. |
| D-6 | `js/quranWordAnalysis.js` holds the schema and an empty `QG_QURAN_WORD_ANALYSIS`. Tested with a temporary in-memory entry: a draft is not shown; a teacher-verified entry is shown with its badge. |

## 3. Questions that depend on their lesson (shown with a link, not as stand-alone)

| Record | Why |
|---|---|
| `1.1:challenge:108:1` | "Does this qualify as كلام according to what you learned?" |
| `1.4:notice:112:2` | "Both are the same type you just learned — can you see why?" |
| `2.2:notice:112:2` | "both share the property you just learned. Which one?" |
| `2.7:challenge:96:15` | "Does that match what you just learned?" |
| `4.3:challenge:7:149` | "Which category from this lesson's list…" |
| `5.4:challenge:1:1` | "…الذي يذكره كتابك" (the purpose your book names) |
| `5.8:challenge:1:6` | Asks about the next ayah (1:7), which is not shown with the 1:6 passage |

This classification is Claude's reading of the question text. The owner can move any record in or out of this list (`QX_CONTEXT_DEPENDENT` in `js/quranExamples.js`).

## 4. Differences from the Phase A design

- **The passage card is rendered by `js/quranExamples.js`, not by `qgRenderQuranVerse`.**
  - It reuses the same markup classes and styles (`.quran-verse`, `.qv-*`).
  - Reason 1: the shared component's buttons are handled by the lesson click handler, which assumes an active lesson session.
  - Reason 2 (at Phase B): its Read / Explore labels were hard-coded in English. The refinements (§7) localised the shared component, but the card still uses its own renderer, for reason 1.
- **Page order:** lens bar, then Passage (with Explore and the word panel), Grammatical focus, Apply, Continue. The word analysis sits inside the passage card (beside it on desktop, below it on mobile), so the words are not shown twice.
- **Word notes:** in a lens with both a Qur'an Connection note and a Notice note for the same word, both are shown, each labelled with its screen. In 75 cases the two texts differ.
- **Single-lesson passages** show the one lesson chip on mobile too. Several lessons switch to a dropdown on mobile.

## 5. Content gaps that remain (for teachers)

- **104 of 229 words** on passages with word lists have no lesson note. The worklist is `phase-2b-word-analysis-gaps.csv`.
- **31 passages have no word list,** so their words cannot be tapped:
  - 26 are challenge-only passages;
  - 3 are choice-only passages;
  - 2 are Qur'an Connection passages whose verse-store entry has no word list.
- **No structured analysis exists** (category, role, i‘rab, sign, عامل, relationships, why) for any word.
- **13 lesson notes have an empty or "—" label.** The explanation is shown without a label (Lessons 3.4, 3.5, 3.6, 8.5, 8.6, 8.7).
- **4 passages have no question in any lesson** (the Apply section says so).
- **Supplementary labels with a trailing note:** *(corrected 2026-12-07; an earlier version of this line said "five" labels and counted two developer comments in `js/quranData.js` as labels).* Three "QURRA supplementary example" labels carry an English note after the label: the "a portion of …" notes on 5:117, 33:1 and 2:255. None of the three is currently displayed. The owner approved Malay versions of these notes; see §9.

## 6. Pre-existing behaviour noted, not changed

- **Lesson 6.5's unresolved reference:** unchanged, and kept separate. The duplicate verse-store entries are untouched.
- Fixed by the refinements (§7), formerly listed here: the lessons' English-only Read / Explore controls in Malay mode, the untranslated "QURRA supplementary example" label, and the doubled feedback lead-ins ("Not quite. Not quite — …").

## 7. Phase B refinements (owner review, 2026-12-07)

| # | Refinement | Implementation |
|---|---|---|
| 1 | Seven context-dependent questions | Unchanged list and wording. The "Answer it in Lesson X" link (and the other lesson links on the page) now records where the learner came from. The lesson page then opens with "Back to the Qur'anic example: {ref}", which returns to the same passage and lens. The link disappears once the learner goes anywhere else. |
| 2 | Spoilers | A note or notice that gives away an answer on the same screen is collapsed behind "View lesson explanation", with the reason ("It gives the answer to Question N below…"). The text and its "From Lesson X" attribution stay visible and unchanged. The disclaimer stays visible. A note counts as a spoiler if it is a note on the correct word of a word-tap question, or if it contains the correct word or the Arabic correct option (diacritics ignored). It opens on its own once that question is answered (correctly, for word-tap). Notes for context questions stay collapsible. Notes that give nothing away are shown open as before. Result: 112 of 273 notes and 54 of 81 notices collapse. The Apply section now has its own frame (gold top rule, darker surface), separate from Understand. |
| 3 | Duplicated feedback lead-ins | Presentation only, in `renderAnswerFeedback` (lessons) and on the example page. Feedback that already starts "Right / Exactly / Correct / Betul / Tepat" keeps only the ✓ mark. Feedback that starts "Not quite / Belum tepat / Tidak tepat" shows no badge. The is-correct / is-incorrect colours are unchanged, and no text was edited. |
| 4 | Malay Read / Explore in lessons | `js/quranRender.js` uses the existing `quranRender.*` keys: mode toggle and its label, the word button label, the helper text, the word-detail label and "Why does this matter?". The English fallbacks are identical to the old literals. |
| 5 | Supplementary label | `quranRender.sourceLabelSupplementary` (EN "QURRA supplementary example", BM "Contoh tambahan QURRA"), applied by `qgLocalizeQuranSourceLabel`, so lessons, Home and the example page all use it. No other label changed. |

## 8. Count reconciliations

**A. 133 question records vs 132 learner questions.**
- The lessons contain 134 interactive items: 57 word-tap, 10 choice and 67 challenge.
- One of them is not Qur'anic: Lesson 5.4's choice notice uses the sentence «جَاءَتِ امْرَأَةٌ قَائِمٌ أَبُوهَا». So the Qur'anic register holds **133** question records (57 / 9 / 67).
- The learner view shows **132**. The missing one is `6.5:notice:unreferenced`. It has no Qur'anic reference and the owner classed it as an exercise, so it is excluded under D-2. This is intentional. It is still listed in `#/quran/review`.

**B. 108 excerpt-label records vs 70 labelled screens.**
- 110 register records have the read boundary "intentional partial excerpt" or "multiple ayahs combined".
  - Two of them are stored-only verse entries (`store:9:90`, `store:2:109`) that are never displayed. That leaves **108** displayed records: 107 learner records and the Home card (2:255).
- **70** counts something different. It is the number of passage × lesson screens (out of 134 per language) that show the label.
  - Several records share one passage screen: a lesson's Connection, Notice and Challenge can all use the same passage.
  - 56 of the 80 passages carry the label in Read.
  - The Explore-view label applies to passages T031, T056 and T061 (records from Lessons 4.11, 7.3, 7.5 and 10.4).
- No passage mixes labelled and unlabelled records. The test checks that the label appears on every lens screen of a labelled passage, in Read and, where required, in Explore, in both languages. No content was changed to make the counts match.

## 9. Final presentation decisions (owner, 2026-12-07)

These are the owner's decisions on the proposals in [phase-2b-final-presentation-audit.md](phase-2b-final-presentation-audit.md). That report and its two CSV inventories are kept unchanged as the audit record.

| Decision | Status | Implementation |
|---|---|---|
| **F-1: shared challenge and practice feedback** | Implemented | Display only, in `renderAnswerFeedback` ([js/lessonRender.js](../../js/lessonRender.js), `qgFeedbackDisplayText`). It applies to lesson challenges, Quick Practice and the Qur'anic Examples page.<br>The lead-in is matched only at the very start of the text and only when followed by " — ":<br>• after a **wrong** answer: "Right — / Correct — / Exactly — / Betul — / Tepat sekali — " is left out;<br>• after a **right** answer: "Not quite — / Belum tepat — / Tidak tepat — " is left out.<br>The rest of the text is shown exactly as stored: spelling, capitalisation, punctuation, quotation marks, digits and Arabic. *(Corrected 2026-12-07: the first version also capitalised the next letter, turning "p. 20" into "P. 20" and "ms. 20" into "Ms. 20". The owner asked for that to be removed.)* So, for example, Lesson 2.7 p4 after a wrong answer shows "p. 20: وإنما أُعرب المضارع؛ لمشابهته للاسم.", and Lesson 4.9 shows "\"the night\" is a specific…".<br>The badge ("Not quite." / "Belum tepat.", or "✓ Exactly." / "✓ Tepat sekali."), the state colour and the highlighted correct option still signal the outcome. Stored text is unchanged.<br>Affected, in each language: **55** challenges and **250** practice questions after a wrong answer, and **7** practice questions after a right answer. Nothing else changes. |
| **Malay supplementary-label notes** | Implemented | Three entries in `translations/ui-ms.json` → `quranRender.sourceLabelNotes` (5:117, 33:1, 2:255), using the owner's wording. The Arabic is identical to the stored English label.<br>`qgLocalizeQuranSourceLabel` ([js/lessonContentMs.js](../../js/lessonContentMs.js)) now uses the same exact-match note lookup for supplementary labels as for book labels. English is unchanged.<br>The labels are still not displayed anywhere: no new learner-facing location was added. |
| **Spoilers: 159 clear** | Kept collapsed | No change. |
| **Spoilers: 5 possible** | Kept collapsible; **provisional, needs owner/teacher review** | Listed in `QX_SPOILER_PROVISIONAL` ([js/quranExamples.js](../../js/quranExamples.js)) and marked `data-qx-provisional` on the page. Behaviour is unchanged. |
| **Spoilers: 2 likely false positives** | Shown by default | Listed in `QX_SPOILER_SHOW`. |
| **Context questions 5.4 and 5.8** | Kept collapsed | Their notices stay collapsed until the learner opens them, whatever else is answered (tested). |
| **Lesson 4.13** | Explicit association | `QX_SPOILER_ASSOCIATED["4.13:notice"] = ["4.13:challenge"]`. The notice stays collapsed until the challenge has been answered (and, as before, until the word-tap is answered correctly). |
| **Gold underline in Explore** | Unchanged | |

**The seven borderline cases, still open for owner/teacher review.** The classifications are Claude's reading of the text. None of them is teacher-verified.

| Audit # | Item | Assessment | Now |
|---|---|---|---|
| 160 | Lesson 1.6 · Qur'an Connection · note on وَلَمْ | Possible spoiler | Collapsible (provisional) |
| 161 | Lesson 1.6 · Notice · note on وَلَمْ | Possible spoiler | Collapsible (provisional) |
| 162 | Lesson 2.4 · Notice · note on وَلَمْ | Possible spoiler | Collapsible (provisional) |
| 163 | Lesson 4.8 · "What the lesson points out" | Possible spoiler | Collapsible (provisional) |
| 164 | Lesson 4.16 · Notice · note on اللَّهِ | Possible spoiler | Collapsible (provisional) |
| 165 | Lesson 1.6 · Qur'an Connection · note on يَلِدْ | Likely false positive | Shown |
| 166 | Lesson 1.6 · Qur'an Connection · note on يُولَدْ | Likely false positive | Shown |

**Resulting counts:** 110 of 273 notes and 54 of 81 notices start collapsed, in both languages. 2 notes that were collapsed are now shown. No note, notice, question or answer was deleted, rewritten or added.
