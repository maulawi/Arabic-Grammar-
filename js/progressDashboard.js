/* ==========================================================================
   QURRA Grammar — Progress dashboard (#/progress)
   Read-only view over the two records the app already keeps:
   - qurra-grammar:progress:v1  { completedLessons: [lessonId, ...] }
     (js/progress.js). Only the list of completed lesson ids, in the order
     they were completed. No dates, no "in progress" state.
   - qurra-grammar:practice:v1  { version, attempts: [...] } (js/practice.js).
     Finished sessions only: kind, category, finishedAt, total, answered,
     correct, percent, questions.
   Nothing here writes to localStorage. Lesson completion and practice
   scoring are unchanged. No mastery bands.
   ========================================================================== */

const PG_RECENT_VISIBLE = 5;
const PG_RECENT_MAX = 30;
const PG_MIN_ANSWERED_FOR_RECOMMENDATION = 5;

function pgT(key, fallbackEn, params) {
  return qgInterpolate(qgT(`progressPage.${key}`, fallbackEn, params), params);
}

const pgEsc = qcEsc;

/** Completed lesson ids that exist in the curriculum, in completion order. */
function pgCompletedIds(flat) {
  const known = new Set(flat.map((l) => l.id));
  const seen = new Set();
  return qgLoadProgress().completedLessons.filter((id) => known.has(id) && !seen.has(id) && seen.add(id));
}

/** Saved practice attempts with the fields the dashboard needs. */
function pgAttempts() {
  const n = (v) => typeof v === "number" && isFinite(v);
  return pxLoad().attempts.filter((a) => a && QG_PRACTICE_CATEGORY_IDS.includes(a.category) && n(a.total) && n(a.answered) && n(a.correct));
}

/** Correct / answered, rounded down to a whole percent; null when nothing was answered. */
function pgAccuracy(correct, answered) {
  return answered > 0 ? Math.floor((correct / answered) * 100) : null;
}

function pgSum(list, field) {
  return list.reduce((s, a) => s + a[field], 0);
}

function pgBar(pct, label) {
  return `<span class="qg-progress-track pg-bar" role="progressbar" aria-label="${pgEsc(label)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><span class="qg-progress-fill" style="--progress-value:${pct}%"></span></span>`;
}

/* ---------------------------------------------------------------------- */
/* Sections                                                                */
/* ---------------------------------------------------------------------- */

function pgSummaryHtml(completedCount, totalLessons, standard) {
  const answered = pgSum(standard, "answered");
  const acc = pgAccuracy(pgSum(standard, "correct"), answered);
  const pct = totalLessons ? Math.round((completedCount / totalLessons) * 100) : 0;

  if (!completedCount && !standard.length) {
    return `
      <section class="pg-welcome">
        <h2 class="pg-welcome-title">${pgEsc(pgT("welcomeTitle", "Your progress will appear here"))}</h2>
        <p>${pgEsc(pgT("welcomeText", "Complete your first lesson or practice session and this page will show how far you have come through the curriculum and how you are doing in practice."))}</p>
        <div class="pg-welcome-actions">
          <a class="btn btn-primary" href="${qcLessonInfo(qgFlattenLessons()[0].id).href}">${pgEsc(pgT("startFirstLesson", "Start the first lesson"))}</a>
          <a class="btn btn-secondary" href="#/practice">${pgEsc(pgT("goToPractice", "Go to Practice"))}</a>
        </div>
      </section>`;
  }

  const stat = (num, label, sub) => `
    <div class="pg-stat">
      <span class="pg-stat-num">${num}</span>
      <span class="pg-stat-label">${pgEsc(label)}</span>
      ${sub ? `<span class="pg-stat-sub">${pgEsc(sub)}</span>` : ""}
    </div>`;
  const none = pgT("noPracticeYet", "No practice yet");

  return `
    <section class="pg-summary" aria-label="${pgEsc(pgT("summaryLabel", "Summary"))}">
      <div class="pg-stats">
        ${stat(`${completedCount}<span class="pg-stat-of"> / ${totalLessons}</span>`, pgT("statLessons", "Lessons completed"))}
        ${stat(standard.length ? String(standard.length) : "—", pgT("statSessions", "Practice sessions"), standard.length ? "" : none)}
        ${stat(acc === null ? "—" : `${acc}%`, pgT("statAccuracy", "Practice accuracy"), acc === null ? none : "")}
        ${stat(standard.length ? String(answered) : "—", pgT("statAnswered", "Questions answered"), standard.length ? "" : none)}
      </div>
      <div class="pg-overall">
        <div class="pg-overall-head">
          <span class="pg-overall-label">${pgEsc(pgT("overallLabel", "Curriculum completed"))}</span>
          <span class="pg-overall-pct">${pct}%</span>
        </div>
        ${pgBar(pct, pgT("overallLabel", "Curriculum completed"))}
      </div>
    </section>`;
}

