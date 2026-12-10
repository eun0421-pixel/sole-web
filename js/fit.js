/* sole — 착화감 분석 화면 전용
   - Control Panel 선택(라디오·셀렉트)과 필터 초기화
   - 시간별 감각 변화: 감각 선택 → 선 그래프 다시 그림
   - 착용 조건별 감각 비교: 신발별·지면별·착지별 탭 → 점 그래프 다시 그림
   Figma 값: 피로감(시간별), 신발별(비교). 나머지는 시안이 없어 넣은 예시값 — 확정 필요 */
(function () {
  "use strict";
  var sole = window.sole;
  var toast = sole.toast;

  /* =========================================================
     시간별 감각 변화 — 좌표는 Figma 그래프(244 × 235) 기준
     ========================================================= */
  var TREND_X = [20.45, 74.9, 129.36, 181.3, 238.27];        // 시작 · 30분 · 1h · 2h · 3h
  function trendY(v) { return 187.44 - v * 17.437; }         // 0 → 187.44, 10 → 13.07

  var TRENDS = {
    fatigue:  { name: "피로감", summary: "오래 신으면 피로감이 빨리 쌓여요", score: "6.8", delta: "+5.8",
                a: [1.0, 2.75, 4.5, 6.05, 6.75], b: [1.0, 1.75, 2.63, 3.5, 4.25] },
    pressure: { name: "압박감", summary: "시간이 지날수록 발등 압박이 커져요", example: true,
                a: [1.0, 2.2, 3.4, 4.3, 4.8], b: [1.0, 1.6, 2.3, 2.9, 3.4] },
    pain:     { name: "통증", summary: "2시간이 지나면 뒤꿈치 통증이 생겨요", example: true,
                a: [0.5, 1.0, 1.8, 2.6, 3.1], b: [0.5, 0.8, 1.2, 1.7, 2.0] },
    cushion:  { name: "쿠션감", summary: "오래 신으면 쿠션감이 줄어들어요", example: true,
                a: [8.0, 7.4, 6.6, 5.9, 5.4], b: [8.5, 8.2, 7.8, 7.4, 7.1] }
  };

  function fmt(n) { return (Math.round(n * 10) / 10).toFixed(1); }
  function points(vals) { return vals.map(function (v, i) { return TREND_X[i] + "," + trendY(v).toFixed(2); }).join(" "); }

  var trendChart = document.getElementById("trendChart");
  function renderTrend(key) {
    var t = TRENDS[key];
    var last = t.a[t.a.length - 1], diff = last - t.a[0];
    document.getElementById("trendSummary").textContent = t.summary;
    document.getElementById("trendScore").textContent = t.score || fmt(last);
    document.getElementById("trendDelta").textContent = t.delta || ((diff >= 0 ? "+" : "−") + fmt(Math.abs(diff)));
    document.getElementById("trendLineA").setAttribute("points", points(t.a));
    document.getElementById("trendLineB").setAttribute("points", points(t.b));
    trendChart.setAttribute("aria-label",
      "3시간 동안 " + t.name + " 변화. 일상 운동화 " + fmt(t.a[0]) + "에서 " + fmt(last) +
      ", 러닝화 " + fmt(t.b[0]) + "에서 " + fmt(t.b[t.b.length - 1]) + (t.example ? " (예시값)" : ""));
  }
  var trendSelect = document.getElementById("trendMetric");
  trendSelect.addEventListener("change", function () {
    renderTrend(trendSelect.value);
    if (TRENDS[trendSelect.value].example) toast(TRENDS[trendSelect.value].name + " 그래프는 예시값이에요 (Figma 시안 없음)");
  });
  renderTrend("fatigue");

  /* =========================================================
     착용 조건별 감각 비교 — 0 = 24.87%, 10 = 95.69% (폭 244/284 모두 같은 비율)
     dots: [계열 번호, 값, 크게 표시]   hl: 범위 선을 진한 색으로
     ========================================================= */
  var ROW_Y = [35.51, 73.69, 111.87, 150.05];
  var ROW_NAMES = ["쿠션감", "압박감", "피로감", "통증"];
  var SERIES_COLORS = ["var(--color-orange-800)", "var(--color-blue-700)", "var(--color-neutral-500)"];

  var COMPARE = {
    shoe: { legend: ["일상 운동화", "러닝화", "슬립온"], rows: [         // Figma 값
      { hl: true,  range: [4.2, 8.2], dots: [[2, 4.21], [0, 5.8, 1], [1, 8.2]] },
      { hl: false, range: [4.1, 7.2], dots: [[2, 4.1], [0, 6.2], [1, 7.2, 1]] },
      { hl: true,  range: [4.2, 7.1], dots: [[2, 4.21], [0, 6.82, 1], [1, 7.07]] },
      { hl: false, range: [2.8, 5.1], dots: [[2, 2.81], [1, 4.19, 1], [2, 5.07]] } ] },
    ground: { example: true, legend: ["아스팔트", "트랙", "잔디"], rows: [
      { hl: true, dots: [[0, 3.5, 1], [1, 6.0], [2, 7.5]] },
      { hl: true, dots: [[0, 5.5, 1], [1, 4.5], [2, 3.8]] },
      { hl: true, dots: [[0, 6.8, 1], [1, 5.2], [2, 4.4]] },
      { hl: true, dots: [[0, 3.9, 1], [1, 2.6], [2, 2.0]] } ] },
    landing: { example: true, legend: ["뒤꿈치", "발 중앙", "앞꿈치"], rows: [
      { hl: true, dots: [[0, 5.8, 1], [1, 6.4], [2, 5.1]] },
      { hl: true, dots: [[0, 6.2, 1], [1, 5.4], [2, 6.8]] },
      { hl: true, dots: [[0, 6.8, 1], [1, 5.6], [2, 6.1]] },
      { hl: true, dots: [[0, 4.2, 1], [1, 3.1], [2, 4.6]] } ] }
  };
  function xPct(v) { return (24.87 + v * 7.082).toFixed(2) + "%"; }

  var rowsEl = document.getElementById("compareRows");
  var legendEl = document.getElementById("compareLegend");
  var comparePanel = document.getElementById("compareChart");
  function renderCompare(key) {
    var set = COMPARE[key], html = "", desc = [];
    set.rows.forEach(function (row, r) {
      var y = ROW_Y[r] + "px";
      var vals = row.dots.map(function (d) { return d[1]; });
      var lo = row.range ? row.range[0] : Math.min.apply(null, vals);
      var hi = row.range ? row.range[1] : Math.max.apply(null, vals);
      html += '<span class="cc-label" style="top:' + y + '">' + ROW_NAMES[r] + "</span>";
      html += '<span class="cc-track" style="top:' + y + '"></span>';
      html += '<span class="cc-range" style="top:' + y + ";left:" + xPct(lo) + ";width:" + ((hi - lo) * 7.082).toFixed(2) + "%;background:" +
              (row.hl ? "var(--color-orange-800)" : "var(--color-neutral-300)") + '"></span>';
      row.dots.forEach(function (d) {
        html += '<span class="cc-dot' + (d[2] ? " cc-dot--big" : "") + '" style="top:' + y + ";left:" + xPct(d[1]) +
                ";background:" + SERIES_COLORS[d[0]] + '"></span>';
      });
      desc.push(ROW_NAMES[r] + " " + row.dots.map(function (d) { return set.legend[d[0]] + " " + fmt(d[1]); }).join(", "));
    });
    rowsEl.innerHTML = html;
    rowsEl.setAttribute("role", "img");
    rowsEl.setAttribute("aria-label", desc.join(". ") + (set.example ? " (예시값)" : ""));
    legendEl.innerHTML = set.legend.map(function (name, i) {
      return '<li style="--dot:' + SERIES_COLORS[i] + '">' + name + "</li>";
    }).join("");
  }
  var compareTabs = Array.prototype.slice.call(document.querySelectorAll(".compare-tabs .tab-sm"));
  sole.radioGroup(compareTabs, "aria-selected", function (tab) {
    comparePanel.setAttribute("aria-labelledby", tab.id);
    renderCompare(tab.dataset.set);
    if (COMPARE[tab.dataset.set].example) toast(tab.textContent + " 비교는 예시값이에요 (Figma 시안 없음)");
  });
  renderCompare("shoe");

  /* =========================================================
     Control Panel — 선택 결과 화면은 시안이 없어 표시만 바뀜
     ========================================================= */
  var noticed = false;
  function filterChanged() {
    if (noticed) return;
    noticed = true;
    toast("필터별 결과는 Figma 시안이 없어 선택 표시만 바뀌어요");
  }
  var groups = [];
  document.querySelectorAll(".control-panel [role=radiogroup]").forEach(function (g) {
    var items = Array.prototype.slice.call(g.querySelectorAll("[role=radio]"));
    groups.push({ initial: g.querySelector(".is-selected") });
    sole.radioGroup(items, "aria-checked", filterChanged);
  });
  var selects = Array.prototype.slice.call(document.querySelectorAll(".control-panel select"));
  selects.forEach(function (s) { s.addEventListener("change", filterChanged); });

  document.getElementById("filterReset").addEventListener("click", function () {
    groups.forEach(function (g) {
      g.initial.parentNode.querySelectorAll("[role=radio]").forEach(function (it) {
        var on = it === g.initial;
        it.classList.toggle("is-selected", on);
        it.setAttribute("aria-checked", String(on));
        it.tabIndex = on ? 0 : -1;
      });
    });
    selects.forEach(function (s) { s.value = s.dataset.default; });
    toast("필터를 처음 상태로 되돌렸어요");
  });
})();
