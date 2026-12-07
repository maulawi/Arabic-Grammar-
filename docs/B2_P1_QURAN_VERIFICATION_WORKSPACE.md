# B-2 · Qur'anic passage verification — Priority 1 workspace (22 records)

| | |
|---|---|
| Prepared | 2026-12-07, from the working tree on top of commit `5cb3036` (uncommitted) |
| Scope | The **22 Priority 1 (P1) rows** of `content-audit/quran-verification-register.csv`, in the register's own order. No passage was added, removed or re-prioritised. |
| Companion register | [`content-audit/b2-p1-verification-register.csv`](content-audit/b2-p1-verification-register.csv): the same 22 records, one row each, with empty checklist and decision columns |
| Status | **21 VERIFIED — NO CHANGE · 1 NEEDS FURTHER REVIEW** (owner review recorded 2026-12-07; was PENDING REVIEW for all 22) |
| Reviewer | Content owner |
| Mushaf | Madinah Mushaf, Hafs ʿan ʿĀṣim (owner's PDF `medine-hafs.pdf`) |

> **Important.**
> - Only the content owner can mark a passage **VERIFIED — NO CHANGE**.
> - Nothing in this document is a verification. Matches between app files, automated checks and Claude's preparation are **not** human Qur'anic verification.
> - The Arabic below is copied character-for-character from the current app source. It has not been normalised or corrected, and no diacritic has been added, removed or moved.
> - The printed Mushaf you consult is the only reference.

> **Update, 2026-12-07.** The owner's manual review is recorded below. The box above and the preparation notes at the end are kept as originally written (audit trail). The full record, covering all 218 records, is [`content-audit/b2-owner-verification-2026-12-07.md`](content-audit/b2-owner-verification-2026-12-07.md).

## Owner review outcome (2026-12-07)

The owner checked every passage against the Mushaf, using the app's Qur'anic Examples collection, and confirmed:

1. the Arabic wording, **including harakat and diacritics**, is correct;
2. the surah/ayah references were checked;
3. partial excerpts are intentional, for grammar teaching.

| | Records |
|---|---|
| Wording verified | 22 of 22 (15 of 15 texts) |
| Harakat and diacritics | Owner-confirmed for 22 of 22, as part of the same manual review. No independent, separate harakat-level audit was performed. |
| Reference verified | 21 of 22. B2-P1-22 has no reference and stays unresolved. |
| Decision | **21 × VERIFIED — NO CHANGE**, **1 × NEEDS FURTHER REVIEW** (B2-P1-22). No correction required. |

- **Passage boundaries:** each record's boundary is recorded below. Claude classified them from the ayah's extent; an owner spot-check is recommended.
- **Not reviewed:** the earlier duplicate copies (B-4) and the lessons' own Arabic fields that are not displayed. They are shown below for information only.

## How to use this workspace

1. Record the Mushaf edition above, once.
2. Work through the records in order.
   - Several records show **the same Arabic text** (marked "Same text as").
   - You can check that text once and record the same decision on each record that shares it.
   - Still tick each record's own checklist, because the screens differ.
3. For each record:
   - compare the **Displayed Arabic** block with the printed Mushaf;
   - tick the checklist;
   - record one decision.
4. Do not edit the Arabic in this document or in the CSV. If anything differs, describe it under **Correction details**: the word, the letter or diacritic, and the Mushaf reading.
5. Any correction to the app is a separate task that needs your approval.

**Decision statuses**

| Status | Meaning |
|---|---|
| `PENDING REVIEW` | Not yet reviewed (the default for all 22) |
| `VERIFIED — NO CHANGE` | The displayed Arabic matches the printed Mushaf exactly, the extent (complete or partial) is right, and the reference is right |
| `CORRECTION REQUIRED` | Any difference in wording, letters, diacritics, start/end, extent or reference. Describe it in *Correction details*. |
| `NEEDS FURTHER REVIEW` | Not decided yet. Say why in *Notes*. |

The Phase 2A register uses different codes. When your results are copied into `quran-verification-register.csv` later, map them as follows:

- **VERIFIED — NO CHANGE** becomes `VERIFIED_COMPLETE` for a whole ayah or `VERIFIED_PARTIAL` for an exact excerpt.
- **CORRECTION REQUIRED** becomes `MISMATCH_REQUIRES_REVIEW`, or `REFERENCE_UNCONFIRMED` when only the reference is wrong.

Nothing has been copied into that register yet.

**Reading the source locations**

- **Lesson field line** is the exact line holding the displayed value or its `ayahRef`. The Phase 2A register gives the line where the containing block opens (2–4 lines earlier). Both are correct.
- **Verse store, runtime copy** is the definition the app actually uses. Three ayahs (2:233, 5:23, 20:91) are defined twice in `js/quranData.js`. Only the later copy is used at runtime. The earlier copy is listed for information only; resolving it is blocker B-4, which is not part of this task.

## Overview (priority order)

| Review ID | Reference | Lesson · screen | Text | Same text as | Phase 2A status | Decision (2026-12-07) |
|---|---|---|---|---|---|---|
| B2-P1-01 | Al-Baqarah 2:233 | 2.7 · explanatory example | X01 | — | `MISMATCH_REQUIRES_REVIEW` | VERIFIED — NO CHANGE |
| B2-P1-02 | Al-Baqarah 2:233 | 2.7 · notice (choice) | X02 | — | `UNVERIFIED` | VERIFIED — NO CHANGE |
| B2-P1-03 | Al-Ma'idah 5:23 | 3.3 · challenge | X03 | — | `MISMATCH_REQUIRES_REVIEW` | VERIFIED — NO CHANGE |
| B2-P1-04 | Al-Ma'idah 5:23 | 4.2 · challenge | X04 | — | `MISMATCH_REQUIRES_REVIEW` | VERIFIED — NO CHANGE |
| B2-P1-05 | Al-A'raf 7:149 | 4.3 · challenge | X05 | — | `MISMATCH_REQUIRES_REVIEW` | VERIFIED — NO CHANGE |
| B2-P1-06 | Al-Baqarah 2:207 | 4.10 · challenge | X06 | — | `MISMATCH_REQUIRES_REVIEW` | VERIFIED — NO CHANGE |
| B2-P1-07 | Luqman 31:13 | 4.11 · explanatory example | X07 | B2-P1-08 | `MISMATCH_REQUIRES_REVIEW` | VERIFIED — NO CHANGE |
| B2-P1-08 | Luqman 31:13 | 4.11 · notice (word-tap) | X07 | B2-P1-07 | `MISMATCH_REQUIRES_REVIEW` | VERIFIED — NO CHANGE |
| B2-P1-09 | Luqman 31:13 | 4.11 · challenge | X08 | — | `MISMATCH_REQUIRES_REVIEW` | VERIFIED — NO CHANGE |
| B2-P1-10 | Al-Qasas 28:21 | 4.12 · challenge | X09 | — | `MISMATCH_REQUIRES_REVIEW` | VERIFIED — NO CHANGE |
| B2-P1-11 | Taha 20:91 | 6.3 · notice (choice) | X10 | — | `UNVERIFIED` | VERIFIED — NO CHANGE |
| B2-P1-12 | Taha 20:91 | 7.3 · explanatory example | X11 | B2-P1-13, B2-P1-19, B2-P1-20 | `MISMATCH_REQUIRES_REVIEW` | VERIFIED — NO CHANGE |
| B2-P1-13 | Taha 20:91 | 7.3 · notice (word-tap) | X11 | B2-P1-12, B2-P1-19, B2-P1-20 | `MISMATCH_REQUIRES_REVIEW` | VERIFIED — NO CHANGE |
| B2-P1-14 | An-Nisa 4:28 | 7.3 · challenge | X12 | B2-P1-17, B2-P1-21 | `MISMATCH_REQUIRES_REVIEW` | VERIFIED — NO CHANGE |
| B2-P1-15 | An-Nisa 4:133 | 7.5 · explanatory example | X13 | B2-P1-16 | `MISMATCH_REQUIRES_REVIEW` | VERIFIED — NO CHANGE |
| B2-P1-16 | An-Nisa 4:133 | 7.5 · notice (word-tap) | X13 | B2-P1-15 | `MISMATCH_REQUIRES_REVIEW` | VERIFIED — NO CHANGE |
| B2-P1-17 | An-Nisa 4:28 | 8.3 · challenge | X12 | B2-P1-14, B2-P1-21 | `MISMATCH_REQUIRES_REVIEW` | VERIFIED — NO CHANGE |
| B2-P1-18 | Al-Hadid 57:18 | 8.7 · challenge | X14 | — | `REFERENCE_UNCONFIRMED` | VERIFIED — NO CHANGE |
| B2-P1-19 | Taha 20:91 | 10.4 · explanatory example | X11 | B2-P1-12, B2-P1-13, B2-P1-20 | `MISMATCH_REQUIRES_REVIEW` | VERIFIED — NO CHANGE |
| B2-P1-20 | Taha 20:91 | 10.4 · notice (word-tap) | X11 | B2-P1-12, B2-P1-13, B2-P1-19 | `MISMATCH_REQUIRES_REVIEW` | VERIFIED — NO CHANGE |
| B2-P1-21 | An-Nisa 4:28 | 10.4 · challenge | X12 | B2-P1-14, B2-P1-17 | `MISMATCH_REQUIRES_REVIEW` | VERIFIED — NO CHANGE |
| B2-P1-22 | not given | 6.5 · notice (choice) | X15 | — | `REFERENCE_UNCONFIRMED` | NEEDS FURTHER REVIEW |

**15 distinct Arabic texts** (X01–X15) across the 22 records.

---

## B2-P1-01 · Al-Baqarah (2) · 2:233

| | |
|---|---|
| Surah | 2 · Al-Baqarah · <span dir="rtl" lang="ar">البقرة</span> |
| Ayah reference | **2:233** |
| Where it appears | Part 2 · Lesson 2.7 “I'rab States of the Verb” (#/lesson/irab-bina/07) · **explanatory example** |
| Displayed from | verse store, runtime copy of 2:233 (shown through lesson 2.7 quranExample) |
| Lesson field line | [`js/lessonContent.js:2584`](../js/lessonContent.js#L2584) |
| Verse store, runtime copy | [`js/quranData.js:1202`](../js/quranData.js#L1202) (verse.arabic on line 1204) |
| Earlier duplicate copy (not displayed) | `js/quranData.js:135`: see the block below (B-4, not in scope) |
| Phase 2A register row | `2.7:example:2:233` · `MISMATCH_REQUIRES_REVIEW` · text group T008 + T008 |
| Complete or partial (existing source records) | partial — stated in verse-store source label |
| Same text as | — (text X01) |

**Displayed Arabic (Read view), exactly as in the app**

<div dir="rtl" lang="ar" style="font-family:'Amiri','Scheherazade New','KFGQPC Uthmanic Script HAFS','Traditional Arabic','Noto Naskh Arabic',serif;font-size:1.75em;line-height:2.4;padding:0.4em 0.8em;border-right:4px solid #b8963e;">وَالْوَالِدَاتُ يُرْضِعْنَ أَوْلَادَهُنَّ حَوْلَيْنِ كَامِلَيْنِ</div>

*For information only. The earlier duplicate copy in `js/quranData.js` is never shown:*

<div dir="rtl" lang="ar" style="font-family:'Amiri','Scheherazade New','Traditional Arabic','Noto Naskh Arabic',serif;font-size:1.25em;line-height:2;">وَالْوَالِدَاتُ يُرْضِعْنَ</div>

**What the Phase 2A audit flagged** (from the register; this is not an assessment of the text)

- The lesson has its own Arabic field that differs from what is displayed. The display comes from the verse store.

**Existing translations** (shown for context; not under review here)

| | Text | Source |
|---|---|---|
| English | Mothers may breastfeed their children two complete years. | verse store `js/quranData.js:1202` |
| Malay | Dan ibu-ibu menyusukan anak-anak mereka. | derived at runtime from the Malay package (2.7 quranExample) · `translations/lessons-part2-ms.json:962` |
| Source label (verse store) | From Mutammimat al-Ajurrumiyyah (p. 19) — cited there as ﴿وَالْوَالِدَاتُ يُرْضِعْنَ﴾; shown here with the next clause (أَوْلَادَهُنَّ حَوْلَيْنِ كَامِلَيْنِ) for context. The full ayah 233 continues well beyond this. | |

**Verification checklist**

- [x] Arabic wording checked against printed Mushaf
- [x] Harakat and diacritics checked *(owner-confirmed as part of the manual review; no independent, separate harakat-level audit)*
- [x] Beginning and ending of the displayed passage checked
- [x] Complete ayah / partial passage designation checked
- [x] Surah and ayah reference checked
- [x] Reviewer decision recorded

**Reviewer decision:** `VERIFIED — NO CHANGE` *(owner, 2026-12-07; was PENDING REVIEW)*

| Field | Entry |
|---|---|
| Complete ayah or partial passage (per the Mushaf) | Intentionally partial excerpt (classified by Claude from the ayah's extent; owner spot-check recommended) |
| Correction details (word / letter / diacritic / start–end / reference, with the Mushaf reading) | None |
| Notes | Wording and reference verified by the owner. No correction. Still open: the lesson's own Arabic field (not displayed) differs from the displayed text — not reviewed, as it is not shown; verse store has an earlier duplicate entry (not displayed, not reviewed) — B-4. |
| Reviewer · date | Content owner · 2026-12-07 |

---

## B2-P1-02 · Al-Baqarah (2) · 2:233

| | |
|---|---|
| Surah | 2 · Al-Baqarah · <span dir="rtl" lang="ar">البقرة</span> |
| Ayah reference | **2:233** |
| Where it appears | Part 2 · Lesson 2.7 “I'rab States of the Verb” (#/lesson/irab-bina/07) · **notice (choice)** |
| Displayed from | noticeInteraction.promptAr (lesson 2.7) |
| Lesson field line | [`js/lessonContent.js:2591`](../js/lessonContent.js#L2591) |
| Verse store, runtime copy | [`js/quranData.js:1202`](../js/quranData.js#L1202) (verse.arabic on line 1204) |
| Earlier duplicate copy (not displayed) | `js/quranData.js:135`: see the block below (B-4, not in scope) |
| Phase 2A register row | `2.7:notice:2:233` · `UNVERIFIED` · text group T009 |
| Complete or partial (existing source records) | partial — excerpt of the stored text, no label |
| Same text as | — (text X02) |

**Displayed Arabic (Read view), exactly as in the app**

<div dir="rtl" lang="ar" style="font-family:'Amiri','Scheherazade New','KFGQPC Uthmanic Script HAFS','Traditional Arabic','Noto Naskh Arabic',serif;font-size:1.75em;line-height:2.4;padding:0.4em 0.8em;border-right:4px solid #b8963e;">وَالْوَالِدَاتُ يُرْضِعْنَ</div>

*For information only. The earlier duplicate copy in `js/quranData.js` is never shown:*

<div dir="rtl" lang="ar" style="font-family:'Amiri','Scheherazade New','Traditional Arabic','Noto Naskh Arabic',serif;font-size:1.25em;line-height:2;">وَالْوَالِدَاتُ يُرْضِعْنَ</div>

*On screen with it:* label "Al-Baqarah 2:233". The question shown is:

<div dir="rtl" lang="ar" style="font-family:'Amiri','Scheherazade New','Traditional Arabic','Noto Naskh Arabic',serif;font-size:1.25em;line-height:2;">يُرْضِعْنَ has نون الإناث attached to it. What does that make it here?</div>

**What the Phase 2A audit flagged** (from the register; this is not an assessment of the text)

- A short excerpt is shown, and the screen does not say that it is partial.

**Existing translations** (shown for context; not under review here)

| | Text | Source |
|---|---|---|
| English | (none displayed — a choice notice shows only the Arabic) | — |
| Malay | (none displayed) | — |
| Source label (verse store) | From Mutammimat al-Ajurrumiyyah (p. 19) — cited there as ﴿وَالْوَالِدَاتُ يُرْضِعْنَ﴾; shown here with the next clause (أَوْلَادَهُنَّ حَوْلَيْنِ كَامِلَيْنِ) for context. The full ayah 233 continues well beyond this. | |

**Verification checklist**

- [x] Arabic wording checked against printed Mushaf
- [x] Harakat and diacritics checked *(owner-confirmed as part of the manual review; no independent, separate harakat-level audit)*
- [x] Beginning and ending of the displayed passage checked
- [x] Complete ayah / partial passage designation checked
- [x] Surah and ayah reference checked
- [x] Reviewer decision recorded

**Reviewer decision:** `VERIFIED — NO CHANGE` *(owner, 2026-12-07; was PENDING REVIEW)*

| Field | Entry |
|---|---|
| Complete ayah or partial passage (per the Mushaf) | Intentionally partial excerpt (classified by Claude from the ayah's extent; owner spot-check recommended) |
| Correction details (word / letter / diacritic / start–end / reference, with the Mushaf reading) | None |
| Notes | Wording and reference verified by the owner. No correction. Still open: verse store has an earlier duplicate entry (not displayed, not reviewed) — B-4. |
| Reviewer · date | Content owner · 2026-12-07 |

---

## B2-P1-03 · Al-Ma'idah (5) · 5:23

| | |
|---|---|
| Surah | 5 · Al-Ma'idah · <span dir="rtl" lang="ar">المائدة</span> |
| Ayah reference | **5:23** |
| Where it appears | Part 3 · Lesson 3.3 “Raf's Substitute Signs” (#/lesson/signs-of-irab/03) · **challenge** |
| Displayed from | quranChallenge.arabic (lesson 3.3) |
| Lesson field line | [`js/lessonContent.js:3200`](../js/lessonContent.js#L3200) |
| Verse store, runtime copy | [`js/quranData.js:335`](../js/quranData.js#L335) (verse.arabic on line 339) |
| Earlier duplicate copy (not displayed) | `js/quranData.js:197`: see the block below (B-4, not in scope) |
| Phase 2A register row | `3.3:challenge:5:23` · `MISMATCH_REQUIRES_REVIEW` · text group T013 |
| Complete or partial (existing source records) | differs from stored text — extent unknown |
| Same text as | — (text X03) |

**Displayed Arabic (Read view), exactly as in the app**

<div dir="rtl" lang="ar" style="font-family:'Amiri','Scheherazade New','KFGQPC Uthmanic Script HAFS','Traditional Arabic','Noto Naskh Arabic',serif;font-size:1.75em;line-height:2.4;padding:0.4em 0.8em;border-right:4px solid #b8963e;">قَالَ رَجُلَانِ مِنَ الَّذِينَ يَخَافُونَ</div>

*For information only. The earlier duplicate copy in `js/quranData.js` is never shown:*

<div dir="rtl" lang="ar" style="font-family:'Amiri','Scheherazade New','Traditional Arabic','Noto Naskh Arabic',serif;font-size:1.25em;line-height:2;">قَالَ رَجُلَانِ مِنَ الَّذِينَ يَخَافُونَ</div>

**What the Phase 2A audit flagged** (from the register; this is not an assessment of the text)

- The challenge shows its own, shorter selection, not the stored verse text.

**Existing translations** (shown for context; not under review here)

| | Text | Source |
|---|---|---|
| English | Two men from those who feared [Allah] said… | `quranChallenge.translation`, lesson 3.3 |
| Malay | Dua orang lelaki daripada kalangan mereka yang takut (kepada Allah) berkata… | Malay package, lesson 3.3 quranChallenge · `translations/lessons-part3-ms.json:476` |
| Source label (verse store) | From Mutammimat al-Ajurrumiyyah (p. 75) | |

**Verification checklist**

- [x] Arabic wording checked against printed Mushaf
- [x] Harakat and diacritics checked *(owner-confirmed as part of the manual review; no independent, separate harakat-level audit)*
- [x] Beginning and ending of the displayed passage checked
- [x] Complete ayah / partial passage designation checked
- [x] Surah and ayah reference checked
- [x] Reviewer decision recorded

**Reviewer decision:** `VERIFIED — NO CHANGE` *(owner, 2026-12-07; was PENDING REVIEW)*

| Field | Entry |
|---|---|
| Complete ayah or partial passage (per the Mushaf) | Intentionally partial excerpt (classified by Claude from the ayah's extent; owner spot-check recommended) |
| Correction details (word / letter / diacritic / start–end / reference, with the Mushaf reading) | None |
| Notes | Wording and reference verified by the owner. No correction. Still open: verse store has an earlier duplicate entry (not displayed, not reviewed) — B-4. |
| Reviewer · date | Content owner · 2026-12-07 |

---

## B2-P1-04 · Al-Ma'idah (5) · 5:23

| | |
|---|---|
| Surah | 5 · Al-Ma'idah · <span dir="rtl" lang="ar">المائدة</span> |
| Ayah reference | **5:23** |
| Where it appears | Part 4 · Lesson 4.2 “The Doer (Fa'il)” (#/lesson/ism-murab/02) · **challenge** |
| Displayed from | quranChallenge.arabic (lesson 4.2) |
| Lesson field line | [`js/lessonContent.js:4408`](../js/lessonContent.js#L4408) |
| Verse store, runtime copy | [`js/quranData.js:335`](../js/quranData.js#L335) (verse.arabic on line 339) |
| Earlier duplicate copy (not displayed) | `js/quranData.js:197`: see the block below (B-4, not in scope) |
| Phase 2A register row | `4.2:challenge:5:23` · `MISMATCH_REQUIRES_REVIEW` · text group T021 |
| Complete or partial (existing source records) | differs from stored text — extent unknown |
| Same text as | — (text X04) |

**Displayed Arabic (Read view), exactly as in the app**

<div dir="rtl" lang="ar" style="font-family:'Amiri','Scheherazade New','KFGQPC Uthmanic Script HAFS','Traditional Arabic','Noto Naskh Arabic',serif;font-size:1.75em;line-height:2.4;padding:0.4em 0.8em;border-right:4px solid #b8963e;">قَالَ رَجُلَانِ</div>

*For information only. The earlier duplicate copy in `js/quranData.js` is never shown:*

<div dir="rtl" lang="ar" style="font-family:'Amiri','Scheherazade New','Traditional Arabic','Noto Naskh Arabic',serif;font-size:1.25em;line-height:2;">قَالَ رَجُلَانِ مِنَ الَّذِينَ يَخَافُونَ</div>

**What the Phase 2A audit flagged** (from the register; this is not an assessment of the text)

- The challenge shows its own, shorter selection, not the stored verse text.

**Existing translations** (shown for context; not under review here)

| | Text | Source |
|---|---|---|
| English | Two men said… | `quranChallenge.translation`, lesson 4.2 |
| Malay | Dua orang lelaki berkata… | Malay package, lesson 4.2 quranChallenge · `translations/lessons-part4-ms.json:264` |
| Source label (verse store) | From Mutammimat al-Ajurrumiyyah (p. 75) | |

**Verification checklist**

- [x] Arabic wording checked against printed Mushaf
- [x] Harakat and diacritics checked *(owner-confirmed as part of the manual review; no independent, separate harakat-level audit)*
- [x] Beginning and ending of the displayed passage checked
- [x] Complete ayah / partial passage designation checked
- [x] Surah and ayah reference checked
- [x] Reviewer decision recorded

**Reviewer decision:** `VERIFIED — NO CHANGE` *(owner, 2026-12-07; was PENDING REVIEW)*

| Field | Entry |
|---|---|
| Complete ayah or partial passage (per the Mushaf) | Intentionally partial excerpt (classified by Claude from the ayah's extent; owner spot-check recommended) |
| Correction details (word / letter / diacritic / start–end / reference, with the Mushaf reading) | None |
| Notes | Wording and reference verified by the owner. No correction. Still open: verse store has an earlier duplicate entry (not displayed, not reviewed) — B-4. |
| Reviewer · date | Content owner · 2026-12-07 |

---

## B2-P1-05 · Al-A'raf (7) · 7:149

| | |
|---|---|
| Surah | 7 · Al-A'raf · <span dir="rtl" lang="ar">الأعراف</span> |
| Ayah reference | **7:149** |
| Where it appears | Part 4 · Lesson 4.3 “The Substitute Doer” (#/lesson/ism-murab/03) · **challenge** |
| Displayed from | quranChallenge.arabic (lesson 4.3) |
| Lesson field line | [`js/lessonContent.js:4574`](../js/lessonContent.js#L4574) |
| Verse store, runtime copy | [`js/quranData.js:403`](../js/quranData.js#L403) (verse.arabic on line 407) |
| Phase 2A register row | `4.3:challenge:7:149` · `MISMATCH_REQUIRES_REVIEW` · text group T023 |
| Complete or partial (existing source records) | differs from stored text — extent unknown |
| Same text as | — (text X05) |

**Displayed Arabic (Read view), exactly as in the app**

<div dir="rtl" lang="ar" style="font-family:'Amiri','Scheherazade New','KFGQPC Uthmanic Script HAFS','Traditional Arabic','Noto Naskh Arabic',serif;font-size:1.75em;line-height:2.4;padding:0.4em 0.8em;border-right:4px solid #b8963e;">وَلَمَّا سُقِطَ فِي أَيْدِيهِمْ</div>

**What the Phase 2A audit flagged** (from the register; this is not an assessment of the text)

- The challenge shows its own, shorter selection, not the stored verse text.

**Existing translations** (shown for context; not under review here)

| | Text | Source |
|---|---|---|
| English | And when regret overcame them… | `quranChallenge.translation`, lesson 4.3 |
| Malay | Dan apabila penyesalan menguasai mereka… | Malay package, lesson 4.3 quranChallenge · `translations/lessons-part4-ms.json:427` |
| Source label (verse store) | QURRA supplementary example | |

**Verification checklist**

- [x] Arabic wording checked against printed Mushaf
- [x] Harakat and diacritics checked *(owner-confirmed as part of the manual review; no independent, separate harakat-level audit)*
- [x] Beginning and ending of the displayed passage checked
- [x] Complete ayah / partial passage designation checked
- [x] Surah and ayah reference checked
- [x] Reviewer decision recorded

**Reviewer decision:** `VERIFIED — NO CHANGE` *(owner, 2026-12-07; was PENDING REVIEW)*

| Field | Entry |
|---|---|
| Complete ayah or partial passage (per the Mushaf) | Intentionally partial excerpt (classified by Claude from the ayah's extent; owner spot-check recommended) |
| Correction details (word / letter / diacritic / start–end / reference, with the Mushaf reading) | None |
| Notes | Wording and reference verified by the owner. No correction. |
| Reviewer · date | Content owner · 2026-12-07 |

---

## B2-P1-06 · Al-Baqarah (2) · 2:207

| | |
|---|---|
| Surah | 2 · Al-Baqarah · <span dir="rtl" lang="ar">البقرة</span> |
| Ayah reference | **2:207** |
| Where it appears | Part 4 · Lesson 4.10 “Causative & Comitative Objects” (#/lesson/ism-murab/10) · **challenge** |
| Displayed from | quranChallenge.arabic (lesson 4.10) |
| Lesson field line | [`js/lessonContent.js:5583`](../js/lessonContent.js#L5583) |
| Verse store, runtime copy | [`js/quranData.js:505`](../js/quranData.js#L505) (verse.arabic on line 509) |
| Phase 2A register row | `4.10:challenge:2:207` · `MISMATCH_REQUIRES_REVIEW` · text group T030 |
| Complete or partial (existing source records) | differs from stored text — extent unknown |
| Same text as | — (text X06) |

**Displayed Arabic (Read view), exactly as in the app**

<div dir="rtl" lang="ar" style="font-family:'Amiri','Scheherazade New','KFGQPC Uthmanic Script HAFS','Traditional Arabic','Noto Naskh Arabic',serif;font-size:1.75em;line-height:2.4;padding:0.4em 0.8em;border-right:4px solid #b8963e;">ابْتِغَاءَ مَرْضَاتِ اللَّهِ</div>

**What the Phase 2A audit flagged** (from the register; this is not an assessment of the text)

- The challenge shows its own, shorter selection, not the stored verse text.

**Existing translations** (shown for context; not under review here)

| | Text | Source |
|---|---|---|
| English | …seeking the pleasure of Allah. | `quranChallenge.translation`, lesson 4.10 |
| Malay | …kerana mencari keredaan Allah. | Malay package, lesson 4.10 quranChallenge · `translations/lessons-part4-ms.json:1272` |
| Source label (verse store) | QURRA supplementary example | |

**Verification checklist**

- [x] Arabic wording checked against printed Mushaf
- [x] Harakat and diacritics checked *(owner-confirmed as part of the manual review; no independent, separate harakat-level audit)*
- [x] Beginning and ending of the displayed passage checked
- [x] Complete ayah / partial passage designation checked
- [x] Surah and ayah reference checked
- [x] Reviewer decision recorded

**Reviewer decision:** `VERIFIED — NO CHANGE` *(owner, 2026-12-07; was PENDING REVIEW)*

| Field | Entry |
|---|---|
| Complete ayah or partial passage (per the Mushaf) | Intentionally partial excerpt (classified by Claude from the ayah's extent; owner spot-check recommended) |
| Correction details (word / letter / diacritic / start–end / reference, with the Mushaf reading) | None |
| Notes | Wording and reference verified by the owner. No correction. |
| Reviewer · date | Content owner · 2026-12-07 |

---

## B2-P1-07 · Luqman (31) · 31:13

| | |
|---|---|
| Surah | 31 · Luqman · <span dir="rtl" lang="ar">لقمان</span> |
| Ayah reference | **31:13** |
| Where it appears | Part 4 · Lesson 4.11 “The Called-To Noun (Munada)” (#/lesson/ism-murab/11) · **explanatory example** |
| Displayed from | verse store, runtime copy of 31:13 (shown through lesson 4.11 quranExample) |
| Lesson field line | [`js/lessonContent.js:5669`](../js/lessonContent.js#L5669) |
| Verse store, runtime copy | [`js/quranData.js:529`](../js/quranData.js#L529) (verse.arabic on line 533) |
| Phase 2A register row | `4.11:example:31:13` · `MISMATCH_REQUIRES_REVIEW` · text group T031 + T032 |
| Complete or partial (existing source records) | not stated in data; Explore view shows a shorter excerpt |
| Same text as | B2-P1-08 (text X07) |

**Displayed Arabic (Read view), exactly as in the app**

<div dir="rtl" lang="ar" style="font-family:'Amiri','Scheherazade New','KFGQPC Uthmanic Script HAFS','Traditional Arabic','Noto Naskh Arabic',serif;font-size:1.75em;line-height:2.4;padding:0.4em 0.8em;border-right:4px solid #b8963e;">وَإِذْ قَالَ لُقْمَانُ لِابْنِهِ وَهُوَ يَعِظُهُ يَا بُنَيَّ لَا تُشْرِكْ بِاللَّهِ</div>

**Explore / word-tap view shows fewer words** (from the verse's word list)

<div dir="rtl" lang="ar" style="font-family:'Amiri','Scheherazade New','KFGQPC Uthmanic Script HAFS','Traditional Arabic','Noto Naskh Arabic',serif;font-size:1.45em;line-height:2.4;padding:0.4em 0.8em;border-right:4px solid #b8963e;">يَا بُنَيَّ لَا تُشْرِكْ بِاللَّهِ</div>

**What the Phase 2A audit flagged** (from the register; this is not an assessment of the text)

- The Read view and the Explore/word-tap view show different lengths of text (both are shown above).

**Existing translations** (shown for context; not under review here)

| | Text | Source |
|---|---|---|
| English | And [mention] when Luqman said to his son while he was advising him, "O my son, do not associate [anything] with Allah…" | verse store `js/quranData.js:529` |
| Malay | Dan (ingatlah) ketika Luqman berkata kepada anaknya, sewaktu dia menasihatinya, "Wahai anakku, janganlah engkau mempersekutukan (sesuatu) dengan Allah…" | derived at runtime from the Malay package (4.11 quranExample) · `translations/lessons-part4-ms.json:1340` |
| Source label (verse store) | From Mutammimat al-Ajurrumiyyah (p. 145) | |

**Verification checklist**

- [x] Arabic wording checked against printed Mushaf
- [x] Harakat and diacritics checked *(owner-confirmed as part of the manual review; no independent, separate harakat-level audit)*
- [x] Beginning and ending of the displayed passage checked
- [x] Complete ayah / partial passage designation checked
- [x] Surah and ayah reference checked
- [x] Reviewer decision recorded

**Reviewer decision:** `VERIFIED — NO CHANGE` *(owner, 2026-12-07; was PENDING REVIEW)*

| Field | Entry |
|---|---|
| Complete ayah or partial passage (per the Mushaf) | Intentionally partial excerpt (classified by Claude from the ayah's extent; owner spot-check recommended) |
| Correction details (word / letter / diacritic / start–end / reference, with the Mushaf reading) | None |
| Notes | Wording and reference verified by the owner. No correction. Still open: Explore view shows a shorter excerpt (T032) than the Read view (T031) — display consistency, not a wording error. |
| Reviewer · date | Content owner · 2026-12-07 |

---

## B2-P1-08 · Luqman (31) · 31:13

| | |
|---|---|
| Surah | 31 · Luqman · <span dir="rtl" lang="ar">لقمان</span> |
| Ayah reference | **31:13** |
| Where it appears | Part 4 · Lesson 4.11 “The Called-To Noun (Munada)” (#/lesson/ism-murab/11) · **notice (word-tap)** |
| Displayed from | verse store, runtime copy of 31:13 (shown through lesson 4.11 noticeInteraction) |
| Lesson field line | [`js/lessonContent.js:5680`](../js/lessonContent.js#L5680) |
| Verse store, runtime copy | [`js/quranData.js:529`](../js/quranData.js#L529) (verse.arabic on line 533) |
| Phase 2A register row | `4.11:notice:31:13` · `MISMATCH_REQUIRES_REVIEW` · text group T031 + T032 |
| Complete or partial (existing source records) | not stated in data; Explore view shows a shorter excerpt |
| Same text as | B2-P1-07 (text X07) |

**Displayed Arabic (Read view), exactly as in the app**

<div dir="rtl" lang="ar" style="font-family:'Amiri','Scheherazade New','KFGQPC Uthmanic Script HAFS','Traditional Arabic','Noto Naskh Arabic',serif;font-size:1.75em;line-height:2.4;padding:0.4em 0.8em;border-right:4px solid #b8963e;">وَإِذْ قَالَ لُقْمَانُ لِابْنِهِ وَهُوَ يَعِظُهُ يَا بُنَيَّ لَا تُشْرِكْ بِاللَّهِ</div>

**Explore / word-tap view shows fewer words** (from the verse's word list)

<div dir="rtl" lang="ar" style="font-family:'Amiri','Scheherazade New','KFGQPC Uthmanic Script HAFS','Traditional Arabic','Noto Naskh Arabic',serif;font-size:1.45em;line-height:2.4;padding:0.4em 0.8em;border-right:4px solid #b8963e;">يَا بُنَيَّ لَا تُشْرِكْ بِاللَّهِ</div>

**What the Phase 2A audit flagged** (from the register; this is not an assessment of the text)

- The Read view and the Explore/word-tap view show different lengths of text (both are shown above).

**Existing translations** (shown for context; not under review here)

| | Text | Source |
|---|---|---|
| English | And [mention] when Luqman said to his son while he was advising him, "O my son, do not associate [anything] with Allah…" | verse store `js/quranData.js:529` |
| Malay | Dan (ingatlah) ketika Luqman berkata kepada anaknya, sewaktu dia menasihatinya, "Wahai anakku, janganlah engkau mempersekutukan (sesuatu) dengan Allah…" | derived at runtime from the Malay package (4.11 quranExample) · `translations/lessons-part4-ms.json:1340` |
| Source label (verse store) | From Mutammimat al-Ajurrumiyyah (p. 145) | |

**Verification checklist**

- [x] Arabic wording checked against printed Mushaf
- [x] Harakat and diacritics checked *(owner-confirmed as part of the manual review; no independent, separate harakat-level audit)*
- [x] Beginning and ending of the displayed passage checked
- [x] Complete ayah / partial passage designation checked
- [x] Surah and ayah reference checked
- [x] Reviewer decision recorded

**Reviewer decision:** `VERIFIED — NO CHANGE` *(owner, 2026-12-07; was PENDING REVIEW)*

| Field | Entry |
|---|---|
| Complete ayah or partial passage (per the Mushaf) | Intentionally partial excerpt (classified by Claude from the ayah's extent; owner spot-check recommended) |
| Correction details (word / letter / diacritic / start–end / reference, with the Mushaf reading) | None |
| Notes | Wording and reference verified by the owner. No correction. Still open: Explore view shows a shorter excerpt (T032) than the Read view (T031) — display consistency, not a wording error. |
| Reviewer · date | Content owner · 2026-12-07 |

---

## B2-P1-09 · Luqman (31) · 31:13

| | |
|---|---|
| Surah | 31 · Luqman · <span dir="rtl" lang="ar">لقمان</span> |
| Ayah reference | **31:13** |
| Where it appears | Part 4 · Lesson 4.11 “The Called-To Noun (Munada)” (#/lesson/ism-murab/11) · **challenge** |
| Displayed from | quranChallenge.arabic (lesson 4.11) |
| Lesson field line | [`js/lessonContent.js:5726`](../js/lessonContent.js#L5726) |
| Verse store, runtime copy | [`js/quranData.js:529`](../js/quranData.js#L529) (verse.arabic on line 533) |
| Phase 2A register row | `4.11:challenge:31:13` · `MISMATCH_REQUIRES_REVIEW` · text group T033 |
| Complete or partial (existing source records) | differs from stored text — extent unknown |
| Same text as | — (text X08) |

**Displayed Arabic (Read view), exactly as in the app**

<div dir="rtl" lang="ar" style="font-family:'Amiri','Scheherazade New','KFGQPC Uthmanic Script HAFS','Traditional Arabic','Noto Naskh Arabic',serif;font-size:1.75em;line-height:2.4;padding:0.4em 0.8em;border-right:4px solid #b8963e;">يَا بُنَيَّ</div>

**What the Phase 2A audit flagged** (from the register; this is not an assessment of the text)

- The challenge shows its own, shorter selection, not the stored verse text.

**Existing translations** (shown for context; not under review here)

| | Text | Source |
|---|---|---|
| English | O my son… | `quranChallenge.translation`, lesson 4.11 |
| Malay | Wahai anakku… | Malay package, lesson 4.11 quranChallenge · `translations/lessons-part4-ms.json:1392` |
| Source label (verse store) | From Mutammimat al-Ajurrumiyyah (p. 145) | |

**Verification checklist**

- [x] Arabic wording checked against printed Mushaf
- [x] Harakat and diacritics checked *(owner-confirmed as part of the manual review; no independent, separate harakat-level audit)*
- [x] Beginning and ending of the displayed passage checked
- [x] Complete ayah / partial passage designation checked
- [x] Surah and ayah reference checked
- [x] Reviewer decision recorded

**Reviewer decision:** `VERIFIED — NO CHANGE` *(owner, 2026-12-07; was PENDING REVIEW)*

| Field | Entry |
|---|---|
| Complete ayah or partial passage (per the Mushaf) | Intentionally partial excerpt (classified by Claude from the ayah's extent; owner spot-check recommended) |
| Correction details (word / letter / diacritic / start–end / reference, with the Mushaf reading) | None |
| Notes | Wording and reference verified by the owner. No correction. |
| Reviewer · date | Content owner · 2026-12-07 |

---

## B2-P1-10 · Al-Qasas (28) · 28:21

| | |
|---|---|
| Surah | 28 · Al-Qasas · <span dir="rtl" lang="ar">القصص</span> |
| Ayah reference | **28:21** |
| Where it appears | Part 4 · Lesson 4.12 “The Circumstantial State (Hal)” (#/lesson/ism-murab/12) · **challenge** |
| Displayed from | quranChallenge.arabic (lesson 4.12) |
| Lesson field line | [`js/lessonContent.js:5869`](../js/lessonContent.js#L5869) |
| Verse store, runtime copy | [`js/quranData.js:548`](../js/quranData.js#L548) (verse.arabic on line 552) |
| Phase 2A register row | `4.12:challenge:28:21` · `MISMATCH_REQUIRES_REVIEW` · text group T035 |
| Complete or partial (existing source records) | differs from stored text — extent unknown |
| Same text as | — (text X09) |

**Displayed Arabic (Read view), exactly as in the app**

<div dir="rtl" lang="ar" style="font-family:'Amiri','Scheherazade New','KFGQPC Uthmanic Script HAFS','Traditional Arabic','Noto Naskh Arabic',serif;font-size:1.75em;line-height:2.4;padding:0.4em 0.8em;border-right:4px solid #b8963e;">فَخَرَجَ مِنْهَا خَائِفًا</div>

**What the Phase 2A audit flagged** (from the register; this is not an assessment of the text)

- The challenge shows its own, shorter selection, not the stored verse text.

**Existing translations** (shown for context; not under review here)

| | Text | Source |
|---|---|---|
| English | So he left it, fearful… | `quranChallenge.translation`, lesson 4.12 |
| Malay | Maka dia keluar daripadanya dalam keadaan takut… | Malay package, lesson 4.12 quranChallenge · `translations/lessons-part4-ms.json:1512` |
| Source label (verse store) | From Mutammimat al-Ajurrumiyyah (p. 156) | |

**Verification checklist**

- [x] Arabic wording checked against printed Mushaf
- [x] Harakat and diacritics checked *(owner-confirmed as part of the manual review; no independent, separate harakat-level audit)*
- [x] Beginning and ending of the displayed passage checked
- [x] Complete ayah / partial passage designation checked
- [x] Surah and ayah reference checked
- [x] Reviewer decision recorded

**Reviewer decision:** `VERIFIED — NO CHANGE` *(owner, 2026-12-07; was PENDING REVIEW)*

| Field | Entry |
|---|---|
| Complete ayah or partial passage (per the Mushaf) | Intentionally partial excerpt (classified by Claude from the ayah's extent; owner spot-check recommended) |
| Correction details (word / letter / diacritic / start–end / reference, with the Mushaf reading) | None |
| Notes | Wording and reference verified by the owner. No correction. |
| Reviewer · date | Content owner · 2026-12-07 |

---

## B2-P1-11 · Taha (20) · 20:91

| | |
|---|---|
| Surah | 20 · Taha · <span dir="rtl" lang="ar">طه</span> |
| Ayah reference | **20:91** |
| Where it appears | Part 6 · Lesson 6.3 “Kana's Conditional Sisters” (#/lesson/nawasikh/03) · **notice (choice)** |
| Displayed from | noticeInteraction.promptAr (lesson 6.3) |
| Lesson field line | [`js/lessonContent.js:8433`](../js/lessonContent.js#L8433) |
| Verse store, runtime copy | [`js/quranData.js:895`](../js/quranData.js#L895) (verse.arabic on line 897) |
| Earlier duplicate copy (not displayed) | `js/quranData.js:747`: see the block below (B-4, not in scope) |
| Phase 2A register row | `6.3:notice:20:91` · `UNVERIFIED` · text group T046 |
| Complete or partial (existing source records) | partial — excerpt of the stored text, no label |
| Same text as | — (text X10) |

**Displayed Arabic (Read view), exactly as in the app**

<div dir="rtl" lang="ar" style="font-family:'Amiri','Scheherazade New','KFGQPC Uthmanic Script HAFS','Traditional Arabic','Noto Naskh Arabic',serif;font-size:1.75em;line-height:2.4;padding:0.4em 0.8em;border-right:4px solid #b8963e;">لَن نَّبْرَحَ عَلَيْهِ عَاكِفِينَ</div>

*For information only. The earlier duplicate copy in `js/quranData.js` is never shown:*

<div dir="rtl" lang="ar" style="font-family:'Amiri','Scheherazade New','Traditional Arabic','Noto Naskh Arabic',serif;font-size:1.25em;line-height:2;">لَن نَّبْرَحَ عَلَيْهِ عَاكِفِينَ</div>

*On screen with it:* label "Ta-Ha 20:91". The question shown is:

<div dir="rtl" lang="ar" style="font-family:'Amiri','Scheherazade New','Traditional Arabic','Noto Naskh Arabic',serif;font-size:1.25em;line-height:2;">ما الشرط الذي سمح لـ«نَبْرَحَ» بالعمل عمل كان هنا؟</div>

**What the Phase 2A audit flagged** (from the register; this is not an assessment of the text)

- A short excerpt is shown, and the screen does not say that it is partial.

**Existing translations** (shown for context; not under review here)

| | Text | Source |
|---|---|---|
| English | (none displayed — a choice notice shows only the Arabic) | — |
| Malay | (none displayed) | — |
| Source label (verse store) | From Mutammimat al-Ajurrumiyyah (p. 183) | |

**Verification checklist**

- [x] Arabic wording checked against printed Mushaf
- [x] Harakat and diacritics checked *(owner-confirmed as part of the manual review; no independent, separate harakat-level audit)*
- [x] Beginning and ending of the displayed passage checked
- [x] Complete ayah / partial passage designation checked
- [x] Surah and ayah reference checked
- [x] Reviewer decision recorded

**Reviewer decision:** `VERIFIED — NO CHANGE` *(owner, 2026-12-07; was PENDING REVIEW)*

| Field | Entry |
|---|---|
| Complete ayah or partial passage (per the Mushaf) | Intentionally partial excerpt (classified by Claude from the ayah's extent; owner spot-check recommended) |
| Correction details (word / letter / diacritic / start–end / reference, with the Mushaf reading) | None |
| Notes | Wording and reference verified by the owner. No correction. Still open: verse store has an earlier duplicate entry (not displayed, not reviewed) — B-4. |
| Reviewer · date | Content owner · 2026-12-07 |

---

## B2-P1-12 · Taha (20) · 20:91

| | |
|---|---|
| Surah | 20 · Taha · <span dir="rtl" lang="ar">طه</span> |
| Ayah reference | **20:91** |
| Where it appears | Part 7 · Lesson 7.3 “Nasb of the Mudari'” (#/lesson/fil-murab/03) · **explanatory example** |
| Displayed from | verse store, runtime copy of 20:91 (shown through lesson 7.3 quranExample) |
| Lesson field line | [`js/lessonContent.js:9874`](../js/lessonContent.js#L9874) |
| Verse store, runtime copy | [`js/quranData.js:895`](../js/quranData.js#L895) (verse.arabic on line 897) |
| Earlier duplicate copy (not displayed) | `js/quranData.js:747`: see the block below (B-4, not in scope) |
| Phase 2A register row | `7.3:example:20:91` · `MISMATCH_REQUIRES_REVIEW` · text group T056 + T057 |
| Complete or partial (existing source records) | not stated in data; Explore view shows a shorter excerpt |
| Same text as | B2-P1-13, B2-P1-19, B2-P1-20 (text X11) |

**Displayed Arabic (Read view), exactly as in the app**

<div dir="rtl" lang="ar" style="font-family:'Amiri','Scheherazade New','KFGQPC Uthmanic Script HAFS','Traditional Arabic','Noto Naskh Arabic',serif;font-size:1.75em;line-height:2.4;padding:0.4em 0.8em;border-right:4px solid #b8963e;">قَالُوا لَن نَّبْرَحَ عَلَيْهِ عَاكِفِينَ حَتَّىٰ يَرْجِعَ إِلَيْنَا مُوسَىٰ</div>

**Explore / word-tap view shows fewer words** (from the verse's word list)

<div dir="rtl" lang="ar" style="font-family:'Amiri','Scheherazade New','KFGQPC Uthmanic Script HAFS','Traditional Arabic','Noto Naskh Arabic',serif;font-size:1.45em;line-height:2.4;padding:0.4em 0.8em;border-right:4px solid #b8963e;">قَالُوا لَن نَّبْرَحَ عَلَيْهِ عَاكِفِينَ</div>

*For information only. The earlier duplicate copy in `js/quranData.js` is never shown:*

<div dir="rtl" lang="ar" style="font-family:'Amiri','Scheherazade New','Traditional Arabic','Noto Naskh Arabic',serif;font-size:1.25em;line-height:2;">لَن نَّبْرَحَ عَلَيْهِ عَاكِفِينَ</div>

**What the Phase 2A audit flagged** (from the register; this is not an assessment of the text)

- The lesson has its own Arabic field that differs from what is displayed. The display comes from the verse store.
- The Read view and the Explore/word-tap view show different lengths of text (both are shown above).

**Existing translations** (shown for context; not under review here)

| | Text | Source |
|---|---|---|
| English | They said, "We will never cease being devoted to it, until Moses returns to us." | verse store `js/quranData.js:895` |
| Malay | Mereka berkata, "Kami tidak akan berhenti setia menyembahnya." | derived at runtime from the Malay package (7.3 quranExample) · `translations/lessons-part7-ms.json:376` |
| Source label (verse store) | From Mutammimat al-Ajurrumiyyah (p. 183) | |

**Verification checklist**

- [x] Arabic wording checked against printed Mushaf
- [x] Harakat and diacritics checked *(owner-confirmed as part of the manual review; no independent, separate harakat-level audit)*
- [x] Beginning and ending of the displayed passage checked
- [x] Complete ayah / partial passage designation checked
- [x] Surah and ayah reference checked
- [x] Reviewer decision recorded

**Reviewer decision:** `VERIFIED — NO CHANGE` *(owner, 2026-12-07; was PENDING REVIEW)*

| Field | Entry |
|---|---|
| Complete ayah or partial passage (per the Mushaf) | Complete ayah (classified by Claude from the ayah's extent; owner spot-check recommended) |
| Correction details (word / letter / diacritic / start–end / reference, with the Mushaf reading) | None |
| Notes | Wording and reference verified by the owner. No correction. Still open: Explore view shows a shorter excerpt (T057) than the Read view (T056) — display consistency, not a wording error; the lesson's own Arabic field (not displayed) differs from the displayed text — not reviewed, as it is not shown; verse store has an earlier duplicate entry (not displayed, not reviewed) — B-4. |
| Reviewer · date | Content owner · 2026-12-07 |

---

## B2-P1-13 · Taha (20) · 20:91

| | |
|---|---|
| Surah | 20 · Taha · <span dir="rtl" lang="ar">طه</span> |
| Ayah reference | **20:91** |
| Where it appears | Part 7 · Lesson 7.3 “Nasb of the Mudari'” (#/lesson/fil-murab/03) · **notice (word-tap)** |
| Displayed from | verse store, runtime copy of 20:91 (shown through lesson 7.3 noticeInteraction) |
| Lesson field line | [`js/lessonContent.js:9885`](../js/lessonContent.js#L9885) |
| Verse store, runtime copy | [`js/quranData.js:895`](../js/quranData.js#L895) (verse.arabic on line 897) |
| Earlier duplicate copy (not displayed) | `js/quranData.js:747`: see the block below (B-4, not in scope) |
| Phase 2A register row | `7.3:notice:20:91` · `MISMATCH_REQUIRES_REVIEW` · text group T056 + T057 |
| Complete or partial (existing source records) | not stated in data; Explore view shows a shorter excerpt |
| Same text as | B2-P1-12, B2-P1-19, B2-P1-20 (text X11) |

**Displayed Arabic (Read view), exactly as in the app**

<div dir="rtl" lang="ar" style="font-family:'Amiri','Scheherazade New','KFGQPC Uthmanic Script HAFS','Traditional Arabic','Noto Naskh Arabic',serif;font-size:1.75em;line-height:2.4;padding:0.4em 0.8em;border-right:4px solid #b8963e;">قَالُوا لَن نَّبْرَحَ عَلَيْهِ عَاكِفِينَ حَتَّىٰ يَرْجِعَ إِلَيْنَا مُوسَىٰ</div>

**Explore / word-tap view shows fewer words** (from the verse's word list)

<div dir="rtl" lang="ar" style="font-family:'Amiri','Scheherazade New','KFGQPC Uthmanic Script HAFS','Traditional Arabic','Noto Naskh Arabic',serif;font-size:1.45em;line-height:2.4;padding:0.4em 0.8em;border-right:4px solid #b8963e;">قَالُوا لَن نَّبْرَحَ عَلَيْهِ عَاكِفِينَ</div>

*For information only. The earlier duplicate copy in `js/quranData.js` is never shown:*

<div dir="rtl" lang="ar" style="font-family:'Amiri','Scheherazade New','Traditional Arabic','Noto Naskh Arabic',serif;font-size:1.25em;line-height:2;">لَن نَّبْرَحَ عَلَيْهِ عَاكِفِينَ</div>

**What the Phase 2A audit flagged** (from the register; this is not an assessment of the text)

- The Read view and the Explore/word-tap view show different lengths of text (both are shown above).

**Existing translations** (shown for context; not under review here)

| | Text | Source |
|---|---|---|
| English | They said, "We will never cease being devoted to it, until Moses returns to us." | verse store `js/quranData.js:895` |
| Malay | Mereka berkata, "Kami tidak akan berhenti setia menyembahnya." | derived at runtime from the Malay package (7.3 quranExample) · `translations/lessons-part7-ms.json:376` |
| Source label (verse store) | From Mutammimat al-Ajurrumiyyah (p. 183) | |

**Verification checklist**

- [x] Arabic wording checked against printed Mushaf
- [x] Harakat and diacritics checked *(owner-confirmed as part of the manual review; no independent, separate harakat-level audit)*
- [x] Beginning and ending of the displayed passage checked
- [x] Complete ayah / partial passage designation checked
- [x] Surah and ayah reference checked
- [x] Reviewer decision recorded

**Reviewer decision:** `VERIFIED — NO CHANGE` *(owner, 2026-12-07; was PENDING REVIEW)*

| Field | Entry |
|---|---|
| Complete ayah or partial passage (per the Mushaf) | Complete ayah (classified by Claude from the ayah's extent; owner spot-check recommended) |
| Correction details (word / letter / diacritic / start–end / reference, with the Mushaf reading) | None |
| Notes | Wording and reference verified by the owner. No correction. Still open: Explore view shows a shorter excerpt (T057) than the Read view (T056) — display consistency, not a wording error; verse store has an earlier duplicate entry (not displayed, not reviewed) — B-4. |
| Reviewer · date | Content owner · 2026-12-07 |

---

## B2-P1-14 · An-Nisa (4) · 4:28

| | |
|---|---|
| Surah | 4 · An-Nisa · <span dir="rtl" lang="ar">النساء</span> |
| Ayah reference | **4:28** |
| Where it appears | Part 7 · Lesson 7.3 “Nasb of the Mudari'” (#/lesson/fil-murab/03) · **challenge** |
| Displayed from | quranChallenge.arabic (lesson 7.3) |
| Lesson field line | [`js/lessonContent.js:9948`](../js/lessonContent.js#L9948) |
| Verse store, runtime copy | [`js/quranData.js:975`](../js/quranData.js#L975) (verse.arabic on line 977) |
| Phase 2A register row | `7.3:challenge:4:28` · `MISMATCH_REQUIRES_REVIEW` · text group T058 |
| Complete or partial (existing source records) | differs from stored text — extent unknown |
| Same text as | B2-P1-17, B2-P1-21 (text X12) |

**Displayed Arabic (Read view), exactly as in the app**

<div dir="rtl" lang="ar" style="font-family:'Amiri','Scheherazade New','KFGQPC Uthmanic Script HAFS','Traditional Arabic','Noto Naskh Arabic',serif;font-size:1.75em;line-height:2.4;padding:0.4em 0.8em;border-right:4px solid #b8963e;">يُرِيدُ اللَّهُ أَن يُخَفِّفَ عَنكُمْ</div>

**What the Phase 2A audit flagged** (from the register; this is not an assessment of the text)

- The challenge shows its own, shorter selection, not the stored verse text.

**Existing translations** (shown for context; not under review here)

| | Text | Source |
|---|---|---|
| English | Allah wants to lighten for you [your difficulties]. | `quranChallenge.translation`, lesson 7.3 |
| Malay | Allah mahu meringankan (bebanan) untuk kamu. | Malay package, lesson 7.3 quranChallenge · `translations/lessons-part7-ms.json:452` |
| Source label (verse store) | From Mutammimat al-Ajurrumiyyah (p. 183) | |

**Verification checklist**

- [x] Arabic wording checked against printed Mushaf
- [x] Harakat and diacritics checked *(owner-confirmed as part of the manual review; no independent, separate harakat-level audit)*
- [x] Beginning and ending of the displayed passage checked
- [x] Complete ayah / partial passage designation checked
- [x] Surah and ayah reference checked
- [x] Reviewer decision recorded

**Reviewer decision:** `VERIFIED — NO CHANGE` *(owner, 2026-12-07; was PENDING REVIEW)*

| Field | Entry |
|---|---|
| Complete ayah or partial passage (per the Mushaf) | Intentionally partial excerpt (classified by Claude from the ayah's extent; owner spot-check recommended) |
| Correction details (word / letter / diacritic / start–end / reference, with the Mushaf reading) | None |
| Notes | Wording and reference verified by the owner. No correction. |
| Reviewer · date | Content owner · 2026-12-07 |

---

## B2-P1-15 · An-Nisa (4) · 4:133

| | |
|---|---|
| Surah | 4 · An-Nisa · <span dir="rtl" lang="ar">النساء</span> |
| Ayah reference | **4:133** |
| Where it appears | Part 7 · Lesson 7.5 “Jazm of the Mudari': the Conditional Jawazim” (#/lesson/fil-murab/05) · **explanatory example** |
| Displayed from | verse store, runtime copy of 4:133 (shown through lesson 7.5 quranExample) |
| Lesson field line | [`js/lessonContent.js:10252`](../js/lessonContent.js#L10252) |
| Verse store, runtime copy | [`js/quranData.js:920`](../js/quranData.js#L920) (verse.arabic on line 922) |
| Phase 2A register row | `7.5:example:4:133` · `MISMATCH_REQUIRES_REVIEW` · text group T061 + T062 |
| Complete or partial (existing source records) | not stated in data; Explore view shows a shorter excerpt |
| Same text as | B2-P1-16 (text X13) |

**Displayed Arabic (Read view), exactly as in the app**

<div dir="rtl" lang="ar" style="font-family:'Amiri','Scheherazade New','KFGQPC Uthmanic Script HAFS','Traditional Arabic','Noto Naskh Arabic',serif;font-size:1.75em;line-height:2.4;padding:0.4em 0.8em;border-right:4px solid #b8963e;">إِن يَشَأْ يُذْهِبْكُمْ أَيُّهَا النَّاسُ وَيَأْتِ بِآخَرِينَ</div>

**Explore / word-tap view shows fewer words** (from the verse's word list)

<div dir="rtl" lang="ar" style="font-family:'Amiri','Scheherazade New','KFGQPC Uthmanic Script HAFS','Traditional Arabic','Noto Naskh Arabic',serif;font-size:1.45em;line-height:2.4;padding:0.4em 0.8em;border-right:4px solid #b8963e;">إِن يَشَأْ يُذْهِبْكُمْ أَيُّهَا النَّاسُ</div>

**What the Phase 2A audit flagged** (from the register; this is not an assessment of the text)

- The lesson has its own Arabic field that differs from what is displayed. The display comes from the verse store.
- The Read view and the Explore/word-tap view show different lengths of text (both are shown above).

**Existing translations** (shown for context; not under review here)

| | Text | Source |
|---|---|---|
| English | If He wills, he can do away with you, O people, and bring others [in your place]. | verse store `js/quranData.js:920` |
| Malay | Jika Dia menghendaki, Dia boleh membinasakan kamu, wahai manusia. | derived at runtime from the Malay package (7.5 quranExample) · `translations/lessons-part7-ms.json:754` |
| Source label (verse store) | From Mutammimat al-Ajurrumiyyah (p. 193) | |

**Verification checklist**

- [x] Arabic wording checked against printed Mushaf
- [x] Harakat and diacritics checked *(owner-confirmed as part of the manual review; no independent, separate harakat-level audit)*
- [x] Beginning and ending of the displayed passage checked
- [x] Complete ayah / partial passage designation checked
- [x] Surah and ayah reference checked
- [x] Reviewer decision recorded

**Reviewer decision:** `VERIFIED — NO CHANGE` *(owner, 2026-12-07; was PENDING REVIEW)*

| Field | Entry |
|---|---|
| Complete ayah or partial passage (per the Mushaf) | Intentionally partial excerpt (classified by Claude from the ayah's extent; owner spot-check recommended) |
| Correction details (word / letter / diacritic / start–end / reference, with the Mushaf reading) | None |
| Notes | Wording and reference verified by the owner. No correction. Still open: Explore view shows a shorter excerpt (T062) than the Read view (T061) — display consistency, not a wording error; the lesson's own Arabic field (not displayed) differs from the displayed text — not reviewed, as it is not shown. |
| Reviewer · date | Content owner · 2026-12-07 |

---

## B2-P1-16 · An-Nisa (4) · 4:133

| | |
|---|---|
| Surah | 4 · An-Nisa · <span dir="rtl" lang="ar">النساء</span> |
| Ayah reference | **4:133** |
| Where it appears | Part 7 · Lesson 7.5 “Jazm of the Mudari': the Conditional Jawazim” (#/lesson/fil-murab/05) · **notice (word-tap)** |
| Displayed from | verse store, runtime copy of 4:133 (shown through lesson 7.5 noticeInteraction) |
| Lesson field line | [`js/lessonContent.js:10264`](../js/lessonContent.js#L10264) |
| Verse store, runtime copy | [`js/quranData.js:920`](../js/quranData.js#L920) (verse.arabic on line 922) |
| Phase 2A register row | `7.5:notice:4:133` · `MISMATCH_REQUIRES_REVIEW` · text group T061 + T062 |
| Complete or partial (existing source records) | not stated in data; Explore view shows a shorter excerpt |
| Same text as | B2-P1-15 (text X13) |

**Displayed Arabic (Read view), exactly as in the app**

<div dir="rtl" lang="ar" style="font-family:'Amiri','Scheherazade New','KFGQPC Uthmanic Script HAFS','Traditional Arabic','Noto Naskh Arabic',serif;font-size:1.75em;line-height:2.4;padding:0.4em 0.8em;border-right:4px solid #b8963e;">إِن يَشَأْ يُذْهِبْكُمْ أَيُّهَا النَّاسُ وَيَأْتِ بِآخَرِينَ</div>

**Explore / word-tap view shows fewer words** (from the verse's word list)

<div dir="rtl" lang="ar" style="font-family:'Amiri','Scheherazade New','KFGQPC Uthmanic Script HAFS','Traditional Arabic','Noto Naskh Arabic',serif;font-size:1.45em;line-height:2.4;padding:0.4em 0.8em;border-right:4px solid #b8963e;">إِن يَشَأْ يُذْهِبْكُمْ أَيُّهَا النَّاسُ</div>

**What the Phase 2A audit flagged** (from the register; this is not an assessment of the text)

- The Read view and the Explore/word-tap view show different lengths of text (both are shown above).

**Existing translations** (shown for context; not under review here)

| | Text | Source |
|---|---|---|
| English | If He wills, he can do away with you, O people, and bring others [in your place]. | verse store `js/quranData.js:920` |
| Malay | Jika Dia menghendaki, Dia boleh membinasakan kamu, wahai manusia. | derived at runtime from the Malay package (7.5 quranExample) · `translations/lessons-part7-ms.json:754` |
| Source label (verse store) | From Mutammimat al-Ajurrumiyyah (p. 193) | |

**Verification checklist**

- [x] Arabic wording checked against printed Mushaf
- [x] Harakat and diacritics checked *(owner-confirmed as part of the manual review; no independent, separate harakat-level audit)*
- [x] Beginning and ending of the displayed passage checked
- [x] Complete ayah / partial passage designation checked
- [x] Surah and ayah reference checked
- [x] Reviewer decision recorded

**Reviewer decision:** `VERIFIED — NO CHANGE` *(owner, 2026-12-07; was PENDING REVIEW)*

| Field | Entry |
|---|---|
| Complete ayah or partial passage (per the Mushaf) | Intentionally partial excerpt (classified by Claude from the ayah's extent; owner spot-check recommended) |
| Correction details (word / letter / diacritic / start–end / reference, with the Mushaf reading) | None |
| Notes | Wording and reference verified by the owner. No correction. Still open: Explore view shows a shorter excerpt (T062) than the Read view (T061) — display consistency, not a wording error. |
| Reviewer · date | Content owner · 2026-12-07 |

---

## B2-P1-17 · An-Nisa (4) · 4:28

| | |
|---|---|
| Surah | 4 · An-Nisa · <span dir="rtl" lang="ar">النساء</span> |
| Ayah reference | **4:28** |
| Where it appears | Part 8 · Lesson 8.3 “The Attached Pronoun” (#/lesson/asma-mabni/03) · **challenge** |
| Displayed from | quranChallenge.arabic (lesson 8.3) |
| Lesson field line | [`js/lessonContent.js:11176`](../js/lessonContent.js#L11176) |
| Verse store, runtime copy | [`js/quranData.js:975`](../js/quranData.js#L975) (verse.arabic on line 977) |
| Phase 2A register row | `8.3:challenge:4:28` · `MISMATCH_REQUIRES_REVIEW` · text group T058 |
| Complete or partial (existing source records) | differs from stored text — extent unknown |
| Same text as | B2-P1-14, B2-P1-21 (text X12) |

**Displayed Arabic (Read view), exactly as in the app**

<div dir="rtl" lang="ar" style="font-family:'Amiri','Scheherazade New','KFGQPC Uthmanic Script HAFS','Traditional Arabic','Noto Naskh Arabic',serif;font-size:1.75em;line-height:2.4;padding:0.4em 0.8em;border-right:4px solid #b8963e;">يُرِيدُ اللَّهُ أَن يُخَفِّفَ عَنكُمْ</div>

**What the Phase 2A audit flagged** (from the register; this is not an assessment of the text)

- The challenge shows its own, shorter selection, not the stored verse text.

**Existing translations** (shown for context; not under review here)

| | Text | Source |
|---|---|---|
| English | Allah wants to lighten for you [your difficulties]. | `quranChallenge.translation`, lesson 8.3 |
| Malay | Allah hendak meringankan (keadaan) kamu. | Malay package, lesson 8.3 quranChallenge · `translations/lessons-part8-ms.json:488` |
| Source label (verse store) | From Mutammimat al-Ajurrumiyyah (p. 183) | |

**Verification checklist**

- [x] Arabic wording checked against printed Mushaf
- [x] Harakat and diacritics checked *(owner-confirmed as part of the manual review; no independent, separate harakat-level audit)*
- [x] Beginning and ending of the displayed passage checked
- [x] Complete ayah / partial passage designation checked
- [x] Surah and ayah reference checked
- [x] Reviewer decision recorded

**Reviewer decision:** `VERIFIED — NO CHANGE` *(owner, 2026-12-07; was PENDING REVIEW)*

| Field | Entry |
|---|---|
| Complete ayah or partial passage (per the Mushaf) | Intentionally partial excerpt (classified by Claude from the ayah's extent; owner spot-check recommended) |
| Correction details (word / letter / diacritic / start–end / reference, with the Mushaf reading) | None |
| Notes | Wording and reference verified by the owner. No correction. |
| Reviewer · date | Content owner · 2026-12-07 |

---

## B2-P1-18 · Al-Hadid (57) · 57:18

| | |
|---|---|
| Surah | 57 · Al-Hadid · <span dir="rtl" lang="ar">الحديد</span> |
| Ayah reference | **57:18** |
| Where it appears | Part 8 · Lesson 8.7 “Relative Nouns — Shared Forms” (#/lesson/asma-mabni/07) · **challenge** |
| Displayed from | quranChallenge.arabic (lesson 8.7) |
| Lesson field line | [`js/lessonContent.js:11908`](../js/lessonContent.js#L11908) |
| Verse store, runtime copy | [`js/quranData.js:1088`](../js/quranData.js#L1088) (verse.arabic on line 1090) |
| Phase 2A register row | `8.7:challenge:57:18` · `REFERENCE_UNCONFIRMED` · text group T074 |
| Complete or partial (existing source records) | not stated in data |
| Same text as | — (text X14) |

**Displayed Arabic (Read view), exactly as in the app**

<div dir="rtl" lang="ar" style="font-family:'Amiri','Scheherazade New','KFGQPC Uthmanic Script HAFS','Traditional Arabic','Noto Naskh Arabic',serif;font-size:1.75em;line-height:2.4;padding:0.4em 0.8em;border-right:4px solid #b8963e;">إِنَّ الْمُصَّدِّقِينَ وَالْمُصَّدِّقَاتِ</div>

**What the Phase 2A audit flagged** (from the register; this is not an assessment of the text)

- Reference question: the book prints الأحزاب:35; the lesson cites الحديد:18 (57:18) and discloses the correction.

**Existing translations** (shown for context; not under review here)

| | Text | Source |
|---|---|---|
| English | Indeed, the men who give charity and the women who give charity... | `quranChallenge.translation`, lesson 8.7 |
| Malay | Sesungguhnya lelaki-lelaki yang bersedekah dan perempuan-perempuan yang bersedekah... | Malay package, lesson 8.7 quranChallenge · `translations/lessons-part8-ms.json:1207` |
| Source label (verse store) | From Mutammimat al-Ajurrumiyyah (p. 67) — Mutammimat al-Ajurrumiyyah itself prints this citation as [الأحزاب:35]; independent verification shows the quoted text is an exact match for الحديد:18 instead, not Al-Ahzab 33:35 (a different, unrelated ayah). Cited here as الحديد:18, with the correction disclosed rather than silently carried over. | |

**Verification checklist**

- [x] Arabic wording checked against printed Mushaf
- [x] Harakat and diacritics checked *(owner-confirmed as part of the manual review; no independent, separate harakat-level audit)*
- [x] Beginning and ending of the displayed passage checked
- [x] Complete ayah / partial passage designation checked
- [x] Surah and ayah reference checked
- [x] Reviewer decision recorded

**Reviewer decision:** `VERIFIED — NO CHANGE` *(owner, 2026-12-07; was PENDING REVIEW)*

| Field | Entry |
|---|---|
| Complete ayah or partial passage (per the Mushaf) | Intentionally partial excerpt (classified by Claude from the ayah's extent; owner spot-check recommended) |
| Correction details (word / letter / diacritic / start–end / reference, with the Mushaf reading) | None |
| Notes | Wording and reference verified by the owner. No correction. |
| Reviewer · date | Content owner · 2026-12-07 |

---

## B2-P1-19 · Taha (20) · 20:91

| | |
|---|---|
| Surah | 20 · Taha · <span dir="rtl" lang="ar">طه</span> |
| Ayah reference | **20:91** |
| Where it appears | Part 10 · Lesson 10.4 “The Particles That Nasb the Mudari'” (#/lesson/huruf/04) · **explanatory example** |
| Displayed from | verse store, runtime copy of 20:91 (shown through lesson 10.4 quranExample) |
| Lesson field line | [`js/lessonContent.js:13486`](../js/lessonContent.js#L13486) |
| Verse store, runtime copy | [`js/quranData.js:895`](../js/quranData.js#L895) (verse.arabic on line 897) |
| Earlier duplicate copy (not displayed) | `js/quranData.js:747`: see the block below (B-4, not in scope) |
| Phase 2A register row | `10.4:example:20:91` · `MISMATCH_REQUIRES_REVIEW` · text group T056 + T057 |
| Complete or partial (existing source records) | not stated in data; Explore view shows a shorter excerpt |
| Same text as | B2-P1-12, B2-P1-13, B2-P1-20 (text X11) |

**Displayed Arabic (Read view), exactly as in the app**

<div dir="rtl" lang="ar" style="font-family:'Amiri','Scheherazade New','KFGQPC Uthmanic Script HAFS','Traditional Arabic','Noto Naskh Arabic',serif;font-size:1.75em;line-height:2.4;padding:0.4em 0.8em;border-right:4px solid #b8963e;">قَالُوا لَن نَّبْرَحَ عَلَيْهِ عَاكِفِينَ حَتَّىٰ يَرْجِعَ إِلَيْنَا مُوسَىٰ</div>

**Explore / word-tap view shows fewer words** (from the verse's word list)

<div dir="rtl" lang="ar" style="font-family:'Amiri','Scheherazade New','KFGQPC Uthmanic Script HAFS','Traditional Arabic','Noto Naskh Arabic',serif;font-size:1.45em;line-height:2.4;padding:0.4em 0.8em;border-right:4px solid #b8963e;">قَالُوا لَن نَّبْرَحَ عَلَيْهِ عَاكِفِينَ</div>

*For information only. The earlier duplicate copy in `js/quranData.js` is never shown:*

<div dir="rtl" lang="ar" style="font-family:'Amiri','Scheherazade New','Traditional Arabic','Noto Naskh Arabic',serif;font-size:1.25em;line-height:2;">لَن نَّبْرَحَ عَلَيْهِ عَاكِفِينَ</div>

**What the Phase 2A audit flagged** (from the register; this is not an assessment of the text)

- The lesson has its own Arabic field that differs from what is displayed. The display comes from the verse store.
- The Read view and the Explore/word-tap view show different lengths of text (both are shown above).

**Existing translations** (shown for context; not under review here)

| | Text | Source |
|---|---|---|
| English | They said, "We will never cease being devoted to it, until Moses returns to us." | verse store `js/quranData.js:895` |
| Malay | Mereka berkata, "Kami tidak akan berhenti setia menyembahnya." | derived at runtime from the Malay package (7.3 quranExample) · `translations/lessons-part7-ms.json:376` |
| Source label (verse store) | From Mutammimat al-Ajurrumiyyah (p. 183) | |

**Verification checklist**

- [x] Arabic wording checked against printed Mushaf
- [x] Harakat and diacritics checked *(owner-confirmed as part of the manual review; no independent, separate harakat-level audit)*
- [x] Beginning and ending of the displayed passage checked
- [x] Complete ayah / partial passage designation checked
- [x] Surah and ayah reference checked
- [x] Reviewer decision recorded

**Reviewer decision:** `VERIFIED — NO CHANGE` *(owner, 2026-12-07; was PENDING REVIEW)*

| Field | Entry |
|---|---|
| Complete ayah or partial passage (per the Mushaf) | Complete ayah (classified by Claude from the ayah's extent; owner spot-check recommended) |
| Correction details (word / letter / diacritic / start–end / reference, with the Mushaf reading) | None |
| Notes | Wording and reference verified by the owner. No correction. Still open: Explore view shows a shorter excerpt (T057) than the Read view (T056) — display consistency, not a wording error; the lesson's own Arabic field (not displayed) differs from the displayed text — not reviewed, as it is not shown; verse store has an earlier duplicate entry (not displayed, not reviewed) — B-4. |
| Reviewer · date | Content owner · 2026-12-07 |

---

## B2-P1-20 · Taha (20) · 20:91

| | |
|---|---|
| Surah | 20 · Taha · <span dir="rtl" lang="ar">طه</span> |
| Ayah reference | **20:91** |
| Where it appears | Part 10 · Lesson 10.4 “The Particles That Nasb the Mudari'” (#/lesson/huruf/04) · **notice (word-tap)** |
| Displayed from | verse store, runtime copy of 20:91 (shown through lesson 10.4 noticeInteraction) |
| Lesson field line | [`js/lessonContent.js:13498`](../js/lessonContent.js#L13498) |
| Verse store, runtime copy | [`js/quranData.js:895`](../js/quranData.js#L895) (verse.arabic on line 897) |
| Earlier duplicate copy (not displayed) | `js/quranData.js:747`: see the block below (B-4, not in scope) |
| Phase 2A register row | `10.4:notice:20:91` · `MISMATCH_REQUIRES_REVIEW` · text group T056 + T057 |
| Complete or partial (existing source records) | not stated in data; Explore view shows a shorter excerpt |
| Same text as | B2-P1-12, B2-P1-13, B2-P1-19 (text X11) |

**Displayed Arabic (Read view), exactly as in the app**

<div dir="rtl" lang="ar" style="font-family:'Amiri','Scheherazade New','KFGQPC Uthmanic Script HAFS','Traditional Arabic','Noto Naskh Arabic',serif;font-size:1.75em;line-height:2.4;padding:0.4em 0.8em;border-right:4px solid #b8963e;">قَالُوا لَن نَّبْرَحَ عَلَيْهِ عَاكِفِينَ حَتَّىٰ يَرْجِعَ إِلَيْنَا مُوسَىٰ</div>

**Explore / word-tap view shows fewer words** (from the verse's word list)

<div dir="rtl" lang="ar" style="font-family:'Amiri','Scheherazade New','KFGQPC Uthmanic Script HAFS','Traditional Arabic','Noto Naskh Arabic',serif;font-size:1.45em;line-height:2.4;padding:0.4em 0.8em;border-right:4px solid #b8963e;">قَالُوا لَن نَّبْرَحَ عَلَيْهِ عَاكِفِينَ</div>

*For information only. The earlier duplicate copy in `js/quranData.js` is never shown:*

<div dir="rtl" lang="ar" style="font-family:'Amiri','Scheherazade New','Traditional Arabic','Noto Naskh Arabic',serif;font-size:1.25em;line-height:2;">لَن نَّبْرَحَ عَلَيْهِ عَاكِفِينَ</div>

**What the Phase 2A audit flagged** (from the register; this is not an assessment of the text)

- The Read view and the Explore/word-tap view show different lengths of text (both are shown above).

**Existing translations** (shown for context; not under review here)

| | Text | Source |
|---|---|---|
| English | They said, "We will never cease being devoted to it, until Moses returns to us." | verse store `js/quranData.js:895` |
| Malay | Mereka berkata, "Kami tidak akan berhenti setia menyembahnya." | derived at runtime from the Malay package (7.3 quranExample) · `translations/lessons-part7-ms.json:376` |
| Source label (verse store) | From Mutammimat al-Ajurrumiyyah (p. 183) | |

**Verification checklist**

- [x] Arabic wording checked against printed Mushaf
- [x] Harakat and diacritics checked *(owner-confirmed as part of the manual review; no independent, separate harakat-level audit)*
- [x] Beginning and ending of the displayed passage checked
- [x] Complete ayah / partial passage designation checked
- [x] Surah and ayah reference checked
- [x] Reviewer decision recorded

**Reviewer decision:** `VERIFIED — NO CHANGE` *(owner, 2026-12-07; was PENDING REVIEW)*

| Field | Entry |
|---|---|
| Complete ayah or partial passage (per the Mushaf) | Complete ayah (classified by Claude from the ayah's extent; owner spot-check recommended) |
| Correction details (word / letter / diacritic / start–end / reference, with the Mushaf reading) | None |
| Notes | Wording and reference verified by the owner. No correction. Still open: Explore view shows a shorter excerpt (T057) than the Read view (T056) — display consistency, not a wording error; verse store has an earlier duplicate entry (not displayed, not reviewed) — B-4. |
| Reviewer · date | Content owner · 2026-12-07 |

---

## B2-P1-21 · An-Nisa (4) · 4:28

| | |
|---|---|
| Surah | 4 · An-Nisa · <span dir="rtl" lang="ar">النساء</span> |
| Ayah reference | **4:28** |
| Where it appears | Part 10 · Lesson 10.4 “The Particles That Nasb the Mudari'” (#/lesson/huruf/04) · **challenge** |
| Displayed from | quranChallenge.arabic (lesson 10.4) |
| Lesson field line | [`js/lessonContent.js:13549`](../js/lessonContent.js#L13549) |
| Verse store, runtime copy | [`js/quranData.js:975`](../js/quranData.js#L975) (verse.arabic on line 977) |
| Phase 2A register row | `10.4:challenge:4:28` · `MISMATCH_REQUIRES_REVIEW` · text group T058 |
| Complete or partial (existing source records) | differs from stored text — extent unknown |
| Same text as | B2-P1-14, B2-P1-17 (text X12) |

**Displayed Arabic (Read view), exactly as in the app**

<div dir="rtl" lang="ar" style="font-family:'Amiri','Scheherazade New','KFGQPC Uthmanic Script HAFS','Traditional Arabic','Noto Naskh Arabic',serif;font-size:1.75em;line-height:2.4;padding:0.4em 0.8em;border-right:4px solid #b8963e;">يُرِيدُ اللَّهُ أَن يُخَفِّفَ عَنكُمْ</div>

**What the Phase 2A audit flagged** (from the register; this is not an assessment of the text)

- The challenge shows its own, shorter selection, not the stored verse text.

**Existing translations** (shown for context; not under review here)

| | Text | Source |
|---|---|---|
| English | Allah wants to lighten for you [your difficulties]. | `quranChallenge.translation`, lesson 10.4 |
| Malay | Allah hendak meringankan (beban) daripada kamu. | Malay package, lesson 10.4 quranChallenge · `translations/lessons-part10-ms.json:442` |
| Source label (verse store) | From Mutammimat al-Ajurrumiyyah (p. 183) | |

**Verification checklist**

- [x] Arabic wording checked against printed Mushaf
- [x] Harakat and diacritics checked *(owner-confirmed as part of the manual review; no independent, separate harakat-level audit)*
- [x] Beginning and ending of the displayed passage checked
- [x] Complete ayah / partial passage designation checked
- [x] Surah and ayah reference checked
- [x] Reviewer decision recorded

**Reviewer decision:** `VERIFIED — NO CHANGE` *(owner, 2026-12-07; was PENDING REVIEW)*

| Field | Entry |
|---|---|
| Complete ayah or partial passage (per the Mushaf) | Intentionally partial excerpt (classified by Claude from the ayah's extent; owner spot-check recommended) |
| Correction details (word / letter / diacritic / start–end / reference, with the Mushaf reading) | None |
| Notes | Wording and reference verified by the owner. No correction. |
| Reviewer · date | Content owner · 2026-12-07 |

---

## B2-P1-22 · Reference not given

| | |
|---|---|
| Surah | **Not given**: the data has no surah or ayah for this display |
| Ayah reference | **Not given** (not given (promptContext: "Comparing both verses")) |
| Where it appears | Part 6 · Lesson 6.5 “Kana vs. Inna: The Key Contrast” (#/lesson/nawasikh/05) · **notice (choice)** |
| Displayed from | noticeInteraction.promptAr (lesson 6.5) |
| Lesson field line | [`js/lessonContent.js:8769`](../js/lessonContent.js#L8769) |
| Verse store, runtime copy | — (no verse-store record) |
| Phase 2A register row | `6.5:notice:unreferenced` · `REFERENCE_UNCONFIRMED` · text group T084 |
| Complete or partial (existing source records) | two phrases joined; reference not given |
| Same text as | — (text X15) |

**Displayed Arabic (Read view), exactly as in the app**

<div dir="rtl" lang="ar" style="font-family:'Amiri','Scheherazade New','KFGQPC Uthmanic Script HAFS','Traditional Arabic','Noto Naskh Arabic',serif;font-size:1.75em;line-height:2.4;padding:0.4em 0.8em;border-right:4px solid #b8963e;">وَكَانَ اللَّهُ غَفُورًا رَحِيمًا — فَإِنَّ اللَّهَ غَفُورٌ رَحِيمٌ</div>

*On screen with it:* label "Comparing both verses". The question shown is:

<div dir="rtl" lang="ar" style="font-family:'Amiri','Scheherazade New','Traditional Arabic','Noto Naskh Arabic',serif;font-size:1.25em;line-height:2;">لماذا جاءت «اللَّهُ» مرفوعة في الأولى و«اللَّهَ» منصوبة في الثانية؟</div>

**What the Phase 2A audit flagged** (from the register; this is not an assessment of the text)

- No ayah reference is given on screen or in the data.
- Two phrases are joined with a dash. Each phrase needs to be identified and checked separately.

**Existing translations** (shown for context; not under review here)

| | Text | Source |
|---|---|---|
| English | (none displayed — a choice notice shows only the Arabic) | — |
| Malay | (none displayed) | — |

**Verification checklist**

- [x] Arabic wording checked against printed Mushaf
- [x] Harakat and diacritics checked *(owner-confirmed as part of the manual review; no independent, separate harakat-level audit)*
- [ ] Beginning and ending of the displayed passage checked
- [ ] Complete ayah / partial passage designation checked
- [ ] Surah and ayah reference checked
- [x] Reviewer decision recorded

**Reviewer decision:** `NEEDS FURTHER REVIEW` *(owner, 2026-12-07; was PENDING REVIEW)*

| Field | Entry |
|---|---|
| Complete ayah or partial passage (per the Mushaf) | Unclear — requires further review (classified by Claude from the ayah's extent; owner spot-check recommended) |
| Correction details (word / letter / diacritic / start–end / reference, with the Mushaf reading) | None |
| Notes | Wording verified by the owner. Reference not given and the two joined phrases are not identified — left unresolved; no reference inferred. Still open: reference missing (each phrase must be identified); passage boundary unclear (two phrases joined, ayahs not identified). |
| Reviewer · date | Content owner · 2026-12-07 |

---

## Preparation notes (no Qur'anic text was changed)

- **Arabic preserved exactly.**
  - Every displayed text was read from the current source: `js/lessonContent.js` for challenge and choice-notice fields, and `js/quranData.js` (runtime copy) for verse-store displays.
  - Each was compared character-for-character with the Phase 2A register's `renderedArabic` and `renderedArabicExploreView`. All 22 matched; no difference was found.
- **Register location corrections, recorded here only.** For the six records that use 2:233, 5:23 or 20:91 through the verse store, and the related challenge and notice records, the Phase 2A CSV's `storedLine` points to the **earlier**, never-displayed copy. This document gives the runtime copy instead:

  | Ayah | Register's `storedLine` | Runtime copy |
  |---|---|---|
  | 2:233 | 135 | 1202 |
  | 5:23 | 197 | 335 |
  | 20:91 | 747 | 895 |

  The Phase 2A register itself was left unchanged as a historical record.
- **Source labels.** The `existingSourceLabel` text in the Phase 2A CSV predates the approved source-label change. This document shows the current labels.
- **Translations** are reproduced for context only and were not reviewed. One extent difference was noticed and not changed: the Malay translation for 2:233 (B2-P1-01) covers only the first part of the displayed Arabic.
- **No passage was marked verified** at preparation time. The owner's review was recorded on 2026-12-07 (see the top of this document).
