# QURRA Grammar — Phase 2A: Content Verification & Proposed Corrections

| | |
|---|---|
| Source commit | `5cb3036` (main; same as `origin/main`) |
| Date | 2026-12-06 |
| Scope | Verification registers and proposals. **Updates 2026-12-06:** (1) the owner-approved source-label change has been applied (§2.2); (2) generic book references in lesson content now name the book, and the 2:233 and 12:32 label notes are in Malay (§2.3); (3) K-1…K-12 reviewed individually (§4); **2026-12-07:** owner-approved corrections applied (10, including K-8 and K-11 after clarification), K-5/K-6 approved with no change, B-10 deferred; (4) three additional Lesson 7.5 improvements, separate from the 12, approved, applied and visually confirmed by the owner (§4.1). No Qur'anic Arabic, Qur'an translation, verse record, practice structure or category, style or storage key was changed. |
| Builds on | [`QURANIC_EXAMPLES_PRACTICE_CONTENT_AUDIT.md`](QURANIC_EXAMPLES_PRACTICE_CONTENT_AUDIT.md) (Phase 1), left unchanged. Corrections to it are listed in §9. |

New files in `docs/content-audit/`:

| File | What it is | Rows |
|---|---|---|
| `quran-verification-register.csv` | One row per Qur'anic display, for review against a printed mushaf | 218 |
| `content-correction-register.csv` | The 12 proposed corrections, one row per file edit | 22 edits / 12 corrections |
| `source-label-register.csv` | The 59 source-label replacements, now applied (56 live, 3 duplicates) | 59 |
| `practice-category-mapping.csv` | Final five-category mapping of all practice questions | 345 |
| `source-reference-inventory.csv` | Every generic book reference in lesson content, with original, replacement and action (§2.3) | 519 |
| `k8-k11-clarification.md` | Context and recommended wording for K-8 and K-11 (§4) | — |
| `lesson-7-5-improvements.md` | Three additional Lesson 7.5 improvements, outside the 12 (§4.1) | — |
| `source-reference-cleanup.md` | Report on the lesson-content reference cleanup and the two Malay label notes (§2.3) | — |
| `phase-2a-decisions.md` | Approved decisions, pending decisions and sign-off fields | — |

---

## 1. Repository reconciliation

| Check | Result |
|---|---|
| Branch | `main` |
| HEAD | `5cb3036` "fix: isolate Arabic in mixed-direction text and correct lesson wording" |
| Compared with `origin/main` (after fetch) | 0 ahead, 0 behind |
| Uncommitted changes to tracked files | None |
| Untracked files | Only the Phase 1 audit files in `docs/` (written by Claude in the previous task) |

The ten files listed in the Phase 2A brief are no longer modified. They were all committed in `5cb3036` and pushed:

- `js/render.js`, `js/router.js`, `js/data.js`, `js/lessonContent.js`
- `css/base.css`, `css/lesson.css`
- `translations/ui-ms.json`, `translations/lessons-part4-ms.json`, `translations/lessons-part10-ms.json`, `translations/README.md`

The BiDi helper and the Black & Gold design are intact. Nothing was reset, stashed, amended or discarded.

**Repository-state conclusion:** clean, and safe to work on.

---

## 2. Bibliographic source verification

**Result: CONFIRMED (title and author) on 2026-12-06, from the title-page photograph the content owner supplied. Edition details are still unknown.**

### 2.1 Bibliographic record (from the title page)

| Field | As printed / supplied | Status |
|---|---|---|
| Arabic title (authoritative) | **متممة الآجرومية في علم العربية** | Confirmed |
| Romanised title (used in the app) | **Mutammimat al-Ajurrumiyyah fi 'Ilm al-Arabiyyah**. The short form in labels is *Mutammimat al-Ajurrumiyyah*. | Confirmed |
| Author, as printed | **الإمام شمس الدين محمد بن محمد بن محمد بن عبد الرحمن الرعيني المالكي الشهير بالحطاب** | Confirmed |
| Author's dates, as printed | **902–954 AH** | Confirmed |
| Publisher / imprint, as printed | **المكتبة السلفية بالحامي** | Confirmed |
| Editor / commentator | Credit begins **أبي سعيد مختار بن سعيد …**. The rest is not legible in the supplied image. | **Incomplete.** Not guessed or completed; a clearer source is needed if the full name is required. |
| Edition number | — | **Unknown** (not visible) |
| Publication year | — | **Unknown** (not visible) |

