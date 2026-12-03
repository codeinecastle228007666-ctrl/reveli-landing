/**
 * Лендинг Reveli. Прогрессивное улучшение: без JS страница читается
 * полностью, с JS включаются гирлянда, появление блоков, тень шапки и
 * нижняя кнопка на телефоне.
 */
(function () {
  document.documentElement.classList.remove("no-js");
  document.documentElement.classList.add("js");

  /* ── гирлянда 1:1 с приложением ───────────────────────── */
  (function garland() {
    var path = document.querySelector(".garland-path");
    if (!path || !path.getTotalLength) return;

    var colors = ["#ff8aa0", "#ffd36e", "#7fd6ff", "#9be39b"];
    var count = 32;
    var total = path.getTotalLength();
    if (!total) return;

    var svgNS = "http://www.w3.org/2000/svg";
    var svg = path.ownerSVGElement;

    for (var i = 0; i <= count; i++) {
      var point = path.getPointAtLength((total * i) / count);
      var color = colors[i % colors.length];
      var bulb = document.createElementNS(svgNS, "circle");
      bulb.setAttribute("cx", point.x.toFixed(2));
      bulb.setAttribute("cy", (point.y + 5).toFixed(2));
      bulb.setAttribute("r", "4.4");
      bulb.setAttribute("fill", color);
      bulb.setAttribute("class", "bulb");
      bulb.style.filter = "drop-shadow(0 0 6px " + color + ")";
      bulb.style.animationDelay = (i * 0.19).toFixed(2) + "s";
      svg.appendChild(bulb);
    }
  })();

  /* ── тень шапки после первого экрана ────────────────────── */
  (function header() {
    var hdr = document.querySelector(".hdr");
    if (!hdr) return;
    var onScroll = function () {
      hdr.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  })();

  /* ── нижняя кнопка на телефоне ──────────────────────────── */
  (function dock() {
    var dock = document.getElementById("dock");
    var hero = document.querySelector(".hero");
    var footer = document.querySelector(".ftr");
    if (!dock || !hero || !footer) return;

    // Без rAF: две rect-чтеня в passive-обработчике дёшевы, а rAF в
    // фоновой вкладке не тикает — кнопка не проснулась бы, когда
    // пользователь вернулся на вкладку через скролл.
    var sync = function () {
      var pastHero = hero.getBoundingClientRect().bottom < 0;
      var atFooter = footer.getBoundingClientRect().top < window.innerHeight;
      dock.classList.toggle("is-visible", pastHero && !atFooter);
    };

    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    sync();
  })();

  /* ── меню: закрыть по Esc и после перехода ──────────────── */
  (function menu() {
    var menu = document.querySelector(".menu");
    if (!menu) return;

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menu.open) {
        menu.open = false;
        menu.querySelector("summary").focus();
      }
    });

    menu.addEventListener("click", function (event) {
      if (event.target.closest("a")) menu.open = false;
    });

    document.addEventListener("click", function (event) {
      if (menu.open && !menu.contains(event.target)) menu.open = false;
    });
  })();

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
