/* Step links remember scroll position; back buttons return to it. */
(function () {
  "use strict";
  var KEY = "vivace:return";
  var store = window.sessionStorage;
  function get() { try { return JSON.parse(store.getItem(KEY)); } catch (e) { return null; } }
  function sameOriginRef() {
    try { return !!document.referrer && new URL(document.referrer).origin === location.origin; } catch (e) { return false; }
  }

  // ---- Sub pages: back button ----
  document.querySelectorAll("a[data-back]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      var st = get();
      if (st) { st.back = true; try { store.setItem(KEY, JSON.stringify(st)); } catch (x) {} }
      if (sameOriginRef() && history.length > 1) {
        e.preventDefault();
        history.back();
      }
      // otherwise: follow href (index.html) — index restores saved position
    });
  });

  // ---- Home: save on step link click, restore on return ----
  var isHome = !!document.getElementById("become");
  if (!isHome) return;
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";

  document.querySelectorAll("a[data-return]").forEach(function (a) {
    a.addEventListener("click", function () {
      var el = document.getElementById(a.getAttribute("data-return"));
      var top = el ? el.getBoundingClientRect().top : 0;
      try {
        store.setItem(KEY, JSON.stringify({ y: window.scrollY, id: a.getAttribute("data-return"), off: top, back: false }));
      } catch (e) {}
    });
  });

  function restore() {
    var st = get();
    if (!st) return;
    var nav = performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
    var isBack = nav && nav.type === "back_forward";
    if (!st.back && !isBack) return;
    var tries = 0;
    (function go() {
      var el = document.getElementById(st.id);
      var y = el ? el.getBoundingClientRect().top + window.scrollY - st.off : st.y;
      window.scrollTo({ top: Math.max(0, y), left: 0, behavior: "instant" });
      // lazy images may shift layout: re-apply a few times
      if (++tries < 14) setTimeout(go, 150);
    })();
    try { store.removeItem(KEY); } catch (e) {}
  }
  window.addEventListener("pageshow", restore);
}());
