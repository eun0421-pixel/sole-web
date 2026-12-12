/* 나의 신발 — 부가 02 신발 추가하기 (AI 자동 입력 · 정보 못 찾음) · 부가 03 밑창 점검 기록
   Figma 최종 프레임 504:42135 · 504:42805 · 504:43475 */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var S = window.soleShoes;

  function store(key, item) {                                  // 서버가 없어 브라우저에만 남김
    try {
      var list = JSON.parse(localStorage.getItem(key) || "[]");
      list.push(item);
      localStorage.setItem(key, JSON.stringify(list));
    } catch (e) { /* 저장 못 해도 화면 흐름은 그대로 */ }
  }
  var urls = [];                                               // 올린 사진 주소 (초기화할 때 해제)
  function showFile(input, cb) {
    var f = input.files && input.files[0];
    if (!f || !/^image\//.test(f.type)) return;
    var url = URL.createObjectURL(f);
    urls.push(url);
    cb(url);
  }
  function freeFiles() { urls.forEach(function (u) { URL.revokeObjectURL(u); }); urls = []; }

  /* =====================================================================
     02 신발 추가하기
     ===================================================================== */
  var add = sole.modal($("addShoeModal"));
  var addForm = $("addShoeForm");

  // 모델명 → 제품 정보 (예시 표). 표에 없는 모델 = ‘정보 못 찾음’ 상태 (Figma 504:42805)
  var MODELS = {
    "Chunky Runner Sneaker": { cushion: "부드러움", width: "보통", instep: "보통", fasten: "끈", material: "메쉬 + 스웨이드 갑피, 두툼한 청키 미드솔" },
    "Air Max 1 Ultra Moire": { cushion: "보통", width: "보통", instep: "보통", fasten: "끈", material: "니트 갑피, 에어 유닛 미드솔" },
    "574 Core":              { cushion: "보통", width: "넓음", instep: "보통", fasten: "끈", material: "스웨이드 + 메쉬 갑피" },
    "Gel-Kayano 30":         { cushion: "부드러움", width: "보통", instep: "높음", fasten: "끈", material: "엔지니어드 메쉬 갑피, 젤 쿠션" },
    "Tasman":                { cushion: "부드러움", width: "넓음", instep: "높음", fasten: "슬립온", material: "스웨이드 갑피, 양털 안감" },
    "X Ultra 4":             { cushion: "단단함", width: "보통", instep: "보통", fasten: "끈", material: "방수 멤브레인 갑피" }
  };
  $("modelList").innerHTML = Object.keys(MODELS).map(function (m) { return '<option value="' + m + '"></option>'; }).join("");

  // 사이즈 220~300 (5 mm 단위)
  var sizeSel = $("shoeSize");
  for (var mm = 220; mm <= 300; mm += 5) {
    var o = document.createElement("option");
    o.value = mm; o.textContent = mm + " mm";
    if (mm === 235) o.defaultSelected = o.selected = true;     // form.reset() 때도 235
    sizeSel.appendChild(o);
  }

  // 한 개 고르는 Option 묶음
  var picked = {}, radioDefaults = [];
  addForm.querySelectorAll("[data-radio]").forEach(function (g) {
    var items = Array.prototype.slice.call(g.querySelectorAll(".side-option"));
    var cur = g.querySelector(".is-selected");
    picked[g.dataset.radio] = cur ? cur.textContent : "";
    var select = sole.radioGroup(items, "aria-checked", function (el) { picked[g.dataset.radio] = el.textContent; });
    radioDefaults.push(function () { select(cur); });           // 처음 고른 칸으로 되돌리기
  });

  // 신발 특성 4줄: 처음엔 아무것도 안 골라 둠 → 첫 칸이 Tab 대상
  var traits = {};
  $("traits").querySelectorAll(".trait").forEach(function (t) {
    var items = Array.prototype.slice.call(t.querySelectorAll(".side-option"));
    var select = sole.radioGroup(items, "aria-checked", function (el) { traits[t.dataset.trait] = el.textContent; });
    traits[t.dataset.trait] = "";
    t._set = function (value) {
      var hit = items.filter(function (b) { return b.textContent === value; })[0];
      if (hit) { select(hit); return; }
      items.forEach(function (b, i) { b.classList.remove("is-selected"); b.setAttribute("aria-checked", "false"); b.tabIndex = i === 0 ? 0 : -1; });
      traits[t.dataset.trait] = "";
    };
  });

  var source = $("traitSource");
  function lookup() {
    var info = MODELS[$("shoeModel").value.trim()];
    var traitEls = $("traits").querySelectorAll(".trait");
    $("traits").classList.toggle("is-empty", !info);           // 정보 못 찾음: Option 바탕 = page (Figma 504:42805)
    if (info) {
      source.className = "meta-chip";
      source.textContent = "AI 자동 입력";
      $("traitDesc").textContent = "모델명으로 제품 정보를 찾아 채웠어요. 실제와 다르면 눌러서 바꿀 수 있어요";
      traitEls.forEach(function (t) { t._set(info[t.dataset.trait]); });
      $("shoeMaterial").value = info.material;
    } else {
      source.className = "tag-muted";
      source.textContent = "제품 정보 없음";
      $("traitDesc").textContent = "이 모델의 정보를 찾지 못했어요. 신어 보고 느낀 대로 직접 선택해 주세요";
      traitEls.forEach(function (t) { t._set(""); });
      $("shoeMaterial").value = "";
    }
  }
  $("shoeModel").addEventListener("change", lookup);
  lookup();

  // 신발 이미지
  var photo = $("shoePhoto");
  var PHOTO_SRC = photo.getAttribute("src");
  $("shoePhotoInput").addEventListener("change", function () {
    showFile(this, function (url) {
      photo.src = url; photo.classList.add("is-upload"); photo.hidden = false;
      $("shoePhotoEmpty").hidden = true;
    });
    this.value = "";
  });
  $("shoePhotoDelete").addEventListener("click", function () {
    photo.hidden = true;
    $("shoePhotoEmpty").hidden = false;
  });

  // 초기 상태 밑창 사진
  addForm.querySelectorAll("[data-upload]").forEach(function (input) {
    input.addEventListener("change", function () {
      var box = input.closest(".upload");
      showFile(input, function (url) {
        var img = box.querySelector(".upload__preview");
        if (!img) { img = document.createElement("img"); img.className = "upload__preview"; img.alt = ""; box.appendChild(img); }
        img.src = url;
        box.classList.add("has-file");
      });
    });
  });

  // 탭에 쓸 작은 사진: 올린 사진은 128 × 128 로 줄여 저장(새로고침해도 보이게), 기본 사진은 경로 그대로
  function thumb() {
    if (photo.hidden) return null;
    if (!photo.classList.contains("is-upload")) return PHOTO_SRC;
    try {
      var c = document.createElement("canvas"), n = 128;
      c.width = c.height = n;
      var w = photo.naturalWidth, h = photo.naturalHeight, side = Math.min(w, h);
      var g = c.getContext("2d");
      g.fillStyle = "#fff"; g.fillRect(0, 0, n, n);
      g.drawImage(photo, (w - side) / 2, (h - side) / 2, side, side, 0, 0, n, n);
      return c.toDataURL("image/jpeg", 0.8);
    } catch (e) { return null; }
  }

  // 필수 칸 확인
  function invalid(el, bad) { el.setAttribute("aria-invalid", String(bad)); return bad; }
  ["shoeBrand", "shoeModel", "shoeSize", "shoeSince"].forEach(function (id) {
    $(id).addEventListener("input", function () { invalid($(id), false); });
  });
  addForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var missing = ["shoeBrand", "shoeModel", "shoeSize", "shoeSince"].filter(function (id) {
      return invalid($(id), !$(id).value.trim());
    });
    if (missing.length) {
      $(missing[0]).focus();
      sole.toast("브랜드 · 모델명 · 사이즈 · 사용 시작일을 채워 주세요");
      return;
    }
    var brand = $("shoeBrand").value, model = $("shoeModel").value.trim();
    var rec = {
      brand: brand, model: model, code: $("shoeCode").value.trim(), size: +sizeSel.value,
      type: picked.type, since: $("shoeSince").value, condition: picked.condition,
      firstCushion: $("firstCushion").value, traits: Object.assign({}, traits), material: $("shoeMaterial").value.trim(),
      photo: thumb()
    };
    store("sole.shoes.added", rec);
    add.close("save");
    S.addShoe(rec);                                            // 신발 탭 끝에 추가 + 선택
    sole.toast("‘" + brand + " " + model + "’ 신발을 등록했어요");
  });

  // 열 때마다 처음 상태로 (취소 · 등록 뒤에 남은 입력 · 오류 표시 · 사진 지우기)
  function resetAdd() {
    addForm.reset();                                           // 입력 · Select = HTML 기본값
    ["shoeBrand", "shoeModel", "shoeSize", "shoeSince"].forEach(function (id) { $(id).removeAttribute("aria-invalid"); });
    radioDefaults.forEach(function (f) { f(); });
    photo.src = PHOTO_SRC; photo.hidden = false; photo.classList.remove("is-upload");
    $("shoePhotoEmpty").hidden = true;
    addForm.querySelectorAll(".upload").forEach(function (box) {
      var img = box.querySelector(".upload__preview");
      if (img) img.remove();
      box.classList.remove("has-file");
    });
    freeFiles();
    lookup();                                                  // 모델명 기본값으로 특성 · 소재 다시 채움
  }
  $("addShoe").addEventListener("click", function () { resetAdd(); add.open(this); });

  /* =====================================================================
     03 밑창 점검 기록
     ===================================================================== */
  var insp = sole.modal($("inspectModal"));
  var NAMES = ["낮음", "보통", "높음"];
  var ROWS = ["heel", "fore", "toe"];                         // Figma 순서: 뒤꿈치 바깥쪽 · 앞꿈치 안쪽 · 엄지 끝
  var now = {}, prev = {}, side = "left", base = null;

  $("wearRows").innerHTML = ROWS.map(function (k) {
    return '<div class="wear-row" data-spot="' + k + '">' +
      '<p class="wear-row__name"><strong>' + S.AREA[k] + '</strong><span></span></p>' +
      '<div class="options" role="radiogroup" aria-label="' + S.AREA[k] + ' 마모 정도">' +
      NAMES.map(function (n) { return '<button class="side-option" type="button" role="radio" aria-checked="false">' + n + '</button>'; }).join("") +
      '</div></div>';
  }).join("");

  var rowSet = {};
  $("wearRows").querySelectorAll(".wear-row").forEach(function (row) {
    var k = row.dataset.spot;
    var items = Array.prototype.slice.call(row.querySelectorAll(".side-option"));
    var select = sole.radioGroup(items, "aria-checked", function (el) { now[k] = el.textContent; paintSpot(k); });
    rowSet[k] = function (lv) { select(items[S.LEVEL[lv] - 1]); };
  });

  function paintSpot(k) {
    var lv = now[k], before = prev[k] || lv;
    var d = S.LEVEL[lv] - S.LEVEL[before];
    var desc = $("wearRows").querySelector('[data-spot="' + k + '"] .wear-row__name span');
    desc.textContent = "이전 " + before + " → 지금 " + lv + " (" + (d > 0 ? "심해짐" : d < 0 ? "나아짐" : "같음") + ")";
    desc.classList.toggle("is-worse", d > 0);

    var stage = $("inspStage");
    var sel = k === "heel" ? ".wear-heat__blob--glow, .wear-heat__blob--core" : ".wear-heat__blob--" + k;
    stage.querySelectorAll(sel).forEach(function (b) { b.style.opacity = Math.min(1, S.LEVEL[lv] / S.FIGMA_LEVEL[k]); });
    if (k !== "toe") {
      var label = $(k === "heel" ? "inspLabelHeel" : "inspLabelFore");
      label.textContent = "마모 " + lv;
      label.classList.toggle("text-accent", lv === "높음");
    }
  }

  function loadSide() {
    var s = base;
    var wear = side === "right" ? (s.wearRight || S.shiftDown(s.wear)) : s.wear;
    var p = (s.inspect && s.inspect.prevWear) || wear;
    prev = side === "right" ? S.shiftDown(p) : p;
    $("inspStage").dataset.side = side;
    $("inspShots").dataset.side = side;
    ROWS.forEach(function (k) { rowSet[k](wear[k]); });
  }

  // 좌우 선택
  var sideBtns = Array.prototype.slice.call($("inspectModal").querySelectorAll(".inspect__side-row .side-option"));
  var selectSide = sole.radioGroup(sideBtns, "aria-checked", function (el) {
    if (side === el.dataset.side) return;
    side = el.dataset.side;
    loadSide();
  });

  // 체감 쿠션 슬라이더 + 이전 값 눈금
  var cushion = $("inspCushion");
  var paintCushion = sole.slider(cushion, $("inspCushionOut"));

  // 특이사항 (여러 개)
  var issueBtns = Array.prototype.slice.call($("inspIssues").querySelectorAll(".side-option"));
  var issueDefaults = issueBtns.map(function (b) { return b.classList.contains("is-selected"); });   // Figma: 뒤꿈치 쏠림
  sole.toggleOptions(issueBtns);

  // 새 밑창 사진 = ‘지금’ 칸 추가 (다시 찍으면 바꿈)
  $("inspPhotoInput").addEventListener("change", function () {
    showFile(this, function (url) {
      var fig = $("inspShots").querySelector(".inspect__shot.is-now");
      if (!fig) {
        fig = document.createElement("figure");
        fig.className = "inspect__shot is-now";
        fig.innerHTML = '<div class="inspect__shot-img"><img class="is-upload" alt="지금 찍은 밑창 사진"></div><figcaption>지금 · 12.08</figcaption>';
        $("inspShots").appendChild(fig);
      }
      fig.querySelector("img").src = url;
    });
    this.value = "";
  });

  function fill() {
    var s = base = S.current();
    var i = s.inspect || {};
    $("inspName").textContent = s.category + " · " + s.brand;
    $("inspModel").textContent = s.model + " · " + s.size + " mm";
    var ph = $("inspPhoto");
    ph.classList.toggle("inspect__photo--empty", !s.photo);
    ph.innerHTML = s.photo
      ? '<img src="' + s.photo + '" width="56" height="56" alt="">'
      : '<img src="assets/icons/shoes-30.svg" width="29" height="19" alt="">';
    $("inspPrev").textContent = i.prev || "—";
    $("inspHours").textContent = i.hours || "—";
    $("inspKm").textContent = i.km || "—";
    $("inspPrevCap").textContent = "이전 · " + (i.prev ? i.prev.slice(5) : "기록 없음");

    var prevCushion = i.cushion != null ? i.cushion : s.cushion[0];
    $("inspCushionLabel").textContent = "현재 체감 쿠션 · 이전 " + prevCushion.toFixed(1) + " (눈금 표시)";
    $("inspCushionPrev").parentNode.style.setProperty("--p", prevCushion / 10);
    cushion.value = Math.round(s.cushion[0]);
    paintCushion();

    var old = $("inspShots").querySelector(".is-now");
    if (old) old.remove();
    issueBtns.forEach(function (b, n) {                        // 특이사항 · 메모도 처음 상태로
      b.classList.toggle("is-selected", issueDefaults[n]);
      b.setAttribute("aria-pressed", String(issueDefaults[n]));
    });
    $("inspMemo").value = "";
    side = S.side();
    selectSide(sideBtns.filter(function (b) { return b.dataset.side === side; })[0]);
    loadSide();
  }

  $("inspectBtn").addEventListener("click", function () { fill(); insp.open(this); });

  $("inspectForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var issues = Array.prototype.slice.call($("inspIssues").querySelectorAll(".is-selected")).map(function (b) { return b.textContent; });
    store("sole.inspections", {
      shoe: base.id, side: side, date: "2026-12-08", wear: { heel: now.heel, fore: now.fore, toe: now.toe },
      cushion: +cushion.value, issues: issues, memo: $("inspMemo").value.trim()
    });
    insp.close("save");
    if (window.soleCalendar) window.soleCalendar.recorded(base.id);   // 지난 점검 = 오늘, 다음 점검 = 오늘 + 주기
    sole.toast("점검 기록을 저장했어요 · 다음 점검 " + base.next[0] + "월 " + base.next[1] + "일");
  });
})();
