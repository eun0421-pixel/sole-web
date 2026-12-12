/* sole — 발 프로필
   - 발 사진: 썸네일(위 · 안쪽 옆)로 큰 사진 바꾸기
   - 기본 정보: 체중 · 발 사이즈 · 발 질환 입력 → 범위 확인 후 이 브라우저에 저장(localStorage "sole.profile")
   - 다시 측정하기: 부가 05-1 발 사진 등록 → 05-2 측정 위치 확인 (측정선 점 끌기) → 저장하면 AI 발 특성 값 갱신 */
(function () {
  "use strict";

  var sole = window.sole;
  var $ = function (id) { return document.getElementById(id); };
  var KEY = "sole.profile";

  /* ---------- 발 사진 ---------- */
  var photo = $("footPhoto");
  var TAG = { top: "대표 사진 · 위에서 본 모습", side: "안쪽 옆에서 본 모습" };
  var thumbs = Array.prototype.slice.call(document.querySelectorAll(".thumb"));
  sole.radioGroup(thumbs, "aria-checked", function (el) {
    var view = el.dataset.view;
    photo.dataset.view = view;
    $("photoTag").textContent = TAG[view];
  });


  /* ---------- 기본 정보 ---------- */
  var FIELDS = {
    weight:   { min: 20,  max: 200, step: 1, label: "체중",      topic: "체중은",      unit: "kg" },
    footSize: { min: 200, max: 320, step: 5, label: "발 사이즈", topic: "발 사이즈는", unit: "mm" }
  };

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; }
  }
  function save(patch) {
    var data = load();
    Object.keys(patch).forEach(function (k) { data[k] = patch[k]; });
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { /* 저장 불가(사생활 보호 모드 등) — 화면 값은 유지 */ }
  }

  var saved = load();
  Object.keys(FIELDS).forEach(function (id) { if (saved[id] != null) $(id).value = saved[id]; });
  if (saved.condition) $("condition").value = saved.condition;

  Object.keys(FIELDS).forEach(function (id) {
    var input = $(id), f = FIELDS[id], box = input.parentElement, last = input.value;
    input.addEventListener("input", function () { box.classList.remove("is-invalid"); input.removeAttribute("aria-invalid"); });
    input.addEventListener("change", function () {
      var v = Number(input.value);
      if (input.value === "" || !isFinite(v) || v < f.min || v > f.max) {
        box.classList.add("is-invalid");
        input.setAttribute("aria-invalid", "true");
        sole.toast(f.topic + " " + f.min + "–" + f.max + " " + f.unit + " 사이로 입력해 주세요");
        input.value = last;
        return;
      }
      var rounded = Math.round(v / f.step) * f.step;   // 발 사이즈는 5 mm 단위
      input.value = rounded;
      var note = rounded !== v ? " (" + f.step + " " + f.unit + " 단위로 맞춤)" : "";
      if (String(rounded) === String(last)) {
        if (note) sole.toast(f.topic + " " + f.step + " " + f.unit + " 단위로 입력해요 · " + rounded + " " + f.unit + " 그대로예요");
        return;
      }
      last = String(rounded);
      var patch = {}; patch[id] = rounded; save(patch);
      sole.toast(f.label + " " + rounded + " " + f.unit + "로 저장했어요" + note);
    });
    input.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); input.blur(); } });
  });

  $("condition").addEventListener("change", function (e) {
    save({ condition: e.target.value });
    sole.toast("발 질환을 ‘" + e.target.value + "’(으)로 저장했어요");
  });

  $("basicForm").addEventListener("submit", function (e) { e.preventDefault(); });
  /* ---------- 부가 05 발 다시 측정하기 ---------- */
  var SVGNS = "http://www.w3.org/2000/svg";
  var measure = sole.modal($("measureModal"));
  var mDialog = $("measureModal");
  // 측정선 (Figma 05-2 좌표 · 사진 칸 기준). a/b = 양 끝점, move = 끌 수 있는 끝 ("a" | "b" | "ab"), axis = 움직이는 방향
  var LINES = {
    length: { box: "lineTop",  vb: [228, 253], a: [111, 36],  b: [111, 215], axis: "y", move: "ab", mm: 235, prev: 235, name: "발 길이",   label: [117, 150] },
    width:  { box: "lineTop",  vb: [228, 253], a: [75, 84],   b: [149, 84],  axis: "x", move: "ab", mm: 103, prev: 102, name: "발볼 너비", label: [58, 94] },
    instep: { box: "lineSide", vb: [377, 253], a: [178, 99],  b: [178, 180], axis: "y", move: "a",  mm: 59,  prev: 59,  name: "발등 높이", label: [186, 120] },
    arch:   { box: "lineSide", vb: [377, 253], a: [141, 167], b: [141, 178], axis: "y", move: "a",  mm: 19,  prev: 20,  name: "아치 높이", label: [91, 196] }
  };
  var ORDER = ["length", "width", "instep", "arch"];
  var lines = {};                                              // 지금 끝점 (다시 측정하기 → 처음 값)
  var base = {};                                               // 비교 기준 = 마지막으로 저장한 측정 (없으면 Figma 값 · 날짜는 발 프로필 마지막 측정 12.05)
  var replaced = {}, touched = {}, warned = false;             // 새로 올린 사진 · 그 사진의 측정선을 옮겼는지
  var SHOT = { lineTop: "top", lineSide: "side" };
  var SHOT_NAME = { top: "발 윗면", side: "발 안쪽 측면" };
  var HINT = "측정선 끝의 점을 끌면 기준점이 바뀌고 값이 다시 계산돼요. 저장하면 발 프로필 화면에서 결과를 확인해요.";

  function len(k) { var l = lines[k], i = LINES[k].axis === "x" ? 0 : 1; return Math.abs(l.b[i] - l.a[i]); }
  function baseLen(k) { var L = LINES[k], i = L.axis === "x" ? 0 : 1; return Math.abs(L.b[i] - L.a[i]); }
  function value(k) { return Math.round(LINES[k].mm * len(k) / baseLen(k)); }
  function delta(k) { var d = value(k) - base[k]; return d ? (d > 0 ? "+" : "-") + Math.abs(d) + " mm" : "변화 없음"; }

  function handleImg(cx, cy) {                                 // Figma 손잡이 8 × 8 (assets/icons/measure-handle.svg)
    var im = svg("image", { "class": "handle", width: 8, height: 8, x: cx - 4, y: cy - 4 });
    im.setAttribute("href", "assets/icons/measure-handle.svg");
    return im;
  }
  function svg(tag, attrs) { var el = document.createElementNS(SVGNS, tag); Object.keys(attrs).forEach(function (a) { el.setAttribute(a, attrs[a]); }); return el; }

  function buildLines() {
    ["lineTop", "lineSide"].forEach(function (id) {
      var box = $(id);
      box.querySelectorAll(".measure-lines, .measure-label").forEach(function (el) { el.remove(); });
      var vb = id === "lineTop" ? [228, 253] : [377, 253];
      box.appendChild(svg("svg", { "class": "measure-lines", viewBox: "0 0 " + vb[0] + " " + vb[1], "aria-hidden": "false" }));
    });
    ORDER.forEach(function (k) {
      var L = LINES[k], box = $(L.box), root = box.querySelector(".measure-lines");
      var g = svg("g", { "data-line": k });
      g.appendChild(svg("line", {}));
      if (k === "arch") {                                      // 아치: 바닥 기준선 (Figma 가로 37)
        g.appendChild(svg("line", { "class": "arch-base", x1: 141, y1: 178, x2: 178, y2: 178 }));
        g.appendChild(handleImg(178, 178));
      }
      ["a", "b"].forEach(function (end) {
        var draggable = L.move.indexOf(end) > -1;
        if (draggable) {
          var ax = L.axis === "x" ? 0 : 1, bl = Math.abs(L.b[ax] - L.a[ax]);
          var hit = svg("circle", { "class": "handle-hit", r: 16, tabindex: 0, role: "slider",   // 터치 영역 32 (375 폭에서도 24 이상)
            "aria-valuemin": Math.round(L.mm * 8 / bl), "aria-valuemax": Math.round(L.mm * (L.vb[ax] - 8) / bl),
            "aria-label": L.name + (L.move === "ab" ? (end === "a" ? " 시작점" : " 끝점") : " 기준점") + " (방향키로 옮기기)",
            "data-end": end });
          g.appendChild(hit);
        }
        var h = handleImg(0, 0); h.dataset.end = end; g.appendChild(h);
      });
      root.appendChild(g);
      var label = document.createElement("span");
      label.className = "measure-label";
      label.dataset.label = k;
      label.style.left = (L.label[0] / L.vb[0] * 100) + "%";
      label.style.top = (L.label[1] / L.vb[1] * 100) + "%";
      box.appendChild(label);
      wireDrag(k, root, g);
    });
  }

  function paintLine(k) {
    var l = lines[k], g = mDialog.querySelector('[data-line="' + k + '"]');
    var ln = g.querySelector("line");
    ln.setAttribute("x1", l.a[0]); ln.setAttribute("y1", l.a[1]); ln.setAttribute("x2", l.b[0]); ln.setAttribute("y2", l.b[1]);
    g.querySelectorAll(".handle-hit").forEach(function (c) { var p = l[c.dataset.end]; c.setAttribute("cx", p[0]); c.setAttribute("cy", p[1]); });
    g.querySelectorAll("image.handle[data-end]").forEach(function (c) { var p = l[c.dataset.end]; c.setAttribute("x", p[0] - 4); c.setAttribute("y", p[1] - 4); });
    g.querySelectorAll(".handle-hit").forEach(function (h) { h.setAttribute("aria-valuenow", value(k)); h.setAttribute("aria-valuetext", value(k) + " mm"); });
    mDialog.querySelector('[data-label="' + k + '"]').textContent = LINES[k].name + " " + value(k) + " mm";
    var row = $("measureRows").querySelector('[data-row="' + k + '"]');
    if (row) { row.querySelector(".measure__value").textContent = value(k) + " mm"; row.querySelector(".measure__delta").textContent = delta(k); }
  }

  function moveEnd(k, end, pos) {
    var L = LINES[k], i = L.axis === "x" ? 0 : 1, l = lines[k], other = end === "a" ? "b" : "a";
    var max = L.vb[i] - 4, v = Math.max(4, Math.min(max, pos));
    // 짧아도 8px, 두 끝이 뒤바뀌지 않게
    if (end === "a") v = Math.min(v, l[other][i] - 8); else v = Math.max(v, l[other][i] + 8);
    l[end][i] = Math.round(v);
    touched[SHOT[L.box]] = true;
    paintLine(k);
    paintHint();
  }

  function wireDrag(k, root, g) {
    g.querySelectorAll(".handle-hit").forEach(function (hit) {
      var end = hit.dataset.end, i = LINES[k].axis === "x" ? 0 : 1;
      function toSvg(e) {
        var pt = root.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
        var p = pt.matrixTransform(root.getScreenCTM().inverse());
        return i ? p.y : p.x;
      }
      hit.addEventListener("pointerdown", function (e) {
        e.preventDefault();
        hit.setPointerCapture(e.pointerId);
        hit.classList.add("is-dragging");
        hit.focus();
      });
      hit.addEventListener("pointermove", function (e) { if (hit.hasPointerCapture(e.pointerId)) moveEnd(k, end, toSvg(e)); });
      hit.addEventListener("pointerup", function () { hit.classList.remove("is-dragging"); });
      hit.addEventListener("keydown", function (e) {
        var d = { ArrowUp: -1, ArrowLeft: -1, ArrowDown: 1, ArrowRight: 1 }[e.key];
        if (!d) return;
        e.preventDefault();
        moveEnd(k, end, lines[k][end][i] + d * (e.shiftKey ? 5 : 1));
      });
    });
  }

  function resetLines() {
    ORDER.forEach(function (k) { lines[k] = { a: LINES[k].a.slice(), b: LINES[k].b.slice() }; });
    replaced = {}; touched = {}; warned = false;
    paintHint();
  }

  // 비교 기준: 저장한 측정이 있으면 그 값 · 날짜
  function loadBase() {
    var m = load().measure;
    ORDER.forEach(function (k) { base[k] = m && m[k] != null ? m[k] : LINES[k].prev; });
    var date = m && m.date ? m.date.slice(5) : "12.05";
    var last = date.slice(-1);                                 // 숫자 끝 읽기: 2 · 4 · 5 · 9 = 받침 없음 → 와
    $("measurePrevDate").textContent = "이전 측정 " + date + ("2459".indexOf(last) > -1 ? "와" : "과") + " 비교";
  }

  // 새로 올린 사진인데 측정선을 아직 안 맞췄으면 안내 + 사진 테두리
  function unchecked() { return ["top", "side"].filter(function (s) { return replaced[s] && !touched[s]; }); }
  function paintHint() {
    var left = unchecked();
    $("measureHint").textContent = left.length
      ? "새로 올린 " + left.map(function (s) { return "‘" + SHOT_NAME[s] + "’"; }).join(" · ") + " 사진은 측정선이 예시 위치예요. 발 윤곽에 맞게 점을 끌어 맞춰 주세요."
      : HINT;
    $("measureHintBox").classList.toggle("is-warning", left.length > 0);
    Object.keys(SHOT).forEach(function (id) { $(id).classList.toggle("is-unchecked", left.indexOf(SHOT[id]) > -1); });
  }

  $("measureRows").innerHTML = ORDER.map(function (k) {
    return '<div class="measure__row" data-row="' + k + '"><dt>' + LINES[k].name + '</dt>' +
      '<dd class="measure__value"></dd><dd class="measure__delta"></dd></div>';
  }).join("");
  buildLines();

  function goStep(n) {
    mDialog.dataset.step = n;
    $("measureStep1").hidden = n !== 1;
    $("measureStep2").hidden = n !== 2;
    $("measureSub").textContent = n === 1 ? "1단계 · 발 사진 두 장을 올려 주세요"
      : "2단계 · 측정선이 맞는지 확인하고, 어긋나면 점을 끌어 맞춰 주세요";
    var s1 = $("mStep1"), s2 = $("mStep2");
    s1.classList.toggle("is-done", n === 2);
    s1.querySelector(".stepper__num").textContent = n === 2 ? "✓" : "1";
    s1.querySelector(".stepper__num").setAttribute("aria-label", n === 2 ? "완료" : "");
    if (n === 1) { s1.setAttribute("aria-current", "step"); s2.removeAttribute("aria-current"); }
    else { s2.setAttribute("aria-current", "step"); s1.removeAttribute("aria-current"); }
    $("measureNote").hidden = n !== 1;
    $("measureRestartWrap").hidden = n !== 2;
    $("measureCancel").hidden = n !== 1;
    $("measureNext").hidden = n !== 1;
    $("measurePrev").hidden = n !== 2;
    $("measureSave").hidden = n !== 2;
    if (n === 2) ORDER.forEach(paintLine);
    mDialog.querySelector(".modal__body:not([hidden])").scrollTop = 0;
  }

  // 측정할 발
  sole.radioGroup(Array.prototype.slice.call($("measureFoot").querySelectorAll(".side-option")), "aria-checked");

  // 사진 다시 등록: 1 · 2단계 같은 사진을 바꿈
  mDialog.querySelectorAll("[data-shot-input]").forEach(function (input) {
    input.addEventListener("change", function () {
      var f = input.files && input.files[0];
      if (!f || !/^image\//.test(f.type)) return;
      var url = URL.createObjectURL(f);
      mDialog.querySelectorAll('img[data-shot="' + input.dataset.shotInput + '"]').forEach(function (img) { img.src = url; });
      input.value = "";
      replaced[input.dataset.shotInput] = true;
      touched[input.dataset.shotInput] = false;
      warned = false;
      paintHint();
      sole.toast("사진을 바꿨어요 · 다음 단계에서 측정선을 맞춰 주세요");
    });
  });

  $("measureNext").addEventListener("click", function () { goStep(2); $("measurePrev").focus(); });
  $("measurePrev").addEventListener("click", function () { goStep(1); $("measureNext").focus(); });
  $("measureRestart").addEventListener("click", function () {
    resetLines();
    mDialog.querySelectorAll("img[data-shot]").forEach(function (img) { img.src = "assets/img/measure-" + img.dataset.shot + ".png"; });
    goStep(1);
    $("measureNext").focus();
  });

  $("remeasure").addEventListener("click", function () {
    loadBase();
    resetLines();
    goStep(1);
    measure.open(this);
  });

  // 저장: AI 발 특성 (발볼 너비 · 발등 높이 · 아치 높이) 값과 날짜를 바꿈
  var REF = { width: [95, "좁음", "넓음"], instep: [53, "낮음", "높음"], arch: [25, "낮음", "높음"] };
  function level(k, v) { var r = REF[k]; return v > r[0] + 4 ? r[2] : v < r[0] - 4 ? r[1] : "보통"; }
  function applyMeasure(m) {
    var nums = document.querySelectorAll(".traits .trait__num"), lvs = document.querySelectorAll(".traits .trait__level");
    ["width", "instep", "arch"].forEach(function (k, i) {
      if (m[k] == null || !nums[i]) return;
      nums[i].textContent = m[k] + " mm";
      lvs[i].textContent = level(k, m[k]);
    });
    var date = document.querySelector(".ai-meta__date");
    if (date && m.date) date.textContent = "마지막 분석 " + m.date;
    var sub = $("remeasure").parentElement.querySelector(".card-sub");
    if (sub && m.date) sub.textContent = m.date + " 측정 · 다시 찍으면 AI 분석을 새로 해요";
  }
  if (saved.measure) applyMeasure(saved.measure);

  $("measureForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var left = unchecked();
    if (left.length && !warned) {                              // 처음 한 번은 막고, 그대로 맞으면 한 번 더 눌러 저장
      warned = true;
      var first = $(left[0] === "top" ? "lineTop" : "lineSide").querySelector(".handle-hit");
      if (first) first.focus();
      sole.toast("새로 올린 ‘" + SHOT_NAME[left[0]] + "’ 사진의 측정선을 확인해 주세요 · 맞으면 한 번 더 누르면 저장돼요");
      return;
    }
    var m = { date: "2026.12.08", foot: $("measureFoot").querySelector(".is-selected").dataset.foot };
    ORDER.forEach(function (k) { m[k] = value(k); });
    save({ measure: m });
    applyMeasure(m);
    measure.close("save");
    sole.toast("측정값을 발 프로필에 저장했어요");
  });
})();
