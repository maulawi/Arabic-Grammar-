# B-2 · Owner verification of the Qur'anic passages (2026-12-07)

| | |
|---|---|
| Recorded | 2026-12-07, working tree on top of commit `5cb3036` (**not committed**) |
| Reviewer | The content owner |
| Reference | Madinah Mushaf, Hafs ʿan ʿĀṣim (the owner's PDF `medine-hafs.pdf`) |
| Method | Manual review of every passage in the app's **Qur'anic Examples** collection (`#/quran`), which shows all 218 display records, against the Mushaf |
| Recorded by | Claude, from the owner's written confirmation. Nothing here was verified automatically. |

## 1. What the owner confirmed

1. **Arabic wording:** checked against the Mushaf and **correct**.
2. **Harakat and diacritics:** covered by the same manual review (owner-confirmed, 2026-12-07).
3. **Surah and ayah references:** checked.
4. **Partial passages:** some displays are intentionally partial excerpts, chosen to teach a particular grammatical point. These are **not** errors just because they do not show the whole ayah.

## 2. How the confirmation was applied

| Dimension | Applied to | Result |
|---|---|---|
| **Wording and harakat verification** (owner-confirmed; no separate harakat audit) | Every distinct Arabic text. Repeated displays of the same text share its result. | **All 88 distinct texts verified**, covering **all 218 display records** (including each record's Explore-view text, where one exists). |
| **Reference verification** | Records with a reference in the data | **217 of 218 records verified.** 1 record has no reference (`6.5:notice:unreferenced`). It stays **UNRESOLVED**, and no reference was inferred. |
| **Passage-boundary classification** | Every record and every distinct text, separately from wording and reference | See §3. |

Notes:

- **Harakat and diacritics:** the owner confirmed that the manual review covered them, along with the wording and the references. Wording and harakat verification are therefore both **owner-confirmed**.
  - No **independent, separate harakat-level audit** was performed.
  - Corrected 2026-12-07: an earlier version of this note described harakat as "taken to be covered" by the wording confirmation.
- **57:18 (`8.7:challenge:57:18`):** the owner checked the app's reference. The book's printed citation (الأحزاب:35) still differs from it. That is a note on the source citation, not an app reference error, and it is kept in the register.
- **Not reviewed:** values the app does not display were not part of the review and are **not** verified. These are the earlier duplicate verse-store copies (B-4) and the lessons' own Arabic fields that are not displayed (§4).
- **Phase 2A statuses unchanged:** the historical Phase 2A `verificationStatus` codes (`UNVERIFIED`, `MISMATCH_REQUIRES_REVIEW`, `REFERENCE_UNCONFIRMED`) are left unchanged as the audit trail. The owner's results are in new columns.

## 3. Passage-boundary classification

**Basis.** The owner did not record a boundary for each record. Claude classified each displayed text from its ayah's extent in the Hafs text, following the owner's rule that partial excerpts are intentional. **An owner spot-check is recommended.** Use the collection's *Verification status → Boundary* filter.

| Classification | Display records | Distinct texts |
|---|---:|---:|
| Complete ayah or passage | 107 | 25 |
| Intentionally partial excerpt for grammatical instruction | 109 | 61 |
| Multiple ayahs combined | 1 | 1 |
| Unclear / requires further review | 1 | 1 |
| **Total** | **218** | **88** |

- Records are classified by their Read-view text.
- The 8 records with a shorter Explore view also carry `passageBoundaryExploreView`. Distinct texts are classified individually.

### Learner-facing label

Displays classified as an intentional excerpt or as ayahs combined now show a small label: **“Selected Qur'anic excerpt”** (EN) / **“Petikan ayat al-Quran”** (BM).

- **Where it appears:** the Qur'an Connection, Notice and Qur'an Challenge screens, and the Home page card.
- **Coverage:** 108 displayed records (110 in the register, including 2 stored-only verses that are not shown).
- **Explore views:** the label follows the visible text, so it appears when the text currently shown is a classified excerpt.
  - **Added 2026-12-07 (approved proposal A):** `7.3:example:20:91`, `7.3:notice:20:91`, `10.4:example:20:91` and `10.4:notice:20:91` now show the label in Explore view. Their Read view shows the complete ayah 20:91 and stays unlabelled.
  - The 31:13 and 4:133 displays were already labelled in both views.
  - Each view shows at most one label.
- **Not labelled:** complete ayahs shown in full, and the one unclear record.
- **Text unchanged:** no Arabic or translation text was changed.

### All 88 distinct texts

| Text | Reference | Arabic (exactly as displayed) | Boundary | Records |
|---|---|---|---|---:|
| T001 | 112:2 | <span dir="rtl" lang="ar">اللَّهُ الصَّمَدُ</span> | Complete ayah | 17 |
| T002 | 108:1 | <span dir="rtl" lang="ar">إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ</span> | Complete ayah | 7 |
| T003 | 112:1 | <span dir="rtl" lang="ar">قُلْ هُوَ اللَّهُ أَحَدٌ</span> | Complete ayah | 7 |
| T004 | 1:2 | <span dir="rtl" lang="ar">الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ</span> | Complete ayah | 9 |
| T005 | 112:3 | <span dir="rtl" lang="ar">لَمْ يَلِدْ وَلَمْ يُولَدْ</span> | Complete ayah | 7 |
| T006 | 111:3 | <span dir="rtl" lang="ar">سَيَصْلَىٰ نَارًا ذَاتَ لَهَبٍ</span> | Complete ayah | 2 |
| T007 | 4:56 | <span dir="rtl" lang="ar">سَوْفَ نُصْلِيهِمْ نَارًا</span> | Intentionally partial excerpt | 1 |
| T008 | 2:233 | <span dir="rtl" lang="ar">وَالْوَالِدَاتُ يُرْضِعْنَ أَوْلَادَهُنَّ حَوْلَيْنِ كَامِلَيْنِ</span> | Intentionally partial excerpt | 2 |
| T009 | 2:233 | <span dir="rtl" lang="ar">وَالْوَالِدَاتُ يُرْضِعْنَ</span> | Intentionally partial excerpt | 1 |
| T010 | 96:15 | <span dir="rtl" lang="ar">لَنَسْفَعًا بِالنَّاصِيَةِ</span> | Intentionally partial excerpt | 1 |
| T011 | 3:55 | <span dir="rtl" lang="ar">قَالَ اللَّهُ</span> | Intentionally partial excerpt | 2 |
| T012 | 12:94 | <span dir="rtl" lang="ar">قَالَ أَبُوهُمْ</span> | Intentionally partial excerpt | 2 |
| T013 | 5:23 | <span dir="rtl" lang="ar">قَالَ رَجُلَانِ مِنَ الَّذِينَ يَخَافُونَ</span> | Intentionally partial excerpt | 1 |
| T014 | 2:189 | <span dir="rtl" lang="ar">وَاتَّقُوا اللَّهَ لَعَلَّكُمْ تُفْلِحُونَ</span> | Intentionally partial excerpt | 2 |
| T015 | 33:40 | <span dir="rtl" lang="ar">مَّا كَانَ مُحَمَّدٌ أَبَا أَحَدٍ مِّن رِّجَالِكُمْ</span> | Intentionally partial excerpt | 2 |
| T016 | 2:128 | <span dir="rtl" lang="ar">رَبَّنَا وَاجْعَلْنَا مُسْلِمَيْنِ لَكَ</span> | Intentionally partial excerpt | 1 |
| T017 | 1:1 | <span dir="rtl" lang="ar">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</span> | Complete ayah | 9 |
| T018 | 12:81 | <span dir="rtl" lang="ar">ارْجِعُوا إِلَىٰ أَبِيكُمْ</span> | Intentionally partial excerpt | 1 |
| T019 | 65:2 | <span dir="rtl" lang="ar">وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا</span> | Intentionally partial excerpt | 1 |
| T020 | 83:6 | <span dir="rtl" lang="ar">يَوْمَ يَقُومُ النَّاسُ لِرَبِّ الْعَالَمِينَ</span> | Complete ayah | 2 |
| T021 | 5:23 | <span dir="rtl" lang="ar">قَالَ رَجُلَانِ</span> | Intentionally partial excerpt | 1 |
| T022 | 69:13 | <span dir="rtl" lang="ar">فَإِذَا نُفِخَ فِي الصُّورِ نَفْخَةً وَاحِدَةً</span> | Complete ayah | 2 |
| T023 | 7:149 | <span dir="rtl" lang="ar">وَلَمَّا سُقِطَ فِي أَيْدِيهِمْ</span> | Intentionally partial excerpt | 1 |
| T024 | 8:42 | <span dir="rtl" lang="ar">وَالرَّكْبُ أَسْفَلَ مِنكُمْ</span> | Intentionally partial excerpt | 2 |
| T025 | 2:245 | <span dir="rtl" lang="ar">وَاللَّهُ يَقْبِضُ وَيَبْسُطُ</span> | Intentionally partial excerpt | 1 |
| T026 | 4:164 | <span dir="rtl" lang="ar">وَكَلَّمَ اللَّهُ مُوسَىٰ تَكْلِيمًا</span> | Intentionally partial excerpt | 4 |
| T027 | 2:3 | <span dir="rtl" lang="ar">وَيُقِيمُونَ الصَّلَاةَ</span> | Intentionally partial excerpt | 3 |
| T028 | 73:2 | <span dir="rtl" lang="ar">قُمِ اللَّيْلَ إِلَّا قَلِيلًا</span> | Complete ayah | 3 |
| T029 | 2:207 | <span dir="rtl" lang="ar">وَمِنَ النَّاسِ مَن يَشْرِي نَفْسَهُ ابْتِغَاءَ مَرْضَاتِ اللَّهِ</span> | Intentionally partial excerpt | 2 |
| T030 | 2:207 | <span dir="rtl" lang="ar">ابْتِغَاءَ مَرْضَاتِ اللَّهِ</span> | Intentionally partial excerpt | 1 |
| T031 | 31:13 | <span dir="rtl" lang="ar">وَإِذْ قَالَ لُقْمَانُ لِابْنِهِ وَهُوَ يَعِظُهُ يَا بُنَيَّ لَا تُشْرِكْ بِاللَّهِ</span> | Intentionally partial excerpt | 2 |
| T032 | 31:13 | <span dir="rtl" lang="ar">يَا بُنَيَّ لَا تُشْرِكْ بِاللَّهِ</span> | Intentionally partial excerpt | 2 |
| T033 | 31:13 | <span dir="rtl" lang="ar">يَا بُنَيَّ</span> | Intentionally partial excerpt | 1 |
| T034 | 28:21 | <span dir="rtl" lang="ar">فَخَرَجَ مِنْهَا خَائِفًا يَتَرَقَّبُ</span> | Intentionally partial excerpt | 2 |
| T035 | 28:21 | <span dir="rtl" lang="ar">فَخَرَجَ مِنْهَا خَائِفًا</span> | Intentionally partial excerpt | 1 |
| T036 | 54:12 | <span dir="rtl" lang="ar">وَفَجَّرْنَا الْأَرْضَ عُيُونًا</span> | Intentionally partial excerpt | 3 |
| T037 | 2:249 | <span dir="rtl" lang="ar">فَشَرِبُوا مِنْهُ إِلَّا قَلِيلًا مِّنْهُمْ</span> | Intentionally partial excerpt | 3 |
| T038 | 110:2 | <span dir="rtl" lang="ar">وَرَأَيْتَ النَّاسَ يَدْخُلُونَ فِي دِينِ اللَّهِ أَفْوَاجًا</span> | Complete ayah | 9 |
| T039 | 2:281 | <span dir="rtl" lang="ar">وَاتَّقُوا يَوْمًا تُرْجَعُونَ فِيهِ إِلَى اللَّهِ</span> | Intentionally partial excerpt | 3 |
| T040 | 33:22 | <span dir="rtl" lang="ar">وَصَدَقَ اللَّهُ وَرَسُولُهُ</span> | Intentionally partial excerpt | 6 |
| T041 | 15:30 | <span dir="rtl" lang="ar">فَسَجَدَ الْمَلَائِكَةُ كُلُّهُمْ أَجْمَعُونَ</span> | Complete ayah | 3 |
| T042 | 1:6 | <span dir="rtl" lang="ar">اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ</span> | Complete ayah | 2 |
| T043 | 1:6–7 | <span dir="rtl" lang="ar">اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ — صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ</span> | Multiple ayahs combined | 1 |
| T044 | 25:70 | <span dir="rtl" lang="ar">وَكَانَ اللَّهُ غَفُورًا رَحِيمًا</span> | Intentionally partial excerpt | 5 |
| T045 | 11:118 | <span dir="rtl" lang="ar">وَلَا يَزَالُونَ مُخْتَلِفِينَ</span> | Intentionally partial excerpt | 1 |
| T046 | 20:91 | <span dir="rtl" lang="ar">لَن نَّبْرَحَ عَلَيْهِ عَاكِفِينَ</span> | Intentionally partial excerpt | 1 |
| T047 | 19:31 | <span dir="rtl" lang="ar">وَأَوْصَانِي بِالصَّلَاةِ وَالزَّكَاةِ مَا دُمْتُ حَيًّا</span> | Intentionally partial excerpt | 1 |
| T048 | 2:192 | <span dir="rtl" lang="ar">فَإِنَّ اللَّهَ غَفُورٌ رَحِيمٌ</span> | Intentionally partial excerpt | 7 |
| T049 | 34:51 | <span dir="rtl" lang="ar">فَلَا فَوْتَ</span> | Intentionally partial excerpt | 4 |
| T050 | 26:50 | <span dir="rtl" lang="ar">لَا ضَيْرَ</span> | Intentionally partial excerpt | 2 |
| T051 | 70:6 | <span dir="rtl" lang="ar">إِنَّهُمْ يَرَوْنَهُ بَعِيدًا</span> | Complete ayah | 3 |
| T052 | 4:125 | <span dir="rtl" lang="ar">وَاتَّخَذَ اللَّهُ إِبْرَاهِيمَ خَلِيلًا</span> | Intentionally partial excerpt | 2 |
| T053 | 105:5 | <span dir="rtl" lang="ar">فَجَعَلَهُمْ كَعَصْفٍ مَّأْكُولٍ</span> | Complete ayah | 1 |
| T054 | 1:5 | <span dir="rtl" lang="ar">إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ</span> | Complete ayah | 3 |
| T055 | 55:6 | <span dir="rtl" lang="ar">وَالنَّجْمُ وَالشَّجَرُ يَسْجُدَانِ</span> | Complete ayah | 3 |
| T056 | 20:91 | <span dir="rtl" lang="ar">قَالُوا لَن نَّبْرَحَ عَلَيْهِ عَاكِفِينَ حَتَّىٰ يَرْجِعَ إِلَيْنَا مُوسَىٰ</span> | Complete ayah | 4 |
| T057 | 20:91 | <span dir="rtl" lang="ar">قَالُوا لَن نَّبْرَحَ عَلَيْهِ عَاكِفِينَ</span> | Intentionally partial excerpt | 4 |
| T058 | 4:28 | <span dir="rtl" lang="ar">يُرِيدُ اللَّهُ أَن يُخَفِّفَ عَنكُمْ</span> | Intentionally partial excerpt | 3 |
| T059 | 94:1 | <span dir="rtl" lang="ar">أَلَمْ نَشْرَحْ لَكَ صَدْرَكَ</span> | Complete ayah | 5 |
| T060 | 9:40 | <span dir="rtl" lang="ar">إِذْ يَقُولُ لِصَاحِبِهِ لَا تَحْزَنْ إِنَّ اللَّهَ مَعَنَا</span> | Intentionally partial excerpt | 3 |
| T061 | 4:133 | <span dir="rtl" lang="ar">إِن يَشَأْ يُذْهِبْكُمْ أَيُّهَا النَّاسُ وَيَأْتِ بِآخَرِينَ</span> | Intentionally partial excerpt | 2 |
| T062 | 4:133 | <span dir="rtl" lang="ar">إِن يَشَأْ يُذْهِبْكُمْ أَيُّهَا النَّاسُ</span> | Intentionally partial excerpt | 2 |
| T063 | 4:123 | <span dir="rtl" lang="ar">مَن يَعْمَلْ سُوءًا يُجْزَ بِهِ</span> | Intentionally partial excerpt | 1 |
| T064 | 80:23 | <span dir="rtl" lang="ar">كَلَّا لَمَّا يَقْضِ مَا أَمَرَهُ</span> | Complete ayah | 1 |
| T065 | 23:112 | <span dir="rtl" lang="ar">قَالَ كَمْ لَبِثْتُمْ</span> | Intentionally partial excerpt | 3 |
| T066 | 6:22 | <span dir="rtl" lang="ar">أَيْنَ شُرَكَاؤُكُمُ</span> | Intentionally partial excerpt | 1 |
| T067 | 2:286 | <span dir="rtl" lang="ar">أَنتَ مَوْلَانَا</span> | Intentionally partial excerpt | 2 |
| T068 | 34:40 | <span dir="rtl" lang="ar">إِيَّاكُمْ كَانُوا يَعْبُدُونَ</span> | Intentionally partial excerpt | 1 |
| T069 | 76:20 | <span dir="rtl" lang="ar">وَإِذَا رَأَيْتَ ثَمَّ</span> | Intentionally partial excerpt | 2 |
| T070 | 2:2 | <span dir="rtl" lang="ar">ذَلِكَ الْكِتَابُ لَا رَيْبَ فِيهِ</span> | Intentionally partial excerpt | 1 |
| T071 | 58:1 | <span dir="rtl" lang="ar">قَدْ سَمِعَ اللَّهُ قَوْلَ الَّتِي تُجَادِلُكَ فِي زَوْجِهَا</span> | Intentionally partial excerpt | 2 |
| T072 | 59:10 | <span dir="rtl" lang="ar">وَالَّذِينَ جَآءُو مِن بَعْدِهِمْ</span> | Intentionally partial excerpt | 1 |
| T073 | 38:75 | <span dir="rtl" lang="ar">مَا مَنَعَكَ أَن تَسْجُدَ لِمَا خَلَقْتُ بِيَدَيَّ</span> | Intentionally partial excerpt | 2 |
| T074 | 57:18 | <span dir="rtl" lang="ar">إِنَّ الْمُصَّدِّقِينَ وَالْمُصَّدِّقَاتِ</span> | Intentionally partial excerpt | 1 |
| T075 | 1:7 | <span dir="rtl" lang="ar">صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ</span> | Intentionally partial excerpt | 1 |
| T076 | 19:30 | <span dir="rtl" lang="ar">قَالَ إِنِّي عَبْدُ اللَّهِ آتَانِيَ الْكِتَابَ وَجَعَلَنِي نَبِيًّا</span> | Complete ayah | 2 |
| T077 | 103:3 | <span dir="rtl" lang="ar">إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ</span> | Complete ayah | 2 |
| T078 | 5:117 | <span dir="rtl" lang="ar">مَا قُلْتُ لَهُمْ إِلَّا مَا أَمَرْتَنِي بِهِ</span> | Intentionally partial excerpt | 1 |
| T079 | 96:1 | <span dir="rtl" lang="ar">اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ</span> | Complete ayah | 1 |
| T080 | 2:21 | <span dir="rtl" lang="ar">يَا أَيُّهَا النَّاسُ اعْبُدُوا رَبَّكُمُ الَّذِي خَلَقَكُمْ وَالَّذِينَ مِنْ قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ</span> | Complete ayah | 2 |
| T081 | 33:1 | <span dir="rtl" lang="ar">يَا أَيُّهَا النَّبِيُّ اتَّقِ اللَّهَ وَلَا تُطِعِ الْكَافِرِينَ وَالْمُنَافِقِينَ</span> | Intentionally partial excerpt | 1 |
| T082 | 12:32 | <span dir="rtl" lang="ar">وَلَئِنْ لَمْ يَفْعَلْ مَا آمُرُهُ لَيُسْجَنَنَّ وَلَيَكُونًا مِنَ الصَّاغِرِينَ</span> | Intentionally partial excerpt | 1 |
| T083 | 2:255 | <span dir="rtl" lang="ar">يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ</span> | Intentionally partial excerpt | 1 |
| T084 | not given (promptContext: "Comparing both verses") | <span dir="rtl" lang="ar">وَكَانَ اللَّهُ غَفُورًا رَحِيمًا — فَإِنَّ اللَّهَ غَفُورٌ رَحِيمٌ</span> | Unclear — requires further review | 1 |
| T085 | 2:255 | <span dir="rtl" lang="ar">اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ</span> | Intentionally partial excerpt | 1 |
| T086 | 9:90 | <span dir="rtl" lang="ar">وَجَاءَ الْمُعَذِّرُونَ مِنَ الْأَعْرَابِ لِيُؤْذَنَ لَهُمْ</span> | Intentionally partial excerpt | 1 |
| T087 | 2:109 | <span dir="rtl" lang="ar">لَوْ يَرُدُّونَكُم مِّن بَعْدِ إِيمَانِكُمْ كُفَّارًا</span> | Intentionally partial excerpt | 1 |
| T088 | 70:7 | <span dir="rtl" lang="ar">وَنَرَاهُ قَرِيبًا</span> | Complete ayah | 1 |

## 4. Still needing attention

These items are **not** marked verified or resolved.

| # | Records | Issue | Why it remains |
|---|---|---|---|
| 1 | `6.5:notice:unreferenced` | No surah/ayah reference. Two phrases are joined with a dash (<span dir="rtl" lang="ar">وَكَانَ اللَّهُ غَفُورًا رَحِيمًا — فَإِنَّ اللَّهَ غَفُورٌ رَحِيمٌ</span>). | The wording is verified, but the reference and passage boundary are **unresolved**. Each phrase occurs in several ayahs, so the intended ayahs must be identified by the owner. No reference was inferred. |
| 2 | `4.11:example:31:13`, `4.11:notice:31:13`, `7.3:example:20:91`, `7.3:notice:20:91`, `7.5:example:4:133`, `7.5:notice:4:133`, `10.4:example:20:91`, `10.4:notice:20:91` | The Explore (tap-a-word) view shows a shorter excerpt than the Read view (31:13, 20:91, 4:133) | A display consistency matter, **not** a wording error. Both texts are verified. The owner should decide whether the two views should match. |
| 3 | `2.7:example:2:233`, `2.7:notice:2:233`, `3.3:challenge:5:23`, `4.2:challenge:5:23`, `6.3:notice:20:91`, `7.3:example:20:91`, `7.3:notice:20:91`, `10.4:example:20:91`, `10.4:notice:20:91`, `9.4:example:2:233` | 2:233, 5:23 and 20:91 are defined twice in the verse store. Only the later copy is displayed. | **B-4.** The earlier copies are not displayed and were not reviewed. |
| 4 | `2.7:example:2:233`, `7.3:example:20:91`, `7.5:example:4:133`, `10.4:example:20:91` | The lesson's own `quranExample.arabic` field differs from the displayed verse-store text | Not displayed, so not reviewed. This is housekeeping. |
| 5 | `8.7:challenge:57:18` | The book prints الأحزاب:35 | The reference is verified by the owner. Only the book-citation note is kept. |
| 6 | All | Passage-boundary classification | Classified by Claude (§3); owner spot-check recommended. |

Translations were not reviewed in B-2. The known Malay gaps (12:32 and the 3 stored-only verses, which show the English) are unchanged.

## 5. Files

- `content-audit/quran-verification-register.csv`
  - New columns: `b2WordingVerification`, `b2ReferenceVerification`, `passageBoundary`, `passageBoundaryExploreView`, `boundaryBasis`, `learnerExcerptLabel`, `b2Outstanding`.
  - Filled: `mushafEdition`, `reviewerResult`, `reviewerName`, `reviewDate`, `reviewerNotes`.
  - No existing value was changed.
- `content-audit/b2-p1-verification-register.csv`
  - Decisions: 21 × VERIFIED — NO CHANGE, 1 × NEEDS FURTHER REVIEW.
  - New columns: `passageBoundary`, `boundaryBasis`, `learnerExcerptLabel`, `b2Outstanding`.
- `B2_P1_QURAN_VERIFICATION_WORKSPACE.md`: decisions and checklists completed.
- `content-audit/archive/`: snapshots of both CSVs and the workspace as they were before this update (the audit trail).
- **App changes** (display only):
  - `js/quranCollectionIndex.js` regenerated from the register;
  - the collection page shows wording, reference and boundary status;
  - the learner-facing excerpt label (`js/quranCollection.js`, `js/quranRender.js`, `js/lessonRender.js`, `js/render.js`, `js/router.js`, `css/components.css`, `css/collection.css`, `translations/ui-ms.json`).

## 6. B-2 status

**Not fully complete.**

- **Done:** wording verification (88 of 88 texts, 218 of 218 records). Reference verification for every record that has a reference (217 of 218).
- **Remaining:**
  - 1 unresolved reference and boundary (item 1);
  - the Explore-view consistency question (item 2);
  - the owner's spot-check of the boundary classification.
- **B-4 stays open.**
