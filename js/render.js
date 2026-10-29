/* ==========================================================================
   QURRA Grammar — Render helpers
   Small template functions returning HTML strings. No framework.
   ========================================================================== */

const QG_ICON_LOCK = `<svg class="qg-badge-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`;
const QG_ICON_CHECK = `<svg class="qg-badge-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M4 12.5 9.5 18 20 6"/></svg>`;
const QG_ICON_CIRCLE = `<svg class="qg-badge-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="7.5"/></svg>`;
const QG_ICON_ARROW_LEFT = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" style="width:16px;height:16px;"><path d="M15 5 8 12l7 7"/></svg>`;

/**
 * Small state badge used on lesson rows and part cards.
 * status: "completed" | "available" | "active" (part-level) — every
 * lesson/part is reachable now, so there is no "locked" state to badge.
 */
function renderStatusBadge(status) {
  if (status === "completed") {
    return `<span class="qg-badge is-completed">${QG_ICON_CHECK} ${qgT("render.statusBadge.completed", "Completed")}</span>`;
  }
  return `<span class="qg-badge is-available">${QG_ICON_CIRCLE} ${qgT("render.statusBadge.notStarted", "Not started")}</span>`;
}

/**
 * A CurriculumCard, used in the Home "Your Learning Path" grid.
 * Lighter-weight than the full PartCard on the Learning Path page.
 */
function renderCurriculumCard(part, status, progressPct) {
  const stateClass = status === "completed" ? "is-completed" : "is-active";
  const badge = status === "completed" ? QG_ICON_CHECK : "";

  const partTitle = qgLocalizedPartTitle(part);
  return `
    <article class="curriculum-card ${stateClass}" data-part="${part.slug}">
      <a href="#/learn/${part.slug}" class="curriculum-card-link" aria-label="${partTitle}">
        <div class="curriculum-card-top">
          <span class="curriculum-card-number">${String(part.id).padStart(2, "0")} ${badge}</span>
          <div class="qg-progress-ring" style="--progress-value:${progressPct}%">${progressPct}%</div>
        </div>
        <div class="curriculum-card-titles">
          <span class="curriculum-card-title-ar ar">${part.titleAr}</span>
          <span class="curriculum-card-title-en">${partTitle}</span>
        </div>
        <p class="curriculum-card-desc">${qgLocalizedPartDesc(part)}</p>
        <div class="curriculum-card-meta">
          <span class="curriculum-card-lessoncount">${qgT("render.curriculumCard.lessonCount", `${part.lessons.length} lessons`, { n: part.lessons.length })}</span>
        </div>
      </a>
    </article>
  `;
}

/**
 * The richer PartCard used on the Learning Path screen (journey row).
 */
function renderPartCard(part, status, progressPct, completedCount) {
  const stateClass = status === "completed" ? "is-completed" : "is-active";

  const lessonsCompleteLine = qgT(
    "render.partCard.lessonsCompleteLine",
    `${completedCount} / ${part.lessons.length} lessons complete`,
    { completed: completedCount, total: part.lessons.length }
  );
  const partButtonLabel = qgT("render.partCard.startPart", "Start Part →");

  return `
    <li class="journey-item ${stateClass}" data-part="${part.slug}">
      <span class="journey-node">${String(part.id).padStart(2, "0")}</span>
      <div class="journey-card">
        <div class="journey-card-main">
          <div class="journey-card-titles">
            <div class="journey-card-titleline">
              <span class="curriculum-card-title-en">${qgLocalizedPartTitle(part)}</span>
              ${renderStatusBadge(status === "active" ? "available" : status)}
            </div>
            <span class="curriculum-card-title-ar ar">${part.titleAr}</span>
            <p class="journey-card-desc">${qgLocalizedPartDesc(part)}</p>
            <p class="journey-card-progressline">${lessonsCompleteLine}</p>
          </div>
        </div>
        <div class="journey-card-meta">
          <div class="qg-progress" style="width:96px">
            <div class="qg-progress-track">
              <div class="qg-progress-fill" style="--progress-value:${progressPct}%"></div>
            </div>
          </div>
          <a class="btn btn-secondary on-light btn-sm" href="#/learn/${part.slug}">
            ${partButtonLabel}
          </a>
        </div>
      </div>
    </li>
  `;
}

/**
 * One row in a Part detail page's lesson list.
 */
