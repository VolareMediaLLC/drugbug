/* DrugBug public site: mobile menu and the Auto / Light / Dark theme control in the footer (Dec 3 2026).
   The saved choice lives in localStorage "dbsite:theme" ("light" or "dark"; absent means follow the system). */
(function () {
  var root = document.documentElement, KEY = "dbsite:theme";
  function saved() { try { var t = localStorage.getItem(KEY); return t === "light" || t === "dark" ? t : ""; } catch (e) { return ""; } }
  function effective() { var t = root.getAttribute("data-theme"); if (t) return t; return window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"; }
  function paint() {
    var s = saved();
    [].forEach.call(document.querySelectorAll("[data-theme-set]"), function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-theme-set") === (s || "auto"))); });
    var m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute("content", effective() === "dark" ? "#13111c" : "#f6f4fc");
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-theme-set]");
    if (b) {
      var v = b.getAttribute("data-theme-set");
      try { if (v === "auto") localStorage.removeItem(KEY); else localStorage.setItem(KEY, v); } catch (x) {}
      if (v === "auto") root.removeAttribute("data-theme"); else root.setAttribute("data-theme", v);
      paint(); return;
    }
    var mb = e.target.closest && e.target.closest(".menu");
    if (mb) { var h = mb.closest(".sh"), open = !h.classList.contains("open"); h.classList.toggle("open", open); mb.setAttribute("aria-expanded", String(open)); return; }
    var ml = e.target.closest && e.target.closest(".mpanel a");
    if (ml) { var hh = ml.closest(".sh"); hh.classList.remove("open"); var bb = hh.querySelector(".menu"); if (bb) bb.setAttribute("aria-expanded", "false"); }
  });
  try { matchMedia("(prefers-color-scheme: dark)").addEventListener("change", paint); } catch (e) {}
  paint();
})();
