/* sole — 활동 기록
   - 조회 조건(기간 · 신발 · 활동 · 환경)으로 24건을 걸러 요약 · 인사이트 띠 · 타임라인을 다시 계산
   - 타임라인: 정렬, 5건씩 더 보기, 항목 선택(메모 줄 펼침)
   데이터: DESIGN.md 「8. 예시 데이터」 활동 24건(2026.11.10 – 12.08). 기준일 = 12.08(시안 날짜) */
(function () {
  "use strict";

  var sole = window.sole;
  var $ = function (id) { return document.getElementById(id); };

  var D = window.soleActivity;                                 // js/activity-data.js (06 상세 분석과 같은 데이터)
  var ACTIVITIES = D.ACTIVITIES, TYPE = D.TYPE, TODAY = D.TODAY, PART = D.PART;
  // Figma 선택 항목(12.08)의 메모 줄
  var NOTES = { "12.08": "착용 후 35분에 첫 불편감 · 앞꿈치 바깥쪽 (발볼) · 강도 3 → 5" };

  var state = { period: "30", shoe: "", activity: "", env: "", sort: "desc", shown: 5, selected: "12.08", collapsed: false };
  var PERIOD_LABEL = { "7": "최근 7일", "30": "최근 30일", "all": "전체 기간" };
  function md(d) { return (d.getMonth() + 1) + "." + (d.getDate() < 10 ? "0" : "") + d.getDate(); }
  function periodLabel() { return state.period === "custom" ? md(state.from) + " – " + md(state.to) : PERIOD_LABEL[state.period]; }

  /* ---------- 형식 ---------- */
  function dur(m) { var h = Math.floor(m / 60), mm = m % 60; return h ? h + "h " + (mm < 10 ? "0" : "") + mm + "m" : mm + "m"; }
  function pct(a, b) { var v = Math.round(a / b * 1000) / 10; return (v % 1 ? v.toFixed(1) : String(v)) + "%"; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  /* ---------- 거르기 ---------- */
  function filtered() { return D.filter(state); }

  /* ---------- 요약 · 인사이트 ---------- */
  function renderSummary(list) {
    var n = list.length;
    var min = list.reduce(function (s, a) { return s + a.min; }, 0);
    var km = list.reduce(function (s, a) { return s + a.km; }, 0);
    var dis = list.filter(function (a) { return a.discomfort; }).length;

    $("summarySub").textContent = periodLabel() + " · 필터 적용";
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
    if (a.note) note = a.note;                                // 착화감 기록 드로어에서 저장한 값
    else if (NOTES[a.id] && !a.saved && a.discomfort) note = NOTES[a.id];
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

  // 지금 조회 조건 → 주소 뒤 ?period=…&shoe=… (06 상세 분석으로 넘기고, 돌아올 때 다시 읽음)
  function query() {
    var q = new URLSearchParams();
    ["period", "shoe", "activity", "env"].forEach(function (k) { if (state[k] && !(k === "period" && state[k] === "30")) q.set(k, state[k]); });
    if (state.period === "custom") { q.set("from", D.ymd(state.from)); q.set("to", D.ymd(state.to)); }
    var t = q.toString();
    return t ? "?" + t : "";
  }

  function render() {
    var list = filtered();
    renderSummary(list);
    $("detailLink").href = "activity-detail.html" + query();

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
    if (detail) { openRecord(detail.dataset.detail, detail); return; }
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
    if (p === "custom") { if (!applyingRange) openRange(el); return; }
    if (p === state.period) return;
    customBtn.textContent = "직접 선택";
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
    customBtn.textContent = "직접 선택";
    selectPeriod(periodBtns[1]);
    render();
  });

  /* ---------- 부가 01 착화감 기록 드로어 (Figma 504:44016) ---------- */
  var BRAND = { "일상 운동화": "Nike", "러닝화": "ASICS", "슬립온": "UGG" };   // 나의 신발 화면의 대표 신발
  var FEEL = [["fatigue", "피로감"], ["pressure", "압박감"], ["rub", "쓸림"], ["cushion", "체감 쿠션"]];
  // Figma 시안 기록(12.08)의 값. 나머지 기록은 불편감 여부로 예시 값
  var FIGMA_RECORD = { feel: { fatigue: 6, pressure: 4, rub: 2, cushion: 7 }, discomfort: true,
                       parts: { ball: 7, heel: 4 }, ground: "포장도로 80% · 비포장 20%" };
  var drawer = sole.modal($("recordDrawer"));
  var rec = null, recActivity = null;

  function hm(t, add) {
    var p = t.split(":"), m = +p[0] * 60 + +p[1] + add;
    var h = Math.floor(m / 60) % 24, mm = m % 60;
    return (h < 10 ? "0" : "") + h + ":" + (mm < 10 ? "0" : "") + mm;
  }
  function longDur(m) { var h = Math.floor(m / 60), mm = m % 60; return (h ? h + "시간 " : "") + (mm || !h ? mm + "분" : ""); }
  var savedRecords = D.savedRecords;

  function sliderRow(key, label, value, group) {
    var id = group + "-" + key;
    return '<div class="slider-row">' +
      '<label class="slider-row__label" for="' + id + '">' + label + '</label>' +
      '<div class="slider"><input type="range" id="' + id + '" data-key="' + key + '" min="0" max="10" step="1" value="' + value + '"></div>' +
      '<output class="slider-row__value" for="' + id + '"></output></div>';
  }
  function wire(box) {
    box.querySelectorAll('input[type="range"]').forEach(function (input) {
      sole.slider(input, input.closest(".slider-row").querySelector("output"));
      input.addEventListener("input", function () {
        var bag = box.id === "partSliders" ? rec.parts : rec.feel;
        bag[input.dataset.key] = +input.value;
      });
    });
  }
  function drawParts() {
    var box = $("partSliders");
    box.innerHTML = Object.keys(PART).filter(function (k) { return rec.parts[k] != null; })
      .map(function (k) { return sliderRow(k, PART[k], rec.parts[k], "part"); }).join("");
    wire(box);
  }
  function setDiscomfort(on) {
    rec.discomfort = on;
    $("discomfortToggle").setAttribute("aria-checked", String(on));
    $("discomfortBox").hidden = !on;
  }

  var partBtns = Array.prototype.slice.call($("partOptions").querySelectorAll(".side-option"));
  sole.toggleOptions(partBtns, function (b, on) {
    if (on) rec.parts[b.dataset.part] = rec.parts[b.dataset.part] != null ? rec.parts[b.dataset.part] : 5;
    else delete rec.parts[b.dataset.part];
    drawParts();
  });
  $("discomfortToggle").addEventListener("click", function () { setDiscomfort(!rec.discomfort); });
  sole.toggleOptions(Array.prototype.slice.call($("recFoot").querySelectorAll(".side-option")));
  /* ---------- 21: 자동 수집 값 수정 ---------- */
  var editEnvBtns = Array.prototype.slice.call($("editEnv").querySelectorAll(".side-option"));
  var editEnv = "실외";
  var pickEnv = sole.radioGroup(editEnvBtns, "aria-checked", function (el) { editEnv = el.dataset.value; });
  function toMin(t) { var p = t.split(":"); return +p[0] * 60 + +p[1]; }
  function showEdit(on) {
    $("recordEditBox").hidden = !on;
    ["recordWhen", "recordWhat"].forEach(function (id) { $(id).hidden = on; });
    $("recordEdit").hidden = on;
    $("editError").hidden = true;
  }
  $("recordEdit").addEventListener("click", function () {
    var a = recActivity;
    $("editStart").value = a.time; $("editEnd").value = hm(a.time, a.min);
    $("editType").value = a.type; $("editKm").value = a.km.toFixed(1);
    pickEnv(editEnvBtns.filter(function (b) { return b.dataset.value === a.env; })[0] || editEnvBtns[0]);
    showEdit(true);
    $("editStart").focus();
  });
  $("editCancel").addEventListener("click", function () { showEdit(false); $("recordEdit").focus(); });
  $("editApply").addEventListener("click", function () {
    var s = $("editStart").value, e = $("editEnd").value, km = parseFloat($("editKm").value);
    var min = s && e ? toMin(e) - toMin(s) : NaN;
    var err = !s || !e ? "시작과 끝 시간을 넣어 주세요" : min <= 0 ? "끝 시간이 시작보다 늦어야 해요" : isNaN(km) || km < 0 ? "거리를 숫자로 넣어 주세요" : "";
    if (err) { $("editError").textContent = err; $("editError").hidden = false; return; }
    D.saveEdit(recActivity, { time: s, min: min, km: Math.round(km * 10) / 10, type: $("editType").value, env: editEnv });
    showEdit(false);
    openRecordText(recActivity);
    render();
    sole.toast("자동 수집 값을 고쳤어요 · 직접 고친 값으로 표시돼요");
    $("recordEdit").focus();
  });

  function openRecordText(a) {
    var kind = a.type === TYPE.stand ? "서 있기" : "걷기";
    $("recordWhen").textContent = a.label.replace(/ (.)$/, " ($1)") + " " + a.time + " – " + hm(a.time, a.min) + " · " + kind + " · " + a.env;
    $("recordWhat").textContent = a.shoe + " · " + BRAND[a.shoe] + " · " + longDur(a.min) + " · " + a.km.toFixed(1) + " km";
    var edited = false;
    try { edited = !!JSON.parse(localStorage.getItem("sole.activityEdits") || "{}")[a.id]; } catch (e) { /* 없음 */ }
    $("recordEdit").previousElementSibling.textContent = edited ? "직접 수정" : "자동 수집";
  }
  function openRecord(id, from) {
    var a = ACTIVITIES.filter(function (x) { return x.id === id; })[0];
    if (!a) return;
    recActivity = a;
    var saved = savedRecords()[id];
    var base = id === "12.08" ? FIGMA_RECORD
      : a.discomfort ? { feel: { fatigue: 5, pressure: 4, rub: 2, cushion: 7 }, discomfort: true, parts: { ball: 5 } }
      : { feel: { fatigue: 3, pressure: 2, rub: 1, cushion: 8 }, discomfort: false, parts: {} };
    var src = saved || base;
    rec = { feel: Object.assign({}, src.feel), discomfort: src.discomfort, parts: Object.assign({}, src.parts) };

    var hour = +a.time.split(":")[0];
    $("recordSub").textContent = (hour < 11 ? "아침" : hour < 17 ? "낮" : "저녁") + " 활동 기록을 마무리해 주세요";
    showEdit(false);
    openRecordText(a);
    $("recordGround").textContent = "지면 · " + (id === "12.08" ? FIGMA_RECORD.ground : a.surface);
    $("recordGroundChip").textContent = a.env === "실외" ? "경로 기반 추정" : "장소 기반 추정";

    $("feelSliders").innerHTML = FEEL.map(function (f) { return sliderRow(f[0], f[1], rec.feel[f[0]], "feel"); }).join("");
    wire($("feelSliders"));
    partBtns.forEach(function (b) {
      var on = rec.parts[b.dataset.part] != null;
      b.classList.toggle("is-selected", on);
      b.setAttribute("aria-pressed", String(on));
    });
    drawParts();
    setDiscomfort(rec.discomfort);

    var more = saved && saved.more || {};
    $("recordForm").querySelector(".record-more").open = false;
    $("recFirst").value = more.first != null ? more.first : (typeof a.first === "number" ? a.first : "");
    $("recComfort").value = more.comfort || "";
    $("recMemo").value = more.memo || "";
    $("recFoot").querySelectorAll(".side-option").forEach(function (b) {
      var on = (more.foot || []).indexOf(b.textContent) > -1;
      b.classList.toggle("is-selected", on);
      b.setAttribute("aria-pressed", String(on));
    });
    drawer.open(from);
  }

  $("recordForm").addEventListener("submit", function (e) {
    e.preventDefault();
    if (rec.discomfort && !Object.keys(rec.parts).length) {
      partBtns[0].focus();
      sole.toast("불편했던 부위를 하나 이상 골라 주세요");
      return;
    }
    var all = savedRecords();
    all[recActivity.id] = {
      feel: rec.feel, discomfort: rec.discomfort, parts: rec.discomfort ? rec.parts : {},
      more: {
        first: $("recFirst").value === "" ? null : +$("recFirst").value,
        foot: Array.prototype.slice.call($("recFoot").querySelectorAll(".is-selected")).map(function (b) { return b.textContent; }),
        comfort: $("recComfort").value.trim(), memo: $("recMemo").value.trim()
      }
    };
    try { localStorage.setItem("sole.fitRecords", JSON.stringify(all)); } catch (err) { /* 저장 못 해도 흐름 유지 */ }
    D.applySaved(recActivity, all[recActivity.id]);
    render();                                                  // 타임라인 배지 · 메모 · 요약 · 인사이트 다시 계산
    drawer.close("save");
    sole.toast(recActivity.label.replace(/ (.)$/, " ($1)") + " 착화감 기록을 저장했어요");
  });


  /* ---------- 21: 기간 직접 선택 (범위 달력) ---------- */
  var customBtn = periodBtns.filter(function (b) { return b.dataset.period === "custom"; })[0];
  var applyingRange = false;
  var rangeModal = sole.modal($("rangeModal"), { onClose: function (r) {
    if (r !== "apply") {                                       // 취소 → 원래 기간 버튼으로
      var prev = periodBtns.filter(function (b) { return b.dataset.period === state.period; })[0];
      applyingRange = true; selectPeriod(prev); applyingRange = false;
    }
  } });
  var FIRST = new Date(2026, 10, 1), LAST = TODAY;            // 11월 · 12월 (기록 11.10 – 12.08)
  var rg = { month: new Date(2026, 11, 1), from: null, to: null };
  var hasRecord = {};
  ACTIVITIES.forEach(function (a) { hasRecord[D.ymd(a.date)] = true; });
  function longMd(d) { return d ? (d.getMonth() + 1) + "월 " + d.getDate() + "일" : "—"; }
  function drawRange() {
    var y = rg.month.getFullYear(), m = rg.month.getMonth();
    $("rangeMonth").textContent = y + "년 " + (m + 1) + "월";
    $("rangePrev").disabled = rg.month <= FIRST;
    $("rangeNext").disabled = m === LAST.getMonth() && y === LAST.getFullYear();
    var grid = $("rangeGrid");
    Array.prototype.slice.call(grid.querySelectorAll(".cal__week:not(:first-child)")).forEach(function (w) { w.remove(); });
    var start = new Date(y, m, 1 - new Date(y, m, 1).getDay());
    for (var w = 0; w < 6; w++) {
      var row = document.createElement("div"); row.className = "cal__week"; row.setAttribute("role", "row");
      for (var i = 0; i < 7; i++) {
        var d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + w * 7 + i), k = D.ymd(d);
        var b = document.createElement("button");
        b.type = "button"; b.className = "cal__day"; b.setAttribute("role", "gridcell"); b.dataset.date = k;
        if (d.getMonth() !== m) b.classList.add("is-out");
        if (d > LAST) b.disabled = true;
        if (+d === +TODAY) b.classList.add("is-today");
        if (hasRecord[k]) b.classList.add("is-done");
        var a = rg.from && +d === +rg.from, z = rg.to && +d === +rg.to;
        if (a) b.classList.add("is-start");
        if (z || (a && !rg.to)) b.classList.add("is-end");
        if (rg.from && rg.to && d > rg.from && d < rg.to) b.classList.add("is-range");
        b.setAttribute("aria-selected", String(!!(a || z)));
        b.setAttribute("aria-label", (d.getMonth() + 1) + "월 " + d.getDate() + "일" + (hasRecord[k] ? " · 활동 기록 있음" : ""));
        b.innerHTML = '<span class="cal__num">' + d.getDate() + '</span><span class="cal__mark" aria-hidden="true"></span>';
        row.appendChild(b);
      }
      grid.appendChild(row);
    }
    $("rangeFrom").textContent = longMd(rg.from); $("rangeTo").textContent = longMd(rg.to);
    $("rangeFromBox").classList.toggle("is-active", !rg.from || !!rg.to);
    $("rangeToBox").classList.toggle("is-active", !!rg.from && !rg.to);
    var n = rg.from && rg.to ? D.filter({ period: "custom", from: rg.from, to: rg.to }).length : 0;
    $("rangeNote").textContent = rg.from && rg.to ? "이 기간 활동 " + n + "건" : "기록은 2026.11.10부터 있어요";
    $("rangeApply").disabled = !(rg.from && rg.to);
  }
  $("rangeGrid").addEventListener("click", function (e) {
    var b = e.target.closest(".cal__day"); if (!b || b.disabled) return;
    var d = D.parseYmd(b.dataset.date);
    if (!rg.from || rg.to) { rg.from = d; rg.to = null; }
    else if (d < rg.from) { rg.to = rg.from; rg.from = d; }
    else rg.to = d;
    drawRange();
    var again = $("rangeGrid").querySelector('[data-date="' + b.dataset.date + '"]'); if (again) again.focus();
  });
  $("rangePrev").addEventListener("click", function () { rg.month = new Date(rg.month.getFullYear(), rg.month.getMonth() - 1, 1); drawRange(); });
  $("rangeNext").addEventListener("click", function () { rg.month = new Date(rg.month.getFullYear(), rg.month.getMonth() + 1, 1); drawRange(); });
  $("rangeApply").addEventListener("click", function () {
    state.period = "custom"; state.from = rg.from; state.to = rg.to; state.shown = 5;
    customBtn.textContent = md(rg.from) + " – " + md(rg.to);
    rangeModal.close("apply");
    render();
  });
  function openRange(from) {
    rg.from = state.period === "custom" ? state.from : null;
    rg.to = state.period === "custom" ? state.to : null;
    rg.month = new Date((rg.to || TODAY).getFullYear(), (rg.to || TODAY).getMonth(), 1);
    drawRange();
    rangeModal.open(from);
  }

  // 06에서 ‘활동 기록으로 돌아가기’로 오면 그 조건 그대로
  (function fromQuery() {
    var q = new URLSearchParams(location.search);
    var period = q.get("period");
    if (period && ["7", "30", "all"].indexOf(period) > -1) {
      state.period = period;
      selectPeriod(periodBtns.filter(function (b) { return b.dataset.period === period; })[0]);
    }
    var f = D.parseYmd(q.get("from")), t = D.parseYmd(q.get("to"));
    if (period === "custom" && f && t) {
      state.period = "custom"; state.from = f; state.to = t;
      applyingRange = true; selectPeriod(customBtn); applyingRange = false;
      customBtn.textContent = md(f) + " – " + md(t);
    }
    [["fShoe", "shoe"], ["fActivity", "activity"], ["fEnv", "env"]].forEach(function (f) {
      var v = q.get(f[1]), sel = $(f[0]);
      if (v && Array.prototype.some.call(sel.options, function (o) { return o.value === v; })) { sel.value = v; state[f[1]] = v; }
    });
  })();

  render();
})();
