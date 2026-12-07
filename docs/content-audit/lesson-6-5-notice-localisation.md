# Lesson 6.5 — Notice question localised for beginners (EN / BM)

2026-12-07 · Working tree on top of commit `5cb3036` · **Not committed.** Approved and specified by the content owner.

## Purpose

The Notice step of Lesson 6.5 is a **grammar practice question**. Its instructions, answer choices and feedback were mostly in Arabic. They are now in English (EN) and Malay (BM), so that beginners can follow them. The two Arabic examples are unchanged.

## Location

- **EN:** `js/lessonContent.js`, Lesson 6.5 `noticeInteraction` (lines 8766–8779)
- **BM:** `translations/lessons-part6-ms.json`, Lesson 6.5 `noticeInteraction` (lines 688–706)

## Unchanged

| Item | Value |
|---|---|
| Arabic examples (`promptAr`, harakat included) | «وَكَانَ اللَّهُ غَفُورًا رَحِيمًا — فَإِنَّ اللَّهَ غَفُورٌ رَحِيمٌ» (byte-identical, verified) |
| Correct answer | `a` |
| Question logic | Same three choices (governing word / spelling mistake / no difference), same order and ids |
| References | None given, none invented. The B-2 reference for this display stays **UNRESOLVED**. |

## Before and after

### Heading (`promptContext`)

| | Before | After |
|---|---|---|
| EN | Comparing both verses | Comparing two examples |
| BM | Membandingkan kedua-dua ayat | Membandingkan dua contoh |

### Question (`question`)

- **Before** (the same Arabic in EN and BM):
  > لماذا جاءت «اللَّهُ» مرفوعة في الأولى و«اللَّهَ» منصوبة في الثانية؟
- **After, EN:**
  > Why is the word الله in the nominative case (مرفوع) in the first example, but in the accusative case (منصوب) in the second?
- **After, BM:**
  > Mengapakah perkataan الله berada dalam keadaan marfu‘ (مرفوع) dalam contoh pertama, tetapi mansub (منصوب) dalam contoh kedua?

### Answer choices (`options`)

**Rendering note.**

- The renderer shows `labelAr` in preference to `labelEn`.
- `labelAr` is a protected key that the Malay package can never override.
- The choices therefore now use `labelEn` only (English in `lessonContent.js`, Malay in the BM package).
- The original Arabic labels are recorded here. No renderer change was made.

| id | Before: `labelAr` (shown in both languages) | Before: `labelEn` (not shown) / BM `labelEn` (not shown) | After, EN | After, BM |
|---|---|---|---|---|
| a ✓ | لأن الناسخ مختلف: كان ترفع اسمها، وإنّ تنصب اسمها | a different ناسخ entered each sentence / ناسخ yang berbeza memasuki setiap ayat | Because the governing word is different: كان raises its subject, while إنّ puts its subject in the accusative case. | Kerana amil yang mempengaruhinya berbeza: كان menjadikan isimnya marfu‘, manakala إنّ menjadikan isimnya mansub. |
| b | خطأ إملائي | a spelling mistake / kesilapan ejaan | It is a spelling mistake. | Ini ialah kesalahan ejaan. |
| c | لا فرق في المعنى بينهما | there's no real difference / tiada perbezaan yang sebenar | There is no grammatical difference between them. | Tiada perbezaan tatabahasa antara kedua-duanya. |

### Feedback (`correctFeedback` / `incorrectFeedback`)

The app already shows a badge before the feedback ("Exactly." / "Not quite.", BM "Tepat sekali." / "Belum tepat."). The new feedback text therefore does not repeat that lead-in.

