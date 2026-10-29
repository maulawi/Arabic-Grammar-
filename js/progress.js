/* ==========================================================================
   QURRA Grammar — Progress (Phase 2: basic state model only)
   Completion tracking only, persisted to LocalStorage. No analytics, no
   backend, no partial-lesson tracking.

   All 88 lessons are reachable regardless of completion state — there is
   no sequential unlocking. qgGetLessonStatus()/qgGetPartStatus() only ever
   report "completed" or "available" now; the "locked" status value and
   the prev-lesson-must-be-completed check that used to produce it were
   removed here (the single source of all lesson/part gating in the app —
   router.js's renderLessonPage(), render.js's renderLessonRow()/
   renderCurriculumCard()/renderPartCard() all derive their locked/unlocked
   UI purely from what these two functions return).
   ========================================================================== */

const QG_LS_KEY = "qurra-grammar:progress:v1";

function qgLoadProgress() {
  try {
    const raw = localStorage.getItem(QG_LS_KEY);
    if (!raw) return { completedLessons: [] };
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.completedLessons)) return { completedLessons: [] };
    return parsed;
  } catch (e) {
    // Private browsing, storage disabled, or corrupt data — fall back
    // to a clean in-memory default rather than breaking the page.
    return { completedLessons: [] };
  }
}

function qgSaveProgress(progress) {
  try {
    localStorage.setItem(QG_LS_KEY, JSON.stringify(progress));
  } catch (e) {
    // Storage unavailable — state simply won't persist across a reload.
  }
}

function qgCompletedSet() {
  return new Set(qgLoadProgress().completedLessons);
}

function qgMarkLessonComplete(lessonId) {
  const progress = qgLoadProgress();
  if (!progress.completedLessons.includes(lessonId)) {
    progress.completedLessons.push(lessonId);
    qgSaveProgress(progress);
  }
}

function qgResetProgress() {
  qgSaveProgress({ completedLessons: [] });
}

/**
 * A lesson is:
 *  - "completed" if it's in the completed set
 *  - "available" otherwise — every lesson is reachable regardless of
 *    whether earlier lessons have been completed. `flatLessons` is kept
 *    in the signature so every existing call site (router.js, render.js)
 *    needs no changes, even though it's no longer read here.
 */
function qgGetLessonStatus(lessonId, completedSet, flatLessons) {
  return completedSet.has(lessonId) ? "completed" : "available";
}

/**
 * A part is "completed" once every lesson in it is completed, "active"
 * otherwise — every part is reachable regardless of completion elsewhere
 * in the curriculum.
 */
function qgGetPartStatus(part, completedSet, flatLessons) {
  const total = part.lessons.length;
  const completedCount = part.lessons.filter((l) => completedSet.has(l.id)).length;
  return completedCount === total ? "completed" : "active";
}

function qgGetPartProgressPercent(part, completedSet) {
  const total = part.lessons.length;
  if (total === 0) return 0;
  const completedCount = part.lessons.filter((l) => completedSet.has(l.id)).length;
  return Math.round((completedCount / total) * 100);
}

/** The next lesson the learner should see on Home — first non-completed
 *  lesson in curriculum order, or null if everything is done. */
function qgGetCurrentLesson(completedSet, flatLessons) {
  return flatLessons.find((l) => !completedSet.has(l.id)) || null;
}
