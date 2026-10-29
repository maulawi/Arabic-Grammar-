/* ==========================================================================
   QURRA Grammar — App entry point
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  if (!window.location.hash) {
    window.location.hash = "#/home";
  }
  // Both loaders resolve even on failure (English-only fallback) — this
  // just makes sure the first paint already has whichever language data
  // is available, instead of flashing English then re-rendering Malay.
  Promise.all([qgI18nInit(), qgLessonContentMsInit()])
    .catch((err) => console.warn("[main] Translation init error — continuing with whatever loaded.", err))
    .then(() => qgRenderRoute());
});
