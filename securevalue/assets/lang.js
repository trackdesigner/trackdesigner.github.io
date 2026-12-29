// 언어 전환: ?lang=ko|en → 저장된 선택 → 브라우저 언어 순으로 결정
(function () {
  var root = document.documentElement;
  var params = new URLSearchParams(location.search);
  var saved = null;
  try { saved = localStorage.getItem("securevalue-lang"); } catch (e) {}
  var lang = params.get("lang") || saved ||
    ((navigator.language || "ko").toLowerCase().indexOf("ko") === 0 ? "ko" : "en");
  if (lang !== "ko" && lang !== "en") lang = "ko";

  function apply(l) {
    root.setAttribute("data-lang", l);
    root.setAttribute("lang", l);
    document.querySelectorAll(".lang-switch button").forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.lang === l ? "true" : "false");
    });
    var t = document.querySelector('meta[name="title-' + l + '"]');
    if (t) document.title = t.content;
  }
  apply(lang);
  document.addEventListener("DOMContentLoaded", function () {
    apply(lang);
    document.querySelectorAll(".lang-switch button").forEach(function (b) {
      b.addEventListener("click", function () {
        lang = b.dataset.lang;
        try { localStorage.setItem("securevalue-lang", lang); } catch (e) {}
        apply(lang);
      });
    });
  });
})();
