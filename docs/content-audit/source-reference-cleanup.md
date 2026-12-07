# Source-reference cleanup (Phase 2A)

2026-12-06 · Working tree on top of commit `5cb3036` · **Not committed.**

This change is separate from the 59 verse source labels in `js/quranData.js`, which are covered in `source-label-register.csv`. This document covers two things:

- the book references inside lesson content (Workstream B);
- the two explanatory label notes translated into Malay (Workstream C).

Every occurrence is listed in [`source-reference-inventory.csv`](source-reference-inventory.csv): ID `SR-n`, file, line, lesson, language, pattern, original, replacement, action and context.

## 1. Scope and what was counted

**The book named.** The book is now referred to as *Mutammimat al-Ajurrumiyyah*, the title confirmed from the owner's title page (decision B-1). No other bibliographic detail was added.

**Where the "283" came from.** The figure reported earlier was the number of lines in `js/lessonContent.js` (at HEAD) containing "your book" or "your reference book", not counting the 2 code-comment lines: 285 − 2 = **283**. Every one of the 283 lines refers to the reference book.

**What else was found in the inventory.**

- Those 283 lines hold 285 occurrences.
- The same file has two other generic forms, both also referring to the book:
  - "the reference text": 30, in Lessons 1.2–1.8;
  - "your own book": 1, in Lesson 6.5.
- Two curriculum descriptions in `js/data.js` say "your book's" (8.1 and 9.1). So do their English reference copies (`descEn`) in `translations/ui-ms.json`.
- **Malay.** No second-person form exists ("kitab anda", "buku anda", "rujukan anda": 0). The Malay equivalent of the generic wording is "teks rujukan" / "buku rujukan" / "kitab rujukan" ("the reference text/book"). There are 141 of these.

| Pattern | Language | File(s) | Found | Replaced | Retained |
|---|---|---|---|---|---|
| your book / your book's | English | `js/lessonContent.js` | 208 | 207 | 1 (code comment) |
| your reference book | English | `js/lessonContent.js` | 79 | 78 | 1 (code comment) |
| your own book | English | `js/lessonContent.js` | 1 | 1 | 0 |
| the reference text / 's | English | `js/lessonContent.js` | 30 | 30 | 0 |
| your book's | English | `js/data.js` | 2 | 2 | 0 |
| your book's (`descEn` reference copies) | English | `translations/ui-ms.json` | 2 | 2 | 0 |
| teks rujukan | Malay | `lessons-part*-ms.json`, `ui-ms.json` | 121 | 121 | 0 |
| buku rujukan | Malay | `lessons-part*-ms.json` | 19 | 19 | 0 |
| kitab rujukan | Malay | `lessons-part*-ms.json` | 1 | 1 | 0 |
| **Total generic references** | | | **463** | **461** | **2** |
| كتابك (Arabic, "your book") | Arabic text | 28 in `lessonContent.js` + 28 in Malay packages | 56 | 0 | 56 (see §3) |

**Updates by language.**

- **English: 320 occurrences replaced**:
  - 316 on 314 lines of `js/lessonContent.js`;
  - 2 in `js/data.js`;
  - 2 in `ui-ms.json` reference copies.
- **Malay: 141 occurrences replaced** on 131 lines:
  - parts 1–5 and 7, plus `ui-ms.json`;
  - parts 6 and 8–10 had none.

### 1a. Count reconciliation (added 2026-12-07)

The first report gave four figures side by side: 463 generic references, 461 replacements, 4 retained comments and 56 Arabic كتابك. They overlap as follows. Nothing was re-run; these counts come straight from `source-reference-inventory.csv`.

| Group | In the inventory CSV? | Counted in the 463? | Occurrences | Outcome |
|---|---|---|---|---|
| English and Malay generic references in learner-facing strings | Yes (`action` = REPLACED) | Yes | 461 | **Changed** |
| Code comments in `js/lessonContent.js` (lines 107, 125) | Yes (RETAINED — code comment) | Yes | 2 | **Retained** |
| **Generic references, total** | | | **463** | 461 changed + 2 retained |
| Arabic كتابك inside Arabic sentences (28 EN file + 28 MS files) | Yes (RETAINED — Arabic text) | **No, separate** | 56 | **Retained.** Owner deferred this (B-10, 2026-12-07). |
| Code comments in `js/quranData.js` (lines 121, 323, "the reference text's own") | **No.** `quranData.js` was outside the lesson-content scan and was found only in the post-edit recount. | No | 2 | **Excluded** (out of scope, not learner-facing) |

