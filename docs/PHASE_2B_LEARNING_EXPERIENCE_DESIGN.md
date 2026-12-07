# Phase 2B — Qur'anic Examples: learning-experience design (Phase A)

2026-12-07 · Design proposal (Phase A). **The owner approved D-1…D-6 on 2026-12-07, with conditions on D-3.** Phase B is implemented in the working tree and is not committed. The decisions, conditions and implementation record are in [`content-audit/phase-2b-decisions-and-implementation.md`](content-audit/phase-2b-decisions-and-implementation.md); that record lists where the build differs from this design.

Companion data file: [`content-audit/phase-2b-word-analysis-gaps.csv`](content-audit/phase-2b-word-analysis-gaps.csv). It lists every word, on every passage that displays a word list, that has or lacks an existing grammatical note.

---

## 1. Audit findings

### 1.1 What exists today

| Layer | File | What it provides |
|---|---|---|
| Collection page | `js/quranCollection.js`, `js/quranCollectionIndex.js` | Reviewer-oriented list of 218 display records and 88 distinct texts: filters, search, three views, verification status. Reads all Arabic and translations live from app data. |
| Verse + word identity | `js/quranData.js` | Per ayah: surah, Arabic, translation, source label, and `words[{id, text, position}]`. **Identity only**: by design, this file holds no grammar. |
| Verse component | `js/quranRender.js`, `js/quranInteraction.js` | Read / Explore toggle. Tap a word to open a detail panel showing `conceptLabel` + `explanation` (+ optional `meaningEn`, `whyMatters`). The view state is in memory. |
| Lesson grammar | `js/lessonContent.js` (+ Malay packages) | Per lesson: `concept.termAr` (the focus), `quranExample {ayahRef, notice, wordNotes}`, `noticeInteraction` (word-tap or choice: question, correct answer, feedback, wordNotes), `quranChallenge` (question, options, correct answer, explanation). |
| Lesson rendering / engine | `js/lessonRender.js`, `js/lessonEngine.js` | Step renderers use one global `qgLessonSession` (step, answers). Answers live in memory; only lesson completion is stored. |
| Progress | `js/progress.js` | `qurra-grammar:progress:v1` = `{completedLessons: [...]}`. The language is stored in `qurra-grammar:lang:v1`. There is no other storage. |

### 1.2 Grammatical data actually available (measured)

**Per word: `wordNotes`, owned by each lesson, keyed by word id.**

- **273 notes**, every one with a `conceptLabel` and an `explanation`, and every one with a Malay version.
  - 123 are in Qur'an Connection screens.
  - 150 are in tap-a-word Notice screens.
- The **explanation is free text**, for example «نَّبْرَحَ — منصوب بـ«لن»، علامة نصبه الفتحة.».
  - It often contains the i‘rab, the sign and the governing word (عامل), but **not as separate fields**.
  - Splitting it into fields would mean interpreting it, and this design does not do that.
- **5 notes have a placeholder label** ("—"), in Lessons 1.8, 3.4 and 3.5. They mark words that are "outside this lesson's focus".
- **Notes are lesson-specific framing.** The same word can carry two different, equally true notes in two lessons (for example, 112:2 is used by 12 lessons). This is deliberate, and documented in the `quranData.js` header.

**Per passage** (a passage is a distinct Read-view text; there are 85, plus 3 Explore-only excerpts, making 88):

| | Passages |
|---|---:|
| Lesson-linked passages with a reference (the proposed learner unit) | **80** |
| … with a word list (tap-a-word is possible) | 49 |
| … with at least one existing word note | 46 |
| … with every word noted | 13 |
| … with at least one existing Qur'anic question (word-tap, choice or challenge) | 76 |
| … shown only as a Qur'an Challenge (text is a lesson field with no word list) | 26 |
| … used by more than one lesson | 22 (the most is 12, for 112:2) |
| Words on passages with a word list: total / with a note / **with no analysis** | 229 / 125 / **104** |

**Existing questions that can be reused, as-is, for "Apply":**

