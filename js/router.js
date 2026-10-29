/* ==========================================================================
   QURRA Grammar — Hash router
   Phase 2 adds two dynamic routes (Part detail, Lesson preview) on top of
   the Phase 1 static shell routes. Qur'an / Practice / Progress / Settings
   are still placeholders — those screens belong to later phases.
   ========================================================================== */

const QG_STATIC_ROUTES = {
  "#/home": { titleKey: "router.staticRouteTitles.home", titleFallback: "Home", render: renderHomePage },
  "#/learning-path": { titleKey: "router.staticRouteTitles.learningPath", titleFallback: "Learning Path", render: renderLearningPathPage },
  "#/quran": {
    titleKey: "router.staticRouteTitles.quran", titleFallback: "Qur'an",
    render: () => renderComingSoonPage(
      qgT("router.comingSoonQuran.title", "Qur'an Explorer"),
      qgT("router.comingSoonQuran.desc", "Browse the Qur'an alongside grammar notes.")
    )
  },
  "#/practice": {
    titleKey: "router.staticRouteTitles.practice", titleFallback: "Practice",
    render: () => renderComingSoonPage(
      qgT("router.comingSoonPractice.title", "Practice"),
      qgT("router.comingSoonPractice.desc", "Targeted exercises for each grammar concept.")
    )
  },
  "#/progress": {
    titleKey: "router.staticRouteTitles.progress", titleFallback: "Progress",
    render: () => renderComingSoonPage(
      qgT("router.comingSoonProgress.title", "Progress"),
      qgT("router.comingSoonProgress.desc", "Track mastery across all nine parts of the curriculum.")
    )
  },
  "#/settings": { titleKey: "router.staticRouteTitles.settings", titleFallback: "Settings", render: renderSettingsPage }
};

/* ---------------------------------------------------------------------- */
/* Page renderers                                                         */
/* ---------------------------------------------------------------------- */

function renderHomePage() {
  const completedSet = qgCompletedSet();
  const flat = qgFlattenLessons();
  const currentLesson = qgGetCurrentLesson(completedSet, flat);

  let continueBlock;
  if (!currentLesson) {
    continueBlock = renderCompletedCard(flat.length);
  } else {
    const part = QG_CURRICULUM.parts.find((p) => p.id === currentLesson.partId);
    const partProgress = qgGetPartProgressPercent(part, completedSet);
    const isFresh = completedSet.size === 0;
    continueBlock = renderContinueCard(currentLesson, part, partProgress, isFresh);
  }

  const partsGrid = QG_CURRICULUM.parts.map((part) => {
    const status = qgGetPartStatus(part, completedSet, flat);
    const pct = qgGetPartProgressPercent(part, completedSet);
    return renderCurriculumCard(part, status, pct);
  }).join("");

  return `
    <section class="hero">
      <span class="beta-badge">
        <span class="beta-badge-label">${qgT("router.homePage.betaLabel", "BETA VERSION")}</span>
        <span class="beta-badge-sep" aria-hidden="true">&middot;</span>
        <span class="beta-badge-status">${qgT("router.homePage.betaStatus", "Verification in progress")}</span>
      </span>
      <span class="eyebrow hero-eyebrow">${qgT("router.homePage.heroTagline", "Arabic Grammar Through the Qur'an")}</span>
      <h1 class="hero-heading">${qgT("router.homePage.heroHeading", "Understand the Structure of Arabic Sentences.")}</h1>
      <p class="hero-desc">${qgT("router.homePage.heroDesc", "Learn how Arabic words work together to form sentences through real Qur'anic examples.")}</p>
    </section>

    ${continueBlock}

    <section>
      <div class="section-header">
        <h2>${qgT("router.homePage.yourLearningPath", "Your Learning Path")}</h2>
        <a href="#/learning-path" class="btn btn-tertiary">${qgT("router.homePage.viewFullPath", "View full path &rarr;")}</a>
      </div>
      <div class="card-grid">
        ${partsGrid}
      </div>
    </section>

    <section>
      <div class="section-header">
        <h2>${qgT("router.homePage.quranConnectionHeading", "Qur'an Connection")}</h2>
      </div>
      ${renderQuranCard(qgGetHomeQuranExample())}
    </section>
  `;
}

