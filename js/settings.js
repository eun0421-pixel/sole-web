/* sole — 설정
   - 토글·Select·Option 은 바꾸는 즉시 적용(localStorage "sole.settings"), 저장 실패 시 이전 값으로 되돌리고 행 안내(상태 예시 300:6626)
   - 토글이 꺼지면 같은 행의 하위 설정(Select·주기 버튼)은 흐리게 + 비활성
   - 전체 기록 초기화는 확인 대화상자 → 이 브라우저에 저장된 시연 값(sole.*, 사이드바 상태 제외)을 지움 */
(function () {
  "use strict";

  var sole = window.sole;
  var KEY = "sole.settings";
  var FAIL_MSG = "변경하지 못했어요. 잠시 후 다시 시도해 주세요.";
  var LAST_CHECK = new Date(2026, 10, 30);   // 최근 밑창 점검 11월 30일 (DESIGN 9-3)

  var toggles = Array.prototype.slice.call(document.querySelectorAll(".toggle[data-key]"));
  var selects = Array.prototype.slice.call(document.querySelectorAll("select[data-key]"));
  var multis = Array.prototype.slice.call(document.querySelectorAll("[data-multi]"));
  var weekBtns = Array.prototype.slice.call(document.querySelectorAll("[data-weeks]"));
  var nextCheck = document.getElementById("nextCheck");

  /* ---------- 저장 ---------- */
  function load() {
    try { return JSON.parse(window.localStorage.getItem(KEY)) || {}; } catch (e) { return {}; }
  }
  var state = load();
  var defaults = snapshot();   // HTML 에 적힌 값 = Figma 기본값

  function snapshot() {
    var s = {};
    toggles.forEach(function (t) { s[t.dataset.key] = t.getAttribute("aria-checked") === "true"; });
    selects.forEach(function (sel) { s[sel.dataset.key] = sel.value; });
    multis.forEach(function (b) {
      var k = b.dataset.multi;
      s[k] = s[k] || [];
      if (b.getAttribute("aria-pressed") === "true") s[k].push(b.dataset.value);
    });
    var w = weekBtns.filter(function (b) { return b.classList.contains("is-selected"); })[0];
    s.soleCycle = w ? w.dataset.weeks : "2";
    return s;
  }

  // 저장 성공 여부를 돌려줌. 실패하면 호출한 쪽이 이전 값으로 되돌림
  function persist() {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(snapshot()));
      return true;
    } catch (e) { return false; }
  }

  function rowOf(el) { return el.closest(".setting"); }
  function showError(row, on) {
    var label = row.querySelector(".setting__label");
    var err = label.querySelector(".setting__error");
    if (on && !err) {
      err = document.createElement("span");
      err.className = "setting__error";
      err.setAttribute("role", "alert");
      err.textContent = FAIL_MSG;
      label.appendChild(err);
    } else if (!on && err) { err.remove(); }
  }
  function commit(el, revert, msg) {
    var row = rowOf(el);
    if (persist()) { showError(row, false); sole.toast(msg); return true; }
    revert(); showError(row, true); return false;
  }

  function nameOf(el) { return rowOf(el).querySelector(".setting__name").textContent; }

  /* 조사: 마지막 한글 글자의 받침으로 을/를, 으로/로 고름 (괄호 부분은 빼고 봄) */
  function finalOf(word) {
    var w = word.replace(/[’']+$/, "").replace(/\s*\([^)]*\)\s*$/, "");
    var c = w.charCodeAt(w.length - 1) - 0xAC00;
    if (c < 0 || c > 11171) return -1;           // 한글 아님
    return c % 28;                                // 0 = 받침 없음, 8 = ㄹ
  }
  function obj(word) { return word + (finalOf(word) > 0 ? "을" : "를"); }
  function toward(word) { var f = finalOf(word); return word + (f > 0 && f !== 8 ? "으로" : "로"); }

  /* ---------- 토글 ---------- */
  function setToggle(t, on) {
    t.setAttribute("aria-checked", String(on));
    // 같은 행의 하위 설정 잠금
    rowOf(t).querySelectorAll(".setting__control select, .segmented .side-option").forEach(function (c) { c.disabled = !on; });
    var seg = rowOf(t).querySelector(".segmented");
    if (seg) syncWeekTabindex();
  }
  toggles.forEach(function (t) {
    t.addEventListener("click", function () {
      var was = t.getAttribute("aria-checked") === "true";
      setToggle(t, !was);
      commit(t, function () { setToggle(t, was); }, obj("‘" + nameOf(t) + "’") + " " + (was ? "껐어요" : "켰어요"));
    });
  });

  /* ---------- Select Small ---------- */
  selects.forEach(function (sel) {
    var prev = sel.value;
    sel.addEventListener("focus", function () { prev = sel.value; });
    sel.addEventListener("change", function () {
      var old = prev;
      prev = sel.value;
      commit(sel, function () { sel.value = old; prev = old; },
        obj("‘" + nameOf(sel) + "’") + " " + toward("‘" + sel.value + "’") + " 바꿨어요");
    });
  });

  /* ---------- Option Text 여러 개 선택 ---------- */
  function setPressed(b, on) {
    b.setAttribute("aria-pressed", String(on));
    b.classList.toggle("is-selected", on);
  }
  multis.forEach(function (b) {
    b.addEventListener("click", function () {
      var was = b.getAttribute("aria-pressed") === "true";
      setPressed(b, !was);
      commit(b, function () { setPressed(b, was); },
        "‘" + b.textContent + "’ " + (was ? "기록을 뺐어요" : "기록을 추가했어요"));
    });
  });

  /* ---------- 밑창 점검 주기 (1주 · 2주 · 4주 · 직접) ---------- */
  function formatDate(d) { return (d.getMonth() + 1) + "월 " + d.getDate() + "일"; }
  function updateNextCheck(weeks) {
    if (weeks === "custom") { nextCheck.textContent = "다음 점검 직접 설정"; return; }
    var d = new Date(LAST_CHECK.getTime());
    d.setDate(d.getDate() + Number(weeks) * 7);
    nextCheck.textContent = "다음 점검 " + formatDate(d);
  }
  function syncWeekTabindex() {
    weekBtns.forEach(function (b) { b.tabIndex = b.classList.contains("is-selected") && !b.disabled ? 0 : -1; });
  }
  var applyingWeek = false;
  var selectWeek = sole.radioGroup(weekBtns, "aria-checked", function (el) {
    updateNextCheck(el.dataset.weeks);
    if (applyingWeek) return;
    var before = state.soleCycle || "2";
    if (el.dataset.weeks === before) return;
    var ok = commit(el, function () {
      applyingWeek = true;
      selectWeek(weekBtns.filter(function (b) { return b.dataset.weeks === before; })[0]);
      applyingWeek = false;
    }, el.dataset.weeks === "custom"
      ? "직접 주기 입력 화면은 시안이 없어 다음 점검일은 비워 둬요"
      : "밑창 점검을 " + el.textContent + "마다 알려 드릴게요");
    if (ok) state.soleCycle = el.dataset.weeks;
  });
  weekBtns.forEach(function (b) {
    b.addEventListener("keydown", function (e) { if (b.disabled) e.stopImmediatePropagation(); }, true);
  });

  /* ---------- 저장값 적용 ---------- */
  function apply(s) {
    toggles.forEach(function (t) {
      var v = s[t.dataset.key];
      setToggle(t, typeof v === "boolean" ? v : t.getAttribute("aria-checked") === "true");  // 처음에도 하위 설정 잠금 맞춤
    });
    selects.forEach(function (sel) {
      var v = s[sel.dataset.key];
      if (v && Array.prototype.some.call(sel.options, function (o) { return o.value === v; })) sel.value = v;
    });
    multis.forEach(function (b) {
      var list = s[b.dataset.multi];
      if (Array.isArray(list)) setPressed(b, list.indexOf(b.dataset.value) !== -1);
    });
    var w = weekBtns.filter(function (b) { return b.dataset.weeks === s.soleCycle; })[0];
    if (w) { applyingWeek = true; selectWeek(w); applyingWeek = false; }
    state.soleCycle = s.soleCycle || "2";
    syncWeekTabindex();
  }
  apply(state);

  /* ---------- 상세 화면 링크 · 기기 · 로그아웃 (시안 없음) ---------- */
  document.querySelectorAll("[data-detail]").forEach(function (b) {
    b.addEventListener("click", function () { sole.toast("‘" + b.dataset.detail + "’ 상세 화면은 아직 시안이 없어요"); });
  });
  document.getElementById("deviceManage").addEventListener("click", function () {
    sole.toast("기기 연결 관리 화면은 아직 시안이 없어요");
  });
  document.getElementById("logoutBtn").addEventListener("click", function () {
    sole.toast("로그아웃은 계정 기능이 연결되면 동작해요");
  });

  /* ---------- 전체 기록 초기화 (위험 동작 → 확인) ---------- */
  var dialog = document.getElementById("resetDialog");
  var resetBtn = document.getElementById("resetBtn");
  resetBtn.addEventListener("click", function () { dialog.showModal(); });
  dialog.addEventListener("click", function (e) { if (e.target === dialog) dialog.close("cancel"); });  // 바깥 클릭 = 취소
  dialog.addEventListener("close", function () {
    if (dialog.returnValue === "confirm") {
      try {
        Object.keys(window.localStorage).forEach(function (k) {
          if (k.indexOf("sole.") === 0 && k !== "sole.sidebar") window.localStorage.removeItem(k);
        });
      } catch (e) { /* 저장소 없음 — 지울 것 없음 */ }
      apply(defaults);
      document.querySelectorAll(".setting__error").forEach(function (el) { el.remove(); });
      sole.toast("전체 기록을 초기화했어요 · 이 브라우저에 저장된 시연 값을 지웠어요");
    }
    dialog.returnValue = "";
    resetBtn.focus();
  });
})();
