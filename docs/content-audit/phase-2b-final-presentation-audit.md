# Phase 2B — Final content-presentation audit

Status: **audit and proposals only. Nothing has been implemented.** Prepared 2026-12-07 for owner and teacher review.

> Later the same day, the owner decided on these proposals, and they were implemented. See [phase-2b-decisions-and-implementation.md §9](phase-2b-decisions-and-implementation.md). The audit below is kept as it was written. In particular, "shown today" means at the time of the audit. Note also that the Malay wording the owner approved for the three label notes differs slightly from the proposal in §2.3. The approved wording is in §9.

This audit covers three issues left open by the Phase B refinements:
1. Challenge feedback that is shared between correct and incorrect answers.
2. The Malay version of the notes after "QURRA supplementary example".
3. The automatic spoiler classification on the Qur'anic Examples page.

Each section lists the findings first, then a **Proposed change** block that is kept apart from the existing content. No lesson content, translation, Qur'anic text, collection data, storage or code was changed for this audit.

Companion files (full inventories, with the original text in English and Malay):
- [phase-2b-shared-feedback-audit.csv](phase-2b-shared-feedback-audit.csv): all 67 challenges and 345 practice questions.
- [phase-2b-spoiler-classification-review.csv](phase-2b-spoiler-classification-review.csv): all 166 collapsed notes and notices.

---

## 1. Challenge feedback consistency

### 1.1 How feedback is shown today