**In plain terms.**

- **The CSV.** The inventory CSV has **519 rows**: 461 + 2 + 56.
- **All occurrences.** Every occurrence found, in any file and any language, totals **521**: the 519 rows plus the 2 `quranData.js` comments.
  - **461 changed**;
  - **58 retained**: 2 comments and 56 Arabic;
  - **2 excluded**: comments outside the scan.
- **The "4 retained code comments".** This combined the 2 in the inventory with the 2 in `quranData.js`. Only the first 2 are part of the 463.
- **The 56 Arabic occurrences.** These were never part of the 463.
- **The original "283".** This counts **lines**, not occurrences. It is the number of learner-facing lines in `js/lessonContent.js` containing "your book" or "your reference book". Those lines hold 285 of the 461 changed occurrences.
- **The 59 verse source labels** in `js/quranData.js` are a separate, earlier change (`source-label-register.csv`). They are not in any of these figures.

## 2. How the wording was chosen

- **Only string literals were edited.** Code comments, keys, Arabic text and line endings were left alone.
- **First mention in a text.** The generic phrase becomes the title, keeping any possessive:
  - "your book" → "Mutammimat al-Ajurrumiyyah";
  - "your book's own example" → "Mutammimat al-Ajurrumiyyah's own example";
  - "teks rujukan" → "Mutammimat al-Ajurrumiyyah".
- **Second mention in the same text.** If the title already appears earlier in the same text, a short back-reference is used, so the title isn't repeated in one paragraph:
  - English "the book" / "The book": 2, in 5.7 and 8.7;
  - Malay "kitab itu": 10, in 2.2–3.8.

  This uses the same anaphora the content already had: 176 existing "the book" in English, and "kitab itu" / "kitab ini" / "kitab asal" / "teks asal" in Malay.
- **Review in context.** All 461 replacements were checked in their sentences before applying (inventory `context` column). No awkward results were found, so no hand overrides were needed.
- **What the replacements touch.** The replacements fall inside lesson prose, source-note labels, example labels, and practice prompts and explanations.
  - Only the reference wording changed.
  - No answer, option order, correct-answer key, practice category, mastery rule or storage key was touched.

## 3. Occurrences retained, and why

| Retained | Count | Reason |
|---|---|---|
| Code comments in `js/lessonContent.js` (lines 107, 125) | 2 | Developer notes, never shown to learners. |
| Code comments in `js/quranData.js` (lines 121, 323, "the reference text's own") | 2 | Excluded, not in the inventory (§1a). Developer notes, never shown to learners. `quranData.js` was not edited in this workstream. |
| Arabic **كتابك** ("your book") in Arabic sentences, in both languages | 56 | Not part of the 463 (§1a). Arabic is preserved exactly. **Owner deferred (B-10, 2026-12-07):** the Arabic stays as is. |
| Existing anaphora: English "the book" (176 in strings), Malay "kitab itu", "kitab ini", "kitab asal", "teks asal", "teks itu", "teks ini" | — | Not generic: each follows a sentence that already names the book, or refers to "the original text". |

## 4. Workstream C — the two translated label notes

Two label notes were translated. Both are shown to learners and follow the page reference in the verse source label:

- **2:233**, on the Qur'an step of Lessons 2.7 and 9.4;
- **12:32**, on the word-tap notice of Lesson 9.4.

Neither note was ambiguous.

**2:233**

- **English (unchanged):**
  > — cited there as ﴿وَالْوَالِدَاتُ يُرْضِعْنَ﴾; shown here with the next clause (أَوْلَادَهُنَّ حَوْلَيْنِ كَامِلَيْنِ) for context. The full ayah 233 continues well beyond this.
