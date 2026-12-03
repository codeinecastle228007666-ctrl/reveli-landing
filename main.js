/**
 * Гирлянда 1:1 с приложением (components/ui/Garland.tsx): лампочки стоят
 * по длине пути через getPointAtLength, поэтому распределены равномерно,
 * а не по t кривой. Цвета и шаг мигания — те же.
 */
(function () {
  var path = document.querySelector(".garland-path");
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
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
