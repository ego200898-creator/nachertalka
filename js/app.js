(function () {
  const STORAGE_KEY = "erori98_nachertalka_progress_v1";
  const modules = (window.COURSE_MODULES || []).sort((a, b) => a.id - b.id);

  let state = loadState();
  let activeModuleId = modules.length ? modules[0].id : null;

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
      // Игнорируем ошибку квоты хранилища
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
        renderSidebar();
        renderModule(mod);
        document.getElementById("sidebar").classList.remove("open");
        window.scrollTo({ top: 0, behavior: "smooth" });
      });

      nav.appendChild(btn);
    });

    updateOverallProgress();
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

    // 2. Блоки подробной теории
    mod.theorySections.forEach((sec) => {
      const card = document.createElement("section");
      card.className = "theory-card";
      card.innerHTML = `<h3>${sec.heading}</h3>${sec.html}`;
      container.appendChild(card);
    });

    // 3. Интерактивные чертежи (эпюры)
    mod.diagrams.forEach((diag) => {
      window.DrawEngine.mountInteractive(container, diag);
    });

    // 4. Алгоритм решения задач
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
      container.appendChild(algoCard);
    }

    // 5. Интерактивный тест с проверкой и объяснениями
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

    container.appendChild(quizCard);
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
