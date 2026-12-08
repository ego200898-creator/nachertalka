window.COURSE_MODULES = window.COURSE_MODULES || [];

window.COURSE_MODULES.push({
  id: 1,
  shortTitle: "Точка и эпюр Монжа",
  title: "Метод проекций. Точка в системе плоскостей и эпюр Монжа",
  lead: "Разбираемся с самого нуля: как трёхмерное пространство переносится на плоский лист бумаги без потери размеров, почему на чертеже две оси Y и как читать координаты точек.",

  theorySections: [
    {
      tabTitle: "1.1 Проецирование",
      heading: "1.1. Зачем нужна начертательная геометрия и метод проецирования",
      html: `
        <p>
          <strong>Начертательная геометрия</strong> — это раздел геометрии, который решает две противоположные задачи:
        </p>
        <ol>
          <li><strong>Прямая задача:</strong> изобразить объёмный трёхмерный объект (3D) на плоском листе бумаги (2D).</li>
          <li><strong>Обратная задача:</strong> по плоскому чертежу однозначно восстановить точную форму, положение и натуральные размеры объекта в пространстве.</li>
        </ol>
        <p>
          Художественный рисунок (перспектива) для инженерии не подходит: там дальние предметы кажутся меньше ближних, а прямые углы искажаются. Чтобы чертёж был точным и измеримым, используют <strong>метод проецирования</strong>.
        </p>

        <div class="callout">
          <div class="callout-title">Аппарат проецирования</div>
          <p style="margin-bottom:0;">
            Чтобы получить проекцию точки <span class="math-sym">A</span>, нужны три элемента:
            <br>1. <strong>Плоскость проекций <span class="math-sym">Π</span></strong> (читается «Пи») — воображаемый плоский экран, на который падает «тень».
            <br>2. <strong>Центр проецирования <span class="math-sym">S</span></strong> — источник лучей (глаз наблюдателя или точечная лампа).
            <br>3. <strong>Проецирующий луч <span class="math-sym">SA</span></strong> — прямая, проведённая из центра <span class="math-sym">S</span> через точку <span class="math-sym">A</span> до пересечения с плоскостью <span class="math-sym">Π</span>. Точка пересечения <span class="math-sym">A'</span> и есть <strong>проекция</strong>.
          </p>
        </div>

        <h4>Виды проецирования</h4>
        <ul>
          <li>
            <strong>Центральное проецирование:</strong> все лучи выходят из одной точки <span class="math-sym">S</span>, находящейся на конечном расстоянии. Так работает глаз и фотоаппарат. Размеры предметов искажаются в зависимости от расстояния до экрана.
          </li>
          <li>
            <strong>Параллельное проецирование:</strong> центр <span class="math-sym">S</span> унесли в бесконечность — все проецирующие лучи идут строго параллельно друг другу.
          </li>
          <li>
            <strong>Ортогональное (прямоугольное) проецирование:</strong> главный частный случай параллельного проецирования, когда лучи падают на плоскость проекций строго <strong>под углом 90°</strong>. Именно оно лежит в основе всех инженерных чертежей.
          </li>
        </ul>

        <h4>Главные свойства ортогонального проецирования</h4>
        <ul>
          <li>Проекция точки есть точка; проекция прямой линии (не перпендикулярной плоскости) есть прямая линия.</li>
          <li>Если точка принадлежит прямой, то её проекция принадлежит проекции этой прямой.</li>
          <li>Параллельные в пространстве прямые проецируются в параллельные прямые.</li>
          <li>Отрезок, параллельный плоскости проекций, проецируется на неё <strong>в натуральную величину</strong> (без искажения длины).</li>
        </ul>

        <div class="callout warning">
          <div class="callout-title">Почему одной проекции недостаточно?</div>
          <p style="margin-bottom:0;">
            Если у вас есть только одна плоскость <span class="math-sym">Π₁</span> (вид сверху) и на ней стоит точка <span class="math-sym">A₁</span>, вы знаете её положение влево-вправо и вперёд-назад, но <strong>не знаете её высоту</strong> над плоскостью: все точки на одном вертикальном луче сольются в одну точку <span class="math-sym">A₁</span>. Чтобы чертёж стал <em>обратимым</em> (однозначным), нужно минимум <strong>две взаимно перпендикулярные плоскости проекций</strong>.
          </p>
        </div>
      `
    },

    {
      tabTitle: "1.2 Эпюр Монжа",
      heading: "1.2. Система трёх плоскостей проекций и Эпюр Монжа",
      html: `
        <p>
          Французский математик и инженер <strong>Гаспар Монж</strong> в конце XVIII века предложил систему, которой инженеры пользуются до сих пор. В пространстве ставят три взаимно перпендикулярные плоскости (как угол комнаты: пол и две смежные стены):
        </p>

        <div class="table-wrap">
          <table class="geo-table">
            <thead>
              <tr>
                <th>Обозначение</th>
                <th>Название плоскости</th>
                <th>Направление взгляда</th>
                <th>Проекция точки A</th>
                <th>Какие координаты видны</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><span class="math-sym">Π₁</span></td>
                <td>Горизонтальная («пол»)</td>
                <td>Сверху вниз</td>
                <td><span class="math-sym">A₁</span> (горизонтальная)</td>
                <td><span class="math-sym">X</span> и <span class="math-sym">Y</span></td>
              </tr>
              <tr>
                <td><span class="math-sym">Π₂</span></td>
                <td>Фронтальная («передняя стена»)</td>
                <td>Спереди назад</td>
                <td><span class="math-sym">A₂</span> (фронтальная)</td>
                <td><span class="math-sym">X</span> и <span class="math-sym">Z</span></td>
              </tr>
              <tr>
                <td><span class="math-sym">Π₃</span></td>
                <td>Профильная («боковая стена справа»)</td>
                <td>Слева направо</td>
                <td><span class="math-sym">A₃</span> (профильная)</td>
                <td><span class="math-sym">Y</span> и <span class="math-sym">Z</span></td>
              </tr>
            </tbody>
          </table>
        </div>

        <h4>Физический смысл координат точки A(x, y, z)</h4>
        <p>
          Три плоскости пересекаются по трём взаимно перпендикулярным осям координат, выходящим из общей точки <span class="math-sym">O</span> (начала координат):
        </p>
        <ul>
          <li><strong>Ось <span class="math-sym">X</span></strong> (линия пересечения <span class="math-sym">Π₁</span> и <span class="math-sym">Π₂</span>): координата <span class="math-sym">x</span> показывает, насколько точка удалена влево от профильной плоскости <span class="math-sym">Π₃</span>.</li>
          <li><strong>Ось <span class="math-sym">Y</span></strong> (линия пересечения <span class="math-sym">Π₁</span> и <span class="math-sym">Π₃</span>): координата <span class="math-sym">y</span> («глубина») показывает, насколько точка удалена вперёд от фронтальной плоскости <span class="math-sym">Π₂</span>.</li>
          <li><strong>Ось <span class="math-sym">Z</span></strong> (линия пересечения <span class="math-sym">Π₂</span> и <span class="math-sym">Π₃</span>): координата <span class="math-sym">z</span> («высота») показывает, насколько точка поднята вверх над горизонтальной плоскостью <span class="math-sym">Π₁</span>.</li>
        </ul>

        <h4>Как 3D-угол превращается в плоский чертёж (Эпюр Монжа)</h4>
        <p>
          Чтобы начертить все три вида на одном плоском листе бумаги, плоскости разгибают:
        </p>
        <ol>
          <li>Фронтальную плоскость <span class="math-sym">Π₂</span> оставляют неподвижной (она совпадает с плоскостью листа).</li>
          <li>Горизонтальную плоскость <span class="math-sym">Π₁</span> поворачивают <strong>вниз на 90°</strong> вокруг оси <span class="math-sym">X</span>.</li>
          <li>Профильную плоскость <span class="math-sym">Π₃</span> поворачивают <strong>вправо на 90°</strong> вокруг оси <span class="math-sym">Z</span>.</li>
        </ol>
        <p>
          Из-за этого разворота в отечественной школе черчения положительное направление оси <span class="math-sym">+X</span> идёт <strong>влево</strong> от точки <span class="math-sym">O</span>, <span class="math-sym">+Z</span> — <strong>вверх</strong>, а ось <span class="math-sym">Y</span> <strong>раздваивается</strong>: <span class="math-sym">+Y₁</span> идёт вниз (вместе с <span class="math-sym">Π₁</span>), а <span class="math-sym">+Y₃</span> — вправо (вместе с <span class="math-sym">Π₃</span>).
        </p>

        <div class="callout rule">
          <div class="callout-title">Главный закон эпюра (правило линий проекционной связи)</div>
          <p style="margin-bottom:0;">
            1. Горизонтальная (<span class="math-sym">A₁</span>) и фронтальная (<span class="math-sym">A₂</span>) проекции одной точки <strong>всегда лежат на одном вертикальном перпендикуляре к оси X</strong> (потому что у них общая координата <span class="math-sym">x</span>).
            <br>2. Фронтальная (<span class="math-sym">A₂</span>) и профильная (<span class="math-sym">A₃</span>) проекции <strong>всегда лежат на одном горизонтальном перпендикуляре к оси Z</strong> (у них общая высота <span class="math-sym">z</span>).
            <br>3. Если две точки на листе не связаны вертикальной или горизонтальной линией связи — это <strong>не проекции одной точки</strong>.
          </p>
        </div>
      `
    },

    {
      tabTitle: "1.3 Четверти и октанты",
      heading: "1.3. Четверти и октанты пространства. Точки частного положения",
      html: `
        <p>
          Плоскости <span class="math-sym">Π₁</span> и <span class="math-sym">Π₂</span> бесконечны. Пересекаясь по оси <span class="math-sym">X</span>, они делят всё пространство на <strong>4 четверти</strong> (двугранных угла), а если добавить плоскость <span class="math-sym">Π₃</span> — на <strong>8 октантов</strong>.
        </p>
        <p>
          Наблюдатель всегда находится в <strong>I четверти</strong> (в первом октанте), где все координаты положительны: <span class="math-sym">x &gt; 0, y &gt; 0, z &gt; 0</span>. В остальных четвертях координаты <span class="math-sym">Y</span> и <span class="math-sym">Z</span> меняют знаки, из-за чего проекции на эпюре попадают в необычные зоны:
        </p>

        <div class="table-wrap">
          <table class="geo-table">
            <thead>
              <tr>
                <th>Четверть</th>
                <th>Знак Y</th>
                <th>Знак Z</th>
                <th>Где расположена A₂</th>
                <th>Где расположена A₁</th>
                <th>Вид на эпюре</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>I четверть</strong></td>
                <td><span class="math-sym">+</span></td>
                <td><span class="math-sym">+</span></td>
                <td>Над осью <span class="math-sym">X</span></td>
                <td>Под осью <span class="math-sym">X</span></td>
                <td>По разные стороны от оси <span class="math-sym">X</span> (стандарт)</td>
              </tr>
              <tr>
                <td><strong>II четверть</strong></td>
                <td><span class="math-sym">−</span></td>
                <td><span class="math-sym">+</span></td>
                <td>Над осью <span class="math-sym">X</span></td>
                <td>Над осью <span class="math-sym">X</span></td>
                <td>Обе проекции <strong>над</strong> осью <span class="math-sym">X</span></td>
              </tr>
              <tr>
                <td><strong>III четверть</strong></td>
                <td><span class="math-sym">−</span></td>
                <td><span class="math-sym">−</span></td>
                <td>Под осью <span class="math-sym">X</span></td>
                <td>Над осью <span class="math-sym">X</span></td>
                <td>По разные стороны, но «наоборот» (<span class="math-sym">A₁</span> сверху!)</td>
              </tr>
              <tr>
                <td><strong>IV четверть</strong></td>
                <td><span class="math-sym">+</span></td>
                <td><span class="math-sym">−</span></td>
                <td>Под осью <span class="math-sym">X</span></td>
                <td>Под осью <span class="math-sym">X</span></td>
                <td>Обе проекции <strong>под</strong> осью <span class="math-sym">X</span></td>
              </tr>
            </tbody>
          </table>
        </div>

        <h4>Точки частного положения (на плоскостях и осях)</h4>
        <ul>
          <li>
            <strong>Точка на плоскости <span class="math-sym">Π₁</span> (<span class="math-sym">z = 0</span>):</strong> например, <span class="math-sym">B(30, 20, 0)</span>. Высота равна нулю, значит точка лежит прямо на «полу» <span class="math-sym">Π₁</span>. Её фронтальная проекция <span class="math-sym">B₂</span> попадает <strong>строго на ось <span class="math-sym">X</span></strong>.
          </li>
          <li>
            <strong>Точка на плоскости <span class="math-sym">Π₂</span> (<span class="math-sym">y = 0</span>):</strong> например, <span class="math-sym">C(30, 0, 25)</span>. Удаление от «передней стены» равно нулю, точка лежит на <span class="math-sym">Π₂</span>. Её горизонтальная проекция <span class="math-sym">C₁</span> попадает <strong>строго на ось <span class="math-sym">X</span></strong>.
          </li>
          <li>
            <strong>Точка на оси координат (две координаты равны 0):</strong> например, <span class="math-sym">D(40, 0, 0)</span> лежит на оси <span class="math-sym">X</span>, и обе её проекции <span class="math-sym">D₁ ≡ D₂</span> совпадают в одной точке на оси <span class="math-sym">X</span>.
          </li>
          <li>
            <strong>Начало координат <span class="math-sym">O(0, 0, 0)</span>:</strong> все три проекции <span class="math-sym">O₁ ≡ O₂ ≡ O₃</span> совпадают в точке <span class="math-sym">O</span>.
          </li>
        </ul>
      `
    },

    {
      tabTitle: "1.4 Видимость точек",
      heading: "1.4. Конкурирующие точки и определение видимости",
      html: `
        <p>
          В начертательной геометрии часто встречаются задачи, где одна деталь (или точка) закрывает собой другую при взгляде спереди или сверху. Для решения таких задач используют <strong>конкурирующие точки</strong>.
        </p>

        <div class="callout">
          <div class="callout-title">Определение</div>
          <p style="margin-bottom:0;">
            <strong>Конкурирующими</strong> называются две точки пространства, лежащие на одном и том же проецирующем луче. На одной из плоскостей проекций их изображения полностью совпадают (обозначается знаком тождества <span class="math-sym">≡</span>).
          </p>
        </div>

        <p>Есть два типа конкурирующих точек:</p>
        <ol>
          <li>
            <strong>Горизонтально конкурирующие точки</strong> (например, <span class="math-sym">A</span> и <span class="math-sym">B</span>): лежат на одной вертикали, поэтому сверху их проекции совпадают (<span class="math-sym">A₁ ≡ B₁</span>).
            <br><em>Кто виден при взгляде сверху?</em> Та точка, которая расположена <strong>выше</strong>, то есть у которой <strong>больше координата Z</strong>. Смотрим на фронтальную проекцию (<span class="math-sym">Π₂</span>): если <span class="math-sym">A₂</span> выше <span class="math-sym">B₂</span>, то точка <span class="math-sym">A</span> закрывает точку <span class="math-sym">B</span>.
          </li>
          <li>
            <strong>Фронтально конкурирующие точки</strong> (например, <span class="math-sym">C</span> и <span class="math-sym">D</span>): лежат на одном луче взгляда спереди, поэтому на фронтальной плоскости их проекции совпадают (<span class="math-sym">C₂ ≡ D₂</span>).
            <br><em>Кто виден при взгляде спереди?</em> Та точка, которая расположена <strong>ближе к наблюдателю</strong>, то есть у которой <strong>больше координата Y</strong>. Смотрим на горизонтальную проекцию (<span class="math-sym">Π₁</span>): чем ниже от оси <span class="math-sym">X</span> находится проекция (в I четверти), тем больше <span class="math-sym">Y</span> и тем ближе точка.
          </li>
        </ol>

        <div class="callout rule">
          <div class="callout-title">Правило записи невидимой проекции</div>
          <p style="margin-bottom:0;">
            Невидимую проекцию, закрытую другой точкой, берут в <strong>круглые скобки</strong>. Например, запись <span class="math-sym">A₁(B₁)</span> читается так: «Горизонтальные проекции точек A и B совпадают, при этом точка A видима, а точка B невидима (находится ниже A)».
          </p>
        </div>
      `
    },

    {
      tabTitle: "💡 Разбор на пальцах",
      heading: "1.5. Разбор сложных моментов простым языком",
      html: `
        <p>
          Здесь собраны 4 вопроса, на которых чаще всего путаются при первом знакомстве с эпюром Монжа.
        </p>

        <h4>Вопрос 1. Почему ось +X идёт влево, а не вправо, как в школе?</h4>
        <p>
          Встаньте в угол комнаты лицом к передней стене (<span class="math-sym">Π₂</span>). Профильная стена (<span class="math-sym">Π₃</span>) в системе Монжа находится <strong>справа от вас</strong>, а её пересечение с полом и стеной — это начало координат <span class="math-sym">O</span>. Чтобы «войти» внутрь комнаты от правой стены, нужно двигаться <strong>влево</strong> — туда и направлена положительная полуось <span class="math-sym">+X</span>.
        </p>

        <h4>Вопрос 2. Почему в III четверти проекция A₁ оказывается СВЕРХУ над осью X?</h4>
        <p>
          Представьте бесконечный лист фанеры <span class="math-sym">Π₁</span> (пол), насаженный на ось <span class="math-sym">X</span> как на дверную петлю. Передняя половина пола (<span class="math-sym">+Y</span>) находится перед стеной, а задняя половина (<span class="math-sym">−Y</span>) уходит <strong>за стену</strong>. Когда вы опускаете переднюю половину пола вниз на 90°, то <strong>задняя половина пола (<span class="math-sym">−Y</span>) как качели поднимается вверх</strong> и накладывается на верхнюю часть стены! Поэтому любая точка с отрицательным <span class="math-sym">Y</span> (во II и III четвертях) имеет проекцию <span class="math-sym">A₁</span> над осью <span class="math-sym">X</span>.
        </p>

        <h4>Вопрос 3. Как перенести координату Y на ось Y₃ без циркуля?</h4>
        <p>
          На эпюре №1 мы переносили координату <span class="math-sym">y</span> дугой окружности с центром в точке <span class="math-sym">O</span>. На практике часто делают ещё проще: из точки <span class="math-sym">O</span> вниз и вправо проводят <strong>вспомогательную прямую под углом 45°</strong> (биссектрису угла <span class="math-sym">Y₁OY₃</span>). Горизонталь от <span class="math-sym">A₁</span> доводят до этой прямой под 45°, а от точки пересечения поднимают вертикаль вверх до <span class="math-sym">A₃</span>. Длина пути получается точно такой же, как по дуге!
        </p>

        <h4>Вопрос 4. Как железно запомнить индексы 1, 2 и 3?</h4>
        <ul>
          <li><strong>Индекс 1 (<span class="math-sym">Π₁, A₁</span>)</strong> — вид сверху (пол, первый уровень, на который мы опираемся). Координаты: <span class="math-sym">X, Y</span>.</li>
          <li><strong>Индекс 2 (<span class="math-sym">Π₂, A₂</span>)</strong> — вид спереди (главный вид, фасад). Координаты: <span class="math-sym">X, Z</span>.</li>
          <li><strong>Индекс 3 (<span class="math-sym">Π₃, A₃</span>)</strong> — вид слева (профиль). Координаты: <span class="math-sym">Y, Z</span>.</li>
        </ul>
      `
    }
  ],

  diagrams: [
    {
      title: "Эпюр 1. Построение трёх проекций точки A(40, 25, 35)",
      description:
        "Проследите по шагам, как по заданным координатам x = 40, y = 25, z = 35 строятся горизонтальная (A₁), фронтальная (A₂) и профильная (A₃) проекции точки.",
      viewBox: "0 0 640 410",
      initialHint:
        "Начерчены развёрнутые оси координат: +X влево, +Z вверх, +Y₁ вниз и +Y₃ вправо от начала координат O.",
      base: [
        { type: "line", x1: 340, y1: 220, x2: 50, y2: 220, color: "#0f4c81", width: 2.2, markerEnd: "arrow-axis" },
        { type: "line", x1: 340, y1: 220, x2: 340, y2: 25, color: "#0f4c81", width: 2.2, markerEnd: "arrow-axis" },
        { type: "line", x1: 340, y1: 220, x2: 340, y2: 395, color: "#0f4c81", width: 2.2, markerEnd: "arrow-axis" },
        { type: "line", x1: 340, y1: 220, x2: 590, y2: 220, color: "#0f4c81", width: 2.2, markerEnd: "arrow-axis" },
        { type: "text", x: 42, y: 210, text: "X", size: 17, bold: true, serif: true },
        { type: "text", x: 350, y: 34, text: "Z", size: 17, bold: true, serif: true },
        { type: "text", x: 350, y: 392, text: "Y₁", size: 17, bold: true, serif: true },
        { type: "text", x: 580, y: 210, text: "Y₃", size: 17, bold: true, serif: true },
        { type: "text", x: 324, y: 237, text: "O", size: 15, bold: true, serif: true },
        { type: "text", x: 85, y: 55, text: "Π₂ (фронтальная)", size: 14, color: "#52657d", bold: true },
        { type: "text", x: 85, y: 375, text: "Π₁ (горизонтальная)", size: 14, color: "#52657d", bold: true },
        { type: "text", x: 465, y: 55, text: "Π₃ (профильная)", size: 14, color: "#52657d", bold: true }
      ],
      steps: [
        {
          title: "Откладываем координату x = 40",
          text: "От точки O влево по оси X откладываем отрезок x = 40 мм и ставим вспомогательную точку Ax. Через неё пройдёт общая вертикальная линия связи для A₁ и A₂.",
          elements: [
            { type: "line", x1: 340, y1: 220, x2: 220, y2: 220, color: "#1d6ce0", width: 3.5 },
            { type: "point", x: 220, y: 220, r: 4, color: "#1d6ce0", label: "Ax", dx: -10, dy: -10 },
            { type: "text", x: 280, y: 212, text: "x = 40", size: 13, color: "#1d6ce0", bold: true, anchor: "middle" }
          ]
        },
        {
          title: "Строим фронтальную проекцию A₂ (z = 35)",
          text: "Из точки Ax проводим вертикальную линию связи вверх (в плоскость Π₂) и откладываем высоту z = 35 мм. Получаем фронтальную проекцию A₂.",
          elements: [
            { type: "line", x1: 220, y1: 220, x2: 220, y2: 115, color: "#64748b", width: 1.5, dashed: true },
            { type: "point", x: 220, y: 115, r: 5.5, color: "#dc2626", label: "A₂", dx: -26, dy: 4 },
            { type: "text", x: 208, y: 168, text: "z = 35", size: 13, color: "#dc2626", bold: true, anchor: "end" }
          ]
        },
        {
          title: "Строим горизонтальную проекцию A₁ (y = 25)",
          text: "Из той же точки Ax проводим вертикальную линию связи вниз (в плоскость Π₁) и откладываем глубину y = 25 мм. Получаем горизонтальную проекцию A₁.",
          elements: [
            { type: "line", x1: 220, y1: 220, x2: 220, y2: 295, color: "#64748b", width: 1.5, dashed: true },
            { type: "point", x: 220, y: 295, r: 5.5, color: "#0d9488", label: "A₁", dx: -26, dy: 6 },
            { type: "text", x: 208, y: 262, text: "y = 25", size: 13, color: "#0d9488", bold: true, anchor: "end" }
          ]
        },
        {
          title: "Переносим координату y на ось Y₃",
          text: "Чтобы построить A₃, нужно перенести координату y = 25 с оси Y₁ на ось Y₃. Проводим от A₁ горизонталь до оси Y₁ и поворачиваем её дугой окружности с центром в точке O на 90° против часовой стрелки.",
          elements: [
            { type: "line", x1: 220, y1: 295, x2: 340, y2: 295, color: "#64748b", width: 1.5, dashed: true },
            { type: "point", x: 340, y: 295, r: 3.5, color: "#0284c7", label: "Ay₁", dx: -30, dy: 16 },
            { type: "arc", d: "M 340 295 A 75 75 0 0 0 415 220", color: "#0284c7", width: 2, dashed: true },
            { type: "point", x: 415, y: 220, r: 3.5, color: "#0284c7", label: "Ay₃", dx: 4, dy: 16 }
          ]
        },
        {
          title: "Находим профильную проекцию A₃",
          text: "От A₂ проводим горизонтальную линию связи вправо, а от Ay₃ — вертикальную линию связи вверх. На их пересечении получаем профильную проекцию A₃!",
          elements: [
            { type: "line", x1: 220, y1: 115, x2: 415, y2: 115, color: "#64748b", width: 1.5, dashed: true },
            { type: "line", x1: 415, y1: 220, x2: 415, y2: 115, color: "#64748b", width: 1.5, dashed: true },
            { type: "point", x: 415, y: 115, r: 5.5, color: "#1d6ce0", label: "A₃", dx: 10, dy: 4 }
          ]
        }
      ]
    },

    {
      title: "Эпюр 2. Положение проекций точек в разных четвертях пространства",
      description:
        "Сравните, как выглядят проекции точек A (I четв.), B (II четв.), C (III четв.) и D (IV четв.) относительно оси X₁₂.",
      viewBox: "0 0 640 360",
      initialHint: "Показана ось X₁₂ — линия пересечения плоскостей Π₁ и Π₂.",
      base: [
        { type: "line", x1: 45, y1: 180, x2: 595, y2: 180, color: "#0f4c81", width: 2.2, markerEnd: "arrow-axis" },
        { type: "text", x: 35, y: 172, text: "X₁₂", size: 16, bold: true, serif: true },
        { type: "text", x: 520, y: 30, text: "Верхнее полупространство (+Z / −Y)", size: 13, color: "#52657d", anchor: "middle" },
        { type: "text", x: 520, y: 342, text: "Нижнее полупространство (−Z / +Y)", size: 13, color: "#52657d", anchor: "middle" }
      ],
      steps: [
        {
          title: "Точка A в I четверти (y > 0, z > 0)",
          text: "Классический случай: z > 0, поэтому A₂ выше оси X; y > 0, поэтому A₁ ниже оси X. Проекции находятся по разные стороны от оси.",
          elements: [
            { type: "rect", x: 85, y: 55, width: 90, height: 260, rx: 8, fill: "rgba(29, 108, 224, 0.06)" },
            { type: "line", x1: 130, y1: 90, x2: 130, y2: 255, color: "#64748b", width: 1.5, dashed: true },
            { type: "point", x: 130, y: 90, r: 5, color: "#1d6ce0", label: "A₂", dx: 10, dy: 4 },
            { type: "point", x: 130, y: 255, r: 5, color: "#1d6ce0", label: "A₁", dx: 10, dy: 4 },
            { type: "text", x: 130, y: 45, text: "I четв.", size: 14, bold: true, anchor: "middle" }
          ]
        },
        {
          title: "Точка B во II четверти (y < 0, z > 0)",
          text: "Точка находится за фронтальной плоскостью (y < 0). При развороте плоскости Π₁ её задняя часть поднимается вверх! Поэтому обе проекции B₂ и B₁ оказываются НАД осью X.",
          elements: [
            { type: "rect", x: 225, y: 55, width: 90, height: 260, rx: 8, fill: "rgba(13, 148, 136, 0.07)" },
            { type: "line", x1: 270, y1: 75, x2: 270, y2: 180, color: "#64748b", width: 1.5, dashed: true },
            { type: "point", x: 270, y: 75, r: 5, color: "#0d9488", label: "B₂", dx: 10, dy: 4 },
            { type: "point", x: 270, y: 128, r: 5, color: "#0d9488", label: "B₁", dx: 10, dy: 4 },
            { type: "text", x: 270, y: 45, text: "II четв.", size: 14, bold: true, color: "#0d9488", anchor: "middle" }
          ]
        },
        {
          title: "Точка C в III четверти (y < 0, z < 0)",
          text: "Точка за Π₂ (y < 0 → C₁ выше оси X) и ниже пола Π₁ (z < 0 → C₂ ниже оси X). Проекции снова по разные стороны от оси, но поменялись местами по сравнению с I четвертью.",
          elements: [
            { type: "rect", x: 365, y: 55, width: 90, height: 260, rx: 8, fill: "rgba(217, 119, 6, 0.07)" },
            { type: "line", x1: 410, y1: 110, x2: 410, y2: 275, color: "#64748b", width: 1.5, dashed: true },
            { type: "point", x: 410, y: 110, r: 5, color: "#d97706", label: "C₁", dx: 10, dy: 4 },
            { type: "point", x: 410, y: 275, r: 5, color: "#d97706", label: "C₂", dx: 10, dy: 4 },
            { type: "text", x: 410, y: 45, text: "III четв.", size: 14, bold: true, color: "#b45309", anchor: "middle" }
          ]
        },
        {
          title: "Точка D в IV четверти (y > 0, z < 0)",
          text: "Точка перед Π₂ (y > 0 → D₁ ниже оси X), но ниже уровня пола Π₁ (z < 0 → D₂ тоже ниже оси X). Обе проекции лежат ПОД осью X.",
          elements: [
            { type: "rect", x: 495, y: 55, width: 90, height: 260, rx: 8, fill: "rgba(220, 38, 38, 0.06)" },
            { type: "line", x1: 540, y1: 180, x2: 540, y2: 295, color: "#64748b", width: 1.5, dashed: true },
            { type: "point", x: 540, y: 235, r: 5, color: "#dc2626", label: "D₂", dx: 10, dy: 4 },
            { type: "point", x: 540, y: 295, r: 5, color: "#dc2626", label: "D₁", dx: 10, dy: 4 },
            { type: "text", x: 540, y: 45, text: "IV четв.", size: 14, bold: true, color: "#dc2626", anchor: "middle" }
          ]
        }
      ]
    },

    {
      title: "Эпюр 3. Точки частного положения (на плоскостях и осях)",
      description:
        "Посмотрите, как выглядят на эпюре точки, у которых одна или две координаты равны нулю.",
      viewBox: "0 0 640 340",
      initialHint: "Задана ось X₁₂. Одна из проекций точки, лежащей на плоскости проекций, всегда попадает прямо на ось X.",
      base: [
        { type: "line", x1: 50, y1: 170, x2: 590, y2: 170, color: "#0f4c81", width: 2.2, markerEnd: "arrow-axis" },
        { type: "text", x: 38, y: 162, text: "X₁₂", size: 16, bold: true, serif: true }
      ],
      steps: [
        {
          title: "Точка B на плоскости Π₁ (z = 0)",
          text: "Так как высота z = 0, фронтальная проекция B₂ лежит прямо на оси X₁₂, а горизонтальная B₁ — ниже оси на расстоянии y.",
          elements: [
            { type: "line", x1: 150, y1: 170, x2: 150, y2: 265, color: "#64748b", width: 1.5, dashed: true },
            { type: "point", x: 150, y: 170, r: 5, color: "#1d6ce0", label: "B₂", dx: 8, dy: -10 },
            { type: "point", x: 150, y: 265, r: 5, color: "#1d6ce0", label: "B₁", dx: 8, dy: 5 },
            { type: "text", x: 150, y: 305, text: "B ∈ Π₁ (z = 0)", size: 13, bold: true, color: "#0f4c81", anchor: "middle" }
          ]
        },
        {
          title: "Точка C на плоскости Π₂ (y = 0)",
          text: "Глубина y = 0, поэтому горизонтальная проекция C₁ лежит прямо на оси X₁₂, а фронтальная C₂ — выше оси на расстоянии z.",
          elements: [
            { type: "line", x1: 325, y1: 80, x2: 325, y2: 170, color: "#64748b", width: 1.5, dashed: true },
            { type: "point", x: 325, y: 80, r: 5, color: "#0d9488", label: "C₂", dx: 8, dy: 5 },
            { type: "point", x: 325, y: 170, r: 5, color: "#0d9488", label: "C₁", dx: 8, dy: 18 },
            { type: "text", x: 325, y: 305, text: "C ∈ Π₂ (y = 0)", size: 13, bold: true, color: "#0d9488", anchor: "middle" }
          ]
        },
        {
          title: "Точка D на оси X (y = 0, z = 0)",
          text: "Обе координаты y и z равны нулю — точка лежит прямо на оси X₁₂. Обе её проекции D₁ и D₂ совпадают в одной точке на оси.",
          elements: [
            { type: "point", x: 495, y: 170, r: 5.5, color: "#d97706", label: "D₁ ≡ D₂", dx: -24, dy: -12 },
            { type: "text", x: 495, y: 305, text: "D ∈ X (y = 0, z = 0)", size: 13, bold: true, color: "#b45309", anchor: "middle" }
          ]
        }
      ]
    },

    {
      title: "Эпюр 4. Конкурирующие точки и определение видимости",
      description:
        "Разбираем на примере двух пар точек: горизонтально конкурирующих (A и B) и фронтально конкурирующих (C и D).",
      viewBox: "0 0 640 360",
      initialHint: "Задана ось проекций X₁₂.",
      base: [
        { type: "line", x1: 50, y1: 180, x2: 590, y2: 180, color: "#0f4c81", width: 2.2, markerEnd: "arrow-axis" },
        { type: "text", x: 38, y: 172, text: "X₁₂", size: 16, bold: true, serif: true }
      ],
      steps: [
        {
          title: "Горизонтально конкурирующие точки A и B",
          text: "У точек A и B одинаковые координаты X и Y, поэтому сверху их проекции совпадают. Но на Π₂ видно, что точка A выше точки B (zA > zB).",
          elements: [
            { type: "line", x1: 200, y1: 70, x2: 200, y2: 250, color: "#64748b", width: 1.5, dashed: true },
            { type: "point", x: 200, y: 70, r: 5, color: "#1d6ce0", label: "A₂", dx: 10, dy: 4 },
            { type: "point", x: 200, y: 135, r: 5, color: "#64748b", label: "B₂", dx: 10, dy: 4 },
            { type: "point", x: 200, y: 250, r: 5.5, color: "#1d6ce0", label: "A₁(B₁)", dx: 10, dy: 5 }
          ]
        },
        {
          title: "Вывод по видимости пары A и B",
          text: "При взгляде сверху (на плоскость Π₁) более высокая точка A закрывает собой точку B. Поэтому пишем A₁(B₁) — B₁ в скобках.",
          elements: [
            { type: "text", x: 200, y: 315, text: "zA > zB ⇒ A выше B ⇒ B₁ невидима", size: 13, bold: true, color: "#0f4c81", anchor: "middle" }
          ]
        },
        {
          title: "Фронтально конкурирующие точки C и D",
          text: "У точек C и D одинаковые координаты X и Z, поэтому спереди их проекции совпадают. Смотрим на Π₁: точка C находится дальше вниз от оси X, значит у неё больше координата Y (yC > yD).",
          elements: [
            { type: "line", x1: 440, y1: 105, x2: 440, y2: 285, color: "#64748b", width: 1.5, dashed: true },
            { type: "point", x: 440, y: 105, r: 5.5, color: "#0d9488", label: "C₂(D₂)", dx: 10, dy: 5 },
            { type: "point", x: 440, y: 215, r: 5, color: "#64748b", label: "D₁", dx: 10, dy: 4 },
            { type: "point", x: 440, y: 285, r: 5, color: "#0d9488", label: "C₁", dx: 10, dy: 4 }
          ]
        },
        {
          title: "Вывод по видимости пары C и D",
          text: "При взгляде спереди (на плоскость Π₂) точка C ближе к наблюдателю, чем D, и закрывает её. Поэтому пишем C₂(D₂) — D₂ в скобках.",
          elements: [
            { type: "text", x: 440, y: 315, text: "yC > yD ⇒ C ближе D ⇒ D₂ невидима", size: 13, bold: true, color: "#0d9488", anchor: "middle" }
          ]
        }
      ]
    }
  ],

  algorithm: {
    title: "Алгоритм-шпаргалка: как читать и строить любую точку на эпюре",
    intro: "Используйте этот порядок действий при решении любых задач первого раздела:",
    steps: [
      "<strong>Определите четверть пространства по знакам координат Y и Z:</strong> если обе координаты положительные — точка в I четверти (A₂ сверху, A₁ снизу от оси X).",
      "<strong>Соблюдайте линии проекционной связи:</strong> A₁ и A₂ всегда строго на одной вертикали, A₂ и A₃ — строго на одной горизонтали.",
      "<strong>Для построения третьей проекции (A₃)</strong> перенесите координату Y с вертикальной оси Y₁ на горизонтальную ось Y₃ с помощью дуги окружности с центром в точке O или через вспомогательную прямую под углом 45°.",
      "<strong>Для проверки видимости совпадающих проекций:</strong> на плоскости Π₁ видна точка с <em>большим Z</em> (выше), на плоскости Π₂ видна точка с <em>большим Y</em> (ближе к наблюдателю). Невидимую проекцию всегда берите в скобки."
    ]
  },

  workedExamples: [
    {
      title: "Определение четверти пространства и координат точки по эпюру",
      condition:
        "На эпюре Монжа точка K расположена на расстоянии 45 мм влево от начала координат O. Её горизонтальная проекция K₁ находится на 20 мм ВЫШЕ оси X₁₂, а фронтальная проекция K₂ — на 30 мм НИЖЕ оси X₁₂. Запишите координаты точки K(x, y, z) и укажите четверть пространства.",
      solutionHtml: `
        <ol>
          <li><strong>Координата X:</strong> точка находится на 45 мм влево от O (в положительном направлении оси X), значит <strong>x = +45 мм</strong>.</li>
          <li><strong>Координата Y:</strong> горизонтальная проекция K₁ расположена <em>выше</em> оси X₁₂ на 20 мм. Над осью X лежит отрицательная полуось −Y, значит <strong>y = −20 мм</strong>.</li>
          <li><strong>Координата Z:</strong> фронтальная проекция K₂ расположена <em>ниже</em> оси X₁₂ на 30 мм. Под осью X лежит отрицательная полуось −Z, значит <strong>z = −30 мм</strong>.</li>
          <li><strong>Ответ:</strong> координаты точки <strong>K(45, −20, −30)</strong>; так как y &lt; 0 и z &lt; 0, точка находится в <strong>III четверти пространства</strong>.</li>
        </ol>
      `
    },
    {
      title: "Построение профильной проекции A₃ по двум заданным проекциям",
      condition:
        "Даны координаты точки A(30, 15, 40). Как найти расстояние от точки A₃ до осей Z и Y₃ без построения 3D-модели?",
      solutionHtml: `
        <ol>
          <li>Вспомним, какие координаты «видит» профильная плоскость Π₃: это <strong>Y</strong> и <strong>Z</strong>. Координата X на виде слева не видна.</li>
          <li>Расстояние от проекции A₃ до вертикальной оси Z равно координате <strong>y = 15 мм</strong> (откладывается вправо от оси Z, так как y &gt; 0).</li>
          <li>Расстояние от проекции A₃ до горизонтальной оси Y₃ равно координате <strong>z = 40 мм</strong> (откладывается вверх от оси Y₃, так как z &gt; 0).</li>
          <li><strong>Проверка:</strong> проведите горизонтальную линию от A₂ (она тоже на высоте 40 мм) вправо — она обязана пройти точно через A₃.</li>
        </ol>
      `
    },
    {
      title: "Определение видимости конкурирующих точек",
      condition:
        "Заданы точки M(25, 30, 15) и N(25, 10, 15). Какая из их проекций совпадёт на эпюре и как правильно записать обозначение?",
      solutionHtml: `
        <ol>
          <li>Сравним координаты: у точек M и N совпадают <strong>x = 25</strong> и <strong>z = 15</strong>.</li>
          <li>Поскольку одинаковы X и Z, на фронтальной плоскости Π₂ их проекции сольются в одну точку (точки <em>фронтально конкурирующие</em>).</li>
          <li>Определим видимость при взгляде спереди: видна та точка, которая ближе к наблюдателю (имеет большее Y). У точки M координата <strong>y = 30</strong>, у точки N — <strong>y = 10</strong>.</li>
          <li><strong>Ответ:</strong> точка M ближе к наблюдателю и закрывает точку N. Записываем: <strong>M₂(N₂)</strong>.</li>
        </ol>
      `
    }
  ],

  quiz: [
    {
      question: "Какой вид проецирования используется в начертательной геометрии для создания обратимых инженерных чертежей?",
      options: [
        "Центральное проецирование из точки зрения наблюдателя",
        "Косоугольное параллельное проецирование под углом 45°",
        "Ортогональное (прямоугольное) проецирование на взаимно перпендикулярные плоскости",
        "Перспективное проецирование с точкой схода"
      ],
      correctIndex: 2,
      explanation: "Ортогональное (прямоугольное) проецирование под углом 90° на две или три взаимно перпендикулярные плоскости позволяет однозначно восстановить форму и натуральные размеры объекта."
    },
    {
      question: "Какие две координаты точки определяет её фронтальная проекция A₂ на плоскости Π₂?",
      options: [
        "X и Y",
        "X и Z",
        "Y и Z",
        "Только Z"
      ],
      correctIndex: 1,
      explanation: "Фронтальная плоскость Π₂ образована осями X и Z, поэтому проекция A₂ задаёт координаты x (положение влево-вправо) и z (высоту)."
    },
    {
      question: "Какое взаимное расположение на эпюре Монжа всегда имеют горизонтальная (A₁) и фронтальная (A₂) проекции одной точки?",
      options: [
        "Лежат на одной горизонтальной линии связи",
        "Лежат на одном вертикальном перпендикуляре к оси X",
        "Всегда симметричны относительно оси X на равном расстоянии",
        "Всегда совпадают в одной точке"
      ],
      correctIndex: 1,
      explanation: "У проекций A₁ и A₂ общая координата x, поэтому на эпюре они всегда лежат на одной вертикальной линии проекционной связи, перпендикулярной оси X."
    },
    {
      question: "Посмотрите на мини-эпюр. В какой четверти пространства находится точка M?",
      diagram: {
        viewBox: "0 0 340 190",
        elements: [
          { type: "line", x1: 30, y1: 100, x2: 310, y2: 100, color: "#0f4c81", width: 2, markerEnd: "arrow-axis" },
          { type: "text", x: 20, y: 94, text: "X₁₂", size: 14, bold: true, serif: true },
          { type: "line", x1: 170, y1: 28, x2: 170, y2: 100, color: "#64748b", width: 1.5, dashed: true },
          { type: "point", x: 170, y: 28, r: 5, color: "#1d6ce0", label: "M₂", dx: 10, dy: 4 },
          { type: "point", x: 170, y: 68, r: 5, color: "#0d9488", label: "M₁", dx: 10, dy: 4 }
        ]
      },
      options: [
        "В I четверти",
        "Во II четверти",
        "В III четверти",
        "В IV четверти"
      ],
      correctIndex: 1,
      explanation: "Обе проекции M₂ и M₁ расположены НАД осью X₁₂. Это означает, что z > 0 и y < 0, что соответствует II четверти пространства."
    },
    {
      question: "Точка K задана координатами K(35, 0, 20). Где в пространстве она расположена?",
      options: [
        "На горизонтальной плоскости проекций Π₁",
        "На фронтальной плоскости проекций Π₂",
        "На профильной плоскости проекций Π₃",
        "На оси координат X"
      ],
      correctIndex: 1,
      explanation: "Координата y = 0 означает, что удаление от фронтальной плоскости Π₂ равно нулю — точка K лежит прямо на плоскости Π₂."
    },
    {
      question: "Даны две точки: A(20, 15, 40) и B(20, 15, 10). Как правильно записать их совпадающую горизонтальную проекцию?",
      options: [
        "B₁(A₁)",
        "A₁(B₁)",
        "A₂(B₂)",
        "B₂(A₂)"
      ],
      correctIndex: 1,
      explanation: "У точек A и B одинаковые X и Y, поэтому совпадают их горизонтальные проекции (индекс 1). Высота точки A больше (zA = 40 > zB = 10), значит сверху точка A видна, а B закрыта ею: A₁(B₁)."
    },
    {
      question: "На эпюре фронтальные проекции точек C и D совпали: C₂(D₂). Что это означает?",
      options: [
        "Точка C расположена выше точки D (zC > zD)",
        "Точка D расположена выше точки C (zD > zC)",
        "Точка C ближе к наблюдателю, чем точка D (yC > yD)",
        "Точка D ближе к наблюдателю, чем точка C (yD > yC)"
      ],
      correctIndex: 2,
      explanation: "Запись C₂(D₂) означает, что при взгляде спереди точка C видна, а D скрыта за ней. Видна та фронтально конкурирующая точка, которая ближе к наблюдателю, то есть имеет большую координату Y (yC > yD)."
    },
    {
      question: "Посмотрите на мини-эпюр. Какая из точек — E или F — находится ближе к наблюдателю (имеет большую координату Y)?",
      diagram: {
        viewBox: "0 0 340 200",
        elements: [
          { type: "line", x1: 30, y1: 80, x2: 310, y2: 80, color: "#0f4c81", width: 2, markerEnd: "arrow-axis" },
          { type: "text", x: 20, y: 74, text: "X₁₂", size: 14, bold: true, serif: true },
          { type: "line", x1: 170, y1: 35, x2: 170, y2: 175, color: "#64748b", width: 1.5, dashed: true },
          { type: "point", x: 170, y: 35, r: 5, color: "#0f4c81", label: "E₂(F₂)", dx: 10, dy: 4 },
          { type: "point", x: 170, y: 118, r: 5, color: "#64748b", label: "F₁", dx: 10, dy: 4 },
          { type: "point", x: 170, y: 165, r: 5, color: "#1d6ce0", label: "E₁", dx: 10, dy: 4 }
        ]
      },
      options: [
        "Точка E, так как E₁ расположена ниже F₁ от оси X (yE > yF)",
        "Точка F, так как F₁ расположена ближе к оси X",
        "Обе точки находятся на одинаковом расстоянии от наблюдателя",
        "По этому чертежу определить нельзя"
      ],
      correctIndex: 0,
      explanation: "Координата Y в I четверти откладывается вниз от оси X₁₂. Так как E₁ находится дальше вниз от оси X, чем F₁, координата yE больше yF — точка E ближе к наблюдателю (что и подтверждает запись E₂(F₂))."
    }
  ]
});
