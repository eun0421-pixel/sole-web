/* sole — 활동 기록
   - 조회 조건(기간 · 신발 · 활동 · 환경)으로 24건을 걸러 요약 · 인사이트 띠 · 타임라인을 다시 계산
   - 타임라인: 정렬, 5건씩 더 보기, 항목 선택(메모 줄 펼침)
   데이터: DESIGN.md 「8. 예시 데이터」 활동 24건(2026.11.10 – 12.08). 기준일 = 12.08(시안 날짜) */
(function () {
  "use strict";

  var sole = window.sole;
  var $ = function (id) { return document.getElementById(id); };

  var SHOE = { d: "일상 운동화", r: "러닝화", s: "슬립온" };
  var TYPE = { flat: "평지 보행", slope: "경사로 보행", stand: "장시간 서 있기", trail: "비포장도로 보행" };
  var INDOOR = { "매장 바닥": true, "사무실 바닥": true };

  // [월.일, 시작, 신발, 유형, 분, km, 노면, 불편감(true/false), 처음 기록 분(null = 기록 없음, "?" = 시점 미기록)]
  var RAW = [
    ["12.08", "08:10", "d", "slope", 72, 4.1, "아스팔트", true, 35],
    ["12.07", "13:20", "s", "stand", 210, 0.9, "매장 바닥", true, null],
    ["12.06", "18:40", "d", "flat", 64, 3.9, "보도블록", true, 39],
    ["12.05", "07:00", "r", "flat", 48, 5.6, "트랙", false, null],
    ["12.04", "16:30", "d", "trail", 70, 3.4, "흙길", true, 43],
    ["12.03", "08:15", "d", "slope", 66, 3.8, "보도블록", true, 45],
    ["12.02", "19:00", "d", "flat", 75, 4.5, "보도블록", true, 48],
    ["12.01", "12:30", "s", "stand", 220, 0.7, "매장 바닥", false, null],
    ["11.29", "10:00", "r", "flat", 52, 6.1, "트랙", false, null],
    ["11.28", "18:30", "d", "flat", 78, 4.7, "보도블록", false, null],
    ["11.27", "15:00", "d", "trail", 68, 3.2, "흙길", true, "?"],
    ["11.26", "08:20", "d", "flat", 55, 3.7, "아스팔트", false, null],
    ["11.24", "13:00", "s", "stand", 240, 0.8, "매장 바닥", true, null],
    ["11.23", "09:30", "r", "flat", 45, 5.3, "트랙", false, null],
    ["11.21", "18:00", "d", "slope", 60, 3.4, "아스팔트", false, null],
    ["11.20", "12:00", "d", "stand", 230, 0.8, "사무실 바닥", true, null],
    ["11.19", "08:10", "d", "flat", 50, 4.0, "보도블록", false, null],
    ["11.17", "19:10", "r", "slope", 55, 3.9, "아스팔트", false, null],
    ["11.16", "10:30", "r", "trail", 62, 4.2, "잔디", false, null],
    ["11.15", "14:00", "d", "flat", 80, 4.8, "보도블록", false, null],
    ["11.13", "12:00", "s", "stand", 210, 0.6, "매장 바닥", false, null],
    ["11.12", "08:15", "d", "flat", 52, 3.1, "아스팔트", false, null],
    ["11.11", "07:10", "r", "flat", 46, 5.3, "트랙", false, null],
    ["11.10", "18:20", "d", "flat", 92, 5.6, "보도블록", false, null]
  ];
  // Figma 선택 항목(12.08)의 메모 줄
  var NOTES = { "12.08": "착용 후 35분에 첫 불편감 · 앞꿈치 바깥쪽 (발볼) · 강도 3 → 5" };

  var DAYS = ["일", "월", "화", "수", "목", "금", "토"];
  var ACTIVITIES = RAW.map(function (r) {
    var md = r[0].split(".");
    var d = new Date(2026, +md[0] - 1, +md[1]);
    return {
      id: r[0], date: d, label: r[0] + " " + DAYS[d.getDay()], time: r[1],
      shoe: SHOE[r[2]], type: TYPE[r[3]], min: r[4], km: r[5], surface: r[6],
      env: INDOOR[r[6]] ? "실내" : "실외", discomfort: r[7], first: r[8]
    };
  });
  var TODAY = new Date(2026, 11, 8);                          // 시안 기준일 12.08
  var DAY = 86400000;

  var state = { period: "30", shoe: "", activity: "", env: "", sort: "desc", shown: 5, selected: "12.08", collapsed: false };
  var PERIOD_LABEL = { "7": "최근 7일", "30": "최근 30일", "all": "전체 기간" };

  /* ---------- 형식 ---------- */
  function dur(m) { var h = Math.floor(m / 60), mm = m % 60; return h ? h + "h " + (mm < 10 ? "0" : "") + mm + "m" : mm + "m"; }
  function pct(a, b) { var v = Math.round(a / b * 1000) / 10; return (v % 1 ? v.toFixed(1) : String(v)) + "%"; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  /* ---------- 거르기 ---------- */
  function filtered() {
    return ACTIVITIES.filter(function (a) {
      if (state.period !== "all") {
        var days = +state.period;
        if (TODAY - a.date >= days * DAY) return false;
      }
      if (state.shoe && a.shoe !== state.shoe) return false;
      if (state.activity && a.type !== state.activity) return false;
      if (state.env && a.env !== state.env && a.surface !== state.env) return false;
      return true;
    });
  }

  /* ---------- 요약 · 인사이트 ---------- */
  function renderSummary(list) {
    var n = list.length;
    var min = list.reduce(function (s, a) { return s + a.min; }, 0);
    var km = list.reduce(function (s, a) { return s + a.km; }, 0);
    var dis = list.filter(function (a) { return a.discomfort; }).length;

    $("summarySub").textContent = PERIOD_LABEL[state.period] + " · 필터 적용";
    $("sumCount").textContent = n;
    $("sumTime").textContent = n ? dur(min) : "0m";
    $("sumKm").textContent = (Math.round(km * 10) / 10).toFixed(1) + "km";
    $("sumRate").textContent = n ? pct(dis, n) : "—";

    // 불편감이 가장 잦은 활동 (발생률 높은 순)
    var byType = {};
    list.forEach(function (a) {
      var t = byType[a.type] || (byType[a.type] = { n: 0, k: 0 });
      t.n++; if (a.discomfort) t.k++;
    });
    var best = null;
    Object.keys(byType).forEach(function (k) {
      var t = byType[k]; if (!t.k) return;
      if (!best || t.k / t.n > best.r) best = { name: k, r: t.k / t.n, t: t };
    });
    $("insActivity").textContent = best ? best.name : "없음";
    $("insActivityRate").textContent = best ? pct(best.t.k, best.t.n) : "";

    // 불편감 처음 기록 시점 평균 · 첫 기록 대비 (시점을 남긴 기록만, 날짜 순)
    var firsts = list.filter(function (a) { return typeof a.first === "number"; })
                     .sort(function (x, y) { return x.date - y.date; });
    if (firsts.length) {
      var avg = Math.round(firsts.reduce(function (s, a) { return s + a.first; }, 0) / firsts.length);
      var diff = firsts[firsts.length - 1].first - firsts[0].first;
      $("insFirst").textContent = "착용 후 " + avg + "분";
      $("insFirstDelta").textContent = firsts.length > 1 ? "첫 기록 대비 " + (diff < 0 ? "−" : diff > 0 ? "+" : "±") + Math.abs(diff) + "분" : "기록 1회";
    } else {
      $("insFirst").textContent = "기록 없음";
      $("insFirstDelta").textContent = "";
    }

    $("insRate").textContent = n + "회 중 " + dis + "회";
    $("insRatePct").textContent = n ? pct(dis, n) : "";
  }

  /* ---------- 타임라인 ---------- */
  var tl = $("timeline");
  function itemHTML(a) {
    var sel = a.id === state.selected;
    var note, noteCls = "tl-note";
    if (NOTES[a.id]) note = NOTES[a.id];
    else if (!a.discomfort) { note = "불편감 기록 없음"; noteCls += " tl-note--none"; }
    else if (typeof a.first === "number") note = "착용 후 " + a.first + "분에 첫 불편감";
    else note = "불편감 있음 · 처음 기록 시점 미기록";
    return '<li class="tl-item' + (a.discomfort ? "" : " tl-item--none") + (sel ? " is-selected" : "") + '" data-id="' + a.id + '">' +
      '<p class="tl-when"><span class="tl-date">' + a.label + '</span><span class="tl-time">' + a.time + "</span></p>" +
      '<span class="tl-rail" aria-hidden="true"></span>' +
      '<div class="tl-body">' +
        '<button class="tl-line" type="button" aria-expanded="' + sel + '" aria-controls="note-' + a.id.replace(".", "-") + '">' +
          '<span class="tl-title">' + esc(a.type) + "</span>" +
          '<span class="tl-place">' + a.env + " · " + esc(a.surface) + "</span>" +
          '<span class="tl-meta"><span class="tl-shoe">' + esc(a.shoe) + "</span>" +
            '<span class="tl-stats">' + dur(a.min) + "  ·  " + a.km.toFixed(1) + "km</span>" +
            '<span class="badge' + (a.discomfort ? "" : " badge--muted") + '">' + (a.discomfort ? "불편감" : "없음") + "</span></span>" +
        "</button>" +
        '<div class="' + noteCls + '" id="note-' + a.id.replace(".", "-") + '">' +
          '<p class="tl-note__text">' + esc(note) + "</p>" +
          '<button class="tl-note__link" type="button" data-detail="' + a.id + '">상세 보기 →</button>' +
        "</div>" +
      "</div></li>";
  }

  function render() {
    var list = filtered();
    renderSummary(list);

    list.sort(function (x, y) { return state.sort === "desc" ? y.date - x.date : x.date - y.date; });
    var shown = list.slice(0, state.shown);
    // 선택한 기록이 목록에서 빠지면 맨 위 기록을 선택 (사용자가 직접 접은 경우는 그대로 둠)
    if (!state.collapsed && !shown.some(function (a) { return a.id === state.selected; })) {
      state.selected = shown.length ? shown[0].id : null;
    }
    tl.innerHTML = shown.map(itemHTML).join("");
    $("timelineEmpty").hidden = list.length > 0;
    var sortLabel = state.sort === "desc" ? "최신순" : "오래된순";
    $("tlCount").textContent = list.length ? list.length + "건 중 1–" + shown.length + " · " + sortLabel : "0건";
    $("tlMore").hidden = shown.length >= list.length;
  }

  tl.addEventListener("click", function (e) {
    var detail = e.target.closest("[data-detail]");
    if (detail) { sole.toast("기록 상세(착화감 기록 드로어)는 아직 구현 전이에요"); return; }
    var line = e.target.closest(".tl-line");
    if (!line) return;
    var id = line.closest(".tl-item").dataset.id;
    state.collapsed = state.selected === id;                // 다시 누르면 접기
    state.selected = state.collapsed ? null : id;
    tl.querySelectorAll(".tl-item").forEach(function (li) {
      var on = li.dataset.id === state.selected;
      li.classList.toggle("is-selected", on);
      li.querySelector(".tl-line").setAttribute("aria-expanded", String(on));
    });
  });

  $("tlMore").addEventListener("click", function () {
    var before = state.shown;
    state.shown += 5;
    render();
    var next = tl.children[before];
    if (next) next.querySelector(".tl-line").focus();
  });
  $("sortOrder").addEventListener("change", function (e) { state.sort = e.target.value; state.shown = 5; render(); });

  /* ---------- 조회 조건 ---------- */
  var periodBtns = Array.prototype.slice.call(document.querySelectorAll(".period-options .side-option"));
  var selectPeriod = sole.radioGroup(periodBtns, "aria-checked", function (el) {
    var p = el.dataset.period;
    if (p === "custom") {
      sole.toast("‘직접 선택’ 달력은 Figma 시안이 없어 아직 연결 전이에요");
      var prev = periodBtns.filter(function (b) { return b.dataset.period === state.period; })[0];
      setTimeout(function () { selectPeriod(prev); prev.focus(); }, 0);
      return;
    }
    if (p === state.period) return;
    state.period = p; state.shown = 5; render();
  });

  [["fShoe", "shoe"], ["fActivity", "activity"], ["fEnv", "env"]].forEach(function (f) {
    $(f[0]).addEventListener("change", function (e) { state[f[1]] = e.target.value; state.shown = 5; render(); });
  });

  $("filterReset").addEventListener("click", function () {
    ["fShoe", "fActivity", "fEnv"].forEach(function (id) { $(id).value = ""; });
    state.shoe = state.activity = state.env = "";
    state.shown = 5;
    state.period = "30";
    selectPeriod(periodBtns[1]);
    render();
  });

  render();
})();
