/* 수연이네 PWA: service worker 등록 + 홈 화면 추가 안내 배너 */
(function () {
  "use strict";
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("/sw.js").catch(function () {});
    });
  }

  var KEY = "suyenini-pwa-banner-dismissed";
  var THREE_DAYS = 3*24*60*60*1000;
  try { var _d = +localStorage.getItem(KEY); if (_d && (Date.now() - _d) < THREE_DAYS) return; } catch (e) {}
  // 이미 앱으로 실행 중이면 안내하지 않음
  if (window.matchMedia("(display-mode: standalone)").matches || navigator.standalone) return;

  var lang = (document.documentElement.lang || "ko").slice(0, 2);
  var T = {
    ko: { msg: "홈 화면에 추가하면 앱처럼 바로 열려요", btn: "추가하기",
          ios: "공유 버튼을 누르고 ‘홈 화면에 추가’를 선택하세요",
          etc: "브라우저 메뉴에서 ‘홈 화면에 추가’를 선택하세요" },
    en: { msg: "Add to your home screen to open like an app", btn: "Add",
          ios: "Tap Share, then ‘Add to Home Screen’",
          etc: "Choose ‘Add to Home Screen’ in your browser menu" },
    ja: { msg: "ホーム画面に追加するとアプリのように開けます", btn: "追加",
          ios: "共有ボタンから「ホーム画面に追加」を選んでください",
          etc: "ブラウザのメニューから「ホーム画面に追加」を選んでください" }
  }[lang] || null;
  if (!T) T = { msg: "Add to your home screen to open like an app", btn: "Add",
                ios: "Tap Share, then ‘Add to Home Screen’",
                etc: "Choose ‘Add to Home Screen’ in your browser menu" };

  var deferred = null;
  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    deferred = e;
    show();
  });
  window.addEventListener("appinstalled", function () {
    dismiss();
    track("pwa_installed");
  });

  function track(name) {
    try { if (window.umami) umami.track(name, { lang: lang }); } catch (e) {}
  }
  function detailOpen() {
    if (document.getElementById("detail")) return true;
    var cm = document.getElementById("calModal");
    return !!(cm && cm.classList.contains("on"));
  }
  function syncBanner() {
    var el = document.getElementById("pwa-banner");
    if (el) el.style.display = detailOpen() ? "none" : "";
  }
  try {
    new MutationObserver(function () { syncBanner(); }).observe(document.body, { childList: true, subtree: true });
  } catch (e) {}
  function dismiss() {
    try { localStorage.setItem(KEY, String(Date.now())); } catch (e) {}
    var el = document.getElementById("pwa-banner");
    if (el) el.remove();
    document.body.style.paddingBottom = "";
  }

  var shown = false;
  function show() {
    if (shown || document.getElementById("pwa-banner")) return;
    if (detailOpen()) { setTimeout(show, 1000); return; }
    shown = true;
    var isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
    var bar = document.createElement("div");
    bar.id = "pwa-banner";
    bar.setAttribute("role", "region");
    bar.style.cssText = "position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));" +
      "z-index:9999;display:flex;align-items:center;gap:10px;background:#c2410c;color:#fff;" +
      "border-radius:16px;padding:12px 14px;box-shadow:0 10px 28px rgba(0,0,0,.28);" +
      "font:500 14.5px/1.45 'Noto Sans KR',system-ui,-apple-system,sans-serif;max-width:560px;margin:0 auto";
    var img = document.createElement("img");
    img.src = "/icon-192.png"; img.alt = "";
    img.style.cssText = "width:40px;height:40px;border-radius:10px;flex:none";
    var txt = document.createElement("div");
    txt.style.cssText = "flex:1;min-width:0";
    txt.textContent = T.msg;
    var sub = document.createElement("div");
    sub.style.cssText = "font-size:12.5px;opacity:.88;font-weight:400";
    sub.textContent = isIOS ? T.ios : (deferred ? "" : T.etc);
    if (sub.textContent) txt.appendChild(sub);
    bar.appendChild(img); bar.appendChild(txt);
    if (deferred && !isIOS) {
      var btn = document.createElement("button");
      btn.textContent = T.btn;
      btn.style.cssText = "flex:none;background:#fff;color:#9a3412;border:0;border-radius:999px;" +
        "padding:8px 14px;font:700 14px 'Noto Sans KR',system-ui,sans-serif;cursor:pointer";
      btn.addEventListener("click", function () {
        track("pwa_install_click");
        deferred.prompt();
        deferred.userChoice.then(function (c) {
          if (c && c.outcome === "accepted") dismiss();
          deferred = null;
        }).catch(function () {});
      });
      bar.appendChild(btn);
    }
    var x = document.createElement("button");
    x.textContent = "✕";
    x.setAttribute("aria-label", "close");
    x.style.cssText = "flex:none;background:transparent;color:#fff;border:0;font-size:16px;" +
      "padding:6px;cursor:pointer;opacity:.85";
    x.addEventListener("click", function () { track("pwa_banner_dismiss"); dismiss(); });
    bar.appendChild(x);
    document.body.appendChild(bar);
    // 배너가 아래 내용을 가리지 않도록 본문 아래 여백을 확보한다
    document.body.style.paddingBottom = "100px";
    track("pwa_banner_show");
    syncBanner();
  }

  // 설치 프롬프트가 없는 브라우저(iOS 등)에서도 안내가 보이도록 잠시 뒤 표시
  setTimeout(show, 1800);
})();
