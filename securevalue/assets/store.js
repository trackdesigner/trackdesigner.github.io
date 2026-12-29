// App Store 앱 ID. 모든 페이지의 다운로드 버튼이 이 값을 씁니다.
// 비워 두면 버튼이 '출시 준비 중'으로 바뀝니다.
var APP_STORE_ID = "6807023981";

var APP_STORE_URL = APP_STORE_ID ? "https://apps.apple.com/app/id" + APP_STORE_ID : "";
document.documentElement.setAttribute("data-released", APP_STORE_URL ? "yes" : "no");
document.addEventListener("DOMContentLoaded", function () {
  if (!APP_STORE_URL) return;
  document.querySelectorAll("a[data-store]").forEach(function (a) { a.href = APP_STORE_URL; });
});
