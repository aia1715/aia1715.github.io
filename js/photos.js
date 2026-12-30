// Видео: ч/б, пока не играет. Кружочек запускается и ставится на паузу касанием.
(function () {
  document.querySelectorAll(".photo.vid video").forEach(function (v) {
    var box = v.parentNode;
    v.addEventListener("play", function () { box.classList.add("playing"); });
    v.addEventListener("pause", function () { box.classList.remove("playing"); });
    if (box.classList.contains("note")) box.addEventListener("click", function () { v.paused ? v.play() : v.pause(); });
  });
})();

// На телефоне (без курсора) фото становится цветным, когда проезжает середину экрана.
(function () {
  if (!("IntersectionObserver" in window)) return;
  var touch = window.matchMedia && window.matchMedia("(hover: none)").matches;
  if (!touch) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { e.target.classList.toggle("on", e.isIntersecting); });
  }, { rootMargin: "-35% 0px -35% 0px" });
  document.querySelectorAll(".photo:not(.vid)").forEach(function (p) { io.observe(p); });
})();
