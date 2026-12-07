| 10.10:p3 | 14427 || 10.10:p2 | 14420 || 10.10:p1 | 14408 || 10.5:p2 | 13678 || 9.5:p5 | 12981 || 9.5:p3 | 12962 || 9.5:p2 | 12955 || 9.3:p4 | 12610 || 8.7:p3 | 11873 || 7.7:p5 | 10649 || 4.15:p3 | 6294 || 4.6:p3 | 5015 || 4.6:p2 | 5003 || 4.1:p3 | 4238 || 3.8:p2 | 4039 || 1.7:p4 | 1298 |# QURRA Grammar — Qur'anic Examples & Practice: Content Preparation Audit (Phase 1)

| | |
|---|---|
| Source commit | `5cb3036` (main) |
| Date | 2026-12-06 |
| Scope | Audit and documentation only. No lesson content, translation, Qur'anic Arabic, practice question, code, style or storage key was changed. |
| Data files | [`docs/content-audit/`](content-audit/README.md): `quranic-examples.csv`, `verse-translations.csv`, `practice-questions.csv`, `topic-taxonomy.json`, `summary.json` |

Confirmed product decisions this audit follows:

- Keep the existing English and Malay Qur'an translations.
- Use an **80%** practice mastery threshold.
- Defer sentence-construction and word-order exercises.
- Start with content preparation.

---

## 1. Executive summary

**The curriculum is ready to feed a Qur'anic Examples collection and a Practice bank, after a set of review decisions.**

What is already in good shape:

- **All lessons are covered.** All 88 lessons are present and every lesson maps to exactly one of the 10 Parts.
- **Practice data is complete.** Every one of the 345 practice questions has:
  - an English and a Malay prompt;
  - a correct answer that resolves;
  - an explanation in both languages.
- **Most items can stand alone.** Of the 213 Qur'anic displays inside lessons, 98 are ready once the global checks below are done. Of the 345 practice questions, 290 are already standalone-ready.

What blocks a clean standalone release:

1. **No translation source is documented.**
   - None of the 76 English verse translations names a published source.
   - The Malay translations were produced from the English during the project's own translation passes (`translations/README.md` §4). None of them names a published source either.
   - No translation was changed or filled in.
