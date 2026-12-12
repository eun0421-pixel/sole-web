/* sole — 메인(대시보드) 화면 전용
   - 지표 탭(피로감·압박감·쓸림), 활동 타임라인 칩, 날짜 이동
   - 사이드바·드로어·토스트는 js/common.js */
(function () {
  "use strict";
  var toast = window.sole.toast;

  /* ---------- 예시 데이터 ----------
     fatigue: Figma 메인 B안 값 그대로
     pressure · friction: score는 Figma ‘최근 7일’ 그래프의 12.05 값(약 4.2 · 2.1)
                          부위 값(parts)은 예시값 — Figma ‘메인 B안 · 압박감/쓸림 탭 (예시값)’ 프레임과 같음 (21) */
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
  });

  /* ---------- 활동 타임라인 칩 ---------- */
  var chips = Array.prototype.slice.call(document.querySelectorAll(".activity-timeline .chip"));
  var desc = document.getElementById("activityDesc");
  window.sole.radioGroup(chips, "aria-checked", function (chip) {
    desc.innerHTML = ACTIVITIES[chip.dataset.activity];
  });

  /* ---------- 최근 7일 착화감 변화 · 기간 드롭다운 ----------
     0번(11.29–12.05) = Figma 7day 그래프 값을 그대로 옮긴 것, 1~3번 = 예시값(제안).
     좌표: Figma 차트 623 × 175 — 0점 y 150, 10점 y 6, 날짜 x = 6.18% + 15.195% 간격 */
  var WEEKS = [
    { end: [12, 5],  fatigue: [3.2, 4.1, 2.8, 5.1, 4.8, 4.6, 5.8], pressure: [2.3, 3.2, 2.6, 3.8, 3.1, 3.7, 4.2], friction: [1.0, 1.8, 1.5, 2.3, 1.8, 2.0, 2.1] },
    { end: [11, 28], fatigue: [2.9, 3.6, 4.2, 3.3, 4.5, 3.9, 3.4], pressure: [2.1, 2.7, 3.3, 2.6, 3.4, 3.0, 2.8], friction: [0.8, 1.2, 1.9, 1.4, 2.0, 1.6, 1.3] },
    { end: [11, 21], fatigue: [3.8, 3.1, 2.7, 3.5, 4.0, 3.2, 2.9], pressure: [2.9, 2.4, 2.0, 2.7, 3.1, 2.5, 2.2], friction: [1.5, 1.1, 0.9, 1.4, 1.7, 1.2, 1.0] },
    { end: [11, 14], fatigue: [2.4, 2.9, 3.3, 2.6, 3.0, 3.6, 3.1], pressure: [1.8, 2.2, 2.6, 2.0, 2.4, 2.8, 2.5], friction: [0.6, 0.9, 1.2, 0.8, 1.1, 1.4, 1.2] }
  ];
  var SERIES = [["friction", "var(--color-chart-metric-friction)", "쓸림"], ["pressure", "var(--color-chart-metric-pressure)", "압박감"], ["fatigue", "var(--color-chart-metric-fatigue)", "피로감"]];
  var weekSelect = document.getElementById("weekRange");
  var weekLines = document.getElementById("weekLines");
  var weekChart = document.getElementById("weekChart");
  var weekX = weekChart.querySelectorAll(".c7-x");
  function wx(i) { return (6.18 + i * 15.195) / 100 * 623; }
  function wy(v) { return 150 - v * 14.4; }
  function weekDays(w) {
    var end = new Date(2026, w.end[0] - 1, w.end[1]), out = [];
    for (var i = 6; i >= 0; i--) { var d = new Date(end); d.setDate(end.getDate() - i); out.push(d); }
    return out;
  }
  function renderWeek(k) {
    var w = WEEKS[k], days = weekDays(w), svg = "";
    SERIES.forEach(function (s) {
      var vals = w[s[0]];
      svg += '<polyline fill="none" stroke="' + s[1] + '" stroke-width="2.3" points="' +
             vals.map(function (v, i) { return wx(i).toFixed(1) + "," + wy(v).toFixed(1); }).join(" ") + '"/>';
      vals.forEach(function (v, i) {
        svg += '<circle cx="' + wx(i).toFixed(1) + '" cy="' + wy(v).toFixed(1) + '" r="4" fill="' + s[1] + '" stroke="var(--color-neutral-200)"/>';
      });
    });
    weekLines.innerHTML = svg;
    days.forEach(function (d, i) { weekX[i].textContent = pad(d.getMonth() + 1) + "." + pad(d.getDate()); });
    var f = w.fatigue, first = days[0], last = days[6];
    weekChart.setAttribute("aria-label", (first.getMonth() + 1) + "월 " + first.getDate() + "일부터 " + (last.getMonth() + 1) + "월 " + last.getDate() +
      "일까지 피로감 " + f[0].toFixed(1) + "에서 " + f[6].toFixed(1) + ", 압박감 " + w.pressure[6].toFixed(1) + ", 쓸림 " + w.friction[6].toFixed(1) + (k ? " (예시값)" : ""));
  }
  weekSelect.addEventListener("change", function () { renderWeek(+weekSelect.value); });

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
  renderWeek(0);
})();
