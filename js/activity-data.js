/* sole — 활동 기록 데이터 (활동 기록 · 부가 06 활동별 착화감 상세 분석이 같이 씀)
   DESIGN.md 「8. 예시 데이터」 활동 24건(2026.11.10 – 12.08). 기준일 = 12.08(시안 날짜)
   부가 01 착화감 기록 드로어에서 저장한 값(localStorage "sole.fitRecords")을 덮어씀 */
(function () {
  "use strict";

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
  var PART = { toe: "발가락", ball: "발볼", instep: "발등", arch: "아치", heel: "뒤꿈치" };

  function savedRecords() { try { return JSON.parse(localStorage.getItem("sole.fitRecords") || "{}"); } catch (e) { return {}; } }

  // 저장한 기록을 활동 데이터에 덮어씀: 불편감 여부 · 처음 불편 시점 · 메모 줄
  function applySaved(a, r) {
    if (!r) return;
    a.saved = true;
    a.discomfort = !!r.discomfort;
    if (!a.discomfort) { a.first = null; a.note = null; return; }
    var first = r.more && r.more.first;
    a.first = typeof first === "number" ? first : "?";          // "?" = 불편감은 있지만 시점 미기록
    var parts = Object.keys(PART).filter(function (k) { return r.parts && r.parts[k] != null; })
      .map(function (k) { return PART[k] + " " + r.parts[k]; }).join(" · ");
    a.note = (typeof first === "number" ? "착용 후 " + first + "분에 첫 불편감" : "불편감 있음 · 처음 기록 시점 미기록") +
      (parts ? " · " + parts : "");
  }
  var savedAll = savedRecords();
  ACTIVITIES.forEach(function (a) { applySaved(a, savedAll[a.id]); });

  // 21: 자동 수집 값 수정(드로어 ‘수정’) — localStorage "sole.activityEdits" { id: { time, min, km, env, type } }
  try {
    var EDITS = JSON.parse(localStorage.getItem("sole.activityEdits") || "{}");
    ACTIVITIES.forEach(function (a) { var e = EDITS[a.id]; if (e) Object.keys(e).forEach(function (k) { a[k] = e[k]; }); });
  } catch (e) { /* 저장소 없음 */ }
  function saveEdit(a, e) {
    Object.keys(e).forEach(function (k) { a[k] = e[k]; });
    try { var all = JSON.parse(localStorage.getItem("sole.activityEdits") || "{}"); all[a.id] = Object.assign(all[a.id] || {}, e); localStorage.setItem("sole.activityEdits", JSON.stringify(all)); } catch (x) { /* 저장 안 됨 */ }
  }
  function ymd(d) { return d.getFullYear() + "-" + (d.getMonth() < 9 ? "0" : "") + (d.getMonth() + 1) + "-" + (d.getDate() < 10 ? "0" : "") + d.getDate(); }
  function parseYmd(t) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t || ""); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; }

  // 조회 조건 { period: "7" | "30" | "all" | "custom"(from · to), shoe, activity, env } → 걸러진 기록
  function filter(q) {
    return ACTIVITIES.filter(function (a) {
      if (q.period === "custom") {                            // 21: 직접 선택 — from · to (Date, 끝 날 포함)
        if (q.from && a.date < q.from) return false;
        if (q.to && a.date > q.to) return false;
      } else if (q.period && q.period !== "all" && TODAY - a.date >= +q.period * DAY) return false;
      if (q.shoe && a.shoe !== q.shoe) return false;
      if (q.activity && a.type !== q.activity) return false;
      if (q.env && a.env !== q.env && a.surface !== q.env) return false;
      return true;
    });
  }

  window.soleActivity = {
    ACTIVITIES: ACTIVITIES, TYPE: TYPE, PART: PART, TODAY: TODAY, DAY: DAY,
    filter: filter, savedRecords: savedRecords, applySaved: applySaved,
    saveEdit: saveEdit, ymd: ymd, parseYmd: parseYmd, INDOOR: INDOOR
  };
})();
