/* ==========================================================================
   QURRA Grammar — Hash router
   Phase 2 adds two dynamic routes (Part detail, Lesson preview) on top of
   the Phase 1 static shell routes. Qur'an shows the learner-facing
   Qur'anic Examples (Phase 2B, js/quranExamples.js: #/quran Discover and
   #/quran/example/<T-id>[/<lesson id>]); the reviewer collection moved to
   #/quran/review (js/quranCollection.js). Practice is js/practice.js
   (#/practice landing, #/practice/<category> sessions). Progress is still
   a placeholder — that screen belongs to a later phase. The dedicated
   Settings route/page was removed (its only content, the language
   selector, was replaced by the persistent EN|BM switch in the header —
   see index.html's .lang-switch and js/i18n.js's qgSetLanguage()).
   ========================================================================== */

const QG_STATIC_ROUTES = {
  "#/home": { titleKey: "router.staticRouteTitles.home", titleFallback: "Home", render: renderHomePage },
  "#/learning-path": { titleKey: "router.staticRouteTitles.learningPath", titleFallback: "Learning Path", render: renderLearningPathPage },
  "#/quran": {
    titleKey: "router.staticRouteTitles.quran", titleFallback: "Qur'an",
    render: renderQuranDiscoverPage // js/quranExamples.js — learner-facing Qur'anic Examples (Discover)
  },
  "#/quran/review": {
    titleKey: "router.staticRouteTitles.quran", titleFallback: "Qur'an",
    render: renderQuranCollectionPage, // js/quranCollection.js — reviewer view (verification details)
    navRoute: "#/quran"
  },
  "#/practice": {
    titleKey: "router.staticRouteTitles.practice", titleFallback: "Practice",
    render: renderPracticePage // js/practice.js — Practice landing (sessions at #/practice/<category>)
  },
  "#/progress": {
    titleKey: "router.staticRouteTitles.progress", titleFallback: "Progress",
    render: () => renderComingSoonPage(
      qgT("router.comingSoonProgress.title", "Progress"),
      qgT("router.comingSoonProgress.desc", `Track mastery across all ${QG_CURRICULUM.parts.length} parts of the curriculum.`, { parts: QG_CURRICULUM.parts.length })
    )
  }
};

/* ---------------------------------------------------------------------- */
/* Page renderers                                                         */
/* ---------------------------------------------------------------------- */

