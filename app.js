/* ==========================================================================
   Edukasaun Timor — Interactive Student Book App Controller
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.STUDENT_BOOK_DATA;
  window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};
  const MEDIA_CACHE_NAME = "edukasaun-studentbook-media-v2";
  const RUNTIME_CACHE_NAME = "edukasaun-studentbook-runtime-v13";
  const STORAGE_KEY = "et_studentbook_last_lesson";
  const THEME_STORAGE_KEY = "et_studentbook_theme";
  const loadedScriptPromises = new Map();

  const periodSelect = document.getElementById("periodSelect");
  const lessonSelect = document.getElementById("lessonSelect");
  const lessonSelectLabel = document.getElementById("lessonSelectLabel");
  const lessonContainer = document.getElementById("lessonContainer");
  const prevBtn = document.getElementById("prevLessonBtn");
  const nextBtn = document.getElementById("nextLessonBtn");
  const pageIndicator = document.getElementById("pageIndicator");
  const offlineStatusEl = document.getElementById("offlineStatus");

  let currentMode = "period"; // "period" | "resources"
  let currentPeriod = 1;
  let currentLesson = "1";
  let currentResourceId = "english-sounds";
  let activeAudio = null;

  function getPeriodLessonSlots(period) {
    const a1Num = (period - 1) * 2 + 1;
    const a2Num = (period - 1) * 2 + 2;
    const slots = [];
    for (let i = 1; i <= 9; i++) slots.push({ id: String(i), defaultLabel: `L${i}` });
    slots.push({ id: "10-12", defaultLabel: `L10–12 (A${a1Num})` });
    for (let i = 13; i <= 21; i++) slots.push({ id: String(i), defaultLabel: `L${i}` });
    slots.push({ id: "22-24", defaultLabel: `L22–24 (A${a2Num})` });
    for (let i = 25; i <= 30; i++) slots.push({ id: String(i), defaultLabel: `L${i}` });
    return slots;
  }

  function normalizeLessonId(rawLesson) {
    const s = String(rawLesson || "1");
    if (s === "10" || s === "11" || s === "12" || s === "10-12") return "10-12";
    if (s === "22" || s === "23" || s === "24" || s === "22-24") return "22-24";
    return s;
  }

  /* ------------------------------------------------------------------------
     SVG Activity Icons (Crisp, lightweight, works 100% offline)
     ------------------------------------------------------------------------ */
  const ICONS = {
    read: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 4h7a4 4 0 0 1 3 1.5A4 4 0 0 1 15 4h7v15h-7a3 3 0 0 0-3 2 3 3 0 0 0-3-2H2z"/><line x1="12" y1="5.5" x2="12" y2="21"/></svg>`,
    listen: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z"/><path d="M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>`,
    write: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z"/></svg>`,
    repeat: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>`,
    speak: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><line x1="9" y1="9" x2="9" y2="13"/><line x1="12" y1="7" x2="12" y2="15"/><line x1="15" y1="9" x2="15" y2="13"/></svg>`,
    draw: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 3H5a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-5"/><circle cx="8.6" cy="8.1" r="2.1"/><polygon points="9.5 12.2 6.5 17.5 12.5 17.5"/><polygon points="12.5 14.2 18.2 8.5 21 6.5 20 10.3 14.3 16"/></svg>`,
    play: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="7 4 20 12 7 20 7 4"/></svg>`,
    pause: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>`
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  }

  /* ------------------------------------------------------------------------
     Dropdown Population & Navigation State
     ------------------------------------------------------------------------ */
  function populatePeriods() {
    periodSelect.innerHTML = "";
    DATA.periods.forEach((p) => {
      const opt = document.createElement("option");
      opt.value = String(p.period);
      opt.textContent = p.label;
      periodSelect.appendChild(opt);
    });
    const resOpt = document.createElement("option");
    resOpt.value = "resources";
    resOpt.textContent = "Resources";
    periodSelect.appendChild(resOpt);
  }

  function populateLessons(period) {
    const slots = getPeriodLessonSlots(period);
    if (lessonSelectLabel) lessonSelectLabel.textContent = "Lesson";
    lessonSelect.setAttribute("aria-label", "Lesson");
    lessonSelect.innerHTML = "";

    slots.forEach((slot) => {
      const key = `${period}-${slot.id}`;
      const info = DATA.lessonDirectory[key];
      const opt = document.createElement("option");
      opt.value = slot.id;
      if (info && info.dropdownLabel) {
        opt.textContent = info.dropdownLabel;
      } else if (info) {
        opt.textContent = `${slot.defaultLabel}: ${info.titleEn}`;
      } else {
        opt.textContent = slot.defaultLabel;
      }
      lessonSelect.appendChild(opt);
    });
  }

  function populateResources() {
    if (lessonSelectLabel) lessonSelectLabel.textContent = "Resource";
    lessonSelect.setAttribute("aria-label", "Resource");
    lessonSelect.innerHTML = "";

    (DATA.resourceList || []).forEach((res) => {
      const opt = document.createElement("option");
      opt.value = res.id;
      opt.textContent = res.titleEn;
      lessonSelect.appendChild(opt);
    });
  }

  function parseInitialRoute() {
    const resMatch = window.location.hash.match(/^#res-([a-z0-9-]+)$/i);
    if (resMatch) {
      return { mode: "resources", resourceId: resMatch[1].toLowerCase() };
    }
    const hashMatch = window.location.hash.match(/^#p(\d+)-l(\d+(?:-\d+)?)$/i);
    if (hashMatch) {
      return { mode: "period", period: Number(hashMatch[1]), lesson: normalizeLessonId(hashMatch[2]) };
    }
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (saved && saved.mode === "resources" && saved.resourceId) {
        return { mode: "resources", resourceId: saved.resourceId };
      }
      if (saved && saved.period && saved.lesson) {
        return { mode: "period", period: Number(saved.period), lesson: normalizeLessonId(saved.lesson) };
      }
    } catch (_) {
      /* ignore storage errors */
    }
    return { mode: "period", period: 1, lesson: "1" };
  }

  function getLoadedLesson(key) {
    return (window.STUDENT_BOOK_LESSONS && window.STUDENT_BOOK_LESSONS[key]) || (DATA.lessons && DATA.lessons[key]) || null;
  }

  function loadLessonScript(key) {
    if (getLoadedLesson(key)) return Promise.resolve(getLoadedLesson(key));
    const meta = DATA.lessonDirectory[key];
    if (!meta || !meta.file) return Promise.resolve(null);
    if (loadedScriptPromises.has(meta.file)) return loadedScriptPromises.get(meta.file);

    const p = new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = meta.file;
      script.onload = () => resolve(getLoadedLesson(key));
      script.onerror = () => resolve(null);
      document.body.appendChild(script);
    });
    loadedScriptPromises.set(meta.file, p);
    return p;
  }

  async function navigateTo(period, lesson, updateHash = true) {
    const validPeriod = DATA.periods.find((p) => p.period === period) ? period : 1;
    const slots = getPeriodLessonSlots(validPeriod);
    const normLesson = normalizeLessonId(lesson);
    const validSlot = slots.find((s) => s.id === normLesson) || slots[0];
    const validLesson = validSlot.id;

    currentMode = "period";
    currentPeriod = validPeriod;
    currentLesson = validLesson;

    periodSelect.value = String(currentPeriod);
    populateLessons(currentPeriod);
    lessonSelect.value = currentLesson;

    if (updateHash) {
      const targetHash = `#p${currentPeriod}-l${currentLesson}`;
      if (window.location.hash !== targetHash) {
        history.replaceState(null, "", targetHash);
      }
    }

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ mode: "period", period: currentPeriod, lesson: currentLesson }));
    } catch (_) {
      /* ignore */
    }

    stopActiveAudio();
    const key = `${currentPeriod}-${currentLesson}`;
    if (!getLoadedLesson(key) && DATA.lessonDirectory[key] && DATA.lessonDirectory[key].file) {
      lessonContainer.innerHTML = `<div class="lesson-loading">Loading lesson…</div>`;
      await loadLessonScript(key);
      if (currentMode !== "period" || currentPeriod !== validPeriod || currentLesson !== validLesson) return;
    }

    renderLesson(currentPeriod, currentLesson);
    updatePager(slots);
    boostOfflinePriority(currentPeriod, key);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function navigateToResource(resourceId, updateHash = true, options = null) {
    const list = DATA.resourceList || [];
    const found = list.find((r) => r.id === resourceId) || list[0];
    if (!found) return;

    currentMode = "resources";
    currentResourceId = found.id;

    periodSelect.value = "resources";
    populateResources();
    lessonSelect.value = currentResourceId;

    if (updateHash) {
      const targetHash = `#res-${currentResourceId}`;
      if (window.location.hash !== targetHash) {
        history.pushState(null, "", targetHash);
      }
    }

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ mode: "resources", resourceId: currentResourceId }));
    } catch (_) {
      /* ignore */
    }

    stopActiveAudio();
    renderResource(currentResourceId, options);
    updateResourcePager();
    boostOfflinePriority(currentPeriod, null, currentResourceId);
    if (!options || !options.transcriptCode) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  function updatePager(slots) {
    const list = Array.isArray(slots) ? slots : getPeriodLessonSlots(currentPeriod);
    const idx = list.findIndex((s) => s.id === currentLesson);
    prevBtn.disabled = currentPeriod === 1 && idx <= 0;
    const lastPeriod = DATA.periods[DATA.periods.length - 1].period;
    nextBtn.disabled = currentPeriod === lastPeriod && idx >= list.length - 1;

    const key = `${currentPeriod}-${currentLesson}`;
    const lessonObj = getLoadedLesson(key) || DATA.lessonDirectory[key];
    pageIndicator.textContent = lessonObj && lessonObj.pages ? `Student Book pages ${lessonObj.pages}` : `P${currentPeriod} L${currentLesson}`;
  }

  function updateResourcePager() {
    const list = DATA.resourceList || [];
    const idx = list.findIndex((r) => r.id === currentResourceId);
    prevBtn.disabled = idx <= 0;
    nextBtn.disabled = idx < 0 || idx >= list.length - 1;

    const meta = list[idx];
    if (meta && meta.pages) {
      const isSingle = !meta.pages.includes("–") && !meta.pages.includes("-");
      pageIndicator.textContent = isSingle ? `Student Book page ${meta.pages}` : `Student Book pages ${meta.pages}`;
    } else {
      pageIndicator.textContent = "Resources";
    }
  }

  /* ------------------------------------------------------------------------
     Lesson Rendering
     ------------------------------------------------------------------------ */
  function renderAudioPlayer(audio) {
    if (!audio) return "";
    return `
      <div class="audio-card" data-audio-src="${escapeHtml(audio.file)}" data-audio-id="${escapeHtml(audio.id)}">
        <div class="audio-top">
          <button type="button" class="audio-play-btn" aria-label="Play ${escapeHtml(audio.title)}">
            ${ICONS.play}
          </button>
          <div class="audio-meta">
            <div class="audio-title-row">
              <span class="audio-title">${escapeHtml(audio.title)}</span>
            </div>
            <div class="audio-controls-row">
              <input type="range" class="audio-seek" min="0" max="100" value="0" step="0.5" aria-label="Audio progress">
              <span class="audio-time">0:00 / 0:00</span>
            </div>
          </div>
        </div>
        <div class="audio-status" role="status"></div>
      </div>
    `;
  }

  function renderInstructionRow(icons, enHtml, tetHtml) {
    const iconHtml = (icons || [])
      .map((name) => `<span class="activity-icon">${ICONS[name] || ""}</span>`)
      .join("");
    return `
      <div class="instruction-row">
        <div class="instruction-icons">${iconHtml}</div>
        <div class="instruction-text">
          <span class="instruction-en">${enHtml}</span>
          <span class="instruction-tet">${tetHtml}</span>
        </div>
      </div>
    `;
  }

  function renderSectionHeader(labelEn, labelTet) {
    const tetPart = labelTet
      ? `<span aria-hidden="true">·</span><span class="section-pill-tet">${escapeHtml(labelTet)}</span>`
      : "";
    return `
      <div class="section-divider">
        <h2 class="section-pill">
          <span>${escapeHtml(labelEn)}</span>
          ${tetPart}
        </h2>
      </div>
    `;
  }

  function renderReferenceCallout(ref) {
    if (!ref) return "";
    if (ref.resourceId) {
      const codeAttr = ref.transcriptCode ? ` data-transcript-code="${escapeHtml(ref.transcriptCode)}"` : "";
      return `
        <button type="button" class="reference-callout reference-callout--link" data-open-resource="${escapeHtml(ref.resourceId)}"${codeAttr} style="margin:16px auto 0;">
          <div class="file-folder-badge" aria-hidden="true">
            <div class="file-folder-label">${escapeHtml(ref.folderLabel)}</div>
          </div>
          <div class="reference-text">
            <span class="reference-en">${escapeHtml(ref.en)} →</span>
            <span class="reference-tet">${escapeHtml(ref.tet)}</span>
          </div>
        </button>
      `;
    }
    return `
      <aside class="reference-callout" style="margin:16px auto 0;">
        <div class="file-folder-badge" aria-hidden="true">
          <div class="file-folder-label">${escapeHtml(ref.folderLabel)}</div>
        </div>
        <div class="reference-text">
          <span class="reference-en">${escapeHtml(ref.en)}</span>
          <span class="reference-tet">${escapeHtml(ref.tet)}</span>
        </div>
      </aside>
    `;
  }

  function renderDialogueSection(sec) {
    const linesHtml = (sec.lines || [])
      .map((line) => {
        if (line.divider) {
          return `<li><hr class="dialogue-divider"></li>`;
        }
        if (line.plain) {
          return `
            <li class="dialogue-line">
              <div class="line-text">
                <span class="line-en">${line.enHtml || escapeHtml(line.en || "")}</span>
                ${line.tet || line.tetHtml ? `<span class="line-tet">${line.tetHtml || escapeHtml(line.tet)}</span>` : ""}
              </div>
            </li>
          `;
        }
        if (line.role !== undefined) {
          return `
            <li class="dialogue-line dialogue-line--named">
              <span class="speaker-role">${escapeHtml(line.role)}</span>
              <div class="line-text">
                <span class="line-en">${line.enHtml || escapeHtml(line.en || "")}</span>
                ${line.tet || line.tetHtml ? `<span class="line-tet">${line.tetHtml || escapeHtml(line.tet)}</span>` : ""}
              </div>
            </li>
          `;
        }
        const badgeClass =
          line.speaker === "A" ? "speaker-badge--a" : line.speaker === "C" ? "speaker-badge--c" : "speaker-badge--b";
        const speakerCol = line.showPersonLabel
          ? `<div class="speaker-col speaker-col--named">
               <div class="speaker-prefix">
                 <span class="speaker-prefix-en">Person</span>
                 <span class="speaker-prefix-tet">Ema ${escapeHtml(line.speaker)}</span>
               </div>
               <span class="speaker-badge ${badgeClass}" aria-label="Person ${escapeHtml(line.speaker)}">${escapeHtml(line.speaker)}</span>
             </div>`
          : `<div class="speaker-col ${sec.hasNamedPerson ? "speaker-col--named" : ""}">
               <span class="speaker-badge ${badgeClass}" aria-label="Person ${escapeHtml(line.speaker)}">${escapeHtml(line.speaker)}</span>
             </div>`;
        return `
          <li class="dialogue-line">
            ${speakerCol}
            <div class="line-text">
              <span class="line-en">${line.enHtml || escapeHtml(line.en || "")}</span>
              ${line.tet ? `<span class="line-tet">${line.tetHtml || escapeHtml(line.tet)}</span>` : ""}
            </div>
          </li>
        `;
      })
      .join("");

    const notebookHtml = sec.notebookTask
      ? `<div class="notebook-prompt">
           <span class="activity-icon">${ICONS.write}</span>
           <div class="instruction-text">
             <span class="instruction-en">${escapeHtml(sec.notebookTask.en)}</span>
             <span class="instruction-tet">${escapeHtml(sec.notebookTask.tet)}</span>
           </div>
         </div>`
      : "";

    const cardHeaderHtml = sec.cardTitleEn
      ? `<div class="dialogue-card-header">
           <h3 class="dialogue-card-title">${escapeHtml(sec.cardTitleEn)}</h3>
           ${sec.cardTitleTet ? `<p class="dialogue-card-sub">${escapeHtml(sec.cardTitleTet)}</p>` : ""}
         </div>`
      : "";

    const footnotesHtml = sec.footnotes
      ? `<ul class="dialogue-footnotes">${sec.footnotes.map((fn) => `<li>${fn}</li>`).join("")}</ul>`
      : "";

    const cardBlock = `
      <div class="dialogue-col">
        <div class="dialogue-card">
          ${cardHeaderHtml}
          <ul class="dialogue-lines">${linesHtml}</ul>
          ${footnotesHtml}
        </div>
        ${notebookHtml}
      </div>
    `;

    let bodyHtml = "";
    if (sec.multiDialogues) {
      bodyHtml = sec.multiDialogues
        .map((sub) => {
          const subLines = sub.lines
            .map((line) => {
              const bc = line.speaker === "A" ? "speaker-badge--a" : line.speaker === "C" ? "speaker-badge--c" : "speaker-badge--b";
              return `
                <li class="dialogue-line">
                  <div class="speaker-col"><span class="speaker-badge ${bc}">${escapeHtml(line.speaker)}</span></div>
                  <div class="line-text"><span class="line-en">${line.enHtml || escapeHtml(line.en || "")}</span></div>
                </li>
              `;
            })
            .join("");
          return `
            <div class="split-grid split-grid--photo-first" style="margin-bottom:16px;">
              <div class="dialogue-card"><ul class="dialogue-lines">${subLines}</ul></div>
              <figure class="photo-frame"><img src="${escapeHtml(sub.photo.src)}" alt="${escapeHtml(sub.photo.alt)}" loading="lazy"></figure>
            </div>
          `;
        })
        .join("");
    } else if (sec.photo) {
      bodyHtml = `<div class="split-grid ${sec.photoFirst ? "split-grid--photo-first" : ""}">
           ${cardBlock}
           <figure class="photo-frame">
             <img src="${escapeHtml(sec.photo.src)}" alt="${escapeHtml(sec.photo.alt)}" loading="lazy">
           </figure>
         </div>`;
    } else {
      bodyHtml = `<div style="max-width:600px;margin:0 auto;">${cardBlock}</div>`;
    }

    const followUpHtml = sec.followUpPractice ? renderPracticeCardOnly(sec.followUpPractice) : "";

    return `
      <section class="lesson-section" aria-labelledby="sec-${sec.id}">
        ${renderSectionHeader(sec.labelEn, sec.labelTet)}
        ${renderInstructionRow(sec.icons, sec.instructionEnHtml || escapeHtml(sec.instructionEn || ""), sec.instructionTetHtml || escapeHtml(sec.instructionTet || ""))}
        ${renderAudioPlayer(sec.audio)}
        ${bodyHtml}
        ${followUpHtml}
      </section>
    `;
  }

  function renderPracticeCardOnly(sub) {
    const wrapped = renderPracticeSection({ ...sub, _bare: true });
    return `<div style="margin-top:18px;">${wrapped}</div>`;
  }

  function renderPracticeSection(sec) {
    const leadHtml = sec.leadInEn
      ? `<p class="practice-lead">${sec.leadInEn}${sec.leadInTet ? `<span class="practice-lead-tet">${sec.leadInTet}</span>` : ""}</p>`
      : "";

    const bannerHtml = sec.questionBanner
      ? `<div class="question-bubble-banner">
           <span class="question-bubble-en">${escapeHtml(sec.questionBanner.en)}</span>
           <span class="question-bubble-tet">${escapeHtml(sec.questionBanner.tet)}</span>
         </div>`
      : "";

    const diagramHtml = sec.diagram
      ? `<div class="code-diagram-card">
           <span class="code-diagram-badge">${escapeHtml(sec.diagram.badge)}</span>
           <div class="code-diagram-labels">
             ${sec.diagram.labels
               .map((l) => `<div class="code-diagram-line"><strong>${escapeHtml(l.en)}</strong><em>${escapeHtml(l.tet)}</em></div>`)
               .join("")}
           </div>
         </div>`
      : "";

    const photoHtml = sec.photo
      ? `<figure class="photo-frame" style="max-width:600px;margin:0 auto 16px;">
           <img src="${escapeHtml(sec.photo.src)}" alt="${escapeHtml(sec.photo.alt)}" loading="lazy">
         </figure>`
      : "";

    const extraInstructionHtml = sec.instruction2En
      ? renderInstructionRow(sec.icons2 || ["write"], sec.instruction2En, sec.instruction2Tet || "")
      : "";

    const cardHeaderHtml = sec.cardTitleEn
      ? `<h3 class="practice-card-title">${escapeHtml(sec.cardTitleEn)}</h3>
         ${sec.cardTitleTet ? `<p class="practice-card-sub">${escapeHtml(sec.cardTitleTet)}</p>` : ""}`
      : "";

    let cardsHtml = "";

    if (sec.mode === "choice") {
      const qHtml = (sec.questions || [])
        .map((q, qi) => {
          const optsHtml = q.options
            .map((opt) => {
              const otherInput = opt.hasInput
                ? ` <input type="text" class="blank-input blank-input--inline" data-mc-other="${qi}" placeholder="type idea" aria-label="Other answer">`
                : "";
              return `
                <button type="button" class="mc-option-btn" data-mc-q="${qi}" data-mc-val="${escapeHtml(opt.value)}">
                  <span class="mc-letter">${escapeHtml(opt.letter)}</span>
                  <span>
                    <span>${escapeHtml(opt.en)}${otherInput}</span>
                    ${opt.tet ? `<span class="mc-option-tet">${escapeHtml(opt.tet)}</span>` : ""}
                  </span>
                </button>
              `;
            })
            .join("");
          return `
            <div class="mc-question" data-mc-idx="${qi}" data-answer="${escapeHtml(q.answer || "")}" data-any-valid="${q.anyValid ? "true" : "false"}">
              ${q.prompt ? `<p class="mc-question-title">${escapeHtml(q.prompt)}</p>` : ""}
              <div class="mc-options">${optsHtml}</div>
            </div>
          `;
        })
        .join("");

      cardsHtml = `
        <div class="practice-card" data-practice-id="${escapeHtml(sec.id)}" data-practice-mode="choice">
          ${cardHeaderHtml}
          <div class="mc-list">${qHtml}</div>
          <div class="practice-actions">
            <button type="button" class="practice-check-btn">Check</button>
            <button type="button" class="practice-reset-btn">Reset</button>
            <p class="practice-feedback" role="status" aria-live="polite"></p>
          </div>
        </div>
      `;
    } else if (sec.mode === "groups") {
      cardsHtml = (sec.groups || [])
        .map((grp, gi) => renderPracticeSection({ ...grp, id: `${sec.id}-g${gi}`, _bareCard: true }))
        .join("");
    } else if (sec.mode === "tables") {
      cardsHtml = (sec.tables || [])
        .map((tbl, ti) => {
          const bankHtml = `
            <div class="word-bank" role="group" aria-label="Phrase choices">
              <div class="word-bank-hint">
                <span class="word-bank-hint-en">${escapeHtml(tbl.hintEn || "Tap a phrase to fill the blank:")}</span>
                ${tbl.hintTet ? `<span class="word-bank-hint-tet">${escapeHtml(tbl.hintTet)}</span>` : ""}
              </div>
              <div class="word-bank-chips">
                ${tbl.wordBank
                  .map((w, ci) =>
                    w.usedExample
                      ? `<span class="word-chip word-chip--phrase word-chip--used-example">${escapeHtml(w.text)}</span>`
                      : `<button type="button" class="word-chip word-chip--phrase" data-chip-idx="${ci}" data-chip-value="${escapeHtml(typeof w === "string" ? w : w.text)}">${escapeHtml(typeof w === "string" ? w : w.text)}</button>`
                  )
                  .join("")}
              </div>
            </div>
          `;
          const rowsHtml = tbl.rows
            .map((row, ri) => {
              const rightSide = row.prefilled
                ? `<span class="prefilled-answer">${escapeHtml(row.prefilled)}</span>`
                : `<button type="button" class="tap-blank tap-blank--wide" data-blank-idx="${ri}" data-placeholder="tap a phrase" data-answer="${escapeHtml(row.answer)}" aria-label="English translation for ${escapeHtml(row.tet)}">tap a phrase</button><span class="practice-mark" aria-hidden="true"></span>`;
              return `
                <div class="practice-table-row practice-item">
                  <div class="practice-table-tet"><strong>${escapeHtml(row.num)}.</strong> ${escapeHtml(row.tet)}</div>
                  <div class="practice-table-eng">${rightSide}</div>
                </div>
              `;
            })
            .join("");

          return `
            <div class="practice-card" data-practice-id="${escapeHtml(sec.id)}-t${ti}" style="margin-bottom:16px;">
              ${bankHtml}
              <div class="practice-table-wrap">${rowsHtml}</div>
              <div class="practice-actions">
                <button type="button" class="practice-check-btn">Check</button>
                <button type="button" class="practice-reset-btn">Reset</button>
                <p class="practice-feedback" role="status" aria-live="polite"></p>
              </div>
            </div>
          `;
        })
        .join("");
    } else {
      const hasWordBank = Array.isArray(sec.wordBank) && sec.wordBank.length > 0;
      const isInteractive = hasWordBank || (sec.questions || []).some((q) => q.inputType || (q.blanks && q.blanks.length > 0));

      const wordBankHtml = hasWordBank
        ? `
          <div class="word-bank" role="group" aria-label="Word choices">
            <div class="word-bank-hint">
              <span class="word-bank-hint-en">${escapeHtml(sec.wordBankHintEn || "Tap a word to fill the blank:")}</span>
              ${sec.wordBankHintTet ? `<span class="word-bank-hint-tet">${escapeHtml(sec.wordBankHintTet)}</span>` : ""}
            </div>
            <div class="word-bank-chips">
              ${sec.wordBank
                .map((item, idx) => {
                  const isObj = typeof item === "object";
                  const label = isObj ? item.label : item;
                  const val = isObj ? item.value : item;
                  if (isObj && item.usedExample) {
                    return `<span class="word-chip word-chip--used-example">${escapeHtml(label)}</span>`;
                  }
                  return `<button type="button" class="word-chip" data-chip-idx="${idx}" data-chip-value="${escapeHtml(val)}">${escapeHtml(label)}</button>`;
                })
                .join("")}
            </div>
          </div>
        `
        : "";

      const hasVisual = (sec.questions || []).some((q) => q.thumb || q.icon || q.swatch);
      const questionsHtml = (sec.questions || [])
        .map((q, idx) => {
          let visualHtml = "";
          if (q.thumb) {
            visualHtml = `<img src="${escapeHtml(q.thumb)}" alt="" class="practice-thumb ${q.thumbFeeling ? "practice-thumb--feeling" : ""}" width="44" height="44" loading="lazy">`;
          } else if (q.icon) {
            visualHtml = `<span class="activity-icon">${ICONS[q.icon] || ""}</span>`;
          } else if (q.swatch) {
            visualHtml = `<span class="practice-swatch practice-swatch--${escapeHtml(q.swatch)}" aria-label="${escapeHtml(q.swatch)} box"></span>`;
          }

          let bodyLineHtml = "";
          if (q.prefilled) {
            bodyLineHtml = `<span>${q.num ? `<strong>${q.num}.</strong> ` : ""}${escapeHtml(q.beforeBlank || "")} <span class="prefilled-answer">${escapeHtml(q.prefilled)}</span>${escapeHtml(q.afterBlank || "")}</span>`;
          } else if (Array.isArray(q.blanks)) {
            bodyLineHtml =
              (q.num ? `<strong>${q.num}.</strong> ` : "") +
              q.blanks
                .map((b, bi) => {
                  const ctrl =
                    b.inputType === "tap-chip"
                      ? `<button type="button" class="tap-blank" data-blank-idx="${idx}-${bi}" data-placeholder="${escapeHtml(b.placeholder || "tap a word")}" data-answer="${escapeHtml(b.answer || "")}" aria-label="${escapeHtml(b.ariaLabel || "Blank")}">${escapeHtml(b.placeholder || "tap a word")}</button>`
                      : `<input type="text" class="blank-input ${b.short ? "blank-input--inline" : ""}" data-text-idx="${idx}-${bi}" data-answer="${escapeHtml(b.answer || "")}" placeholder="${escapeHtml(b.placeholder || "")}" aria-label="${escapeHtml(b.ariaLabel || "Blank")}" autocomplete="off">`;
                  return `<span>${escapeHtml(b.before || "")}</span>${ctrl}<span>${escapeHtml(b.after || "")}</span>`;
                })
                .join("") +
              `<span class="practice-mark" aria-hidden="true"></span>`;
          } else {
            const placeholderTxt = q.tapPlaceholder || (sec.wordBankHintEn && sec.wordBankHintEn.toLowerCase().includes("name") ? "tap a name" : "tap a word");
            const controlHtml =
              q.inputType === "tap-chip"
                ? `<button type="button" class="tap-blank" data-blank-idx="${idx}" data-placeholder="${escapeHtml(placeholderTxt)}" data-answer="${escapeHtml(q.answer || "")}" aria-label="${escapeHtml(q.ariaLabel || "Blank")}">${escapeHtml(placeholderTxt)}</button>`
                : `<input type="text" class="blank-input" data-text-idx="${idx}" data-answer="${escapeHtml(q.answer || "")}" placeholder="${escapeHtml(q.placeholder || "")}" aria-label="${escapeHtml(q.ariaLabel || "Blank")}" autocomplete="off">`;

            bodyLineHtml = `
              ${hasVisual && q.num ? `<strong>${q.num}.</strong>` : ""}
              <span>${escapeHtml(q.beforeBlank || "")}</span>
              ${controlHtml}<span>${escapeHtml(q.afterBlank || "")}</span>
              <span class="practice-mark" aria-hidden="true"></span>
            `;
          }

          return `
            <li class="practice-item ${hasVisual ? "practice-item--visual" : ""}" data-question-idx="${idx}">
              ${visualHtml}
              <div style="flex:1;min-width:0;">
                ${q.promptEn ? `<div style="margin-bottom:4px;">${q.promptEn}</div>` : ""}
                ${q.promptTet ? `<span class="practice-question-tet" style="margin-bottom:4px;">${q.promptTet}</span>` : ""}
                <span class="practice-question-en">${bodyLineHtml}</span>
                ${q.tet ? `<span class="practice-question-tet">${escapeHtml(q.tet)}</span>` : ""}
              </div>
            </li>
          `;
        })
        .join("");

      const actionsHtml = isInteractive
        ? `
          <div class="practice-actions">
            <button type="button" class="practice-check-btn">Check</button>
            <button type="button" class="practice-reset-btn">Reset</button>
            <p class="practice-feedback" role="status" aria-live="polite"></p>
          </div>
        `
        : "";

      const cardInner = `
        <div class="practice-card" data-practice-id="${escapeHtml(sec.id)}" data-reusable-chips="${sec.reusableChips ? "true" : "false"}" style="${sec._bareCard ? "margin-bottom:16px;" : ""}">
          ${cardHeaderHtml}
          ${wordBankHtml}
          <ol class="practice-list ${hasVisual ? "practice-list--unnumbered" : ""}">${questionsHtml}</ol>
          ${actionsHtml}
        </div>
      `;
      if (sec._bareCard) return cardInner;

      if (sec.grammarBox) {
        cardsHtml = `
          <div class="practice-with-grammar">
            <aside class="grammar-card">
              <h3 class="grammar-card-title">${escapeHtml(sec.grammarBox.titleEn)}</h3>
              <p class="grammar-card-sub">${escapeHtml(sec.grammarBox.titleTet)}</p>
              <div class="grammar-highlight">${escapeHtml(sec.grammarBox.en)}<em>${escapeHtml(sec.grammarBox.tet)}</em></div>
            </aside>
            ${cardInner}
          </div>
        `;
      } else {
        cardsHtml = cardInner;
      }
    }

    const illustrationHtml = sec.illustration
      ? `<figure style="max-width:440px;margin:18px auto 0;text-align:center;">
           <img src="${escapeHtml(sec.illustration.src)}" alt="${escapeHtml(sec.illustration.alt)}" loading="lazy" style="margin:0 auto;">
         </figure>`
      : "";

    const postAudioHtml = sec.audioAfter
      ? `<div style="margin-top:16px;">
           ${renderInstructionRow(["listen"], escapeHtml(sec.audioAfter.noteEn || "Listen to check your answers."), escapeHtml(sec.audioAfter.noteTet || "Rona hodi verifika resposta."))}
           ${renderAudioPlayer(sec.audioAfter)}
         </div>`
      : "";

    if (sec._bare) {
      return `
        ${sec.instructionEn ? renderInstructionRow(sec.icons, sec.instructionEnHtml || escapeHtml(sec.instructionEn), sec.instructionTetHtml || escapeHtml(sec.instructionTet || "")) : ""}
        ${cardsHtml}
      `;
    }

    return `
      <section class="lesson-section" aria-labelledby="sec-${sec.id}">
        ${renderSectionHeader(sec.labelEn, sec.labelTet)}
        ${bannerHtml}
        ${leadHtml}
        ${sec.instructionEn ? renderInstructionRow(sec.icons, sec.instructionEnHtml || escapeHtml(sec.instructionEn), sec.instructionTetHtml || escapeHtml(sec.instructionTet || "")) : ""}
        ${renderAudioPlayer(sec.audio)}
        ${photoHtml}
        ${diagramHtml}
        ${extraInstructionHtml}
        ${cardsHtml}
        ${illustrationHtml}
        ${postAudioHtml}
        ${renderReferenceCallout(sec.reference)}
      </section>
    `;
  }

  function renderVocabTableSection(sec) {
    let tableHtml = "";
    if (sec.tableType === "sound-letters") {
      const headers = sec.columns
        .map((c) => `<th><img src="./images/vowels/${escapeHtml(c.slug)}.png" alt="${escapeHtml(c.slug.replace(/-/g, " "))} vowel"></th>`)
        .join("");
      const cells = sec.columns
        .map((c) => `<td>${c.letters.map((l) => escapeHtml(l)).join("<br>")}</td>`)
        .join("");
      tableHtml = `
        <div class="sound-letters-scroll">
          <table class="sound-letters-table">
            <thead><tr>${headers}</tr></thead>
            <tbody><tr>${cells}</tr></tbody>
          </table>
        </div>
      `;
    } else if (sec.tableType === "bilingual-phrases") {
      const rows = sec.rows
        .map((r) => `<tr><td>${escapeHtml(r.en)}</td><td class="phrase-tet">${escapeHtml(r.tet)}</td></tr>`)
        .join("");
      tableHtml = `
        <table class="phrase-table">
          <thead><tr><th>${escapeHtml(sec.col1 || "English")}</th><th>${escapeHtml(sec.col2 || "Tetun")}</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      `;
    }

    return `
      <section class="lesson-section" aria-labelledby="sec-${sec.id}">
        ${renderSectionHeader(sec.labelEn, sec.labelTet)}
        ${renderInstructionRow(sec.icons, sec.instructionEnHtml || escapeHtml(sec.instructionEn || ""), sec.instructionTetHtml || escapeHtml(sec.instructionTet || ""))}
        ${renderAudioPlayer(sec.audio)}
        <div class="vocab-card" style="max-width:660px;">
          ${sec.cardTitleEn ? `<h3 class="vocab-card-title">${sec.cardTitleEn}</h3>` : ""}
          ${sec.cardTitleTet ? `<p class="vocab-card-sub">${sec.cardTitleTet}</p>` : ""}
          ${tableHtml}
        </div>
      </section>
    `;
  }

  function renderVocabGridSection(sec) {
    function renderOneCard(cardObj) {
      const gridMod = cardObj.imageStyle === "photo" ? "vocab-grid--photo" : cardObj.imageStyle === "square" ? "vocab-grid--square" : "vocab-grid--cutout";
      const itemsHtml = (cardObj.items || [])
        .map((it) => {
          const vowelsHtml = (it.vowels || [])
            .map((slug) => `<img src="./images/vowels/${escapeHtml(slug)}.png" alt="${escapeHtml(slug.replace(/-/g, " "))} vowel" class="vowel-dot-img" width="24" height="24" loading="lazy">`)
            .join("");
          const vowelRow = vowelsHtml ? `<div class="vowel-dot-row">${vowelsHtml}</div>` : "";
          return `
            <div class="vocab-grid-item">
              <img src="${escapeHtml(it.img)}" alt="${escapeHtml(it.alt || it.enPlain || "")}" class="vocab-grid-img" loading="lazy">
              ${cardObj.vowelsBelowWord ? `<span class="vocab-grid-en">${it.enHtml || escapeHtml(it.enPlain)}</span>${vowelRow}` : `${vowelRow}<span class="vocab-grid-en">${it.enHtml || escapeHtml(it.enPlain)}</span>`}
              ${it.tet ? `<span class="vocab-grid-tet">${escapeHtml(it.tet)}</span>` : ""}
            </div>
          `;
        })
        .join("");

      return `
        <div class="vocab-card" style="margin-bottom:16px;">
          ${cardObj.cardTitleEn ? `<h3 class="vocab-card-title">${cardObj.cardTitleEn}</h3>` : ""}
          ${cardObj.cardTitleTet ? `<p class="vocab-card-sub">${cardObj.cardTitleTet}</p>` : ""}
          <div class="vocab-grid ${gridMod}">${itemsHtml}</div>
        </div>
      `;
    }

    const cardsHtml = sec.groups ? sec.groups.map((g) => renderOneCard(g)).join("") : renderOneCard(sec);

    return `
      <section class="lesson-section" aria-labelledby="sec-${sec.id}">
        ${renderSectionHeader(sec.labelEn, sec.labelTet)}
        ${sec.preQuestionEn ? renderInstructionRow(["speak"], sec.preQuestionEn, sec.preQuestionTet || "") : ""}
        ${renderInstructionRow(sec.icons, sec.instructionEnHtml || escapeHtml(sec.instructionEn || ""), sec.instructionTetHtml || escapeHtml(sec.instructionTet || ""))}
        ${renderAudioPlayer(sec.audio)}
        ${cardsHtml}
      </section>
    `;
  }

  function renderVocabListSection(sec) {
    const itemsHtml = (sec.items || [])
      .map((it) => {
        const vowels = (it.vowels || [])
          .map((slug) => `<img src="./images/vowels/${escapeHtml(slug)}.png" alt="${escapeHtml(slug.replace(/-/g, " "))} vowel" class="vowel-dot-img" width="24" height="24">`)
          .join("");
        const actIcon = it.icon ? `<span class="activity-icon" style="width:30px;height:30px;">${ICONS[it.icon] || ""}</span>` : "";
        return `
          <div class="vocab-list-row">
            <span class="vowel-dot-row">${vowels}</span>
            ${actIcon}
            <span>
              <span class="vocab-list-en">${escapeHtml(it.en)}</span>${it.tet ? ` : <span class="vocab-list-tet">${escapeHtml(it.tet)}</span>` : ""}
            </span>
          </div>
        `;
      })
      .join("");

    return `
      <section class="lesson-section" aria-labelledby="sec-${sec.id}">
        ${renderSectionHeader(sec.labelEn, sec.labelTet)}
        ${renderInstructionRow(sec.icons, sec.instructionEnHtml || escapeHtml(sec.instructionEn || ""), sec.instructionTetHtml || escapeHtml(sec.instructionTet || ""))}
        ${renderAudioPlayer(sec.audio)}
        <div class="vocab-card" style="max-width:600px;">
          ${sec.cardTitleEn ? `<h3 class="vocab-card-title">${escapeHtml(sec.cardTitleEn)}</h3>` : ""}
          ${sec.cardTitleTet ? `<p class="vocab-card-sub">${escapeHtml(sec.cardTitleTet)}</p>` : ""}
          <div class="vocab-list-grid ${sec.twoCol ? "vocab-list-grid--2col" : ""}">${itemsHtml}</div>
        </div>
      </section>
    `;
  }

  function renderVocabNumbersSection(sec) {
    return `
      <section class="lesson-section" aria-labelledby="sec-${sec.id}">
        ${renderSectionHeader(sec.labelEn, sec.labelTet)}
        ${renderReferenceCallout(sec.reference)}
        <div style="margin-top:16px;">
          ${renderInstructionRow(sec.icons, escapeHtml(sec.instructionEn), escapeHtml(sec.instructionTet || ""))}
          ${renderAudioPlayer(sec.audio)}
          <div class="dice-strip">
            <span class="die-face" aria-hidden="true">⚀</span><span>1 one,</span>
            <span class="die-face" aria-hidden="true">⚁</span><span>2 two,</span>
            <span class="die-face" aria-hidden="true">⚂</span><span>${escapeHtml(sec.diceEndText || "3 three… , 30 thirty!")}</span>
          </div>
        </div>
      </section>
    `;
  }

  function renderBookGuideSection(sec) {
    const rowsHtml = (sec.rows || [])
      .map(
        (r) => `
          <div class="book-guide-row">
            <div>
              <span class="book-guide-pill book-guide-pill--${escapeHtml(r.color)}">${escapeHtml(r.pillEn)}</span>
              <div style="margin-top:4px;font-size:0.9rem;font-style:italic;font-weight:700;color:var(--text-tetun);padding-left:6px;">${escapeHtml(r.pillTet)}</div>
            </div>
            <div class="book-guide-desc">
              <span style="font-size:0.96rem;">${r.descEn}</span>
              <span style="font-size:0.9rem;font-style:italic;color:var(--text-tetun);">${r.descTet}</span>
            </div>
            <div class="book-guide-example book-guide-example--${escapeHtml(r.color)}">${r.exampleHtml}</div>
          </div>
        `
      )
      .join("");

    const legendHtml = (sec.iconLegend || [])
      .map(
        (it) => `
          <div class="icon-legend-item">
            <span class="activity-icon">${ICONS[it.icon] || ""}</span>
            <span class="icon-legend-en">${escapeHtml(it.en)}</span>
            <span class="icon-legend-tet">${escapeHtml(it.tet)}</span>
          </div>
        `
      )
      .join("");

    return `
      <section class="lesson-section" aria-labelledby="sec-${sec.id}">
        ${renderSectionHeader(sec.labelEn, sec.labelTet)}
        ${renderInstructionRow(sec.icons, escapeHtml(sec.instructionEn), escapeHtml(sec.instructionTet))}
        ${renderAudioPlayer(sec.audio)}
        <div class="book-guide-rows">${rowsHtml}</div>
        <p class="practice-lead" style="margin-top:18px;">
          ${sec.iconsIntroEn}
          <span class="practice-lead-tet">${sec.iconsIntroTet}</span>
        </p>
        <div class="icons-legend-card">
          <h3 class="vocab-card-title">Icons</h3>
          <p class="vocab-card-sub" style="margin-bottom:8px;">Íkone sira</p>
          <div class="icons-legend-grid">${legendHtml}</div>
        </div>
        ${sec.notebookTask ? `<div class="notebook-prompt"><span class="activity-icon">${ICONS.draw}</span><div class="instruction-text"><span class="instruction-en">${escapeHtml(sec.notebookTask.en)}</span><span class="instruction-tet">${escapeHtml(sec.notebookTask.tet)}</span></div></div>` : ""}
      </section>
    `;
  }

  function renderGameSection(sec) {
    const rulesHtml = (sec.rules || [])
      .map(
        (r) => `
          <li class="game-rule-row">
            <span class="game-rule-badge game-rule-badge--${r.kind === "do" ? "do" : "dont"}" aria-hidden="true">${r.kind === "do" ? "✓" : "✕"}</span>
            <div>
              <div>${r.enHtml}</div>
              <div style="font-style:italic;color:var(--text-tetun);font-size:0.92rem;">${r.tetHtml}</div>
            </div>
          </li>
        `
      )
      .join("");

    const stepsHtml = (sec.steps || [])
      .map((s) => `<p class="practice-lead" style="margin:8px auto;">${s.enHtml}<span class="practice-lead-tet">${s.tetHtml}</span></p>`)
      .join("");

    const photoHtml = sec.photo
      ? `<figure class="photo-frame" style="max-width:620px;margin:0 auto 14px;">
           <img src="${escapeHtml(sec.photo.src)}" alt="${escapeHtml(sec.photo.alt)}" loading="lazy">
         </figure>
         ${sec.photo.caption ? `<p class="photo-caption">${escapeHtml(sec.photo.caption)}</p>` : ""}`
      : "";

    const hasGameBox = Boolean(sec.introEnHtml || rulesHtml);
    const gameBoxHtml = hasGameBox
      ? `<div class="game-card">
           <span class="game-card-banner">${escapeHtml(sec.gameTitle)}</span>
           ${sec.introEnHtml ? `<div>${sec.introEnHtml}</div>` : ""}
           ${sec.introTetHtml ? `<div style="font-style:italic;color:var(--text-tetun);font-size:0.94rem;">${sec.introTetHtml}</div>` : ""}
           ${rulesHtml ? `<ul class="game-rules">${rulesHtml}</ul>` : ""}
           ${sec.outroEnHtml ? `<div style="margin-top:10px;">${sec.outroEnHtml}</div>` : ""}
           ${sec.outroTetHtml ? `<div style="font-style:italic;color:var(--text-tetun);font-size:0.92rem;">${sec.outroTetHtml}</div>` : ""}
         </div>`
      : `<div style="text-align:center;margin-bottom:12px;">
           <span class="game-card-banner" style="background:#DBEAFE;color:var(--brand-navy);">${escapeHtml(sec.gameTitle)}</span>
           ${sec.gameTitleTet ? `<div style="font-style:italic;color:var(--text-tetun);font-size:0.92rem;">${escapeHtml(sec.gameTitleTet)}</div>` : ""}
         </div>`;

    const extraExampleHtml = sec.exampleHtml ? sec.exampleHtml : "";

    return `
      <section class="lesson-section" aria-labelledby="sec-${sec.id}">
        ${renderSectionHeader(sec.labelEn, sec.labelTet)}
        ${sec.photoFirst ? `${gameBoxHtml}${photoHtml}${stepsHtml}${extraExampleHtml}` : `${gameBoxHtml}${stepsHtml}${photoHtml}${extraExampleHtml}`}
      </section>
    `;
  }

  function renderLanguageFocusSection(sec) {
    let bodyHtml = "";
    if (sec.table) {
      const ths = sec.table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("");
      const trs = sec.table.rows.map((r) => `<tr>${r.map((c) => `<td>${escapeHtml(c)}</td>`).join("")}</tr>`).join("");
      bodyHtml += `<table class="lf-table"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table>`;
    }
    if (sec.pronounCards) {
      const gridMod = sec.pronounCards.length === 3 ? "pronoun-grid--3" : "";
      const tiles = sec.pronounCards
        .map(
          (c) => `
            <div class="pronoun-tile">
              ${c.img ? `<img src="${escapeHtml(c.img)}" alt="${escapeHtml(c.word)}" class="pronoun-photo ${c.contain ? "pronoun-photo--contain" : ""}" loading="lazy">` : ""}
              <span class="pronoun-word-big">${escapeHtml(c.word)}</span>
              <span class="pronoun-vowel-line">
                ${c.slug ? `<img src="./images/vowels/${escapeHtml(c.slug)}.png" alt="" class="vowel-dot-img" width="24" height="24">` : ""}
                <span>${escapeHtml(c.caption || c.word)}</span>
              </span>
            </div>
          `
        )
        .join("");
      bodyHtml += `<div class="lang-focus-card"><div class="pronoun-grid ${gridMod}">${tiles}</div></div>`;
    }
    if (sec.formGroups) {
      bodyHtml += sec.formGroups
        .map((fg) => {
          const gridMod = fg.items.length === 3 ? "pronoun-grid--3" : "";
          const tiles = fg.items
            .map(
              (c) => `
                <div class="pronoun-tile">
                  ${c.img ? `<img src="${escapeHtml(c.img)}" alt="${escapeHtml(c.word)}" class="pronoun-photo ${c.contain ? "pronoun-photo--contain" : ""}" loading="lazy">` : ""}
                  <span class="pronoun-word-big">${escapeHtml(c.word)}</span>
                  <span class="pronoun-vowel-line">
                    ${c.slug ? `<img src="./images/vowels/${escapeHtml(c.slug)}.png" alt="" class="vowel-dot-img" width="24" height="24">` : ""}
                    <span>${c.captionHtml || escapeHtml(c.caption || c.word)}</span>
                  </span>
                </div>
              `
            )
            .join("");
          return `
            <div class="lang-focus-card">
              <h3 class="lang-focus-heading">${fg.titleEnHtml}</h3>
              <p class="lang-focus-sub">${fg.titleTetHtml}</p>
              <div class="pronoun-grid ${gridMod}">${tiles}</div>
            </div>
          `;
        })
        .join("");
    }
    const notesHtml = (sec.notes || [])
      .map((n) => `<p class="practice-lead" style="margin-top:10px;">${n.enHtml}<span class="practice-lead-tet">${n.tetHtml}</span></p>`)
      .join("");

    return `
      <section class="lesson-section" aria-labelledby="sec-${sec.id}">
        ${renderSectionHeader(sec.labelEn, sec.labelTet)}
        ${sec.topicEn ? `<p class="practice-lead" style="margin-bottom:8px;">${sec.topicEn}<span class="practice-lead-tet">${sec.topicTet || ""}</span></p>` : ""}
        ${sec.instructionEn ? renderInstructionRow(sec.icons, sec.instructionEnHtml || escapeHtml(sec.instructionEn), sec.instructionTetHtml || escapeHtml(sec.instructionTet || "")) : ""}
        ${renderAudioPlayer(sec.audio)}
        ${bodyHtml}
        ${notesHtml}
      </section>
    `;
  }

  function renderIdCardsSection(sec) {
    const cardsHtml = (sec.cards || [])
      .map(
        (c, idx) => `
          <div class="id-card-box" data-id-card="${idx}">
            <div class="id-card-top">
              <span class="id-card-title">${escapeHtml(c.roleLabel)}</span>
              <button type="button" class="id-reveal-btn" data-reveal-card="${idx}">Show Card</button>
            </div>
            <div class="id-card-body">
              <img src="${escapeHtml(c.photo)}" alt="${escapeHtml(c.roleLabel)} portrait" class="id-card-photo" width="86" height="86">
              <div class="id-card-fields">
                <div>Name: <span class="id-field-val" data-secret="${escapeHtml(c.name)}"><span class="id-field-hidden">••••••</span></span><span class="id-field-tet">Naran</span></div>
                <div>From: <span class="id-field-val" data-secret="${escapeHtml(c.from)}"><span class="id-field-hidden">••••••</span></span><span class="id-field-tet">Hosi</span></div>
                <div>Age: <span class="id-field-val" data-secret="${escapeHtml(c.age)}"><span class="id-field-hidden">••</span></span><span class="id-field-tet">Idade</span></div>
              </div>
            </div>
          </div>
        `
      )
      .join("");

    return `
      <section class="lesson-section" aria-labelledby="sec-${sec.id}">
        ${renderSectionHeader(sec.labelEn, sec.labelTet)}
        <p class="practice-lead">${escapeHtml(sec.leadEn)}<span class="practice-lead-tet">${escapeHtml(sec.leadTet)}</span></p>
        ${renderInstructionRow(sec.icons, escapeHtml(sec.instructionEn), escapeHtml(sec.instructionTet || ""))}
        <div class="question-bubble-banner" style="max-width:560px;">
          <span class="question-bubble-en">${escapeHtml(sec.promptEn)}</span>
          <span class="question-bubble-tet">${escapeHtml(sec.promptTet)}</span>
        </div>
        <div class="id-cards-grid">${cardsHtml}</div>
      </section>
    `;
  }

  function renderCustomHtmlSection(sec) {
    return `
      <section class="lesson-section" aria-labelledby="sec-${sec.id}">
        ${renderSectionHeader(sec.labelEn, sec.labelTet)}
        ${sec.instructionEn ? renderInstructionRow(sec.icons, sec.instructionEnHtml || escapeHtml(sec.instructionEn), sec.instructionTetHtml || escapeHtml(sec.instructionTet || "")) : ""}
        ${renderAudioPlayer(sec.audio)}
        ${sec.bodyHtml}
      </section>
    `;
  }

  function renderSoundsSection(sec) {
    let bodyHtml = "";
    if (sec.rows) {
      bodyHtml = `
        <div class="sounds-rows">
          ${sec.rows
            .map(
              (r) => `
                <div class="sounds-row-item">
                  ${r.slug ? `<img src="./images/vowels/${escapeHtml(r.slug)}.png" alt="${escapeHtml(r.slug.replace(/-/g, " "))} vowel" class="vowel-badge-img" style="width:36px;height:36px;">` : ""}
                  <div class="line-text">
                    <span class="line-en">${r.enHtml}</span>
                    <span class="line-tet">${escapeHtml(r.tet)}</span>
                  </div>
                </div>
              `
            )
            .join("")}
        </div>
      `;
    } else {
      const colsHtml = (sec.columns || [])
        .map((colGroups) => {
          const groupsHtml = colGroups
            .map((grp) => {
              const wordsHtml = grp.words.map((w) => `<li>${w}</li>`).join("");
              return `
                <div class="vowel-group">
                  <img src="${escapeHtml(grp.icon)}" alt="${escapeHtml(grp.vowelName)} vowel sound" class="vowel-badge-img" width="48" height="48">
                  <ul class="vowel-words">${wordsHtml}</ul>
                </div>
              `;
            })
            .join("");
          return `<div class="vowel-col">${groupsHtml}</div>`;
        })
        .join("");

      bodyHtml = `
        <div class="sounds-layout">
          <div class="vowel-columns" style="grid-template-columns:repeat(${(sec.columns || []).length},1fr);" role="region" aria-label="English color vowel word groups">
            ${colsHtml}
          </div>
          ${renderReferenceCallout(sec.reference)}
        </div>
      `;
    }

    return `
      <section class="lesson-section" aria-labelledby="sec-${sec.id}">
        ${renderSectionHeader(sec.labelEn, sec.labelTet)}
        ${renderInstructionRow(sec.icons, escapeHtml(sec.instructionEn), escapeHtml(sec.instructionTet || ""))}
        ${renderAudioPlayer(sec.audio)}
        ${bodyHtml}
      </section>
    `;
  }

  function renderYourTurnSection(sec) {
    const bannerHtml = sec.questionBanner
      ? `<div class="question-bubble-banner">
           <span class="question-bubble-en">${escapeHtml(sec.questionBanner.en)}</span>
           <span class="question-bubble-tet">${escapeHtml(sec.questionBanner.tet)}</span>
         </div>`
      : "";

    const preNoteHtml = sec.preNoteEn
      ? `<p class="practice-lead">${sec.preNoteEn}${sec.preNoteTet ? `<span class="practice-lead-tet">${sec.preNoteTet}</span>` : ""}</p>`
      : "";

    const linesHtml = (sec.lines || [])
      .map((line) => {
        if (line.role) {
          const contentHtml = line.html || escapeHtml(line.text || "");
          return `
            <li class="dialogue-line dialogue-line--named">
              <span class="speaker-role">${escapeHtml(line.role)}</span>
              <div class="line-text"><span class="line-en">${contentHtml}</span></div>
            </li>
          `;
        }
        const badgeClass = line.speaker === "A" ? "speaker-badge--a" : "speaker-badge--b";
        const contentHtml = line.beforeBlank !== undefined
          ? `<span>${escapeHtml(line.beforeBlank)}<input type="text" class="blank-input blank-input--inline" aria-label="${escapeHtml(line.ariaLabel || "Blank")}" autocomplete="off">${escapeHtml(line.afterBlank || "")}</span>`
          : `<span>${line.html || escapeHtml(line.text || "")}</span>`;
        return `
          <li class="dialogue-line">
            <div class="speaker-col">
              <span class="speaker-badge ${badgeClass}" aria-label="Person ${escapeHtml(line.speaker)}">${escapeHtml(line.speaker)}</span>
            </div>
            <div class="line-text">
              <span class="line-en">${contentHtml}</span>
            </div>
          </li>
        `;
      })
      .join("");

    const promptHtml = sec.promptLines
      ? sec.promptLines
          .map(
            (p) => `
              <p style="margin:6px 0;text-align:center;font-size:1rem;">
                <span>${p.enHtml}</span>
                ${p.tetHtml ? `<span style="display:block;font-style:italic;color:var(--text-tetun);font-size:0.92rem;">${p.tetHtml}</span>` : ""}
              </p>
            `
          )
          .join("")
      : "";

    const hasCard = (sec.lines && sec.lines.length > 0) || Boolean(promptHtml);
    const cardHtml = hasCard
      ? `
        <div class="dialogue-card dialogue-card--your-turn">
          ${
            sec.cardTitleEn
              ? `<div class="dialogue-card-header">
                   <h3 class="dialogue-card-title">${escapeHtml(sec.cardTitleEn)}</h3>
                   ${sec.cardTitleTet ? `<p class="dialogue-card-sub">${escapeHtml(sec.cardTitleTet)}</p>` : ""}
                 </div>`
              : ""
          }
          ${linesHtml ? `<ul class="dialogue-lines">${linesHtml}</ul>` : ""}
          ${promptHtml}
        </div>
      `
      : "";

    const closingHtml = sec.closingNoteEn
      ? `<p class="partner-note">
           <span class="partner-note-en">${sec.closingNoteEn}</span>
           ${sec.closingNoteTet ? `<span class="partner-note-tet">${sec.closingNoteTet}</span>` : ""}
         </p>`
      : "";

    const badgesHtml = sec.lessonBadges
      ? `<div class="lesson-preview-list">
           ${sec.lessonBadges
             .map(
               (b) => `
                 <div class="lesson-preview-row">
                   <span class="lesson-code-pill">${escapeHtml(b.code)}</span>
                   <div class="lesson-preview-titles">
                     <span class="lesson-preview-en">${escapeHtml(b.en)}</span>
                     <span class="lesson-preview-tet">${escapeHtml(b.tet)}</span>
                   </div>
                 </div>
               `
             )
             .join("")}
         </div>`
      : "";

    const mindMapHtml = sec.mindMapImage
      ? `<figure style="max-width:640px;margin:14px auto 0;text-align:center;">
           <img src="${escapeHtml(sec.mindMapImage.src)}" alt="${escapeHtml(sec.mindMapImage.alt)}" loading="lazy" style="margin:0 auto;border-radius:12px;">
         </figure>`
      : "";

    const promiseChipsHtml = sec.promiseChips
      ? `<div class="promise-chips" role="group" aria-label="Study habit ideas">
           ${sec.promiseChips
             .map((chip, idx) => `<button type="button" class="promise-chip promise-chip--c${(idx % 6) + 1}" data-promise-value="${escapeHtml(chip)}">${escapeHtml(chip)}</button>`)
             .join("")}
         </div>`
      : "";

    const mindMapStarterHtml = sec.mindMapStarter
      ? `<div class="mindmap-starter">
           <div class="mindmap-starter-center">${escapeHtml(sec.mindMapStarter.center)}</div>
           <div class="mindmap-starter-branch">${escapeHtml(sec.mindMapStarter.branch)}</div>
         </div>`
      : "";

    const footerBannerHtml = sec.footerBannerImg
      ? `<figure style="max-width:620px;margin:18px auto 0;"><img src="${escapeHtml(sec.footerBannerImg.src)}" alt="${escapeHtml(sec.footerBannerImg.alt)}" loading="lazy" style="border-radius:12px;"></figure>`
      : "";

    const mainBody = sec.photo
      ? `<div class="split-grid split-grid--photo-first">
           <div>
             ${cardHtml}
             ${closingHtml}
           </div>
           <figure class="photo-frame">
             <img src="${escapeHtml(sec.photo.src)}" alt="${escapeHtml(sec.photo.alt)}" loading="lazy">
           </figure>
         </div>`
      : `<div style="max-width:560px;margin:0 auto;">
           ${cardHtml}
           ${mindMapStarterHtml}
           ${mindMapHtml}
           ${promiseChipsHtml}
           ${badgesHtml}
           ${closingHtml}
           ${footerBannerHtml}
         </div>`;

    if (sec._bare) {
      return `
        ${sec.instructionEn ? renderInstructionRow(sec.icons, sec.instructionEnHtml || escapeHtml(sec.instructionEn), sec.instructionTetHtml || escapeHtml(sec.instructionTet || "")) : ""}
        ${cardsHtml}
      `;
    }

    return `
      <section class="lesson-section" aria-labelledby="sec-${sec.id}">
        ${renderSectionHeader(sec.labelEn, sec.labelTet)}
        ${bannerHtml}
        ${preNoteHtml}
        ${sec.instructionEn ? renderInstructionRow(sec.icons, sec.instructionEnHtml || escapeHtml(sec.instructionEn), sec.instructionTetHtml || sec.instructionTet || "") : ""}
        ${mainBody}
      </section>
    `;
  }

  function renderLesson(period, lessonNum) {
    const key = `${period}-${lessonNum}`;
    const lesson = getLoadedLesson(key);

    if (!lesson) {
      const info = DATA.lessonDirectory[key];
      const pillMod = period === 2 ? "lesson-code-pill--p2" : period === 3 ? "lesson-code-pill--p3" : "";
      lessonContainer.innerHTML = `
        <div class="coming-soon-card">
          <span class="lesson-code-pill ${pillMod}">P${period} L${lessonNum}</span>
          <h2>${info ? escapeHtml(info.titleEn) : `Period ${period}, Lesson ${lessonNum}`}</h2>
          <p>${info && info.titleTet ? `<em>${escapeHtml(info.titleTet)}</em><br>` : ""}This lesson hasn’t been converted yet. You can preview Period 1, Lessons 1–9 right now.</p>
          <button type="button" id="backToPilotBtn" class="primary-btn">Go to Period 1, Lesson 1</button>
        </div>
      `;
      const backBtn = document.getElementById("backToPilotBtn");
      if (backBtn) {
        backBtn.addEventListener("click", () => navigateTo(1, 1));
      }
      return;
    }

    if (lesson.type === "assessment") {
      renderAssessmentLesson(lesson);
      return;
    }

    const numLesson = Number(lessonNum);
    const isUnit2 = numLesson >= 13 && numLesson <= 21;
    const isReview = numLesson >= 25 && numLesson <= 30;
    let pillMod = "";
    let titleMod = "";
    if (period === 2) {
      pillMod = isReview ? "lesson-code-pill--p2-review" : isUnit2 ? "lesson-code-pill--p2-u2" : "lesson-code-pill--p2";
      titleMod = isReview ? "lesson-title-en--p2-review" : isUnit2 ? "lesson-title-en--p2-u2" : "lesson-title-en--p2";
    } else if (period === 3) {
      pillMod = isReview ? "lesson-code-pill--p3-review" : isUnit2 ? "lesson-code-pill--p3-u2" : "lesson-code-pill--p3";
      titleMod = isReview ? "lesson-title-en--p3-review" : isUnit2 ? "lesson-title-en--p3-u2" : "lesson-title-en--p3";
    } else {
      pillMod = isReview ? "lesson-code-pill--review" : isUnit2 ? "lesson-code-pill--u2" : "";
      titleMod = isReview ? "lesson-title-en--review" : isUnit2 ? "lesson-title-en--u2" : "";
    }
    const sectionsHtml = lesson.sections
      .map((sec) => {
        if (sec.type === "dialogue") return renderDialogueSection(sec);
        if (sec.type === "practice") return renderPracticeSection(sec);
        if (sec.type === "sounds") return renderSoundsSection(sec);
        if (sec.type === "your-turn") return renderYourTurnSection(sec);
        if (sec.type === "vocab-table") return renderVocabTableSection(sec);
        if (sec.type === "vocab-grid") return renderVocabGridSection(sec);
        if (sec.type === "vocab-list") return renderVocabListSection(sec);
        if (sec.type === "vocab-numbers") return renderVocabNumbersSection(sec);
        if (sec.type === "book-guide") return renderBookGuideSection(sec);
        if (sec.type === "game") return renderGameSection(sec);
        if (sec.type === "language-focus") return renderLanguageFocusSection(sec);
        if (sec.type === "id-cards") return renderIdCardsSection(sec);
        if (sec.type === "custom-html") return renderCustomHtmlSection(sec);
        return "";
      })
      .join("");

    lessonContainer.innerHTML = `
      <article class="lesson-article">
        <header class="lesson-hero">
          <span class="lesson-code-pill ${pillMod}">${escapeHtml(lesson.code)}</span>
          <h1 class="lesson-title-en ${titleMod}">${escapeHtml(lesson.titleEn)}</h1>
          <p class="lesson-title-tet">${escapeHtml(lesson.titleTet)}</p>
        </header>
        ${sectionsHtml}
      </article>
    `;

    initAudioPlayers();
    initPracticeCards();
    initSortExercises();
    initResourceLinks();
    initPromiseChips();
    initIdCards();
  }

  function initSortExercises() {
    lessonContainer.querySelectorAll(".sort-exercise").forEach((box) => {
      const bank = box.querySelector(".sort-bank");
      const chips = Array.from(box.querySelectorAll(".sort-chip"));
      const buckets = Array.from(box.querySelectorAll(".sort-bucket"));
      const checkBtn = box.querySelector(".sort-check-btn");
      const resetBtn = box.querySelector(".sort-reset-btn");
      const feedbackEl = box.querySelector(".sort-feedback");
      if (!bank || !chips.length || !buckets.length) return;

      let selectedChip = null;

      function clearFeedback() {
        if (feedbackEl) {
          feedbackEl.textContent = "";
          feedbackEl.className = "practice-feedback sort-feedback";
        }
        box.querySelectorAll(".sort-placed").forEach((el) => {
          el.classList.remove("is-correct", "is-wrong");
        });
      }

      function selectChip(chip) {
        chips.forEach((c) => c.classList.remove("is-selected"));
        selectedChip = chip;
        if (selectedChip) selectedChip.classList.add("is-selected");
      }

      chips.forEach((chip) => {
        chip.addEventListener("click", () => {
          if (chip.disabled) return;
          clearFeedback();
          selectChip(selectedChip === chip ? null : chip);
        });
      });

      function placeIntoBucket(bucket) {
        if (!selectedChip || selectedChip.disabled) return;
        clearFeedback();
        const chip = selectedChip;
        const list = bucket.querySelector(".sort-bucket-list");
        const li = document.createElement("li");
        li.className = "sort-placed";
        li.dataset.word = chip.dataset.word;
        li.dataset.expectedCat = chip.dataset.cat;
        li.dataset.placedCat = bucket.dataset.bucket;
        li.innerHTML = `<button type="button" class="sort-placed-btn">${escapeHtml(chip.dataset.word)} <span aria-hidden="true">×</span></button>`;
        li.querySelector("button").addEventListener("click", (e) => {
          e.stopPropagation();
          clearFeedback();
          li.remove();
          chip.disabled = false;
          chip.classList.remove("is-used");
        });
        list.appendChild(li);
        chip.disabled = true;
        chip.classList.remove("is-selected");
        chip.classList.add("is-used");
        selectedChip = null;
      }

      buckets.forEach((bucket) => {
        bucket.addEventListener("click", () => placeIntoBucket(bucket));
        bucket.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            placeIntoBucket(bucket);
          }
        });
      });

      if (checkBtn) {
        checkBtn.addEventListener("click", () => {
          clearFeedback();
          const placed = Array.from(box.querySelectorAll(".sort-placed:not(.sort-placed--example)"));
          const unplaced = chips.filter((c) => !c.disabled).length;
          let wrongCount = 0;
          placed.forEach((li) => {
            const validCats = (li.dataset.expectedCat || "").split("|").map((s) => s.trim());
            if (validCats.includes(li.dataset.placedCat)) {
              li.classList.add("is-correct");
            } else {
              li.classList.add("is-wrong");
              wrongCount++;
            }
          });
          if (!feedbackEl) return;
          if (unplaced > 0) {
            feedbackEl.classList.add("practice-feedback--warn");
            feedbackEl.innerHTML = `Sort all words first (${unplaced} left). <span class="practice-feedback-tet">Fahe liafuan hotu uluk.</span>`;
          } else if (wrongCount === 0) {
            feedbackEl.classList.add("practice-feedback--ok");
            feedbackEl.innerHTML = `Great job! All words sorted correctly! <span class="practice-feedback-tet">Di’ak tebes!</span>`;
          } else {
            feedbackEl.classList.add("practice-feedback--warn");
            feedbackEl.innerHTML = `Tap any red word to move it to the other column. <span class="practice-feedback-tet">Koko fali!</span>`;
          }
        });
      }

      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          clearFeedback();
          box.querySelectorAll(".sort-placed:not(.sort-placed--example)").forEach((li) => li.remove());
          chips.forEach((c) => {
            c.disabled = false;
            c.classList.remove("is-used", "is-selected");
          });
          selectedChip = null;
        });
      }
    });
  }

  function initIdCards() {
    lessonContainer.querySelectorAll("[data-reveal-card]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const card = btn.closest("[data-id-card]");
        if (!card) return;
        const showing = btn.classList.toggle("is-shown");
        btn.textContent = showing ? "Hide Card" : "Show Card";
        card.querySelectorAll("[data-secret]").forEach((el) => {
          el.innerHTML = showing ? escapeHtml(el.dataset.secret) : `<span class="id-field-hidden">••••••</span>`;
        });
      });
    });
  }

  function initPromiseChips() {
    const chips = lessonContainer.querySelectorAll("[data-promise-value]");
    if (!chips.length) return;
    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        const section = chip.closest(".lesson-section");
        const targetInput = section ? section.querySelector("input.blank-input") : null;
        if (targetInput) {
          targetInput.value = chip.dataset.promiseValue;
          targetInput.focus();
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     Assessed Project Renderer (A1–A6: Activities, Task Sheet, Rubric)
     ------------------------------------------------------------------------ */
  function renderAssessmentLesson(lesson) {
    const activitiesHtml = (lesson.activities || [])
      .map((act) => {
        const bubblesHtml = (act.questionBubbles || [])
          .map(
            (b) => `
              <div class="question-bubble-banner">
                <span class="question-bubble-en">${b.enHtml}</span>
                <span class="question-bubble-tet">${b.tetHtml}</span>
                ${b.enHtml2 ? `<span class="question-bubble-en" style="margin-top:8px;">${b.enHtml2}</span><span class="question-bubble-tet">${b.tetHtml2}</span>` : ""}
              </div>
            `
          )
          .join("");

        const leadLinesHtml = (act.leadLines || [])
          .map((l) => `<p class="practice-lead">${l.enHtml}<span class="practice-lead-tet">${l.tetHtml}</span></p>`)
          .join("");

        const subTasksHtml = (act.subTasks || [])
          .map((st) => renderInstructionRow([st.icon], st.enHtml, st.tetHtml))
          .join("");

        let tableHtml = "";
        if (act.exampleTable) {
          const ths = act.exampleTable.headers
            .map((h) => `<th>${escapeHtml(h.en)}<em>${escapeHtml(h.tet)}</em></th>`)
            .join("");
          const trs = act.exampleTable.rows
            .map(
              (r) =>
                `<tr>${r.map((c) => `<td>${escapeHtml(c.en)}<em>${escapeHtml(c.tet)}</em></td>`).join("")}</tr>`
            )
            .join("");
          tableHtml = `<table class="assessment-example-table"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table>`;
        }

        const photoHtml = act.photo
          ? `<figure class="photo-frame" style="max-width:600px;margin:14px auto 0;">
               <img src="${escapeHtml(act.photo.src)}" alt="${escapeHtml(act.photo.alt)}" loading="lazy">
             </figure>`
          : "";

        const closingHtml = act.closingEnHtml
          ? `<p class="partner-note"><span class="partner-note-en">${act.closingEnHtml}</span><span class="partner-note-tet">${act.closingTetHtml || ""}</span></p>`
          : "";

        return `
          <section class="lesson-section" aria-labelledby="act-${act.id}">
            ${renderSectionHeader(act.labelEn, act.labelTet)}
            ${act.instructionEnHtml ? renderInstructionRow(act.icons, act.instructionEnHtml, act.instructionTetHtml || "") : ""}
            ${renderAudioPlayer(act.audio)}
            ${leadLinesHtml}
            ${bubblesHtml}
            ${subTasksHtml}
            ${tableHtml}
            ${act.bodyHtml || ""}
            ${photoHtml}
            ${closingHtml}
          </section>
        `;
      })
      .join("");

    function buildTaskSheetHtml(data) {
      const groupsHtml = (data.groups || [])
        .map(
          (g) => `
            <h4 class="task-sheet-sub">${escapeHtml(g.title)}</h4>
            <ul class="task-sheet-list">
              ${g.bullets.map((b) => `<li>${b}</li>`).join("")}
            </ul>
          `
        )
        .join("");

      return `
        <div class="task-sheet-card">
          <h2 class="task-sheet-heading">${escapeHtml(data.heading)}</h2>
          <div class="task-sheet-block">
            <h3 class="task-sheet-label">${escapeHtml(data.objectiveTitle)}</h3>
            <ul class="task-sheet-list"><li>${escapeHtml(data.objective)}</li></ul>
          </div>
          <div class="task-sheet-block">
            <h3 class="task-sheet-label">${escapeHtml(data.situationTitle)}</h3>
            <ul class="task-sheet-list"><li>${escapeHtml(data.situation)}</li></ul>
          </div>
          <div class="task-sheet-block">
            <h3 class="task-sheet-label">${escapeHtml(data.tasksTitle)}</h3>
            ${groupsHtml}
          </div>
        </div>
      `;
    }

    function buildRubricHtml(data) {
      const mobileCards = data.rows
        .map(
          (r) => `
            <div class="rubric-card">
              <div class="rubric-card-header">
                <h3 class="rubric-comp-title">${escapeHtml(r.title)}</h3>
                <p class="rubric-comp-q">${escapeHtml(r.question)}</p>
              </div>
              <div class="rubric-scores">
                <div class="rubric-score-row"><span class="rubric-score-pill rubric-score-pill--2">2</span><span>${escapeHtml(r.s2)}</span></div>
                <div class="rubric-score-row"><span class="rubric-score-pill rubric-score-pill--1">1</span><span>${escapeHtml(r.s1)}</span></div>
                <div class="rubric-score-row"><span class="rubric-score-pill rubric-score-pill--0">0</span><span>${escapeHtml(r.s0)}</span></div>
              </div>
            </div>
          `
        )
        .join("");

      const desktopRows = data.rows
        .map(
          (r) => `
            <tr>
              <td><strong>${escapeHtml(r.title)}</strong><br>${escapeHtml(r.question)}</td>
              <td>${escapeHtml(r.s2)}</td>
              <td>${escapeHtml(r.s1)}</td>
              <td>${escapeHtml(r.s0)}</td>
            </tr>
          `
        )
        .join("");

      const scoringItems = data.scoring
        .map((s) => `<li><span class="scoring-range">${escapeHtml(s.range)}</span>${escapeHtml(s.label)}</li>`)
        .join("");

      return `
        <h2 class="rubric-heading">${escapeHtml(data.heading)}</h2>
        <div class="rubric-cards">${mobileCards}</div>
        <table class="rubric-table-desktop">
          <thead>
            <tr>
              <th>${escapeHtml(data.colHeader)}</th>
              <th>2</th>
              <th>1</th>
              <th>0</th>
            </tr>
          </thead>
          <tbody>${desktopRows}</tbody>
        </table>
        <div class="scoring-box">
          <h4>${escapeHtml(data.scoringTitle)}</h4>
          <ul class="scoring-list">${scoringItems}</ul>
        </div>
      `;
    }

    const hasActivities = Array.isArray(lesson.activities) && lesson.activities.length > 0;

    lessonContainer.innerHTML = `
      <article class="lesson-article">
        <header class="lesson-hero">
          <span class="lesson-code-pill lesson-code-pill--assessment">${escapeHtml(lesson.code)}</span>
          <h1 class="lesson-title-en lesson-title-en--assessment">${escapeHtml(lesson.titleEn)}</h1>
          <p class="lesson-title-tet">${escapeHtml(lesson.titleTet)}</p>
        </header>

        <div class="assessment-tabs" role="tablist" aria-label="Assessment sections">
          ${hasActivities ? `<button type="button" class="assessment-tab-btn is-active" role="tab" aria-selected="true" data-atab="activities">Activities</button>` : ""}
          <button type="button" class="assessment-tab-btn ${hasActivities ? "" : "is-active"}" role="tab" aria-selected="${hasActivities ? "false" : "true"}" data-atab="tasks">Task Sheet</button>
          <button type="button" class="assessment-tab-btn" role="tab" aria-selected="false" data-atab="rubric">Rubric</button>
        </div>

        ${hasActivities ? `<div class="assessment-panel" data-apanel="activities">${activitiesHtml}</div>` : ""}

        <div class="assessment-panel" data-apanel="tasks" ${hasActivities ? "hidden" : ""}>
          <div class="lang-toggle-bar" role="group" aria-label="Task sheet language">
            <button type="button" class="lang-pill-btn is-active" data-lang-target="tasks" data-lang="en">English</button>
            <button type="button" class="lang-pill-btn" data-lang-target="tasks" data-lang="tet">Tetun</button>
          </div>
          <div data-lang-pane="tasks-en">${buildTaskSheetHtml(lesson.taskSheet.en)}</div>
          <div data-lang-pane="tasks-tet" hidden>${buildTaskSheetHtml(lesson.taskSheet.tet)}</div>
        </div>

        <div class="assessment-panel" data-apanel="rubric" hidden>
          <div class="lang-toggle-bar" role="group" aria-label="Rubric language">
            <button type="button" class="lang-pill-btn is-active" data-lang-target="rubric" data-lang="en">English</button>
            <button type="button" class="lang-pill-btn" data-lang-target="rubric" data-lang="tet">Tetun</button>
          </div>
          <div data-lang-pane="rubric-en">${buildRubricHtml(lesson.rubric.en)}</div>
          <div data-lang-pane="rubric-tet" hidden>${buildRubricHtml(lesson.rubric.tet)}</div>
        </div>
      </article>
    `;

    // Wire sub-tabs and EN/Tetun language toggles
    const tabBtns = lessonContainer.querySelectorAll("[data-atab]");
    const panels = lessonContainer.querySelectorAll("[data-apanel]");
    tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.atab;
        tabBtns.forEach((b) => {
          const active = b.dataset.atab === target;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", active ? "true" : "false");
        });
        panels.forEach((p) => {
          p.hidden = p.dataset.apanel !== target;
        });
      });
    });

    lessonContainer.querySelectorAll("[data-lang-target]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const grp = btn.dataset.langTarget;
        const lang = btn.dataset.lang;
        lessonContainer.querySelectorAll(`[data-lang-target="${grp}"]`).forEach((b) => {
          b.classList.toggle("is-active", b.dataset.lang === lang);
        });
        const enPane = lessonContainer.querySelector(`[data-lang-pane="${grp}-en"]`);
        const tetPane = lessonContainer.querySelector(`[data-lang-pane="${grp}-tet"]`);
        if (enPane) enPane.hidden = lang !== "en";
        if (tetPane) tetPane.hidden = lang !== "tet";
      });
    });

    initAudioPlayers();
    initPracticeCards();
    initSortExercises();
    initResourceLinks();
  }

  function initResourceLinks() {
    lessonContainer.querySelectorAll("[data-open-resource]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const opts = btn.dataset.transcriptCode ? { transcriptCode: btn.dataset.transcriptCode } : null;
        navigateToResource(btn.dataset.openResource, true, opts);
      });
    });
  }

  function renderResource(resourceId, options = null) {
    const res = DATA.resources && DATA.resources[resourceId];
    const meta = (DATA.resourceList || []).find((r) => r.id === resourceId);

    if (!res) {
      lessonContainer.innerHTML = `
        <div class="coming-soon-card">
          <span class="lesson-code-pill">Resource</span>
          <h2>${meta ? escapeHtml(meta.titleEn) : "Resource"}</h2>
          <p>${meta && meta.titleTet ? `<em>${escapeHtml(meta.titleTet)}</em><br>` : ""}This resource section hasn’t been added yet. You can open <strong>English Alphabet and Sounds</strong> right now.</p>
          <button type="button" id="openSoundsBtn" class="primary-btn">Open English Alphabet and Sounds</button>
        </div>
      `;
      const btn = document.getElementById("openSoundsBtn");
      if (btn) {
        btn.addEventListener("click", () => navigateToResource("english-sounds", true));
      }
      return;
    }

    if (res.id === "english-sounds") {
      const chartHtml = res.chart
        .map(
          (tile) => `
            <div class="cv-tile ${tile.darkText ? "cv-tile--dark" : ""}" data-slug="${escapeHtml(tile.slug)}" style="background-color:${escapeHtml(tile.bg)};grid-column:${tile.col};grid-row:${tile.row};">
              <img src="./images/vowels/${escapeHtml(tile.slug)}.png" alt="${escapeHtml(tile.label)} icon" class="cv-tile-icon" width="76" height="76">
              <span class="cv-tile-label">${escapeHtml(tile.label)}</span>
            </div>
          `
        )
        .join("");

      const alphabetHtml = res.alphabet
        .map(
          (item) => `
            <div class="alpha-cell">
              <span class="alpha-letters">${escapeHtml(item.upper)} · ${escapeHtml(item.lower)}</span>
              <span class="alpha-phrase">${escapeHtml(item.phrase)}</span>
              <img src="./images/vowels/${escapeHtml(item.slug)}.png" alt="${escapeHtml(item.phrase)}" class="alpha-icon" width="40" height="40" loading="lazy">
            </div>
          `
        )
        .join("");

      const chartAudioHtml = res.chartAudio ? renderAudioPlayer(res.chartAudio) : "";
      const alphabetAudioHtml = (res.alphabetAudio || [])
        .map((track) => renderAudioPlayer(track))
        .join("");

      lessonContainer.innerHTML = `
        <article class="lesson-article">
          <header class="lesson-hero">
            <span class="lesson-code-pill lesson-code-pill--sounds">${escapeHtml(res.badge || "Alphabet & Sounds")}</span>
            <h1 class="lesson-title-en lesson-title-en--sounds">${escapeHtml(res.titleEn)}</h1>
            <p class="lesson-title-tet">${escapeHtml(res.titleTet)}</p>
          </header>

          <section class="lesson-section" aria-label="Alphabet by Color Vowel">
            ${renderSectionHeader("Alphabet", "Alfabetu")}
            ${alphabetAudioHtml}
            <div class="alphabet-grid">
              ${alphabetHtml}
            </div>
          </section>

          <section class="lesson-section" aria-label="Color Vowel Chart">
            ${renderSectionHeader("English Sounds", "Son Inglés sira")}
            <div class="resource-intro" style="text-align:center;margin-bottom:16px;">
              <span class="resource-intro-en">${escapeHtml(res.introEn)}</span>
              <span class="resource-intro-tet">${escapeHtml(res.introTet)}</span>
            </div>
            ${chartAudioHtml}
            <div class="color-vowel-chart" role="grid" aria-label="Color Vowel Chart">
              ${chartHtml}
            </div>
          </section>
        </article>
      `;

      initAudioPlayers();
      return;
    }

    if (res.type === "transcripts") {
      renderTranscriptsResource(res, options);
      return;
    }

    if (res.type === "wordlist") {
      renderWordListResource(res);
      return;
    }

    if (res.type === "numbers") {
      renderNumbersResource(res);
    }
  }

  /* ------------------------------------------------------------------------
     Audio Transcripts Resource View (Student Book pp. 186–198)
     ------------------------------------------------------------------------ */
  const COLOR_VOWEL_PREFIX_RE = /^(green tea|silver pin|gray day|red pepper|black cat|white tie|purple shirt|cup of mustard|olive sock|brown cow|blue moon|wooden hook|rose boat|orange door|auburn dog|turquoise toy)\s+/i;

  function formatTranscriptLineHtml(text) {
    let safe = escapeHtml(text);
    // Highlight IPA pronunciation segments like /eɪ/, /u/, /aɪ/
    safe = safe.replace(/(\/[^/\s]{1,5}\/)/g, '<span class="transcript-ipa">$1</span>');
    // Subtly highlight leading Color Vowel phrase (e.g. "green tea teacher")
    const m = safe.match(COLOR_VOWEL_PREFIX_RE);
    if (m) {
      safe = `<span class="transcript-cv">${m[1]}</span> ` + safe.slice(m[0].length);
    }
    return safe;
  }

  function renderTranscriptsResource(res, options = null) {
    const items = Array.isArray(window.AUDIO_TRANSCRIPTS) ? window.AUDIO_TRANSCRIPTS : [];
    const counts = { all: items.length, 1: 0, 2: 0, 3: 0 };
    items.forEach((it) => {
      if (counts[it.period] !== undefined) counts[it.period]++;
    });

    const cardsHtml = items
      .map((item, idx) => {
        const slugId = `tr-${item.code.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`;
        const blocksHtml = (item.blocks || [])
          .map((blk) => {
            if (blk.type === "divider") {
              return `<div class="transcript-divider" aria-hidden="true">• • •</div>`;
            }
            if (blk.type === "subhead") {
              return `<h4 class="transcript-subhead">${escapeHtml(blk.text)}</h4>`;
            }
            if (blk.type === "note") {
              return `<p class="transcript-note">${escapeHtml(blk.text)}</p>`;
            }
            if (blk.type === "dialogue") {
              return `
                <div class="transcript-dialogue-row">
                  <span class="transcript-speaker">${escapeHtml(blk.speaker)}</span>
                  <span class="transcript-utterance">${formatTranscriptLineHtml(blk.text)}</span>
                </div>
              `;
            }
            if (blk.type === "para") {
              return `<p class="transcript-para">${formatTranscriptLineHtml(blk.text)}</p>`;
            }
            const classes = ["transcript-line"];
            if (blk.gap) classes.push("transcript-line--gap");
            if (blk.indent) classes.push("transcript-line--indent");
            return `<div class="${classes.join(" ")}">${formatTranscriptLineHtml(blk.text)}</div>`;
          })
          .join("");

        const audioHtml = item.audio ? `<div class="transcript-audio">${renderAudioPlayer(item.audio)}</div>` : "";
        const subtitleHtml = item.subtitle ? `<h3 class="transcript-subtitle">${escapeHtml(item.subtitle)}</h3>` : "";
        const pageLabel = item.page.includes("–") ? `pp. ${item.page}` : `p. ${item.page}`;

        return `
          <section class="transcript-card" id="${slugId}" data-tr-idx="${idx}" data-tr-period="${item.period}" data-tr-code="${escapeHtml(item.code)}">
            <header class="transcript-card-header">
              <span class="transcript-pill">${escapeHtml(item.code)} ${escapeHtml(item.kind)}</span>
              <span class="transcript-page-tag">P${item.period} · ${escapeHtml(pageLabel)}</span>
            </header>
            ${subtitleHtml}
            ${audioHtml}
            <div class="transcript-body">
              ${blocksHtml}
            </div>
          </section>
        `;
      })
      .join("");

    lessonContainer.innerHTML = `
      <article class="lesson-article">
        <header class="lesson-hero">
          <span class="lesson-code-pill lesson-code-pill--transcripts">${escapeHtml(res.badge || "Audio Transcripts")}</span>
          <h1 class="lesson-title-en lesson-title-en--transcripts">${escapeHtml(res.titleEn)}</h1>
          <p class="lesson-title-tet">${escapeHtml(res.titleTet)}</p>
        </header>

        <div class="transcript-tools">
          <div class="transcript-period-bar" role="group" aria-label="Filter transcripts by Period">
            <button type="button" class="transcript-filter-btn is-active" data-tr-filter="all" aria-pressed="true">All (${counts.all})</button>
            <button type="button" class="transcript-filter-btn" data-tr-filter="1" aria-pressed="false">Period 1 (${counts[1]})</button>
            <button type="button" class="transcript-filter-btn" data-tr-filter="2" aria-pressed="false">Period 2 (${counts[2]})</button>
            <button type="button" class="transcript-filter-btn" data-tr-filter="3" aria-pressed="false">Period 3 (${counts[3]})</button>
          </div>

          <div class="wordlist-input-wrap transcript-search-wrap">
            <svg class="wordlist-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input
              type="search"
              id="trSearchInput"
              class="wordlist-search-input"
              placeholder="Search code (1.9.2), topic, or word…"
              aria-label="Search audio transcripts"
              autocomplete="off"
            >
            <button type="button" id="trClearBtn" class="wordlist-clear-btn" aria-label="Clear search">✕</button>
          </div>

          <div id="trResultCount" class="transcript-result-count" aria-live="polite">
            Showing all ${counts.all} transcripts
          </div>
        </div>

        <div id="trEmptyState" class="transcript-empty" hidden>
          No matching transcripts found. Try another activity code (like <strong>1.9.2</strong>) or keyword.
        </div>

        <div class="transcript-list" id="trList">
          ${cardsHtml}
        </div>
      </article>
    `;

    initAudioPlayers();
    initTranscriptFilters(items, options);
  }

  function initTranscriptFilters(items, options = null) {
    const filterBtns = Array.from(lessonContainer.querySelectorAll("[data-tr-filter]"));
    const searchInput = document.getElementById("trSearchInput");
    const clearBtn = document.getElementById("trClearBtn");
    const countEl = document.getElementById("trResultCount");
    const emptyEl = document.getElementById("trEmptyState");
    const cardEls = Array.from(lessonContainer.querySelectorAll(".transcript-card"));

    if (!cardEls.length) return;

    const searchIndex = items.map((item) => {
      const textParts = [
        item.code,
        item.kind,
        item.subtitle || "",
        `period ${item.period}`,
        `p${item.period}`,
        ...(item.blocks || []).map((b) => `${b.speaker || ""} ${b.text || ""}`)
      ];
      return normalizeWord(textParts.join(" "));
    });

    let activePeriod = "all";

    function applyFilter() {
      const rawQuery = searchInput ? searchInput.value.trim() : "";
      const normQuery = normalizeWord(rawQuery);
      if (clearBtn) clearBtn.classList.toggle("is-visible", rawQuery.length > 0);

      let visibleCount = 0;
      cardEls.forEach((card, idx) => {
        const matchesPeriod = activePeriod === "all" || card.dataset.trPeriod === activePeriod;
        const matchesQuery = !normQuery || searchIndex[idx].includes(normQuery);
        const show = matchesPeriod && matchesQuery;
        card.hidden = !show;
        if (show) visibleCount++;
      });

      if (emptyEl) emptyEl.hidden = visibleCount > 0;
      if (countEl) {
        if (!normQuery && activePeriod === "all") {
          countEl.textContent = `Showing all ${visibleCount} transcripts`;
        } else if (!normQuery) {
          countEl.textContent = `Showing ${visibleCount} transcripts in Period ${activePeriod}`;
        } else {
          const scope = activePeriod === "all" ? "" : ` in Period ${activePeriod}`;
          countEl.textContent = `Showing ${visibleCount} match${visibleCount === 1 ? "" : "es"}${scope}`;
        }
      }
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activePeriod = btn.dataset.trFilter || "all";
        filterBtns.forEach((b) => {
          const on = b === btn;
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-pressed", on ? "true" : "false");
        });
        applyFilter();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", applyFilter);
    }

    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        if (searchInput) {
          searchInput.value = "";
          searchInput.focus();
        }
        applyFilter();
      });
    }

    // If opened from an in-lesson link (e.g. 1.9.2), jump straight to that transcript card
    if (options && options.transcriptCode) {
      const targetSlug = `tr-${options.transcriptCode.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`;
      const targetCard = document.getElementById(targetSlug);
      if (targetCard) {
        requestAnimationFrame(() => {
          targetCard.scrollIntoView({ behavior: "smooth", block: "start" });
          targetCard.classList.add("is-highlighted");
          setTimeout(() => targetCard.classList.remove("is-highlighted"), 3000);
        });
      }
    }
  }

  /* ------------------------------------------------------------------------
     Numbers Resource View (Student Book p. 211)
     ------------------------------------------------------------------------ */
  function renderNumbersResource(res) {
    function renderNumRows(items) {
      return items
        .map((item) => {
          if (item.ellipsis) {
            return `
              <li class="number-row number-row--ellipsis" aria-hidden="true">
                <span class="number-vowel-slot"></span>
                <span class="number-digit">…</span>
                <span class="number-word"></span>
              </li>
            `;
          }
          const iconHtml = item.slug
            ? `<img src="./images/vowels/${escapeHtml(item.slug)}.png" alt="${escapeHtml(item.slug.replace(/-/g, " "))} vowel" class="number-vowel-icon" width="28" height="28">`
            : "";
          return `
            <li class="number-row ${item.isSuffix ? "number-row--suffix" : ""}">
              <span class="number-vowel-slot">${iconHtml}</span>
              <span class="number-digit">${escapeHtml(item.num)}</span>
              <span class="number-word">${item.wordHtml}</span>
            </li>
          `;
        })
        .join("");
    }

    const opsHtml = (res.operations || [])
      .map(
        (op) => `
          <li class="math-op-item">
            <span class="math-op-symbol" aria-hidden="true">${escapeHtml(op.symbol)}</span>
            <span class="math-op-label-row">
              <img src="./images/vowels/${escapeHtml(op.slug)}.png" alt="${escapeHtml(op.slug.replace(/-/g, " "))} vowel" class="number-vowel-icon" width="28" height="28">
              <span>${op.wordHtml}</span>
            </span>
          </li>
        `
      )
      .join("");

    lessonContainer.innerHTML = `
      <article class="lesson-article">
        <header class="lesson-hero">
          <span class="lesson-code-pill lesson-code-pill--wordlist">${escapeHtml(res.badge || "Numbers")}</span>
          <h1 class="lesson-title-en lesson-title-en--wordlist">${escapeHtml(res.titleEn)}</h1>
          <p class="lesson-title-tet">${escapeHtml(res.titleTet)}</p>
        </header>

        ${renderAudioPlayer(res.audio)}

        <div class="numbers-layout">
          <section class="numbers-card" aria-label="Numbers 0 to 19">
            <ul class="numbers-list">${renderNumRows(res.col1 || [])}</ul>
          </section>

          <section class="numbers-card numbers-card--col2" aria-label="Numbers 20 to 1000">
            <ul class="numbers-list">${renderNumRows(res.col2 || [])}</ul>
          </section>

          <aside class="math-ops-card" aria-label="Math symbols">
            <ul class="math-ops-list">${opsHtml}</ul>
          </aside>
        </div>
      </article>
    `;

    initAudioPlayers();
    initPracticeCards();
    initSortExercises();
    initResourceLinks();
  }

  /* ------------------------------------------------------------------------
     Searchable Word List Resource View (English -> Tetun)
     ------------------------------------------------------------------------ */
  function normalizeWord(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[’'`]/g, "")
      .replace(/[-–—]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function renderWordListResource(res) {
    const rawList = (res.dataKey && window[res.dataKey]) || window.WORD_LIST_EN_TET || [];
    const entries = rawList.map((entry) => ({
      letter: entry.letter,
      head: entry.head || entry.en || entry.word || "",
      def: entry.def || entry.tet || ""
    }));
    const grouped = new Map();
    entries.forEach((entry, idx) => {
      const ltr = (entry.letter || entry.head.charAt(0) || "#").toUpperCase();
      if (!grouped.has(ltr)) grouped.set(ltr, []);
      grouped.get(ltr).push({ ...entry, idx });
    });

    const letters = Array.from(grouped.keys()).sort();
    const azButtonsHtml = letters
      .map((ltr) => `<button type="button" class="az-btn" data-jump-letter="${ltr}" aria-label="Jump to letter ${ltr}">${ltr}</button>`)
      .join("");

    const sectionsHtml = letters
      .map((ltr) => {
        const items = grouped.get(ltr);
        const listHtml = items
          .map(
            (item) => `
              <li class="wordlist-entry" id="wl-item-${item.idx}" data-wl-idx="${item.idx}">
                <span class="wordlist-en">${escapeHtml(item.head)}</span><span class="wordlist-sep">:</span><span class="wordlist-tet">${escapeHtml(item.def)}</span>
              </li>
            `
          )
          .join("");
        return `
          <section class="wordlist-letter-group" id="wl-letter-${ltr}" aria-labelledby="wl-heading-${ltr}">
            <h2 class="wordlist-letter-heading" id="wl-heading-${ltr}">
              <span>${ltr}${ltr.toLowerCase()}</span>
              <span class="wordlist-letter-count">${items.length}</span>
            </h2>
            <ul class="wordlist-entries">${listHtml}</ul>
          </section>
        `;
      })
      .join("");

    lessonContainer.innerHTML = `
      <article class="lesson-article">
        <header class="lesson-hero">
          <span class="lesson-code-pill lesson-code-pill--wordlist">${escapeHtml(res.badge || "Word List")}</span>
          <h1 class="lesson-title-en lesson-title-en--wordlist">${escapeHtml(res.titleEn)}</h1>
          <p class="lesson-title-tet">${escapeHtml(res.titleTet)}</p>
        </header>

        <div class="wordlist-tools">
          <form class="wordlist-search-form" id="wlSearchForm" role="search" autocomplete="off">
            <div class="wordlist-input-wrap">
              <svg class="wordlist-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
              <input
                type="search"
                id="wlSearchInput"
                class="wordlist-search-input"
                placeholder="${escapeHtml(res.searchPlaceholder || "Search a word…")}"
                aria-label="Search word list"
              >
              <button type="button" id="wlClearBtn" class="wordlist-clear-btn" aria-label="Clear search">✕</button>
            </div>
            <button type="submit" class="wordlist-go-btn">Go</button>
          </form>

          <div id="wlSearchResults" class="wordlist-search-results" hidden aria-live="polite"></div>

          <div id="wlNotFound" class="wordlist-not-found" hidden role="status" aria-live="polite">
            Word not in list. Try searching at <a href="https://www.tetun.org/" target="_blank" rel="noopener noreferrer">Tetun.org</a>.
          </div>

          <nav class="wordlist-az-bar" aria-label="Jump to letter">
            ${azButtonsHtml}
          </nav>
        </div>

        <div class="wordlist-sections">
          ${sectionsHtml}
        </div>
      </article>
    `;

    initWordListSearch(entries);
  }

  function initWordListSearch(entries) {
    const form = document.getElementById("wlSearchForm");
    const input = document.getElementById("wlSearchInput");
    const clearBtn = document.getElementById("wlClearBtn");
    const resultsBox = document.getElementById("wlSearchResults");
    const notFoundBox = document.getElementById("wlNotFound");
    if (!form || !input) return;

    const indexed = entries.map((entry, idx) => {
      const fullNorm = normalizeWord(entry.head);
      // Extract base headword before parentheses, e.g. "activity (activities)" -> "activity"
      const baseNorm = normalizeWord(entry.head.replace(/\([^)]*\)/g, ""));
      // Extract parenthetical forms and comma-separated headword variants as searchable aliases
      const parenAliases = Array.from(entry.head.matchAll(/\(([^)]+)\)/g)).map((m) => normalizeWord(m[1]));
      const commaAliases = baseNorm.includes(",") ? baseNorm.split(",").map((s) => s.trim()).filter(Boolean) : [];
      const aliases = [...parenAliases, ...commaAliases];
      return { ...entry, idx, fullNorm, baseNorm, aliases };
    });

    let highlightTimer = null;

    function findMatches(query) {
      const q = normalizeWord(query);
      if (!q) return [];

      const exact = [];
      const starts = [];
      const contains = [];

      indexed.forEach((item) => {
        if (item.baseNorm === q || item.fullNorm === q || item.aliases.includes(q)) {
          exact.push(item);
        } else if (item.baseNorm.startsWith(q) || item.fullNorm.startsWith(q) || item.aliases.some((p) => p.startsWith(q))) {
          starts.push(item);
        } else if (item.fullNorm.includes(q)) {
          contains.push(item);
        }
      });

      return [...exact, ...starts, ...contains];
    }

    function jumpToEntry(idx) {
      const el = document.getElementById(`wl-item-${idx}`);
      if (!el) return;

      lessonContainer.querySelectorAll(".wordlist-entry.is-highlighted").forEach((node) => {
        node.classList.remove("is-highlighted");
      });

      el.scrollIntoView({ behavior: "smooth", block: "center" });
      el.classList.add("is-highlighted");
      if (highlightTimer) clearTimeout(highlightTimer);
      highlightTimer = setTimeout(() => {
        el.classList.remove("is-highlighted");
      }, 2800);
    }

    function updateSearchUI() {
      const raw = input.value;
      const trimmed = raw.trim();
      clearBtn.classList.toggle("is-visible", trimmed.length > 0);

      if (!trimmed) {
        resultsBox.hidden = true;
        resultsBox.innerHTML = "";
        notFoundBox.hidden = true;
        return;
      }

      const matches = findMatches(trimmed);
      if (matches.length === 0) {
        resultsBox.hidden = true;
        resultsBox.innerHTML = "";
        notFoundBox.hidden = false;
        return;
      }

      notFoundBox.hidden = true;
      const top = matches.slice(0, 8);
      resultsBox.innerHTML = `
        <ul class="wordlist-match-list">
          ${top
            .map(
              (m) => `
                <li>
                  <button type="button" class="wordlist-match-btn" data-jump-idx="${m.idx}">
                    <span>
                      <span class="wordlist-match-word">${escapeHtml(m.head)}</span>
                      <span class="wordlist-match-tet">: ${escapeHtml(m.def)}</span>
                    </span>
                    <span class="wordlist-match-jump">Jump ↓</span>
                  </button>
                </li>
              `
            )
            .join("")}
        </ul>
      `;
      resultsBox.hidden = false;

      resultsBox.querySelectorAll("[data-jump-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          jumpToEntry(Number(btn.dataset.jumpIdx));
        });
      });
    }

    input.addEventListener("input", updateSearchUI);

    clearBtn.addEventListener("click", () => {
      input.value = "";
      updateSearchUI();
      input.focus();
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const matches = findMatches(input.value);
      updateSearchUI();
      if (matches.length > 0) {
        jumpToEntry(matches[0].idx);
      }
    });

    lessonContainer.querySelectorAll("[data-jump-letter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(`wl-letter-${btn.dataset.jumpLetter}`);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     Interactive Tap-to-Fill Practice Exercises
     ------------------------------------------------------------------------ */
  function initPracticeCards() {
    const cards = lessonContainer.querySelectorAll(".practice-card[data-practice-id]");
    cards.forEach((card) => {
      const chips = Array.from(card.querySelectorAll(".word-chip"));
      const tapBlanks = Array.from(card.querySelectorAll(".tap-blank"));
      const textInputs = Array.from(card.querySelectorAll(".blank-input[data-text-idx]"));
      const checkBtn = card.querySelector(".practice-check-btn");
      const resetBtn = card.querySelector(".practice-reset-btn");
      const feedbackEl = card.querySelector(".practice-feedback");

      if (!checkBtn) return;

      if (card.dataset.practiceMode === "choice") {
        const questions = Array.from(card.querySelectorAll(".mc-question"));
        questions.forEach((qEl) => {
          const opts = Array.from(qEl.querySelectorAll(".mc-option-btn"));
          opts.forEach((btn) => {
            btn.addEventListener("click", (e) => {
              if (e.target && e.target.tagName === "INPUT") return;
              feedbackEl.textContent = "";
              feedbackEl.className = "practice-feedback";
              opts.forEach((o) => o.classList.remove("is-selected", "is-correct", "is-wrong"));
              btn.classList.add("is-selected");
              qEl.dataset.selected = btn.dataset.mcVal;
            });
          });
        });

        checkBtn.addEventListener("click", () => {
          let allOk = true;
          let hasEmpty = false;
          questions.forEach((qEl) => {
            const chosen = qEl.dataset.selected || "";
            const expected = qEl.dataset.answer || "";
            const anyValid = qEl.dataset.anyValid === "true";
            const opts = Array.from(qEl.querySelectorAll(".mc-option-btn"));
            opts.forEach((o) => o.classList.remove("is-correct", "is-wrong"));
            if (!chosen) {
              hasEmpty = true;
              allOk = false;
              return;
            }
            const selBtn = opts.find((o) => o.dataset.mcVal === chosen);
            if (anyValid || !expected || chosen.toLowerCase() === expected.toLowerCase()) {
              if (selBtn) selBtn.classList.add("is-correct");
            } else {
              allOk = false;
              if (selBtn) selBtn.classList.add("is-wrong");
            }
          });

          if (allOk) {
            feedbackEl.className = "practice-feedback practice-feedback--ok";
            feedbackEl.innerHTML = `Great job! <span class="practice-feedback-tet">Di’ak tebes!</span>`;
          } else if (hasEmpty) {
            feedbackEl.className = "practice-feedback practice-feedback--warn";
            feedbackEl.innerHTML = `Choose an answer for each question first. <span class="practice-feedback-tet">Hili resposta ba pergunta ida-idak uluk.</span>`;
          } else {
            feedbackEl.className = "practice-feedback practice-feedback--warn";
            feedbackEl.innerHTML = `Not quite — try another answer! <span class="practice-feedback-tet">Seidauk loos — koko resposta seluk!</span>`;
          }
        });

        if (resetBtn) {
          resetBtn.addEventListener("click", () => {
            feedbackEl.textContent = "";
            feedbackEl.className = "practice-feedback";
            questions.forEach((qEl) => {
              delete qEl.dataset.selected;
              qEl.querySelectorAll(".mc-option-btn").forEach((o) => o.classList.remove("is-selected", "is-correct", "is-wrong"));
              qEl.querySelectorAll("input").forEach((i) => (i.value = ""));
            });
          });
        }
        return;
      }

      let activeBlank = tapBlanks[0] || null;

      function setActiveBlank(blank) {
        tapBlanks.forEach((b) => b.classList.remove("is-active"));
        activeBlank = blank;
        if (activeBlank) {
          activeBlank.classList.add("is-active");
        }
      }

      function clearFeedback() {
        feedbackEl.textContent = "";
        feedbackEl.className = "practice-feedback";
        card.querySelectorAll(".practice-mark").forEach((m) => {
          m.textContent = "";
          m.className = "practice-mark";
        });
        tapBlanks.forEach((b) => b.classList.remove("is-correct", "is-wrong", "is-empty-warn"));
        textInputs.forEach((inp) => inp.classList.remove("is-correct", "is-empty-warn"));
      }

      const reusableChips = card.dataset.reusableChips === "true";

      function releaseChip(chipIdx) {
        if (reusableChips || chipIdx === undefined || chipIdx === "") return;
        const chip = chips.find((c) => c.dataset.chipIdx === String(chipIdx));
        if (chip) {
          chip.classList.remove("is-used");
          chip.disabled = false;
        }
      }

      function clearTapBlank(blank) {
        releaseChip(blank.dataset.usedChipIdx);
        delete blank.dataset.usedChipIdx;
        delete blank.dataset.value;
        blank.textContent = blank.dataset.placeholder || "tap a word";
        blank.classList.remove("is-filled", "is-correct", "is-wrong", "is-empty-warn");
      }

      function findNextEmptyBlank() {
        return tapBlanks.find((b) => !b.dataset.value) || null;
      }

      // Initialize first blank as ready to receive a tap
      if (activeBlank) {
        setActiveBlank(activeBlank);
      }

      tapBlanks.forEach((blank) => {
        blank.addEventListener("click", () => {
          clearFeedback();
          if (blank.dataset.value) {
            clearTapBlank(blank);
            setActiveBlank(findNextEmptyBlank());
          } else {
            setActiveBlank(blank);
          }
        });
      });

      chips.forEach((chip) => {
        chip.addEventListener("click", () => {
          if (chip.disabled) return;
          clearFeedback();

          let target = activeBlank;
          if (!target || target.dataset.value) {
            target = findNextEmptyBlank();
          }
          if (!target) return;

          if (target.dataset.usedChipIdx !== undefined) {
            releaseChip(target.dataset.usedChipIdx);
          }

          target.dataset.value = chip.dataset.chipValue;
          target.dataset.usedChipIdx = chip.dataset.chipIdx;
          target.textContent = chip.dataset.chipValue;
          target.classList.add("is-filled");

          if (!reusableChips) {
            chip.classList.add("is-used");
            chip.disabled = true;
          }

          setActiveBlank(findNextEmptyBlank());
        });
      });

      textInputs.forEach((inp) => {
        inp.addEventListener("input", () => {
          clearFeedback();
        });
      });

      checkBtn.addEventListener("click", () => {
        clearFeedback();
        let allCorrect = true;
        let hasEmpty = false;

        tapBlanks.forEach((blank) => {
          const item = blank.closest(".practice-item");
          const mark = item ? item.querySelector(".practice-mark") : null;
          const val = (blank.dataset.value || "").trim();
          const expected = (blank.dataset.answer || "").trim();

          if (!val) {
            hasEmpty = true;
            allCorrect = false;
            blank.classList.add("is-empty-warn");
          } else {
            const accepted = expected.split("|").map((s) => s.trim().toLowerCase());
            if (accepted.includes(val.toLowerCase()) || accepted.map((s) => normalizeWord(s)).includes(normalizeWord(val))) {
              blank.classList.add("is-correct");
              if (mark) {
                mark.textContent = "✓";
                mark.classList.add("practice-mark--ok");
              }
            } else {
              allCorrect = false;
              blank.classList.add("is-wrong");
              if (mark) {
                mark.textContent = "✕";
                mark.classList.add("practice-mark--no");
              }
            }
          }
        });

        textInputs.forEach((inp) => {
          const item = inp.closest(".practice-item");
          const mark = item ? item.querySelector(".practice-mark") : null;
          const val = inp.value.trim();
          const expected = (inp.dataset.answer || "").trim();

          if (!val) {
            hasEmpty = true;
            allCorrect = false;
            inp.classList.add("is-empty-warn");
          } else if (expected) {
            const accepted = expected.split("|").map((s) => normalizeWord(s));
            if (accepted.includes(normalizeWord(val))) {
              inp.classList.add("is-correct");
              if (mark && !mark.classList.contains("practice-mark--no")) {
                mark.textContent = "✓";
                mark.classList.add("practice-mark--ok");
              }
            } else {
              allCorrect = false;
              inp.classList.add("is-empty-warn");
              if (mark) {
                mark.textContent = "✕";
                mark.className = "practice-mark practice-mark--no";
              }
            }
          } else {
            inp.classList.add("is-correct");
            if (mark) {
              mark.textContent = "✓";
              mark.classList.add("practice-mark--ok");
            }
          }
        });

        if (allCorrect) {
          setActiveBlank(null);
          feedbackEl.classList.add("practice-feedback--ok");
          feedbackEl.innerHTML = `Great job! <span class="practice-feedback-tet">Di’ak tebes!</span>`;
        } else if (hasEmpty) {
          feedbackEl.classList.add("practice-feedback--warn");
          feedbackEl.innerHTML = `Fill in all blanks first, then tap Check. <span class="practice-feedback-tet">Enxe mamuk hotu uluk, depois buti Check.</span>`;
        } else {
          feedbackEl.classList.add("practice-feedback--warn");
          feedbackEl.innerHTML = `Not quite — tap a blank to swap or try again! <span class="practice-feedback-tet">Seidauk loos — koko fali!</span>`;
        }
      });

      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          clearFeedback();
          tapBlanks.forEach((b) => clearTapBlank(b));
          textInputs.forEach((inp) => {
            inp.value = "";
          });
          setActiveBlank(tapBlanks[0] || null);
        });
      }
    });
  }

  /* ------------------------------------------------------------------------
     Inline Audio Players
     ------------------------------------------------------------------------ */
  function stopActiveAudio() {
    if (activeAudio) {
      activeAudio.pause();
      activeAudio = null;
    }
  }

  function initAudioPlayers() {
    const cards = lessonContainer.querySelectorAll(".audio-card");
    cards.forEach((card) => {
      const src = card.dataset.audioSrc;
      const playBtn = card.querySelector(".audio-play-btn");
      const seek = card.querySelector(".audio-seek");
      const timeLabel = card.querySelector(".audio-time");
      const statusEl = card.querySelector(".audio-status");

      const audio = new Audio();
      audio.preload = "none";
      audio.src = src;

      function setPlayingUI(isPlaying) {
        playBtn.innerHTML = isPlaying ? ICONS.pause : ICONS.play;
        playBtn.setAttribute("aria-label", isPlaying ? "Pause audio" : "Play audio");
      }

      function showStatus(msg) {
        statusEl.textContent = msg;
        statusEl.classList.add("is-visible");
      }

      function hideStatus() {
        statusEl.textContent = "";
        statusEl.classList.remove("is-visible");
      }

      audio.addEventListener("loadedmetadata", () => {
        hideStatus();
        timeLabel.textContent = `0:00 / ${formatTime(audio.duration)}`;
      });

      audio.addEventListener("timeupdate", () => {
        if (audio.duration) {
          seek.value = String((audio.currentTime / audio.duration) * 100);
          timeLabel.textContent = `${formatTime(audio.currentTime)} / ${formatTime(audio.duration)}`;
        }
      });

      audio.addEventListener("ended", () => {
        setPlayingUI(false);
        seek.value = "0";
        setAudioPriorityBusy(false);
      });

      audio.addEventListener("pause", () => {
        setPlayingUI(false);
        setAudioPriorityBusy(false);
      });

      audio.addEventListener("waiting", () => {
        setAudioPriorityBusy(true);
      });

      audio.addEventListener("canplaythrough", () => {
        if (audio.paused) setAudioPriorityBusy(false);
      });

      audio.addEventListener("play", () => {
        hideStatus();
        setPlayingUI(true);
        setAudioPriorityBusy(true);
      });

      audio.addEventListener("error", () => {
        setPlayingUI(false);
        setAudioPriorityBusy(false);
        showStatus(`Audio file not found yet (${src}). Add the MP3 file to the audio folder to play.`);
      });

      playBtn.addEventListener("click", () => {
        if (audio.paused) {
          if (activeAudio && activeAudio !== audio) {
            activeAudio.pause();
          }
          activeAudio = audio;
          setAudioPriorityBusy(true);
          audio.play().catch(() => {
            setPlayingUI(false);
            setAudioPriorityBusy(false);
            showStatus(`Audio file not ready (${src}). Add the MP3 file to the audio folder to play.`);
          });
        } else {
          audio.pause();
        }
      });

      seek.addEventListener("input", () => {
        if (audio.duration) {
          audio.currentTime = (Number(seek.value) / 100) * audio.duration;
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     Automatic 3-Stage Background Offline Sync
     Stage 1: Active Period (defaults to P1) + Resources
     Stage 2: Active Period boost when user switches Periods
     Stage 3: Quiet background tail for remaining Periods (concurrency = 2)
     Guardrails: saveData respect, cache.match skip, yield to <audio>
     ------------------------------------------------------------------------ */
  const MEDIA_EXT_RE = /\.(mp3|wav|ogg|m4a|jpg|jpeg|png|webp|svg)$/i;
  let audioPriorityBusy = false;
  let audioIdleWaiters = [];
  let offlineSyncRunning = false;
  let offlineOverrideSaveData = false;
  let offlineActivePeriod = 1;
  let offlineActiveLessonKey = "1-1";
  let offlineActiveResourceId = null;

  function setAudioPriorityBusy(busy) {
    audioPriorityBusy = busy;
    if (!busy && audioIdleWaiters.length > 0) {
      const waiters = audioIdleWaiters.slice();
      audioIdleWaiters = [];
      waiters.forEach((resolve) => resolve());
    }
  }

  function waitIfAudioBusy() {
    if (!audioPriorityBusy) return Promise.resolve();
    return new Promise((resolve) => {
      audioIdleWaiters.push(resolve);
    });
  }

  function isSaveDataEnabled() {
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    return Boolean(conn && conn.saveData) && !offlineOverrideSaveData;
  }

  function setOfflineStatus(html, isReady = false) {
    if (!offlineStatusEl) return;
    offlineStatusEl.innerHTML = html;
    offlineStatusEl.classList.toggle("is-ready", Boolean(isReady));
    const overrideBtn = offlineStatusEl.querySelector("[data-force-sync]");
    if (overrideBtn) {
      overrideBtn.addEventListener("click", () => {
        offlineOverrideSaveData = true;
        startBackgroundOfflineSync();
      });
    }
  }

  async function cacheSingleAsset(url) {
    if (!("caches" in window) || !url) return "skip";
    await waitIfAudioBusy();
    if (!navigator.onLine) return "offline";

    try {
      const existing = await caches.match(url);
      if (existing) return "cached";

      const res = await fetch(url);
      if (!res || !res.ok || res.status !== 200) return "missing";

      const cacheName = MEDIA_EXT_RE.test(url) ? MEDIA_CACHE_NAME : RUNTIME_CACHE_NAME;
      const cache = await caches.open(cacheName);
      await cache.put(url, res);
      return "fetched";
    } catch (_) {
      return "error";
    }
  }

  function getReadyKeysForPeriod(period) {
    return Object.keys(DATA.lessonDirectory || {}).filter((key) => {
      const meta = DATA.lessonDirectory[key];
      return meta && meta.ready && meta.file && key.startsWith(`${period}-`);
    });
  }

  async function collectAssetsForLessonKey(key) {
    const meta = DATA.lessonDirectory[key];
    if (!meta || !meta.file) return [];
    const lesson = await loadLessonScript(key);
    const list = [meta.file];
    if (lesson && Array.isArray(lesson.offlineAssets)) {
      lesson.offlineAssets.forEach((u) => {
        if (!list.includes(u)) list.push(u);
      });
    }
    return list;
  }

  function collectResourceAssets(onlyResourceId = null) {
    const urls = [];
    Object.values(DATA.resources || {}).forEach((res) => {
      if (onlyResourceId && res.id !== onlyResourceId) return;
      if (Array.isArray(res.offlineAssets)) {
        res.offlineAssets.forEach((u) => {
          if (!urls.includes(u)) urls.push(u);
        });
      }
    });
    return urls;
  }

  async function cacheBatch(urls, onTick, concurrency = 2) {
    const unique = Array.from(new Set(urls));
    let cursor = 0;

    async function worker() {
      while (cursor < unique.length) {
        if (!navigator.onLine) return;
        const url = unique[cursor++];
        const outcome = await cacheSingleAsset(url);
        if (onTick) onTick(url, outcome);
      }
    }

    const workers = [];
    const count = Math.min(concurrency, unique.length);
    for (let i = 0; i < count; i++) workers.push(worker());
    await Promise.all(workers);
  }

  async function cacheCurrentViewOnly() {
    if (!("caches" in window)) return;
    let assets = [];
    if (offlineActiveResourceId) {
      assets = collectResourceAssets(offlineActiveResourceId);
    } else if (offlineActiveLessonKey) {
      assets = await collectAssetsForLessonKey(offlineActiveLessonKey);
    }
    if (assets.length > 0) {
      await cacheBatch(assets, null, 2);
    }
    setOfflineStatus(
      `Data Saver on · Current view cached <button type="button" class="footer-offline-action" data-force-sync="1">Download full book</button>`,
      false
    );
  }

  async function startBackgroundOfflineSync() {
    if (!("caches" in window)) return;
    if (!navigator.onLine) {
      setOfflineStatus("Offline mode · Showing saved lessons", true);
      return;
    }
    if (isSaveDataEnabled()) {
      await cacheCurrentViewOnly();
      return;
    }
    if (offlineSyncRunning) return;
    offlineSyncRunning = true;

    try {
      // Build ordered Period queue: Active Period first, then remaining Periods
      const allPeriods = (DATA.periods || []).map((p) => p.period);
      const orderedPeriods = [
        offlineActivePeriod,
        ...allPeriods.filter((p) => p !== offlineActivePeriod)
      ];

      // Gather assets grouped by Period + shared Resources
      const periodAssets = new Map();
      for (const p of orderedPeriods) {
        const keys = getReadyKeysForPeriod(p);
        const assets = [];
        for (const k of keys) {
          const lessonAssets = await collectAssetsForLessonKey(k);
          lessonAssets.forEach((u) => {
            if (!assets.includes(u)) assets.push(u);
          });
        }
        periodAssets.set(p, assets);
      }

      const resourceAssets = collectResourceAssets();
      const primaryPeriod = orderedPeriods[0];
      const stage1Set = Array.from(new Set([...(periodAssets.get(primaryPeriod) || []), ...resourceAssets]));
      const tailPeriods = orderedPeriods.slice(1);
      const tailSet = [];
      tailPeriods.forEach((p) => {
        (periodAssets.get(p) || []).forEach((u) => {
          if (!stage1Set.includes(u) && !tailSet.includes(u)) tailSet.push(u);
        });
      });

      const totalFiles = stage1Set.length + tailSet.length;
      if (totalFiles === 0) {
        setOfflineStatus("Offline ready", true);
        return;
      }

      let processed = 0;
      let savedCount = 0;

      // Stage 1: Active Period + Resources (foreground priority, concurrency 2)
      await cacheBatch(
        stage1Set,
        (_url, outcome) => {
          processed++;
          if (outcome === "cached" || outcome === "fetched") savedCount++;
          if (processed < stage1Set.length) {
            setOfflineStatus(`Offline: saving P${primaryPeriod} · ${savedCount}/${stage1Set.length} files`, false);
          }
        },
        2
      );

      if (!navigator.onLine) {
        setOfflineStatus(`Offline mode · P${primaryPeriod} partially saved (${savedCount} files)`, false);
        return;
      }

      // Stage 3: Quiet tail for remaining Periods (if any ready lessons exist in P2/P3)
      if (tailSet.length > 0) {
        setOfflineStatus(`Offline: P${primaryPeriod} ready · ${savedCount}/${totalFiles} files`, true);
        await cacheBatch(
          tailSet,
          (_url, outcome) => {
            processed++;
            if (outcome === "cached" || outcome === "fetched") savedCount++;
            setOfflineStatus(`Offline: P${primaryPeriod} ready · ${savedCount}/${totalFiles} files`, true);
          },
          2
        );
      }

      const readyLessonCount = Object.values(DATA.lessonDirectory || {}).filter((m) => m && m.ready).length;
      const readyPeriodList = allPeriods.filter((p) => getReadyKeysForPeriod(p).length > 0).map((p) => `P${p}`).join(", ");
      setOfflineStatus(`Offline ready · ${readyPeriodList} (${readyLessonCount} lessons) & Resources`, true);
    } finally {
      offlineSyncRunning = false;
    }
  }

  function boostOfflinePriority(period, lessonKey = null, resourceId = null) {
    const periodChanged = period && period !== offlineActivePeriod;
    if (period) offlineActivePeriod = period;
    offlineActiveLessonKey = lessonKey;
    offlineActiveResourceId = resourceId;

    if (isSaveDataEnabled()) {
      cacheCurrentViewOnly();
      return;
    }
    if (periodChanged && !offlineSyncRunning) {
      startBackgroundOfflineSync();
    }
  }

  /* ------------------------------------------------------------------------
     Event Wiring & Service Worker Registration
     ------------------------------------------------------------------------ */
  periodSelect.addEventListener("change", () => {
    if (periodSelect.value === "resources") {
      navigateToResource(currentResourceId || "english-sounds", true);
    } else {
      navigateTo(Number(periodSelect.value), "1");
    }
  });

  lessonSelect.addEventListener("change", () => {
    if (currentMode === "resources") {
      navigateToResource(lessonSelect.value, true);
    } else {
      navigateTo(currentPeriod, lessonSelect.value);
    }
  });

  prevBtn.addEventListener("click", () => {
    if (currentMode === "resources") {
      const list = DATA.resourceList || [];
      const idx = list.findIndex((r) => r.id === currentResourceId);
      if (idx > 0) navigateToResource(list[idx - 1].id, true);
      return;
    }
    const slots = getPeriodLessonSlots(currentPeriod);
    const idx = slots.findIndex((s) => s.id === currentLesson);
    if (idx > 0) {
      navigateTo(currentPeriod, slots[idx - 1].id);
    } else if (currentPeriod > 1) {
      const prevSlots = getPeriodLessonSlots(currentPeriod - 1);
      navigateTo(currentPeriod - 1, prevSlots[prevSlots.length - 1].id);
    }
  });

  nextBtn.addEventListener("click", () => {
    if (currentMode === "resources") {
      const list = DATA.resourceList || [];
      const idx = list.findIndex((r) => r.id === currentResourceId);
      if (idx >= 0 && idx < list.length - 1) navigateToResource(list[idx + 1].id, true);
      return;
    }
    const slots = getPeriodLessonSlots(currentPeriod);
    const idx = slots.findIndex((s) => s.id === currentLesson);
    if (idx >= 0 && idx < slots.length - 1) {
      navigateTo(currentPeriod, slots[idx + 1].id);
    } else if (currentPeriod < DATA.periods.length) {
      navigateTo(currentPeriod + 1, "1");
    }
  });

  window.addEventListener("online", () => {
    startBackgroundOfflineSync();
  });

  window.addEventListener("offline", () => {
    setOfflineStatus("Offline mode · Showing saved lessons", true);
  });

  function applyRoute(route, updateHash) {
    if (route.mode === "resources") {
      navigateToResource(route.resourceId, updateHash);
    } else {
      navigateTo(route.period, route.lesson, updateHash);
    }
  }

  window.addEventListener("hashchange", () => {
    applyRoute(parseInitialRoute(), false);
  });

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {
        /* ignore registration errors on unsupported origins */
      });
    });
  }

  window.addEventListener("load", () => {
    setTimeout(() => {
      startBackgroundOfflineSync();
    }, 600);
  });

  /* ------------------------------------------------------------------------
     Light / Dark Theme Toggle
     ------------------------------------------------------------------------ */
  function applyTheme(theme, persist = true) {
    const mode = theme === "dark" ? "dark" : "light";
    document.documentElement.dataset.theme = mode;
    const csMeta = document.getElementById("colorSchemeMeta");
    if (csMeta) csMeta.content = mode;
    const tcMeta = document.getElementById("themeColorMeta");
    if (tcMeta) tcMeta.content = mode === "dark" ? "#0B162C" : "#12254A";

    document.querySelectorAll("[data-theme-choice]").forEach((btn) => {
      const active = btn.dataset.themeChoice === mode;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    if (persist) {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, mode);
      } catch (_) {
        /* ignore */
      }
    }
  }

  function initThemeToggle() {
    let saved = "light";
    try {
      saved = localStorage.getItem(THEME_STORAGE_KEY) === "dark" ? "dark" : "light";
    } catch (_) {
      saved = "light";
    }
    applyTheme(saved, false);

    document.querySelectorAll("[data-theme-choice]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyTheme(btn.dataset.themeChoice, true);
      });
    });
  }

  initThemeToggle();
  populatePeriods();
  applyRoute(parseInitialRoute(), true);
})();
