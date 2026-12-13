/* sole — 착화감 분석 화면 전용
   - Control Panel 선택(라디오·셀렉트)과 필터 초기화
   - 시간별 감각 변화: 감각 선택 → 선 그래프 다시 그림
   - 착용 조건별 감각 비교: 신발별·지면별·착지별 탭 → 점 그래프 다시 그림
   - 보행 중 발에 가해지는 힘: 좌우로 순간 고르기 → 막대 · 하중 강도 · 쿠션 눌림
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
  /* 피로감은 위 신발 단면의 ‘뒤꿈치 피로감’과 같은 값 (착지 · 활동 유형에 따라 바뀜)
     → 점수 = 그 값, 두 선은 시작값은 두고 늘어나는 폭만 같은 비율로 (Figma 6.8일 때 그대로) */
  var heelFatigue = 6.8;
  function scaled(t) {
    if (t !== TRENDS.fatigue || heelFatigue === 6.8) return t;
    var f = heelFatigue / 6.8;
    function grow(vals) { return vals.map(function (v) { return Math.min(10, vals[0] + (v - vals[0]) * f); }); }
    return { name: t.name, summary: heelFatigue < 5 ? "이 조건에서는 피로감이 천천히 쌓여요" : t.summary,
             score: fmt(heelFatigue), delta: "+" + fmt(heelFatigue - t.a[0]), a: grow(t.a), b: grow(t.b) };
  }
  function renderTrend(key) {
    var t = scaled(TRENDS[key]);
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
    renderTrend(trendSelect.value);   // 압박감 · 통증 · 쿠션감 = Figma ‘착화감 · 예시값 상태’ 시트 (21)
  });
  renderTrend("fatigue");
  document.addEventListener("fit:fatigue", function (e) {
    heelFatigue = e.detail;
    if (trendSelect.value === "fatigue") renderTrend("fatigue");
  });

  /* =========================================================
     착용 조건별 감각 비교 — 0 = 24.87%, 10 = 95.69% (폭 244/284 모두 같은 비율)
     dots: [계열 번호, 값, 크게 표시]   hl: 범위 선을 진한 색으로
     ========================================================= */
  var ROW_Y = [35.51, 73.69, 111.87, 150.05];
  var ROW_NAMES = ["쿠션감", "압박감", "피로감", "통증"];
  var SERIES_COLORS = ["var(--color-orange-800)", "var(--color-blue-700)", "var(--color-neutral-500)"];

  /* 기본 쿠션감 (0 ~ 10, 높을수록 푹신) — 신발 × 지면 유형 (21-14, 제안값)
     아스팔트 열 = Figma 신발별 비교 값(일상 5.8 · 러닝화 8.2 · 슬립온 4.21). 지면이 무를수록 더해지는 폭은
     밑창이 얇고 단단할수록 큼(슬립온 > 일상 > 러닝화) — 두꺼운 러닝화 쿠션은 이미 충격을 많이 받아 줌 */
  var GROUNDS = ["asphalt", "brick", "indoor", "track", "dirt", "grass"];
  var CUSHION = {           // 아스팔트 · 보도블록 · 실내 · 트랙 · 흙길 · 잔디
    daily:   { asphalt: 5.8,  brick: 6.0, indoor: 6.3, track: 6.9, dirt: 7.2, grass: 7.6 },
    running: { asphalt: 8.2,  brick: 8.3, indoor: 8.5, track: 8.8, dirt: 9.0, grass: 9.2 },
    slipon:  { asphalt: 4.21, brick: 4.4, indoor: 4.8, track: 5.5, dirt: 5.9, grass: 6.4 }
  };
  function cushionOf(shoe, ground) { return (CUSHION[shoe] || CUSHION.daily)[ground] || CUSHION.daily.asphalt; }
  sole.cushionOf = cushionOf;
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
  /* Control Panel에서 조건을 바꾸면(처음 상태와 다르면) 고른 계열만 진하게 · 테두리, 나머지는 흐리게 */
  var SERIES_OF = {
    shoe:    function () { return ["daily", "running", "slipon"].indexOf(document.getElementById("fShoe").value); },
    ground:  function () { return ["asphalt", "track", "grass"].indexOf(pickedValue("ground")); },
    landing: function () { return ["heel", "mid", "fore"].indexOf(pickedValue("landing")); }
  };
  function pickedValue(group) {
    var el = document.querySelector("[data-group=" + group + "] .is-selected");
    return el ? el.dataset.value : "";
  }
  function conditionsAreDefault() {
    return document.getElementById("fShoe").value === "daily" && pickedValue("ground") === "asphalt" && pickedValue("landing") === "heel";
  }
  var compareKey = "shoe";
  function renderCompare(key) {
    compareKey = key;
    var set = COMPARE[key], html = "", desc = [];
    var sel = conditionsAreDefault() ? -1 : SERIES_OF[key]();   // -1: Figma 기본 모습
    var shoeNow = document.getElementById("fShoe").value, groundNow = pickedValue("ground") || "asphalt";
    set.rows.forEach(function (row, r) {
      var y = ROW_Y[r] + "px";
      if (r === 0 && (key === "shoe" || key === "ground")) {   // 쿠션감 줄 = 기본 쿠션감 표 (신발별: 지금 지면 · 지면별: 지금 신발)
        var names = key === "shoe" ? ["daily", "running", "slipon"] : ["asphalt", "track", "grass"];
        row = { hl: true, dots: row.dots.map(function (d) {
          var v = key === "shoe" ? cushionOf(names[d[0]], groundNow) : cushionOf(shoeNow, names[d[0]]);
          return [d[0], v, d[2]]; }) };
      }
      var vals = row.dots.map(function (d) { return d[1]; });
      var lo = row.range ? row.range[0] : Math.min.apply(null, vals);
      var hi = row.range ? row.range[1] : Math.max.apply(null, vals);
      html += '<span class="cc-label" style="top:' + y + '">' + ROW_NAMES[r] + "</span>";
      html += '<span class="cc-track" style="top:' + y + '"></span>';
      html += '<span class="cc-range" style="top:' + y + ";left:" + xPct(lo) + ";width:" + ((hi - lo) * 7.082).toFixed(2) + "%;background:" +
              (row.hl ? "var(--color-orange-800)" : "var(--color-neutral-300)") + '"></span>';
      row.dots.forEach(function (d) {
        var mark = sel < 0 ? "" : d[0] === sel ? " cc-dot--picked" : " cc-dot--dim";
        html += '<span class="cc-dot' + (d[2] ? " cc-dot--big" : "") + mark + '" style="top:' + y + ";left:" + xPct(d[1]) +
                ";background:" + SERIES_COLORS[d[0]] + '"></span>';
      });
      desc.push(ROW_NAMES[r] + " " + row.dots.map(function (d) { return set.legend[d[0]] + " " + fmt(d[1]); }).join(", "));
    });
    rowsEl.innerHTML = html;
    rowsEl.setAttribute("role", "img");
    rowsEl.setAttribute("aria-label", desc.join(". ") + (set.example ? " (예시값)" : ""));
    legendEl.innerHTML = set.legend.map(function (name, i) {
      return '<li style="--dot:' + SERIES_COLORS[i] + '"' + (i === sel ? ' class="is-picked"' : "") + ">" + name + "</li>";
    }).join("");
  }
  var compareTabs = Array.prototype.slice.call(document.querySelectorAll(".compare-tabs .tab-sm"));
  sole.radioGroup(compareTabs, "aria-selected", function (tab) {
    comparePanel.setAttribute("aria-labelledby", tab.id);
    renderCompare(tab.dataset.set);   // 지면별 · 착지별 = Figma ‘착화감 · 예시값 상태’ 시트 (21)
  });
  renderCompare("shoe");
  // 신발 · 지면 · 착지를 바꾸면 그 기준 탭으로 옮겨 보여 줌 (예시값 알림 없이)
  document.addEventListener("fit:conditions", function (e) {
    var key = { shoe: "shoe", ground: "ground", landing: "landing", reset: "shoe" }[e.detail] || compareKey;   // 초기화 → Figma처럼 신발별
    compareTabs.forEach(function (t) {
      var on = t.dataset.set === key;
      t.classList.toggle("is-selected", on);
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      if (on) comparePanel.setAttribute("aria-labelledby", t.id);
    });
    renderCompare(key);
  });

  /* =========================================================
     Control Panel — 선택 결과 화면은 시안이 없어 표시만 바뀜
     ========================================================= */
  // 지면 유형 → 신발 단면 쿠션 아래 지면 그림 (Figma fit/ground-strip 컴포넌트와 같음)
  var stageGround = document.getElementById("stageGround");
  function setGround(value) {                                // 새 지면 그림을 위에 겹쳐 .3s 동안 서서히 나타나게 (쿠션 · 발 움직임과 같은 속도감)
    if (!stageGround) return;
    var src = "assets/img/fit-ground-" + value + ".webp";
    if (stageGround.getAttribute("src") === src) return;
    var next = stageGround.cloneNode(false);
    next.removeAttribute("id"); next.classList.add("is-entering");
    next.src = src;
    stageGround.parentNode.insertBefore(next, stageGround.nextSibling);
    var done = function () {
      stageGround.src = src;
      if (next.parentNode) next.parentNode.removeChild(next);
    };
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { done(); return; }
    next.addEventListener("load", function () {
      requestAnimationFrame(function () { next.classList.add("is-in"); });
      setTimeout(done, 320);
    }, { once: true });
  }
  // 모든 선택이 화면을 바꿈 → 신발 단면 · 보행 그래프 · 비교 카드가 'fit:conditions'를 듣고 다시 그림
  function conditionsChanged(what) {
    document.dispatchEvent(new CustomEvent("fit:conditions", { detail: what }));
  }
  function filterChanged(el) {
    var grp = el.closest("[data-group]");
    if (grp.dataset.group === "ground") setGround(el.dataset.value);
    conditionsChanged(grp.dataset.group);
  }
  var groups = [];
  document.querySelectorAll(".control-panel [role=radiogroup]").forEach(function (g) {
    var items = Array.prototype.slice.call(g.querySelectorAll("[role=radio]"));
    groups.push({ initial: g.querySelector(".is-selected") });
    sole.radioGroup(items, "aria-checked", filterChanged);
  });
  var selects = Array.prototype.slice.call(document.querySelectorAll(".control-panel select"));
  selects.forEach(function (s) {
    s.addEventListener("change", function () {
      conditionsChanged(s.id === "fShoe" ? "shoe" : "view");
    });
  });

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
    var g = document.querySelector("[data-group=ground] .is-selected");
    if (g) setGround(g.dataset.value);
    conditionsChanged("reset");
    toast("필터를 처음 상태로 되돌렸어요");
  });
  /* =========================================================
     신발 단면 + 보행 그래프 — Control Panel · 그래프 순간에 따라 함께 바뀜
     - 보행 그래프: 좌우로 순간 고르기 (고른 막대 100%, 러너 아이콘이 막대 위 8px)
       서 있기면 ‘서 있는 동안’ 시간 그래프로 바뀜 (시작 · 1 · 2 · 3시간)
     - 신발 단면: 관찰 방향 → 표시 부위(뒤꿈치 피로감 · 발볼 압박감 · 발 전체 피로도)
       착지 · 활동 → 값, 하중 중심(뒤꿈치 ↔ 앞꿈치) → 쿠션이 그 부분만 더 눌림
     - 오늘의 발 상태 · 시간별 감각 변화(피로감)도 같은 값
     ========================================================= */
  (function () {
    var chart = document.getElementById("gaitChart");
    if (!chart) return;
    var bars = Array.prototype.slice.call(chart.querySelectorAll(".gait-bar"));
    var marker = document.getElementById("gaitMarker");
    var loadEl = document.getElementById("gaitLoad");
    var titleEl = document.getElementById("gaitTitle");
    var nodes = Array.prototype.slice.call(chart.querySelectorAll(".gait-node:not(.gait-node--start):not(.gait-node--end)"));
    var steps = Array.prototype.slice.call(chart.querySelectorAll(".gait-step"));
    var stage = document.querySelector(".fit-stage");
    var MAX = 106.83;
    var gaitScroll = chart.parentElement;                     // 21-1: 끝까지 밀면 오른쪽 흐림을 없앰 (모바일)
    function gaitEnd() { gaitScroll.classList.toggle("is-end", gaitScroll.scrollLeft + gaitScroll.clientWidth >= gaitScroll.scrollWidth - 2); }
    gaitScroll.addEventListener("scroll", gaitEnd, { passive: true });
    window.addEventListener("resize", gaitEnd); gaitEnd();                                         // 걷기 그래프 가장 높은 막대 (Figma)

    /* ---------- 그래프 데이터: 걷기 · 달리기 = Figma 막대 그대로 / 서 있기 = 시간 그래프 ---------- */
    var WALK = {
      title: "보행 중 발에 가해지는 힘",
      aria: "한 걸음 동안의 하중 — 좌우로 움직여 순간 고르기",
      icon: "assets/icons/gait-run.svg",
      bars: bars.map(function (b) { return { left: parseFloat(b.style.left), h: parseFloat(b.style.height) }; }),
      nodes: nodes.map(function (n) { return n.style.left; }),
      steps: steps.map(function (s) { return [s.style.left, s.textContent]; }),
      phase: function (pct) { return pct < 29.1 ? "착지 전" : pct < 53 ? "초기 접촉" : pct < 63.7 ? "발바닥 접촉" : "발끝 밀기"; }
    };
    // 서 있기: 체중은 거의 같지만 오래 설수록 몸이 흔들리고 쿠션이 꺼져 조금씩 커짐 (제안값)
    var STAND_H = [72, 73, 72, 74, 75, 74, 76, 77, 76, 78, 79, 78, 80, 81, 81];
    var STAND = {
      title: "서 있는 동안 발에 가해지는 힘",
      aria: "서 있는 동안의 하중 — 좌우로 움직여 시간 고르기",
      icon: "assets/icons/gait-stand.svg",
      bars: STAND_H.map(function (h, i) { return { left: 1.5 + i * 6.6, h: h }; }),
      nodes: ["25%", "50%", "75%"],
      steps: [["0.593%", "시작"], ["25%", "1시간"], ["50%", "2시간"], ["75%", "3시간"]],
      phase: function (pct) {
        var m = Math.round(pct / 25 * 60 / 10) * 10;
        return m < 60 ? "서 있은 지 " + m + "분" : "서 있은 지 " + Math.floor(m / 60) + "시간" + (m % 60 ? " " + (m % 60) + "분" : "");
      }
    };
    var mode = WALK;
    var current = bars.findIndex(function (b) { return b.classList.contains("is-active"); });
    var base = WALK.bars[current].h / MAX;                    // Figma 기본 순간의 하중 → 쿠션 모습 그대로

    function picked(group, fallback) {
      var el = document.querySelector("[data-group=" + group + "] .is-selected");
      return el ? el.dataset.value : fallback;
    }
    function val(id, fallback) { var el = document.getElementById(id); return (el && el.value) || fallback; }

    /* ---------- 계수 (제안값 · RESULT-15 §4 · §5, RESULT-17) ---------- */
    var ACTIVITY = { walk: 1, run: 1.7, stand: 0.5 };          // 쿠션이 받는 힘
    var GROUND = { asphalt: 1, brick: 0.97, indoor: 0.92, track: 0.8, dirt: 0.74, grass: 0.66 };
    var SHOE = { daily: { t: 1 }, running: { t: 1 }, slipon: { t: 1 } };   // t(두께)는 21-12부터 밑창 사진이 담음 → 1
    // 21-14: 눌리는 정도 s = 그 신발 · 지면의 기본 쿠션감에서 (일상 · 아스팔트 5.8 = 1). 단단한 지면일수록 밑창이 충격을 다 받아 더 눌림
    function softness() {
      var shoe = val("fShoe", "daily"), g = picked("ground", "asphalt");
      var c = sole.cushionOf(shoe, g), shoeC = sole.cushionOf(shoe, "asphalt");
      return (1 + (shoeC - 5.8) * 0.16) * (1 - (c - shoeC) * 0.05);   // 신발 쿠션 × 지면이 받아 주는 만큼 덜
    }
    // 피로 · 압박: 쿠션감이 5.8보다 높으면 줄고 낮으면 늚 (부위별 민감도 다름)
    function cushionCut(k) { var shoe = val("fShoe", "daily"), g = picked("ground", "asphalt"); return 1 - (sole.cushionOf(shoe, g) - 5.8) * k; }
    /* 신발별 밑창 사진 (21-12, Figma fit/shoe-sole 763:23620 · Foot 슬롯 인스턴스 x 71.2 · y −41.36 기준, 단면 트랙 좌표)
       21-13: 누끼(투명 배경) 사진, 밑창 바닥이 지면에 닿게 일상 4.27 · 슬립온 1.43 내림
       sole = [x, y, 폭, 높이], lift = 발이 예전보다 위로 올라간 거리 (지면 아래 끝은 그대로) */
    var SOLES = {
      daily:   { src: "assets/img/fit-sole-daily.webp",   sole: [129.2, 343.92, 741, 102],     lift: 12.08 },
      running: { src: "assets/img/fit-sole-running.webp", sole: [130.2, 317.65, 753.41, 129],  lift: 41.35 },
      slipon:  { src: "assets/img/fit-sole-slipon.webp",  sole: [130.2, 333.08, 746, 114],     lift: 29.92 }
    };
    Object.keys(SOLES).forEach(function (k) { var im = new Image(); im.src = SOLES[k].src; });   // 미리 받아 두어 바꿀 때 깜빡임 없게
    var shoeLift = SOLES.daily.lift;
    var HEEL_LAND = { heel: 1, mid: 0.78, fore: 0.55 }, HEEL_ACT = { walk: 1, run: 1.25, stand: 0.9 };
    var BALL_LAND = { heel: 0.8, mid: 1, fore: 1.35 },  BALL_ACT = { walk: 1, run: 1.3, stand: 1.05 };
    // 아치(낮은 아치): 발 중앙 착지 · 오래 서 있기에서 더 지침 — 기본 3.0 = 대시보드 발 그림 ‘아치 3.0’ (제안값, RESULT-20)
    var ARCH_LAND = { heel: 1, mid: 1.25, fore: 0.9 },  ARCH_ACT = { walk: 1, run: 1.2, stand: 1.4 };

    function force(r) { return r * (ACTIVITY[picked("activity", "walk")] || 1) * (GROUND[picked("ground", "asphalt")] || 1); }
    function level(c) { return c < 0.35 ? "낮음" : c < 0.8 ? "보통" : c < 1.2 ? "높음" : "매우 높음"; }

    /* ---------- 관찰 방향 → 표시 부위 (단면 좌표 534.37 × 486 px, Figma fit/foot-stage 729:14099) ----------
       box = 기운 그림 [x, y, 폭, 높이], dot = 점 가운데. 발 그림: 뒤꿈치 끝 149 · 아치 480 · 발볼 672 · 발끝 852 */
    var POINTS = {
      heel: { label: "뒤꿈치 피로감", box: [124.88, 222.78, 286.95, 175.25], dot: [239.8, 321.7] },
      arch: { label: "아치 피로감",   box: [350, 255, 200, 140],             dot: [450, 334] },   // 21-1: 발 안쪽 오목한 곳 쪽으로 30 왼쪽
      ball: { label: "발볼 압박감",   box: [567, 265, 210, 135],             dot: [672, 338] },
      all:  { label: "발 전체 피로도", box: [120, 199, 740, 224],            dot: [430, 322], alpha: 0.45 }   // 점 = 기운 색 안쪽, 넓게 퍼지니 옅게
    };
    var VIEW_X = 67.2, TRACK_W = 930, ARCH_X = 450, TOE_X = 852;
    // 기운 색 = 대시보드 발 그림 아래 범례(통증 없음 → 매우 강함) 5단계. 값 0–10을 2씩 나눔
    // 색은 tokens.css 의 chart/heat/level0–4 에서 읽음 (data URL 그림이라 var()를 직접 못 씀). 읽지 못하면 같은 값으로 대체
    var HEAT = ["#FFFFFF", "#FCE2A1", "#FBD2AF", "#F8B997", "#F37942"].map(function (fb, i) {
      var v = getComputedStyle(document.documentElement).getPropertyValue("--color-chart-heat-level" + i).trim();
      return v || fb;
    });
    var HEAT_NAME = ["통증 없음", "약함", "보통", "강함", "매우 강함"];
    function heatLevel(v) { return Math.max(0, Math.min(4, Math.floor(v / 2))); }
    function glowSrc(lv) {                                    // fit-heel-glow.svg와 같은 모양 · 흐림, 가운데 = 단계 색, 가장자리 = 한 단계 옅은 색
      var edge = HEAT[Math.max(0, lv - 1)];
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="286.936" height="175.225" viewBox="0 0 286.936 175.225">' +
        '<defs><filter id="b" x="0" y="0" width="286.936" height="175.225" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="16.4543"/></filter>' +
        '<radialGradient id="g" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(143.468 87.6125) rotate(90) scale(54.7038 110.559)">' +
        '<stop offset="0.485577" stop-color="' + HEAT[lv] + '"/><stop offset="1" stop-color="' + edge + '"/></radialGradient></defs>' +
        '<ellipse cx="143.468" cy="87.6125" rx="110.559" ry="54.7038" fill="url(#g)" filter="url(#b)"/></svg>';
      return "data:image/svg+xml," + encodeURIComponent(svg);
    }
    var glow = stage.querySelector(".fit-stage__glow");
    var dot = stage.querySelector(".fit-stage__dot");
    var labelEl = stage.querySelector(".fit-stage__label");
    var stageValue = document.getElementById("stageValue");
    // 지시선: 그림 대신 같은 모양의 선(가로 47 → 대각선)을 그려 점이 어디 있든 이어지게
    var oldLeader = stage.querySelector(".fit-stage__leader");
    var NS = "http://www.w3.org/2000/svg";
    var leader = document.createElementNS(NS, "svg");
    leader.setAttribute("class", "fit-stage__leader");
    leader.setAttribute("viewBox", "0 0 534.37 486");
    leader.setAttribute("preserveAspectRatio", "none");
    leader.setAttribute("aria-hidden", "true");
    var leaderPath = document.createElementNS(NS, "path");
    leaderPath.setAttribute("vector-effect", "non-scaling-stroke");
    leader.appendChild(leaderPath);
    oldLeader.replaceWith(leader);

    /* ---------- 보기 창: 뒤꿈치 = 그대로 · 아치 = 창 가운데 · 발볼 = 발끝까지 보이게 · 발 전체 = 가로 스크롤 ---------- */
    var view = document.getElementById("stageView");
    var track = document.getElementById("stageTrack");
    var panel = document.querySelector(".control-panel");
    var hero = stage.parentElement;
    var focusKey = "heel", panPx = 0;
    function unit() { return stage.clientWidth / 534.37; }
    function layoutView() {                                   // 보기 창을 Control Panel(같은 줄일 때) 또는 열 끝까지 늘림
      var sr = stage.getBoundingClientRect(), pr = panel.getBoundingClientRect(), hr = hero.getBoundingClientRect();
      var sameRow = pr.top < sr.bottom && pr.bottom > sr.top && pr.left >= sr.right - 1;
      var ext = Math.max(0, (sameRow ? pr.left : hr.right) - sr.right);
      stage.style.setProperty("--stage-ext", ext.toFixed(1) + "px");
    }
    function panFor(key) {
      var u = unit(), w = view.clientWidth, max = Math.max(0, (TRACK_W - VIEW_X) * u - w);
      var p = key === "arch" ? (ARCH_X - VIEW_X) * u - w / 2
            : key === "ball" ? (TOE_X + 28 - VIEW_X) * u - w
            : 0;
      return Math.max(0, Math.min(max, p));
    }
    function applyFocus(key) {
      layoutView();
      var scroll = key === "all";
      if (key !== focusKey || !scroll) { view.scrollLeft = 0; }
      focusKey = key;
      view.classList.toggle("is-scroll", scroll);
      if (scroll) view.setAttribute("aria-label", "발 전체 — 좌우로 밀어 보기"); else view.removeAttribute("aria-label");
      if (scroll) view.tabIndex = 0; else view.tabIndex = -1;
      panPx = scroll ? 0 : panFor(key);
      stage.style.setProperty("--pan", panPx.toFixed(1) + "px");
      drawLeader();
    }
    function drawLeader() {                                   // 점이 옮겨 가도 숫자에서 점까지 이어지게 (단면 좌표)
      var p = POINTS[focusKey], u = unit() || 1;
      var shift = (panPx + view.scrollLeft) / u;
      var x = p.dot[0] - shift, y = p.dot[1] - shoeLift;   // 밑창이 두꺼우면 점이 올라간 만큼
      var inView = x > VIEW_X + 6 && x < (view.clientWidth / u) + VIEW_X - 6;
      leaderPath.setAttribute("d", "M127.98 247.48H" + Math.max(128, x - 64.8).toFixed(2) + "L" + x.toFixed(2) + " " + y.toFixed(2));
      leaderPath.style.opacity = inView ? 1 : 0;
    }
    view.addEventListener("scroll", drawLeader, { passive: true });
    window.addEventListener("resize", function () { applyFocus(focusKey); });

    function point(key) {
      var p = POINTS[key], c = function (n) { return "calc(" + n + " * var(--u))"; };
      glow.style.left = c(p.box[0]); glow.style.top = c(p.box[1]);
      glow.style.width = c(p.box[2]); glow.style.height = c(p.box[3]);
      glow.style.opacity = p.alpha || "";                    // 23: 기운 투명도 = Figma fit/foot-stage glow (부위 55% · 발 전체 45%, 기본값은 css)
      dot.style.left = c(p.dot[0] - 4); dot.style.top = c(p.dot[1] - 4);
      labelEl.textContent = p.label;
      applyFocus(key);
    }

    /* ---------- 값: 뒤꿈치 피로감 · 발볼 압박감 · 발 전체 ---------- */
    var statusList = document.querySelector(".status-tags");
    var problemOpt = document.querySelector('#fView option[value="problem"]');
    var PART_NAME = { heel: "뒤꿈치", ball: "발볼", arch: "아치" };
    function tag(tone, text) { return '<li class="status-tag status-tag--' + tone + ' t-body-md">' + text + "</li>"; }
    function updateStage() {
      var land = picked("landing", "heel"), act = picked("activity", "walk");
      var heel = Math.min(10, 6.8 * HEEL_LAND[land] * HEEL_ACT[act] * cushionCut(0.06));   // 21-14: 뒤꿈치가 쿠션에 가장 민감
      var ball = Math.min(10, 5.2 * BALL_LAND[land] * BALL_ACT[act] * cushionCut(0.045));
      var arch = Math.min(10, 3.0 * ARCH_LAND[land] * ARCH_ACT[act] * cushionCut(0.03));
      var all = (heel + ball + arch) / 3;
      var viewSel = val("fView", "problem");
      var key = viewSel === "problem" ? (heel >= ball && heel >= arch ? "heel" : ball >= arch ? "ball" : "arch") : viewSel;   // 문제 지점 = 가장 나쁜 곳
      var probKey = heel >= ball && heel >= arch ? "heel" : ball >= arch ? "ball" : "arch";
      if (problemOpt) problemOpt.textContent = "문제 지점: " + PART_NAME[probKey];   // 21-1: 옵션 글자가 지금 고른 부위를 따라감
      var v = key === "heel" ? heel : key === "ball" ? ball : key === "arch" ? arch : all;
      point(key);
      stageValue.textContent = v.toFixed(1);
      var lv = heatLevel(v);
      if (glow.dataset.level !== String(lv)) { glow.src = glowSrc(lv); glow.dataset.level = lv; }   // 값이 낮아지면 범례의 옅은 색으로
      stage.setAttribute("aria-label", "신발 착용 단면: " + POINTS[key].label + " " + v.toFixed(1) + " · 강도 " + HEAT_NAME[lv]);
      // 오늘의 발 상태: 부종은 프로필 값 그대로, 피로 · 압박은 값에 따라 (6 이상 · 4.5 이상)
      var html = tag("pressure", "약간의 부종");
      if (heel >= 6) html += tag("fatigue", "뒤꿈치 피로"); else if (heel >= 4.5) html += tag("fatigue", "뒤꿈치 약간 피로");
      if (ball >= 6) html += tag("pressure", "발볼 압박"); else if (ball >= 4.5) html += tag("pressure", "발볼 약간 압박");
      if (arch >= 6) html += tag("fatigue", "아치 피로"); else if (arch >= 4.5) html += tag("fatigue", "아치 약간 피로");
      statusList.innerHTML = html;
      document.dispatchEvent(new CustomEvent("fit:fatigue", { detail: Math.round(heel * 10) / 10 }));   // 시간별 감각 변화
    }

    /* ---------- 쿠션: 밑창 사진을 세로 띠 36장으로 나눠 하중 중심 쪽이 더 눌리게 (21-12: 신발별 사진) ---------- */
    var SLICES = 36;                                          // 밑창 약 750 폭을 약 21px씩
    var cushion0 = stage.querySelector(".fit-stage__cushion");
    var slices = [], sliceU = [], soleKey = "";
    for (var i = 0; i < SLICES; i++) {
      var sl = i === 0 ? cushion0 : cushion0.cloneNode(false);
      var l = i / SLICES * 100, r = 100 - (i + 1) / SLICES * 100;
      sl.style.clipPath = "inset(0 " + Math.max(0, r - 0.05).toFixed(3) + "% 0 " + Math.max(0, l - 0.05).toFixed(3) + "%)";
      if (i) cushion0.parentNode.appendChild(sl);
      slices.push(sl);
    }
    function setSole(key) {                                   // 신발을 바꾸면 밑창 사진 · 자리 · 발 높이를 바꿈
      var so = SOLES[key] || SOLES.daily;
      if (key === soleKey) return;
      soleKey = key;
      stage.style.setProperty("--sole-x", so.sole[0]); stage.style.setProperty("--sole-y", so.sole[1]);
      stage.style.setProperty("--sole-w", so.sole[2]); stage.style.setProperty("--sole-h", so.sole[3]);
      stage.style.setProperty("--shoe-lift", "calc(" + so.lift + " * var(--u))");
      shoeLift = so.lift;
      slices.forEach(function (sl) { sl.src = so.src; });
      // 발 길이 위치 u (0 뒤꿈치 끝 · 1 발끝): 띠 가운데 x, 뒤꿈치 끝 149 · 발끝 852 (발 전체 그림에서 잰 값)
      sliceU = slices.map(function (sl, k) { return (so.sole[0] + (k + 0.5) / SLICES * so.sole[2] - 149) / 703; });
    }
    setSole(val("fShoe", "daily"));
    // 하중 중심: 뒤꿈치 착지는 뒤 → 앞으로, 발 중앙은 가운데부터, 앞꿈치는 앞에서 시작해 잠깐 뒤로, 서 있기는 뒤쪽 60%
    function centerOfPressure(i) {
      var t = i / (bars.length - 1), land = picked("landing", "heel");
      if (picked("activity", "walk") === "stand") return 0.38;
      if (land === "mid") return 0.4 + 0.32 * t;
      if (land === "fore") return t < 0.35 ? 0.66 : 0.5 + 0.22 * (t - 0.35) / 0.65;
      return 0.12 + 0.6 * t;
    }
    function updateCushion(c) {
      var sh = SHOE[val("fShoe", "daily")] || SHOE.daily;
      var soft = softness();
      var d = c - base, kk = 1 - (d > 0 ? 0.32 * soft : 0.22) * d - (soft - 1) * 0.25 * (c / base), comp = 1 - kk;   // 21-14: 같은 순간에도 푹신한 신발은 더 눌림
      var cop = centerOfPressure(current);
      var w = sliceU.map(function (u) { return 0.3 + 1.4 * Math.exp(-Math.pow((u - cop) / 0.17, 2)); });
      var mean = w.reduce(function (a, b) { return a + b; }, 0) / w.length;
      var ks = w.map(function (wi) {
        var k = comp > 0 ? 1 - comp * wi / mean : kk;          // 눌릴 때만 부위별 차이, 부풀 때는 고르게
        return Math.max(0.78, Math.min(1.06, 1 - (1 - sh.t * k) * 0.5));   // 21-12: 밑창 사진 전체(겉창 포함)가 줄어드니 예전 쿠션 부분(60%)만큼만
      });
      slices.forEach(function (sl, k) { sl.style.transform = "scaleY(" + ks[k].toFixed(3) + ")"; });
      // 발 모형은 단단한 덩어리라 가장 덜 눌린 곳에 얹힘 → 하중이 몰린 곳은 쿠션이 꺼진 자리가 보임
      var kFoot = 0;
      ks.forEach(function (k, j) { if (sliceU[j] > 0.05 && sliceU[j] < 0.78) kFoot = Math.max(kFoot, k); });
      var h = cushion0.offsetHeight;
      stage.style.setProperty("--cushion-scale", kFoot.toFixed(3));
      stage.style.setProperty("--press-px", (h * (1 - kFoot)).toFixed(2) + "px");   // 밑창 위 끝이 내려간 만큼 발도
    }

    /* ---------- 그래프 모드 (걷기 · 달리기 ↔ 서 있기) ---------- */
    function setMode(m) {
      if (m === mode) return;
      mode = m;
      titleEl.textContent = m.title;
      chart.setAttribute("aria-label", m.aria);
      marker.src = m.icon;
      bars.forEach(function (b, k) { b.style.left = m.bars[k].left + "%"; b.style.height = m.bars[k].h + "px"; });
      nodes.forEach(function (n, k) { n.style.left = m.nodes[k]; });
      steps.forEach(function (s, k) { s.style.left = m.steps[k][0]; s.textContent = m.steps[k][1]; });
    }

    function select(i) {
      i = Math.max(0, Math.min(bars.length - 1, i));
      current = i;
      bars.forEach(function (b, k) { b.classList.toggle("is-active", k === i); });
      var it = mode.bars[i], r = it.h / MAX, c = force(r), lv = level(c);
      marker.style.left = (it.left + 1.43) + "%";              // 막대 폭 2.86%의 가운데
      marker.style.top = (108.43 - it.h - 24 - 8.12).toFixed(2) + "px";   // 막대 위 끝과 늘 8.12 간격
      loadEl.textContent = lv;
      loadEl.classList.toggle("is-very-high", lv === "매우 높음");
      chart.setAttribute("aria-valuenow", String(i + 1));
      chart.setAttribute("aria-valuetext", mode.phase(it.left + 1.43) + " · 하중 " + lv);
      updateCushion(c);
    }
    function nearest(clientX) {
      var rect = chart.getBoundingClientRect();
      var pct = (clientX - rect.left) / rect.width * 100;
      var best = 0, d = Infinity;
      mode.bars.forEach(function (it, k) { var dd = Math.abs(it.left + 1.43 - pct); if (dd < d) { d = dd; best = k; } });
      return best;
    }

    var dragging = false;
    chart.addEventListener("pointerdown", function (e) {
      if (e.pointerType === "touch") return;                  // 터치는 가로 스크롤을 살리고 탭으로 고름
      dragging = true;
      chart.setPointerCapture(e.pointerId);
      select(nearest(e.clientX));
    });
    chart.addEventListener("pointermove", function (e) { if (dragging) select(nearest(e.clientX)); });
    chart.addEventListener("pointerup", function () { dragging = false; });
    chart.addEventListener("pointercancel", function () { dragging = false; });
    chart.addEventListener("click", function (e) { select(nearest(e.clientX)); });   // 터치 탭 · 마우스 클릭
    chart.addEventListener("keydown", function (e) {
      var step = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[e.key];
      if (step) select(current + step);
      else if (e.key === "Home") select(0);
      else if (e.key === "End") select(bars.length - 1);
      else return;
      e.preventDefault();
    });
    function refresh() {
      setSole(val("fShoe", "daily"));
      setMode(picked("activity", "walk") === "stand" ? STAND : WALK);
      updateStage();
      select(current);
    }
    window.addEventListener("resize", function () { select(current); });
    document.addEventListener("fit:conditions", refresh);
    refresh();
  })();
})();
