/* sole — 모든 화면 공통
   - 사이드바 열기/닫기 (≥1024, 상태 저장), 햄버거 드로어 (<1024)
   - 토스트, 화살표 키 그룹 이동, 아직 없는 화면 링크 안내
   다른 스크립트는 window.sole.toast / window.sole.arrowNav 를 씀 */
(function () {
  "use strict";

  var app = document.querySelector(".app");
  var toastEl = document.getElementById("toast");
  var desktopMq = window.matchMedia("(min-width: 1024px)");
  var STORE_KEY = "sole.sidebar";

  function storeGet() { try { return window.localStorage.getItem(STORE_KEY); } catch (e) { return null; } }
  function storeSet(v) { try { window.localStorage.setItem(STORE_KEY, v); } catch (e) { /* 저장 불가 — 무시 */ } }

  /* ---------- 토스트 ---------- */
  var toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.hidden = true; }, 2400);
  }

  /* ---------- 사이드바 (≥1024) ---------- */
  var toggleBtn = document.getElementById("sidebarToggle");
  function setSidebar(state, save) {
    app.dataset.sidebar = state;
    var expanded = state === "expanded";
    toggleBtn.setAttribute("aria-expanded", String(expanded));
    toggleBtn.setAttribute("aria-label", expanded ? "메뉴 접기" : "메뉴 펼치기");
    if (save) storeSet(state);
  }
  // 저장값이 없으면: 1440 이상 = 열림(Figma 기준), 그보다 좁으면 닫힘
  setSidebar(storeGet() || (window.innerWidth >= 1440 ? "expanded" : "collapsed"), false);
  toggleBtn.addEventListener("click", function () {
    setSidebar(app.dataset.sidebar === "expanded" ? "collapsed" : "expanded", true);
  });

  /* ---------- 드로어 (<1024) ---------- */
  var menuBtn = document.getElementById("mobileMenu");
  var overlay = document.getElementById("sidebarOverlay");
  var sidebar = document.getElementById("sidebar");
  function setDrawer(open) {
    app.classList.toggle("is-drawer-open", open);
    overlay.hidden = !open;
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
    if (open) { var first = sidebar.querySelector(".nav-item"); if (first) first.focus(); }
    else if (!desktopMq.matches) { menuBtn.focus(); }
  }
  menuBtn.addEventListener("click", function () { setDrawer(!app.classList.contains("is-drawer-open")); });
  overlay.addEventListener("click", function () { setDrawer(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && app.classList.contains("is-drawer-open")) setDrawer(false);
  });
  desktopMq.addEventListener("change", function (e) { if (e.matches) setDrawer(false); });

  /* ---------- 화살표 키로 그룹 안 이동 (탭·라디오 공통) ---------- */
  function arrowNav(items, onSelect) {
    items.forEach(function (el, i) {
      el.addEventListener("keydown", function (e) {
        var d = (e.key === "ArrowRight" || e.key === "ArrowDown") ? 1 : (e.key === "ArrowLeft" || e.key === "ArrowUp") ? -1 : 0;
        if (!d) return;
        e.preventDefault();
        var next = items[(i + d + items.length) % items.length];
        next.focus();
        onSelect(next);
      });
      el.addEventListener("click", function () { onSelect(el); });
    });
  }

  /* 라디오 그룹: 선택 표시 + roving tabindex. attr = "aria-checked" | "aria-selected" */
  function radioGroup(items, attr, onChange) {
    function select(el) {
      items.forEach(function (it) {
        var on = it === el;
        it.classList.toggle("is-selected", on);
        it.setAttribute(attr, String(on));
        it.tabIndex = on ? 0 : -1;
      });
      if (onChange) onChange(el);
    }
    items.forEach(function (it) { it.tabIndex = it.classList.contains("is-selected") ? 0 : -1; });
    arrowNav(items, select);
    return select;
  }

  /* ---------- 아직 없는 화면 ---------- */
  document.querySelectorAll("[data-todo]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      toast("‘" + a.dataset.todo + "’ 화면은 아직 구현 전이에요");
      if (app.classList.contains("is-drawer-open")) setDrawer(false);
    });
  });

  window.sole = { toast: toast, arrowNav: arrowNav, radioGroup: radioGroup };
})();