2. **Four verses have no Malay translation.** One of them, **12:32**, is reachable today (Lesson 9.4's notice). The other three (9:90, 2:109, 70:7) are not used by any lesson.
3. **Some ayahs are displayed in different forms.**
   - 18 verses have more than one Malay rendering across lessons, and 10 have more than one English rendering.
   - 9 challenges show Arabic that differs from the verse store's copy of the same ayah.
4. **Source labels need a wording decision.**
   - 54 verse labels say "From your reference book (p. N)…".
   - These labels are not localized, so Malay learners see them in English.
   - The Malay lesson packages already name the book: *Mutammimat al-Ajurrumiyyah*.
5. **Partial ayahs are not labelled consistently.** Only 5 verse labels say an ayah is partial. 190 lesson displays have no completeness statement, and 2 choice notices show unlabelled fragments.
6. **Twelve known content issues need an approval decision.** They include:
   - the 7.6 missing negation;
   - garbled tokens in 9.3 and 9.4;
   - the 3.6 lead that contradicts its own breakdown;
   - three newly found practice issues: 4.17:p2, 7.5:p3 and 8.6:p3.
   - None was corrected. Proposed corrections are listed in §9.

---

## 2. Verified inventory

All counts were produced by script from the live data files and cross-checked against the earlier architecture audit.

| Item | Count | Source |
|---|---|---|
| Parts | 10 | `js/data.js` `QG_CURRICULUM` |
| Lessons | 88 (all have content) | `js/lessonContent.js` `QG_LESSON_CONTENT` |
| Verses in the verse store | 76, from 42 surahs | `js/quranData.js` `QG_QURAN_VERSES` |
| — with word-level data | 65 | |
| — not used by any lesson | 3 (9:90, 2:109, 70:7) | |
| Lessons with an explanatory Qur'an step (`quranExample`) | 81 | |
| Lessons with no Qur'anic content | 7 (2.1, 5.1, 5.6, 6.1, 7.1, 10.2, 10.9) | |
| Notice steps | 67 = 57 word-tap + 10 choice | |
| Qur'anic challenges | 67 | |
| **Qur'anic displays inventoried** | **213** = 81 explanatory + 57 word-tap notices + 8 choice notices + 67 challenges | `quranic-examples.csv` |
| Choice notices not inventoried | 2: 5.4 (non-Qur'anic sentence); 6.5 (two verses, no reference given) | |
| Practice questions | 345 = 158 true/false + 187 multiple-choice | |
| — per lesson | 3 (38 lessons), 4 (20), 5 (29), 6 (1) | |
| — options per multiple-choice question | 2 (10), 3 (166), 4 (11) | |
| Home page Qur'an card | 1 (opening of 2:255; separate data) | `js/data.js` `QG_HOME_QURAN_EXAMPLE` |

Questions per Part:

| Part | Questions |
|---|---|
| 1 foundations | 39 |
| 2 irab-bina | 34 |
| 3 signs-of-irab | 36 |
| 4 ism-murab | 55 |
| 5 tawabi | 28 |
| 6 nawasikh | 28 |
| 7 fil-murab | 29 |
| 8 asma-mabni | 40 |
| 9 afal-mabni | 25 |
| 10 huruf | 31 |

**Are all 88 lessons represented?**

- **Practice:** yes. Every lesson has practice questions.
- **Taxonomy:** yes. Every lesson is the evidence for exactly one topic.
- **Qur'anic examples:** 81 lessons. The 7 lessons with no Qur'anic content (listed above) have no Qur'anic examples to collect.

Validation checks (all passed; recorded in `summary.json`):

- example IDs are unique;
- question IDs are unique;
- every lesson maps to its curriculum Part;
- all 88 lessons have content;
- every lesson belongs to exactly one topic;
- every example's primary topic comes from its own lesson;
- no secondary topic is one taught after the example's lesson;
- no Malay text was filled in where the lesson package has none;
- every inventoried ayah exists in the verse store.

---

## 3. Qur'anic example inventory

File: `content-audit/quranic-examples.csv` (213 rows). It has every field in the brief, plus traceability columns: source file and line, and verse-store line.

### 3.1 How fields were derived (no invention)

**Arabic shown.** This is what the app actually renders:

| Display type | Arabic shown |
|---|---|
| Explanatory examples and word-tap notices | The verse store's Arabic (`renderQuranConnectionStep` and `renderNoticeStepWordTap` call `qgGetLocalizedQuranVerse`) |
| Challenges | The lesson's own `arabic` |
| Choice notices | `promptAr` |

**English translation.** The verse store's translation, except for challenges, which show their own.

**Malay translation.** For non-challenge displays this is the Malay layer the app builds. It takes the first `quranExample` or `quranChallenge` Malay rendering for that ayah, in lesson order. `malaySource` names the lesson that supplied it. Challenges show their own lesson's Malay.

**Focus words.** Taken only from data that already exists:

| Display type | Focus words | Rows |
|---|---|---|
| Word-tap notice | `correctWordId` | 57 |
| Challenge | The correct option's Arabic, where it exactly matches a word in the verse store (method recorded in `focusSource`) | — |
| Explanatory example | None. The lesson annotates words but does not single one out; the annotated words are listed in `wordNotes`. | — |
| Choice notice | None. The answer is an option, not a verse word. | — |

**Word notes.** Each word ID with the lesson's `conceptLabel`. Lesson-specific explanations stay in the source file.

**Explanation.**

| Display type | Explanation used |
|---|---|
| Explanatory example | `notice` |
| Notice | `correctFeedback` |
| Challenge | `explanation` |

The Malay column shows only whether a Malay version exists.

**Concept.** The lesson's own `concept.termAr`.

**Source.**

| Field | Values |
|---|---|
| `sourceKind` | Reference-book citation (56 verses) or QURRA supplementary example (20 verses) |
| `sourcePage` | The page number given in the label |
| `sourceLabel` | The label text |

### 3.2 Complete vs. partial ayah

| `ayahCompleteness` | Rows | Meaning |
|---|---|---|
| not documented — verify against a mushaf | 190 | Nothing in the data says whether the text is complete. A human must check it against a printed mushaf. |
| displayed text differs from verse store — verify | 9 | The challenge shows a different form of the ayah (see §8). |
| partial (documented in source label) | 6 | The label says "portion", "shown here with…" or similar: 2:233 (×2), 5:117, 33:1, 12:32, 2:255. |
| matches verse store | 5 | Choice notices whose text equals the verse store's. |
| fragment shown without a partial-ayah label | 2 | 2.7 notice (2:233); 6.3 notice (20:91). |
| two consecutive ayahs joined | 1 | 5.8 notice (1:6–7). |

### 3.3 Standalone readiness

| Status | Rows | Meaning |
|---|---|---|
| ready after global checks | 98 | No item-specific issue. Needs only the collection-wide decisions: translation provenance, partial-ayah verification and source-label wording. |
| needs item review | 107 | At least one item-specific reason, listed in `reviewReasons`. |
| must remain in lesson context | 8 | All 8 choice notices. They show a phrase with no translation and no word data. |

`reviewReasons` counts. One row can have several reasons.

| Reason | Rows |
|---|---|
| Explanation uses lesson-flow or book-reference wording ("Lesson 3", "the book", "your book", "next lesson", "you met"…) | 90 (+3 choice-notice feedback) |
| Displayed Malay comes from another lesson, and this lesson's own Malay rendering differs and is never shown | 25 |
| Challenge shows its own English, which differs from the verse store | 10 |
| Challenge shows its own Arabic, which differs from the verse store | 9 |
| Lesson-level Arabic and English differ from the verse-store text actually displayed: 2.7 (2:233), 7.3 (20:91), 7.5 (4:133), 10.4 (20:91) | 4 |
| No Malay translation available: 9.4 notice (12:32) | 1 |
| Label documents a citation correction (8.7 challenge, الحديد:18) | 1 |

### 3.4 Reuse of the same ayah

| Ayah | Lessons using it |
|---|---|
| 112:2 | 10 |
| 1:2 | 7 |
| 108:1 | 5 |

A collection view should group examples by ayah, so the same ayah can carry several lesson explanations. It should not show duplicate cards.

---

## 4. Translation audit

File: `content-audit/verse-translations.csv`. One row per verse-store verse (76), plus the Home card (77 rows).

**Provenance.**

- **English.** No source is given in the code, the content files or the README. Some lesson comments mention a reference-book scan, but that is the grammar book, not a translation.
- **Malay.** `translations/README.md` §4 says verse translations were "translated faithfully from the existing English meaning into standard, published-register Malay Qur'an-translation style". That makes them derived translations with no named published source.

| Category | English | Malay |
|---|---|---|
| 1 — exists, source documented | 0 | 0 |
| 2 — exists, source undocumented | 76 + Home card | 72 + Home card |
| 3 — missing | 0 | 4: **12:32** (shown in the 9.4 notice; falls back to English), 9:90, 2:109, 70:7 (unused) |
| 4 — needs human review (also counted in 2 or 3) | 25 rows, listed below | |

The 25 rows that need human review:

- **Several English renderings of the same ayah (10 verses):** 112:1, 2:233, 5:23 (3 versions), 7:149, 2:207, 31:13, 28:21, 20:91, 4:133, 4:28.
- **Several Malay renderings of the same ayah (18 verses):**
  - 3 versions: 112:3, 94:1, 4:28.
  - 4 versions: 112:1.
  - 2 versions: 112:2, 108:1, 2:233, 5:23, 2:207, 31:13, 28:21, 110:2, 33:22, 20:91, 34:51, 26:50, 9:40, 23:112.
- **Partial ayahs where the translation covers only the shown portion:** 2:233, 5:117, 33:1, 12:32, 2:255.
- **Home card:** shows the opening of 2:255 without a partial label, from data separate from the verse store's 2:255.

**What this audit did not do.**

- It did not choose between variants.
- It did not fill any missing translation.
- It did not edit wording.

Every variant is listed verbatim, with the lessons it comes from, in `malayVariants` and `englishOtherVariants`.

**Recommended human actions** (decisions, not edits):

1. Record a provenance statement for the English, even if it is "QURRA's own rendering". Do the same for the Malay: "QURRA rendering, derived from the English (translation pass, 2026)".
2. For each multi-variant ayah, decide whether a standalone collection shows:
   - (a) the one canonical rendering the app already displays; or
   - (b) each lesson's own rendering beside that lesson's explanation.
   - The current app does (a) for explanatory steps and (b) for challenges.
3. Have a qualified translator supply the Malay for 12:32 *before* it appears in any standalone view. Until then, the English fallback should stay visibly marked.

---

## 5. Controlled topic taxonomy

File: `content-audit/topic-taxonomy.json` (56 topics).

**How the topics were built.**

- Topics come from the lessons' own concepts (`concept.termAr`), not from reading the verses.
- Each topic lists the lessons that teach it. A topic that spans Parts names all its lessons:
  - الحرف: 1.6, 10.1
  - البناء: 2.3, 8.1
  - حروف الجر: 4.16, 10.3
  - العطف: 5.5, 5.6, 10.8
  - إنّ: 6.4, 10.6
  - لا النافية للجنس: 6.6, 10.7
  - نواصب المضارع: 7.3, 10.4
  - جوازم المضارع: 7.4, 7.5, 10.5
  - العامل: 10.2, 10.9, 10.10
- Every lesson is the evidence for exactly one topic.

**How topics are assigned to an example.**

- **Primary topic.** The topic of the example's own lesson.
- **Secondary topics.** At most 2, found only in that lesson's own word-note labels for the ayah, or in the challenge's correct answer. Each is matched against a short list of grammatical terms per topic (`secondaryKeywords`). A topic taught *after* the lesson is never added.
  - 66 examples have at least one secondary topic.
  - States, signs and مبني/معرب are deliberately not matched as secondary topics, because they appear in almost every label.
- **Example type.** `exampleType`: explanatory example / notice (word-tap) / notice (choice) / challenge.

**No vocabulary scope.** No word, root, lexical or meaning tags exist anywhere in these files. The keywords are grammatical terms only. This keeps QURRA Grammar clear of the Mufradat app's territory.

**Flagged for review.**

- **12 overview topics** (map or comparison lessons): المعرب والمبني، علامات الإعراب، المرفوعات، المنصوبات، المجرورات، التوابع، النواسخ، كان↔إنّ، الفعل المعرب، الأسماء المبنية، بناء الفعل، العامل. Decide whether examples from these lessons keep the overview as their primary topic or take the more specific topic they demonstrate (19 examples).
- **30 examples** have a `topicReview` note:
  - 19 come from overview lessons;
  - 8 have word notes that mention a topic taught later (not tagged);
  - 4 had more than two candidates (the two most frequent were kept);
  - one example can carry more than one note.

---

## 6. Practice question inventory

File: `content-audit/practice-questions.csv` (345 rows).

**Every question has all required data.**

| Field | Available | Missing |
|---|---|---|
| English prompt | 345 | 0 |
| Malay prompt | 345 | 0 |
| Malay option labels | 345 | 0 |
| Correct answer that resolves | 345 | 0 |
| English explanation | 345 | 0 |
| Malay explanation | 345 | 0 |

### 6.1 Standalone eligibility

| Status | Count |
|---|---|
| standalone-ready | 290 |
| ready after minor wording adjustment | 35 |
| must remain in lesson context | 16 |
| requires content clarification | 4 |

All 345 prompts were read individually. The non-default statuses are explicit decisions, with the reason in `reviewNotes`. §7 lists the "lesson context" and "clarification" items.

**Wording adjustments (35).**

- **34** are phrasings like "your book", "the reference text's own example", "according to this Part" or "بحسب كتابك". They read oddly outside a lesson but test real grammar.
- **1** is 8.7:p2, which quotes 38:75 without brackets, a citation or full diacritics.

**Explanations that say "your book" (37).** These were noted without downgrading the question, because the explanation appears only after answering.

**Unmarked Qur'anic phrases (5).** Five questions quote a Qur'anic phrase without ﴿ ﴾ or a citation: 5.5:p3, 8.4:p4, 8.4:p5, 8.5:p4, 8.6:p4. They stay standalone-ready, with a note to add the citation.

### 6.2 Proposed categories

| Category | Count | Rule used |
|---|---|---|
| Identification | 36 | Part 1 questions (what type of word / which sign) |
| Grammatical roles | 91 | Parts 4–6 questions about a word's role (فاعل، خبر، مفعول، نعت، اسم كان…), and Part 8 "محل" questions |
| Grammatical reasoning | 168 | Questions about why or how a state, sign or building happens (mainly Parts 2, 3, 7, 9, 10), and Parts 4–6 "why" questions |
| Qur'anic application | 50 | The prompt contains ﴿ ﴾, an ayah reference, a surah name or the Basmala, or quotes a verse-store ayah. Unmarked Qur'anic quotes were overridden by hand. 4.17:p2 was excluded because its brackets are wrong. |

**Category fit:**

- 173 questions are **applied**: they analyse a given Arabic word or phrase.
- 172 are **concept recall**: they test a rule or definition, with no example to analyse.

The four categories in the brief describe the applied questions well. For the concept-recall questions they work, but loosely. See decision D-6.

---

## 7. Context-dependent items

### 7.1 Practice questions that must stay in lesson context (16)

| Question | `lessonContent.js` line | Why |
|---|---|---|
| 1.7:p4 | 1298 | Asks how many signs *this lesson* teaches in depth |
| 3.8:p2 | 4039 | How many signs *this Part* covered |
| 4.1:p3 | 4238 | What *this lesson set* covers |
| 4.6:p2 | 5003 | How many roles *this lesson set* covers |
| 4.6:p3 | 5015 | What *this lesson set* covers |
| 4.15:p3 | 6294 | What *this lesson set* covers |
| 7.7:p5 | 10649 | The central model "repeated throughout this Part" |
| 8.7:p3 | 11873 | "In the same ayah" depends on the previous question (8.7:p2) |
| 9.3:p4 | 12610 | Asks whether a rule is in the matn or a note (a question about the source, not grammar) |
| 9.5:p2 | 12955 | Refers to "2:21" by number only; needs the verse shown |
| 9.5:p3 | 12962 | Same as 9.5:p2 |
| 9.5:p5 | 12981 | What "the source actually supports" across Parts 8–9 |
| 10.5:p2 | 13678 | Why *this lesson* limits itself to إنْ |
| 10.10:p1 | 14408 | The chain that organised every lesson in this Part |
| 10.10:p2 | 14420 | Refers to "9:40" by number only |
| 10.10:p3 | 14427 | Completing the curriculum map |

**Recovery options.**

- **9.5:p2, 9.5:p3, 10.10:p2.** These could become standalone if a future Practice view displays the referenced verse. That is a display change, not a content change.
- **Others.** Keep them lesson-only.

### 7.2 Practice questions that need content clarification (4)

These are listed with proposed corrections in §9 (items K-10 to K-12, and K-4 for 9.4:p5).

### 7.3 Choice notices (8 inventoried, 2 not)

- All 8 inventoried choice notices are marked lesson-context only.
- 5.4 uses a constructed sentence, جَاءَتِ امْرَأَةٌ قَائِمٌ أَبُوهَا, which is correctly not presented as Qur'anic.
- 6.5 shows two Qur'anic phrases labelled "Comparing both verses", with no references. They could be inventoried only after a human identifies the ayahs.

---

## 8. Partial-ayah and source-label review

### 8.1 Partial ayahs

**Documented in the verse-store label (5 verses).**

| Ayah | How it is labelled |
|---|---|
| 2:233 | "a portion of ayah…" |
| 5:117 | portion |
| 33:1 | portion |
| 12:32 | portion |
| 2:255 | Ayat al-Kursi, portion |

These are fine for a collection, provided the label stays visible.

**Differences that are not labelled.**

1. **Challenges whose Arabic differs from the verse store (9).** The challenge text and the store text are different selections from the same ayah:
   - 3.3 and 4.2 (5:23);
   - 4.3 (7:149);
   - 4.10 (2:207);
   - 4.11 (31:13);
   - 4.12 (28:21);
   - 7.3, 8.3 and 10.4 (4:28).
   - A human should confirm each against a mushaf and decide which form the collection shows.
2. **Lesson-level text that differs from the store text displayed (4).**
   - 2.7 (2:233), 7.3 (20:91), 7.5 (4:133), 10.4 (20:91).
   - The lesson's own `arabic` and `translation` fields are not what the learner sees. The verse store's version is shown instead.
3. **Unlabelled fragments in choice notices.**
   - 2.7: وَالْوَالِدَاتُ يُرْضِعْنَ
   - 6.3: لَن نَّبْرَحَ عَلَيْهِ عَاكِفِينَ
   - 5.8 joins 1:6 and 1:7 with a dash.
4. **Home card.** It shows the opening of 2:255 with no portion label.
5. **The other 190 displays.** Nothing in the data states whether the ayah is complete. A one-time check against a mushaf is recommended before standalone release. `ayahCompleteness` is the checklist.

### 8.2 Source labels

| Label pattern | Verses |
|---|---|
| "From your reference book (p. N)…" | 54 |
| "From the reference text (p. 12–13)" | 2 |
| "QURRA supplementary example…" | 20 |

Findings:

- **Malay learners see the English label.** `qgGetLocalizedQuranVerse` replaces only the translation, so the English label text appears unchanged in Malay mode.
- **The Malay packages already name the book.** Following a translation-spec rule against "your book" wording, they say *Mutammimat al-Ajurrumiyyah* (`translations/README.md` §4).
- **The English lessons name it too, in places:** `lessonContent.js` lines 138 and 326.
- **The 8.7 challenge label discloses the الأحزاب:35 → الحديد:18 citation correction.** That disclosure must be kept in any standalone view.

**Proposed decision (D-3).** Before standalone use, replace "your reference book" with the book's name in both languages. It is a phrasing change only, the same one already made in Malay. Page numbers stay the same. This is proposed for approval and has not been applied.

### 8.3 Word-meaning fields: do not repurpose

- `qgRenderQuranWordDetail` (`js/quranRender.js`) supports optional `meaningEn` and `whyMatters` fields, which are documented in the comment at `js/quranData.js:1259`.
- No data uses them.
- Recommendation: do not fill or repurpose them for vocabulary or word meanings. That belongs to Mufradat, and filling them would create new translations. Leave them unused, or remove them in a later code-cleanup phase with approval.

---

## 9. Known content issues: proposed corrections (not applied)

Each entry gives the location, the current text, the concern and a proposed action.

- **Status of every item:** awaiting approval.
- **Translations:** where an item touches a translation, the proposal is for human review, not machine replacement.
- **Line numbers:** taken from commit `5cb3036`.

| # | Location | Current text | Concern | Proposed action |
|---|---|---|---|---|
| K-1 | **7.6** `example.contrast` — `lessonContent.js:10420–10421`; `lessons-part7-ms.json:918` | `arabic: "تَأْسَوْا"`, `translation: "(so that) you grieve — منصوب بحذف النون"`; MS `"(supaya) kamu bersedih — …"` | The phrase is لِّكَيْلَا تَأْسَوْا (الحديد:23), "so that you do **not** grieve". The gloss drops the negation, and the Arabic shows only the verb, so the لا is invisible. In a standalone view it would misstate the meaning. | A human reviewer should approve one of: (a) a gloss with the negation, EN "(so that) you do not grieve — منصوب بحذف النون", MS "(supaya) kamu tidak bersedih — …"; or (b) showing لِكَيْلَا تَأْسَوْا with an approved gloss. **Do not reuse until resolved.** |
| K-2 | **3.6** `concept.lead` — `lessonContent.js:3607` | "Khafd is simpler than نصب was — only one substitute-carrying category each for its two stand-ins." | Contradicts the lesson's own `definitionBreakdown`: the yā' substitute covers three categories (الأسماء الستة، المثنى، جمع المذكر السالم) and the fatha covers one. | Reword the lead so it agrees with the breakdown, and make the matching change in `lessons-part3-ms.json`. Wording to be approved. |
| K-3 | **9.3** `concept.definitionEn` — `lessonContent.js:12493`; `lessons-part9-ms.json:385` | "…it shifts to دhذف النون…" | A garbled token: a Latin "h" inside حذف. | Replace `دhذف` with `حذف` in both files. |
| K-4 | **9.4** `practiceQuestions[4].explanation` (9.4:p5) — `lessonContent.js:12811`; `lessons-part9-ms.json:695` | "That's the whole shrط your book states." | Garbled "shrط" (meant شرط / condition). Also uses "your book" wording. | EN: "…the whole شرط (condition) the text states." MS: replace "shrط" with "syarat". Wording to be approved. |
| K-5 | **6.7** `sourceNote.detail` | Twelve legible heart-verbs vs. a footnote saying "أربعة عشر" | An inconsistency in the source, already disclosed in the note. | Keep the disclosure. No change needed unless the owner wants a clarifying sentence. |
| K-6 | **8.7** challenge label / `sourceNote` | Cited as الأحزاب:35 in the book; the Arabic matches الحديد:18 | Citation discrepancy, already disclosed. | Keep the disclosure visible in the collection (see §8.2). |
| K-7 | **9.2** `sourceNote.detail` | "19:103:3, 5:117" | A stray "19:" prefix. | Correct it to "103:3, 5:117" after checking against the book. |
| K-8 | **10.8** `sourceNote.detail` | Calls حروف العطف "this Part's first — and clearest — example of عاملة الحروف" | Contradicts the lesson itself, which says they are غير عاملة. | Change it to غير عاملة, or reword. Needs owner confirmation. |
| K-9 | **3.5** `example.contrast.explanation` — `lessonContent.js:3466` | "…is now دُروپed to mark نصب…" | Garbled "dropped". The Malay already reads "digugurkan". | Replace "دُروپed" with "dropped" (English only). |
| K-10 | **4.17:p2** — `lessonContent.js:6555` | "In ﴿غُلَامُ زَيْدٍ﴾, why is زَيْدٍ مجرورة?" | Qur'anic brackets ﴿ ﴾ around a non-Qur'anic grammar example. | Replace the brackets with plain quotation marks «» in EN and MS. *New finding.* |
| K-11 | **7.5:p3** option a — `lessonContent.js:10303` | "لا علاقة — أداتان مختلفتان تمامًا، رغم تشابه النطق بالإنجليزية" | "Despite similar pronunciation in English" makes no sense for two Arabic particles. It looks like a drafting error. It is a distractor, so the item still works, but it reads as an error. | Reword the distractor, e.g. "…رغم تشابه اللفظ" ("despite the similar form"). Approve the wording. *New finding.* |
| K-12 | **8.6:p3** — `lessonContent.js:11685` | "…the SAME kind of change as معرب المثنى in Lesson 4." | The dual's i'rab signs are taught in Part 3 (Lessons 3.3 and 3.5), not "Lesson 4". | Change it to "Part 3 (Lessons 3.3, 3.5)" in EN and MS, after the owner confirms the intended reference. *New finding.* |

Also recorded (no correction proposed):

- **Notice 12:32 (9.4) has no Malay.** This is the Category 3 gap from §4.
- **Unused source notes.** The `sourceNote` texts for 6.5, 7.7, 8.8, 10.2 and 10.9 are never rendered (`translations/README.md` §7 item 1).
- **Lesson cross-references in explanations (90 examples).** A related older-numbering case is 1.3's summary at line 639, where "Lesson 4 / 5 / 6" means Lessons 1.4 / 1.5 / 1.6. The 8.6:p3 reference (K-12) may be the same kind of leftover. They are acceptable inside lessons. A standalone view should show them as "from Lesson X.Y" context rather than rewording them.

---

## 10. Mastery rules (documentation only, not implemented)

### 10.1 Current behaviour (as found)

- **Practice step.**
  - Each question accepts one answer. The options are disabled after the first choice (`renderPracticeQuestion`).
  - The same explanation is shown whether the answer was right or wrong.
- **Advancing.** `qgCanAdvance()` requires every question to be answered, not answered correctly.
- **Scoring.** No score is computed or stored.
- **Saved progress.** `qurra-grammar:progress:v1` stores only `{ completedLessons: [] }`. A lesson is marked complete when the completion step is reached.
- **Not saved anywhere:** practice, notice and challenge results.

### 10.2 Proposed rules

| Rule | Proposal |
|---|---|
| **Score** | correct ÷ denominator × 100, rounded down to a whole percent. That way 79.9% is never shown as 80%. |
| **Denominator** | The number of questions *presented* in the attempt. It is fixed when the attempt starts and does not depend on how many were answered. |
| **Unanswered questions** | Count as incorrect when the attempt is submitted or abandoned-and-closed. An attempt the learner leaves and comes back to is resumed, not scored. |
| **What is scored** | Only Practice-tab attempts. Lesson practice stays ungated, as it is now, so lesson completion and the curriculum flow do not change. |
| **Eligible questions** | Only questions marked "standalone-ready" (290) and, once reworded, "minor wording" (35). "Lesson context" and "clarification" items are excluded. |
| **Bands** | <60 **Needs revision** · 60–79 **Developing** · 80–89 **Proficient** · 90–100 **Mastered** |
| **80% threshold** | A topic, lesson or Part counts as mastered at the "Proficient" level when the learner's **most recent** scored attempt is ≥ 80%. It is not an average of all attempts. It never locks content, because all lessons stay unlocked. |
| **Minimum pool** | Show a band only for an attempt of **at least 5 questions**. See the note below. |
| **Attempt record (recommended shape)** | `{ attemptId, scope: {type: "lesson"\|"part"\|"topic", id}, startedAt, submittedAt, questionIds[], answers{ qid: value\|null }, correct, total, percent, band, lang }`. Store it under a **new** key, e.g. `qurra-grammar:practice:v1`. Never extend `progress:v1`, so that `qgResetProgress` and lesson completion keep their current meaning. Keep a capped history, e.g. the last 20 attempts per scope. |

**Why a minimum pool.** With 3 questions, the only possible scores are 0, 33, 66 and 100, so 80% means "all correct". With 4 questions, 80% also means all correct. Of the lessons, 38 have only 3 questions and 20 have only 4. A per-lesson band would therefore be very coarse, so mastery is better measured per topic or per Part.

**Guessing baseline (for information).** A true/false question has a 50% chance of a correct guess. Most multiple-choice questions have 3 options (33%). A short, true/false-heavy attempt can pass 80% by chance more easily than a long one, which is another reason for the 5-question minimum.

---

## 11. Unresolved decisions and risks

| ID | Decision needed | Default if not decided |
|---|---|---|
| D-1 | Translation provenance statement (English and Malay) | Show no attribution; collection stays marked "QURRA rendering" |
| D-2 | Multi-variant ayahs: one canonical rendering, or each lesson's own? | Keep what the app shows today |
| D-3 | Replace "your reference book" in source labels with the book name (both languages) | Labels hidden in standalone view |
| D-4 | Verify the 190 undocumented displays and the 9 challenge-text differences against a mushaf | Show a "portion" label conservatively |
| D-5 | Approve proposed corrections K-1 to K-12 | Exclude affected items from standalone views |
| D-6 | Add a fifth practice category, "Concept check", for the 172 concept-recall items, or keep four | Keep four |
| D-7 | Overview lessons: does their primary topic stay the overview? | Keep the overview |
| D-8 | Malay for 12:32 from a qualified translator | Keep the visible English fallback |
| D-9 | Mastery minimum pool size (5) and "most recent attempt" rule | As proposed in §10 |

**Risks.**

- **Machine output passing for scholarship.** Translation gaps could be filled with machine output that then reads as scholarly. Mitigation: this audit forbids that, and the CSVs mark every gap.
- **Translation drift.** Edits to lesson translations would not reach the verse layer, because the first lesson providing an ayah wins. Mitigation: any Phase 2 build should read the same layer as the app.
- **Stale line numbers.** These references go stale after any content edit. Mitigation: rerun the audit script after changes; it is kept outside the repository and can be supplied on request.
- **Lesson-flow wording.** It appears in 90+ explanations. Rewording it all would risk the curriculum's voice. Mitigation: show a "from Lesson X.Y" context line instead.

---

## 12. Proposed Phase 2 sequence (subject to approval)

1. **Owner decisions.** Resolve D-1 to D-9 and approve or reject K-1 to K-12. No code.
2. **Approved content corrections only.** One small commit per correction, English and Malay together, with regression tests. Includes the 12:32 Malay, if a translator supplies it.
3. **Read-only data layer.** Derive the collection and practice indexes at runtime from `QG_LESSON_CONTENT`, `QG_QURAN_VERSES` and the Malay layer.
   - No copied content.
   - Topic and eligibility metadata in one small new file, generated from the approved CSVs.
4. **Qur'anic Examples tab.**
   - Grouped by ayah, filterable by Part, lesson and topic.
   - Every card links back to its lesson.
   - Partial and source labels stay visible.
5. **Practice tab.**
   - Draws from eligible questions by lesson, Part or topic.
   - Scoring and attempt storage as in §10, under a new storage key.
6. **QA.**
   - Both languages.
   - BiDi audit.
   - Mobile, 390px.
   - Regression of all 88 lessons.
   - Confirmation that lesson completion and `progress:v1` are unchanged.
7. **Review and approval** before any commit or push.

Word-order and sentence-construction exercises remain out of scope, as decided.
