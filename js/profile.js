/* sole — 발 프로필
   - 발 사진: 썸네일(위 · 안쪽 옆)로 큰 사진 바꾸기
   - 기본 정보: 체중 · 발 사이즈 · 발 질환 입력 → 범위 확인 후 이 브라우저에 저장(localStorage "sole.profile")
   - 다시 측정하기: 촬영 단계 시안(05-1 · 05-2)이 이 프레임에 없어 안내만 */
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

  $("remeasure").addEventListener("click", function () {
    sole.toast("사진 다시 찍기(촬영 안내 → AI 분석) 화면은 아직 구현 전이에요");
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
})();
