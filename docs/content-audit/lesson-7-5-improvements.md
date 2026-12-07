# Lesson 7.5 — additional improvements (outside the 12 corrections)

2026-12-07 · Working tree on top of commit `5cb3036` · **Not committed.**

These three changes are **separate from the original Phase 2A corrections K-1…K-12**:

- They are not counted in the 12 and are not rows in `content-correction-register.csv`.
- They are tracked here as **L7.5-A, L7.5-B and L7.5-C**.

They arose from the owner's visual review of Lesson 7.5 after K-11 was applied. That review found two problems:

- the إنْ / إنّ explanation was too complicated for beginners;
- whole Arabic sentences set inside English/Malay sentences rendered in a fragmented, reversed order.

## Status

| Stage | Result | Date |
|---|---|---|
| 1. Proposal | Exact files, blocks and wording shown to the owner before any edit | 2026-12-07 |
| 2. Owner approval | **APPROVED** (all three, exactly as proposed) | 2026-12-07 |
| 3. Applied | **APPLIED** (6 lines in 2 files) | 2026-12-07 |
| 4. Technical validation | **PASSED** (see below) | 2026-12-07 |
| 5. Owner visual review in Chromium | **CONFIRMED SATISFACTORY** | 2026-12-07 |

## The changes (exact text)

Files changed: `js/lessonContent.js` (English) and `translations/lessons-part7-ms.json` (Malay).

### L7.5-A — Concept card 1 explanation (`definitionBreakdown[0].explanation`)

**Location:** EN `js/lessonContent.js:10199` · MS `lessons-part7-ms.json:679`

**English**

- Before:
  > يَشَأْ (فعل الشرط) ويُذْهِبْكُمْ (جواب الشرط/الجزاء) — كلاهما مجزوم بإنْ. Careful: this إنْ (سكون, شرطية) is a completely different particle from إنّ (شدّة, from Part 6's النواسخ) — same English spelling, nothing else in common.
- After:
  > In this ayah, إِنْ puts both verbs into جزم: يَشَأْ is the condition (فعل الشرط), and يُذْهِبْكُمْ is the result (جواب الشرط). Do not confuse إِنْ with إِنَّ. إِنْ means “if”: it is a conditional particle (حرف شرط) that introduces a condition. إِنَّ means “indeed”: it is an emphatic particle, one of الحروف الناسخة. They look similar, but their meanings and grammatical functions are different.

**Malay**

- Before:
  > يَشَأْ (فعل الشرط) ويُذْهِبْكُمْ (جواب الشرط/الجزاء) — كلاهما مجزوم بإنْ. Berhati-hati: إنْ ini (سكون, شرطية) adalah zarah yang sama sekali berbeza daripada إنّ (شدّة, daripada النواسخ Bahagian 6) — ejaan yang sama dalam bahasa Inggeris, tiada persamaan lain.
- After:
  > Dalam ayat ini, إِنْ menjadikan kedua-dua fi'il مجزوم: يَشَأْ ialah syaratnya (فعل الشرط), dan يُذْهِبْكُمْ ialah jawapannya (جواب الشرط). Jangan kelirukan إِنْ dengan إِنَّ. إِنْ bermaksud “jika”: ia ialah zarah syarat (حرف شرط) yang digunakan untuk menunjukkan sesuatu syarat. إِنَّ bermaksud “sesungguhnya”: ia digunakan untuk memberikan penegasan dan merupakan salah satu الحروف الناسخة. Kedua-duanya kelihatan hampir sama, tetapi mempunyai makna dan fungsi tatabahasa yang berbeza.

**Notes**

- The grammatical fact is kept: both verbs are مجزوم because of إنْ.
- The alternative name الجزاء was dropped from this card for simplicity. The book quotation on the same screen still gives «جَوَابًا وَجَزَاءً».
- "zarah syarat" follows the course's existing Malay term for "particle" (*zarah*). The owner's draft wording "kata sendi syarat" was not used: in Malay grammar, *kata sendi* means a preposition. The owner approved the version with "zarah".

### L7.5-B — Objective 2 (`objective[1]`)

**Location:** EN `js/lessonContent.js:10183` · MS `lessons-part7-ms.json:670`

**English**

- Before: "tell إنْ الشرطية (this lesson) apart from إنّ الناسخة (Part 6) — same spelling in English, different particles entirely"
- After: "tell إِنْ (“if”, this lesson) apart from إِنَّ (“indeed”, Part 6): they look similar, but their meanings and grammatical functions are different"

**Malay**

- Before: "membezakan إنْ الشرطية (pelajaran ini) daripada إنّ الناسخة (Bahagian 6) — ejaan yang sama dalam bahasa Inggeris, tetapi zarah yang sama sekali berbeza"
- After: "membezakan إِنْ (“jika”, pelajaran ini) daripada إِنَّ (“sesungguhnya”, Bahagian 6): kedua-duanya kelihatan hampir sama, tetapi makna dan fungsi tatabahasanya berbeza"

### L7.5-C — Summary statement 3 (`summary[2]`; the same Arabic in both languages)

**Location:** EN `js/lessonContent.js:10337` · MS `lessons-part7-ms.json:837`

- Before: «إنْ الشرطية ليست إنّ الناسخة — أداتان مختلفتان، رغم تشابه الاسم بالإنجليزية.»
- After: «إِنْ الشرطية حرف شرط، وإِنَّ الناسخة حرف توكيد — متشابهتان في الرسم، مختلفتان في المعنى والعمل.»

**Why.** The old summary gave the same English-based reason that K-11 corrected in practice question p3. The new wording matches K-11 («وإن تشابهتا في الرسم») and makes no claim about pronunciation.

## Not changed

- Summary statements 1, 2 and 4.
- Practice question p3: its prompt, options, correct answer `a` and explanation were checked and are consistent.
- The concept lead, book quotations, source note, Qur'anic examples and references.
- The BiDi renderer (`js/render.js`) and the CSS.
- The 56 Arabic كتابك (B-10, deferred).

## Technical validation (2026-12-07)

| Check | Result |
|---|---|
| Scope | Only the 6 intended lines changed. Line counts and line endings preserved. No other app file changed. |
| Arabic isolation (the app's own `qgArabicIsolateRanges`, and the live DOM) | The card's 12 Arabic units are each a single term; no Arabic phrase is fragmented. Before the change, the card had a whole Arabic sentence split into 5 pieces that displayed in reverse order. |
| Visual order (measured on-screen positions, EN and MS) | Every piece displays left-to-right in source order. English/Malay word order is natural, and no Arabic is reversed. «حرف شرط» wraps across a line end in correct RTL order. |
| Summary statement 3 | Renders as one RTL unit, like statements 1, 2 and 4 |
| Chromium, Lesson 7.5, EN and MS | New text renders in the objective, concept card and summary. No missing UI keys. Only the existing `favicon.ico` 404. |
| BiDi audit (whole app) | 1,696 screens per language, 0 violations, 0 unisolated |
| `node --check` / JSON parse | All JS files pass; all `translations/*.json` parse |

## Owner visual approval

The content owner reviewed Lesson 7.5 in Chromium in English and Malay. They confirmed the corrections are satisfactory on **2026-12-07**.
