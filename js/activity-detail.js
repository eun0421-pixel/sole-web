/* sole — 부가 06 활동별 착화감 상세 분석
   활동 기록의 조회 조건(?period=…&shoe=…&activity=…&env=…)으로 같은 데이터(js/activity-data.js)를 걸러
   조회 조건 · 요약 4칸 · 활동 유형별 발생률 · 불편해지기까지 걸린 시간을 다시 계산.
   조건이 기본(최근 30일 · 전체)이면 Figma 시안(504:44275) 값과 같음.
   부위별 불편감은 기록마다 부위 값이 없어 Figma 예시 그대로 (조건을 바꾸면 ‘예시’ 표시) */
(function () {
  "use strict";

  var $ = function (id) { return document.getElementById(id); };
  var D = window.soleActivity;
  var SVGNS = "http://www.w3.org/2000/svg";

  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function pct(a, b) { var v = Math.round(a / b * 1000) / 10; return (v % 1 ? v.toFixed(1) : String(v)) + "%"; }
  function md(d) { return (d.getMonth() + 1) + "." + (d.getDate() < 10 ? "0" : "") + d.getDate(); }
  function mdPad(d) { return (d.getMonth() < 9 ? "0" : "") + md(d); }

  /* ---------- 조회 조건 ---------- */
  var p = new URLSearchParams(location.search);
  var q = { period: p.get("period") || "30", shoe: p.get("shoe") || "", activity: p.get("activity") || "", env: p.get("env") || "" };
  if (q.period === "custom") { q.from = D.parseYmd(p.get("from")); q.to = D.parseYmd(p.get("to")); if (!q.from || !q.to) q.period = "30"; }   // 21: 직접 선택
  if (["7", "30", "all", "custom"].indexOf(q.period) < 0) q.period = "30";
  var isDefault = q.period === "30" && !q.shoe && !q.activity && !q.env;
  var list = D.filter(q).slice().sort(function (a, b) { return a.date - b.date; });

  $("backLink").href = "activity.html" + (location.search || "");

  var range = list.length ? "2026." + mdPad(list[0].date) + " – " + mdPad(list[list.length - 1].date) : ({ "7": "최근 7일", "30": "최근 30일", all: "전체 기간" })[q.period];
  $("dqChips").innerHTML = [range, q.shoe || "신발 전체", q.activity || "활동 전체", q.env || "환경 전체"]
    .map(function (t) { return '<li class="meta-chip">' + esc(t) + "</li>"; }).join("");
  $("dqCount").textContent = "유효 기록 " + list.length + "회";

  /* ---------- 요약 4칸 ---------- */
  var dis = list.filter(function (a) { return a.discomfort; }).length;
  var firsts = list.filter(function (a) { return typeof a.first === "number"; });
  $("stTotal").textContent = list.length;
  $("stDis").textContent = dis;
  $("stRate").textContent = list.length ? pct(dis, list.length) : "—";
  $("stFirst").textContent = firsts.length
    ? Math.round(firsts.reduce(function (s, a) { return s + a.first; }, 0) / firsts.length) + "m" : "—";

  /* ---------- 활동 유형별 불편감 발생률 (높은 순 · 1위 주황) ---------- */
  var by = {};
  list.forEach(function (a) { var t = by[a.type] || (by[a.type] = { n: 0, k: 0 }); t.n++; if (a.discomfort) t.k++; });
  var types = Object.keys(by).sort(function (x, y) { return by[y].k / by[y].n - by[x].k / by[x].n || by[y].n - by[x].n; });
  $("rateList").innerHTML = types.length ? types.map(function (name, i) {
    var t = by[name], r = t.k / t.n, top = i === 0 && t.k > 0;
    return '<li class="rate' + (top ? " is-top" : "") + '">' +
      '<span class="rate__name">' + esc(name) + "</span>" +
      '<span class="rate__track" aria-hidden="true"><span class="rate__fill" style="--v: ' + r.toFixed(3) + '"></span></span>' +
      '<span class="rate__pct">' + pct(t.k, t.n) + "</span>" +
      '<span class="rate__count">' + t.k + "/" + t.n + "회</span></li>";
  }).join("") : '<li class="detail-empty">조건에 맞는 기록이 없어요</li>';

  /* ---------- 불편해지기까지 걸린 시간 (Figma 차트 좌표 435 × 176 기준) ---------- */
  var pts = firsts.slice(-6);                                  // 최근 6회까지 (글자가 겹치지 않게)
  var walkOnly = pts.every(function (a) { return a.type !== D.TYPE.stand; });
  $("dtSub").textContent = (walkOnly ? "보행 기록 " : "기록 ") + pts.length + "회 · 신고 나서 처음 불편해진 때";
  var chart = $("dtChart");
  if (!pts.length) {
    $("dtValue").textContent = "—";
    $("dtNote").textContent = "처음 불편해진 시점을 남긴 기록이 없어요";
    chart.innerHTML = '<p class="detail-empty">표시할 기록이 없어요</p>';
  } else {
    var last = pts[pts.length - 1].first, diff = pts[0].first - last;
    $("dtValue").textContent = last;
    $("dtNote").textContent = pts.length < 2 ? "기록 1회" : diff > 0 ? "처음보다 " + diff + "분 빨라졌어요" : diff < 0 ? "처음보다 " + (-diff) + "분 늦어졌어요" : "처음과 같아요";
    drawChart(pts);
  }

  function el(tag, attrs, text) {
    var n = document.createElementNS(SVGNS, tag);
    Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    if (text != null) n.textContent = text;
    return n;
  }
  function drawChart(pts) {
    var vals = pts.map(function (a) { return a.first; });
    var lo = Math.floor(Math.min.apply(null, vals) / 10) * 10, hi = Math.ceil(Math.max.apply(null, vals) / 10) * 10;
    if (hi - lo < 20) { if (hi - Math.max.apply(null, vals) < 5) hi += 10; else lo = Math.max(0, lo - 10); }
    if (hi - lo < 20) hi = lo + 20;
    var mid = (hi + lo) / 2;
    // Figma: 눈금 46 · 99 · 152, 점 = 47.4 + (위 − 값) × 105.6 / 범위, x = 56 … 407
    function y(v) { return 47.4 + (hi - v) / (hi - lo) * 105.6; }
    var d0 = pts[0].date, span = (pts[pts.length - 1].date - d0) / D.DAY;
    function x(a) { return span ? 56 + (a.date - d0) / D.DAY / span * 351 : 231.5; }
    var avg = Math.round(vals.reduce(function (s, v) { return s + v; }, 0) / vals.length);

    var svg = el("svg", { viewBox: "0 0 435 176", width: 435, height: 176, role: "img", "aria-labelledby": "dtChartDesc" });
    svg.appendChild(el("desc", { id: "dtChartDesc" },
      "처음 불편해진 시점: " + pts.map(function (a) { return md(a.date) + " " + a.first + "분"; }).join(", ") + ". 평균 " + avg + "분."));
    var grid = el("g", { "class": "time-chart__grid" }), ylab = el("g", { "class": "time-chart__ylab" });
    [[hi, 46], [mid, 99], [lo, 152]].forEach(function (g) {
      grid.appendChild(el("line", { x1: 40, y1: g[1], x2: 423, y2: g[1] }));
      ylab.appendChild(el("text", { x: 32, y: g[1] + 3 }, (g[0] % 1 ? g[0].toFixed(1) : g[0]) + "분"));
    });
    svg.appendChild(grid); svg.appendChild(ylab);
    var ay = y(avg);
    svg.appendChild(el("line", { "class": "time-chart__avg", x1: 40, y1: ay, x2: 423, y2: ay }));
    svg.appendChild(el("text", { "class": "time-chart__avg-label", x: 374, y: ay - 4 }, "평균 " + avg + "분"));
    svg.appendChild(el("polyline", { "class": "time-chart__line", points: pts.map(function (a) { return x(a).toFixed(1) + "," + y(a.first).toFixed(2); }).join(" ") }));
    var dots = el("g", { "class": "time-chart__dots" }), val = el("g", { "class": "time-chart__val" }), xl = el("g", { "class": "time-chart__xlab" });
    pts.forEach(function (a, i) {
      var px = x(a), py = y(a.first);
      dots.appendChild(el("circle", { cx: px, cy: py, r: 5 }));
      // Figma: 첫 점은 아래(+19), 나머지는 위(−11)
      val.appendChild(el("text", { x: px - 12, y: i === 0 ? py + 19 : py - 11 }, a.first + "분"));
      xl.appendChild(el("text", { x: px - 13, y: 170 }, md(a.date)));
    });
    svg.appendChild(dots); svg.appendChild(val); svg.appendChild(xl);
    chart.innerHTML = "";
    chart.appendChild(svg);
  }

  /* ---------- 부위별 불편감: 기록에 부위 값이 없어 Figma 예시 ---------- */
  $("dpSample").hidden = isDefault;
})();
