/* 나의 신발 — 점검 달력 (Figma 시안 없음 → 제안안)
   - ‘다음 점검’ 카드의 달력 아이콘으로 열림. 지금 고른 신발의 점검 일정을 월 단위로 보여 줌
   - 점검 완료(지난 점검부터 주기만큼 거꾸로 · 03에서 저장한 날) · 다음 점검 · 주기 예정 · 오늘
   - 날짜를 고르면 아래에 설명 + 할 일: 다음 점검일 = ‘점검 기록하기’(03 열기), 오늘 이후 다른 날 = ‘이 날로 다음 점검 옮기기’
   - 03에서 점검을 저장하면 지난 점검 = 오늘, 다음 점검 = 오늘 + 주기 로 바뀜
   일정 변경은 이 브라우저에 저장 (localStorage "sole.inspectSchedule") */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var S = window.soleShoes;
  var KEY = "sole.inspectSchedule";
  var DAY = 86400000;
  var TODAY = S.TODAY;                                         // 2026.12.08
  var WD = ["일", "월", "화", "수", "목", "금", "토"];

  function d0(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function addDays(d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }
  function same(a, b) { return a && b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate(); }
  function iso(d) { return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function fromIso(t) { var p = t.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function kor(d) { return (d.getMonth() + 1) + "월 " + d.getDate() + "일"; }
  function korW(d) { return kor(d) + " (" + WD[d.getDay()] + ")"; }

  function load() { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { return {}; } }
  function save(all) { try { localStorage.setItem(KEY, JSON.stringify(all)); } catch (e) { /* 저장 못 해도 화면은 바뀜 */ } }
  function inspections(id) {
    try {
      return JSON.parse(localStorage.getItem("sole.inspections") || "[]")
        .filter(function (r) { return r.shoe === id && r.date; }).map(function (r) { return fromIso(r.date); });
    } catch (e) { return []; }
  }

  /* ---------- 신발 하나의 일정: s.next = [월, 일, 주기, "지난 점검 글자"] → 날짜 ---------- */
  function sched(s) {
    if (s.sched) return s.sched;
    var m = s.next[0], d = s.next[1];
    var next = new Date(TODAY.getFullYear(), m - 1, d);
    if (next < addDays(TODAY, -s.next[2])) next = new Date(TODAY.getFullYear() + 1, m - 1, d);   // 3월 1일 = 내년
    var hit = /(\d+)월 (\d+)일/.exec(s.next[3] || ""), last = null;
    if (hit) {
      last = new Date(TODAY.getFullYear(), +hit[1] - 1, +hit[2]);
      if (last > TODAY) last = new Date(TODAY.getFullYear() - 1, +hit[1] - 1, +hit[2]);
    }
    // orig = 데이터에 있던 지난 점검 (점검 이력은 여기서 주기만큼 거꾸로 — 새로 기록해도 안 밀림)
    return (s.sched = { next: next, last: last, orig: last, cycle: s.next[2] });
  }
  function setSched(s, next, last) {
    var sc = sched(s);
    sc.next = next;
    if (last) sc.last = last;
    s.next = [next.getMonth() + 1, next.getDate(), sc.cycle, sc.last ? kor(sc.last) : s.next[3]];
  }
  function since(s) { var p = (s.since || "").split("."); return p.length === 3 ? new Date(+p[0], +p[1] - 1, +p[2]) : null; }

  // 점검 완료한 날: 지난 점검부터 주기만큼 거꾸로(사용 시작일까지) + 03에서 저장한 날
  function doneDays(s) {
    var sc = sched(s), out = inspections(s.id), start = since(s);
    if (sc.last) out.push(sc.last);
    if (sc.orig) {
      for (var k = 0, d = sc.orig; k < 30; k++, d = addDays(d, -sc.cycle)) {
        if (start && d < start) break;
        out.push(d);
      }
    }
    return out;
  }
  function kind(s, d) {
    var sc = sched(s);
    if (same(d, sc.next)) return "next";
    if (doneDays(s).some(function (x) { return same(x, d); })) return "done";
    var diff = Math.round((d0(d) - sc.next) / DAY);
    if (diff > 0 && diff % sc.cycle === 0) return "plan";
    return "";
  }

  // 저장해 둔 일정 변경을 신발 값에 반영
  var saved = load();
  S.list.forEach(function (s) {
    var o = saved[s.id];
    if (o && o.next) setSched(s, fromIso(o.next), o.last ? fromIso(o.last) : null);
  });
  S.render();

  /* ---------- 달력 ---------- */
  var modal = sole.modal($("calModal"));
  var grid = $("calGrid");
  var shoe = null, view = null, picked = null;

  function draw(focus) {
    var y = view.getFullYear(), m = view.getMonth();
    $("calMonth").textContent = y + "년 " + (m + 1) + "월";
    grid.querySelectorAll(".cal__week:not(:first-child)").forEach(function (r) { r.remove(); });
    var first = new Date(y, m, 1), start = addDays(first, -first.getDay());
    for (var w = 0; w < 6; w++) {
      var row = document.createElement("div");
      row.className = "cal__week"; row.setAttribute("role", "row");
      for (var i = 0; i < 7; i++) {
        var d = addDays(start, w * 7 + i), k = kind(shoe, d), sel = same(d, picked);
        var b = document.createElement("button");
        b.type = "button";
        b.className = "cal__day" + (d.getMonth() !== m ? " is-out" : "") + (same(d, TODAY) ? " is-today" : "") + (k ? " is-" + k : "");
        b.setAttribute("role", "gridcell");
        b.setAttribute("aria-selected", String(sel));
        b.tabIndex = sel ? 0 : -1;
        b.dataset.date = iso(d);
        b.setAttribute("aria-label", korW(d) + (same(d, TODAY) ? ", 오늘" : "") +
          ({ next: ", 다음 점검", done: ", 점검 완료", plan: ", 주기 예정" }[k] || ""));
        b.innerHTML = '<span class="cal__num">' + d.getDate() + '</span><span class="cal__mark" aria-hidden="true"></span>';
        row.appendChild(b);
      }
      grid.appendChild(row);
    }
    detail();
    if (focus) { var cur = grid.querySelector('[aria-selected="true"]'); if (cur) cur.focus(); }
  }

  function pick(d, focus) {
    picked = d0(d);
    if (picked.getMonth() !== view.getMonth() || picked.getFullYear() !== view.getFullYear()) view = new Date(picked.getFullYear(), picked.getMonth(), 1);
    draw(focus);
  }

  function action(label, fn) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "button-secondary";
    b.textContent = label;
    b.addEventListener("click", fn);
    $("calActions").appendChild(b);
  }

  function detail() {
    var sc = sched(shoe), k = kind(shoe, picked);
    var dd = Math.round((picked - TODAY) / DAY);
    var rel = dd === 0 ? "오늘" : dd > 0 ? dd + "일 뒤" : -dd + "일 전";
    $("calDayTitle").textContent = korW(picked) + " · " + rel;
    $("calActions").innerHTML = "";
    var text;
    if (k === "next") {
      text = (dd < 0 ? "다음 점검일이 지났어요. " : "다음 점검일이에요. ") + "밑창 사진을 찍어 마모 상태를 기록해 주세요.";
      action("점검 기록하기", function () { modal.close(); $("inspectBtn").click(); });
    } else if (k === "done") {
      text = same(picked, sc.last) || inspections(shoe.id).some(function (x) { return same(x, picked); })
        ? "점검을 기록한 날이에요. 지난 점검으로 다음 점검일을 계산해요." : "점검을 기록한 날이에요.";
    } else if (k === "plan") {
      text = "점검 주기(" + sc.cycle + "일)에 따라 돌아오는 날이에요. 다음 점검을 마치면 다시 계산해요.";
    } else if (dd >= 0) {
      text = "점검 일정이 없는 날이에요.";
      action("이 날로 다음 점검 옮기기", function () { move(picked); });
    } else {
      text = "점검 기록이 없는 날이에요.";
    }
    if (k === "plan") action("이 날로 다음 점검 옮기기", function () { move(picked); });
    $("calDayText").textContent = text;
  }

  function move(d) {
    setSched(shoe, d0(d));
    var all = load();
    all[shoe.id] = { next: iso(sched(shoe).next), last: sched(shoe).last ? iso(sched(shoe).last) : null };
    save(all);
    S.render();
    draw(true);
    sole.toast("다음 점검을 " + kor(d) + "로 옮겼어요");
  }

  function open(from) {
    shoe = S.current();
    var sc = sched(shoe);
    $("calSub").textContent = shoe.brand + " " + shoe.model + " · " + sc.cycle + "일마다 점검";
    view = new Date(sc.next.getFullYear(), sc.next.getMonth(), 1);
    picked = d0(sc.next);
    draw(false);
    modal.open(from);
    var cur = grid.querySelector('[aria-selected="true"]');
    if (cur) cur.focus();
  }

  grid.addEventListener("click", function (e) {
    var b = e.target.closest(".cal__day");
    if (b) pick(fromIso(b.dataset.date), true);
  });
  grid.addEventListener("keydown", function (e) {
    if (!e.target.classList.contains("cal__day")) return;
    var step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
    var d = picked;
    if (step) d = addDays(picked, step);
    else if (e.key === "Home") d = addDays(picked, -picked.getDay());
    else if (e.key === "End") d = addDays(picked, 6 - picked.getDay());
    else if (e.key === "PageUp") d = new Date(picked.getFullYear(), picked.getMonth() - 1, Math.min(picked.getDate(), 28));
    else if (e.key === "PageDown") d = new Date(picked.getFullYear(), picked.getMonth() + 1, Math.min(picked.getDate(), 28));
    else return;
    e.preventDefault();
    pick(d, true);
  });
  $("calPrev").addEventListener("click", function () { view = new Date(view.getFullYear(), view.getMonth() - 1, 1); picked = new Date(view); draw(false); });
  $("calNext").addEventListener("click", function () { view = new Date(view.getFullYear(), view.getMonth() + 1, 1); picked = new Date(view); draw(false); });
  $("calToday").addEventListener("click", function () { pick(TODAY, true); });
  $("calendarBtn").addEventListener("click", function () { open(this); });

  // 부가 03 점검 기록을 저장하면: 지난 점검 = 오늘, 다음 점검 = 오늘 + 주기
  window.soleCalendar = {
    recorded: function (id) {
      var s = S.list.filter(function (x) { return x.id === id; })[0];
      if (!s) return;
      var cyc = sched(s).cycle;
      setSched(s, addDays(TODAY, cyc), TODAY);
      var all = load();
      all[id] = { next: iso(sched(s).next), last: iso(TODAY) };
      save(all);
      S.render();
    }
  };
})();
