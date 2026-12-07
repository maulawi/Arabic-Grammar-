/* ==========================================================================
   QURRA Grammar — Render helpers
   Small template functions returning HTML strings. No framework.
   ========================================================================== */

const QG_ICON_LOCK = `<svg class="qg-badge-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`;
const QG_ICON_CHECK = `<svg class="qg-badge-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M4 12.5 9.5 18 20 6"/></svg>`;
const QG_ICON_CIRCLE = `<svg class="qg-badge-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="7.5"/></svg>`;
const QG_ICON_ARROW_LEFT = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" style="width:16px;height:16px;"><path d="M15 5 8 12l7 7"/></svg>`;
const QG_ICON_ARROW_RIGHT = `<svg class="qg-icon-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;
const QG_ICON_BOOK = `<svg class="section-title-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5c-3.5-.5-6.5 0-8.5 1.5Z"/><path d="M12 6.5V19"/></svg>`;

/* Eight-point star frame (khatam) around the Continue card's lesson number. */
const QG_MEDALLION_SVG = `<svg class="continue-card-medallion-frame" viewBox="0 0 100 100" fill="none" aria-hidden="true"><path stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" d="M50 5 63 18H82V37L95 50 82 63V82H63L50 95 37 82H18V63L5 50 18 37V18H37Z"/><path stroke="currentColor" stroke-width="0.8" stroke-linejoin="round" opacity=".55" d="M50 12 60.5 22.5H77.5V39.5L88 50 77.5 60.5V77.5H60.5L50 88 39.5 77.5H22.5V60.5L12 50 22.5 39.5V22.5H39.5Z"/></svg>`;

/* Hero image fallback: a restrained gold line drawing of an arch. The
   architectural photograph (css/tokens.css --qg-hero-image) normally covers
   this slot and --qg-hero-art-opacity: 0 hides the drawing; set the image
   to none and the opacity to 1 there to bring the drawing back. */