function renderHomePage() {
  const completedSet = qgCompletedSet();
  const flat = qgFlattenLessons();
  const currentLesson = qgGetCurrentLesson(completedSet, flat);

  let continueBlock;
  let currentPartId = null;
  if (!currentLesson) {
    continueBlock = renderCompletedCard(flat.length);
  } else {
    const part = QG_CURRICULUM.parts.find((p) => p.id === currentLesson.partId);
    const partProgress = qgGetPartProgressPercent(part, completedSet);
    const isFresh = completedSet.size === 0;
    continueBlock = renderContinueCard(currentLesson, part, partProgress, isFresh);
    currentPartId = part.id;
  }

  // Home shows a preview of the first four parts (the full ten-part
  // curriculum lives on the Learning Path page, linked right beside it).
  // The part holding the learner's next lesson gets the highlighted state.
  const QG_HOME_PREVIEW_PARTS = 4;
  const partsGrid = QG_CURRICULUM.parts.slice(0, QG_HOME_PREVIEW_PARTS).map((part) => {
    const status = qgGetPartStatus(part, completedSet, flat);
    const pct = qgGetPartProgressPercent(part, completedSet);
    return renderCurriculumCard(part, status, pct, part.id === currentPartId);
  }).join("");

  return `
    <section class="hero">
      <div class="hero-media" aria-hidden="true"><div class="hero-media-art">${QG_HERO_ART_SVG}</div></div>
      <div class="hero-text">
      <span class="beta-badge">
        <span class="beta-badge-label">${qgT("router.homePage.betaLabel", "BETA VERSION")}</span>
        <span class="beta-badge-sep" aria-hidden="true">&middot;</span>
        <span class="beta-badge-status">${qgT("router.homePage.betaStatus", "Verification in progress")}</span>
      </span>
      <span class="eyebrow hero-eyebrow">${qgT("router.homePage.heroTagline", "Arabic Grammar Through the Qur'an")}</span>
      <h1 class="hero-heading">${qgT("router.homePage.heroHeading", "Understand the Structure of Arabic Sentences.")}</h1>
      <p class="hero-desc">${qgT("router.homePage.heroDesc", "Learn how Arabic words work together to form sentences through real Qur'anic examples.")}</p>
      </div>
    </section>

    ${continueBlock}

    <section class="home-path">
      <div class="section-header">
        <h2 class="section-title">${QG_ICON_BOOK}<span>${qgT("indexHtml.navLearningPath", "Learning Path")}</span></h2>
        <a href="#/learning-path" class="section-link">${qgT("router.homePage.viewFullCurriculum", "View Full Curriculum")} ${QG_ICON_ARROW_RIGHT}</a>
      </div>
      <div class="card-grid card-grid-preview">
        ${partsGrid}
      </div>
    </section>

    <section class="home-quran">
      <div class="section-header">
        <h2 class="section-title">${qgT("router.homePage.quranConnectionHeading", "Qur'an Connection")}</h2>
      </div>
      ${renderQuranCard(qgGetHomeQuranExample(), qgQuranExcerptLabelHtml(null, "home"))}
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
      <p>${qgT("router.learningPathPage.intro", `${QG_CURRICULUM.parts.length} parts and ${totalLessons} lessons, moving from the foundation of a sentence to the smallest particles that shape its meaning. Every lesson is open from the start — follow the path in order or go straight to any lesson. Your progress is saved as you complete each one.`, { parts: QG_CURRICULUM.parts.length, lessons: totalLessons })}</p>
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
      <p class="lesson-preview-demo-note">${qgT("router.lessonPreview.demoNote", "The Start Lesson button is disabled on purpose — this screen only proves the navigation flow. \"Mark complete\" is a Phase 2 demo control standing in for real lesson completion, so you can see progress tracking update.")}</p>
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

/* ---------------------------------------------------------------------- */
/* Route matching                                                         */
/* ---------------------------------------------------------------------- */

function qgMatchRoute(hash) {
  if (QG_STATIC_ROUTES[hash]) {
    const route = QG_STATIC_ROUTES[hash];
    return { title: qgT(route.titleKey, route.titleFallback), render: route.render, navRoute: route.navRoute || hash };
  }

  const exampleMatch = hash.match(/^#\/quran\/example\/(T\d{3})(?:\/(\d+\.\d+))?$/);
  if (exampleMatch) {
    return {
      title: qxExampleTitle(exampleMatch[1]),
      render: () => renderQuranExamplePage(exampleMatch[1], exampleMatch[2]),
      navRoute: "#/quran"
    };
  }

  const practiceMatch = hash.match(/^#\/practice\/([a-z]+)$/);
  if (practiceMatch && QG_PRACTICE_BANK[practiceMatch[1]]) {
    return {
      title: pxSessionTitle(practiceMatch[1]),
      render: () => renderPracticeSessionPage(practiceMatch[1]),
      navRoute: "#/practice"
    };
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
      render: () => qxReturnLinkHtml(hash) + renderLessonPage(lessonMatch[1], lessonMatch[2]), // optional "Back to the Qur'anic example" link (js/quranExamples.js)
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
  qxNoteRoute(hash);
  pxNoteRoute(hash); // leaving a practice session ends it (js/practice.js)
  const match = qgMatchRoute(hash);
  const mount = document.getElementById("page-content");
  mount.innerHTML = match.render();
  qgIsolateArabicText(mount);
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
  qgIsolateArabicText(mount);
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