function renderLearningPathPage() {
  const completedSet = qgCompletedSet();
  const flat = qgFlattenLessons();
  const totalCompleted = completedSet.size;
  const totalLessons = flat.length;

  const items = QG_CURRICULUM.parts.map((part) => {
    const status = qgGetPartStatus(part, completedSet, flat);
    const pct = qgGetPartProgressPercent(part, completedSet);
    const completedCount = part.lessons.filter((l) => completedSet.has(l.id)).length;
    return renderPartCard(part, status, pct, completedCount);
  }).join("");

  const progressLine = qgT(
    "router.learningPathPage.overallProgressLine",
    `Overall progress: ${totalCompleted} / ${totalLessons} lessons`,
    { completed: totalCompleted, total: totalLessons }
  );
  const provisionalHtml = QG_CURRICULUM.provisional
    ? `<span class="provisional-note">${qgT("router.learningPathPage.provisionalNote", "(lesson counts provisional — final counts land as each part is authored)")}</span>`
    : "";

  return `
    <div class="page-header">
      <span class="eyebrow">${qgT("router.learningPathPage.eyebrowCurriculum", "Curriculum")}</span>
      <h1>${qgT("router.learningPathPage.heading", "Your Learning Path")}</h1>
      <p>${qgT("router.learningPathPage.intro", "Nine parts, moving from the foundation of a sentence to the smallest particles that shape its meaning. Complete each part in order to unlock the next.")}</p>
      <p class="overall-progress-line">${progressLine} ${provisionalHtml}</p>
    </div>

    ${renderCurriculumMap(QG_CURRICULUM.parts, completedSet, flat)}

    <ol class="journey">
      ${items}
    </ol>
  `;
}

function renderPartPage(slug) {
  const part = qgGetPartBySlug(slug);
  if (!part) return renderNotFoundPage();

  const completedSet = qgCompletedSet();
  const flat = qgFlattenLessons();
  const completedCount = part.lessons.filter((l) => completedSet.has(l.id)).length;

  const rows = part.lessons.map((lesson) => {
    const status = qgGetLessonStatus(lesson.id, completedSet, flat);
    return renderLessonRow(lesson, part, status);
  }).join("");

  const partNumPadded = String(part.id).padStart(2, "0");
  const lessonsCompleteLine = qgT(
    "router.partPage.lessonsCompleteLine",
    `${completedCount} / ${part.lessons.length} lessons complete`,
    { completed: completedCount, total: part.lessons.length }
  );

  return `
    <a class="back-link" href="#/learning-path">${QG_ICON_ARROW_LEFT} ${qgT("router.partPage.backLinkLabel", "Learning Path")}</a>
    <div class="page-header part-header">
      <span class="eyebrow">${qgT("router.partPage.eyebrowPart", `Part ${partNumPadded}`, { num: partNumPadded })}</span>
      <h1 class="part-header-titles">
        <span class="part-header-en">${qgLocalizedPartTitle(part)}</span>
        <span class="part-header-ar ar">${part.titleAr}</span>
      </h1>
      <p>${qgLocalizedPartDesc(part)}</p>
      <p class="overall-progress-line">${lessonsCompleteLine}</p>
    </div>

    <section>
      <div class="section-header">
        <h2>${qgT("router.partPage.yourLessonsHeading", "Your Lessons")}</h2>
      </div>
      <div class="lesson-list">
        ${rows}
      </div>
    </section>
  `;
}

