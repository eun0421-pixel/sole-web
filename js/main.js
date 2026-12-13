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
  /* 오른발(21-10): 왼발보다 낮은 예시값 — Figma ‘메인 · 왼발 · 오른발 선택 (시안) · 오른발’ 피로감 값과 같음 */
  var METRICS_BY_SIDE = {
    left: {
      fatigue:  { label: "평균 피로감", score: "5.8", parts: { ball: "7.0", arch: "3.0", heel: "6.0" } },
      pressure: { label: "평균 압박감", score: "4.2", parts: { ball: "5.0", arch: "2.0", heel: "4.0" }, example: true },
      friction: { label: "평균 쓸림",   score: "2.1", parts: { ball: "3.0", arch: "1.0", heel: "2.0" }, example: true }
    },
    right: {
      fatigue:  { label: "평균 피로감", score: "4.9", parts: { ball: "5.8", arch: "2.4", heel: "5.0" }, example: true },
      pressure: { label: "평균 압박감", score: "3.6", parts: { ball: "4.2", arch: "1.6", heel: "3.3" }, example: true },
      friction: { label: "평균 쓸림",   score: "1.7", parts: { ball: "2.4", arch: "0.8", heel: "1.6" }, example: true }
    }
  };
  var side = "left", metric = "fatigue";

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
  var footStage = document.getElementById("footStage");
  var footHeatmap = document.getElementById("footHeatmap");
  function renderScore() {
    var m = METRICS_BY_SIDE[side][metric];
    document.getElementById("scoreLabel").textContent = m.label;
    document.getElementById("scoreValue").textContent = m.score;
    document.querySelectorAll(".foot-stage__value").forEach(function (el) { el.textContent = m.parts[el.dataset.part]; });
  }
  window.sole.radioGroup(tabs, "aria-selected", function (tab) {
    metric = tab.dataset.metric;
    panel.setAttribute("aria-labelledby", tab.id);
    renderScore();
  });

  /* ---------- 왼발 · 오른발 ---------- */
  var sideBtns = Array.prototype.slice.call(document.querySelectorAll(".hero-controls .side-option"));
  window.sole.radioGroup(sideBtns, "aria-checked", function (btn) {
    side = btn.dataset.side;
    var right = side === "right";
    footStage.dataset.side = side;
    footStage.setAttribute("aria-label", (right ? "오른발" : "왼발") + " 부위별 수치");
    footHeatmap.src = right ? "assets/img/foot-heatmap-soft.svg?v=21-10" : "assets/img/foot-heatmap.svg?v=21-10";
    footHeatmap.alt = (right ? "오른발" : "왼발") + " 발바닥 히트맵: 발볼과 뒤꿈치가 " + (right ? "왼발보다 옅게" : "진하게") + " 표시됨";
    renderScore();
  });

  /* ---------- 활동 타임라인 칩 ---------- */
  var chips = Array.prototype.slice.call(document.querySelectorAll(".activity-timeline .chip"));
  var desc = document.getElementById("activityDesc");
  var selectChip = window.sole.radioGroup(chips, "aria-checked", function (chip) {
    desc.innerHTML = ACTIVITIES[chip.dataset.activity];
    if (!syncing) setHour(ACT_HOUR[chip.dataset.activity], true);   // 칩을 고르면 그 활동 시간으로 표시 지점 이동
  });

  /* ---------- 시간대별 착화감 변화 · 시간 고르기 (21-3) ----------
     그래프를 누르거나(끌기 가능) 좌우 화살표 → 가장 가까운 정시로 표시 지점 이동,
     그 시간의 피로감 · 활동을 보여 주고 활동 칩도 함께 바뀜.
     값: Figma 선(2시간 간격)에서 읽은 값 — 14시 5.8은 Figma 그대로, 홀수 시는 앞뒤 사이 값.
     활동 시간대: Figma에 없어 넣은 예시(제안) — 칩 문구 순서(출근 이동 → 실내 → 오래 서 있기 → 퇴근 걷기)에 맞춤 */
  var HOUR_VALS = { 8: 1.4, 10: 2.2, 12: 3.1, 14: 5.8, 16: 7.5, 18: 6.5 };
  var HOUR_Y = { 8: 111.6, 10: 97.6, 12: 79.6, 14: 31.6, 16: 1.6, 18: 19.6 };   // Figma 선 좌표 (위 28.4 더함)
  var SCHEDULE = [
    { from: 8,  to: 9,  act: "move",   name: "이동" },
    { from: 9,  to: 12, act: "indoor", name: "실내 활동" },
    { from: 12, to: 16, act: "stand",  name: "오래 서있기" },
    { from: 16, to: 18, act: "walk",   name: "걷기" }
  ];
  var ACT_HOUR = { move: 8, indoor: 10, stand: 14, walk: 17 };
  var hourChart = document.getElementById("hourChart");
  var syncing = false, hourNow = 14;
  function lerpHour(table, h) {
    if (table[h] != null) return table[h];
    return (table[h - 1] + table[h + 1]) / 2;
  }
  function hx(h) { return 3.81 + ((h - 8) / 2 * 63.8 + 0.32) / 319.714 * 92.4; }   // % (Figma 선 x)
  function slotOf(h) {
    for (var i = 0; i < SCHEDULE.length; i++) if (h > SCHEDULE[i].from && h <= SCHEDULE[i].to) return SCHEDULE[i];
    return SCHEDULE[0];   // 8시 = 이동 시작 (정시 값은 그 앞 시간대 활동의 결과로 봄 — 16시 = 오래 서있기 끝)
  }
  function setHour(h, fromChip) {
    h = Math.max(8, Math.min(18, h));
    hourNow = h;
    var v = lerpHour(HOUR_VALS, h), x = hx(h), y = (28.4 + lerpHour(HOUR_Y, h)) / 191 * 100;
    var slot = slotOf(h), hh = (h < 10 ? "0" : "") + h;
    document.getElementById("hourMarker").style.left = "calc(" + x.toFixed(2) + "% - .75px)";
    ["hourPoint", "hourTip"].forEach(function (id) {
      var el = document.getElementById(id); el.style.left = x.toFixed(2) + "%"; el.style.top = y.toFixed(2) + "%";
    });
    var band = document.getElementById("hourBand");
    band.style.left = hx(slot.from).toFixed(2) + "%";
    band.style.width = (hx(slot.to) - hx(slot.from)).toFixed(2) + "%";
    document.getElementById("hourTip").textContent = h + "시 · " + slot.name;
    document.getElementById("hourLabel").textContent = hh + ":00 체감 피로감";
    document.getElementById("hourScore").textContent = v.toFixed(1);
    hourChart.setAttribute("aria-valuenow", h);
    hourChart.setAttribute("aria-valuetext", h + "시 · " + slot.name + " · 피로감 " + v.toFixed(1));
    if (!fromChip) {
      var chip = chips.filter(function (c) { return c.dataset.activity === slot.act; })[0];
      if (chip && chip.getAttribute("aria-checked") !== "true") { syncing = true; selectChip(chip); syncing = false; }
    }
  }
  function hourFromPointer(e) {
    var r = hourChart.getBoundingClientRect(), pct = (e.clientX - r.left) / r.width * 100;
    var best = 8, d = 1e9;
    for (var h = 8; h <= 18; h++) { var dd = Math.abs(hx(h) - pct); if (dd < d) { d = dd; best = h; } }
    return best;
  }
  var dragging = false;
  hourChart.addEventListener("pointerdown", function (e) {
    dragging = true;
    try { hourChart.setPointerCapture(e.pointerId); } catch (err) {}   // 그래프 밖으로 끌어도 계속 따라감
    setHour(hourFromPointer(e));
  });
  hourChart.addEventListener("click", function (e) { var h = hourFromPointer(e); if (h !== hourNow) setHour(h); });   // 포인터 이벤트가 없는 환경 대비
  hourChart.addEventListener("pointermove", function (e) { if (dragging || e.pointerType === "mouse") { var h = hourFromPointer(e); if (h !== hourNow) setHour(h); } });
  window.addEventListener("pointerup", function () { dragging = false; });
  window.addEventListener("pointercancel", function () { dragging = false; });
  hourChart.addEventListener("keydown", function (e) {
    var k = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[e.key];
    if (k) { e.preventDefault(); setHour(hourNow + k); }
    else if (e.key === "Home") { e.preventDefault(); setHour(8); }
    else if (e.key === "End") { e.preventDefault(); setHour(18); }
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
  setHour(14, true);
})();