**About this record.**

- The original author (al-Hattab) and the editor/commentator (أبو سعيد مختار بن سعيد …) are separate people. The labels attribute only to the title, not to the editor.
- No edition, year or editor detail has been added from outside sources.
- The romanisation already used in the repository (`js/lessonContent.js:21`, the Malay lesson packages and `translations/README.md`) matches the confirmed title.

**History.** In the first Phase 2A pass the title could not be confirmed from repository evidence alone. The repository had no title page, Arabic title or author, so no labels were changed then. The owner's title-page image resolves that (decision B-1).

### 2.2 Source-label change: applied (owner-approved)

The register now lists, for each of the 59 labels: the original and new labels, file and line, whether a learner can see it, and status. It is `source-label-register.csv`.

| | Count |
|---|---|
| Generic labels found in `js/quranData.js` | **59** = 54 "From your reference book" + 2 "From the reference text" + 3 in duplicate entries |
| Updated, status `APPLIED` (live entries) | **56** |
| — of which a learner can see today | **37**: the verse appears on a lesson's Qur'an step or word-tap notice |
| — of which are updated but not shown today | **19**: 16 ayahs appear only in challenges, which show their own text without a label (this includes 57:18); 3 verses are unused (9:90, 2:109, 70:7) |
| Updated, status `NOT_DISPLAYED_DUPLICATE` | **3** (the first copies of 2:233, 5:23 and 20:91). Updated so they don't conflict. The duplicates themselves are not resolved (B-4). |
| `NEEDS_REVIEW` | 0 |

**What learners now see:**

- **English:** `From Mutammimat al-Ajurrumiyyah (p. N)`
- **Malay:** `Daripada Mutammimat al-Ajurrumiyyah (ms. N)`

The title is identical in both languages. "ms." follows the Malay packages' existing page convention (`translations/README.md` §4).

**How it was implemented** (the smallest change that fits the existing code):

1. **`js/quranData.js`.** Only the 59 `sourceLabel` strings changed:
   - the generic opening became "From Mutammimat al-Ajurrumiyyah";
   - in the 57:18 label, "your book itself prints this citation" became "Mutammimat al-Ajurrumiyyah itself prints this citation". The citation-correction disclosure is otherwise unchanged.
2. **`translations/ui-ms.json`.** Two entries were added to the existing `quranRender` section:
   - `sourceLabelBook`: "From Mutammimat al-Ajurrumiyyah" / "Daripada Mutammimat al-Ajurrumiyyah";
   - `sourceLabelPage`: "p." / "ms.".
3. **`js/lessonContentMs.js`.** Every displayed verse already comes through `qgGetLocalizedQuranVerse`. It now passes `sourceLabel` through a new helper, `qgLocalizeQuranSourceLabel`. In Malay mode the helper swaps only the leading attribution and page abbreviation, using `qgT`.
   - Other labels ("QURRA supplementary example…") are returned unchanged.
   - English mode is unchanged.
   - No new framework was added, and the rendering code is unchanged.

**Known limit (not new).** Three labels have an English explanatory note after the page reference:

| Label | Shown to learners? |
|---|---|
| 2:233 | Yes |
| 12:32 | Yes |
| 57:18 | No (challenge only) |

In Malay mode the attribution is now Malay. **Update:** the 2:233 and 12:32 notes are now translated too (§2.3). The 57:18 note is never displayed and stays English.

**Lesson-content references.** The book was also called "your book" in lesson prose and `sourceNote` labels (283 lines in `js/lessonContent.js`). That was handled as a separate, approved step: see §2.3.

### 2.3 Lesson-content references and Malay label notes: applied (owner-approved)

Full report: [`content-audit/source-reference-cleanup.md`](content-audit/source-reference-cleanup.md). Every occurrence is in `source-reference-inventory.csv`.