const QG_HERO_ART_SVG = `<svg viewBox="0 0 400 420" fill="none" preserveAspectRatio="xMidYMid slice"><defs><pattern id="qg-hero-lattice" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M20 4 24.5 15.5 36 20 24.5 24.5 20 36 15.5 24.5 4 20 15.5 15.5Z M8.7 8.7 20 13.4 31.3 8.7 26.6 20 31.3 31.3 20 26.6 8.7 31.3 13.4 20Z" stroke="#D8AF4E" stroke-width=".6" opacity=".5"/></pattern><radialGradient id="qg-hero-glow" cx="50%" cy="38%" r="55%"><stop offset="0" stop-color="#F1D27B" stop-opacity=".22"/><stop offset="1" stop-color="#F1D27B" stop-opacity="0"/></radialGradient><clipPath id="qg-hero-inner"><path d="M112 420V196Q112 110 200 70Q288 110 288 196V420Z"/></clipPath></defs><rect width="400" height="420" fill="url(#qg-hero-glow)"/><g clip-path="url(#qg-hero-inner)"><rect width="400" height="420" fill="url(#qg-hero-lattice)" opacity=".3"/></g><g stroke="#D8AF4E" stroke-linejoin="round"><path d="M64 420V178Q64 72 200 22Q336 72 336 178V420" stroke-width="1.4" opacity=".75"/><path d="M84 420V186Q84 90 200 46Q316 90 316 186V420" stroke-width=".8" opacity=".5"/><path d="M112 420V196Q112 110 200 70Q288 110 288 196V420" stroke-width="1.2" opacity=".8"/><path d="M98 196H126M274 196H302M98 204H126M274 204H302" stroke-width="1" opacity=".6"/><path d="M40 420V150M360 420V150M30 150H50M350 150H370" stroke-width=".8" opacity=".35"/><path d="M200 30 206 44 220 50 206 56 200 70 194 56 180 50 194 44Z" stroke-width=".9" opacity=".7"/><path d="M100 96 104 105 113 109 104 113 100 122 96 113 87 109 96 105Z M300 96 304 105 313 109 304 113 300 122 296 113 287 109 296 105Z" stroke-width=".8" opacity=".55"/></g></svg>`;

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
function renderCurriculumCard(part, status, progressPct, isCurrent) {
  const stateClass = status === "completed" ? "is-completed" : "is-active";
  const currentClass = isCurrent ? " is-current" : "";
  const badge = status === "completed" ? QG_ICON_CHECK : "";

  const partTitle = qgLocalizedPartTitle(part);
  const lessonCount = qgT("render.curriculumCard.lessonCount", `${part.lessons.length} lessons`, { n: part.lessons.length });
  const pctCompleted = qgT("render.curriculumCard.percentCompleted", `${progressPct}% completed`, { pct: progressPct });
  // Desktop: "01 · Title" / Arabic / meta / bar, stacked.
  // Mobile: the same elements regrid into a compact row (layout.css).
  return `
    <article class="curriculum-card ${stateClass}${currentClass}" data-part="${part.slug}">
      <a href="#/learn/${part.slug}" class="curriculum-card-link" aria-label="${partTitle}">
        <span class="curriculum-card-number">${String(part.id).padStart(2, "0")}</span>
        <span class="curriculum-card-title-en">${partTitle} ${badge}</span>
        <span class="curriculum-card-title-ar ar" lang="ar">${part.titleAr}</span>
        <span class="curriculum-card-meta">${lessonCount} <span aria-hidden="true">&middot;</span> ${pctCompleted}</span>
        <span class="qg-progress-track on-dark curriculum-card-bar"><span class="qg-progress-fill" style="--progress-value:${progressPct}%"></span></span>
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
function renderQuranCard(example, excerptLabelHtml) {
  return `
    <div class="quran-card">
      <div class="quran-card-ref">${example.surahEn} &middot; ${example.ayahRef}</div>
      ${excerptLabelHtml || ""}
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

  const partNumPadded = String(part.id).padStart(2, "0");
  const partLabel = qgT(
    "render.continueCard.partProgressDesc",
    `Part ${partNumPadded} · ${qgLocalizedPartTitle(part)}`,
    { num: partNumPadded, partTitle: qgLocalizedPartTitle(part) }
  );
  // progressPct is the lesson's Part progress (qgGetPartProgressPercent),
  // so it is labelled as such rather than as a per-lesson figure.
  const progressLabel = qgT("render.continueCard.partProgressLabel", "Part Progress");

  return `
    <section class="continue-card">
      <span class="eyebrow continue-card-eyebrow">${eyebrow}</span>
      <div class="continue-card-body">
        <div class="continue-card-lead">
          <span class="continue-card-medallion">${QG_MEDALLION_SVG}<span class="continue-card-number">${lesson.number}</span></span>
          <span class="continue-card-divider" aria-hidden="true"></span>
        </div>
        <div class="continue-card-info">
          <p class="continue-card-lesson-ar ar" lang="ar">${lesson.titleAr}</p>
          <span class="continue-card-partlabel">${partLabel}</span>
          <h2 class="continue-card-title">${qgLocalizedLessonTitle(lesson)}</h2>
          <p class="continue-card-desc">${qgLocalizedLessonDesc(lesson)}</p>
        </div>
        <div class="continue-card-side">
          <div class="continue-card-progress-head">
            <span>${progressLabel}</span>
            <span class="continue-card-progress-pct">${progressPct}%</span>
          </div>
          <div class="qg-progress-track on-dark">
            <div class="qg-progress-fill" style="--progress-value:${progressPct}%"></div>
          </div>
          <a class="btn btn-primary continue-card-btn" href="#/lesson/${part.slug}/${lesson.number}">${buttonLabel} ${QG_ICON_ARROW_RIGHT}</a>
        </div>
      </div>
    </section>
  `;
}

