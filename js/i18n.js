/* ==========================================================================
   QURRA Grammar — i18n (language state + UI string lookup)
   Adds Bahasa Melayu as a second language. English remains the default and
   is always the fallback when a Malay string is unavailable or translations
   haven't finished loading yet. This module only supplies language state
   and a t()-style lookup that router.js / render.js / lessonRender.js call
   into — it is not a second router or a second content engine.
   ========================================================================== */

const QG_LANG_KEY = "qurra-grammar:lang:v1";
const QG_SUPPORTED_LANGS = ["en", "ms"];

let qgUiStringsFlat = {};   // "router.homePage.heroTagline" -> { en, ms }
let qgMissingUiKeys = [];   // keys requested in ms mode with no translation found

/* ---------------------------------------------------------------------- */
/* Language state                                                         */
/* ---------------------------------------------------------------------- */

function qgGetLanguage() {
  try {
    const stored = localStorage.getItem(QG_LANG_KEY);
    return QG_SUPPORTED_LANGS.includes(stored) ? stored : "en";
  } catch (e) {
    // Private browsing / storage disabled — English default, nothing else breaks.
    return "en";
  }
}

function qgApplyDocumentLang() {
  document.documentElement.lang = qgGetLanguage() === "ms" ? "ms" : "en";
}

/**
 * Persists the language choice and re-renders the current route in place —
 * same hash, same lesson session object, same progress. Does not touch
 * localStorage's completedLessons key at all.
 */
function qgSetLanguage(lang) {
  if (!QG_SUPPORTED_LANGS.includes(lang)) return;
  try {
    localStorage.setItem(QG_LANG_KEY, lang);
  } catch (e) {
    // Storage unavailable — language choice just won't persist across reload.
  }
  qgApplyDocumentLang();
  qgApplyStaticNavStrings();
  qgApplyLangSwitchUI();
  if (typeof qgRenderRoute === "function") qgRenderRoute();
}

/**
 * Updates the static sidebar / mobile-bottom-nav link labels already in
 * index.html's own markup in place — no second navigation, no duplicated
 * markup. Only the text node after each link's <svg> icon is touched; the
 * icon itself, hrefs, and data-nav-link attributes are left completely
 * alone. Safe to call before translations finish loading (qgT() just
 * returns the existing English label as its own fallback in that case).
 */
function qgApplyStaticNavStrings() {
  const NAV_KEY_BY_HASH = {
    "#/home": "indexHtml.navHome",
    "#/learning-path": "indexHtml.navLearningPath",
    "#/quran": "indexHtml.navQuran",
    "#/practice": "indexHtml.navPractice",
    "#/progress": "indexHtml.navProgress"
  };
  const NAV_FALLBACK_BY_HASH = {
    "#/home": "Home",
    "#/learning-path": "Learning Path",
    "#/quran": "Qur'an",
    "#/practice": "Practice",
    "#/progress": "Progress"
  };

  document.querySelectorAll("[data-nav-link]").forEach((el) => {
    const href = el.getAttribute("href");
    if (!NAV_KEY_BY_HASH[href]) return;

    let key = NAV_KEY_BY_HASH[href];
    let fallback = NAV_FALLBACK_BY_HASH[href];
    // Mobile bottom nav uses a shorter label for Learning Path ("Learn")
    // than the desktop sidebar ("Learning Path") — matches the existing
    // English markup exactly; ui-ms.json supplies both as separate keys.
    if (href === "#/learning-path" && el.closest(".mobile-bottomnav")) {
      key = "indexHtml.mobileNavLearnShort";
      fallback = "Learn";
    }

    const label = qgT(key, fallback);
    const textNode = Array.from(el.childNodes).find(
      (n) => n.nodeType === Node.TEXT_NODE && n.textContent.trim().length > 0
    );
    if (textNode) textNode.textContent = " " + label;
  });
}

