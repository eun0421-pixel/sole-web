/* sole — 설정 상세 (21단계, Figma 부가 08 설정 상세와 같음)
   데이터 내보내기 · 저장된 사진 · 수집 데이터와 권한 · 기록 삭제 · 기기 연결 관리 · 로그아웃
   값은 예시(DESIGN.md 8장 예시 데이터: 활동 24건 · 신발 7켤레). 권한 · 기기 상태는 이 브라우저에 저장 */
(function () {
  "use strict";
  var sole = window.sole;
  var $ = function (id) { return document.getElementById(id); };
  function load(k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* 저장 안 됨 */ } }

  var modals = {
    export: sole.modal($("exportModal")),
    photos: sole.modal($("photosModal")),
    permissions: sole.modal($("permModal")),
    delete: sole.modal($("deleteModal")),
    device: sole.modal($("deviceModal"))
  };
  document.querySelectorAll("[data-detail]").forEach(function (b) {
    b.addEventListener("click", function () { var m = modals[b.dataset.detail]; if (m) m.open(b); });
  });
  $("deviceManage").addEventListener("click", function (e) { modals.device.open(e.currentTarget); });

  /* ---------- 데이터 내보내기 ---------- */
  var fmtBtns = Array.prototype.slice.call($("exportFormat").querySelectorAll(".side-option"));
  var format = "csv";
  sole.radioGroup(fmtBtns, "aria-checked", function (el) { format = el.dataset.value; });
  var PERIOD_N = { all: 1, "90": 0.75, "30": 0.5 };          // 기간별 대략 비율 (예시)
  function exportCount() {
    var r = PERIOD_N[$("exportPeriod").value];
    return Array.prototype.slice.call($("exportItems").querySelectorAll("input:checked")).reduce(function (s, i) {
      var n = +i.closest(".d-row").querySelector(".d-row__count").dataset.n;
      return s + (i.value === "profile" ? n : Math.round(n * r));
    }, 0);
  }
  function exportSync() {
    var n = exportCount();
    $("exportNote").textContent = "사진은 포함하지 않아요 · " + n + "건";
    $("exportGo").disabled = n === 0;
  }
  $("exportItems").addEventListener("change", exportSync);
  $("exportPeriod").addEventListener("change", exportSync);
  exportSync();
  $("exportForm").addEventListener("submit", function () {
    var items = Array.prototype.slice.call($("exportItems").querySelectorAll("input:checked")).map(function (i) { return i.value; });
    var data = { app: "sole", exported: "2026-12-08", period: $("exportPeriod").value, items: items, note: "시연용 예시 파일" };
    var text = format === "json" ? JSON.stringify(data, null, 2)
      : "항목,기간,건수\n" + items.map(function (k) { return k + "," + data.period + ","; }).join("\n");
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type: format === "json" ? "application/json" : "text/csv" }));
    a.download = "sole-기록-20261208." + format;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    sole.toast(exportCount() + "건을 " + format.toUpperCase() + " 파일로 내보냈어요");
  });

  /* ---------- 저장된 사진 ---------- */
  var PHOTOS = load("sole.photos", {
    foot: [["assets/img/measure-top.png", "위에서 본 발 · 11.02"], ["assets/img/measure-side.png", "옆에서 본 발 · 11.02"]],
    shoe: [["assets/img/shoe-tab-nike.png", "Nike Air Max 1"], ["assets/img/shoe-tab-nb.png", "New Balance 574"], ["assets/img/shoe-tab-asics.png", "ASICS Gel-Kayano 30"], ["assets/img/shoe-tab-ugg.png", "UGG Tasman"]],
    sole: [["assets/img/shoes-sole-nike.png", "Nike 밑창 · 12.08"], ["assets/img/shoes-sole-nike.png", "Nike 밑창 · 11.30"], ["assets/img/shoes-sole-nike.png", "Nike 밑창 · 11.16"]]
  });
  var KIND_NAME = { foot: "발 측정", shoe: "신발", sole: "밑창 점검" };
  var kind = "foot", picked = {};
  var tabs = Array.prototype.slice.call($("photoTabs").querySelectorAll(".side-option"));
  sole.radioGroup(tabs, "aria-selected", function (el) { kind = el.dataset.kind; picked = {}; drawPhotos(); });
  function drawPhotos() {
    tabs.forEach(function (t) { t.textContent = KIND_NAME[t.dataset.kind] + " · " + PHOTOS[t.dataset.kind].length; });
    var list = PHOTOS[kind];
    $("photoGrid").innerHTML = list.length ? list.map(function (p, i) {
      return '<li class="photo-cell' + (picked[i] ? " is-picked" : "") + '"><div class="photo-cell__img"><img src="' + p[0] + '" alt="">' +
        '<label class="d-check"><input type="checkbox" data-i="' + i + '"' + (picked[i] ? " checked" : "") + ' aria-label="' + p[1] + ' 고르기"><span></span></label></div>' +
        '<span class="photo-cell__name">' + p[1] + "</span></li>";
    }).join("") : '<li class="photo-empty">저장된 ' + KIND_NAME[kind] + " 사진이 없어요</li>";
    var n = Object.keys(picked).length;
    $("photoNote").textContent = n ? n + "장 골랐어요 · 지우면 그 사진으로 만든 분석값은 남아요" : "지울 사진을 골라 주세요";
    $("photoDelete").disabled = !n;
  }
  $("photoGrid").addEventListener("change", function (e) {
    var i = e.target.dataset.i; if (i == null) return;
    if (e.target.checked) picked[i] = true; else delete picked[i];
    e.target.closest(".photo-cell").classList.toggle("is-picked", e.target.checked);
    drawPhotos();
    var again = $("photoGrid").querySelector('input[data-i="' + i + '"]'); if (again) again.focus();
  });
  $("photoDelete").addEventListener("click", function () {
    var n = Object.keys(picked).length;
    PHOTOS[kind] = PHOTOS[kind].filter(function (p, i) { return !picked[i]; });
    picked = {}; save("sole.photos", PHOTOS); drawPhotos();
    sole.toast(KIND_NAME[kind] + " 사진 " + n + "장을 지웠어요");
  });
  drawPhotos();

  /* ---------- 수집 데이터와 권한 ---------- */
  var PERM_MSG = { health: "걸음 · 활동 시간을 직접 기록해야 해요", location: "지면 · 실내 · 실외를 직접 골라요", camera: "사진 측정 · 점검을 쓸 수 없어요", notify: "기록 알림을 받지 않아요" };
  var perms = load("sole.perms", {});
  $("permList").querySelectorAll(".toggle").forEach(function (t) {
    var k = t.dataset.perm;
    if (perms[k] === false) t.setAttribute("aria-checked", "false");
    t.addEventListener("click", function () {
      var on = t.getAttribute("aria-checked") !== "true";
      t.setAttribute("aria-checked", String(on));
      perms[k] = on; save("sole.perms", perms);
      sole.toast(on ? "권한을 켰어요" : "권한을 껐어요 · " + PERM_MSG[k]);
    });
  });

  /* ---------- 기록 삭제 ---------- */
  var COUNT = { "7": { activity: 6, comfort: 6, inspect: 1 }, "30": { activity: 24, comfort: 24, inspect: 3 }, all: { activity: 24, comfort: 24, inspect: 19 } };
  function deleteSync() {
    var c = COUNT[$("deletePeriod").value];
    $("deleteItems").querySelectorAll(".d-row__count").forEach(function (el) { el.textContent = c[el.dataset.k] + "건"; });
    var act = $("deleteItems").querySelector('input[value="activity"]').checked;
    var n = 0;
    $("deleteItems").querySelectorAll("input:checked").forEach(function (i) {
      if (i.value === "comfort" && act) return;                // 활동을 지우면 착화감도 같이 — 두 번 세지 않음
      n += c[i.value];
    });
    $("deleteSummary").querySelector("strong").textContent = n + "건";
    $("deleteGo").disabled = n === 0;
  }
  $("deleteItems").addEventListener("change", deleteSync);
  $("deletePeriod").addEventListener("change", deleteSync);
  deleteSync();
  $("deleteForm").addEventListener("submit", function () {
    sole.toast($("deleteSummary").querySelector("strong").textContent + "을 지웠어요 · 시연 화면이라 예시 기록은 다시 보여요");
  });

  /* ---------- 기기 연결 관리 ---------- */
  var devices = load("sole.devices", { watch: true, phone: true, garmin: false });
  function drawDevices() {
    var on = 0;
    $("deviceList").querySelectorAll(".d-row").forEach(function (row) {
      var k = row.dataset.device, c = devices[k];
      if (c) on++;
      row.classList.toggle("is-off", !c);
      var st = row.querySelector(".collection-status");
      st.classList.toggle("collection-status--off", !c);
      st.lastChild.textContent = c ? "자동 수집" : "연동되지 않음";   // Collection Status 고정 라벨 (Figma)
      row.querySelector("[data-toggle-device]").textContent = c ? "연결 해제" : "연결하기";
    });
    $("deviceSub").textContent = on + "개 연결됨 · " + $("syncTime").textContent + " 동기화";
    var items = document.querySelectorAll(".device-pill__item"), divs = document.querySelectorAll(".device-pill__divider");
    items[0].style.display = devices.watch ? "" : "none"; divs[0].style.display = devices.watch ? "" : "none";
    items[1].style.display = devices.phone ? "" : "none";
  }
  $("deviceList").addEventListener("click", function (e) {
    var b = e.target.closest("[data-toggle-device]"); if (!b) return;
    var row = b.closest(".d-row"), k = row.dataset.device;
    devices[k] = !devices[k]; save("sole.devices", devices); drawDevices();
    sole.toast(row.querySelector(".d-row__name").textContent + (devices[k] ? " 연결했어요" : " 연결을 해제했어요"));
    b.focus();
  });
  $("syncNow").addEventListener("click", function () {
    var d = new Date(), t = (d.getHours() < 10 ? "0" : "") + d.getHours() + ":" + (d.getMinutes() < 10 ? "0" : "") + d.getMinutes();
    $("syncTime").textContent = t; drawDevices();
    sole.toast("동기화했어요 · " + t);
  });
  drawDevices();

  /* ---------- 로그아웃 ---------- */
  var logout = $("logoutDialog"), logoutBtn = $("logoutBtn");
  logoutBtn.addEventListener("click", function () { logout.showModal(); });
  logout.addEventListener("click", function (e) { if (e.target === logout) logout.close("cancel"); });
  logout.addEventListener("close", function () {
    if (logout.returnValue === "confirm") sole.toast("로그아웃했어요 · 시연 화면이라 이 화면에 그대로 있어요");
    logout.returnValue = ""; logoutBtn.focus();
  });
})();
