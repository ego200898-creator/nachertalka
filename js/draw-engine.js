/**
 * Конструктор интерактивных пошаговых эпюров (SVG)
 * Поддерживает линии, оси, проекции точек, дуги поворота, выноски и пошаговое воспроизведение.
 */
window.DrawEngine = (function () {
  const SVG_NS = "http://www.w3.org/2000/svg";

  function createEl(tag, attrs = {}) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, v);
    }
    return el;
  }

  function renderPrimitive(svg, item) {
    switch (item.type) {
      case "line": {
        const line = createEl("line", {
          x1: item.x1,
          y1: item.y1,
          x2: item.x2,
          y2: item.y2,
          stroke: item.color || "#0f4c81",
          "stroke-width": item.width || 2,
          "stroke-linecap": "round"
        });
        if (item.dashed) {
          line.setAttribute("stroke-dasharray", item.dashed === true ? "6,5" : item.dashed);
        }
        if (item.markerEnd) {
          line.setAttribute("marker-end", `url(#${item.markerEnd})`);
        }
        svg.appendChild(line);
        break;
      }

      case "arc": {
        const path = createEl("path", {
          d: item.d,
          fill: "none",
          stroke: item.color || "#0284c7",
          "stroke-width": item.width || 1.6,
          "stroke-dasharray": item.dashed ? "5,4" : "none"
        });
        svg.appendChild(path);
        break;
      }

      case "rect": {
        const rect = createEl("rect", {
          x: item.x,
          y: item.y,
          width: item.width,
          height: item.height,
          rx: item.rx || 0,
          fill: item.fill || "rgba(29, 108, 224, 0.08)",
          stroke: item.stroke || "none",
          "stroke-width": item.strokeWidth || 1
        });
        svg.appendChild(rect);
        break;
      }

      case "point": {
        const g = createEl("g");
        // Ореол для лучшей читаемости
        const halo = createEl("circle", {
          cx: item.x,
          cy: item.y,
          r: (item.r || 5) + 3,
          fill: "rgba(255,255,255,0.85)"
        });
        const circle = createEl("circle", {
          cx: item.x,
          cy: item.y,
          r: item.r || 5,
          fill: item.hollow ? "#ffffff" : (item.color || "#1d6ce0"),
          stroke: item.color || "#1d6ce0",
          "stroke-width": 2.2
        });
        g.appendChild(halo);
        g.appendChild(circle);

        if (item.label) {
          const text = createEl("text", {
            x: item.x + (item.dx !== undefined ? item.dx : 9),
            y: item.y + (item.dy !== undefined ? item.dy : -8),
            fill: item.labelColor || item.color || "#0f4c81",
            "font-size": item.fontSize || 15,
            "font-weight": "700",
            "font-family": "Cambria Math, Times New Roman, serif"
          });
          text.textContent = item.label;
          g.appendChild(text);
        }
        svg.appendChild(g);
        break;
      }

      case "text": {
        const text = createEl("text", {
          x: item.x,
          y: item.y,
          fill: item.color || "#0f4c81",
          "font-size": item.size || 14,
          "font-weight": item.bold ? "700" : "500",
          "text-anchor": item.anchor || "start",
          "font-family": item.serif
            ? "Cambria Math, Times New Roman, serif"
            : "-apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
        });
        text.textContent = item.text;
        svg.appendChild(text);
        break;
      }
    }
  }

  function buildBaseSvg(viewBox = "0 0 640 400") {
    const svg = createEl("svg", {
      viewBox,
      xmlns: SVG_NS
    });

    const defs = createEl("defs");

    // Стрелка для осей
    const markerBlue = createEl("marker", {
      id: "arrow-axis",
      viewBox: "0 0 10 10",
      refX: "8",
      refY: "5",
      markerWidth: "7",
      markerHeight: "7",
      orient: "auto-start-reverse"
    });
    markerBlue.appendChild(
      createEl("path", { d: "M 0 1.5 L 9 5 L 0 8.5 z", fill: "#0f4c81" })
    );

    const markerAccent = createEl("marker", {
      id: "arrow-accent",
      viewBox: "0 0 10 10",
      refX: "8",
      refY: "5",
      markerWidth: "6",
      markerHeight: "6",
      orient: "auto-start-reverse"
    });
    markerAccent.appendChild(
      createEl("path", { d: "M 0 1.5 L 9 5 L 0 8.5 z", fill: "#1d6ce0" })
    );

    defs.appendChild(markerBlue);
    defs.appendChild(markerAccent);
    svg.appendChild(defs);
    return svg;
  }

  /**
   * Рендер статичного мини-чертежа (для вопросов теста)
   */
  function renderStatic(container, config) {
    const svg = buildBaseSvg(config.viewBox || "0 0 360 220");
    (config.elements || []).forEach((el) => renderPrimitive(svg, el));
    container.appendChild(svg);
  }

  /**
   * Рендер интерактивного пошагового эпюра
   */
  function mountInteractive(container, diagram) {
    let currentStep = 0; // 0 = базовые оси, 1..N = шаги построения
    const totalSteps = diagram.steps.length;

    const card = document.createElement("div");
    card.className = "diagram-card";
    card.innerHTML = `
      <div class="diagram-header">
        <div class="diagram-title">${diagram.title}</div>
        <span class="diagram-badge">Интерактивный эпюр</span>
      </div>
      <p class="diagram-desc">${diagram.description}</p>
      <div class="svg-stage"></div>
      <div class="step-controls">
        <div class="step-buttons">
          <button class="btn-step" data-action="prev">◀ Назад</button>
          <button class="btn-step primary" data-action="next">Вперёд ▶</button>
          <button class="btn-step" data-action="all">Показать всё</button>
          <button class="btn-step" data-action="reset">Сбросить</button>
        </div>
        <div class="step-indicator"></div>
      </div>
      <div class="step-explanation"></div>
    `;

    const stage = card.querySelector(".svg-stage");
    const indicator = card.querySelector(".step-indicator");
    const explanation = card.querySelector(".step-explanation");
    const btnPrev = card.querySelector('[data-action="prev"]');
    const btnNext = card.querySelector('[data-action="next"]');
    const btnAll = card.querySelector('[data-action="all"]');
    const btnReset = card.querySelector('[data-action="reset"]');

    function draw() {
      stage.innerHTML = "";
      const svg = buildBaseSvg(diagram.viewBox || "0 0 640 400");

      // Базовые элементы (оси координат, плоскости)
      (diagram.base || []).forEach((item) => renderPrimitive(svg, item));

      // Элементы от шага 1 до currentStep
      for (let i = 0; i < currentStep; i++) {
        (diagram.steps[i].elements || []).forEach((item) => renderPrimitive(svg, item));
      }

      stage.appendChild(svg);

      indicator.textContent = `Шаг ${currentStep} из ${totalSteps}`;
      btnPrev.disabled = currentStep === 0;
      btnNext.disabled = currentStep === totalSteps;
      btnAll.disabled = currentStep === totalSteps;
      btnReset.disabled = currentStep === 0;

      if (currentStep === 0) {
        explanation.innerHTML = `<strong>Исходное положение:</strong> ${
          diagram.initialHint || "Заданы оси координат и плоскости проекций. Нажмите «Вперёд ▶», чтобы начать построение."
        }`;
      } else {
        const st = diagram.steps[currentStep - 1];
        explanation.innerHTML = `<strong>Шаг ${currentStep} (${st.title}):</strong> ${st.text}`;
      }
    }

    btnPrev.addEventListener("click", () => {
      if (currentStep > 0) {
        currentStep--;
        draw();
      }
    });

    btnNext.addEventListener("click", () => {
      if (currentStep < totalSteps) {
        currentStep++;
        draw();
      }
    });

    btnAll.addEventListener("click", () => {
      currentStep = totalSteps;
      draw();
    });

    btnReset.addEventListener("click", () => {
      currentStep = 0;
      draw();
    });

    draw();
    container.appendChild(card);
  }

  return {
    mountInteractive,
    renderStatic
  };
})();