- 57 tap-a-word Notice questions: each has a correct word id and feedback.
- 9 choice Notice questions: each has options, a correct answer and feedback.
- 67 Qur'an Challenge questions: each has options, a correct answer and an explanation.
- All have Malay versions through the existing packages.

**Not available anywhere (missing data):**

- Separate fields for **category / role / i‘rab / sign / عامل**.
- **Word-to-word relationships** (for example مضاف ↔ مضاف إليه, ناسخ ↔ اسمه ↔ خبره).
- Word lists for the 26 challenge-only passages, so their words cannot be tapped.
- Any grammar for the 104 words that have no note.

### 1.3 Records outside the learner view (they stay in the reviewer view)

| Record | Why |
|---|---|
| `6.5:notice:unreferenced` | The owner classes it as a grammar exercise, not a Qur'anic example. Its reference is still unresolved (kept separate). |
| `home:card:2:255` | Not linked to any lesson. Its 2:255 text is a different excerpt from the 9.4 challenge. |
| `store:9:90`, `store:2:109`, `store:70:7` | Stored in the verse store but not used by any lesson |

### 1.4 Status of the grammar content

- **B-2 verified the Qur'anic text and references only.**
- The lesson grammar (word notes, questions, explanations) is the lessons' own content, reviewed in the Phase 2A audit (K-1…K-12). It has **not** been separately teacher-verified as Qur'anic i‘rab.
- **Owner decision needed (D-3):** may existing lesson content be shown in the example view as an approved source?

---

## 2. Proposed learner journey

```
 DISCOVER ──▶ UNDERSTAND ──▶ EXPLORE ──▶ APPLY ──▶ CONTINUE LEARNING
 #/quran      example view    tap words   reuse     link to the lesson
 browse by    passage + focus  (notes of   existing  (opens at its start)
 topic/part   + lesson lens    this lens)  questions
```

- Every stage is optional. Nothing is locked, and there are no prerequisites.
- **Unit = a passage**, not a record.
  - One example page groups every lesson that uses that text.
  - Each lesson is a **lens**: its own focus, notes and questions. Lessons are never merged into one analysis, so no lesson's framing is overwritten.
- **Reviewer tools move** to `#/quran/review`. That route keeps everything that exists now (218 / 88, filters, search, three views, verification status), unchanged.

---

## 3. Desktop layout

### 3.1 Discover (`#/quran`)

```
┌ sidebar ┐┌──────────────────────────────────────────────────────────────────┐
│ Home    ││ QUR'AN                                                           │
│ Learn   ││ Qur'anic Examples                                                │
│▶Qur'an  ││ See the grammar you are learning at work in the Qur'an.          │
│ Practice││ [ Search passages, references, lessons…                      🔍 ] │
│ Progress││                                                                  │
│         ││ BROWSE BY PART                                                   │
│         ││ ┌01 Foundations┐┌02 I'rab & Bina'┐┌03 Signs of I'rab┐ …  (10)      │
│         ││ │ الأساسيات   ││ الإعراب والبناء ││ علامات الإعراب │               │
│         ││ │ 7 passages  ││ 8 passages      ││ 12 passages    │               │
│         ││ └─────────────┘└────────────────┘└────────────────┘              │
│         ││                                                                  │
│         ││ BROWSE BY GRAMMATICAL TOPIC   (lesson focus terms, by part)      │
│         ││ [الكلام] [الاسم] [الفعل] [الحرف] [المعرب والمبني] [إنّ وأخواتها] … │
│         ││                                                                  │
│         ││ PASSAGES · Part 1 — Foundations                         7 of 80  │
│         ││ ┌───────────────────────────────┐┌───────────────────────────────┐│
│         ││ │ AL-IKHLAS 112:2               ││ AL-KAWTHAR 108:1              ││
│         ││ │          اللَّهُ الصَّمَدُ     ││   إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ ││
│         ││ │ Seen in 12 lessons · الكلام … ││ Seen in 6 lessons             ││
│         ││ │ ◆ 2 words explained  ◆ 9 Qs   ││ ◆ 5 Qs                        ││
│         ││ │                   Explore →   ││                   Explore →   ││
│         ││ └───────────────────────────────┘└───────────────────────────────┘│
│         ││                                                                  │
│         ││ ─ Reviewer view (verification details) →  (small, footer)        │
└─────────┘└──────────────────────────────────────────────────────────────────┘
```