function renderLessonPage(slug, lessonNumber) {
  const part = qgGetPartBySlug(slug);
  const lesson = qgGetLessonInPart(part, lessonNumber);
  if (!part || !lesson) return renderNotFoundPage();

  const completedSet = qgCompletedSet();
  const flat = qgFlattenLessons();
  // Every lesson is directly reachable — no "locked" gate — whether the
  // learner arrived by clicking a row or by typing/bookmarking the URL
  // directly, since both paths go through this same function.
  const status = qgGetLessonStatus(lesson.id, completedSet, flat);

  // Lessons with real content get the interactive experience. Everything
  // else still falls through to the preview placeholder below.
  const content = qgGetActiveLessonContent(lesson.id);
  if (content) {
    qgInitLessonSession(part, lesson, content);
    return `<div id="lesson-step-mount">${qgLessonStepHTML()}</div>`;
  }

  const isCompleted = status === "completed";
  const partTitle = qgLocalizedPartTitle(part);
  const lessonNumLabel = qgT("router.lessonPreview.eyebrowLessonNum", `Lesson ${lesson.number}`, { num: lesson.number });
  const durationEstimate = qgT("router.lessonPreview.durationEstimate", `~${lesson.durationMin} min &middot; estimate`, { min: lesson.durationMin });

  return `
    <a class="back-link" href="#/learn/${part.slug}">${QG_ICON_ARROW_LEFT} ${partTitle}</a>
    <div class="lesson-preview">
      <span class="eyebrow">${lessonNumLabel}</span>
      <p class="lesson-preview-ar ar">${lesson.titleAr}</p>
      <h1 class="lesson-preview-title">${qgLocalizedLessonTitle(lesson)}</h1>

      <div class="lesson-preview-block">
        <h4>${qgT("router.lessonPreview.whatYoullLearn", "What you'll learn")}</h4>
        <p>${qgLocalizedLessonDesc(lesson)}</p>
      </div>

      <div class="lesson-preview-grid">
        <div class="lesson-preview-block">
          <h4>${qgT("router.lessonPreview.learningObjective", "Learning objective")}</h4>
          <p class="placeholder-text">${qgT("router.lessonPreview.placeholderPhase3", "[Placeholder — added in Phase 3]")}</p>
        </div>
        <div class="lesson-preview-block">
          <h4>${qgT("router.lessonPreview.quranConnection", "Qur'an connection")}</h4>
          <p class="placeholder-text">${qgT("router.lessonPreview.placeholderPhase4", "[Placeholder — added in Phase 4]")}</p>
        </div>
        <div class="lesson-preview-block">
          <h4>${qgT("router.lessonPreview.estimatedTime", "Estimated time")}</h4>
          <p>${durationEstimate}</p>
        </div>
      </div>

      <div class="lesson-preview-actions">
        <button class="btn btn-primary" disabled title="${qgT("router.lessonPreview.startLessonTooltip", "The real lesson experience arrives in Phase 3")}">${qgT("router.lessonPreview.startLessonButton", "Start Lesson")}</button>
        ${isCompleted
          ? `<span class="qg-badge is-completed">${QG_ICON_CHECK} ${qgT("render.statusBadge.completed", "Completed")}</span>`
          : `<button class="btn btn-tertiary" data-action="mark-complete" data-lesson-id="${lesson.id}" data-part-slug="${part.slug}" data-lesson-number="${lesson.number}">${qgT("router.lessonPreview.markCompleteButton", "Mark lesson complete (demo)")}</button>`
        }
      </div>
      <p class="lesson-preview-demo-note">${qgT("router.lessonPreview.demoNote", "The Start Lesson button is disabled on purpose — this screen only proves the navigation flow. \"Mark complete\" is a Phase 2 demo control standing in for real lesson completion, so you can see the sequential unlock behavior.")}</p>
    </div>
  `;
}

function renderComingSoonPage(title, desc) {
  return `
    <div class="page-header">
      <span class="eyebrow">${qgT("router.comingSoonPageGeneric.eyebrow", "Coming soon")}</span>
      <h1>${title}</h1>
      <p>${desc}</p>
    </div>
    <div class="curriculum-card is-locked" style="max-width:520px;">
      <p class="curriculum-card-desc" style="margin:0;">${qgT("router.comingSoonPageGeneric.placardNote", "This screen is planned for a later build phase and isn't part of the current shell.")}</p>
    </div>
  `;
}

function renderNotFoundPage() {
  return `
    <div class="page-header">
      <span class="eyebrow">${qgT("router.notFoundPage.eyebrow", "Not found")}</span>
      <h1>${qgT("router.notFoundPage.heading", "That page doesn't exist")}</h1>
      <p><a href="#/home" class="btn btn-tertiary">${qgT("router.notFoundPage.backHomeLink", "Back to Home &rarr;")}</a></p>
    </div>
  `;
}

/**
 * Settings page: a simple language selector, built from the existing
 * button/card visual style — no new CSS. Clicking a language button is
 * handled by the delegated click listener below (data-action="set-language"),
 * which calls qgSetLanguage() and re-renders the current route (still
 * "#/settings"), so the page simply redraws with the new language active.
 */
function renderSettingsPage() {
  const lang = qgGetLanguage();
  return `
    <div class="page-header">
      <span class="eyebrow">${qgT("router.staticRouteTitles.settings", "Settings")}</span>
      <h1>${qgT("router.staticRouteTitles.settings", "Settings")}</h1>
      <p>${qgT("router.comingSoonSettings.desc", "Preferences for QURRA Grammar.")}</p>
    </div>
    <section>
      <div class="section-header">
        <h2>${qgT("settingsPage.languageHeading", "Language")}</h2>
      </div>
      <div class="curriculum-card" style="max-width:420px; padding:1.25rem;">
        <div style="display:flex; flex-direction:column; gap:0.6rem;">
          <!-- "English" / "Bahasa Melayu" are language endonyms (each
               language's own name for itself) and are intentionally not
               routed through qgT() — a language picker conventionally
               shows each option in its own language regardless of the
               UI's current language, and ui-ms.json supplies no
               translation for these labels anyway. -->
          <button type="button" class="btn ${lang === "en" ? "btn-primary" : "btn-secondary"}" data-action="set-language" data-lang="en">English</button>
          <button type="button" class="btn ${lang === "ms" ? "btn-primary" : "btn-secondary"}" data-action="set-language" data-lang="ms">Bahasa Melayu</button>
        </div>
      </div>
    </section>
  `;
}

/* ---------------------------------------------------------------------- */
/* Route matching                                                         */
/* ---------------------------------------------------------------------- */

