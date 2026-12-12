/* sole — 나의 신발
   - 신발 탭(가로 스크롤 · 양끝 흐림 · 넘기기 버튼) → 아래 카드 5장 값 바꾸기
   - 왼쪽 · 오른쪽 신발 전환 (밑창 좌우 반전)
   - 체감 쿠션 눈금 링(41칸) 그리기
   Figma 값은 Nike 일상 운동화 · 왼쪽 신발 하나뿐. 나머지는 예시 값이라 고를 때 토스트로 알림 */
(function () {
  "use strict";

  var sole = window.sole;
  var $ = function (id) { return document.getElementById(id); };

  var LEVEL = { "낮음": 1, "보통": 2, "높음": 3 };
  // Figma 마모 표시 이미지가 나타내는 단계 — 이 단계일 때 불투명도 1
  var FIGMA_LEVEL = { fore: 2, heel: 3, toe: 1 };
  var AREA = { fore: "앞꿈치 안쪽", heel: "뒤꿈치 바깥쪽", toe: "엄지 끝" };

  // figma: true 는 Figma 시안 값 그대로, 나머지는 예시
  var SHOES = [
    { id: "nike", figma: true, category: "일상 운동화", brand: "Nike", model: "Air Max 1 Ultra Moire", size: 235,
      photo: "assets/img/shoe-tab-nike.png", since: "2026.03.02",
      cushion: [7.4, 9.0], stats: [128, 486, 612], share: [98, 19],
      next: [12, 14, 14, "11월 30일"],
      wear: { fore: "보통", heel: "높음", toe: "낮음" }, wearRight: { fore: "낮음", heel: "보통", toe: "낮음" },
      // 부가 03 밑창 점검 기록 (Figma 504:43475) — 이전 점검 값
      inspect: { prev: "2026.11.30", hours: "18h 40m", km: "42.6 km", cushion: 7.8,
                 prevWear: { heel: "보통", fore: "보통", toe: "낮음" } } },
    { id: "nb", category: "일상 운동화", brand: "New Balance", model: "574 Core", size: 235,
      photo: "assets/img/shoe-tab-nb.png", since: "2025.11.18",
      cushion: [6.1, 8.6], stats: [96, 301, 388], share: [72, 4],
      next: [12, 20, 14, "12월 6일"],
      wear: { fore: "보통", heel: "보통", toe: "낮음" } },
    { id: "asics", category: "러닝화", brand: "ASICS", model: "Gel-Kayano 30", size: 240,
      photo: "assets/img/shoe-tab-asics.png", since: "2026.05.10",
      cushion: [8.2, 9.2], stats: [64, 118, 702], share: [22, 74],
      next: [12, 17, 10, "12월 7일"],
      wear: { fore: "높음", heel: "보통", toe: "보통" } },
    { id: "ugg", category: "슬립온", brand: "UGG", model: "Tasman", size: 235,
      photo: "assets/img/shoe-tab-ugg.png", since: "2026.10.03",
      cushion: [7.9, 8.4], stats: [41, 133, 86], share: [61, 0],
      next: [12, 24, 30, "11월 24일"],
      wear: { fore: "낮음", heel: "낮음", toe: "낮음" } },
    { id: "salomon", category: "등산화", brand: "Salomon", model: "X Ultra 4", size: 240,
      photo: null, since: "2025.04.12",
      cushion: [7.0, 8.8], stats: [23, 142, 215], share: [118, 3],
      next: [12, 28, 30, "11월 28일"],
      wear: { fore: "보통", heel: "높음", toe: "보통" } },
    { id: "teva", category: "샌들", brand: "Teva", model: "Hurricane XLT2", size: 235,
      photo: null, since: "2025.06.01",
      cushion: [6.5, 7.5], stats: [37, 98, 120], share: [64, 0],
      next: [3, 1, 90, "9월 1일"],
      wear: { fore: "보통", heel: "보통", toe: "낮음" } },
    { id: "clarks", category: "구두", brand: "Clarks", model: "Desert Boot", size: 235,
      photo: null, since: "2024.09.09",
      cushion: [5.2, 6.8], stats: [152, 610, 254], share: [210, 0],
      next: [12, 12, 14, "11월 28일"],
      wear: { fore: "낮음", heel: "높음", toe: "낮음" } }
  ];

  function cushionStatus(v) { return v >= 8 ? "좋음" : v >= 6 ? "보통" : "낮음"; }
  function fmt(n) { return (Math.round(n * 10) / 10).toFixed(1); }

  /* ---------- 부가 02에서 등록한 신발 (이 브라우저에 저장된 것) ---------- */
  var TODAY = new Date(2026, 11, 8);                          // 기준일 12.08 (활동 기록 · 03 점검 기록 · 달력과 같음)
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function fromRecord(r, n) {
    var since = r.since ? new Date(r.since + "T00:00") : TODAY;
    var next = new Date(Math.max(since, TODAY) + 14 * 86400000);   // 등록 뒤 첫 점검 = 14일 뒤
    var c = r.firstCushion !== "" && r.firstCushion != null ? +r.firstCushion : (r.condition === "새 신발" ? 10 : 8);
    return {
      id: "user-" + n, user: true, category: r.type || "기타", brand: r.brand, model: r.model, size: r.size,
      photo: r.photo || null, since: r.since ? r.since.replace(/-/g, ".") : "",
      cushion: [c, c], stats: [0, 0, 0], share: [0, 0],
      next: [next.getMonth() + 1, next.getDate(), 14, "기록 없음"],
      wear: { fore: "낮음", heel: "낮음", toe: "낮음" }
    };
  }
  function savedShoes() { try { return JSON.parse(localStorage.getItem("sole.shoes.added") || "[]"); } catch (e) { return []; } }
  savedShoes().forEach(function (r, n) { SHOES.push(fromRecord(r, n)); });

  var current = SHOES[0];
  var side = "left";

  /* ---------- 신발 탭 ---------- */
  var list = $("shoeTabList");
  var tabs = [];
  function tabHTML(s) {
    var on = s === current;
    var photo = s.photo
      ? '<span class="shoe-tab__photo"><img src="' + esc(s.photo) + '" width="64" height="64" alt=""></span>'
      : '<span class="shoe-tab__photo shoe-tab__photo--empty"><img src="assets/icons/shoes-30.svg" width="29" height="19" alt=""></span>';
    return '<button class="shoe-tab' + (on ? " is-selected" : "") + '" type="button" role="tab"' +
      ' aria-selected="' + on + '" aria-controls="shoePanel" id="stab-' + s.id + '" data-shoe="' + s.id + '">' +
      photo +
      '<span class="shoe-tab__text"><span class="shoe-tab__label">' + esc(s.category + " · " + s.brand) + "</span>" +
      '<span class="shoe-tab__info">' + esc(s.model) + " · " + s.size + " mm · 쿠션 " + cushionStatus(s.cushion[0]) + "</span></span>" +
      "</button>";
  }
  function buildTabs() {
    list.innerHTML = SHOES.map(tabHTML).join("");
    tabs = Array.prototype.slice.call(list.querySelectorAll(".shoe-tab"));
    sole.radioGroup(tabs, "aria-selected", function (el) {
      var s = SHOES.filter(function (x) { return x.id === el.dataset.shoe; })[0];
      if (s === current) return;
      current = s;
      $("shoePanel").setAttribute("aria-labelledby", el.id);
      el.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
      render();
      if (s.user) sole.toast("새로 등록한 신발이라 아직 착용 기록이 없어요");
      else if (!s.figma) sole.toast("Figma 시안에는 Nike 일상 운동화 값만 있어요 · 예시 값으로 보여 줘요");
    });
    var sub = document.querySelector(".shoes-head__sub");
    if (sub) sub.textContent = "보유 신발 " + SHOES.length + "켤레 · 선택한 신발의 착용 기록과 상태를 확인하세요";
  }
  buildTabs();

  /* ---------- 탭 가로 스크롤: 양끝 흐림 + 넘기기 ---------- */
  var tabsBox = $("shoeTabs");
  var scroller = $("shoeTabsScroll");
  var prevBtn = $("tabsPrev");
  var nextBtn = $("tabsNext");
  function updateEdges() {
    var max = scroller.scrollWidth - scroller.clientWidth;
    var canPrev = scroller.scrollLeft > 1;
    var canNext = scroller.scrollLeft < max - 1;
    tabsBox.classList.toggle("can-prev", canPrev);
    tabsBox.classList.toggle("can-next", canNext);
    prevBtn.hidden = !canPrev;
    nextBtn.hidden = !canNext;
  }
  function page(dir) { scroller.scrollBy({ left: dir * Math.max(160, scroller.clientWidth * 0.7), behavior: "smooth" }); }
  prevBtn.addEventListener("click", function () { page(-1); });
  nextBtn.addEventListener("click", function () { page(1); });
  scroller.addEventListener("scroll", updateEdges, { passive: true });
  window.addEventListener("resize", updateEdges);
  // 세로 휠을 가로 스크롤로 (트랙패드 가로 이동은 그대로)
  scroller.addEventListener("wheel", function (e) {
    if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
    var max = scroller.scrollWidth - scroller.clientWidth;
    if ((e.deltaY < 0 && scroller.scrollLeft <= 0) || (e.deltaY > 0 && scroller.scrollLeft >= max)) return;
    e.preventDefault();
    scroller.scrollLeft += e.deltaY;
  }, { passive: false });

  /* ---------- 왼쪽 · 오른쪽 ---------- */
  var sideBtns = Array.prototype.slice.call(document.querySelectorAll(".wear-controls .side-option"));
  sole.radioGroup(sideBtns, "aria-checked", function (el) {
    if (el.dataset.side === side) return;
    side = el.dataset.side;
    render();
    // 21: 오른쪽 신발 = Figma ‘나의 신발 · 오른쪽 신발’(밑창 그림 좌우 반전 + wearRight 값)
  });

  /* ---------- 눈금 링 (41칸 · 0–10점, 한 칸 0.25점) ---------- */
  var SVGNS = "http://www.w3.org/2000/svg";
  var ticksSvg = $("gaugeTicks");
  var ticks = [];
  for (var i = 0; i <= 40; i++) {
    var a = Math.PI * (1 - i / 40);                   // 180° → 0°
    var c = Math.cos(a), s = Math.sin(a);
    var ln = document.createElementNS(SVGNS, "line");
    ln.setAttribute("x1", (210 + 164 * c).toFixed(2));
    ln.setAttribute("y1", (167 - 164 * s).toFixed(2));
    ln.setAttribute("x2", (210 + 136 * c).toFixed(2));
    ln.setAttribute("y2", (167 - 136 * s).toFixed(2));
    ticksSvg.appendChild(ln);
    ticks.push(ln);
  }
  function drawGauge(now, first) {
    ticks.forEach(function (ln, idx) {
      var v = idx * 0.25;
      // 현재 쿠션까지 진한 갈색 · 줄어든 구간 흰색 · 처음 착용 위 옅은 주황 (Figma 30 · 7 · 4칸)
      // Figma 변수: chart/shoe/daily · surface/card/default · chart/grid/warm
      ln.style.stroke = v <= now ? "var(--color-chart-shoe-daily)" : v <= first ? "var(--color-surface-card-default)" : "var(--color-chart-grid-warm)";
    });
  }

  /* ---------- 화면 값 바꾸기 ---------- */
  function setText(id, t) { $(id).textContent = t; }

  function render() {
    var s = current;
    var now = s.cushion[0], first = s.cushion[1];
    var wear = side === "right" ? (s.wearRight || shiftDown(s.wear)) : s.wear;

    // 신발 손상 상태
    setText("wearSub", s.brand + " " + s.model + " · " + (side === "left" ? "왼쪽" : "오른쪽") + " 신발");
    $("wearStage").dataset.side = side;
    setLevel("wearFore", wear.fore);
    setLevel("wearHeel", wear.heel);
    setBlob("fore", wear.fore);
    setBlob("heel", wear.heel);
    setBlob("toe", wear.toe);
    setText("wearCaption", "밑창 사진 위 마모 표시: 앞꿈치 안쪽 마모 " + wear.fore + ", 뒤꿈치 바깥쪽 마모 " + wear.heel + ", 엄지 끝 마모 " + wear.toe);

    // 체감 쿠션 변화
    setText("cushionTag", "쿠션 상태 · " + cushionStatus(now));
    setText("cushionSub", s.category + " · 처음 착용 대비");
    setText("cushionDelta", (now - first < 0 ? "-" : "+") + fmt(Math.abs(now - first)));
    setText("cushionNowSmall", fmt(now));
    setText("cushionNow", fmt(now));
    setText("cushionFirst", fmt(first));
    drawGauge(now, first);
    $("gauge").setAttribute("aria-label", "체감 쿠션: 처음 착용 " + fmt(first) + "점에서 현재 " + fmt(now) + "점, " + fmt(Math.abs(first - now)) + "점 줄어듦");

    // 누적 착용
    var cnt = s.stats[0], hrs = s.stats[1], km = s.stats[2];
    setText("wearSince", s.since + "부터");
    setText("statCount", cnt);
    setText("statHours", hrs + "h");
    setText("statKm", km + "km");
    setText("statPerHour", fmt(cnt ? hrs / cnt : 0) + "h");   // 새로 등록한 신발 = 기록 0회
    setText("statPerKm", fmt(cnt ? km / cnt : 0) + "km");

    // 활동 비중
    var walk = s.share[0], run = s.share[1], total = walk + run;
    var wp = total ? Math.round(walk / total * 100) : 0, rp = total ? 100 - wp : 0;
    setText("shareSub", s.category + " · 이동 시간 기준 · 총 " + total + "h");
    $("ratioWalk").style.flexGrow = wp;
    $("ratioRun").style.flexGrow = rp;
    $("ratioRun").hidden = rp === 0;
    $("ratioBar").setAttribute("aria-label", "걷기 " + wp + "%, 달리기 " + rp + "%");
    setText("walkLabel", "걷기 · " + walk + "h");
    setText("walkPct", wp + "%");
    setText("runLabel", "달리기 · " + run + "h");
    setText("runPct", rp + "%");

    // 다음 점검
    setText("nextMonth", s.next[0]);
    setText("nextDay", s.next[1]);
    setText("nextCycle", s.next[2] + "일마다 점검 · 지난 점검 " + s.next[3]);
    setText("nextArea", AREA[worst(wear)]);
  }

  function setLevel(id, lv) {
    var el = $(id);
    el.textContent = "마모 " + lv;
    el.classList.toggle("text-accent", lv === "높음");
  }
  function setBlob(spot, lv) {
    var op = Math.min(1, LEVEL[lv] / FIGMA_LEVEL[spot]);
    var sel = spot === "heel" ? ".wear-heat__blob--glow, .wear-heat__blob--core" : ".wear-heat__blob--" + spot;
    $("wearStage").querySelectorAll(sel).forEach(function (b) { b.style.opacity = op; });
  }
  function worst(w) {
    var best = "heel";                                        // 같으면 뒤꿈치 우선
    ["fore", "toe"].forEach(function (k) { if (LEVEL[w[k]] > LEVEL[w[best]]) best = k; });
    return best;
  }
  function shiftDown(w) {                                     // 오른쪽 예시: 뒤꿈치 한 단계 낮게
    var names = ["낮음", "보통", "높음"];
    return { fore: w.fore, heel: names[Math.max(0, LEVEL[w.heel] - 2)], toe: w.toe };
  }

  /* ---------- 아직 연결 전인 버튼 ---------- */
  /* ---------- 21: 이전 점검 비교 (모달 M 945) ---------- */
  var cmpModal = sole.modal($("compareModal"));
  var NAMES = ["낮음", "보통", "높음"];
  function prevWearOf(s, w) {                                 // Figma 값(Nike 왼쪽)은 03 점검 기록의 이전 값, 나머지는 한 단계 낮게(예시)
    if (s.inspect && side === "left") return s.inspect.prevWear;
    var p = {}; Object.keys(w).forEach(function (k) { p[k] = k === worst(w) ? NAMES[Math.max(0, LEVEL[w[k]] - 2)] : w[k]; }); return p;
  }
  function artFor(box, w) {
    var art = document.querySelector("#wearStage .wear-art").cloneNode(true);
    box.innerHTML = ""; box.appendChild(art);
    box.dataset.side = side;
    [["fore", ".wear-heat__blob--fore"], ["toe", ".wear-heat__blob--toe"], ["heel", ".wear-heat__blob--glow, .wear-heat__blob--core"]].forEach(function (p) {
      art.querySelectorAll(p[1]).forEach(function (b) { b.style.opacity = Math.min(1, LEVEL[w[p[0]]] / FIGMA_LEVEL[p[0]]); });
    });
    art.querySelectorAll(".wear-leader").forEach(function (l) { l.remove(); });
  }
  function change(a, b, higherIsWorse) {
    if (a === b) return '<span class="is-same">그대로</span>';
    var worse = higherIsWorse ? b > a : b < a;
    return '<span class="' + (worse ? "is-up" : "") + '">' + (b > a ? "▲" : "▼") + " " + (typeof a === "number" ? fmt(Math.abs(b - a)) + "점" : "한 단계") + "</span>";
  }
  $("compareBtn").addEventListener("click", function (e) {
    var s = current, w = side === "right" ? (s.wearRight || shiftDown(s.wear)) : s.wear, pw = prevWearOf(s, w);
    var prevDate = s.inspect ? s.inspect.prev : "2026.11.24";
    var pc = s.inspect ? s.inspect.cushion : Math.min(10, s.cushion[0] + 0.4);
    setText("compareSub", s.brand + " " + s.model + " · " + (side === "left" ? "왼쪽" : "오른쪽") + " 신발");
    setText("cmpPrevDate", prevDate);
    artFor($("cmpPrevArt"), pw); artFor($("cmpNowArt"), w);
    var rows = [["체감 쿠션", fmt(pc) + "점", fmt(s.cushion[0]) + "점", change(pc, s.cushion[0], false)]];
    [["heel", "뒤꿈치 바깥쪽"], ["fore", "앞꿈치 안쪽"], ["toe", "엄지 끝"]].forEach(function (r) {
      rows.push([r[1] + " 마모", pw[r[0]], w[r[0]], change(LEVEL[pw[r[0]]], LEVEL[w[r[0]]], true).replace(/[0-9.]+점/, "한 단계")]);
    });
    rows.push(["점검 사이 착용", "", s.inspect ? s.inspect.hours + " · " + s.inspect.km : "—", ""]);
    $("compareRows").innerHTML = rows.map(function (r) {
      return "<tr><th scope=\"row\">" + r[0] + "</th><td>" + r[1] + "</td><td><strong>" + r[2] + "</strong></td><td>" + r[3] + "</td></tr>";
    }).join("");
    cmpModal.open(e.currentTarget);
  });
  // 점검 달력: js/shoe-calendar.js

  render();
  updateEdges();

  // 부가 02 · 03 (js/shoe-forms.js)에서 지금 고른 신발 · 좌우를 읽음
  window.soleShoes = {
    current: function () { return current; },
    side: function () { return side; },
    render: render, shiftDown: shiftDown, list: SHOES, TODAY: TODAY,
    // 부가 02 신발 등록 → 탭 끝에 붙이고 그 신발을 고름
    addShoe: function (r) {
      var s = fromRecord(r, savedShoes().length - 1);
      SHOES.push(s);
      current = s;
      buildTabs();
      $("shoePanel").setAttribute("aria-labelledby", "stab-" + s.id);
      render();
      updateEdges();
      var el = $("stab-" + s.id);
      el.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
      el.focus();
    }, cushionStatus: cushionStatus,
    LEVEL: LEVEL, FIGMA_LEVEL: FIGMA_LEVEL, AREA: AREA
  };
})();