**About the numbers in this wireframe.**

- Per-part passage counts are measured. A passage used in several parts counts in each one, so the counts add up to more than 80:
  - Part 1: 7 · Part 2: 8 · Part 3: 12 · Part 4: 21 · Part 5: 6
  - Part 6: 10 · Part 7: 9 · Part 8: 15 · Part 9: 10 · Part 10: 10
- "Seen in 12 lessons" (112:2) and "Seen in 6 lessons" (108:1) are measured.
- The word and question counts on the cards are placeholders only. In the app they would be computed live from the lesson data.

### 3.2 Example view (`#/quran/example/T031`)

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ ← Qur'anic Examples                                                          │
│ DISCOVER · UNDERSTAND · EXPLORE · APPLY · CONTINUE   (section anchors, not steps)│
├──────────────────────────────────────────────────────────────────────────────┤
│ A  THE PASSAGE                                                                │
│  LUQMAN 31:13  [Selected Qur'anic excerpt]  [From Mutammimat… (p. 145)]       │
│              [ Read | Explore ]                                               │
│     وَإِذْ قَالَ لُقْمَانُ لِابْنِهِ وَهُوَ يَعِظُهُ يَا بُنَيَّ لَا تُشْرِكْ بِاللَّهِ │
│  "And [mention] when Luqman said to his son …"                                │
├──────────────────────────────────────────────────────────────────────────────┤
│ B  GRAMMATICAL FOCUS          Seen in:  (● 4.11 المنادى)  ( 7.x … )  ← lenses │
│  المنادى · Part 4 — Ism Mu'rab · Lesson 4.11 "The Called-To Noun (Munada)"    │
│  What the lesson points out:  (existing quranExample.notice, verbatim)        │
├───────────────────────────────────────────┬──────────────────────────────────┤
│ C/D  UNDERSTAND THE STRUCTURE             │  WORD ANALYSIS                   │
│  Tap a highlighted word.                  │  بُنَيَّ                          │
│    يَا  [بُنَيَّ]  لَا  تُشْرِكْ  بِاللَّهِ   │  منادى منصوب   ← conceptLabel    │
│   ▔▔▔  ███████  ···   ·····   ······      │  بُنَيَّ — المنادى, مضاف إلى ياء   │
│   gold underline = explained in this lens │  المتكلم, منصوب. ← explanation    │
│   filled = selected · dotted = not yet    │  Source: Lesson 4.11              │
│   prepared                                │  ─────────────                   │
│                                           │  (unexplained word tapped:)      │
│                                           │  "Analysis for this word has not │
│                                           │   been prepared yet."            │
├───────────────────────────────────────────┴──────────────────────────────────┤
│ E  APPLY WHAT YOU LEARNED      (this lens's existing questions)               │
│  1. Tap the word that is المنادى here.        (word-tap, from 4.11 Notice)    │
│  2. Qur'an Challenge question …                (from 4.11, if this text)      │
│  Feedback = the lesson's own feedback/explanation. No scoring, no mastery.    │
├──────────────────────────────────────────────────────────────────────────────┤
│ F  CONTINUE LEARNING   [ Open Lesson 4.11 → ]   Other lessons using this text │
│    ‹ Previous passage                                    Next passage ›       │
└──────────────────────────────────────────────────────────────────────────────┘
```

## 4. Mobile layout (390 px)

```
┌──────────────────────────┐
│ ← Qur'anic Examples   EN│BM│
│ LUQMAN 31:13             │
│ [Selected Qur'anic excerpt]│
│ [ Read | Explore ]       │
│  وَإِذْ قَالَ لُقْمَانُ لِابْنِهِ │
│  وَهُوَ يَعِظُهُ يَا بُنَيَّ لَا  │
│      تُشْرِكْ بِاللَّهِ        │
│ "And [mention] when …"   │
├──────────────────────────┤
│ FOCUS  المنادى            │
│ Lens: [4.11 ▾]           │
│ Part 4 · Lesson 4.11     │
│ ▸ What the lesson points out│
├──────────────────────────┤
│ UNDERSTAND               │
│ يَا [بُنَيَّ] لَا تُشْرِكْ بِاللَّهِ│
│ ┌ bottom sheet on tap ─┐ │
│ │ بُنَيَّ · منادى منصوب  │ │
│ │ explanation …        │ │
│ │ Source: Lesson 4.11  │ │
│ └──────────────────────┘ │
├──────────────────────────┤
│ APPLY  (1 of 2)          │
│ Tap the word that is …   │
├──────────────────────────┤
│ [ Open Lesson 4.11 → ]   │
│ ‹ Prev        Next ›     │
├──────────────────────────┤
│ Home Learn Qur'an Pr. Pg.│ (existing bottom nav)
└──────────────────────────┘
```

- Single column. The lens selector becomes a dropdown.
- The word analysis opens as an inline panel below the passage, not a side column.
- Arabic stays large and RTL. The page must not scroll horizontally.

---

## 5. Example interaction design

| Element | Behaviour | Data |
|---|---|---|
| Passage | Existing `qgRenderQuranVerse` (Read / Explore, excerpt label, source label, translation). The Arabic is read live; nothing is copied. | Verse store, or the lesson field for challenge-only passages (a static block, no word tapping) |
| Lens chips | One per lesson that uses this text. Switching changes the focus, notes and questions. The default lens is the lowest lesson number. | `concept.termAr`, curriculum titles |
| Word states | **Selected:** gold fill. **Explained in this lens:** gold underline. **Explained only in another lens:** faint underline, with "Explained in Lesson X" and a switch. **Not prepared:** dotted, with an honest message. | `wordNotes` of the active lens |
| Word analysis panel | Shows `conceptLabel` and `explanation` **verbatim**, with "Source: Lesson X". No fields are inferred. The structured fields (category / role / i‘rab / sign / عامل / relationships) appear only once teacher-verified data exists. | `wordNotes`, or future verified data |
| Related words | **Phase B:** none shown, because there is no relationship data. Later, highlighted from teacher-verified relationship data. | Missing (see §6) |
| Apply | The lens's existing questions, re-rendered with **separate, in-memory answer state** (never `qgLessonSession`), using the lesson's own feedback. | `noticeInteraction`, `quranChallenge` |
| Continue | A lesson link (opens at the lesson's start), other lenses, previous/next passage | Curriculum |

The page does not show lexical meanings (`meaningEn` is never shown in this view). QURRA Grammar is not a vocabulary tool; QURRA Mufradat stays separate.

---

## 6. Available vs missing data, and the proposed teacher content

| Feature | Available now | Missing (needs teacher-verified content) |
|---|---|---|
| A Passage | All 80 passages: Arabic, reference, translation (EN; BM except 12:32), excerpt label, source label | — |
| B Focus | All 80 (lesson `concept.termAr`, part, lesson) | — |
| C/D Word analysis | 125 of the 229 words have the lesson's free-text note | 104 words with no analysis. Structured fields for **all** words. Word lists for the 26 challenge-only passages. |
| D Relationships | — | All |
| E Apply | 76 of 80 passages (133 existing questions) | Question types 1–5 for passages that lack them. Any new question needs teacher-written answers. |
| F Continue | All 80 | — |

**Proposed schema for future teacher content**

- A new file, `js/quranWordAnalysis.js`, keyed by word id.
- Each entry is shown **only** when `status === "teacher-verified"`.
- The analysis stays independent of lessons, so lesson notes keep their own framing.

```js
"31-13-w2": {
  status: "draft" | "teacher-verified",
  reviewer: "", reviewDate: "",
  category:   { ar: "اسم",            en: "", ms: "" },
  role:       { ar: "منادى",           en: "", ms: "" },
  irab:       { ar: "منصوب",          en: "", ms: "" },
  sign:       { ar: "الفتحة المقدّرة …", en: "", ms: "" },
  amil:       { ar: "…", wordId: "31-13-w1" },        // only where established
  relations:  [{ type: "مضاف إليه", wordId: "…" }],
  why:        { ar: "", en: "", ms: "" }
}
```

Teachers would fill it in from `phase-2b-word-analysis-gaps.csv`, starting with the 104 words that have no analysis. Claude generates no analysis.

---

## 7. Proposed implementation architecture (Phase B)

- **Routes** (`js/router.js`):
  - `#/quran`: Discover (new landing).
  - `#/quran/review`: the existing collection, moved unchanged.
  - `#/quran/example/<textGroupId>`: example view.
  - The text-group ids (T001…) come from the register, so they are stable.
- **Modules:**
  - `js/quranExamples.js` (new): builds the passage model at runtime from `QG_QURAN_COLLECTION_INDEX` and the lesson content. It holds the Discover and Example renderers and the lens and answer state (in memory).
  - `js/quranCollection.js`: stays the reviewer view (route change only).
- **Reuse:**
  - `qgRenderQuranVerse` and `qgMergeWordNotes`, with new instance ids (`qx-<T>-<lesson>`), so the example view never disturbs lesson views.
  - The choice / word-tap / challenge renderers are adapted to take an answer-state object, so the global `qgLessonSession` is untouched.
- **Styles:** `css/quranExamples.css`, using the existing tokens only.
- **Strings:** a `quranExamples` section in `translations/ui-ms.json` (EN fallbacks in the code, same pattern as now).
- **Storage:** **none in Phase B.**
  - If example-level progress is wanted later, the proposal is a separate key, `qurra-grammar:quran-examples:v1`, holding `{viewed:[ids], answered:{id:optionId}}`, used only to show "explored" ticks.
  - It would never feed lesson progress or mastery. It is not implemented without approval.

---

## 8. Risks and recommendations

| Risk | Mitigation |
|---|---|
| Lesson notes and questions are not teacher-verified as Qur'anic i‘rab | Label them "From Lesson X" and show them verbatim. Owner decision D-3. |
| Half of the words have no analysis, so pages could feel empty | Highlight only the words explained in this lens, and give an honest "not yet prepared" message. Prioritise teacher content using the gap CSV. |
| Merging different lessons' notes could contradict or overwrite framing | Lenses: one lesson at a time, never merged |
| 26 challenge-only passages have no word list | A static passage with its question; no tapping. Do not build word lists from the verse store, because the texts differ. |
| Answering in the example view could alter lesson state | Separate in-memory state, and a test that `qgLessonSession` and the progress key are unchanged |
| Notes mixing Arabic and English (BiDi) | Existing `qgIsolateArabicText`, plus the BiDi audit extended to the new routes |
| Placeholder labels ("—") in 5 notes | Show the explanation without a label. List them for teacher review. |
| Verification information confusing learners | Moved to `#/quran/review`. Learners see only the excerpt label. |
| Scope creep into a vocabulary tool | `meaningEn` is never shown. The panel shows grammar only. |

## 9. Decisions needed from the owner

> **Outcome (2026-12-07):** all six were approved, D-3 with seven conditions. See [`content-audit/phase-2b-decisions-and-implementation.md`](content-audit/phase-2b-decisions-and-implementation.md).

| # | Decision | Recommendation |
|---|---|---|
| D-1 | Learner unit = **passage** (80), with lessons as lenses. The reviewer view keeps 218 / 88. | Approve |
| D-2 | Exclude the 6.5 exercise, the Home card and the 3 stored-only verses from the learner view (they stay in the reviewer view) | Approve |
| D-3 | Existing lesson word notes, questions and feedback may be shown in the example view, attributed "From Lesson X" | Approve; or restrict to teacher-verified content only, which would leave the view mostly empty |
| D-4 | Routes: `#/quran` (Discover), `#/quran/example/<T>`, `#/quran/review` | Approve |
| D-5 | No new storage in Phase B; the example-progress key is decided in Phase C | Approve |
| D-6 | Teacher-content schema (§6) and the gap CSV as the work list | Approve the schema; teachers fill it in later |