function pgCurriculumHtml(completedSet, nextLesson) {
  const parts = QG_CURRICULUM.parts.map((part) => {
    const done = part.lessons.filter((l) => completedSet.has(l.id)).length;
    const total = part.lessons.length;
    const pct = qgGetPartProgressPercent(part, completedSet);
    const open = nextLesson && nextLesson.partId === part.id;
    const rows = part.lessons.map((lesson) => {
      const status = completedSet.has(lesson.id) ? "completed" : "available";
      const isNext = nextLesson && nextLesson.id === lesson.id;
      return `
        <li>
          <a class="pg-lesson${isNext ? " is-next" : ""}" href="#/lesson/${part.slug}/${lesson.number}">
            <span class="pg-lesson-num">${lesson.id}</span>
            <span class="pg-lesson-titles">
              <span class="pg-lesson-title">${qgLocalizedLessonTitle(lesson)}</span>
              <span class="pg-lesson-ar ar" lang="ar">${lesson.titleAr}</span>
            </span>
            ${renderStatusBadge(status)}
          </a>
        </li>`;
    }).join("");
    return `
      <li>
        <details class="pg-part${done === total ? " is-complete" : ""}"${open ? " open" : ""}>
          <summary class="pg-part-summary">
            <span class="pg-part-num">${String(part.id).padStart(2, "0")}</span>
            <span class="pg-part-titles">
              <span class="pg-part-title">${qgLocalizedPartTitle(part)}</span>
              <span class="pg-part-ar ar" lang="ar">${part.titleAr}</span>
            </span>
            <span class="pg-part-meta">
              <span class="pg-part-count">${pgEsc(pgT("partCount", "{done} of {total} lessons", { done, total }))} · <strong>${pct}%</strong></span>
              ${pgBar(pct, qgLocalizedPartTitle(part))}
            </span>
            <span class="pg-part-chevron" aria-hidden="true"></span>
          </summary>
          <ol class="pg-lessons">${rows}</ol>
        </details>
      </li>`;
  }).join("");

  return `
    <section class="pg-section pg-curriculum" aria-labelledby="pg-h-curriculum">
      <h2 class="qx-section-title" id="pg-h-curriculum">${pgEsc(pgT("curriculumTitle", "Curriculum progress"))}</h2>
      <p class="qx-hint">${pgEsc(pgT("curriculumHint", "Open a part to see its lessons. Select any lesson to open it."))}</p>
      <ol class="pg-parts">${parts}</ol>
    </section>`;
}

function pgPracticeHtml(standard) {
  if (!standard.length) {
    return `
      <section class="pg-section pg-practice" aria-labelledby="pg-h-practice">
        <h2 class="qx-section-title" id="pg-h-practice">${pgEsc(pgT("practiceTitle", "Practice performance"))}</h2>
        <div class="pg-empty">
          <p>${pgEsc(pgT("practiceEmpty", "You haven't completed a practice session yet. Your accuracy in each of the five practice categories will appear here."))}</p>
          <a class="btn btn-secondary btn-sm" href="#/practice">${pgEsc(pgT("goToPractice", "Go to Practice"))}</a>
        </div>
      </section>`;
  }

  const answered = pgSum(standard, "answered");
  const correct = pgSum(standard, "correct");
  const acc = pgAccuracy(correct, answered);

  const cats = QG_PRACTICE_CATEGORY_IDS.map((cat) => {
    const mine = standard.filter((a) => a.category === cat);
    const name = pxCategoryName(cat);
    if (!mine.length) {
      return `
        <li class="pg-cat is-new">
          <div class="pg-cat-head"><span class="pg-cat-name">${pgEsc(name)}</span><a class="px-link-btn" href="#/practice/${cat}">${pgEsc(pgT("startCategory", "Start"))}</a></div>
          <p class="pg-cat-meta">${pgEsc(pgT("notPractised", "Not practised yet"))}</p>
        </li>`;
    }
    const ca = pgSum(mine, "answered"), cc = pgSum(mine, "correct");
    const cacc = pgAccuracy(cc, ca);
    const last = mine[mine.length - 1];
    return `
      <li class="pg-cat">
        <div class="pg-cat-head"><span class="pg-cat-name">${pgEsc(name)}</span><span class="pg-cat-acc">${cacc === null ? "—" : `${cacc}%`}</span></div>
        ${pgBar(cacc === null ? 0 : cacc, name)}
        <p class="pg-cat-meta">${pgEsc(pgT("catMeta", "{c} correct of {a} answered", { c: cc, a: ca }))} · ${pgEsc(mine.length === 1 ? pgT("oneSession", "1 session") : pgT("nSessions", "{n} sessions", { n: mine.length }))} · ${pgEsc(pgT("lastScore", "last session {pct}%", { pct: last.percent }))}</p>
      </li>`;
  }).join("");

  return `
    <section class="pg-section pg-practice" aria-labelledby="pg-h-practice">
      <h2 class="qx-section-title" id="pg-h-practice">${pgEsc(pgT("practiceTitle", "Practice performance"))}</h2>
      <dl class="pg-practice-totals">
        <div><dt>${pgEsc(pgT("statSessions", "Practice sessions"))}</dt><dd>${standard.length}</dd></div>
        <div><dt>${pgEsc(pgT("statAnswered", "Questions answered"))}</dt><dd>${answered}</dd></div>
        <div><dt>${pgEsc(pgT("statAccuracy", "Practice accuracy"))}</dt><dd>${acc === null ? "—" : `${acc}%`}</dd></div>
      </dl>
      <ul class="pg-cats">${cats}</ul>
      <p class="qx-hint">${pgEsc(pgT("practiceNote", "Accuracy is correct answers out of answered questions in standard sessions. Sessions of missed questions are listed under recent activity but not counted here."))}</p>
    </section>`;
}