| | Count |
|---|---|
| Generic references found (EN "your book", "your reference book", "your own book", "the reference text"; MS "teks/buku/kitab rujukan"), including 2 code comments | **463** |
| Replaced in English (`lessonContent.js` 316, `data.js` 2, `ui-ms.json` English copies 2) | **320** |
| Replaced in Malay (`lessons-part*-ms.json`, `ui-ms.json`) | **141** |
| Retained: code comments (not learner-facing) | 2 in `lessonContent.js` (+2 in `quranData.js`, not edited) |
| Retained: Arabic كتابك inside Arabic sentences (separate from the 463) | 56 (**deferred**, B-10) |

Count reconciliation (which figures overlap): `source-reference-cleanup.md` §1a.

- First mention in a text → *Mutammimat al-Ajurrumiyyah* (possessive kept). A second mention in the same text → "the book" / "kitab itu" (12).
- Arabic text is identical to HEAD in every edited file. Only the reference wording changed; no answer, option, key or category.
- **Malay label notes.** The notes for 2:233 and 12:32 are now in `ui-ms.json` (`quranRender.sourceLabelNotes`). `qgLocalizeQuranSourceLabel` swaps a note only when the English note matches exactly. English mode is unchanged.

---

## 3. Qur'anic passage verification

### 3.1 The register

`quran-verification-register.csv` has **218 rows**:

| Rows | What they are |
|---|---|
| 213 | Lesson displays: 81 explanatory, 57 word-tap notices, 8 choice notices, 67 challenges |
| 1 | Lesson 6.5's choice notice. It shows two phrases with no reference. |
| 1 | The Home page card (2:255) |
| 3 | Stored verses that are never displayed (9:90, 2:109, 70:7) |

That is **215 displays plus 3 stored-only verses.**

Each row records:

- the display ID, lesson, Part and type, with source file and line;
- the surah (number, English, Arabic) and ayah;
- the **stored Arabic**, with its line;
- the **Arabic actually rendered**, where it comes from, and a separate column when the Explore view shows a different extent;
- any lesson Arabic field that is not displayed, and any duplicate stored entry;
- whether the rendered Arabic matches the stored text;
- the passage extent according to the data;
- the existing source label and a recommended partial-passage label;
- empty reviewer columns: `mushafEdition`, `reviewerResult`, `reviewerName`, `reviewDate`, `reviewerNotes`.

**`textGroup` saves review time.** Identical rendered text shares one ID (T001…). The 218 rows contain only **88 distinct Arabic texts**, so a reviewer checks each text once and copies the result to every row in its group.

### 3.2 Statuses (nothing is marked verified)

| Status | Rows |
|---|---|
| `UNVERIFIED` | 198 |
| `MISMATCH_REQUIRES_REVIEW` | 18 |
| `REFERENCE_UNCONFIRMED` | 2 (8.7 challenge, 57:18; 6.5 unreferenced notice) |
| `VERIFIED_COMPLETE` | 0 |
| `VERIFIED_PARTIAL` | 0 |

Claude cannot certify Qur'anic text. Matching another file in the app does not count as verification. The two `VERIFIED_*` statuses are only for a human reviewer working from a printed mushaf.

**Priority order:**

- **P1 (22 rows):** mismatches, unlabelled fragments, reference problems.
- **P2 (7 rows):** documented partial or joined passages, and the Home card.
- **P3 (189 rows):** everything else.

The CSV is sorted by priority.

### 3.3 What existing data shows

**Passage extent.** No row is stated to be complete; the data never makes that claim.

| Extent according to the data | Rows |
|---|---|
| Not stated (complete or partial unknown) | 198 |
| Partial, stated in the source label | 6 |
| Partial, unlabelled excerpt (2.7 notice, 6.3 notice) | 2 |
| Partial, Home card shows the opening of 2:255 with no label | 1 |
| Challenge text differs from the stored text; extent unknown | 9 |
| Two ayahs joined (5.8 notice, 1:6–7) | 1 |
| Two phrases joined, no reference (6.5 notice) | 1 |
| *Of all displays: the Explore view shows a shorter excerpt than the Read view* | 8 |

