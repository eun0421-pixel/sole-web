/* sole — 메인(대시보드) 화면 전용
   - 지표 탭(피로감·압박감·쓸림), 활동 타임라인 칩, 날짜 이동
   - 사이드바·드로어·토스트는 js/common.js */
(function () {
  "use strict";
  var toast = window.sole.toast;

  /* ---------- 예시 데이터 ----------
     fatigue: Figma 메인 B안 값 그대로
     pressure · friction: score는 Figma ‘최근 7일’ 그래프의 12.05 값(약 4.2 · 2.1)
                          부위 값(parts)은 Figma에 없어 임시로 넣은 예시값 — 확정 필요 */
  var METRICS = {
    fatigue:  { label: "평균 피로감", score: "5.8", parts: { ball: "7.0", arch: "3.0", heel: "6.0" } },
    pressure: { label: "평균 압박감", score: "4.2", parts: { ball: "5.0", arch: "2.0", heel: "4.0" }, example: true },
    friction: { label: "평균 쓸림",   score: "2.1", parts: { ball: "3.0", arch: "1.0", heel: "2.0" }, example: true }
  };

  /* stand: Figma 문구 그대로 / 나머지: Figma에 없어 넣은 예시 문구 */
  var ACTIVITIES = {
    move:   "<strong>출근길 이동</strong>은 걷는 시간이 짧아서 피로감이 <strong>조금만 올랐어요</strong>.",
    indoor: "<strong>실내 활동</strong> 중에는 자주 앉아 있어서 <strong>피로감이 크게 오르지 않았어요</strong>.",
    stand:  "<strong>발볼이 넓은 편</strong>이라 오래 서 있으면 체중이 발 앞쪽으로 몰려요.<br>그래서 이 시간대에 <strong>발볼 피로감이 가장 크게 올랐어요</strong>.",
    walk:   "<strong>퇴근길 걷기</strong>에서는 체중이 고르게 나뉘어 <strong>피로감이 조금 내려갔어요</strong>."
  };

  /* ---------- 지표 탭 ---------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".metric-tabs .tab-underline"));
  var panel = document.getElementById("todayScore");
  window.sole.radioGroup(tabs, "aria-selected", function (tab) {
    var m = METRICS[tab.dataset.metric];
    panel.setAttribute("aria-labelledby", tab.id);
    document.getElementById("scoreLabel").textContent = m.label;
    document.getElementById("scoreValue").textContent = m.score;
    document.querySelectorAll(".foot-stage__value").forEach(function (el) { el.textContent = m.parts[el.dataset.part]; });
    if (m.example) toast("압박감·쓸림 부위 수치는 예시값이에요 (Figma 시안 없음)");
  });

  /* ---------- 활동 타임라인 칩 ---------- */
  var chips = Array.prototype.slice.call(document.querySelectorAll(".activity-timeline .chip"));
  var desc = document.getElementById("activityDesc");
  window.sole.radioGroup(chips, "aria-checked", function (chip) {
    desc.innerHTML = ACTIVITIES[chip.dataset.activity];
  });

  /* ---------- 날짜 이동 ---------- */
  var BASE = new Date(2026, 11, 5);                 // 시안 날짜 2026.12.05 (예시 데이터 기준일)
  var current = new Date(BASE);
  var dateEl = document.getElementById("dateValue");
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function renderDate() {
    var y = current.getFullYear(), m = pad(current.getMonth() + 1), d = pad(current.getDate());
    dateEl.textContent = y + "." + m + "." + d;
    dateEl.setAttribute("datetime", y + "-" + m + "-" + d);
  }
  function moveDate(days) {
    if (days > 0 && current >= BASE) { toast("2026.12.05 이후 기록은 아직 없어요"); return; }  // 기준일 이후로는 이동하지 않음 (제안)
    current.setDate(current.getDate() + days);
    renderDate();
    if (current < BASE) toast("예시 데이터는 2026.12.05 하루만 있어요");
  }
  document.getElementById("datePrev").addEventListener("click", function () { moveDate(-1); });
  document.getElementById("dateNext").addEventListener("click", function () { moveDate(1); });
  renderDate();
})();
