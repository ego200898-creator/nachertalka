(function () {
  const STORAGE_KEY = "erori98_nachertalka_progress_v1";
  const modules = (window.COURSE_MODULES || []).sort((a, b) => a.id - b.id);

  let state = loadState();
  let activeModuleId = modules.length ? modules[0].id : null;
  let activeTab = "theory"; // 'theory' | 'diagrams' | 'practice' | 'quiz'
  let activeTheorySubTab = 0;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : { completed: {}, scores: {} };
    } catch (e) {
      return { completed: {}, scores: {} };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Игнорируем ошибку хранилища
    }
  }

  function updateOverallProgress() {
    const total = modules.length;
    const done = modules.filter((m) => state.completed[m.id]).length;
    const pct = total ? Math.round((done / total) * 100) : 0;

    document.getElementById("overall-progress-text").textContent = `${done}/${total} (${pct}%)`;
    document.getElementById("overall-progress-fill").style.width = `${pct}%`;
  }

  function renderSidebar() {
    const nav = document.getElementById("module-nav");
    nav.innerHTML = "";

    modules.forEach((mod) => {
      const isCompleted = !!state.completed[mod.id];
      const isActive = mod.id === activeModuleId;
      const bestScore = state.scores[mod.id];

      const btn = document.createElement("button");
      btn.className = `nav-item ${isActive ? "active" : ""} ${isCompleted ? "completed" : ""}`;
      btn.innerHTML = `
        <div class="nav-num">${isCompleted ? "✓" : mod.id}</div>
        <div class="nav-info">
          <div class="nav-title">${mod.shortTitle || mod.title}</div>
          <div class="nav-meta">${
            bestScore !== undefined
              ? `Тест: ${bestScore}%`
              : `${mod.diagrams.length} эпюра • ${mod.quiz.length} вопросов`
          }</div>
        </div>
      `;

      btn.addEventListener("click", () => {
        activeModuleId = mod.id;
        activeTab = "theory";
        activeTheorySubTab = 0;
        renderSidebar();
        renderModule(mod);
        document.getElementById("sidebar").classList.remove("open");
        window.scrollTo({ top: 0, behavior: "smooth" });
      });

      nav.appendChild(btn);
    });

    updateOverallProgress();
  }

  function switchTab(mod, tabName) {
    activeTab = tabName;
    renderModule(mod);
    const tabsEl = document.querySelector(".tabs-bar");
    if (tabsEl) {
      const y = tabsEl.getBoundingClientRect().top + window.scrollY - 16;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    }
  }

  function renderFooterNav(container, mod, prevConfig, nextConfig) {
    const nav = document.createElement("div");
    nav.className = "tab-footer-nav";

    if (prevConfig) {
      const prevBtn = document.createElement("button");
      prevBtn.className = "btn-tab-nav";
      prevBtn.textContent = `← ${prevConfig.label}`;
      prevBtn.addEventListener("click", prevConfig.onClick);
      nav.appendChild(prevBtn);
    } else {
      nav.appendChild(document.createElement("div"));
    }

    if (nextConfig) {
      const nextBtn = document.createElement("button");
      nextBtn.className = "btn-tab-nav primary";
      nextBtn.textContent = `${nextConfig.label} →`;
      nextBtn.addEventListener("click", nextConfig.onClick);
      nav.appendChild(nextBtn);
    }

    container.appendChild(nav);
  }

  function renderTheoryTab(body, mod) {
    const sections = mod.theorySections || [];
    if (!sections.length) return;

    if (activeTheorySubTab >= sections.length) {
      activeTheorySubTab = 0;
    }

    // Панель подвкладок теории
    const subBar = document.createElement("div");
    subBar.className = "subtabs-bar";

    sections.forEach((sec, idx) => {
      const pill = document.createElement("button");
      pill.className = `subtab-btn ${idx === activeTheorySubTab ? "active" : ""}`;
      pill.textContent = sec.tabTitle || sec.heading;
      pill.addEventListener("click", () => {
        activeTheorySubTab = idx;
        renderModule(mod);
      });
      subBar.appendChild(pill);
    });

    body.appendChild(subBar);

    // Активная карточка теории
    const currentSec = sections[activeTheorySubTab];
    const card = document.createElement("section");
    card.className = "theory-card";
    card.innerHTML = `<h3>${currentSec.heading}</h3>${currentSec.html}`;
    body.appendChild(card);

    // Навигация по подразделам теории или переход ко вкладке эпюров
    const prevCfg =
      activeTheorySubTab > 0
        ? {
            label: "Предыдущий раздел теории",
            onClick: () => {
              activeTheorySubTab--;
              renderModule(mod);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }
        : null;

    const nextCfg =
      activeTheorySubTab < sections.length - 1
        ? {
            label: `Далее: ${sections[activeTheorySubTab + 1].tabTitle || "Следующий раздел"}`,
            onClick: () => {
              activeTheorySubTab++;
              renderModule(mod);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }
        : {
            label: "Перейти к интерактивным эпюрам",
            onClick: () => switchTab(mod, "diagrams")
          };

    renderFooterNav(body, mod, prevCfg, nextCfg);
  }

  function renderDiagramsTab(body, mod) {
    (mod.diagrams || []).forEach((diag) => {
      window.DrawEngine.mountInteractive(body, diag);
    });

    renderFooterNav(
      body,
      mod,
      { label: "Назад к теории", onClick: () => switchTab(mod, "theory") },
      { label: "Алгоритмы и примеры задач", onClick: () => switchTab(mod, "practice") }
    );
  }

  function renderPracticeTab(body, mod) {
    // 1. Алгоритм-шпаргалка
    if (mod.algorithm) {
      const algoCard = document.createElement("section");
      algoCard.className = "theory-card";
      const itemsHtml = mod.algorithm.steps
        .map(
          (step, idx) => `
          <li>
            <span class="algo-step-num">${idx + 1}</span>
            ${step}
          </li>
        `
        )
        .join("");
      algoCard.innerHTML = `
        <h3>${mod.algorithm.title}</h3>
        <p>${mod.algorithm.intro}</p>
        <ol class="algo-list">${itemsHtml}</ol>
      `;
      body.appendChild(algoCard);
    }

    // 2. Разобранные примеры задач
    if (mod.workedExamples && mod.workedExamples.length) {
      const exCard = document.createElement("section");
      exCard.className = "theory-card";
      exCard.innerHTML = `<h3>Разбор типовых задач с решением</h3>`;

      mod.workedExamples.forEach((ex, idx) => {
        const box = document.createElement("div");
        box.className = "example-box";
        box.innerHTML = `
          <div class="example-header">
            <span class="example-badge">Задача ${idx + 1}</span>
            <div class="example-title">${ex.title}</div>
          </div>
          <div class="example-condition"><strong>Условие:</strong> ${ex.condition}</div>
          <div class="example-solution">${ex.solutionHtml}</div>
        `;
        exCard.appendChild(box);
      });

      body.appendChild(exCard);
    }

    renderFooterNav(
      body,
      mod,
      { label: "Назад к эпюрам", onClick: () => switchTab(mod, "diagrams") },
      { label: "Пройти тест по модулю", onClick: () => switchTab(mod, "quiz") }
    );
  }

  function renderQuizTab(body, mod) {
    const quizCard = document.createElement("section");
    quizCard.className = "quiz-card";
    quizCard.innerHTML = `
      <h3>Самопроверка: тест по модулю ${mod.id}</h3>
      <p style="color: var(--text-muted); margin-bottom: 8px;">
        Ответьте на вопросы и нажмите «Проверить ответы». Для зачёта модуля нужно набрать от 75%.
      </p>
      <div id="quiz-questions-wrap"></div>
      <div class="quiz-actions">
        <button class="btn-check-quiz" id="check-quiz-btn">Проверить ответы</button>
        <div class="quiz-result-banner" id="quiz-result-banner" style="display:none;"></div>
      </div>
    `;

    const qWrap = quizCard.querySelector("#quiz-questions-wrap");

    mod.quiz.forEach((q, qIdx) => {
      const qDiv = document.createElement("div");
      qDiv.className = "quiz-question";
      qDiv.dataset.qIndex = qIdx;

      const optionsHtml = q.options
        .map(
          (opt, oIdx) => `
          <label class="q-option" data-opt-index="${oIdx}">
            <input type="radio" name="q_${mod.id}_${qIdx}" value="${oIdx}" />
            <span>${opt}</span>
          </label>
        `
        )
        .join("");

      qDiv.innerHTML = `
        <div class="q-title">${qIdx + 1}. ${q.question}</div>
        ${q.diagram ? `<div class="q-mini-svg" id="q-svg-${qIdx}"></div>` : ""}
        <div class="q-options">${optionsHtml}</div>
        <div class="q-feedback" id="q-fb-${qIdx}"></div>
      `;

      qWrap.appendChild(qDiv);

      if (q.diagram) {
        const svgBox = qDiv.querySelector(`#q-svg-${qIdx}`);
        window.DrawEngine.renderStatic(svgBox, q.diagram);
      }
    });

    quizCard.querySelector("#check-quiz-btn").addEventListener("click", () => {
      let correctCount = 0;

      mod.quiz.forEach((q, qIdx) => {
        const qDiv = qWrap.querySelector(`[data-q-index="${qIdx}"]`);
        const selected = qDiv.querySelector(`input[name="q_${mod.id}_${qIdx}"]:checked`);
        const options = qDiv.querySelectorAll(".q-option");
        const fb = qDiv.querySelector(`#q-fb-${qIdx}`);

        options.forEach((lbl) => lbl.classList.remove("correct", "wrong"));

        const chosenIdx = selected ? parseInt(selected.value, 10) : -1;

        if (chosenIdx === q.correctIndex) {
          correctCount++;
          options[chosenIdx].classList.add("correct");
          fb.className = "q-feedback show ok";
          fb.innerHTML = `<strong>Верно!</strong> ${q.explanation}`;
        } else {
          if (chosenIdx >= 0) {
            options[chosenIdx].classList.add("wrong");
          }
          options[q.correctIndex].classList.add("correct");
          fb.className = "q-feedback show err";
          fb.innerHTML = `<strong>Ошибка.</strong> ${q.explanation}`;
        }
      });

      const pct = Math.round((correctCount / mod.quiz.length) * 100);
      const prevBest = state.scores[mod.id] || 0;
      state.scores[mod.id] = Math.max(prevBest, pct);
      if (pct >= 75) {
        state.completed[mod.id] = true;
      }
      saveState();
      renderSidebar();

      const banner = quizCard.querySelector("#quiz-result-banner");
      banner.style.display = "block";
      if (pct >= 75) {
        banner.style.background = "var(--success-bg)";
        banner.style.color = "#065f46";
        banner.textContent = `Результат: ${correctCount} из ${mod.quiz.length} (${pct}%). Модуль засчитан!`;
      } else {
        banner.style.background = "var(--warning-bg)";
        banner.style.color = "#92400e";
        banner.textContent = `Результат: ${correctCount} из ${mod.quiz.length} (${pct}%). Разберите пояснения и попробуйте ещё раз.`;
      }
    });

    body.appendChild(quizCard);

    renderFooterNav(
      body,
      mod,
      { label: "Назад к алгоритмам и задачам", onClick: () => switchTab(mod, "practice") },
      null
    );
  }

  function renderModule(mod) {
    const container = document.getElementById("lesson-container");
    container.innerHTML = "";

    // 1. Шапка модуля
    const header = document.createElement("section");
    header.className = "lesson-header";
    header.innerHTML = `
      <span class="lesson-tag">Модуль ${mod.id}</span>
      <h2>${mod.title}</h2>
      <p class="lesson-lead">${mod.lead}</p>
    `;
    container.appendChild(header);

    // 2. Панель вкладок
    const tabsBar = document.createElement("div");
    tabsBar.className = "tabs-bar";

    const tabsConfig = [
      { id: "theory", label: "Теория", count: mod.theorySections.length },
      { id: "diagrams", label: "Эпюры (шаги)", count: mod.diagrams.length },
      {
        id: "practice",
        label: "Алгоритмы и задачи",
        count: (mod.workedExamples || []).length
      },
      { id: "quiz", label: "Тест", count: mod.quiz.length }
    ];

    tabsConfig.forEach((t) => {
      const btn = document.createElement("button");
      btn.className = `tab-btn ${activeTab === t.id ? "active" : ""}`;
      btn.innerHTML = `<span>${t.label}</span><span class="tab-badge">${t.count}</span>`;
      btn.addEventListener("click", () => switchTab(mod, t.id));
      tabsBar.appendChild(btn);
    });

    container.appendChild(tabsBar);

    // 3. Контент выбранной вкладки
    const tabBody = document.createElement("div");
    tabBody.className = "tab-body";

    if (activeTab === "theory") {
      renderTheoryTab(tabBody, mod);
    } else if (activeTab === "diagrams") {
      renderDiagramsTab(tabBody, mod);
    } else if (activeTab === "practice") {
      renderPracticeTab(tabBody, mod);
    } else if (activeTab === "quiz") {
      renderQuizTab(tabBody, mod);
    }

    container.appendChild(tabBody);
  }

  // Мобильное меню
  document.getElementById("menu-toggle").addEventListener("click", () => {
    document.getElementById("sidebar").classList.toggle("open");
  });

  // Сброс прогресса
  document.getElementById("reset-progress-btn").addEventListener("click", () => {
    if (confirm("Точно сбросить весь прогресс прохождения?")) {
      state = { completed: {}, scores: {} };
      saveState();
      renderSidebar();
      if (activeModuleId !== null) {
        const mod = modules.find((m) => m.id === activeModuleId);
        if (mod) renderModule(mod);
      }
    }
  });

  // Старт
  if (modules.length > 0) {
    renderSidebar();
    renderModule(modules[0]);
  }
})();