**Priority items (P1).**

1. **Nine challenges show Arabic that differs from the stored verse:**
   - 3.3 and 4.2 (5:23);
   - 4.3 (7:149);
   - 4.10 (2:207);
   - 4.11 (31:13);
   - 4.12 (28:21);
   - 7.3, 8.3 and 10.4 (4:28).
   - Each challenge shows a shorter selection, using its own `arabic` field.
2. **Two unlabelled fragments:**
   - 2.7 notice: وَالْوَالِدَاتُ يُرْضِعْنَ (2:233);
   - 6.3 notice: لَن نَّبْرَحَ عَلَيْهِ عَاكِفِينَ (20:91).
3. **New finding: duplicate verse entries.** `js/quranData.js` defines three ayahs twice. In a JavaScript object the later definition silently replaces the earlier one, so the earlier copy is never shown.

   | Ayah | Never shown (earlier copy) | Shown at runtime (later copy) |
   |---|---|---|
   | 2:233 | line 135: وَالْوَالِدَاتُ يُرْضِعْنَ (p. 19, no word data) | line 1202: the longer excerpt, with word data |
   | 5:23 | line 197: قَالَ رَجُلَانِ مِنَ الَّذِينَ يَخَافُونَ (p. 25, with word data) | line 335: the longer excerpt (p. 75, no word data) |
   | 20:91 | line 747: لَن نَّبْرَحَ عَلَيْهِ عَاكِفِينَ (p. 96) | line 895: the full ayah (p. 183) |

   This explains several Phase 1 "mismatches":
   - 2.7's lesson Arabic, and the 2.7 and 6.3 notice fragments, match the copies that are never shown;
   - the 3.3 challenge text matches the hidden 5:23 copy.

   Today's lessons still work: the word notes for 7.3, 10.4 and 9.4 match the runtime word IDs. But removing a "duplicate" carelessly would break them. **No data was changed.**
4. **New finding: Read and Explore views show different text** (8 displays, 4 verses). For 31:13, 20:91, 4:133 and 4:28, the word list behind Explore mode and the word-tap notices has fewer words than the Read text:
   - 4.11 example and notice (31:13);
   - 7.3 example and notice (20:91);
   - 10.4 example and notice (20:91);
   - 7.5 example and notice (4:133).
   - For 4:28, the difference exists only in the stored data, because 4:28 appears only in challenges, which show their own Arabic.

   The same display therefore shows two passage lengths, depending on the mode.
5. **8.7 challenge (57:18).** The book prints الأحزاب:35. The lesson cites الحديد:18 and discloses the correction. A human must confirm the reference.
6. **6.5 notice.** Two phrases are shown with no ayah reference. A human must identify both ayahs.

### 3.4 Partial-passage labels for the future UI

Every partial, excerpt, joined or differing row carries a recommended label in the form **"Part of {Surah} {ref}"**, for example "Part of Al-Baqarah 2:233". The Arabic itself stays as it is. Rows with no extent stated say "decide after verification".

### 3.5 What the reviewer needs

1. Choose one printed mushaf and record its edition in `mushafEdition`.
2. Start with P1, then P2, then P3. Review by `textGroup`.
3. For each text, set `reviewerResult` to one of:
   - `VERIFIED_COMPLETE` — the whole ayah, exactly as printed;
   - `VERIFIED_PARTIAL` — an exact excerpt; also confirm the reference;
   - `MISMATCH_REQUIRES_REVIEW` — any difference in letters, diacritics or words;
   - `REFERENCE_UNCONFIRMED` — the text is correct but the reference is wrong or unclear.
4. Do not edit the Arabic in the CSV. Describe differences in `reviewerNotes`.

Any correction to Arabic is a separate task that needs approval.

---

## 4. The 12 proposed corrections

**Owner decisions 2026-12-07.**