function renderLessonRow(lesson, part, status) {
  const durationEstimate = qgT("render.lessonRow.durationEstimate", `~${lesson.durationMin} min &middot; estimate`, { min: lesson.durationMin });
  const inner = `
    <div class="lesson-row-top">
      <span class="lesson-row-number">${lesson.number}</span>
      <div class="lesson-row-titles">
        <span class="lesson-row-title-en">${qgLocalizedLessonTitle(lesson)}</span>
        <span class="lesson-row-title-ar ar">${lesson.titleAr}</span>
      </div>
      ${renderStatusBadge(status)}
    </div>
    <p class="lesson-row-desc">${qgLocalizedLessonDesc(lesson)}</p>
    <span class="lesson-row-duration">${durationEstimate}</span>
  `;

  // Every lesson is directly reachable — always a real link, never a
  // non-interactive locked placeholder.
  return `<a class="lesson-row is-${status}" href="#/lesson/${part.slug}/${lesson.number}" data-lesson="${lesson.id}">${inner}</a>`;
}

/**
 * The Qur'an Example Card, visual only (no word-level interaction).
 */
function renderQuranCard(example) {
  return `
    <div class="quran-card">
      <div class="quran-card-ref">${example.surahEn} &middot; ${example.ayahRef}</div>
      <p class="quran-card-arabic ar-display">${example.arabic}</p>
      <p class="quran-card-translation">&ldquo;${example.translation}&rdquo;</p>
      ${example.topicLabel ? `<span class="quran-card-topic">${example.topicLabel}</span>` : ""}
    </div>
  `;
}

/**
 * The Continue Learning card on Home. `lesson` may be null (curriculum
 * fully complete) — handled by the caller before this is invoked.
 *
 * UI refinement note: the description line now always shows the actual
 * next lesson's own (localized) description — real curriculum data, same
 * qgLocalizedLessonDesc() helper used everywhere else — rather than the
 * previous generic "Start your journey..." sentence or a bare "Part N ·
 * Title" breadcrumb. The part name gets its own small label line instead.
 * No new business logic: still driven entirely by the lesson/part/progress
 * values the caller computes from qgGetCurrentLesson()/qgGetPartProgressPercent().
 */
function renderContinueCard(lesson, part, progressPct, isFresh) {
  const eyebrow = isFresh
    ? qgT("render.continueCard.eyebrowStartHere", "Start Here")
    : qgT("render.continueCard.eyebrowContinueLearning", "Continue Learning");
  const buttonLabel = isFresh
    ? qgT("render.continueCard.buttonStartLearning", "Start Learning")
    : qgT("render.continueCard.buttonContinueLearning", "Continue Learning");

  return `
    <div class="continue-card">
      <div class="continue-card-info">
        <span class="eyebrow">${eyebrow}</span>
        <div class="continue-card-headline">
          <span class="continue-card-number">${lesson.number}</span>
          <span class="continue-card-divider" aria-hidden="true"></span>
          <p class="continue-card-lesson-ar ar">${lesson.titleAr}</p>
        </div>
        <span class="continue-card-partlabel">${qgLocalizedPartTitle(part)}</span>
        <p class="continue-card-desc">${qgLocalizedLessonDesc(lesson)}</p>
        <div class="continue-card-progress">
          <div class="qg-progress">
            <div class="qg-progress-track on-dark">
              <div class="qg-progress-fill" style="--progress-value:${progressPct}%"></div>
            </div>
            <span class="qg-progress-label on-dark">${progressPct}%</span>
          </div>
        </div>
      </div>
      <div class="continue-card-side">
        <a class="btn btn-primary" href="#/lesson/${part.slug}/${lesson.number}">${buttonLabel}</a>
      </div>
    </div>
  `;
}

function renderCompletedCard(totalLessons) {
  const desc = qgT(
    "render.completedCard.desc",
    `You've completed all ${totalLessons} lessons in the QURRA Grammar V1 path. Real lesson content and review tools arrive in later phases.`,
    { total: totalLessons }
  );
  return `
    <div class="continue-card">
      <div class="continue-card-info">
        <span class="eyebrow">${qgT("render.completedCard.eyebrow", "Curriculum Complete")}</span>
        <p class="continue-card-lesson-ar ar" style="font-size:1.5rem; margin: var(--space-2) 0 var(--space-3);">تمّ بحمد الله</p>
        <p class="continue-card-desc">${desc}</p>
      </div>
    </div>
  `;
}

/**
 * The subtle typographic curriculum map at the top of Learning Path.
 */
function renderCurriculumMap(parts, completedSet, flatLessons) {
  const items = parts.map((part, i) => {
    const status = qgGetPartStatus(part, completedSet, flatLessons);
    const cls = status === "completed" ? "is-completed" : "is-active";
    return `<span class="curriculum-map-item ${cls}">${qgLocalizedPartTitle(part)}</span>`;
  }).join(`<span class="curriculum-map-sep">&darr;</span>`);

  return `<div class="curriculum-map">${items}</div>`;
}