/**
 * Toggles the .is-active state (and aria-pressed) on every EN|BM switch
 * button to match the current language — there are two instances in the
 * DOM (desktop sidebar + mobile top bar), both wired the same generic
 * way via data-action="set-language"/data-lang, so one selector updates
 * both at once. The "EN"/"BM" labels themselves never change — they are
 * language codes, not translated strings (see index.html).
 */
function qgApplyLangSwitchUI() {
  const lang = qgGetLanguage();
  document.querySelectorAll('[data-action="set-language"]').forEach((btn) => {
    const isActive = btn.getAttribute("data-lang") === lang;
    btn.classList.toggle("is-active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });
}

/* ---------------------------------------------------------------------- */
/* UI string lookup                                                       */
/* ---------------------------------------------------------------------- */

/** Replaces {token} placeholders in str with params[token]; leaves unmatched tokens as-is. */
function qgInterpolate(str, params) {
  if (!params || typeof str !== "string") return str;
  return str.replace(/\{(\w+)\}/g, (match, key) => (key in params ? String(params[key]) : match));
}

/**
 * t(key, fallbackEn, params)
 * English (or any time a Malay translation isn't available): returns
 * fallbackEn exactly as the caller computed it with the original English
 * logic — this is what guarantees English output never changes.
 * Malay with a translation on file: returns the interpolated Malay string.
 * Malay with no translation on file: records the miss and returns
 * fallbackEn (never invents a translation).
 */
function qgT(key, fallbackEn, params) {
  if (qgGetLanguage() !== "ms") return fallbackEn;
  const entry = qgUiStringsFlat[key];
  if (entry && typeof entry.ms === "string" && entry.ms.length > 0) {
    return qgInterpolate(entry.ms, params);
  }
  if (!qgMissingUiKeys.includes(key)) qgMissingUiKeys.push(key);
  return fallbackEn;
}

/**
 * Recursively flattens ui-ms.json's {en, ms, ...} leaf pairs into dot-path
 * keys (e.g. "router.homePage.heroTagline"). Also handles the one
 * "straight mapping" shape used by lessonRender.lessonProgress.segments
 * (English label -> Malay label directly, no {en,ms} wrapper) by treating
 * each sub-key as its own synthesized {en: key, ms: value} leaf.
 */
function qgFlattenUiStrings(node, prefix, out) {
  if (node === null || typeof node !== "object" || Array.isArray(node)) return;
  const keys = Object.keys(node).filter((k) => !k.startsWith("_"));
  if (typeof node.en === "string") {
    out[prefix] = { en: node.en, ms: typeof node.ms === "string" ? node.ms : null };
    return;
  }
  const allStringValues = keys.length > 0 && keys.every((k) => typeof node[k] === "string");
  if (allStringValues) {
    keys.forEach((k) => { out[prefix + "." + k] = { en: k, ms: node[k] }; });
    return;
  }
  keys.forEach((k) => qgFlattenUiStrings(node[k], prefix ? prefix + "." + k : k, out));
}

/* ---------------------------------------------------------------------- */
/* Curriculum (Part/Lesson titles & descriptions)                        */
/* ---------------------------------------------------------------------- */

/** Adds titleMs/descMs onto QG_CURRICULUM's existing parts/lessons — purely
 *  additive, never touches id/slug/titleEn/titleAr/desc/lessons ordering. */
function qgMergeCurriculumMs(curriculumMsSection) {
  if (!curriculumMsSection) return;
  const partsById = {};
  QG_CURRICULUM.parts.forEach((p) => { partsById[p.id] = p; });
  (curriculumMsSection.parts || []).forEach((entry) => {
    const part = partsById[entry.id];
    if (part) { part.titleMs = entry.titleMs; part.descMs = entry.descMs; }
  });

  const lessonsById = {};
  QG_CURRICULUM.parts.forEach((p) => p.lessons.forEach((l) => { lessonsById[l.id] = l; }));
  (curriculumMsSection.lessons || []).forEach((entry) => {
    const lesson = lessonsById[entry.id];
    if (lesson) { lesson.titleMs = entry.titleMs; lesson.descMs = entry.descMs; }
  });
}

/** Localized title/desc helpers — return the Malay value only when active
 *  language is "ms" AND a translation exists; English otherwise. Safe to
 *  call unconditionally from any render function. */
function qgLocalizedPartTitle(part) { return (qgGetLanguage() === "ms" && part.titleMs) ? part.titleMs : part.titleEn; }
function qgLocalizedPartDesc(part) { return (qgGetLanguage() === "ms" && part.descMs) ? part.descMs : part.desc; }
function qgLocalizedLessonTitle(lesson) { return (qgGetLanguage() === "ms" && lesson.titleMs) ? lesson.titleMs : lesson.titleEn; }
function qgLocalizedLessonDesc(lesson) { return (qgGetLanguage() === "ms" && lesson.descMs) ? lesson.descMs : lesson.desc; }

/* ---------------------------------------------------------------------- */
/* Home page Qur'an example                                               */
/* ---------------------------------------------------------------------- */

let qgHomeQuranExampleMs = null; // { translation: {en, ms, ...}, surahEn: {...}, topicLabel: {...} }

/** Returns QG_HOME_QURAN_EXAMPLE with its translation swapped to Malay when
 *  available and active; the Arabic verse text and ayahRef are untouched
 *  either way (they live on the original object, never copied/altered). */
function qgGetHomeQuranExample() {
  if (qgGetLanguage() === "ms" && qgHomeQuranExampleMs && qgHomeQuranExampleMs.translation && qgHomeQuranExampleMs.translation.ms) {
    return {
      surahEn: QG_HOME_QURAN_EXAMPLE.surahEn,
      ayahRef: QG_HOME_QURAN_EXAMPLE.ayahRef,
      arabic: QG_HOME_QURAN_EXAMPLE.arabic,
      translation: qgHomeQuranExampleMs.translation.ms,
      topicLabel: QG_HOME_QURAN_EXAMPLE.topicLabel
    };
  }
  return QG_HOME_QURAN_EXAMPLE;
}

/* ---------------------------------------------------------------------- */
/* Boot                                                                    */
/* ---------------------------------------------------------------------- */

/**
 * Loads translations/ui-ms.json, flattens it for t(), merges curriculum
 * titles/descriptions onto QG_CURRICULUM, and stashes the home Qur'an
 * example's Malay translation. Always resolves — even on a fetch/parse
 * failure the app continues in English-only mode rather than breaking.
 */
function qgI18nInit() {
  qgApplyDocumentLang();
  return fetch("translations/ui-ms.json")
    .then((res) => {
      if (!res.ok) throw new Error("ui-ms.json HTTP " + res.status);
      return res.json();
    })
    .then((data) => {
      Object.keys(data).forEach((topKey) => {
        if (topKey === "_meta" || topKey === "curriculum" || topKey === "homeQuranExample") return;
        qgFlattenUiStrings(data[topKey], topKey, qgUiStringsFlat);
      });
      qgMergeCurriculumMs(data.curriculum);
      qgHomeQuranExampleMs = data.homeQuranExample || null;
    })
    .catch((err) => {
      console.warn("[i18n] Could not load translations/ui-ms.json — continuing English-only.", err);
    })
    .then(() => {
      // Runs whether the fetch succeeded or failed — in the failure case
      // qgT() simply returns each fallback, which is the English label
      // already sitting in index.html, so this is a harmless no-op then.
      qgApplyStaticNavStrings();
      qgApplyLangSwitchUI();
    });
}

/** Call after the app has run for a bit to see which UI keys were requested
 *  in Malay mode but had no translation on file (fell back to English). */
function qgReportMissingUiKeys() {
  if (qgMissingUiKeys.length === 0) {
    console.info("[i18n] No missing UI translation keys encountered this session.");
  } else {
    console.warn("[i18n] UI keys requested in Malay mode with no translation found (English fallback shown):", qgMissingUiKeys.slice());
  }
  return qgMissingUiKeys.slice();
}