- **Applied:** K-1, K-2, K-3, K-4 (English uses the owner's word "condition"), K-7, K-9, K-10, K-12.
- **Approved with no change:** K-5, K-6.
- **K-8 and K-11:** first `NEEDS_CLARIFICATION`, then approved and **applied 2026-12-07**.
  - K-8: "…example of الحروف غير العاملة, not الحروف العاملة:". The Malay is "bagi الحروف غير العاملة, bukan الحروف العاملة:".
  - K-11 option a: «لا علاقة — أداتان مختلفتان تمامًا، وإن تشابهتا في الرسم».
  - Context: `content-audit/k8-k11-clarification.md`.

The table below records the review as originally proposed (2026-12-06). `content-correction-register.csv` has one row per file edit, 22 in total. Each row gives:

- the file and line;
- the exact original text, confirmed by script to occur exactly once;
- the exact proposed replacement;
- the reason and the educational impact;
- the language affected;
- `teachingPreserved`, `reviewAssessment` and `alternative` (any better wording is shown there, never substituted);
- empty `ownerDecision` and `ownerNotes` columns.

After the source-reference cleanup, the English original of K-4 and of K-6 (8.7 sourceNote) names the book instead of "your book". The register was refreshed and all 22 originals re-verified on their lines.

| ID | Lesson / step | File : line | Original → proposed | Affects |
|---|---|---|---|---|
| **K-1** | 7.6 `example.contrast.translation` | `lessonContent.js:10421` · `lessons-part7-ms.json:918` | EN "(so that) you grieve — منصوب بحذف النون" → "(so that) you **do not** grieve — منصوب بحذف النون". MS "(supaya) kamu bersedih — …" → "(supaya) kamu **tidak** bersedih — …" | EN, MS |
| **K-2** | 3.6 `concept.lead` | `lessonContent.js:3607` · `lessons-part3-ms.json:855` | EN "…only one substitute-carrying category each for its two stand-ins." → "…only two stand-ins instead of four: الياء (covering three categories) and الفتحة (covering one)." MS has the matching change: "…hanya dua tanda ganti, bukan empat: الياء (bagi tiga kategori) dan الفتحة (bagi satu kategori)." | EN, MS |
| **K-3** | 9.3 `concept.definitionEn` | `lessonContent.js:12493` · `lessons-part9-ms.json:385` | "دhذف النون" → "حذف النون" (both files) | Arabic term inside EN and MS |
| **K-4** | 9.4 practice p5 explanation | `lessonContent.js:12811` · `lessons-part9-ms.json:695` | EN "That's the whole shrط Mutammimat al-Ajurrumiyyah states." → "…شرط…". MS "shrط" → "syarat". | EN, MS |
| **K-5** | 6.7 `sourceNote.detail` | `lessonContent.js:9020` · `lessons-part6-ms.json:934` | **No change.** Keep the existing twelve/fourteen disclosure. | — |
| **K-6** | 8.7 `sourceNote` and the 57:18 label | `lessonContent.js:11751` · `quranData.js:1091` | **No change.** Keep the الأحزاب:35 → الحديد:18 disclosure, including in future standalone views. | — |
| **K-7** | 9.2 `sourceNote.detail` | `lessonContent.js:12296` · `lessons-part9-ms.json:203` | "(19:103:3, 5:117)" → "(103:3, 5:117)". The lesson's own Qur'an steps use 103:3 and 5:117. | EN, MS |
| **K-8** | 10.8 `sourceNote.detail` | `lessonContent.js:14041` · `lessons-part10-ms.json:893` | EN "example of عاملة الحروف ولیسَت غير عاملة:" → "example of الحروف غير العاملة، وليست عاملة:". MS has the same Arabic change. The English original also contains a Persian yeh (ی, U+06CC). | Arabic phrase inside EN and MS |
| **K-9** | 3.5 `example.contrast.explanation` | `lessonContent.js:3466` | "دُروپed" → "dropped". The Malay already reads "digugurkan". | EN |
| **K-10** | 4.17 practice p2 prompt | `lessonContent.js:6555` · `lessons-part4-ms.json:2074` | "﴿غُلَامُ زَيْدٍ﴾" → "«غُلَامُ زَيْدٍ»". The lesson's own source note quotes the book's matn with «» marks. | EN, MS (brackets only) |
| **K-11** | 7.5 practice p3, option a (**the correct answer**) | `lessonContent.js:10303` | "…رغم تشابه النطق بالإنجليزية" → "…رغم تشابههما في الرسم والنطق" | Arabic (shown in both languages) |
| **K-12** | 8.6 practice p3 prompt | `lessonContent.js:11685` · `lessons-part8-ms.json:972` | EN "…معرب المثنى in Lesson 4." → "…in Part 3 (Lessons 3.3, 3.5 and 3.6)." MS "…dalam Pelajaran 4." → "…dalam Bahagian 3 (Pelajaran 3.3, 3.5 dan 3.6)." | EN, MS |

**Checks against the lessons themselves.**

- **K-2.** Lesson 3.5's concept lists four نصب substitutes: الألف، الكسرة، الياء، حذف النون. Lesson 3.6's breakdown gives khafd two: الياء for three categories and الفتحة for one. "Simpler than نصب" therefore stays true, and the contradiction is removed.
- **K-8.** Lesson 10.8's objective ("state why حروف العطف are غير عاملة"), its summary and practice question 10.8:p3 all teach غير عاملة. The source note is the only place that says otherwise.
- **K-11.** The question limits itself to الشرطية. A separate إنْ المخففة من الثقيلة does exist, so the reviewer should confirm that "لا علاقة" is the intended answer for this question. The proposal changes only the English-pronunciation clause.
- **K-12.** The dual's signs are taught in 3.3 (الألف for رفع), 3.5 (الياء for نصب) and 3.6 (الياء for خفض). Lesson 1.3 line 639 shows the same older-numbering slip.
- **K-1.** An alternative is to show لِكَيْلَا تَأْسَوْا as the Arabic. That changes Arabic and is not proposed here.

Once a correction is approved, it will be applied in a separate, controlled task, with English and Malay together and a regression run.

---

### 4.1 Additional Lesson 7.5 improvements (not part of the 12)

These came from the owner's visual review of Lesson 7.5 after K-11 was applied. They are **not** counted among K-1…K-12 and are not rows in the correction register. Full record, with exact before and after text: [`content-audit/lesson-7-5-improvements.md`](content-audit/lesson-7-5-improvements.md).

| ID | Change (EN and MS) | Status |
|---|---|---|
| L7.5-A | Concept card 1 explanation simplified: إِنْ = "if" (حرف شرط), إِنَّ = "indeed" (one of الحروف الناسخة). The whole Arabic sentence that displayed fragmented and reversed was replaced by single isolated terms. | Approved · applied |
| L7.5-B | Objective 2 clarified: "tell إِنْ (“if”) apart from إِنَّ (“indeed”)" | Approved · applied |
| L7.5-C | Summary statement 3 → «إِنْ الشرطية حرف شرط، وإِنَّ الناسخة حرف توكيد — متشابهتان في الرسم، مختلفتان في المعنى والعمل.» | Approved · applied |

- **Technical validation:** passed.
  - Only 6 lines changed in `js/lessonContent.js` and `translations/lessons-part7-ms.json`.
  - No renderer or CSS change.
  - Arabic isolation and visual order were verified in EN and MS.
  - The BiDi audit found 0 violations on 1,696 screens per language.
  - `node --check` and JSON parsing passed.
- **Owner visual approval:** Lesson 7.5 was reviewed in Chromium and confirmed satisfactory (2026-12-07).

---

## 5. Practice categories (five, as approved)

File: `practice-category-mapping.csv` (345 rows: primary category, optional secondary, method, owner-confirmation column).

| Primary category | Questions | Notes |
|---|---|---|
| **Concept check** | **218** | Definitions, rules, counts, lists, source facts; no specific example to analyse |
| Qur'anic application | 46 | All contain Qur'anic text. Each also has a secondary category (Identification 5, Reasoning 26, Roles 15) naming the skill applied. |
| Grammatical reasoning | 38 | Why or how a state, sign or building happens in a given example |
| Identification | 25 | Word type (اسم/فعل/حرف) and its subtypes, in a given example |
| Grammatical roles | 18 | The role or محل of a given word |

**Method.**

- A rule first separated "analyses a given example" from "tests a rule". An item counted as an example only if it had a fully vowelled word or phrase, «» or ﴿﴾ marks, or answer options that were themselves examples.
- Then **152 items were decided by hand**:
  - all 127 applied or Qur'anic items had their skill category read and assigned individually;
  - 25 borderline items were moved to Concept check.
- The method is recorded per row. Your confirmation column is empty.

**Why the numbers differ from Phase 1.**

- **Concept check: 218, not 172.** Phase 1 treated any vowel mark, including tanwin on a grammar term such as "نعتًا" or "مرفوعًا", as an "applied example". That under-counted rule questions.
- **Qur'anic application: 46, not 50.** Four items only *cite* an ayah by number, or say "the same ayah", without showing any Qur'anic text: 8.7:p3, 9.5:p2, 9.5:p3 and 10.10:p2. Under the brief they cannot be Qur'anic application. All four were already lesson-context only.

**Concept check eligibility.** Of the 218 Concept check items:

- 174 are standalone-ready;
- 31 need a minor wording change;
- 12 must stay in their lesson;
- 1 needs content clarification.

No question was created or changed. Word-order and sentence-construction exercises remain deferred.

---

## 6. Mastery rules (confirmed; documentation only)

| Score | Status |
|---|---|
| Below 60% | Needs revision |
| 60–79% | Developing |
| 80–89% | Proficient |
| 90–100% | Mastered |

**Rules for the future Practice tab:**

- Only Practice-tab attempts count. Lesson practice is not scored.
- Unanswered questions count as incorrect.
- The denominator is the number of questions presented.
- The most recent completed attempt sets the displayed result.
- A mastery band needs at least **5 questions**. Sessions with 3–4 questions remain available but get no band.
- Practice data goes in **`qurra-grammar:practice:v1`**.
- **`qurra-grammar:progress:v1` stays untouched.**

The Phase 1 report (§10) proposed rounding down to a whole percent. That proposal is still awaiting confirmation (`phase-2a-decisions.md`).

**No conflicting behaviour in the current app.**

- The only storage keys are `qurra-grammar:lang:v1` (`js/i18n.js:10`) and `qurra-grammar:progress:v1` (`js/progress.js:16`).
- No code scores practice. Lesson practice locks after the first answer and requires every question to be answered, not answered correctly (`js/lessonEngine.js:57–78`).
- The Part "% completed" figure (`qgGetPartProgressPercent`) counts completed lessons. It is not a practice score, so the future UI must keep the two visibly separate.

Nothing was implemented.

---

## 7. Outstanding decisions and blockers

| # | Blocker | Owner action |
|---|---|---|
| B-1 | ~~Book title not confirmed~~ **Resolved 2026-12-06** for title and author (§2.1); labels applied (§2.2). Editor name, edition and year still unknown. | Optional: supply a clearer image if the editor's full name or the edition is needed. |
| B-2 | No Qur'anic text verified | A qualified reviewer completes the register: 88 distinct texts, P1 (22 rows) first. **2026-12-07:** P1 review workspace prepared (`B2_P1_QURAN_VERIFICATION_WORKSPACE.md` + `content-audit/b2-p1-verification-register.csv`). All 22 were `PENDING REVIEW`.<br>**2026-12-07, owner review recorded** ([`content-audit/b2-owner-verification-2026-12-07.md`](content-audit/b2-owner-verification-2026-12-07.md)).<br>• **Wording:** verified, 88/88 distinct texts and 218/218 records.<br>• **References:** 217/218 verified; 1 unresolved (`6.5:notice:unreferenced`, no reference).<br>• **Boundaries:** 107 complete · 109 intentional excerpt · 1 combined · 1 unclear (classified by Claude; owner spot-check).<br>• **Still open:** the 6.5 reference and boundary, and the Explore-view consistency question (8 records). **B-2 is not fully complete.** |
| B-3 | ~~12 corrections pending~~ **Decided 2026-12-07** for all 12: 10 applied, 2 approved with no change. | None. |
| B-4 | Duplicate verse entries (2:233, 5:23, 20:91) | Decide which copy is canonical for each lesson. This needs a data fix in a later approved task, because the 7.3, 10.4 and 9.4 word notes depend on the runtime copy. |
| B-5 | Read and Explore views show different text (31:13, 20:91, 4:133, 4:28) | Decide whether word data should cover the full displayed text, or the display should be labelled as partial. |
| B-6 | ~~Malay source labels need a code change~~ **Done 2026-12-06** (§2.2). The 2:233 and 12:32 notes are now in Malay too (§2.3). | Optional: review the two Malay notes. The 57:18 note is not displayed. |
| B-7 | Malay for 12:32 is missing | A qualified translator supplies it. Until then the English fallback stays. |
| B-8 | Category mapping | Confirm or adjust the 152 hand decisions, in the `ownerConfirmed` column. |
| B-9 | Rounding rule for scores | Confirm rounding down to a whole percent, or choose another rule. |
| B-10 | Arabic كتابك ("your book") in 56 Arabic sentences (28 per language) | **Deferred by the owner, 2026-12-07.** No Arabic كتابك is altered. |
| B-11 | ~~Lesson 7.5 explanation too complex; fragmented Arabic~~ **Resolved 2026-12-07** (§4.1): approved, applied, validated, visually confirmed. | None. |

---

## 8. Readiness for Phase 2B

**Not yet ready to show Qur'anic content to learners.**

- **Requirements:** a standalone Qur'anic Examples collection must show only passages a human has marked `VERIFIED_COMPLETE` or `VERIFIED_PARTIAL`. Today none are.
- **What can go ahead:** Phase 2B engineering (the read-only data layer, and the Practice tab using `practice:v1`) could start once B-4 is decided (B-1 and B-3 are resolved; all 12 corrections decided and applied as approved, 2026-12-07). It would need a hard rule: unverified Qur'anic items stay hidden.
- **Recommended order:**
  1. ~~Decide B-3~~ (done 2026-12-07). Decide B-4.
  2. ~~Apply the approved corrections~~ (done 2026-12-07).
  3. Complete the P1 review.
  4. Phase 2B (only with the owner’s approval).

**Status at 2026-12-07:**

- **Done:** Phase 2A content corrections (K-1…K-12) and the three Lesson 7.5 improvements.
- **Not started:** Phase 2B.
- **Still blocking safe display of Qur'anic content:** B-2 (no passage verified) and B-4 (duplicate verse entries).
- **Update, 2026-12-07 (owner review):**
  - B-2 is largely resolved. Wording is verified for all 88 texts (218 records), and references for 217 records.
  - Still open: one unreferenced passage (6.5), the Explore-view consistency question, and the owner's spot-check of the boundary classification.
  - B-4 remains open.
  - See `content-audit/b2-owner-verification-2026-12-07.md`.
- **Still open:** B-5, B-7, B-8 and B-9.
- **Deferred:** B-10.

---

## 9. Corrections to the Phase 1 audit record

The Phase 1 report is left unchanged as the historical record. These factual errors were found in it:

1. **K-11 (7.5:p3).** Phase 1 called the erroneous option "a distractor". It is the **correct answer** (`correctOptionId: "a"`), so the wording issue is more visible than Phase 1 said.
2. **Concept-recall count.** 172 → **218**, because Phase 1's rule counted tanwin (§5).
3. **Qur'anic application.** 50 → **46**. Four items cite an ayah without showing its text (§5).
4. **Verse store.** Phase 1 counted 76 verses from the runtime object. The file holds **79 definitions**, including 3 duplicate entries that are never shown (§3.3).
5. **Generic labels.** 54 live labels (as reported), plus **3 more in duplicate entries that are never shown** and 2 "reference text" labels: 59 in total.
6. **Read and Explore view difference.** Not detected in Phase 1 (§3.3).
7. **Phase 1's 4 "lesson-level Arabic differs" items** (2.7, 7.3, 7.5, 10.4) are explained by the duplicate entries and the Explore-view word lists. They are not independent errors.