function renderCompletedCard(totalLessons) {
  const desc = qgT(
    "render.completedCard.desc",
    `You've completed all ${totalLessons} lessons of the QURRA Grammar curriculum. Every lesson stays open, so you can return to any part to review.`,
    { total: totalLessons }
  );
  return `
    <section class="continue-card is-complete">
      <span class="eyebrow continue-card-eyebrow">${qgT("render.completedCard.eyebrow", "Curriculum Complete")}</span>
      <div class="continue-card-body">
        <div class="continue-card-info">
          <p class="continue-card-lesson-ar ar" lang="ar">تمّ بحمد الله</p>
          <p class="continue-card-desc">${desc}</p>
        </div>
      </div>
    </section>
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

/* ==========================================================================
   Arabic inside English/Malay text — bidirectional isolation
   --------------------------------------------------------------------------
   Lesson and UI strings embed Arabic directly in English/Malay sentences,
   e.g. "In قُلْ هُوَ اللَّهُ أَحَدٌ, هُوَ is a فعل." Under the Unicode
   Bidirectional Algorithm, punctuation and spaces sitting BETWEEN two
   Arabic segments take the Arabic (right-to-left) direction, so the two
   segments fuse into one right-to-left run: the second is drawn to the
   left of the first and the comma jumps between them.

   qgIsolateArabicText() runs after each render and wraps every Arabic unit
   found in left-to-right text in its own <bdi> (direction from its first
   letter, i.e. right-to-left). Each unit is then laid out on its own and
   takes its place in the sentence in the order it was written. The text
   itself is never changed: no characters are added, removed or reordered.

   A unit is either
   - an Arabic passage — Arabic joined by Arabic punctuation (، ؛ ؟ « »
     ﴿ ﴾) or the ← chain arrow — kept whole so it reads right-to-left,
     split only where English/Malay punctuation (, ; ? !) separates items;
   - an Arabic sentence whose two multi-word clauses are joined by a colon,
     kept whole for the same reason;
   - otherwise one Arabic word or space-joined phrase, so a gloss such as
     "زَيْدٌ (اسم)" or a list "كَتَبَ / يَكْتُبُ" keeps its written order.
   Text inside an element that is already right-to-left (.ar, dir="rtl",
   Qur'an verse blocks) is left to that element.
   ========================================================================== */

const QG_AR_CHAR = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
const QG_LATIN_CHAR = /[A-Za-z\u00C0-\u024F]/;
const QG_AR_PASSAGE_MARK = /[\u060C\u061B\u061F\u00AB\u00BB\uFD3E\uFD3F\u2190]/;
const QG_LATIN_SEPARATOR = /[,;?!]/;
const QG_JOINING_GAP = /^[\s\u200C\u200D]*$/;
const QG_CLAUSE_COLON_GAP = /^\s*:\s+$/;
const QG_BRACKET_PAIRS = [["(", ")"], ["[", "]"], ["{", "}"], ["\u00AB", "\u00BB"], ["\u201C", "\u201D"], ["\u2018", "\u2019"]];

function qgCountChar(str, ch) {
  let n = 0;
  for (const c of str) if (c === ch) n++;
  return n;
}

/* Widen [a, b) of s (a stretch with no Latin letters) so a bracket or quote
   opened inside the unit closes inside it, e.g. "[الإخلاص:1]" stays whole. */
function qgBalanceUnit(s, a, b) {
  let changed = true;
  while (changed) {
    changed = false;
    const u = s.slice(a, b);
    for (const [open, close] of QG_BRACKET_PAIRS) {
      const no = qgCountChar(u, open);
      const nc = qgCountChar(u, close);
      const after = s.indexOf(close, b);
      const before = a > 0 ? s.lastIndexOf(open, a - 1) : -1;
      if (no > nc && after >= 0) { b = after + 1; changed = true; break; }
      if (nc > no && before >= 0) { a = before; changed = true; break; }
    }
    if (changed) continue;
    for (const q of ['"', "'"]) {
      if (qgCountChar(u, q) % 2 === 1) {
        const after = s.indexOf(q, b);
        const before = a > 0 ? s.lastIndexOf(q, a - 1) : -1;
        if (after >= 0) { b = after + 1; changed = true; break; }
        if (before >= 0) { a = before; changed = true; break; }
      }
    }
  }
  return [a, b];
}

/**
 * [start, end) ranges of `text` to isolate as right-to-left units.
 * wholeIsArabic: the containing element holds no Latin text, so everything
 * from the first Arabic letter to the end (closing punctuation included)
 * is one Arabic unit.
 */
function qgArabicIsolateRanges(text, wholeIsArabic) {
  if (!QG_AR_CHAR.test(text)) return [];
  if (wholeIsArabic) {
    const end = text.replace(/\s+$/, "").length;
    const first = text.search(QG_AR_CHAR);
    return [qgBalanceUnit(text, first, end)];
  }
  const ranges = [];
  // Only Arabic inside one stretch free of Latin letters can fuse.
  for (const m of text.matchAll(/[^A-Za-z\u00C0-\u024F]+/g)) {
    const st = m[0];
    if (!QG_AR_CHAR.test(st)) continue;
    const idx = [];
    for (let i = 0; i < st.length; i++) if (QG_AR_CHAR.test(st[i])) idx.push(i);
    const passage = QG_AR_PASSAGE_MARK.test(st.slice(idx[0], idx[idx.length - 1] + 1));
    // Space-joined groups (whole pieces of a passage), as [start, end).
    const groups = [];
    let start = idx[0];
    for (let k = 1; k <= idx.length; k++) {
      const prev = idx[k - 1];
      let joined = false;
      if (k < idx.length) {
        const gap = st.slice(prev + 1, idx[k]);
        joined = QG_JOINING_GAP.test(gap) || (passage && !QG_LATIN_SEPARATOR.test(gap));
      }
      if (!joined) {
        groups.push([start, prev + 1]);
        if (k < idx.length) start = idx[k];
      }
    }
    // Two multi-word clauses joined by a colon form one Arabic sentence.
    const multiWord = ([a, b]) => /\s/.test(st.slice(a, b));
    for (let g = groups.length - 1; g > 0; g--) {
      const left = groups[g - 1];
      const right = groups[g];
      if (QG_CLAUSE_COLON_GAP.test(st.slice(left[1], right[0])) && multiWord(left) && multiWord(right)) {
        groups.splice(g - 1, 2, [left[0], right[1]]);
      }
    }
    const units = [];
    for (const [ga, gb] of groups) {
      const [a, b] = qgBalanceUnit(st, ga, gb);
      const last = units[units.length - 1];
      // a bracket pair spanning two groups keeps them as one unit
      if (last && a < last[1]) last[1] = Math.max(last[1], b);
      else units.push([a, b]);
    }
    for (const [a, b] of units) {
      for (const [sa, sb] of qgSplitAtUnpairedBrackets(st, a, b)) ranges.push([m.index + sa, m.index + sb]);
    }
  }
  return ranges;
}

/* A bracket whose partner lies outside [a, b) — e.g. "(تربط فقط، Lesson
   10.8)" — belongs to the English/Malay sentence: cut the unit there so the
   bracket keeps the sentence's direction, and keep the Arabic on each side. */
function qgSplitAtUnpairedBrackets(s, a, b) {
  const opens = new Map(QG_BRACKET_PAIRS);
  const closes = new Map(QG_BRACKET_PAIRS.map(([o, c]) => [c, o]));
  const stack = [];
  const cuts = [];
  for (let i = a; i < b; i++) {
    if (opens.has(s[i])) stack.push(i);
    else if (closes.has(s[i])) {
      if (stack.length && s[stack[stack.length - 1]] === closes.get(s[i])) stack.pop();
      else cuts.push(i);
    }
  }
  if (!cuts.length && !stack.length) return [[a, b]];
  cuts.push(...stack);
  cuts.sort((x, y) => x - y);
  const out = [];
  let from = a;
  for (const cut of [...cuts, b]) {
    let x = from;
    let y = cut;
    while (x < y && !QG_AR_CHAR.test(s[x])) x++;
    while (y > x && !QG_AR_CHAR.test(s[y - 1])) y--;
    if (x < y) {
      // brackets paired inside this piece stay with it
      const [bx, by] = qgBalanceUnit(s, x, y);
      out.push([Math.max(bx, from), Math.min(by, cut)]);
    }
    from = cut + 1;
  }
  return out;
}

function qgIsolateArabicText(root) {
  if (!root) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const targets = [];
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (!QG_AR_CHAR.test(node.nodeValue)) continue;
    const parent = node.parentElement;
    if (!parent || parent.closest("bdi, script, style, textarea, svg")) continue;
    const style = getComputedStyle(parent);
    if (style.direction === "rtl") continue;
    targets.push({ node, inFlexOrGrid: /flex|grid/.test(style.display) });
  }
  for (const { node, inFlexOrGrid } of targets) {
    const text = node.nodeValue;
    const wholeIsArabic = !QG_LATIN_CHAR.test(node.parentElement.textContent);
    const ranges = qgArabicIsolateRanges(text, wholeIsArabic);
    if (!ranges.length) continue;
    // In a flex or grid container a bare text run is ONE item; split into
    // several elements it would become several side-by-side items that can
    // no longer wrap. Keep the run together in a single left-to-right box.
    const frag = inFlexOrGrid ? document.createElement("bdi") : document.createDocumentFragment();
    if (inFlexOrGrid) frag.dir = "ltr";
    let pos = 0;
    for (const [a, b] of ranges) {
      if (a > pos) frag.appendChild(document.createTextNode(text.slice(pos, a)));
      const bdi = document.createElement("bdi");
      bdi.textContent = text.slice(a, b);
      frag.appendChild(bdi);
      pos = b;
    }
    if (pos < text.length) frag.appendChild(document.createTextNode(text.slice(pos)));
    node.parentNode.replaceChild(frag, node);
  }
}