function qgMatchRoute(hash) {
  if (QG_STATIC_ROUTES[hash]) {
    const route = QG_STATIC_ROUTES[hash];
    return { title: qgT(route.titleKey, route.titleFallback), render: route.render, navRoute: hash };
  }

  const partMatch = hash.match(/^#\/learn\/([a-z0-9-]+)$/);
  if (partMatch) {
    const part = qgGetPartBySlug(partMatch[1]);
    return {
      title: part ? qgLocalizedPartTitle(part) : qgT("router.notFoundFallbackTitle", "Not found"),
      render: () => renderPartPage(partMatch[1]),
      navRoute: "#/learning-path"
    };
  }

  const lessonMatch = hash.match(/^#\/lesson\/([a-z0-9-]+)\/(\d+)$/);
  if (lessonMatch) {
    const part = qgGetPartBySlug(lessonMatch[1]);
    const lesson = qgGetLessonInPart(part, lessonMatch[2]);
    return {
      title: lesson ? qgLocalizedLessonTitle(lesson) : qgT("router.notFoundFallbackTitle", "Not found"),
      render: () => renderLessonPage(lessonMatch[1], lessonMatch[2]),
      navRoute: "#/learning-path"
    };
  }

  return { title: qgT("router.staticRouteTitles.home", "Home"), render: renderHomePage, navRoute: "#/home" };
}

function qgUpdateActiveNav(navRoute) {
  document.querySelectorAll("[data-nav-link]").forEach((el) => {
    const target = el.getAttribute("href");
    el.classList.toggle("is-active", target === navRoute);
  });
}

function qgRenderRoute() {
  const hash = window.location.hash || "#/home";
  const match = qgMatchRoute(hash);
  const mount = document.getElementById("page-content");
  mount.innerHTML = match.render();
  document.title = `${match.title} · QURRA Grammar`;
  qgUpdateActiveNav(match.navRoute);
  window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
}

/* ---------------------------------------------------------------------- */
/* Delegated click handler for in-page demo + lesson actions              */
/* ---------------------------------------------------------------------- */

function qgRerenderLessonBody(scrollTop) {
  const mount = document.getElementById("lesson-step-mount");
  if (!mount) return;
  mount.innerHTML = qgLessonStepHTML();
  if (scrollTop) {
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }
}

document.addEventListener("click", (event) => {
  const langBtn = event.target.closest('[data-action="set-language"]');
  if (langBtn) {
    qgSetLanguage(langBtn.getAttribute("data-lang")); // re-renders the current route in place
    return;
  }

  const markCompleteBtn = event.target.closest('[data-action="mark-complete"]');
  if (markCompleteBtn) {
    qgMarkLessonComplete(markCompleteBtn.getAttribute("data-lesson-id"));
    qgRenderRoute(); // Phase 2 demo control — reflects instantly by re-rendering the whole page.
    return;
  }

  const nextBtn = event.target.closest('[data-action="lesson-next"]');
  if (nextBtn) {
    qgGoNext();
    qgRerenderLessonBody(true);
    return;
  }

  const prevBtn = event.target.closest('[data-action="lesson-prev"]');
  if (prevBtn) {
    qgGoPrevious();
    qgRerenderLessonBody(true);
    return;
  }

  const noticeBtn = event.target.closest('[data-action="notice-answer"]');
  if (noticeBtn) {
    qgSetNoticeAnswer(noticeBtn.getAttribute("data-option-id"));
    qgRerenderLessonBody(false);
    return;
  }

  const practiceBtn = event.target.closest('[data-action="practice-answer"]');
  if (practiceBtn) {
    const raw = practiceBtn.getAttribute("data-value");
    const value = raw === "true" ? true : raw === "false" ? false : raw;
    qgSetPracticeAnswer(practiceBtn.getAttribute("data-question-id"), value);
    qgRerenderLessonBody(false);
    return;
  }

  const challengeBtn = event.target.closest('[data-action="challenge-answer"]');
  if (challengeBtn) {
    qgSetChallengeAnswer(challengeBtn.getAttribute("data-option-id"));
    qgRerenderLessonBody(false);
    return;
  }

  const quranModeBtn = event.target.closest('[data-action="quran-set-mode"]');
  if (quranModeBtn) {
    qgSetQuranMode(quranModeBtn.getAttribute("data-instance"), quranModeBtn.getAttribute("data-mode"));
    qgRerenderLessonBody(false);
    return;
  }

  const quranWordBtn = event.target.closest('[data-action="quran-word-select"]');
  if (quranWordBtn) {
    qgHandleQuranWordTap(quranWordBtn.getAttribute("data-instance"), quranWordBtn.getAttribute("data-word-id"));
    qgRerenderLessonBody(false);
    return;
  }
});

window.addEventListener("hashchange", qgRenderRoute);