- Every Qur'an Challenge stores **one** text, `quranChallenge.explanation`. There is no separate correct or incorrect feedback, and no feedback per option. The lesson screen passes the same text for both outcomes ([js/lessonRender.js:506](../../js/lessonRender.js#L506)), and the Qur'anic Examples page does the same ([js/quranExamples.js:729](../../js/quranExamples.js#L729)).
- `renderAnswerFeedback` ([js/lessonRender.js:612](../../js/lessonRender.js#L612)) puts a badge in front of the text:
  - "✓ Exactly." (BM "✓ Tepat sekali.") after a correct answer;
  - "Not quite." (BM "Belum tepat.") after an incorrect one.
- Since the refinements, a badge that repeats the text's own opening is reduced (correct: "✓" only) or dropped (incorrect).
- After any answer, the correct option button is already highlighted as correct, and a wrong choice is highlighted as incorrect.

### 1.2 Findings: challenges

| | Count |
|---|---|
| Challenges | 67 |
| Shared explanation for both outcomes | 67 (all) |
| Explanation opens with an affirmative ("Right —" / BM "Betul —") | **55** |
| Of those, shown after an incorrect answer as "Not quite. Right — …" (BM "Belum tepat. Betul — …") | **55** (every one) |
| Explanation opens with the answer itself ("Yes —" / "No —", BM "Ya —" / "Tidak —") | 12 |
| Other openings | 0 |

- The Malay explanations follow the English exactly: each "Right —" is "Betul —", each "Yes —" is "Ya —", each "No —" is "Tidak —".
- None opens with "Correct", "Exactly" or "Tepat".
- **The 12 Yes/No explanations are not a problem.** "Not quite. Yes — …" is accurate: the learner picked No, and the text gives the answer. They are listed in §1.4 for completeness.

### 1.3 Challenges where an affirmative opening is shown after an incorrect answer (55)

- "Shown after a correct answer" is "✓" plus the text.
- "Shown after an incorrect answer" is "Not quite." plus the same text.
- The Malay text and its display are in the CSV.

| # | Question id | Lesson | Correct answer | Stored explanation (shared; EN) | Shown after correct | Shown after incorrect | Problem | Source (EN · MS) |
|---|---|---|---|---|---|---|---|---|
| 1 | `3.2:challenge:112:2` | 3.2 | الضمة | Right — plain مفرد nouns take the default sign, الضمة الظاهرة. No substitute needed here. | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:3021](../../js/lessonContent.js#L3021) · [translations/lessons-part3-ms.json:296](../../translations/lessons-part3-ms.json#L296) |
| 2 | `3.3:challenge:5:23` | 3.3 | الألف | Right — المثنى takes الألف for رفع, نيابة عن الضمة. | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:3209](../../js/lessonContent.js#L3209) · [translations/lessons-part3-ms.json:475](../../translations/lessons-part3-ms.json#L475) |
| 3 | `3.4:challenge:108:1` | 3.4 | الفتحة | Right — a plain مفرد noun takes the default sign, الفتحة الظاهرة. | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:3373](../../js/lessonContent.js#L3373) · [translations/lessons-part3-ms.json:627](../../translations/lessons-part3-ms.json#L627) |
| 4 | `3.5:challenge:2:128` | 3.5 | الياء | Right — المثنى takes الياء for نصب (and for خفض too, as you'll see next lesson) — only رفع uses الألف for the dual. | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:3564](../../js/lessonContent.js#L3564) · [translations/lessons-part3-ms.json:814](../../translations/lessons-part3-ms.json#L814) |
| 5 | `3.6:challenge:12:81` | 3.6 | الياء | Right — أَبِيكُمْ is one of الأسماء الستة, so الياء substitutes for الكسرة here. | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:3749](../../js/lessonContent.js#L3749) · [translations/lessons-part3-ms.json:990](../../translations/lessons-part3-ms.json#L990) |
| 6 | `3.7:challenge:65:2` | 3.7 | الحذف — a dropped letter | Right — يَتَّقِ is معتل الآخر (its أصل ends in ي), so جزم is marked by dropping that weak final letter, exactly the rule from this lesson. (This particular citation is QURRA's own pick, illustrating the book's own rule — see this lesson's source note.) | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:3912](../../js/lessonContent.js#L3912) · [translations/lessons-part3-ms.json:1145](../../translations/lessons-part3-ms.json#L1145) |
| 7 | `4.2:challenge:5:23` | 4.2 | الألف | Right — رَجُلَانِ is مثنى, so it takes الألف, رفع's substitute sign for the dual, exactly as Part 3 taught. | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:4417](../../js/lessonContent.js#L4417) · [translations/lessons-part4-ms.json:263](../../translations/lessons-part4-ms.json#L263) |
| 8 | `4.3:challenge:7:149` | 4.3 | الجار والمجرور | Right — الجار والمجرور. (This particular citation is QURRA's own pick, not a reproduction of the book's own example for this category — see this lesson's source note.) | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:4583](../../js/lessonContent.js#L4583) · [translations/lessons-part4-ms.json:426](../../translations/lessons-part4-ms.json#L426) |
| 9 | `4.4:challenge:112:2` | 4.4 | اللَّهُ | Right — اللَّهُ opens the sentence with nothing spoken acting on it. الصَّمَدُ is its خبر — next lesson's role. | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:4726](../../js/lessonContent.js#L4726) · [translations/lessons-part4-ms.json:545](../../translations/lessons-part4-ms.json#L545) |
| 10 | `4.5:challenge:2:245` | 4.5 | جملة فعلية | Right — a full verbal clause (جملة فعلية) is الخبر here, في محل رفع as a whole. | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:4888](../../js/lessonContent.js#L4888) · [translations/lessons-part4-ms.json:686](../../translations/lessons-part4-ms.json#L686) |
| 11 | `4.7:challenge:2:3` | 4.7 | الفتحة | Right — a plain مفرد noun takes نصب's default sign, الفتحة الظاهرة, exactly as Part 3 taught. | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:5163](../../js/lessonContent.js#L5163) · [translations/lessons-part4-ms.json:913](../../translations/lessons-part4-ms.json#L913) |
| 12 | `4.8:challenge:4:164` | 4.8 | التوكيد | Right — pure emphasis, confirming the speaking genuinely, directly happened. | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:5306](../../js/lessonContent.js#L5306) · [translations/lessons-part4-ms.json:1033](../../translations/lessons-part4-ms.json#L1033) |
| 13 | `4.9:challenge:73:2` | 4.9 | مختص | Right — "the night" is a specific, nameable span, not a vague one. | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:5449](../../js/lessonContent.js#L5449) · [translations/lessons-part4-ms.json:1154](../../translations/lessons-part4-ms.json#L1154) |
| 14 | `4.10:challenge:2:207` | 4.10 | مفعول لأجله | Right — it explains WHY, the hallmark of المفعول لأجله. | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:5592](../../js/lessonContent.js#L5592) · [translations/lessons-part4-ms.json:1271](../../translations/lessons-part4-ms.json#L1271) |
| 15 | `4.11:challenge:31:13` | 4.11 | المضاف | Right — addressed AND possessed ("my son"), so it's المضاف, genuinely منصوب. | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:5735](../../js/lessonContent.js#L5735) · [translations/lessons-part4-ms.json:1391](../../translations/lessons-part4-ms.json#L1391) |
| 16 | `4.12:challenge:28:21` | 4.12 | الفاعل المستتر (هو) | Right — خَرَجَ's فاعل here is a hidden ضمير مستتر ("he"), and خَائِفًا describes that hidden doer's state. | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:5878](../../js/lessonContent.js#L5878) · [translations/lessons-part4-ms.json:1511](../../translations/lessons-part4-ms.json#L1511) |
| 17 | `4.13:challenge:54:12` | 4.13 | WHAT the earth burst forth into | Right — without التمييز, "We caused the earth to burst forth" would leave WHAT genuinely unclear. | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:6021](../../js/lessonContent.js#L6021) · [translations/lessons-part4-ms.json:1631](../../translations/lessons-part4-ms.json#L1631) |
| 18 | `4.14:challenge:2:249` | 4.14 | The sentence is تام موجب (complete and positive) | Right — it's specifically the تام موجب pattern that makes نصب mandatory here, not a blanket rule for every sentence type. | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:6164](../../js/lessonContent.js#L6164) · [translations/lessons-part4-ms.json:1754](../../translations/lessons-part4-ms.json#L1754) |
| 19 | `4.16:challenge:110:2` | 4.16 | الكسرة | Right — a plain مفرد noun takes خفض's default sign, الكسرة الظاهرة, exactly as Part 3 taught. | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:6443](../../js/lessonContent.js#L6443) · [translations/lessons-part4-ms.json:1979](../../translations/lessons-part4-ms.json#L1979) |
| 20 | `4.17:challenge:110:2` | 4.17 | مضاف إليه | Right — اللَّهِ is مضاف إليه for دِينِ, مخفوض بالإضافة. | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:6586](../../js/lessonContent.js#L6586) · [translations/lessons-part4-ms.json:2096](../../translations/lessons-part4-ms.json#L2096) |
| 21 | `5.2:challenge:2:281` | 5.2 | نعت لـ«يومًا» | Right — نعت لـ«يومًا» (نكرة), exactly the condition Mutammimat al-Ajurrumiyyah gives. | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:6901](../../js/lessonContent.js#L6901) · [translations/lessons-part5-ms.json:252](../../translations/lessons-part5-ms.json#L252) |
| 22 | `5.3:challenge:1:1` | 5.3 | نعت ثانٍ مجرور | Right — نعت ثانٍ لـ(اللَّهِ), مجرور مثله. | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:7074](../../js/lessonContent.js#L7074) · [translations/lessons-part5-ms.json:419](../../translations/lessons-part5-ms.json#L419) |
| 23 | `5.4:challenge:1:1` | 5.4 | المدح | Right — المدح, per p. 207. | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:7246](../../js/lessonContent.js#L7246) · [translations/lessons-part5-ms.json:587](../../translations/lessons-part5-ms.json#L587) |
| 24 | `5.5:challenge:33:22` | 5.5 | الواو | Right — الواو. | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:7405](../../js/lessonContent.js#L7405) · [translations/lessons-part5-ms.json:730](../../translations/lessons-part5-ms.json#L730) |
| 25 | `5.7:challenge:15:30` | 5.7 | توكيد معنوي ثانٍ | Right — a second توكيد معنوي, reinforcing كُلُّهُمْ. | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:7698](../../js/lessonContent.js#L7698) · [translations/lessons-part5-ms.json:1005](../../translations/lessons-part5-ms.json#L1005) |
| 26 | `5.8:challenge:1:6` | 5.8 | الصِّرَاطَ الْمُسْتَقِيمَ | Right — بدل كل من كل من «الصراط المستقيم»، كما يذكر كتابك (p. 222). | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:7872](../../js/lessonContent.js#L7872) · [translations/lessons-part5-ms.json:1169](../../translations/lessons-part5-ms.json#L1169) |
| 27 | `6.2:challenge:25:70` | 6.2 | خبر ثانٍ لكان، منصوب | Right — a second خبر لكان, منصوب like the first. | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:8335](../../js/lessonContent.js#L8335) · [translations/lessons-part6-ms.json:274](../../translations/lessons-part6-ms.json#L274) |
| 28 | `6.3:challenge:19:31` | 6.3 | مَا المصدرية الظرفية | Right — ما دُمْتُ حَيًّا = "as long as I remain alive" — ما المصدرية الظرفية is دام's one and only condition. | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:8492](../../js/lessonContent.js#L8492) · [translations/lessons-part6-ms.json:432](../../translations/lessons-part6-ms.json#L432) |
| 29 | `6.4:challenge:2:192` | 6.4 | خبر ثانٍ لإنّ، مرفوع | Right — خبر ثانٍ, مرفوع مثل الأول — غَفُورٌ ورَحِيمٌ كلاهما خبران لإنّ. | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:8671](../../js/lessonContent.js#L8671) · [translations/lessons-part6-ms.json:599](../../translations/lessons-part6-ms.json#L599) |
| 30 | `6.5:challenge:2:192` | 6.5 | تصبح «اللَّهُ»، مرفوعة | Right — كان ترفع اسمها دائمًا، بعكس إنّ. | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:8828](../../js/lessonContent.js#L8828) · [translations/lessons-part6-ms.json:749](../../translations/lessons-part6-ms.json#L749) |
| 31 | `6.6:challenge:26:50` | 6.6 | اسم لا، مبني على الفتح في محل نصب | Right — ضَيْرَ مفرد، اسم لا مبني على الفتح؛ وخبرها محذوف هنا تقديره: علينا. | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:8997](../../js/lessonContent.js#L8997) · [translations/lessons-part6-ms.json:906](../../translations/lessons-part6-ms.json#L906) |
| 32 | `6.7:challenge:70:6` | 6.7 | مفعول أول، في محل نصب | Right — الهاء هي المفعول الأول لرأى؛ بَعِيدًا هو المفعول الثاني. | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:9156](../../js/lessonContent.js#L9156) · [translations/lessons-part6-ms.json:1062](../../translations/lessons-part6-ms.json#L1062) |
| 33 | `6.8:challenge:105:5` | 6.8 | مفعول أول، في محل نصب | Right — هم: مفعول أول في محل نصب؛ كَعَصْفٍ مَّأْكُولٍ (الجار والمجرور) متعلق بمحذوف هو المفعول الثاني. | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:9323](../../js/lessonContent.js#L9323) · [translations/lessons-part6-ms.json:1221](../../translations/lessons-part6-ms.json#L1221) |
| 34 | `7.2:challenge:55:6` | 7.2 | ثبوت النون — the nun staying attached | Right — يَسْجُدَانِ carries a dual pronoun (الأفعال الخمسة), so رفع is marked بثبوت النون, exactly as Lesson 3.3 taught. | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:9774](../../js/lessonContent.js#L9774) · [translations/lessons-part7-ms.json:281](../../translations/lessons-part7-ms.json#L281) |
| 35 | `7.3:challenge:4:28` | 7.3 | منصوب بالفتحة | Right — أنْ ناصب، فـ يُخَفِّفَ منصوب بالفتحة الظاهرة. This is Mutammimat al-Ajurrumiyyah's own citation for «أن» (p. 183). | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:9957](../../js/lessonContent.js#L9957) · [translations/lessons-part7-ms.json:451](../../translations/lessons-part7-ms.json#L451) |
| 36 | `7.4:challenge:9:40` | 7.4 | مجزوم بالسكون | Right — لا الناهية جازمة، فـ تَحْزَنْ مجزوم بالسكون — Mutammimat al-Ajurrumiyyah's own citation (p. 192). | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:10148](../../js/lessonContent.js#L10148) · [translations/lessons-part7-ms.json:633](../../translations/lessons-part7-ms.json#L633) |
| 37 | `7.5:challenge:4:123` | 7.5 | حذف حرف العلة — a dropped weak letter | Right — يُجْزَ is معتل الآخر (أصله يُجْزَى), so جزم is marked بحذف حرف العلة, same rule as Lesson 3.7 — more on this in Lesson 7.6. | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:10331](../../js/lessonContent.js#L10331) · [translations/lessons-part7-ms.json:822](../../translations/lessons-part7-ms.json#L822) |
| 38 | `7.6:challenge:80:23` | 7.6 | حذف حرف العلة — a dropped weak letter | Right — يَقْضِ معتل الآخر، فعلامة جزمه حذف حرف العلة، تمامًا كما في Lesson 3.7. | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:10505](../../js/lessonContent.js#L10505) · [translations/lessons-part7-ms.json:990](../../translations/lessons-part7-ms.json#L990) |
| 39 | `8.1:challenge:6:22` | 8.1 | مبني على الفتح | Right — أَيْنَ is مبني على الفتح (p. 16), while كَمْ is مبني على السكون. Same category (اسم استفهام), different بناء — a reminder that مبني isn't one fixed vowel. | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:10843](../../js/lessonContent.js#L10843) · [translations/lessons-part8-ms.json:171](../../translations/lessons-part8-ms.json#L171) |
| 40 | `8.2:challenge:94:1` | 8.2 | نحن | Right — a مضارع beginning with ن always hides نحن as its فاعل: مستتر وجوبًا, Mutammimat al-Ajurrumiyyah's own rule (p. 55). | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:11021](../../js/lessonContent.js#L11021) · [translations/lessons-part8-ms.json:342](../../translations/lessons-part8-ms.json#L342) |
| 41 | `8.3:challenge:4:28` | 8.3 | جر | Right — attached after a حرف جر, كُمْ is في محل جر, exactly like الياء in مَرَّ بِي. | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:11185](../../js/lessonContent.js#L11185) · [translations/lessons-part8-ms.json:487](../../translations/lessons-part8-ms.json#L487) |
| 42 | `8.4:challenge:34:40` | 8.4 | المنصوب | Right — إيّا + ضمير is always from the 12-word منصوب set, and always a مفعول به, never a subject. | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:11354](../../js/lessonContent.js#L11354) · [translations/lessons-part8-ms.json:636](../../translations/lessons-part8-ms.json#L636) |
| 43 | `8.5:challenge:2:2` | 8.5 | في محل رفع مبتدأ | Right — like any اسم إشارة opening a sentence, ذَلِكَ is مبني في محل رفع مبتدأ. الكِتَابُ is its خبر. | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:11535](../../js/lessonContent.js#L11535) · [translations/lessons-part8-ms.json:800](../../translations/lessons-part8-ms.json#L800) |
| 44 | `8.6:challenge:59:10` | 8.6 | جمع مذكر | Right — Mutammimat al-Ajurrumiyyah's own worked example (p. 65): اسم موصول لجمع المذكر. | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:11728](../../js/lessonContent.js#L11728) · [translations/lessons-part8-ms.json:1010](../../translations/lessons-part8-ms.json#L1010) |
| 45 | `8.7:challenge:57:18` | 8.7 | أل موصولة بمعنى «الذي» | Right — Mutammimat al-Ajurrumiyyah's own rule (p. 67): أل تكون موصولًا اسميًّا إذا دخلت على اسم الفاعل أو اسم المفعول. المُصَّدِّقِين = الذين صدّقوا. (The book cites this quote as الأحزاب:35 — this course uses the verified reference, الحديد:18, where the text matches exactly; see this lesson's source note.) | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:11916](../../js/lessonContent.js#L11916) · [translations/lessons-part8-ms.json:1206](../../translations/lessons-part8-ms.json#L1206) |
| 46 | `9.1:challenge:23:112` | 9.1 | فعل ماضٍ، مبني على الفتح | Right — قَالَ is فعل ماضٍ مبني على الفتح, same as قَالَ in 19:30. Two different ayahs, the same fixed ending — exactly what البناء means. | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:12273](../../js/lessonContent.js#L12273) · [translations/lessons-part9-ms.json:175](../../translations/lessons-part9-ms.json#L175) |
| 47 | `9.2:challenge:5:117` | 9.2 | فعل ماضٍ، مبني على السكون | Right — قُلْتُ is مبني على السكون, because التاء (a moving raf' pronoun, في محل رفع فاعل) is attached. The same shift you saw in ضَرَبْتَ. | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:12451](../../js/lessonContent.js#L12451) · [translations/lessons-part9-ms.json:345](../../translations/lessons-part9-ms.json#L345) |
| 48 | `9.3:challenge:33:1` | 9.3 | مبني على حذف حرف العلة | Right — اتَّقِ is فعل أمر معتل, مبني على حذف حرف العلة (the و drops). Same pattern as اخْشَ، اغْزُ، ارْمِ. | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:12643](../../js/lessonContent.js#L12643) · [translations/lessons-part9-ms.json:530](../../translations/lessons-part9-ms.json#L530) |
| 49 | `9.4:challenge:2:255` | 9.4 | معرب، مرفوع بالضمة الظاهرة | Right — with neither building condition present, يَعْلَمُ stays معرب، مرفوع — the same state يَضْرِبُ is in, and the default for every مضارع verb. | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:12828](../../js/lessonContent.js#L12828) · [translations/lessons-part9-ms.json:711](../../translations/lessons-part9-ms.json#L711) |
| 50 | `10.3:challenge:110:2` | 10.3 | في: حرف جر عامل، خفض ما بعده | Right — في is a عامل حرف جر; its أثر is خفض on دِينِ, right after it. | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:13398](../../js/lessonContent.js#L13398) · [translations/lessons-part10-ms.json:289](../../translations/lessons-part10-ms.json#L289) |
| 51 | `10.4:challenge:4:28` | 10.4 | العامل: أنْ — المعمول: يُخَفِّفَ — الأثر: نصب بالفتحة | Right — أنْ (العامل) دخلت على يُخَفِّفَ (المعمول) فنصبته (الأثر) بالفتحة. Lesson 7.3's own citation, p. 183. | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:13558](../../js/lessonContent.js#L13558) · [translations/lessons-part10-ms.json:441](../../translations/lessons-part10-ms.json#L441) |
| 52 | `10.5:challenge:9:40` | 10.5 | العامل: لا الناهية — المعمول: تَحْزَنْ — الأثر: جزم بالسكون | Right — لا الناهية (العامل) دخلت على تَحْزَنْ (المعمول) فجزمته (الأثر) بالسكون. (الإنّ بعدها عامل مختلف تمامًا — Lesson 10.6's own subject.) | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:13716](../../js/lessonContent.js#L13716) · [translations/lessons-part10-ms.json:612](../../translations/lessons-part10-ms.json#L612) |
| 53 | `10.6:challenge:2:192` | 10.6 | خبر ثانٍ لإنّ، مرفوع — جزء من نفس الأثر الذي تركته إنّ على الخبر | Right — غَفُورٌ ورَحِيمٌ خبران لإنّ، كلاهما مرفوع — نفس الأثر الذي تركه العامل على الخبر، مكررًا. | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:13867](../../js/lessonContent.js#L13867) · [translations/lessons-part10-ms.json:738](../../translations/lessons-part10-ms.json#L738) |
| 54 | `10.7:challenge:26:50` | 10.7 | العامل: لا — المعمول: ضَيْرَ — الأثر: مبني على الفتح في محل نصب | Right — لا (العامل) دخلت على ضَيْرَ (المعمول، مفرد) فبنته على الفتح في محل نصب (الأثر)؛ خبرها محذوف هنا، تقديره: علينا. | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:14018](../../js/lessonContent.js#L14018) · [translations/lessons-part10-ms.json:865](../../translations/lessons-part10-ms.json#L865) |
| 55 | `10.8:challenge:33:22` | 10.8 | لأن رَسُولُهُ تبع رفع اللَّهُ الموجود أصلًا، لا رفعًا فرضته الواو نفسها | Right — بالضبط: رفع التبعية، لا رفع العمل. هذا هو الفرق الذي بناه Lesson 10.2 كله. | ✓ Right — … | Not quite. Right — … | Affirmative opening after an incorrect answer | [js/lessonContent.js:14169](../../js/lessonContent.js#L14169) · [translations/lessons-part10-ms.json:991](../../translations/lessons-part10-ms.json#L991) |

### 1.4 Challenges with no problem (12): the text opens with the answer

| Question id | Lesson | Correct answer | Opening | Source (EN · MS) |
|---|---|---|---|---|
| `1.1:challenge:108:1` | 1.1 | Yes | Yes — … | [js/lessonContent.js:304](../../js/lessonContent.js#L304) · [translations/lessons-part1-ms.json:147](../../translations/lessons-part1-ms.json#L147) |
| `1.2:challenge:112:1` | 1.2 | Yes | Yes — … | [js/lessonContent.js:497](../../js/lessonContent.js#L497) · [translations/lessons-part1-ms.json:311](../../translations/lessons-part1-ms.json#L311) |
| `1.4:challenge:1:2` | 1.4 | Yes | Yes — … | [js/lessonContent.js:795](../../js/lessonContent.js#L795) · [translations/lessons-part1-ms.json:570](../../translations/lessons-part1-ms.json#L570) |
| `1.5:challenge:108:1` | 1.5 | Yes | Yes — … | [js/lessonContent.js:977](../../js/lessonContent.js#L977) · [translations/lessons-part1-ms.json:750](../../translations/lessons-part1-ms.json#L750) |
| `1.6:challenge:112:2` | 1.6 | No | No — … | [js/lessonContent.js:1150](../../js/lessonContent.js#L1150) · [translations/lessons-part1-ms.json:929](../../translations/lessons-part1-ms.json#L929) |
| `1.7:challenge:1:2` | 1.7 | Yes | Yes — … | [js/lessonContent.js:1335](../../js/lessonContent.js#L1335) · [translations/lessons-part1-ms.json:1103](../../translations/lessons-part1-ms.json#L1103) |
| `1.8:challenge:4:56` | 1.8 | Yes | Yes — … | [js/lessonContent.js:1515](../../js/lessonContent.js#L1515) · [translations/lessons-part1-ms.json:1279](../../translations/lessons-part1-ms.json#L1279) |
| `2.2:challenge:1:2` | 2.2 | Yes | Yes — … | [js/lessonContent.js:1806](../../js/lessonContent.js#L1806) · [translations/lessons-part2-ms.json:245](../../translations/lessons-part2-ms.json#L245) |
| `2.3:challenge:108:1` | 2.3 | Yes | Yes — … | [js/lessonContent.js:1975](../../js/lessonContent.js#L1975) · [translations/lessons-part2-ms.json:405](../../translations/lessons-part2-ms.json#L405) |
| `2.4:challenge:1:2` | 2.4 | Yes | Yes — … | [js/lessonContent.js:2155](../../js/lessonContent.js#L2155) · [translations/lessons-part2-ms.json:581](../../translations/lessons-part2-ms.json#L581) |
| `2.6:challenge:112:2` | 2.6 | No — impossible | No — … | [js/lessonContent.js:2485](../../js/lessonContent.js#L2485) · [translations/lessons-part2-ms.json:872](../../translations/lessons-part2-ms.json#L872) |
| `2.7:challenge:96:15` | 2.7 | Yes — matches | Yes — … | [js/lessonContent.js:2664](../../js/lessonContent.js#L2664) · [translations/lessons-part2-ms.json:1038](../../translations/lessons-part2-ms.json#L1038) |

### 1.5 Related finding: Quick Practice uses the same pattern

The brief asked for challenges, but practice questions share one stored `explanation` in the same way ([js/lessonRender.js:421](../../js/lessonRender.js#L421), [:448](../../js/lessonRender.js#L448)). The same issue occurs there, and one more in the opposite direction:

| Practice explanations (345) | Count | What is shown today |
|---|---|---|
| Open with "Right" / "Correct" / "Exactly" (BM "Betul" / "Tepat sekali") | **250** | After an incorrect answer: "Not quite. Right — …" |
| Open with "Not quite" (BM "Belum tepat" / "Tidak tepat") | **7** | After a **correct** answer: "✓ Exactly. Not quite — …" |
| Open with "Yes" / "No" (the answer itself) | 80 | Accurate either way |
| Other openings | 8 | Accurate either way |

The 7 "Not quite" cases are all True/False questions whose answer is False. The text rebuts the statement, so after a correct "False" the screen shows "✓ Exactly. Not quite — …":

| Question id | Statement (EN) | Stored explanation (EN) | Source (EN · MS) |
|---|---|---|---|
| `1.2:practice:p2` | قَامَ زَيْدٌ is a كلمة. | Not quite — قَامَ زَيْدٌ is two words joined together, so it's مركب. That makes it a كلام, not a single كلمة. | [js/lessonContent.js:443](../../js/lessonContent.js#L443) · [translations/lessons-part1-ms.json:261](../../translations/lessons-part1-ms.json#L261) |
| `1.3:practice:p4` | حرف has its own full, positive definition — a description of what it IS. | Not quite — the text defines حرف by exclusion: ما لا يصلح معه دليل الاسم ولا دليل الفعل (Lesson 6). It's identified by what it ISN'T, not by what it is. | [js/lessonContent.js:633](../../js/lessonContent.js#L633) · [translations/lessons-part1-ms.json:437](../../translations/lessons-part1-ms.json#L437) |
| `2.1:practice:p4` | Only nouns can be مبني — every فعل is معرب. | Not quite — Mutammimat al-Ajurrumiyyah says الفعل ضربان أيضًا: مبني (the original/default) ومعرب (the exception). You'll see exactly which verb type is معرب in Lesson 7. | [js/lessonContent.js:1633](../../js/lessonContent.js#L1633) · [translations/lessons-part2-ms.json:90](../../translations/lessons-part2-ms.json#L90) |
| `2.7:practice:p5` | Nothing can ever turn a مضارع verb مبني — it's always معرب, guaranteed. | Not quite — Mutammimat al-Ajurrumiyyah gives two exceptions: نون الإناث attaching (→ مبني على السكون) and نون التوكيد المباشرة attaching (→ مبني على الفتح). | [js/lessonContent.js:2648](../../js/lessonContent.js#L2648) · [translations/lessons-part2-ms.json:1033](../../translations/lessons-part2-ms.json#L1033) |
| `8.1:practice:p3` | البناء means a word has no grammatical role in its sentence at all. | Not quite — you'll see in Lesson 8.3 that a مبني word can still occupy a position in the sentence. مبني describes its FORM, not whether it has a job. | [js/lessonContent.js:10802](../../js/lessonContent.js#L10802) · [translations/lessons-part8-ms.json:134](../../translations/lessons-part8-ms.json#L134) |
| `9.1:practice:p3` | A مبني verb can never hold a محل من الإعراب, under any condition. | Not quite — Mutammimat al-Ajurrumiyyah's own example, إِنْ قَامَ زَيْدٌ قُمْتُ, shows a مبني verb (قَامَ) holding محل جزم once a عامل (إنْ) precedes it. Same pattern as Lesson 8.3's مبني nouns. | [js/lessonContent.js:12232](../../js/lessonContent.js#L12232) · [translations/lessons-part9-ms.json:138](../../translations/lessons-part9-ms.json#L138) |
| `9.3:practice:p4` | اضْرِبَنَّ's بناء على الفتح is stated by the original matn itself, with no added note. | Not quite — Mutammimat al-Ajurrumiyyah's own commentary explicitly flags this as a case the original author (المصنف) didn't mention, and adds it as a تنبيه. | [js/lessonContent.js:12614](../../js/lessonContent.js#L12614) · [translations/lessons-part9-ms.json:509](../../translations/lessons-part9-ms.json#L509) |

The full list of 250 affirmative practice explanations, with sources, is in the CSV (Kind = practice).

### 1.6 Proposed change (presentation only; not implemented)

> **Proposal F-1. Drop a lead-in that contradicts the outcome, for display only.**
> In `renderAnswerFeedback` (one function, used by lesson challenges, Quick Practice and the Qur'anic Examples page):
> - **Incorrect answer, text opens with an affirmative** (`Right | Correct | Exactly | Betul | Tepat sekali | Tepat`, followed by "—", "–", ",", "." or ":"):
>   - keep the "Not quite." / "Belum tepat." badge and the incorrect styling;
>   - display the text **without its first word(s) and the dash after them**;
>   - if the remaining text then starts with a lower-case Latin letter, capitalise that letter for display.
> - **Correct answer, text opens with "Not quite" / "Belum tepat" / "Tidak tepat"** (the 7 practice items): show the full "✓ Exactly." / "✓ Tepat sekali." badge and the text without that opening, by the same rule.
> - **Everything else is unchanged:** "Yes" / "No" / "Ya" / "Tidak" openings, neutral openings, and openings that already match the outcome.
> - **The stored text is never edited.** The change happens only at display time, and the full stored text remains in the data and in `#/quran/review`.
>
> Example (Lesson 3.2, 112:2):
> - Stored (unchanged): "Right — plain مفرد nouns take the default sign, الضمة الظاهرة. No substitute needed here."
> - After a correct answer (as today): "✓ Right — plain مفرد nouns take the default sign, الضمة الظاهرة. No substitute needed here."
> - After an incorrect answer, today: "Not quite. Right — plain مفرد nouns …"
> - After an incorrect answer, proposed: "**Not quite.** Plain مفرد nouns take the default sign, الضمة الظاهرة. No substitute needed here." The الضمة button is highlighted as the correct option, as it is now.
>
> BM, same item, after an incorrect answer, proposed: "**Belum tepat.** Isim مفرد biasa mengambil tanda lalai, الضمة الظاهرة. Tiada tanda ganti diperlukan di sini."
>
> Scope: 55 challenges and 250 practice questions in the incorrect state, plus 7 practice questions in the correct state, in both languages.
>
> - **No new wording, explanation or answer is added.** The learner is told the answer is wrong by the badge and the red option, and shown the right one by the highlighted option.
> - **Checks:** the existing feedback test is extended to every state, to confirm that no displayed feedback opens with a word that contradicts its state and that the remainder matches the stored text character for character.

Alternatives, if the owner prefers:
- **F-2 (more cautious):** add "The answer is: {correct option label}" after the badge, using the option's own stored label. This needs one new UI string per language (EN "The answer is:", BM "Jawapannya:").
- **F-3 (content route, not presentation):** a teacher writes a separate `incorrectExplanation`. This is outside this phase.

---

## 2. Malay supplementary-label notes

### 2.1 Correction to the refinement report

- The refinement report, and §5 of [phase-2b-decisions-and-implementation.md](phase-2b-decisions-and-implementation.md), said **five** labels carry English text after "QURRA supplementary example". **That was wrong.**
- The source has **three** such labels.
- The two "not the book's own citation" texts are **developer comments** in `js/quranData.js` (lines 303 and 694, above the 65:2 and 15:30 entries). They are not label text and are never displayed.
- Lesson 5.7's Notice also calls 15:30 "a QURRA supplementary example" ([js/lessonContent.js:7632](../../js/lessonContent.js#L7632)). That is lesson content and already has a Malay translation.

### 2.2 The three strings

| Verse store entry | Exact label (EN, unchanged) | Source |
|---|---|---|
| 5:117 | QURRA supplementary example — a portion of ayah 117 (the clause containing قُلْتُ); the full ayah continues beyond this. | [js/quranData.js:1140](../../js/quranData.js#L1140) |
| 33:1 | QURRA supplementary example — a portion of ayah 1 (the opening clause); the full ayah continues with إِنَّ اللَّهَ كَانَ عَلِيمًا حَكِيمًا. | [js/quranData.js:1175](../../js/quranData.js#L1175) |
| 2:255 | QURRA supplementary example — a portion of Ayat al-Kursi (2:255), the clause containing يَعْلَمُ. | [js/quranData.js:1235](../../js/quranData.js#L1235) |

**Where they appear: nowhere a learner or reviewer can see them today.** I checked in the browser, in EN and MS:
- These verses are used only by the Lesson 9.2, 9.3 and 9.4 challenges and the Home card. Those screens show the challenge's own Arabic and the register's "Selected Qur'anic excerpt" / "Petikan ayat al-Quran" label, not the verse-store `sourceLabel`.
- `#/quran/review` and the Qur'anic Examples page take the challenge text, not these verse-store entries.

So in Malay these notes are not shown at all; they are never shown in English among Malay text. The translation would matter only if these entries are shown in the future.

### 2.3 Proposed Malay wording (not implemented)

The wording follows the Malay already approved for the two book-label notes (`quranRender.sourceLabelNotes` for 2:233 and 12:32: "sebahagian daripada ayat …", "klausa", "berterusan").

> | Ref | English (unchanged) | Proposed Malay |
> |---|---|---|
> | 5:117 | QURRA supplementary example — a portion of ayah 117 (the clause containing قُلْتُ); the full ayah continues beyond this. | Contoh tambahan QURRA — sebahagian daripada ayat 117 (klausa yang mengandungi قُلْتُ); ayat yang penuh berterusan melebihi bahagian ini. |
> | 33:1 | QURRA supplementary example — a portion of ayah 1 (the opening clause); the full ayah continues with إِنَّ اللَّهَ كَانَ عَلِيمًا حَكِيمًا. | Contoh tambahan QURRA — sebahagian daripada ayat 1 (klausa pembukaannya); ayat yang penuh berterusan dengan إِنَّ اللَّهَ كَانَ عَلِيمًا حَكِيمًا. |
> | 2:255 | QURRA supplementary example — a portion of Ayat al-Kursi (2:255), the clause containing يَعْلَمُ. | Contoh tambahan QURRA — sebahagian daripada Ayat al-Kursi (2:255), iaitu klausa yang mengandungi يَعْلَمُ. |
>
> **How it would be applied, if approved:**
> - Add three entries to `quranRender.sourceLabelNotes` in `translations/ui-ms.json`, keyed by ref, with `en` = the text after "QURRA supplementary example" exactly as stored.
> - Let the supplementary branch of `qgLocalizeQuranSourceLabel` use the same exact-match note lookup the book labels already use.
> - The Arabic inside the notes is copied unchanged. If the English note is ever edited, the exact match fails and the English note is shown, as with the book labels.
>
> **Also proposed:** correct the "five labels" sentence in §5 of the decisions document to "three labels, none currently displayed".

Since none of the three is displayed today, the owner may also choose to **approve the wording now and apply it later**.

---

## 3. Spoiler classification audit

### 3.1 The rule being reviewed

From [js/quranExamples.js:456–518](../../js/quranExamples.js#L456):
- A note is collapsed behind "View lesson explanation" when it would give away the answer to a question on the same lesson screen, until that question is answered.
- **Word-tap question:** every note *on* the correct word, and any note or notice whose text contains the correct word.
- **Choice or Challenge question with an Arabic correct option:** any note or notice whose text contains that option. Diacritics are ignored, and a leading و/ف/ب/ك/ل is allowed.
- Both the English and the active-language text are checked.

The browser inventory reproduces the page exactly: **112 of 273 notes and 54 of 81 notices** collapse, in both EN and MS. The two languages give the same set, so no item is collapsed only because of its Malay text.

### 3.2 How each item was assessed

- **Pass 1, mechanical:** does the text name the answer *and* the grammatical term the question asks about?
- **Pass 2:** I read all 166 items. Pass 2 changed 20 of the mechanical labels, mostly items the mechanical pass had called false positives because the answer is a short word such as لَمْ, هُوَ, كَمْ, قُلْ or ثَمَّ.
- This is Claude's reading, for a teacher to confirm. It is not a teacher's judgement.

| Assessment | Notes | Notices | Total |
|---|---|---|---|
| Clear spoiler | 106 | 53 | 159 |
| Possible spoiler | 4 | 1 | 5 |
| Likely false positive | 2 | 0 | 2 |

What the clear spoilers look like:
- In almost every word-tap question, the note on the correct word opens with the exact term the question asks for. For example, the question is "Tap the word that is المنادى here" and the note label is "منادى منصوب — بُنَيَّ".
- The lesson's "What it points out" text usually says the same thing in prose.

### 3.3 Possible spoilers and likely false positives (for teacher decision)

**Possible spoiler (5)**

| # | Lesson · screen | Type · word | Question id | Answer matched | Original text (EN) | Why | Source (EN · MS) |
|---|---|---|---|---|---|---|---|
| 160 | 1.6 · Qur'an Connection | note · وَلَمْ | `1.6:notice:112:3` | لَمْ | حرف + حرف — وَلَمْ — و (“and”) joins two حروف together here: the conjunction و and the same لَمْ you just saw, written as one word. | A note on وَلَمْ (a different word) that says it is حرف + حرف and contains “the same لَمْ”, which points to the answer | [js/lessonContent.js:1062](../../js/lessonContent.js#L1062) · [translations/lessons-part1-ms.json:824](../../translations/lessons-part1-ms.json#L824) |
| 161 | 1.6 · Notice | note · وَلَمْ | `1.6:notice:112:3` | لَمْ | حرف + حرف — وَلَمْ — the same لَمْ, joined to the حرف و. | A note on وَلَمْ (a different word) that says it is حرف + حرف and contains “the same لَمْ”, which points to the answer | [js/lessonContent.js:1079](../../js/lessonContent.js#L1079) · [translations/lessons-part1-ms.json:849](../../translations/lessons-part1-ms.json#L849) |
| 162 | 2.4 · Notice | note · وَلَمْ | `2.4:notice:112:3` | لَمْ | حرف + فعل — وَلَمْ — the same حرف, joined to و. | A note on وَلَمْ calling لَمْ “the same حرف”; the learner still has to apply “every حرف is مبني” | [js/lessonContent.js:2089](../../js/lessonContent.js#L2089) · [translations/lessons-part2-ms.json:515](../../translations/lessons-part2-ms.json#L515) |
| 163 | 4.8 · Qur'an Connection | notice | `4.8:notice:4:164` | تَكْلِيمًا | تَكْلِيمًا is كَلَّمَ's own noun-form, placed right after the sentence for توكيد — emphasizing that the speaking was real and direct. The book's own citation (p. 146) for this role. | Says تَكْلِيمًا is كَلَّمَ's own noun-form placed for توكيد, which describes المفعول المطلق without naming it | [js/lessonContent.js:5243](../../js/lessonContent.js#L5243) · [translations/lessons-part4-ms.json:975](../../translations/lessons-part4-ms.json#L975) |
| 164 | 4.16 · Notice | note · اللَّهِ | `4.16:notice:110:2` | دِينِ | مخفوض بالإضافة — اللَّهِ — مضاف إليه لـ(دِينِ)، مجرورة بالإضافة لا بحرف الجر. Lesson 4.17's own role. | A note on a different word: it says اللَّهِ is مجرور by إضافة, not by a حرف, and names دِينِ as its مضاف, so the answer follows by elimination | [js/lessonContent.js:6397](../../js/lessonContent.js#L6397) · [translations/lessons-part4-ms.json:1945](../../translations/lessons-part4-ms.json#L1945) |

**Likely false positive (2)**

| # | Lesson · screen | Type · word | Question id | Answer matched | Original text (EN) | Why | Source (EN · MS) |
|---|---|---|---|---|---|---|---|
| 165 | 1.6 · Qur'an Connection | note · يَلِدْ | `1.6:notice:112:3` | لَمْ | فعل — يَلِدْ (“he begets”) — carries a time/action. A فعل, made negative by the لَمْ before it. | A note on a different word (a فعل) that mentions “the لَمْ before it” only as what negates the verb; it does not say لَمْ is a حرف | [js/lessonContent.js:1061](../../js/lessonContent.js#L1061) · [translations/lessons-part1-ms.json:820](../../translations/lessons-part1-ms.json#L820) |
| 166 | 1.6 · Qur'an Connection | note · يُولَدْ | `1.6:notice:112:3` | لَمْ | فعل — يُولَدْ (“he is born”) — also a فعل, negated by the لَمْ attached before it. | A note on a different word (a فعل) that mentions “the لَمْ before it” only as what negates the verb; it does not say لَمْ is a حرف | [js/lessonContent.js:1063](../../js/lessonContent.js#L1063) · [translations/lessons-part1-ms.json:828](../../translations/lessons-part1-ms.json#L828) |

### 3.4 Clear spoilers (159): index

The original English and Malay text of every item is in the CSV, with the same numbers.

| # | Lesson · screen | Type · word | Question id | Answer matched | Rule that matched | Source (EN · MS) |
|---|---|---|---|---|---|---|
| 1 | 1.1 · Qur'an Connection | note · اللَّهُ | `1.1:notice:112:2` | كلام | en text contains the answer | [js/lessonContent.js:214](../../js/lessonContent.js#L214) · [translations/lessons-part1-ms.json:53](../../translations/lessons-part1-ms.json#L53) |
| 2 | 1.1 · Qur'an Connection | note · الصَّمَدُ | `1.1:notice:112:2` | كلام | en text contains the answer | [js/lessonContent.js:218](../../js/lessonContent.js#L218) · [translations/lessons-part1-ms.json:57](../../translations/lessons-part1-ms.json#L57) |
| 3 | 1.1 · Qur'an Connection | notice | `1.1:notice:112:2` | كلام | en text contains the answer | [js/lessonContent.js:208](../../js/lessonContent.js#L208) · [translations/lessons-part1-ms.json:49](../../translations/lessons-part1-ms.json#L49) |
| 4 | 1.5 · Qur'an Connection | note · قُلْ | `1.5:notice:112:1` | قُلْ | note on the correct word; en text contains the answer | [js/lessonContent.js:884](../../js/lessonContent.js#L884) · [translations/lessons-part1-ms.json:640](../../translations/lessons-part1-ms.json#L640) |
| 5 | 1.5 · Notice | note · قُلْ | `1.5:notice:112:1` | قُلْ | note on the correct word; en text contains the answer | [js/lessonContent.js:904](../../js/lessonContent.js#L904) · [translations/lessons-part1-ms.json:665](../../translations/lessons-part1-ms.json#L665) |
| 6 | 1.6 · Qur'an Connection | note · لَمْ | `1.6:notice:112:3` | لَمْ | note on the correct word; en text contains the answer | [js/lessonContent.js:1060](../../js/lessonContent.js#L1060) · [translations/lessons-part1-ms.json:816](../../translations/lessons-part1-ms.json#L816) |
| 7 | 1.6 · Notice | note · لَمْ | `1.6:notice:112:3` | لَمْ | note on the correct word; en text contains the answer | [js/lessonContent.js:1077](../../js/lessonContent.js#L1077) · [translations/lessons-part1-ms.json:841](../../translations/lessons-part1-ms.json#L841) |
| 8 | 1.6 · Qur'an Connection | notice | `1.6:notice:112:3` | لَمْ | en text contains the answer | [js/lessonContent.js:1058](../../js/lessonContent.js#L1058) · [translations/lessons-part1-ms.json:812](../../translations/lessons-part1-ms.json#L812) |
| 9 | 1.8 · Qur'an Connection | note · سَيَصْلَىٰ | `1.8:notice:111:3` | سَيَصْلَىٰ | note on the correct word; en text contains the answer | [js/lessonContent.js:1430](../../js/lessonContent.js#L1430) · [translations/lessons-part1-ms.json:1177](../../translations/lessons-part1-ms.json#L1177) |
| 10 | 1.8 · Notice | note · سَيَصْلَىٰ | `1.8:notice:111:3` | سَيَصْلَىٰ | note on the correct word; en text contains the answer | [js/lessonContent.js:1447](../../js/lessonContent.js#L1447) · [translations/lessons-part1-ms.json:1202](../../translations/lessons-part1-ms.json#L1202) |
| 11 | 1.8 · Qur'an Connection | notice | `1.8:notice:111:3` | سَيَصْلَىٰ | en text contains the answer | [js/lessonContent.js:1428](../../js/lessonContent.js#L1428) · [translations/lessons-part1-ms.json:1173](../../translations/lessons-part1-ms.json#L1173) |
| 12 | 2.3 · Qur'an Connection | note · هُوَ | `2.3:notice:112:1` | هُوَ | note on the correct word; en text contains the answer | [js/lessonContent.js:1889](../../js/lessonContent.js#L1889) · [translations/lessons-part2-ms.json:311](../../translations/lessons-part2-ms.json#L311) |
| 13 | 2.3 · Notice | note · هُوَ | `2.3:notice:112:1` | هُوَ | note on the correct word; en text contains the answer | [js/lessonContent.js:1904](../../js/lessonContent.js#L1904) · [translations/lessons-part2-ms.json:328](../../translations/lessons-part2-ms.json#L328) |
| 14 | 2.3 · Qur'an Connection | notice | `2.3:notice:112:1` | هُوَ | en text contains the answer | [js/lessonContent.js:1887](../../js/lessonContent.js#L1887) · [translations/lessons-part2-ms.json:307](../../translations/lessons-part2-ms.json#L307) |
| 15 | 2.4 · Qur'an Connection | note · لَمْ | `2.4:notice:112:3` | لَمْ | note on the correct word; en text contains the answer | [js/lessonContent.js:2071](../../js/lessonContent.js#L2071) · [translations/lessons-part2-ms.json:486](../../translations/lessons-part2-ms.json#L486) |
| 16 | 2.4 · Notice | note · لَمْ | `2.4:notice:112:3` | لَمْ | note on the correct word; en text contains the answer | [js/lessonContent.js:2087](../../js/lessonContent.js#L2087) · [translations/lessons-part2-ms.json:507](../../translations/lessons-part2-ms.json#L507) |
| 17 | 2.4 · Qur'an Connection | notice | `2.4:notice:112:3` | لَمْ | en text contains the answer | [js/lessonContent.js:2069](../../js/lessonContent.js#L2069) · [translations/lessons-part2-ms.json:482](../../translations/lessons-part2-ms.json#L482) |
| 18 | 3.2 · Qur'an Connection | note · اللَّهُ | `3.2:notice:3:55` | اللَّهُ | note on the correct word; en text contains the answer | [js/lessonContent.js:2948](../../js/lessonContent.js#L2948) · [translations/lessons-part3-ms.json:223](../../translations/lessons-part3-ms.json#L223) |
| 19 | 3.2 · Notice | note · اللَّهُ | `3.2:notice:3:55` | اللَّهُ | note on the correct word; en text contains the answer | [js/lessonContent.js:2963](../../js/lessonContent.js#L2963) · [translations/lessons-part3-ms.json:223](../../translations/lessons-part3-ms.json#L223) |
| 20 | 3.2 · Qur'an Connection | notice | `3.2:notice:3:55` | اللَّهُ | en text contains the answer | [js/lessonContent.js:2946](../../js/lessonContent.js#L2946) · [translations/lessons-part3-ms.json:219](../../translations/lessons-part3-ms.json#L219) |
| 21 | 3.3 · Qur'an Connection | note · أَبُوهُمْ | `3.3:notice:12:94` | أَبُوهُمْ | note on the correct word; en text contains the answer | [js/lessonContent.js:3124](../../js/lessonContent.js#L3124) · [translations/lessons-part3-ms.json:389](../../translations/lessons-part3-ms.json#L389) |
| 22 | 3.3 · Notice | note · أَبُوهُمْ | `3.3:notice:12:94` | أَبُوهُمْ | note on the correct word; en text contains the answer | [js/lessonContent.js:3139](../../js/lessonContent.js#L3139) · [translations/lessons-part3-ms.json:406](../../translations/lessons-part3-ms.json#L406) |
| 23 | 3.3 · Qur'an Connection | notice | `3.3:notice:12:94` | أَبُوهُمْ | en text contains the answer | [js/lessonContent.js:3122](../../js/lessonContent.js#L3122) · [translations/lessons-part3-ms.json:385](../../translations/lessons-part3-ms.json#L385) |
| 24 | 3.4 · Qur'an Connection | note · اللَّهَ | `3.4:notice:2:189` | اللَّهَ | note on the correct word; en text contains the answer | [js/lessonContent.js:3298](../../js/lessonContent.js#L3298) · [translations/lessons-part3-ms.json:546](../../translations/lessons-part3-ms.json#L546) |
| 25 | 3.4 · Notice | note · اللَّهَ | `3.4:notice:2:189` | اللَّهَ | note on the correct word; en text contains the answer | [js/lessonContent.js:3313](../../js/lessonContent.js#L3313) · [translations/lessons-part3-ms.json:546](../../translations/lessons-part3-ms.json#L546) |
| 26 | 3.4 · Qur'an Connection | notice | `3.4:notice:2:189` | اللَّهَ | en text contains the answer | [js/lessonContent.js:3296](../../js/lessonContent.js#L3296) · [translations/lessons-part3-ms.json:219](../../translations/lessons-part3-ms.json#L219) |
| 27 | 3.5 · Qur'an Connection | note · أَبَا | `3.5:notice:33:40` | أَبَا | note on the correct word; en text contains the answer | [js/lessonContent.js:3478](../../js/lessonContent.js#L3478) · [translations/lessons-part3-ms.json:725](../../translations/lessons-part3-ms.json#L725) |
| 28 | 3.5 · Notice | note · أَبَا | `3.5:notice:33:40` | أَبَا | note on the correct word; en text contains the answer | [js/lessonContent.js:3493](../../js/lessonContent.js#L3493) · [translations/lessons-part3-ms.json:725](../../translations/lessons-part3-ms.json#L725) |
| 29 | 3.5 · Qur'an Connection | notice | `3.5:notice:33:40` | أَبَا | en text contains the answer | [js/lessonContent.js:3476](../../js/lessonContent.js#L3476) · [translations/lessons-part3-ms.json:721](../../translations/lessons-part3-ms.json#L721) |
| 30 | 3.6 · Qur'an Connection | note · اللَّهِ | `3.6:notice:1:1` | اللَّهِ | note on the correct word; en text contains the answer | [js/lessonContent.js:3674](../../js/lessonContent.js#L3674) · [translations/lessons-part3-ms.json:912](../../translations/lessons-part3-ms.json#L912) |
| 31 | 3.6 · Notice | note · اللَّهِ | `3.6:notice:1:1` | اللَّهِ | note on the correct word; en text contains the answer | [js/lessonContent.js:3689](../../js/lessonContent.js#L3689) · [translations/lessons-part3-ms.json:912](../../translations/lessons-part3-ms.json#L912) |
| 32 | 3.6 · Qur'an Connection | notice | `3.6:notice:1:1` | اللَّهِ | en text contains the answer | [js/lessonContent.js:3672](../../js/lessonContent.js#L3672) · [translations/lessons-part3-ms.json:219](../../translations/lessons-part3-ms.json#L219) |
| 33 | 3.7 · Qur'an Connection | note · يَلِدْ | `3.7:notice:112:3` | يَلِدْ | note on the correct word; en text contains the answer | [js/lessonContent.js:3840](../../js/lessonContent.js#L3840) · [translations/lessons-part3-ms.json:1072](../../translations/lessons-part3-ms.json#L1072) |
| 34 | 3.7 · Notice | note · يَلِدْ | `3.7:notice:112:3` | يَلِدْ | note on the correct word; en text contains the answer | [js/lessonContent.js:3855](../../js/lessonContent.js#L3855) · [translations/lessons-part3-ms.json:1072](../../translations/lessons-part3-ms.json#L1072) |
| 35 | 3.7 · Qur'an Connection | notice | `3.7:notice:112:3` | يَلِدْ | en text contains the answer | [js/lessonContent.js:3838](../../js/lessonContent.js#L3838) · [translations/lessons-part3-ms.json:1068](../../translations/lessons-part3-ms.json#L1068) |
| 36 | 4.2 · Qur'an Connection | note · النَّاسُ | `4.2:notice:83:6` | النَّاسُ | note on the correct word; en text contains the answer | [js/lessonContent.js:4344](../../js/lessonContent.js#L4344) · [translations/lessons-part4-ms.json:195](../../translations/lessons-part4-ms.json#L195) |
| 37 | 4.2 · Notice | note · النَّاسُ | `4.2:notice:83:6` | النَّاسُ | note on the correct word; en text contains the answer | [js/lessonContent.js:4359](../../js/lessonContent.js#L4359) · [translations/lessons-part4-ms.json:195](../../translations/lessons-part4-ms.json#L195) |
| 38 | 4.2 · Qur'an Connection | notice | `4.2:notice:83:6` | النَّاسُ | en text contains the answer | [js/lessonContent.js:4342](../../js/lessonContent.js#L4342) · [translations/lessons-part4-ms.json:191](../../translations/lessons-part4-ms.json#L191) |
| 39 | 4.3 · Qur'an Connection | note · نَفْخَةً | `4.3:notice:69:13` | نَفْخَةً | note on the correct word; en text contains the answer | [js/lessonContent.js:4510](../../js/lessonContent.js#L4510) · [translations/lessons-part4-ms.json:353](../../translations/lessons-part4-ms.json#L353) |
| 40 | 4.3 · Notice | note · نَفْخَةً | `4.3:notice:69:13` | نَفْخَةً | note on the correct word; en text contains the answer | [js/lessonContent.js:4525](../../js/lessonContent.js#L4525) · [translations/lessons-part4-ms.json:353](../../translations/lessons-part4-ms.json#L353) |
| 41 | 4.3 · Qur'an Connection | notice | `4.3:notice:69:13` | نَفْخَةً | en text contains the answer | [js/lessonContent.js:4508](../../js/lessonContent.js#L4508) · [translations/lessons-part4-ms.json:349](../../translations/lessons-part4-ms.json#L349) |
| 42 | 4.4 · Qur'an Connection | note · الْحَمْدُ | `4.4:notice:1:2` | الْحَمْدُ | note on the correct word; en text contains the answer | [js/lessonContent.js:4666](../../js/lessonContent.js#L4666) · [translations/lessons-part4-ms.json:493](../../translations/lessons-part4-ms.json#L493) |
| 43 | 4.4 · Notice | note · الْحَمْدُ | `4.4:notice:1:2` | الْحَمْدُ | note on the correct word; en text contains the answer | [js/lessonContent.js:4680](../../js/lessonContent.js#L4680) · [translations/lessons-part4-ms.json:506](../../translations/lessons-part4-ms.json#L506) |
| 44 | 4.4 · Qur'an Connection | notice | `4.4:notice:1:2` | الْحَمْدُ | en text contains the answer | [js/lessonContent.js:4664](../../js/lessonContent.js#L4664) · [translations/lessons-part4-ms.json:489](../../translations/lessons-part4-ms.json#L489) |
| 45 | 4.5 · Qur'an Connection | note · أَسْفَلَ | `4.5:notice:8:42` | أَسْفَلَ | note on the correct word; en text contains the answer | [js/lessonContent.js:4815](../../js/lessonContent.js#L4815) · [translations/lessons-part4-ms.json:613](../../translations/lessons-part4-ms.json#L613) |
| 46 | 4.5 · Notice | note · أَسْفَلَ | `4.5:notice:8:42` | أَسْفَلَ | note on the correct word; en text contains the answer | [js/lessonContent.js:4830](../../js/lessonContent.js#L4830) · [translations/lessons-part4-ms.json:613](../../translations/lessons-part4-ms.json#L613) |
| 47 | 4.5 · Qur'an Connection | notice | `4.5:notice:8:42` | أَسْفَلَ | en text contains the answer | [js/lessonContent.js:4813](../../js/lessonContent.js#L4813) · [translations/lessons-part4-ms.json:609](../../translations/lessons-part4-ms.json#L609) |
| 48 | 4.7 · Qur'an Connection | note · الصَّلَاةَ | `4.7:notice:2:3` | الصَّلَاةَ | note on the correct word; en text contains the answer | [js/lessonContent.js:5102](../../js/lessonContent.js#L5102) · [translations/lessons-part4-ms.json:862](../../translations/lessons-part4-ms.json#L862) |
| 49 | 4.7 · Notice | note · الصَّلَاةَ | `4.7:notice:2:3` | الصَّلَاةَ | note on the correct word; en text contains the answer | [js/lessonContent.js:5117](../../js/lessonContent.js#L5117) · [translations/lessons-part4-ms.json:862](../../translations/lessons-part4-ms.json#L862) |
| 50 | 4.7 · Qur'an Connection | notice | `4.7:notice:2:3` | الصَّلَاةَ | en text contains the answer | [js/lessonContent.js:5100](../../js/lessonContent.js#L5100) · [translations/lessons-part4-ms.json:858](../../translations/lessons-part4-ms.json#L858) |
| 51 | 4.8 · Qur'an Connection | note · تَكْلِيمًا | `4.8:notice:4:164` | تَكْلِيمًا | note on the correct word; en text contains the answer | [js/lessonContent.js:5245](../../js/lessonContent.js#L5245) · [translations/lessons-part4-ms.json:979](../../translations/lessons-part4-ms.json#L979) |
| 52 | 4.8 · Notice | note · تَكْلِيمًا | `4.8:notice:4:164` | تَكْلِيمًا | note on the correct word; en text contains the answer | [js/lessonContent.js:5260](../../js/lessonContent.js#L5260) · [translations/lessons-part4-ms.json:979](../../translations/lessons-part4-ms.json#L979) |
| 53 | 4.9 · Qur'an Connection | note · اللَّيْلَ | `4.9:notice:73:2` | اللَّيْلَ | note on the correct word; en text contains the answer | [js/lessonContent.js:5389](../../js/lessonContent.js#L5389) · [translations/lessons-part4-ms.json:1100](../../translations/lessons-part4-ms.json#L1100) |
| 54 | 4.9 · Notice | note · اللَّيْلَ | `4.9:notice:73:2` | اللَّيْلَ | note on the correct word; en text contains the answer | [js/lessonContent.js:5404](../../js/lessonContent.js#L5404) · [translations/lessons-part4-ms.json:1117](../../translations/lessons-part4-ms.json#L1117) |
| 55 | 4.9 · Qur'an Connection | notice | `4.9:notice:73:2` | اللَّيْلَ | en text contains the answer | [js/lessonContent.js:5387](../../js/lessonContent.js#L5387) · [translations/lessons-part4-ms.json:1096](../../translations/lessons-part4-ms.json#L1096) |
| 56 | 4.10 · Qur'an Connection | note · ابْتِغَاءَ | `4.10:notice:2:207` | ابْتِغَاءَ | note on the correct word; en text contains the answer | [js/lessonContent.js:5531](../../js/lessonContent.js#L5531) · [translations/lessons-part4-ms.json:1217](../../translations/lessons-part4-ms.json#L1217) |
| 57 | 4.10 · Notice | note · ابْتِغَاءَ | `4.10:notice:2:207` | ابْتِغَاءَ | note on the correct word; en text contains the answer | [js/lessonContent.js:5546](../../js/lessonContent.js#L5546) · [translations/lessons-part4-ms.json:1217](../../translations/lessons-part4-ms.json#L1217) |
| 58 | 4.10 · Qur'an Connection | notice | `4.10:notice:2:207` | ابْتِغَاءَ | en text contains the answer | [js/lessonContent.js:5529](../../js/lessonContent.js#L5529) · [translations/lessons-part4-ms.json:1213](../../translations/lessons-part4-ms.json#L1213) |
| 59 | 4.11 · Qur'an Connection | note · بُنَيَّ | `4.11:notice:31:13` | بُنَيَّ | note on the correct word; en text contains the answer | [js/lessonContent.js:5674](../../js/lessonContent.js#L5674) · [translations/lessons-part4-ms.json:1337](../../translations/lessons-part4-ms.json#L1337) |
| 60 | 4.11 · Notice | note · بُنَيَّ | `4.11:notice:31:13` | بُنَيَّ | note on the correct word; en text contains the answer | [js/lessonContent.js:5689](../../js/lessonContent.js#L5689) · [translations/lessons-part4-ms.json:1337](../../translations/lessons-part4-ms.json#L1337) |
| 61 | 4.11 · Qur'an Connection | notice | `4.11:notice:31:13` | بُنَيَّ | en text contains the answer | [js/lessonContent.js:5672](../../js/lessonContent.js#L5672) · [translations/lessons-part4-ms.json:1333](../../translations/lessons-part4-ms.json#L1333) |
| 62 | 4.12 · Qur'an Connection | note · خَائِفًا | `4.12:notice:28:21` | خَائِفًا | note on the correct word; en text contains the answer | [js/lessonContent.js:5817](../../js/lessonContent.js#L5817) · [translations/lessons-part4-ms.json:1457](../../translations/lessons-part4-ms.json#L1457) |
| 63 | 4.12 · Notice | note · خَائِفًا | `4.12:notice:28:21` | خَائِفًا | note on the correct word; en text contains the answer | [js/lessonContent.js:5832](../../js/lessonContent.js#L5832) · [translations/lessons-part4-ms.json:1474](../../translations/lessons-part4-ms.json#L1474) |
| 64 | 4.12 · Qur'an Connection | notice | `4.12:notice:28:21` | خَائِفًا | en text contains the answer | [js/lessonContent.js:5815](../../js/lessonContent.js#L5815) · [translations/lessons-part4-ms.json:1453](../../translations/lessons-part4-ms.json#L1453) |
| 65 | 4.13 · Qur'an Connection | note · عُيُونًا | `4.13:notice:54:12` | عُيُونًا | note on the correct word; en text contains the answer | [js/lessonContent.js:5960](../../js/lessonContent.js#L5960) · [translations/lessons-part4-ms.json:1577](../../translations/lessons-part4-ms.json#L1577) |
| 66 | 4.13 · Notice | note · عُيُونًا | `4.13:notice:54:12` | عُيُونًا | note on the correct word; en text contains the answer | [js/lessonContent.js:5975](../../js/lessonContent.js#L5975) · [translations/lessons-part4-ms.json:1594](../../translations/lessons-part4-ms.json#L1594) |
| 67 | 4.13 · Qur'an Connection | notice | `4.13:notice:54:12` | عُيُونًا | en text contains the answer | [js/lessonContent.js:5958](../../js/lessonContent.js#L5958) · [translations/lessons-part4-ms.json:1573](../../translations/lessons-part4-ms.json#L1573) |
| 68 | 4.14 · Qur'an Connection | note · قَلِيلًا | `4.14:notice:2:249` | قَلِيلًا | note on the correct word; en text contains the answer | [js/lessonContent.js:6103](../../js/lessonContent.js#L6103) · [translations/lessons-part4-ms.json:1700](../../translations/lessons-part4-ms.json#L1700) |
| 69 | 4.14 · Notice | note · قَلِيلًا | `4.14:notice:2:249` | قَلِيلًا | note on the correct word; en text contains the answer | [js/lessonContent.js:6118](../../js/lessonContent.js#L6118) · [translations/lessons-part4-ms.json:1717](../../translations/lessons-part4-ms.json#L1717) |
| 70 | 4.14 · Qur'an Connection | notice | `4.14:notice:2:249` | قَلِيلًا | en text contains the answer | [js/lessonContent.js:6101](../../js/lessonContent.js#L6101) · [translations/lessons-part4-ms.json:1696](../../translations/lessons-part4-ms.json#L1696) |
| 71 | 4.16 · Qur'an Connection | note · دِينِ | `4.16:notice:110:2` | دِينِ | note on the correct word; en text contains the answer | [js/lessonContent.js:6381](../../js/lessonContent.js#L6381) · [translations/lessons-part4-ms.json:1924](../../translations/lessons-part4-ms.json#L1924) |
| 72 | 4.16 · Notice | note · دِينِ | `4.16:notice:110:2` | دِينِ | note on the correct word; en text contains the answer | [js/lessonContent.js:6396](../../js/lessonContent.js#L6396) · [translations/lessons-part4-ms.json:1924](../../translations/lessons-part4-ms.json#L1924) |
| 73 | 4.16 · Qur'an Connection | notice | `4.16:notice:110:2` | دِينِ | en text contains the answer | [js/lessonContent.js:6379](../../js/lessonContent.js#L6379) · [translations/lessons-part4-ms.json:1920](../../translations/lessons-part4-ms.json#L1920) |
| 74 | 4.17 · Qur'an Connection | note · اللَّهِ | `4.17:notice:110:2` | اللَّهِ | note on the correct word; en text contains the answer | [js/lessonContent.js:6525](../../js/lessonContent.js#L6525) · [translations/lessons-part4-ms.json:2045](../../translations/lessons-part4-ms.json#L2045) |
| 75 | 4.17 · Notice | note · اللَّهِ | `4.17:notice:110:2` | اللَّهِ | note on the correct word; en text contains the answer | [js/lessonContent.js:6540](../../js/lessonContent.js#L6540) · [translations/lessons-part4-ms.json:2045](../../translations/lessons-part4-ms.json#L2045) |
| 76 | 4.17 · Qur'an Connection | notice | `4.17:notice:110:2` | اللَّهِ | en text contains the answer | [js/lessonContent.js:6523](../../js/lessonContent.js#L6523) · [translations/lessons-part4-ms.json:2041](../../translations/lessons-part4-ms.json#L2041) |
| 77 | 5.2 · Qur'an Connection | notice | `5.2:notice:2:281` | يَوْمًا | en text contains the answer | [js/lessonContent.js:6836](../../js/lessonContent.js#L6836) · [translations/lessons-part5-ms.json:188](../../translations/lessons-part5-ms.json#L188) |
| 78 | 5.3 · Qur'an Connection | note · الرَّحْمَٰنِ | `5.3:notice:1:1` | الرَّحْمَٰنِ | note on the correct word; en text contains the answer | [js/lessonContent.js:7006](../../js/lessonContent.js#L7006) · [translations/lessons-part5-ms.json:349](../../translations/lessons-part5-ms.json#L349) |
| 79 | 5.3 · Notice | note · الرَّحْمَٰنِ | `5.3:notice:1:1` | الرَّحْمَٰنِ | note on the correct word; en text contains the answer | [js/lessonContent.js:7022](../../js/lessonContent.js#L7022) · [translations/lessons-part5-ms.json:349](../../translations/lessons-part5-ms.json#L349) |
| 80 | 5.3 · Qur'an Connection | notice | `5.3:notice:1:1` | الرَّحْمَٰنِ | en text contains the answer | [js/lessonContent.js:7003](../../js/lessonContent.js#L7003) · [translations/lessons-part5-ms.json:341](../../translations/lessons-part5-ms.json#L341) |
| 81 | 5.4 · Qur'an Connection | notice | `5.4:challenge:1:1` | المدح | en text contains the answer | [js/lessonContent.js:7181](../../js/lessonContent.js#L7181) · [translations/lessons-part5-ms.json:523](../../translations/lessons-part5-ms.json#L523) |
| 82 | 5.5 · Notice | note · وَرَسُولُهُ | `5.5:notice:33:22` | وَرَسُولُهُ | note on the correct word; en text contains the answer | [js/lessonContent.js:7354](../../js/lessonContent.js#L7354) · [translations/lessons-part5-ms.json:682](../../translations/lessons-part5-ms.json#L682) |
| 83 | 5.5 · Qur'an Connection | notice | `5.5:notice:33:22` | وَرَسُولُهُ | en text contains the answer | [js/lessonContent.js:7340](../../js/lessonContent.js#L7340) · [translations/lessons-part5-ms.json:667](../../translations/lessons-part5-ms.json#L667) |
| 84 | 5.7 · Notice | note · كُلُّهُمْ | `5.7:notice:15:30` | كُلُّهُمْ | note on the correct word; en text contains the answer | [js/lessonContent.js:7646](../../js/lessonContent.js#L7646) · [translations/lessons-part5-ms.json:956](../../translations/lessons-part5-ms.json#L956) |
| 85 | 5.7 · Notice | note · أَجْمَعُونَ | `5.7:challenge:15:30` | توكيد معنوي ثانٍ | en text contains the answer | [js/lessonContent.js:7647](../../js/lessonContent.js#L7647) · [translations/lessons-part5-ms.json:960](../../translations/lessons-part5-ms.json#L960) |
| 86 | 5.7 · Qur'an Connection | notice | `5.7:notice:15:30` | كُلُّهُمْ | en text contains the answer | [js/lessonContent.js:7632](../../js/lessonContent.js#L7632) · [translations/lessons-part5-ms.json:941](../../translations/lessons-part5-ms.json#L941) |
| 87 | 5.8 · Qur'an Connection | notice | `5.8:challenge:1:6` | الصِّرَاطَ الْمُسْتَقِيمَ | en text contains the answer | [js/lessonContent.js:7807](../../js/lessonContent.js#L7807) · [translations/lessons-part5-ms.json:1105](../../translations/lessons-part5-ms.json#L1105) |
| 88 | 6.2 · Qur'an Connection | note · اللَّهُ | `6.2:notice:25:70` | اللَّهُ | note on the correct word; en text contains the answer | [js/lessonContent.js:8268](../../js/lessonContent.js#L8268) · [translations/lessons-part6-ms.json:208](../../translations/lessons-part6-ms.json#L208) |
| 89 | 6.2 · Notice | note · اللَّهُ | `6.2:notice:25:70` | اللَّهُ | note on the correct word; en text contains the answer | [js/lessonContent.js:8283](../../js/lessonContent.js#L8283) · [translations/lessons-part6-ms.json:225](../../translations/lessons-part6-ms.json#L225) |
| 90 | 6.2 · Qur'an Connection | notice | `6.2:notice:25:70` | اللَّهُ | en text contains the answer | [js/lessonContent.js:8266](../../js/lessonContent.js#L8266) · [translations/lessons-part6-ms.json:204](../../translations/lessons-part6-ms.json#L204) |
| 91 | 6.4 · Qur'an Connection | note · اللَّهَ | `6.4:notice:2:192` | اللَّهَ | note on the correct word; en text contains the answer | [js/lessonContent.js:8604](../../js/lessonContent.js#L8604) · [translations/lessons-part6-ms.json:533](../../translations/lessons-part6-ms.json#L533) |
| 92 | 6.4 · Notice | note · اللَّهَ | `6.4:notice:2:192` | اللَّهَ | note on the correct word; en text contains the answer | [js/lessonContent.js:8619](../../js/lessonContent.js#L8619) · [translations/lessons-part6-ms.json:550](../../translations/lessons-part6-ms.json#L550) |
| 93 | 6.4 · Qur'an Connection | notice | `6.4:notice:2:192` | اللَّهَ | en text contains the answer | [js/lessonContent.js:8602](../../js/lessonContent.js#L8602) · [translations/lessons-part6-ms.json:529](../../translations/lessons-part6-ms.json#L529) |
| 94 | 6.6 · Qur'an Connection | note · فَوْتَ | `6.6:notice:34:51` | فَوْتَ | note on the correct word; en text contains the answer | [js/lessonContent.js:8932](../../js/lessonContent.js#L8932) · [translations/lessons-part6-ms.json:848](../../translations/lessons-part6-ms.json#L848) |
| 95 | 6.6 · Notice | note · فَوْتَ | `6.6:notice:34:51` | فَوْتَ | note on the correct word; en text contains the answer | [js/lessonContent.js:8946](../../js/lessonContent.js#L8946) · [translations/lessons-part6-ms.json:861](../../translations/lessons-part6-ms.json#L861) |
| 96 | 6.6 · Qur'an Connection | notice | `6.6:notice:34:51` | فَوْتَ | en text contains the answer | [js/lessonContent.js:8930](../../js/lessonContent.js#L8930) · [translations/lessons-part6-ms.json:844](../../translations/lessons-part6-ms.json#L844) |
| 97 | 6.7 · Qur'an Connection | note · يَرَوْنَهُ | `6.7:challenge:70:6` | مفعول أول، في محل نصب | en text contains the answer | [js/lessonContent.js:9089](../../js/lessonContent.js#L9089) · [translations/lessons-part6-ms.json:996](../../translations/lessons-part6-ms.json#L996) |
| 98 | 6.7 · Qur'an Connection | note · بَعِيدًا | `6.7:notice:70:6` | بَعِيدًا | note on the correct word; en text contains the answer | [js/lessonContent.js:9090](../../js/lessonContent.js#L9090) · [translations/lessons-part6-ms.json:1000](../../translations/lessons-part6-ms.json#L1000) |
| 99 | 6.7 · Notice | note · بَعِيدًا | `6.7:notice:70:6` | بَعِيدًا | note on the correct word; en text contains the answer | [js/lessonContent.js:9105](../../js/lessonContent.js#L9105) · [translations/lessons-part6-ms.json:1000](../../translations/lessons-part6-ms.json#L1000) |
| 100 | 6.7 · Qur'an Connection | notice | `6.7:notice:70:6` | بَعِيدًا | en text contains the answer | [js/lessonContent.js:9087](../../js/lessonContent.js#L9087) · [translations/lessons-part6-ms.json:992](../../translations/lessons-part6-ms.json#L992) |
| 101 | 6.8 · Qur'an Connection | note · إِبْرَاهِيمَ | `6.8:notice:4:125` | إِبْرَاهِيمَ | note on the correct word; en text contains the answer | [js/lessonContent.js:9256](../../js/lessonContent.js#L9256) · [translations/lessons-part6-ms.json:1155](../../translations/lessons-part6-ms.json#L1155) |
| 102 | 6.8 · Notice | note · إِبْرَاهِيمَ | `6.8:notice:4:125` | إِبْرَاهِيمَ | note on the correct word; en text contains the answer | [js/lessonContent.js:9271](../../js/lessonContent.js#L9271) · [translations/lessons-part6-ms.json:1155](../../translations/lessons-part6-ms.json#L1155) |
| 103 | 6.8 · Qur'an Connection | notice | `6.8:notice:4:125` | إِبْرَاهِيمَ | en text contains the answer | [js/lessonContent.js:9254](../../js/lessonContent.js#L9254) · [translations/lessons-part6-ms.json:1151](../../translations/lessons-part6-ms.json#L1151) |
| 104 | 7.2 · Qur'an Connection | note · نَعْبُدُ | `7.2:notice:1:5` | نَعْبُدُ | note on the correct word; en text contains the answer | [js/lessonContent.js:9700](../../js/lessonContent.js#L9700) · [translations/lessons-part7-ms.json:206](../../translations/lessons-part7-ms.json#L206) |
| 105 | 7.2 · Notice | note · نَعْبُدُ | `7.2:notice:1:5` | نَعْبُدُ | note on the correct word; en text contains the answer | [js/lessonContent.js:9716](../../js/lessonContent.js#L9716) · [translations/lessons-part7-ms.json:227](../../translations/lessons-part7-ms.json#L227) |
| 106 | 7.2 · Qur'an Connection | notice | `7.2:notice:1:5` | نَعْبُدُ | en text contains the answer | [js/lessonContent.js:9698](../../js/lessonContent.js#L9698) · [translations/lessons-part7-ms.json:202](../../translations/lessons-part7-ms.json#L202) |
| 107 | 7.3 · Qur'an Connection | note · نَّبْرَحَ | `7.3:notice:20:91` | نَّبْرَحَ | note on the correct word; en text contains the answer | [js/lessonContent.js:9879](../../js/lessonContent.js#L9879) · [translations/lessons-part7-ms.json:373](../../translations/lessons-part7-ms.json#L373) |
| 108 | 7.3 · Notice | note · نَّبْرَحَ | `7.3:notice:20:91` | نَّبْرَحَ | note on the correct word; en text contains the answer | [js/lessonContent.js:9894](../../js/lessonContent.js#L9894) · [translations/lessons-part7-ms.json:390](../../translations/lessons-part7-ms.json#L390) |
| 109 | 7.3 · Qur'an Connection | notice | `7.3:notice:20:91` | نَّبْرَحَ | en text contains the answer | [js/lessonContent.js:9877](../../js/lessonContent.js#L9877) · [translations/lessons-part7-ms.json:369](../../translations/lessons-part7-ms.json#L369) |
| 110 | 7.4 · Qur'an Connection | note · نَشْرَحْ | `7.4:notice:94:1` | نَشْرَحْ | note on the correct word; en text contains the answer | [js/lessonContent.js:10070](../../js/lessonContent.js#L10070) · [translations/lessons-part7-ms.json:555](../../translations/lessons-part7-ms.json#L555) |
| 111 | 7.4 · Notice | note · نَشْرَحْ | `7.4:notice:94:1` | نَشْرَحْ | note on the correct word; en text contains the answer | [js/lessonContent.js:10085](../../js/lessonContent.js#L10085) · [translations/lessons-part7-ms.json:572](../../translations/lessons-part7-ms.json#L572) |
| 112 | 7.4 · Qur'an Connection | notice | `7.4:notice:94:1` | نَشْرَحْ | en text contains the answer | [js/lessonContent.js:10068](../../js/lessonContent.js#L10068) · [translations/lessons-part7-ms.json:551](../../translations/lessons-part7-ms.json#L551) |
| 113 | 7.5 · Qur'an Connection | note · يُذْهِبْكُمْ | `7.5:notice:4:133` | يُذْهِبْكُمْ | note on the correct word; en text contains the answer | [js/lessonContent.js:10258](../../js/lessonContent.js#L10258) · [translations/lessons-part7-ms.json:751](../../translations/lessons-part7-ms.json#L751) |
| 114 | 7.5 · Notice | note · يُذْهِبْكُمْ | `7.5:notice:4:133` | يُذْهِبْكُمْ | note on the correct word; en text contains the answer | [js/lessonContent.js:10274](../../js/lessonContent.js#L10274) · [translations/lessons-part7-ms.json:772](../../translations/lessons-part7-ms.json#L772) |
| 115 | 7.5 · Qur'an Connection | notice | `7.5:notice:4:133` | يُذْهِبْكُمْ | en text contains the answer | [js/lessonContent.js:10255](../../js/lessonContent.js#L10255) · [translations/lessons-part7-ms.json:743](../../translations/lessons-part7-ms.json#L743) |
| 116 | 7.6 · Qur'an Connection | note · يَسْجُدَانِ | `7.6:notice:55:6` | يَسْجُدَانِ | note on the correct word; en text contains the answer | [js/lessonContent.js:10434](../../js/lessonContent.js#L10434) · [translations/lessons-part7-ms.json:927](../../translations/lessons-part7-ms.json#L927) |
| 117 | 7.6 · Notice | note · يَسْجُدَانِ | `7.6:notice:55:6` | يَسْجُدَانِ | note on the correct word; en text contains the answer | [js/lessonContent.js:10448](../../js/lessonContent.js#L10448) · [translations/lessons-part7-ms.json:940](../../translations/lessons-part7-ms.json#L940) |
| 118 | 8.1 · Qur'an Connection | note · كَمْ | `8.1:notice:23:112` | كَمْ | note on the correct word; en text contains the answer | [js/lessonContent.js:10756](../../js/lessonContent.js#L10756) · [translations/lessons-part8-ms.json:80](../../translations/lessons-part8-ms.json#L80) |
| 119 | 8.1 · Notice | note · كَمْ | `8.1:notice:23:112` | كَمْ | note on the correct word; en text contains the answer | [js/lessonContent.js:10772](../../js/lessonContent.js#L10772) · [translations/lessons-part8-ms.json:101](../../translations/lessons-part8-ms.json#L101) |
| 120 | 8.1 · Qur'an Connection | notice | `8.1:notice:23:112` | كَمْ | en text contains the answer | [js/lessonContent.js:10753](../../js/lessonContent.js#L10753) · [translations/lessons-part8-ms.json:72](../../translations/lessons-part8-ms.json#L72) |
| 121 | 8.2 · Qur'an Connection | note · قُلْ | `8.2:notice:112:1` | قُلْ | note on the correct word; en text contains the answer | [js/lessonContent.js:10932](../../js/lessonContent.js#L10932) · [translations/lessons-part8-ms.json:242](../../translations/lessons-part8-ms.json#L242) |
| 122 | 8.2 · Notice | note · قُلْ | `8.2:notice:112:1` | قُلْ | note on the correct word; en text contains the answer | [js/lessonContent.js:10949](../../js/lessonContent.js#L10949) · [translations/lessons-part8-ms.json:267](../../translations/lessons-part8-ms.json#L267) |
| 123 | 8.2 · Qur'an Connection | notice | `8.2:notice:112:1` | قُلْ | en text contains the answer | [js/lessonContent.js:10930](../../js/lessonContent.js#L10930) · [translations/lessons-part8-ms.json:238](../../translations/lessons-part8-ms.json#L238) |
| 124 | 8.4 · Qur'an Connection | notice | `8.4:notice:2:286` | في محل رفع مبتدأ | en text contains the answer | [js/lessonContent.js:11272](../../js/lessonContent.js#L11272) · [translations/lessons-part8-ms.json:554](../../translations/lessons-part8-ms.json#L554) |
| 125 | 8.5 · Qur'an Connection | note · ثَمَّ | `8.5:notice:76:20` | ثَمَّ | note on the correct word; en text contains the answer | [js/lessonContent.js:11450](../../js/lessonContent.js#L11450) · [translations/lessons-part8-ms.json:716](../../translations/lessons-part8-ms.json#L716) |
| 126 | 8.5 · Notice | note · ثَمَّ | `8.5:notice:76:20` | ثَمَّ | note on the correct word; en text contains the answer | [js/lessonContent.js:11466](../../js/lessonContent.js#L11466) · [translations/lessons-part8-ms.json:724](../../translations/lessons-part8-ms.json#L724) |
| 127 | 8.5 · Qur'an Connection | notice | `8.5:notice:76:20` | ثَمَّ | en text contains the answer | [js/lessonContent.js:11446](../../js/lessonContent.js#L11446) · [translations/lessons-part8-ms.json:704](../../translations/lessons-part8-ms.json#L704) |
| 128 | 8.6 · Qur'an Connection | note · الَّتِي | `8.6:notice:58:1` | الَّتِي | note on the correct word; en text contains the answer | [js/lessonContent.js:11634](../../js/lessonContent.js#L11634) · [translations/lessons-part8-ms.json:891](../../translations/lessons-part8-ms.json#L891) |
| 129 | 8.6 · Notice | note · الَّتِي | `8.6:notice:58:1` | الَّتِي | note on the correct word; en text contains the answer | [js/lessonContent.js:11655](../../js/lessonContent.js#L11655) · [translations/lessons-part8-ms.json:911](../../translations/lessons-part8-ms.json#L911) |
| 130 | 8.6 · Qur'an Connection | notice | `8.6:notice:58:1` | الَّتِي | en text contains the answer | [js/lessonContent.js:11628](../../js/lessonContent.js#L11628) · [translations/lessons-part8-ms.json:871](../../translations/lessons-part8-ms.json#L871) |
| 131 | 8.7 · Qur'an Connection | note · لِمَا | `8.7:notice:38:75` | لِمَا | note on the correct word; en text contains the answer | [js/lessonContent.js:11827](../../js/lessonContent.js#L11827) · [translations/lessons-part8-ms.json:1101](../../translations/lessons-part8-ms.json#L1101) |
| 132 | 8.7 · Notice | note · لِمَا | `8.7:notice:38:75` | لِمَا | note on the correct word; en text contains the answer | [js/lessonContent.js:11847](../../js/lessonContent.js#L11847) · [translations/lessons-part8-ms.json:1138](../../translations/lessons-part8-ms.json#L1138) |
| 133 | 8.7 · Qur'an Connection | notice | `8.7:notice:38:75` | لِمَا | en text contains the answer | [js/lessonContent.js:11821](../../js/lessonContent.js#L11821) · [translations/lessons-part8-ms.json:1081](../../translations/lessons-part8-ms.json#L1081) |
| 134 | 9.1 · Qur'an Connection | note · قَالَ | `9.1:notice:19:30` | قَالَ | note on the correct word; en text contains the answer | [js/lessonContent.js:12185](../../js/lessonContent.js#L12185) · [translations/lessons-part9-ms.json:80](../../translations/lessons-part9-ms.json#L80) |
| 135 | 9.1 · Notice | note · قَالَ | `9.1:notice:19:30` | قَالَ | note on the correct word; en text contains the answer | [js/lessonContent.js:12201](../../js/lessonContent.js#L12201) · [translations/lessons-part9-ms.json:80](../../translations/lessons-part9-ms.json#L80) |
| 136 | 9.1 · Qur'an Connection | notice | `9.1:notice:19:30` | قَالَ | en text contains the answer | [js/lessonContent.js:12183](../../js/lessonContent.js#L12183) · [translations/lessons-part9-ms.json:76](../../translations/lessons-part9-ms.json#L76) |
| 137 | 9.2 · Qur'an Connection | note · آمَنُوا | `9.2:notice:103:3` | آمَنُوا | note on the correct word; en text contains the answer | [js/lessonContent.js:12363](../../js/lessonContent.js#L12363) · [translations/lessons-part9-ms.json:250](../../translations/lessons-part9-ms.json#L250) |
| 138 | 9.2 · Notice | note · آمَنُوا | `9.2:notice:103:3` | آمَنُوا | note on the correct word; en text contains the answer | [js/lessonContent.js:12379](../../js/lessonContent.js#L12379) · [translations/lessons-part9-ms.json:271](../../translations/lessons-part9-ms.json#L271) |
| 139 | 9.2 · Qur'an Connection | notice | `9.2:notice:103:3` | آمَنُوا | en text contains the answer | [js/lessonContent.js:12360](../../js/lessonContent.js#L12360) · [translations/lessons-part9-ms.json:242](../../translations/lessons-part9-ms.json#L242) |
| 140 | 9.3 · Notice | note · اعْبُدُوا | `9.3:notice:2:21` | اعْبُدُوا | note on the correct word; en text contains the answer | [js/lessonContent.js:12571](../../js/lessonContent.js#L12571) · [translations/lessons-part9-ms.json:456](../../translations/lessons-part9-ms.json#L456) |
| 141 | 9.4 · Notice | note · لَيُسْجَنَنَّ | `9.4:notice:12:32` | لَيُسْجَنَنَّ | note on the correct word; en text contains the answer | [js/lessonContent.js:12757](../../js/lessonContent.js#L12757) · [translations/lessons-part9-ms.json:641](../../translations/lessons-part9-ms.json#L641) |
| 142 | 10.3 · Qur'an Connection | note · دِينِ | `10.3:notice:110:2` | دِينِ | note on the correct word; en text contains the answer | [js/lessonContent.js:13337](../../js/lessonContent.js#L13337) · [translations/lessons-part10-ms.json:238](../../translations/lessons-part10-ms.json#L238) |
| 143 | 10.3 · Notice | note · دِينِ | `10.3:notice:110:2` | دِينِ | note on the correct word; en text contains the answer | [js/lessonContent.js:13352](../../js/lessonContent.js#L13352) · [translations/lessons-part10-ms.json:255](../../translations/lessons-part10-ms.json#L255) |
| 144 | 10.3 · Qur'an Connection | notice | `10.3:notice:110:2` | دِينِ | en text contains the answer | [js/lessonContent.js:13334](../../js/lessonContent.js#L13334) · [translations/lessons-part10-ms.json:230](../../translations/lessons-part10-ms.json#L230) |
| 145 | 10.4 · Qur'an Connection | note · نَّبْرَحَ | `10.4:notice:20:91` | نَّبْرَحَ | note on the correct word; en text contains the answer | [js/lessonContent.js:13492](../../js/lessonContent.js#L13492) · [translations/lessons-part10-ms.json:379](../../translations/lessons-part10-ms.json#L379) |
| 146 | 10.4 · Notice | note · نَّبْرَحَ | `10.4:notice:20:91` | نَّبْرَحَ | note on the correct word; en text contains the answer | [js/lessonContent.js:13507](../../js/lessonContent.js#L13507) · [translations/lessons-part10-ms.json:379](../../translations/lessons-part10-ms.json#L379) |
| 147 | 10.4 · Qur'an Connection | notice | `10.4:notice:20:91` | نَّبْرَحَ | en text contains the answer | [js/lessonContent.js:13489](../../js/lessonContent.js#L13489) · [translations/lessons-part10-ms.json:371](../../translations/lessons-part10-ms.json#L371) |
| 148 | 10.5 · Qur'an Connection | note · نَشْرَحْ | `10.5:notice:94:1` | نَشْرَحْ | note on the correct word; en text contains the answer | [js/lessonContent.js:13650](../../js/lessonContent.js#L13650) · [translations/lessons-part10-ms.json:550](../../translations/lessons-part10-ms.json#L550) |
| 149 | 10.5 · Notice | note · نَشْرَحْ | `10.5:notice:94:1` | نَشْرَحْ | note on the correct word; en text contains the answer | [js/lessonContent.js:13665](../../js/lessonContent.js#L13665) · [translations/lessons-part10-ms.json:550](../../translations/lessons-part10-ms.json#L550) |
| 150 | 10.5 · Qur'an Connection | notice | `10.5:notice:94:1` | نَشْرَحْ | en text contains the answer | [js/lessonContent.js:13647](../../js/lessonContent.js#L13647) · [translations/lessons-part10-ms.json:542](../../translations/lessons-part10-ms.json#L542) |
| 151 | 10.6 · Qur'an Connection | note · اللَّهَ | `10.6:notice:2:192` | اللَّهَ | note on the correct word; en text contains the answer | [js/lessonContent.js:13805](../../js/lessonContent.js#L13805) · [translations/lessons-part10-ms.json:683](../../translations/lessons-part10-ms.json#L683) |
| 152 | 10.6 · Notice | note · اللَّهَ | `10.6:notice:2:192` | اللَّهَ | note on the correct word; en text contains the answer | [js/lessonContent.js:13820](../../js/lessonContent.js#L13820) · [translations/lessons-part10-ms.json:700](../../translations/lessons-part10-ms.json#L700) |
| 153 | 10.6 · Qur'an Connection | notice | `10.6:notice:2:192` | اللَّهَ | en text contains the answer | [js/lessonContent.js:13803](../../js/lessonContent.js#L13803) · [translations/lessons-part10-ms.json:679](../../translations/lessons-part10-ms.json#L679) |
| 154 | 10.7 · Qur'an Connection | note · فَوْتَ | `10.7:notice:34:51` | فَوْتَ | note on the correct word; en text contains the answer | [js/lessonContent.js:13958](../../js/lessonContent.js#L13958) · [translations/lessons-part10-ms.json:818](../../translations/lessons-part10-ms.json#L818) |
| 155 | 10.7 · Notice | note · فَوْتَ | `10.7:notice:34:51` | فَوْتَ | note on the correct word; en text contains the answer | [js/lessonContent.js:13972](../../js/lessonContent.js#L13972) · [translations/lessons-part10-ms.json:831](../../translations/lessons-part10-ms.json#L831) |
| 156 | 10.7 · Qur'an Connection | notice | `10.7:notice:34:51` | فَوْتَ | en text contains the answer | [js/lessonContent.js:13956](../../js/lessonContent.js#L13956) · [translations/lessons-part10-ms.json:814](../../translations/lessons-part10-ms.json#L814) |
| 157 | 10.8 · Qur'an Connection | note · وَرَسُولُهُ | `10.8:notice:33:22` | وَرَسُولُهُ | note on the correct word; en text contains the answer | [js/lessonContent.js:14108](../../js/lessonContent.js#L14108) · [translations/lessons-part10-ms.json:940](../../translations/lessons-part10-ms.json#L940) |
| 158 | 10.8 · Notice | note · وَرَسُولُهُ | `10.8:notice:33:22` | وَرَسُولُهُ | note on the correct word; en text contains the answer | [js/lessonContent.js:14123](../../js/lessonContent.js#L14123) · [translations/lessons-part10-ms.json:957](../../translations/lessons-part10-ms.json#L957) |
| 159 | 10.8 · Qur'an Connection | notice | `10.8:notice:33:22` | وَرَسُولُهُ | en text contains the answer | [js/lessonContent.js:14105](../../js/lessonContent.js#L14105) · [translations/lessons-part10-ms.json:932](../../translations/lessons-part10-ms.json#L932) |

### 3.5 Cases needing teacher review

1. **The 5 possible spoilers and 2 likely false positives above.** Should each stay collapsed, or be shown open?
2. **Notes for context-dependent questions never open by themselves** on the example page, because those questions are answered in the lesson:
   - #81: the Lesson 5.4 notice states «نعتٌ غرضه المدح», which is the answer;
   - #87: the Lesson 5.8 notice states الصراط المستقيم, which is the answer.

   Both stay collapsed unless the learner opens them. Is that the intended behaviour?
3. **Answers the rule cannot detect.** These questions are never used to collapse anything:
   - 12 challenges with a Yes / No answer;
   - Lesson 4.13's challenge, whose correct option is English ("WHAT the earth burst forth into");
   - 4 word-taps where any word is right, which have nothing to give away.

   The 12 Yes / No challenges have no note or notice on their screen, so nothing is exposed.

   **Lesson 4.13 (passage T036) is the one residual risk:**
   - The notice "clarifying HOW the earth burst forth — specifically, into springs" and the note on عُيُونًا are collapsed only for the word-tap question.
   - Once that word-tap is answered correctly, they open while the challenge "What would stay ambiguous without عُيُونًا?" may still be unanswered.

   Teacher decision: is that a spoiler for the challenge?
4. **Gold underline as a hint.** Words the lesson explains are underlined in gold in Explore view. For a word-tap question, the correct word is usually one of those words, so the underline itself narrows the choice. This is part of the approved Phase B design (D-3) and was not counted here.

Nothing in this section has been rewritten, deleted or changed in visibility.

