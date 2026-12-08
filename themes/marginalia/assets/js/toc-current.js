// toc-current.js — marks the section being read in the sticky TOC rail.
// Progressive enhancement: without it the TOC works exactly the same, just
// without the "you are here" marker. Inlined by baseof.html on posts with
// a TOC. The current link gets aria-current="location"; main.css styles it.
(function () {
  var rail = document.querySelector(".toc-rail");
  if (!rail || !("IntersectionObserver" in window)) return;
  var links = {};
  rail.querySelectorAll('a[href^="#"]').forEach(function (a) {
    links[decodeURIComponent(a.getAttribute("href").slice(1))] = a;
  });
  var heads = Array.prototype.filter.call(
    document.querySelectorAll(".post-content h2[id], .post-content h3[id]"),
    function (h) { return links[h.id]; }
  );
  if (!heads.length) return;
  var current = null;
  function mark() {
    // the last heading whose top has passed a line 30% down the screen
    var line = window.innerHeight * 0.3, active = heads[0];
    for (var i = 0; i < heads.length; i++) {
      if (heads[i].getBoundingClientRect().top <= line) active = heads[i]; else break;
    }
    var link = links[active.id];
    if (link === current) return;
    if (current) current.removeAttribute("aria-current");
    link.setAttribute("aria-current", "location");
    current = link;
  }
  var io = new IntersectionObserver(mark, { rootMargin: "0px 0px -70% 0px" });
  heads.forEach(function (h) { io.observe(h); });
  mark();
})();