- **Malay:**
  > — dipetik di dalamnya sebagai ﴿وَالْوَالِدَاتُ يُرْضِعْنَ﴾; dipaparkan di sini bersama klausa berikutnya (أَوْلَادَهُنَّ حَوْلَيْنِ كَامِلَيْنِ) sebagai konteks. Ayat 233 yang penuh berterusan jauh melebihi bahagian ini.

**12:32**

- **English (unchanged):**
  > — cited there as ﴿لَيُسْجَنَنَّ وَلَيَكُونًا﴾; shown here with the preceding clause for context. This is a portion of ayah 32, spoken by al-'Aziz's wife.
- **Malay:**
  > — dipetik di dalamnya sebagai ﴿لَيُسْجَنَنَّ وَلَيَكُونًا﴾; dipaparkan di sini bersama klausa sebelumnya sebagai konteks. Ini ialah sebahagian daripada ayat 32, yang diucapkan oleh isteri al-'Aziz.

**Translation choices.**

- "cited there" (meaning in the book) is rendered *dipetik di dalamnya*, "cited in it", which reads naturally after the attribution "Daripada Mutammimat al-Ajurrumiyyah (ms. 19)".
- Nothing was added or removed.
- The Arabic in the Malay notes was copied programmatically from the English label, not retyped. It is byte-identical.
- The Malay verse translation of 12:32 itself is still missing, and was not translated (B-7).

**How it works.**

- Both notes live in the existing UI string file, as `translations/ui-ms.json` → `quranRender.sourceLabelNotes["2:233" | "12:32"]` with `{ en, ms }`.
- `qgLocalizeQuranSourceLabel` in `js/lessonContentMs.js` now receives the ayah reference. In Malay mode it swaps the note only when the label's note matches the stored `en` text exactly.
- If the English label is ever edited, the Malay note stops being applied and the English shows instead. A stale translation can't be shown.
- English mode and `js/quranData.js` are unchanged.
- The 57:18 label note is not shown to learners (challenge only), so it was left alone.

## 5. Validation

| Check | Result |
|---|---|
| Recount after editing | 0 generic references in learner-facing strings. Only the 4 code comments and the 56 Arabic كتابك remain. |
| Arabic text | All Arabic character runs in every edited lesson file are identical to HEAD (`lessonContent.js`, `data.js`, all 10 Malay packages). |
| Changed lines | Every changed line equals its HEAD line once the title/back-reference substitution is reversed. Same line counts. Line endings preserved (CRLF `.js`, LF `.json`). |
| `js/quranData.js` | Not touched by this task (its 59 label lines come from the previous approved task). |
| Correction register | All 22 `originalText` values of K-1…K-12 still occur exactly once, on the recorded line. None applied. |
| Syntax | `node --check` passes for every `js/*.js`. All 11 `translations/*.json` parse. |
| Browser walk, English | 773 lesson steps plus Home and Curriculum. 0 generic references rendered. 433 title mentions. Notes 2:233 (2.7, 9.4) and 12:32 (9.4) shown in English. 0 missing UI keys. |
| Browser walk, Malay | 773 steps. 0 generic references rendered. 526 title mentions. Both notes shown in Malay on the same verses. 0 missing UI keys. |
| Language switch | Lesson 9.4: EN → BM → EN shows the English note, then Malay, then English again, on both the Qur'an step (2:233) and the notice (12:32). |
| Storage | Only `qurra-grammar:lang:v1` written during the switch test; no new keys. |
| BiDi audit | 1,696 screens per language: 0 violations, 0 unisolated Arabic runs. |
| Console | No errors (one pre-existing `favicon.ico` 404 on the first load). |

## 6. Remaining issues for the owner

1. **Arabic كتابك (56 occurrences, 28 per language).**
   - These appear inside Arabic sentences, for example in sourceNote details and explanations.
   - **Deferred by the owner (B-10, 2026-12-07).** The original Arabic sentences stay intact.
   - They are listed in the inventory with action `RETAINED`.
2. **Code comments (4).** These are developer notes only. They can be updated whenever convenient.
3. **K-4 and K-6 register rows.** Their English original text now contains the title instead of "your book". The register was refreshed. K-4 was applied on 2026-12-07 with the owner's wording ("condition"). K-6 was approved with no change.