function pgActivityHtml(attempts, completedIds) {
  const sessions = attempts.filter((a) => typeof a.finishedAt === "number").slice().sort((x, y) => y.finishedAt - x.finishedAt).slice(0, PG_RECENT_MAX);
  const lessons = completedIds.slice(-PG_RECENT_VISIBLE).reverse();

  if (!sessions.length && !lessons.length) {
    return `
      <section class="pg-section pg-activity" aria-labelledby="pg-h-activity">
        <h2 class="qx-section-title" id="pg-h-activity">${pgEsc(pgT("activityTitle", "Recent activity"))}</h2>
        <div class="pg-empty"><p>${pgEsc(pgT("activityEmpty", "No activity yet. Lessons you complete and practice sessions you finish will be listed here."))}</p></div>
      </section>`;
  }

  const sessionItems = sessions.map((a, i) => `
    <li class="pg-act"${i >= PG_RECENT_VISIBLE ? " hidden" : ""}>
      <span class="pg-act-type">${pgEsc(a.kind === "review" ? pgT("actReview", "Missed-questions practice") : pgT("actPractice", "Practice session"))}</span>
      <span class="pg-act-what">${pgEsc(pxCategoryName(a.category))}</span>
      <span class="pg-act-date">${pgEsc(pxFormatDate(a.finishedAt))}</span>
      <span class="pg-act-result">${pgEsc(pxT("scoreShort", "{c} of {t}", { c: a.correct, t: a.total }))} · <strong>${a.percent}%</strong></span>
    </li>`).join("");

  const lessonItems = lessons.map((id) => {
    const info = qcLessonInfo(id);
    return `
      <li class="pg-act">
        <span class="pg-act-type">${pgEsc(pgT("actLesson", "Lesson completed"))}</span>
        <a class="pg-act-what" href="${info.href}">${pgEsc(pgT("lessonN", "Lesson {id}", { id }))} · ${qgLocalizedLessonTitle(info.lesson)}</a>
      </li>`;
  }).join("");

  return `
    <section class="pg-section pg-activity" aria-labelledby="pg-h-activity">
      <h2 class="qx-section-title" id="pg-h-activity">${pgEsc(pgT("activityTitle", "Recent activity"))}</h2>
      <h3 class="pg-sub">${pgEsc(pgT("practiceSessionsTitle", "Practice sessions"))}</h3>
      ${sessions.length ? `
        <ul class="pg-acts" id="pg-sessions">${sessionItems}</ul>
        ${sessions.length > PG_RECENT_VISIBLE ? `<button type="button" class="px-link-btn pg-more" data-action="pg-more">${pgEsc(pgT("showMore", "Show more"))}</button>` : ""}`
        : `<p class="pg-empty-line">${pgEsc(pgT("noSessions", "No practice sessions yet."))} <a href="#/practice">${pgEsc(pgT("goToPractice", "Go to Practice"))}</a></p>`}
      <h3 class="pg-sub">${pgEsc(pgT("lessonsTitle", "Lessons completed most recently"))}</h3>
      ${lessons.length ? `
        <ul class="pg-acts">${lessonItems}</ul>
        <p class="qx-hint">${pgEsc(pgT("lessonsNoDate", "Lesson completions are saved without a date, so they are listed in the order you completed them."))}</p>`
        : `<p class="pg-empty-line">${pgEsc(pgT("noLessons", "No lessons completed yet."))}</p>`}
    </section>`;
}

