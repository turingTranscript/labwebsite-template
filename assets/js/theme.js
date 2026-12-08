/* Light/dark toggle, colour-scheme picker and mobile menu. No dependencies. */
(function () {
  var d = document.documentElement;
  // Storage namespace set by the head script (keeps several labs on one domain separate)
  var ns = d.getAttribute("data-ns") || "lab:";
  function get(k) { try { return localStorage.getItem(ns + k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(ns + k, v); } catch (e) {} }

  /* ---- Light / dark ---- */
  var modeBtn = document.getElementById("mode-toggle");
  function labelMode() {
    if (!modeBtn) return;
    var dark = d.getAttribute("data-mode") === "dark";
    modeBtn.setAttribute("aria-pressed", dark ? "true" : "false");
    modeBtn.title = dark ? "Switch to light mode" : "Switch to dark mode";
  }
  if (modeBtn) {
    modeBtn.addEventListener("click", function () {
      var next = d.getAttribute("data-mode") === "dark" ? "light" : "dark";
      d.setAttribute("data-mode", next);
      set("mode", next);
      labelMode();
    });
    labelMode();
  }
  // Follow the system setting until the visitor picks a mode themselves
  if (window.matchMedia) {
    var mq = matchMedia("(prefers-color-scheme: dark)");
    var follow = function (e) {
      if (!get("mode") && d.dataset.defaultMode === "auto") {
        d.setAttribute("data-mode", e.matches ? "dark" : "light");
        labelMode();
      }
    };
    if (mq.addEventListener) mq.addEventListener("change", follow);
  }

  /* ---- Colour scheme picker ---- */
  var palBtn = document.getElementById("palette-btn");
  var palMenu = document.getElementById("palette-menu");
  if (palBtn && palMenu) {
    var options = palMenu.querySelectorAll(".palette-option");
    var mark = function () {
      var cur = d.getAttribute("data-palette");
      Array.prototype.forEach.call(options, function (o) {
        o.setAttribute("aria-checked", o.getAttribute("data-palette-id") === cur ? "true" : "false");
      });
    };
    var open = function (yes) {
      palMenu.hidden = !yes;
      palBtn.setAttribute("aria-expanded", yes ? "true" : "false");
    };
    palBtn.addEventListener("click", function (e) { e.stopPropagation(); open(palMenu.hidden); });
    Array.prototype.forEach.call(options, function (o) {
      o.addEventListener("click", function () {
        var id = o.getAttribute("data-palette-id");
        d.setAttribute("data-palette", id);
        set("palette", id);
        mark();
        open(false);
        palBtn.focus();
      });
    });
    document.addEventListener("click", function (e) { if (!palMenu.contains(e.target)) open(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !palMenu.hidden) { open(false); palBtn.focus(); } });
    mark();
  }

  /* ---- Mobile menu ---- */
  var navBtn = document.getElementById("nav-toggle");
  var nav = document.getElementById("site-nav");
  if (navBtn && nav) {
    navBtn.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("open");
      navBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  }
})();
