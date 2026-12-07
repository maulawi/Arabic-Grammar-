# Phase 2A — decision log

Source commit `5cb3036` · 2026-12-06. Owner fields are left blank for sign-off.

## Approved by the content owner (before Phase 2A)

| Area | Decision | Phase 2A status |
|---|---|---|
| Generic source labels | Replace with *Mutammimat al-Ajurrumiyyah* after bibliographic confirmation | **Applied 2026-12-06** after title-page confirmation. 59 labels: 56 live (37 visible to learners, 19 not shown today), 3 duplicate entries. English "From Mutammimat al-Ajurrumiyyah", Malay "Daripada Mutammimat al-Ajurrumiyyah". See `source-label-register.csv`. |
| Qur'anic text | Human verification of every displayed passage and partial ayah | Register prepared (218 rows, 88 distinct texts). 0 verified. |
| Proposed corrections | Review each of the 12 individually before applying | **Owner decisions 2026-12-07.**<br>• Applied: K-1, K-2, K-3, K-4 (with the owner's wording "condition"), K-7, K-9, K-10, K-12.<br>• Approved with no change: K-5, K-6.<br>• K-8 and K-11: first marked `NEEDS_CLARIFICATION`, then **approved and applied the same day**. K-8 uses Option A; K-11 uses the owner's revised wording (see `k8-k11-clarification.md`).<br>Details in `content-correction-register.csv`. |
| Generic book references in lesson content | Replace with *Mutammimat al-Ajurrumiyyah*, in context (EN and MS) | **Applied 2026-12-06.** 461 replaced (EN 320, MS 141); 2 code comments and 56 Arabic كتابك retained. See `source-reference-cleanup.md`. |
| Malay label notes for 2:233 and 12:32 | Translate using the existing localization | **Applied 2026-12-06** via `ui-ms.json` `quranRender.sourceLabelNotes`. English unchanged. |
| Lesson 7.5 additional improvements (**not** part of the 12) | Simplify the إنْ / إنّ explanation and fix fragmented Arabic, without changing the BiDi renderer or CSS | **Approved, applied, validated and visually confirmed by the owner, 2026-12-07.**<br>• L7.5-A: concept card 1 explanation simplified (EN + MS).<br>• L7.5-B: objective 2 clarified (EN + MS).<br>• L7.5-C: summary statement 3 changed to «إِنْ الشرطية حرف شرط، وإِنَّ الناسخة حرف توكيد — متشابهتان في الرسم، مختلفتان في المعنى والعمل.»<br>See `lesson-7-5-improvements.md`. |
| Practice categories | Five, including Concept check | Mapping prepared in `practice-category-mapping.csv`. Needs owner confirmation. |
| Mastery threshold | 80% | Documented |
| Minimum questions for a mastery band | 5 | Documented |
| Practice storage | Separate `qurra-grammar:practice:v1` | Documented. Not implemented. |
| Existing progress storage | `qurra-grammar:progress:v1` unchanged | Confirmed unchanged |
| Repository reconciliation | Before any implementation | Done. Clean tree at `5cb3036` = `origin/main`. |

## Awaiting the owner

| # | Decision | Owner decision | Date |
|---|---|---|---|
| B-1 | Book title, Arabic title, author and edition (from the title page) | **RESOLVED for title and author.** Confirmed from the owner's title-page image (record below). Editor name incomplete; edition number and year unknown. | 2026-12-06 |
| B-1a | Approve the source-label replacements once the title is confirmed | **APPROVED and APPLIED** | 2026-12-06 |
| B-2 | Name the mushaf edition and reviewer for the verification register | | |
| B-3 | K-1 … K-12: approve, reject or ask for clarification | **DECIDED, all 12.**<br>• 10 applied: K-1, K-2, K-3, K-4, K-7, K-8, K-9, K-10, K-11, K-12.<br>• 2 approved with no change: K-5, K-6.<br>K-8 and K-11 were first sent back for clarification, then approved. | 2026-12-07 |
| B-4 | Canonical copy of each duplicated verse (2:233, 5:23, 20:91) | | |
| B-5 | Read vs. Explore text difference (31:13, 20:91, 4:133, 4:28): extend the word data, or label the display as partial | | |
| B-6 | Allow a small code change so source labels can show in Malay | **Done** with B-1a: `qgLocalizeQuranSourceLabel` in `js/lessonContentMs.js` plus two `ui-ms.json` strings | 2026-12-06 |
| B-7 | Translator for the Malay of 12:32 | | |
| B-8 | Confirm the practice category mapping (152 hand decisions) | | |
| B-9 | Score rounding: round down to a whole percent? | | |
| B-10 | Arabic كتابك ("your book") in 56 Arabic sentences: keep, or reword (e.g. متممة الآجرومية / الكتاب)? | **DEFERRED.** Do not alter any Arabic كتابك; the original Arabic sentences stay intact. | 2026-12-07 |
| B-11 | Lesson 7.5 additional improvements L7.5-A/B/C (outside K-1…K-12) | **APPROVED and APPLIED.** Technical validation passed. **Owner visual review in Chromium: satisfactory.** | 2026-12-07 |
| B-2 | Qur'anic passage verification against the Madinah Mushaf | **Owner review recorded.**<br>• Wording: correct (88/88 texts, 218/218 records).<br>• References: checked (217/218; the 6.5 record has none and stays unresolved).<br>• Partial excerpts are intentional; a learner label “Selected Qur'anic excerpt” / “Petikan ayat al-Quran” was added.<br>Not fully complete — see `b2-owner-verification-2026-12-07.md` §4. | 2026-12-07 |

## Status summary (2026-12-07)

The four kinds of record are kept separate.

| | Status |
|---|---|
| **Original Phase 2A corrections (12)** | All decided: **10 applied** (K-1, K-2, K-3, K-4, K-7, K-8, K-9, K-10, K-11, K-12) and **2 approved with no change** (K-5, K-6). `content-correction-register.csv`. |
| **Additional Lesson 7.5 improvements (3)** | L7.5-A, L7.5-B and L7.5-C are approved and applied. They are **not** counted in the 12. `lesson-7-5-improvements.md`. |
| **Technical validation** | Passed after each applied change: scope/diff check, Arabic preserved, `node --check`, JSON parse, Chromium in EN and MS, and the BiDi audit (1,696 screens per language, 0 violations). |
| **Owner visual approval** | Lesson 7.5 was reviewed in Chromium by the owner and confirmed satisfactory, 2026-12-07. |

Still open: B-2, B-4, B-5, B-7, B-8 and B-9 (B-10 is deferred). **Phase 2B has not started.**

**Update, 2026-12-07:**

- **Phase 2B:** the Qur'anic Examples collection (Phase 2B, read-only) was built.
- **B-2:** the owner's verification is recorded.
  - Wording: all verified.
  - References: 217 of 218 verified.
  - Still open: 1 unresolved reference and boundary, the Explore-view consistency question, and the owner's spot-check of the boundaries.
- **B-4:** still open.

## B-1 bibliographic record (from the owner's title-page image, 2026-12-06)

| Field | Value | Status |
|---|---|---|
| Arabic title (authoritative) | متممة الآجرومية في علم العربية | Confirmed |
| Romanised title | Mutammimat al-Ajurrumiyyah fi 'Ilm al-Arabiyyah (labels use the short form *Mutammimat al-Ajurrumiyyah*) | Confirmed |
| Author, as printed | الإمام شمس الدين محمد بن محمد بن محمد بن عبد الرحمن الرعيني المالكي الشهير بالحطاب | Confirmed |
| Dates, as printed | 902–954 AH | Confirmed |
| Publisher / imprint, as printed | المكتبة السلفية بالحامي | Confirmed |
| Editor / commentator | Begins أبي سعيد مختار بن سعيد … (rest not legible) | Incomplete. Not guessed; a clearer source is needed if required. |
| Edition number | — | Unknown (not visible) |
| Publication year | — | Unknown (not visible) |

The author (al-Hattab) and the editor/commentator are separate people. Nothing was added from outside bibliographic sources.