/**
 * One rule-based suggestion. The app does not record unfinished lessons, so
 * the "continue an unfinished lesson" rule never applies yet; the order is:
 * next uncompleted lesson -> weakest practice category -> start practising.
 */
function pgRecommendation(nextLesson, standard) {
  if (nextLesson) {
    const info = qcLessonInfo(nextLesson.id);
    const first = nextLesson.id === qgFlattenLessons()[0].id;
    return {
      title: first ? pgT("recStartTitle", "Begin your first lesson") : pgT("recNextTitle", "Continue your learning path"),
      text: pgT("recNextText", "Next in the curriculum: Lesson {id} — {title}", { id: nextLesson.id, title: qgLocalizedLessonTitle(nextLesson) }),
      ar: nextLesson.titleAr,
      href: info.href,
      action: first ? pgT("startLesson", "Start lesson") : pgT("openLesson", "Open lesson")
    };
  }
  let weakest = null;
  for (const cat of QG_PRACTICE_CATEGORY_IDS) {
    const mine = standard.filter((a) => a.category === cat);
    const answered = pgSum(mine, "answered");
    if (answered < PG_MIN_ANSWERED_FOR_RECOMMENDATION) continue;
    const acc = pgAccuracy(pgSum(mine, "correct"), answered);
    if (!weakest || acc < weakest.acc) weakest = { cat, acc };
  }
  if (weakest) {
    return {
      title: pgT("recReviseTitle", "Every lesson completed — keep it fresh"),
      text: pgT("recReviseText", "{cat} is your lowest practice accuracy at {pct}%. A short session will help.", { cat: pxCategoryName(weakest.cat), pct: weakest.acc }),
      href: `#/practice/${weakest.cat}`,
      action: pgT("practiseCategory", "Practise {cat}", { cat: pxCategoryName(weakest.cat) })
    };
  }
  return {
    title: pgT("recPracticeTitle", "Every lesson completed — now practise"),
    text: pgT("recPracticeText", "Practice sessions show which areas are secure and which need another look."),
    href: "#/practice",
    action: pgT("goToPractice", "Go to Practice")
  };
}

function renderProgressPage() {
  const flat = qgFlattenLessons();
  const completedIds = pgCompletedIds(flat);
  const completedSet = new Set(completedIds);
  const nextLesson = qgGetCurrentLesson(completedSet, flat);
  const attempts = pgAttempts();
  const standard = attempts.filter((a) => a.kind !== "review");
  const rec = pgRecommendation(nextLesson, standard);

  return `
    <div class="page-header">
      <span class="eyebrow">${pgEsc(pgT("eyebrow", "Progress"))}</span>
      <h1>${pgEsc(pgT("title", "Your learning progress"))}</h1>
      <p>${pgEsc(pgT("intro", "Your lessons across the {parts} parts of the curriculum, and how you are doing in practice.", { parts: QG_CURRICULUM.parts.length }))}</p>
    </div>
    ${pgSummaryHtml(completedIds.length, flat.length, standard)}
    <div class="pg-layout">
      <div class="pg-main">${pgCurriculumHtml(completedSet, nextLesson)}</div>
      <div class="pg-side">
        ${pgPracticeHtml(standard)}
        ${pgActivityHtml(attempts, completedIds)}
      </div>
    </div>
    <section class="pg-rec" aria-labelledby="pg-h-rec">
      <span class="eyebrow">${pgEsc(pgT("recEyebrow", "Continue learning"))}</span>
      <h2 class="pg-rec-title" id="pg-h-rec">${pgEsc(rec.title)}</h2>
      <p class="pg-rec-text">${pgEsc(rec.text)}${rec.ar ? ` <span class="ar pg-rec-ar" lang="ar">${rec.ar}</span>` : ""}</p>
      <a class="btn btn-primary" href="${rec.href}">${pgEsc(rec.action)} ${QG_ICON_ARROW_RIGHT}</a>
    </section>
    <p class="qx-hint pg-privacy">${pgEsc(pgT("privacy", "Your learning progress is saved on this device."))}</p>
  `;
}

document.addEventListener("click", (event) => {
  const btn = event.target.closest('[data-action="pg-more"]');
  if (!btn) return;
  document.querySelectorAll("#pg-sessions .pg-act[hidden]").forEach((el) => { el.hidden = false; });
  btn.remove();
});
