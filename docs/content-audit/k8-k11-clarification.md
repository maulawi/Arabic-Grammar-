# K-8 and K-11: clarification for the content owner

2026-12-07 · **Outcome (later the same day): both APPROVED and APPLIED.**

- **K-8:** Option A, the Arabic-terms-only wording.
  - English: "…example of الحروف غير العاملة, not الحروف العاملة:"
  - Malay: "…bagi الحروف غير العاملة, bukan الحروف العاملة:"
- **K-11:** the owner's revised wording, «لا علاقة — أداتان مختلفتان تمامًا، وإن تشابهتا في الرسم».

The analysis below is kept as the record of the clarification. "As it stands" refers to the text before the change.

---

## K-8 — Lesson 10.8 (حروف العطف), `sourceNote.detail`

**Location:**

- English: `js/lessonContent.js:14041`
- Malay: `translations/lessons-part10-ms.json:893`

### The full note as it stands

**English:**

> وَأَمَّا عَطْفُ النَّسَقِ: فَهُوَ التَّابِعُ الَّذِي يَتَوَسَّطُ بَيْنَهُ وَبَيْنَ مَتْبُوعِهِ حَرْفٌ مِنْ حُرُوفِ الْعَشَرَةِ (p. ~211) — Lesson 5.5's own citation, reused directly, with its Qur'anic example (Al-Ahzab 33:22) and Lesson 5.6's own meaning-glosses for each particle. This lesson's point is specifically what Lessons 5.5–5.6 (written before Part 10's عامل/غير عامل distinction existed) didn't frame explicitly: حروف العطف are this Part's first — and clearest — example of **عاملة الحروف ولیسَت غير عاملة**: the book's own description is يَتَوَسَّطُ (mediates/links), never يَنْصِبُ or يَرْفَعُ or يَخْفِضُ.

**Malay:**

> … حروف العطف adalah contoh pertama — dan paling jelas — dalam Bahagian ini bagi **عاملة الحروف وليست غير عاملة**: huraian teks itu sendiri ialah يَتَوَسَّطُ (menjadi perantara/menghubungkan), tidak pernah يَنْصِبُ atau يَرْفَعُ atau يَخْفِضُ.

### The surrounding lesson (what 10.8 teaches)

| Part of the lesson | Text, verbatim |
|---|---|
| Intro | "Conjunctions — Linking, Not Operating". "Every عامل so far forced a NEW حالة. This حرف group does real grammatical work — and forces nothing." |
| Objective 2 | "state why حروف العطف are **غير عاملة**: المعطوف يتبع المعطوف عليه's EXISTING حالة, by التبعية — not a new one forced by the حرف" |
| Breakdown 1 | "الحرف — **غير عامل**" … "NONE forces a new إعراب state, unlike every عامل in Lessons 10.3–10.7." |
| Breakdown 3 | "Remove حرف العطف from جَاءَ زَيْدٌ وَعَمْرٌو, and عَمْرٌو's own رفع doesn't vanish … That reversal is what عامل means; its absence is what غير عامل means." |
| Example contrast | "هنا العامل (إنّ) هو ما فرض النصب على زَيْدًا … الفرق هو بالضبط الفرق بين عامل وغير عامل." |
| Summary 1 | "حروف العطف العشرة … كلها **حروف غير عاملة**." |
| Practice p3 (true/false, answer **true**) | "جميع حروف العطف العشرة **غير عاملة**." |

**The distinction being taught.** The definition comes from Lesson 10.2: "العَامِلُ: مَا دَخَلَ عَلَى كَلِمَةٍ فَغَيَّرَ حَالَتَهَا الْإِعْرَابِيَّةَ".

- **الحروف العاملة.** These particles impose a new case state on another word, and that state disappears if the particle is removed. For example, إنّ makes its اسم منصوب.
- **الحروف غير العاملة.** These particles do real grammatical work, such as linking, but impose no state.
  - حروف العطف belong here. المعطوف takes its state from المعطوف عليه by التبعية; the particle does not give it.
  - The book's verb for them is يَتَوَسَّطُ ("stands between"), never a verb of operating such as يَنْصِبُ / يَرْفَعُ / يَخْفِضُ.

### What each wording claims

| | Wording | What it says |
|---|---|---|
| **Existing** | عاملة الحروف ولیسَت غير عاملة | Read literally: "(they are) operative — the particles — and not non-operative". It claims حروف العطف are **عاملة**, the opposite of everything else in the lesson. The phrase is also malformed: the adjective comes before the noun (عاملة الحروف), and it contains a Persian yeh, ی (U+06CC), in ولیست. Most likely the two terms were swapped by accident. |
| **Proposed (K-8, register)** | الحروف غير العاملة، وليست عاملة | "Non-operative particles, and not operative." This matches the lesson. The trailing "وليست عاملة" keeps the emphatic contrast that the original seems to have intended. |

### Recommendation for owner approval

There are two options:

- **Option A (recommended).** Keep the Arabic minimal and use the lesson's own two terms, so that no Arabic clause is newly composed.
  - English: "…example of الحروف غير العاملة, not الحروف العاملة: the book's own description is يَتَوَسَّطُ…"
  - Malay: "…bagi الحروف غير العاملة, bukan الحروف العاملة: huraian teks itu sendiri ialah يَتَوَسَّطُ…"
- **Option B.** Use the register's proposal as it stands, with an Arabic yeh: "…example of الحروف غير العاملة، وليست عاملة:" (English), with the same Arabic in the Malay.

Both options fix the meaning and remove the Persian yeh. Option A is clearer for learners because the contrast term is spelled out in full.

---

## K-11 — Lesson 7.5 (أدوات الشرط الجازمة), practice question p3

**Location:** `js/lessonContent.js:10301–10308`.

- The Malay package (`translations/lessons-part7-ms.json:800–801`) localizes only the prompt's "Part 6" and the explanation's "Right".
- The answer options have no Malay text, so the Arabic options are shown in both languages.

### The whole question as it stands

| Field | Text |
|---|---|
| Type | multiple-choice |
| Prompt (EN) | إنْ (الشرطية الجازمة) وإنّ (الناسخة من Part 6) — ما العلاقة بينهما؟ |
| Prompt (MS) | إنْ (الشرطية الجازمة) وإنّ (الناسخة من Bahagian 6) — ما العلاقة بينهما؟ |
| Option a (**correct**) | لا علاقة — أداتان مختلفتان تمامًا، **رغم تشابه النطق بالإنجليزية** |
| Option b | نفس الأداة بالضبط |
| Option c | إنْ هي شكل مخفف من إنّ |
| Correct answer | `a` |
| Explanation (EN) | Right — إنْ (سكون) شرطية جازمة تدخل على الفعل؛ إنّ (شدّة) ناسخة تدخل على الجملة الاسمية. أداتان مختلفتان كليًا. |
| Explanation (MS) | Betul — إنْ (سكون) شرطية جازمة تدخل على الفعل؛ إنّ (شدّة) ناسخة تدخل على الجملة الاسمية. أداتان مختلفتان كليًا. |

### The problem

The correct answer gives its reason as "although they sound alike **in English**" (تشابه النطق بالإنجليزية). That reason has nothing to do with Arabic grammar. It also reads oddly to Malay learners, who see the same Arabic.

The real reason learners confuse the two particles is in Arabic itself:

- they are written with the same letters, إ ن, and look identical when unvowelled;
- they differ only by سكون versus شدّة, as the explanation says.

### Why the proposed wording is correct, and one refinement

- **The register's proposal:** "لا علاقة — أداتان مختلفتان تمامًا، رغم تشابههما في الرسم والنطق" ("no relation — two completely different particles, despite their similarity in writing and pronunciation").
  - It is grammatical Arabic. تشابههما correctly uses the dual pronoun for the two particles.
  - It moves the reason into Arabic.
  - It keeps the keyed answer true. The prompt asks only about إنْ **الشرطية** and إنّ **الناسخة**, which are unrelated particles.
- **Refinement.** "في النطق" is the weaker half of that claim. The pronunciation is close but not identical (إنْ with سكون, إنّ with شدّة), and the explanation teaches exactly that difference. "في الرسم" (in writing) is fully accurate on its own.

**A note on option c (no change proposed).** Arabic grammar does have an إنْ المخففة من الثقيلة, a lightened form of إنّ. Option c is wrong only because the prompt restricts the question to إنْ **الشرطية**. The keyed answer is therefore correct. If wanted later, option c could be made explicit, for example "إنْ الشرطية هي شكل مخفف من إنّ". That would be a separate change requiring separate approval.

### Recommendation for owner approval

- **Recommended final wording for option a:** «لا علاقة — أداتان مختلفتان تمامًا، وإن تشابهتا في الرسم» ("No relation — two completely different particles, even though they look alike in writing.")
- **Acceptable alternative:** the register's proposal as it stands, «لا علاقة — أداتان مختلفتان تمامًا، رغم تشابههما في الرسم والنطق».

Either one changes only option a's closing clause. The prompt, the other options, the correct answer (`a`) and the explanation stay as they are.