| | Before | After |
|---|---|---|
| EN correct | Right — كان رفعت اسمها، وإنّ نصبت اسمها. نفس الكلمة، ناسخ مختلف، إعراب مختلف. | In the first example, كان raises its subject, so الله is مرفوع. In the second, إنّ puts its subject in the accusative case, so الله is منصوب. The same word takes a different case because a different word governs it. |
| EN incorrect | Not quite — look at which ناسخ opens each sentence: كان في الأولى، إنّ في الثانية. | Look at the word that opens each example: كان in the first and إنّ in the second. Each one gives its subject a different case. |
| BM correct | Betul — كان رفعت اسمها، وإنّ نصبت اسمها. نفس الكلمة، ناسخ مختلف، إعراب مختلف. | Dalam contoh pertama, كان menjadikan isimnya marfu‘, jadi الله ialah مرفوع. Dalam contoh kedua, إنّ menjadikan isimnya mansub, jadi الله ialah منصوب. Perkataan yang sama menerima i‘rab yang berbeza kerana amil yang mempengaruhinya berbeza. |
| BM incorrect | Belum tepat — lihat ناسخ mana yang membuka setiap ayat: كان في الأولى، إنّ في الثانية. | Perhatikan perkataan yang memulakan setiap contoh: كان dalam contoh pertama dan إنّ dalam contoh kedua. Setiap satu memberikan keadaan i‘rab yang berbeza kepada isimnya. |

The heading, question and choices are the owner's exact wording. Claude wrote the feedback text, following the owner's requirement that the feedback be localised and not Arabic-only.

## Revision 2 (2026-12-07): Arabic grammatical terms as the primary terms

**Owner's principle.**

- Teach the traditional terms directly: مرفوع marfū‘, منصوب manṣūb, مجرور majrūr, مجزوم majzūm.
- Don't use "nominative / accusative / genitive case" or "jussive mood" as alternative labels in this exercise.

The text in the "After" columns above is now **revision 1** (history). Only these fields changed; the heading is unchanged from revision 1.

| Field | EN (current) | BM (current) |
|---|---|---|
| Heading | Comparing two examples | Membandingkan dua contoh |
| Question | Why does the word الله have the grammatical state of marfū‘ (مرفوع) in the first example, but manṣūb (منصوب) in the second? | Mengapakah perkataan الله berada dalam keadaan marfū‘ (مرفوع) dalam contoh pertama, tetapi manṣūb (منصوب) dalam contoh kedua? |
| Choice a ✓ | Because the governing word is different: كان makes its ism marfū‘, while إنّ makes its ism manṣūb. | Kerana amil yang mempengaruhinya berbeza: كان menjadikan isimnya marfū‘, manakala إنّ menjadikan isimnya manṣūb. |
| Choice b | There is a spelling mistake. | Terdapat kesalahan ejaan. |
| Choice c | There is no grammatical difference between them. | Tiada perbezaan tatabahasa antara kedua-duanya. |
| Correct feedback | كان and إنّ have different grammatical effects. كان makes its ism marfū‘, while إنّ makes its ism manṣūb. That is why الله has a different grammatical state in the two examples. | كان dan إنّ mempunyai kesan tatabahasa yang berbeza. كان menjadikan isimnya marfū‘, manakala إنّ menjadikan isimnya manṣūb. Oleh itu, perkataan الله mempunyai keadaan i‘rab yang berbeza dalam kedua-dua contoh. |
| Incorrect feedback | Look at the word that opens each example: كان in the first and إنّ in the second. Each one has a different grammatical effect on its ism. | Perhatikan perkataan yang memulakan setiap contoh: كان dalam contoh pertama dan إنّ dalam contoh kedua. Setiap satu mempunyai kesan tatabahasa yang berbeza terhadap isimnya. |

**Who wrote what.**

- The question, choices and correct feedback are the owner's exact wording.
- The incorrect feedback was reworded by Claude to the same terminology; the owner gave no wording for it.
- Revision 1's feedback contained no source-based information (it was Claude's wording), so the owner's explanation replaces it.

**Unchanged:** the Arabic examples (byte-identical), the choice ids and order, correct answer `a`, and all other lessons.

## Relationship to the Qur'anic Examples collection and B-2

- **No new record was added** to the collection, and these phrases were not given a new record.
- **The existing record stays:** the collection already contained `6.5:notice:unreferenced` from the Phase 2A register (one of the 218 records). It remains unchanged; removing it is a separate decision for the owner.
- **Live caption:** the collection reads this display's caption live from the lesson data, so it now shows "Comparing two examples".
- **Register unchanged:** the register's `existingSourceLabel` keeps the historical "Comparing both verses".
- **B-2 status unchanged:** wording verified; reference and boundary unresolved; no excerpt label.
