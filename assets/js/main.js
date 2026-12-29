/* Bajaj IVF — interactions (vanilla, no dependencies) */
(function () {
  "use strict";

  /* sticky header state */
  var header = document.querySelector(".site-header");
  var backTop = document.querySelector(".back-top");
  function onScroll() {
    var y = window.scrollY || 0;
    if (header) header.classList.toggle("scrolled", y > 8);
    if (backTop) backTop.classList.toggle("show", y > 640);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (backTop) {
    backTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* mobile menu */
  var toggle = document.querySelector(".menu-toggle");
  var menu = document.querySelector(".mobile-menu");
  function closeMenu() { if (menu) { menu.classList.remove("open"); document.body.style.overflow = ""; } }
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      menu.classList.add("open");
      document.body.style.overflow = "hidden";
    });
    menu.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", closeMenu); });
    var mc = menu.querySelector(".mobile-close");
    if (mc) mc.addEventListener("click", closeMenu);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });
  }

  /* reveal on scroll */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* animated counters */
  var counters = document.querySelectorAll("[data-count]");
  if (counters.length && "IntersectionObserver" in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        cio.unobserve(en.target);
        var el = en.target;
        var target = parseFloat(el.getAttribute("data-count"));
        var suffix = el.getAttribute("data-suffix") || "";
        var dur = 1600, start = null;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          el.textContent = target + suffix; return;
        }
        function step(ts) {
          if (!start) start = ts;
          var p = Math.min((ts - start) / dur, 1);
          var eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(target * eased) + suffix;
          if (p < 1) requestAnimationFrame(step);
          else { var st = el.closest(".stat"); if (st) st.setAttribute("data-counted", "1"); }
        }
        requestAnimationFrame(step);
      });
    }, { threshold: 0.5 });
    counters.forEach(function (c) { cio.observe(c); });
  }

  /* ECG draw when visible */
  var ecgs = document.querySelectorAll(".ecg");
  if (ecgs.length && "IntersectionObserver" in window) {
    var eio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("play"); eio.unobserve(en.target); }
      });
    }, { threshold: 0.4 });
    ecgs.forEach(function (e) { eio.observe(e); });
  } else {
    ecgs.forEach(function (e) { e.classList.add("play"); });
  }

  /* testimonial slider */
  var shell = document.querySelector(".review-shell");
  if (shell) {
    var track = shell.querySelector(".review-track");
    var slides = track.children;
    var prev = document.querySelector("[data-review-prev]");
    var next = document.querySelector("[data-review-next]");
    var nav = document.querySelector("[data-review-nav]");
    var dotsBox = document.querySelector("[data-review-dots]");
    var i = 0, dots = [], auto = null;
    if (slides.length > 1) {
      if (nav) nav.hidden = false;
      if (dotsBox) {
        dotsBox.hidden = false;
        for (var d = 0; d < slides.length; d++) {
          (function (idx) {
            var b = document.createElement("button");
            b.type = "button";
            b.setAttribute("aria-label", "Go to review " + (idx + 1));
            b.addEventListener("click", function () { go(idx); restart(); });
            dotsBox.appendChild(b);
            dots.push(b);
          })(d);
        }
      }
    }
    function fit() {
      track.style.height = slides[i].offsetHeight + "px";
    }
    function go(n) {
      i = (n + slides.length) % slides.length;
      track.style.transform = "translateX(-" + (i * 100) + "%)";
      track.style.height = slides[i].offsetHeight + "px";
      dots.forEach(function (b, idx) { b.classList.toggle("active", idx === i); });
    }
    function restart() {
      if (auto) clearInterval(auto);
      if (slides.length > 1) auto = setInterval(function () { go(i + 1); }, 6500);
    }
    if (prev) prev.addEventListener("click", function () { go(i - 1); restart(); });
    if (next) next.addEventListener("click", function () { go(i + 1); restart(); });
    shell.addEventListener("pointerdown", function () { if (auto) clearInterval(auto); });
    window.addEventListener("resize", fit);
    if (document.fonts && document.fonts.ready) { document.fonts.ready.then(fit); }
    window.addEventListener("load", fit);
    go(0);
    restart();
  }

  /* live Google rating feed */
  if (window.fetch) {
    fetch("google-rating.php", { cache: "no-store" })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (!d || !d.count) return;
        document.querySelectorAll("[data-g-count]").forEach(function (el) { el.textContent = d.count; });
        if (d.rating) {
          document.querySelectorAll("[data-g-rating]").forEach(function (el) { el.textContent = d.rating; });
        }
        document.querySelectorAll("[data-g-stat]").forEach(function (el) {
          el.setAttribute("data-count", d.count);
          var done = el.closest(".stat");
          if (done && done.getAttribute("data-counted") === "1") el.textContent = d.count;
        });
      })
      .catch(function () { /* keep static values */ });
  }

  /* footer year */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
