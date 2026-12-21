/* 위커피 운영 도구 통합 쉘 (1단계 · 테스트)
 * 주소: /페이지?page=<영역>/<메뉴>&나머지 값
 * 필요: supabase-js@2, <div id="wcShell"></div>
 * DB: wc_me(), wc_admin_list(), wc_set_job(), wc_set_perm(), wc_job_perms, admin_activity_feed()
 */
(function () {
  "use strict";
  var BASE = ((document.currentScript && document.currentScript.src) || "").replace(/[^\/]*$/, ""); // 같은 커밋의 wds-bundle.json을 불러와요
  var SB_URL = "https://dqvzowmhxorxhiqoibmk.supabase.co", SB_KEY = "sb_publishable_DSi3rGnuQhy6OtML_3ukEA_7ptfaoK-";
  var LOGO_SVG = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"814\" height=\"160\" viewBox=\"0 0 814 160\"><defs><linearGradient id=\"wcg\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#ADE74E\"/><stop offset=\".5\" stop-color=\"#3ADFD7\"/><stop offset=\"1\" stop-color=\"#3376FB\"/></linearGradient></defs><g><path fill=\"url(#wcg)\" fill-rule=\"evenodd\" transform=\"matrix(0.0997 0 0 0.0997 -8.37 -18.54)\" d=\"M1002.1 1521.9 C986.9 1535.2 960.6 1585.3 944.9 1605.7 C891.8 1674.7 825.0 1736.3 742.3 1767.0 C521.9 1848.8 313.1 1700.4 206.6 1514.5 C42.0 1227.3 44.6 757.7 201.7 468.2 C290.6 304.4 453.3 173.3 647.9 186.9 C690.4 189.9 733.4 200.0 771.8 219.1 C842.0 254.0 899.8 310.5 945.8 373.2 C963.6 397.5 981.9 434.3 1001.3 454.7 C1024.0 429.1 1040.7 392.5 1062.8 364.6 C1124.5 286.5 1205.6 216.3 1305.4 194.8 C1559.4 140.4 1755.8 340.7 1841.8 558.4 C1863.4 613.1 1896.1 705.4 1889.4 763.5 C1877.8 864.4 1752.1 889.9 1670.2 874.8 C1639.3 869.2 1609.7 855.6 1584.2 837.5 C1531.4 799.9 1517.7 743.5 1498.1 685.8 C1485.8 649.4 1473.3 613.6 1455.8 579.3 C1446.9 561.6 1437.1 539.8 1422.9 526.1 C1352.7 577.8 1266.4 782.5 1236.6 867.4 C1228.3 890.8 1196.8 969.6 1196.1 989.0 C1195.6 1001.1 1228.7 1089.6 1235.2 1107.0 C1268.5 1195.7 1303.1 1284.1 1353.0 1365.1 C1370.9 1394.1 1391.1 1433.4 1418.0 1454.5 C1432.1 1442.0 1442.8 1421.7 1452.2 1405.0 C1504.9 1311.3 1500.5 1192.4 1595.5 1130.3 C1681.8 1074.0 1875.9 1079.8 1889.4 1211.0 C1895.3 1268.4 1866.4 1354.6 1846.2 1408.8 C1765.8 1624.2 1555.1 1836.3 1306.0 1780.7 C1205.0 1758.1 1123.8 1689.9 1061.9 1609.5 C1040.7 1582.1 1025.0 1546.9 1002.1 1521.9 Z M524.9 502.9 C502.6 542.8 484.3 670.4 478.9 719.7 C460.4 888.1 461.1 1059.7 490.4 1227.1 C502.3 1294.9 531.7 1401.3 580.8 1451.2 C651.9 1392.1 737.0 1193.7 767.4 1103.6 C774.3 1083.1 804.8 1004.0 804.3 988.0 C803.8 969.1 787.7 937.9 781.5 919.0 C760.7 855.6 736.6 792.5 709.3 731.6 C678.1 661.8 601.1 527.4 524.9 502.9 Z\"/><g fill=\"#1A1A1A\" transform=\"matrix(1.511 0 0 1.511 119.63 -33.06)\"><path d=\"M67.7,48.13h11.59l11.15,38.27h.37l10.42-38.27h9.99l10.5,38.27h.37l11.15-38.27h11.59l-16.91,52.78h-11.74l-9.77-34.26h-.29l-9.77,34.26h-11.74L67.7,48.13Z\"/><path d=\"M149.39,48.13h34.05v10.13h-23.26v10.94h21.22v9.26h-21.22v12.32h23.84v10.13h-34.63V48.13Z\"/><path d=\"M188,74.52c-.04-15.49,11.66-27.41,26.9-27.41,9.73,0,17.97,4.88,22.53,12.39l-9.41,5.03c-2.77-4.41-7.51-7.22-13.12-7.22-9.11,0-16.08,7.48-16.04,17.21-.04,9.73,6.93,17.21,16.04,17.21,5.61,0,10.35-2.81,13.12-7.22l9.41,5.03c-4.56,7.51-12.8,12.39-22.53,12.39C199.66,101.93,187.96,90.01,188,74.52Z\"/><path d=\"M241.73,74.52c-.04-15.64,11.85-27.41,27.63-27.41s27.6,11.77,27.64,27.41c-.04,15.64-11.93,27.41-27.64,27.41S241.69,90.16,241.73,74.52ZM286.13,74.52c-.03-10.06-7-17.21-16.77-17.21s-16.8,7.15-16.77,17.21c-.03,10.06,6.93,17.21,16.77,17.21S286.1,84.58,286.13,74.52Z\"/><path d=\"M303.01,48.13h33.61v10.13h-22.82v12.03h20.49v9.55h-20.49v21.07h-10.79V48.13Z\"/><path d=\"M343.29,48.13h33.61v10.13h-22.82v12.03h20.49v9.55h-20.49v21.07h-10.79V48.13Z\"/><path d=\"M383.58,48.13h34.04v10.13h-23.25v10.94h21.21v9.26h-21.21v12.32h23.84v10.13h-34.63V48.13Z\"/><path d=\"M424.95,48.13h34.05v10.13h-23.26v10.94h21.22v9.26h-21.22v12.32h23.84v10.13h-34.63V48.13Z\"/></g></g></svg>";
  var LOGO = "https://s3.amazonaws.com/webflow-prod-assets/6a5efbccd4af087f960c9251/6b09247f7c952d1fc9d34fde_%E1%84%89%E1%85%B5%E1%86%B7%E1%84%87%E1%85%A9%E1%86%AF%20%E1%84%8B%E1%85%AF%E1%84%83%E1%85%B3%20%E1%84%90%E1%85%A9%E1%86%BC%E1%84%92%E1%85%A1%E1%86%B8_%E1%84%87%E1%85%B3%E1%86%AF%E1%84%85%E1%85%A2%E1%86%A8-p-500.png";

  /* ---------- 메뉴 ---------- */
  var NAV = [
    { id: "home", label: "홈", items: [{ p: "home", t: "홈" }] },
    { id: "center", label: "센터", items: [
      { p: "ops/center/reservations", t: "예약 현황" }, { p: "ops/center/classes", t: "수업 · 훈련" },
      { p: "ops/center/cupping", t: "커핑" }, { p: "ops/center/orders", t: "생두 주문" }, { p: "ops/center/notices", t: "공지사항" }] },
    { id: "members", label: "멤버", items: [
      { p: "ops/members", t: "멤버 리스트" }, { p: "ops/members/growth", t: "성장 현황" }, { p: "ops/coaching", t: "로스팅 코칭" }] },
    { id: "consult", label: "상담", items: [
      { p: "ops/applications", t: "신청 목록" }, { p: "ops/applications/insights", t: "인사이트" }, { p: "ops/applications/onboarding", t: "신입 기수 온보딩" }] },
    { id: "ad", label: "광고", items: [
      { p: "ad-report/performance", t: "성과" }, { p: "ad-report/audience", t: "대상" }, { p: "ad-report/copy", t: "카피" },
      { p: "ad-report/creative", t: "소재" }, { p: "ad-report/manage", t: "광고 관리", need: "ad_toggle" }, { p: "ad-report/guide", t: "가이드" }] },
    { id: "wds", label: "WDS", items: [
      { p: "wds/product", t: "프로덕트" }, { p: "wds/visual", t: "비주얼" }, { p: "wds/ops", t: "운영" }] },
    { id: "settings", label: "설정", bottom: true, items: [
      { p: "settings/accounts", t: "계정 · 직무" }] }
  ];
  var LEGACY_HASH = {}; // 예: "#perf": "ad-report/performance" (예전 주소 목록은 4단계에서 채움)
  var JOBS = [["ceo", "대표"], ["developer", "개발자"], ["marketer", "마케터"], ["ops_manager", "운영 매니저"], ["edu_manager", "교육 매니저"], ["designer", "디자이너"], ["intern", "수습"]];
  var ACTIONS = [["ad_toggle", "광고 켜기·끄기"], ["member_contact", "연락처 · 엑셀"], ["delete", "삭제"], ["account_settings", "계정 · 직무 설정"]];
  var FIXED = { ceo: 1, developer: 1 };

  var sb, me = null, root, st = { page: "home", q: new URLSearchParams() };

  /* ---------- 공통 ---------- */
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function $(sel, el) { return (el || root).querySelector(sel); }
  function $$(sel, el) { return Array.prototype.slice.call((el || root).querySelectorAll(sel)); }
  function can(a) { return !!(me && me.can && me.can.indexOf(a) > -1); }
  function findItem(p) { for (var i = 0; i < NAV.length; i++) for (var j = 0; j < NAV[i].items.length; j++) if (NAV[i].items[j].p === p) return { d: NAV[i], it: NAV[i].items[j] }; return null; }
  /* 표기 체계: 날짜(표·목록) 12. 19 (토) · 다른 해 2027. 01. 02 (토) / 날짜(제목·문장) 12월 21일 월요일 / 시간 24시간 14:00–16:00 / 사람 이름 · 기수 / 인원 신청 N명 · 정원 N명 */
  var DOW7 = "일월화수목금토";
  function p2z(n) { return ("0" + n).slice(-2); }
  function dParse(v) { if (!v) return null; if (v instanceof Date) return isNaN(v) ? null : v; var t = String(v); if (/^\d{4}-\d{2}-\d{2}$/.test(t)) { var p = t.split("-").map(Number); return new Date(p[0], p[1] - 1, p[2]); } var d = new Date(t); return isNaN(d) ? null : d; }
  function dD(v) { var d = dParse(v); if (!d) return "–"; var y = d.getFullYear(); return (y !== new Date().getFullYear() ? y + ". " : "") + p2z(d.getMonth() + 1) + ". " + p2z(d.getDate()) + " (" + DOW7[d.getDay()] + ")"; }
  function dL(v) { var d = dParse(v); if (!d) return "–"; return (d.getFullYear() !== new Date().getFullYear() ? d.getFullYear() + "년 " : "") + (d.getMonth() + 1) + "월 " + d.getDate() + "일 " + DOW7[d.getDay()] + "요일"; }
  function hm(d) { return p2z(d.getHours()) + ":" + p2z(d.getMinutes()); }
  function fmt(ts) { var d = dParse(ts); return d ? dD(d) + " " + hm(d) : "–"; }
  function ago(ts) { var d = dParse(ts); if (!d) return "–"; var m = Math.floor((Date.now() - d) / 6e4); if (m < 1) return "방금"; if (m < 60) return m + "분 전"; var t0 = new Date(); t0.setHours(0, 0, 0, 0); if (d >= t0) return Math.floor(m / 60) + "시간 전"; var days = Math.ceil((t0 - d) / 864e5); return days === 1 ? "어제" : days < 7 ? days + "일 전" : dD(d); }
  function bClean(b) { return String(b == null ? "" : b).replace(/[\[\]]/g, "").trim(); }
  function actT(t) { return String(t || "").replace(/^(\d+기)\s+(\S+?)님\s*/, "$2 · $1 "); }
  function nb(n, b) { var x = bClean(b); return String(n || "") + (x ? " · " + x : ""); }
  function nbH(n, b) { var x = bClean(b); return '<span class="who2"><b>' + esc(n || "") + "</b>" + (x ? "<i> · " + esc(x) + "</i>" : "") + "</span>"; }
  function capT(n, c) { return c && n >= c ? "정원 마감" : "신청 " + n + "명" + (c ? " · 정원 " + c + "명" : ""); }
  function memoLb(lb) { var m = String(lb || "").match(/^(\d{1,2})\/(\d{1,2})\s*(오전|오후)?\s*(\d{1,2}):(\d{2})$/); if (!m) return lb; var now = new Date(), d = new Date(now.getFullYear(), +m[1] - 1, +m[2]); if (d - now > 31 * 864e5) d.setFullYear(d.getFullYear() - 1); var h = +m[4]; if (m[3] === "오후" && h < 12) h += 12; if (m[3] === "오전" && h === 12) h = 0; return dD(d) + " " + p2z(h) + ":" + m[5]; }
  var ICON = {
    search: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8B95A1" stroke-width="2.2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
    bell0: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#333D4B" stroke-width="1.8"><path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/></svg>',
    lock: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#8B95A1" stroke-width="2"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
    info: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#8B95A1" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16v.5"/></svg>',
    chev: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#B0B8C1" stroke-width="2"><path d="M9 6l6 6-6 6"/></svg>',
    dots: '<svg width="18" height="18" viewBox="0 0 24 24" fill="#4E5968"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>',
    check: '<svg width="12" height="12" viewBox="0 0 12 12"><path d="M2.5 6.2l2.3 2.3 4.7-5" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    x: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8B95A1" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg>'
  };
  /* 아이콘: Material Symbols Rounded 400 (Apache 2.0) — 사이드바 · 홈 할 일 타일 */
  var NIC = {"home": "M220-180h150v-220q0-12.75 8.63-21.38Q387.25-430 400-430h160q12.75 0 21.38 8.62Q590-412.75 590-400v220h150v-390L480-765 220-570v390Zm-60 0v-390q0-14.25 6.38-27 6.37-12.75 17.62-21l260-195q15.68-12 35.84-12Q500-825 516-813l260 195q11.25 8.25 17.63 21 6.37 12.75 6.37 27v390q0 24.75-17.62 42.37Q764.75-120 740-120H560q-12.75 0-21.37-8.63Q530-137.25 530-150v-220H430v220q0 12.75-8.62 21.37Q412.75-120 400-120H220q-24.75 0-42.37-17.63Q160-155.25 160-180Zm320-293Z", "inbox": "M180-120q-24 0-42-18t-18-42v-600q0-24 18-42t42-18h600q24 0 42 18t18 42v600q0 24-18 42t-42 18H180Zm0-60h600v-136H634q-26 40-67.5 61.5T480-233q-45 0-86.5-21.5T326-316H180v136Zm300.02-113q34.98 0 64.48-17.5Q574-328 591-359q7-10 18.5-13.5T633-376h147v-404H180v404h147q12 0 23.5 3.5T369-359q17 31 46.52 48.5 29.51 17.5 64.5 17.5ZM180-180h600-600Z", "chart": "M690-160q-12.75 0-21.37-8.63Q660-177.25 660-190v-220q0-12.75 8.63-21.38Q677.25-440 690-440h80q12.75 0 21.38 8.62Q800-422.75 800-410v220q0 12.75-8.62 21.37Q782.75-160 770-160h-80Zm-250 0q-12.75 0-21.37-8.63Q410-177.25 410-190v-580q0-12.75 8.63-21.38Q427.25-800 440-800h80q12.75 0 21.38 8.62Q550-782.75 550-770v580q0 12.75-8.62 21.37Q532.75-160 520-160h-80Zm-250 0q-12.75 0-21.37-8.63Q160-177.25 160-190v-380q0-12.75 8.63-21.38Q177.25-600 190-600h80q12.75 0 21.38 8.62Q300-582.75 300-570v380q0 12.75-8.62 21.37Q282.75-160 270-160h-80Z", "join": "M474-486q26-32 38.5-66t12.5-79q0-45-12.5-79T474-776q76-17 133.5 23T665-631q0 82-57.5 122T474-486Zm202 326q5-15 9.5-29.5T690-220v-34q0-51-26-95t-90-74q173 22 236.5 64T874-254v34q0 24.75-17.62 42.37Q838.75-160 814-160H676Zm124-389h-70q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h70v-70q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62 8.5 8.63 8.5 21.38v70h70q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5h-70v70q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63-8.5-8.62-8.5-21.37v-70Zm-593 26q-42-42-42-108t42-108q42-42 108-42t108 42q42 42 42 108t-42 108q-42 42-108 42t-108-42ZM0-220v-34q0-35 18.5-63.5T68-360q72-32 128.5-46T315-420q62 0 118 14t128 46q31 14 50 42.5t19 63.5v34q0 24.75-17.62 42.37Q594.75-160 570-160H60q-24.75 0-42.37-17.63Q0-195.25 0-220Zm315-321q39 0 64.5-25.5T405-631q0-39-25.5-64.5T315-721q-39 0-64.5 25.5T225-631q0 39 25.5 64.5T315-541ZM60-220h510v-34q0-16-8-30t-25-22q-69-32-117-43t-105-11q-57 0-104.5 11T92-306q-15 7-23.5 21.5T60-254v34Zm255-411Zm0 411Z", "cal": "M180-80q-24 0-42-18t-18-42v-620q0-24 18-42t42-18h65v-28q0-13.6 9-22.8 9-9.2 23.02-9.2t23.5 9.2Q310-861.6 310-848v28h340v-28q0-13.6 9-22.8 9-9.2 23.02-9.2t23.5 9.2Q715-861.6 715-848v28h65q24 0 42 18t18 42v620q0 24-18 42t-42 18H180Zm0-60h600v-430H180v430Zm0-490h600v-130H180v130Zm0 0v-130 130Zm300 230q-17 0-28.5-11.5T440-440q0-17 11.5-28.5T480-480q17 0 28.5 11.5T520-440q0 17-11.5 28.5T480-400Zm-188.5-11.5Q280-423 280-440t11.5-28.5Q303-480 320-480t28.5 11.5Q360-457 360-440t-11.5 28.5Q337-400 320-400t-28.5-11.5ZM640-400q-17 0-28.5-11.5T600-440q0-17 11.5-28.5T640-480q17 0 28.5 11.5T680-440q0 17-11.5 28.5T640-400ZM480-240q-17 0-28.5-11.5T440-280q0-17 11.5-28.5T480-320q17 0 28.5 11.5T520-280q0 17-11.5 28.5T480-240Zm-188.5-11.5Q280-263 280-280t11.5-28.5Q303-320 320-320t28.5 11.5Q360-297 360-280t-11.5 28.5Q337-240 320-240t-28.5-11.5ZM640-240q-17 0-28.5-11.5T600-280q0-17 11.5-28.5T640-320q17 0 28.5 11.5T680-280q0 17-11.5 28.5T640-240Z", "cls": "M220-262q-14-8-22.5-21.88Q189-297.75 189-315v-204L89-574q-8-5-12-11.53-4-6.52-4-14.5 0-7.97 4-14.47 4-6.5 12-11.5l361-198q7-4 14-5.5t15-1.5q8 0 15 1.5t14 5.5l396 215q8 5 12 11.97 4 6.96 4 15.03v269q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63-8.5-8.62-8.5-21.37v-252l-91 46v204q0 17.25-8.5 31.12Q752-270 738-262L508-136q-7 4-14 5.5t-15 1.5q-8 0-15-1.5t-14-5.5L220-262Zm259-166 315-172-315-169-313 169 313 172Zm0 240 230-127v-168L508-375q-7 4-14 5.5t-15 1.5q-8 0-14.5-1.5T451-375L249-485v170l230 127Zm1-240Zm-1 90Zm0 0Z", "cup": "M442-242q-116 0-199-80.04-83-80.05-83-194.96v-263q0-24.75 17.63-42.38Q195.25-840 220-840h529q54.27 0 92.64 37Q880-766 880-712q0 60-37 106t-94 46h-25v43q0 114.91-83 194.96Q558-242 442-242ZM220-620h444v-160H220v160Zm222 318q91 0 156.5-62T664-517v-43H220v43q0 91 65.5 153T442-302Zm282-318h25q33 0 52-28.5t19-63.5q0-29-21-48.5T749-780h-25v160ZM190-120q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h580q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H190Zm252-440Z", "bean": "M450-154v-309L180-619v309l270 156Zm60 0 270-156v-310L510-463v309Zm-60 69L150-258q-14-8-22-22t-8-30v-340q0-16 8-30t22-22l300-173q14-8 30-8t30 8l300 173q14 8 22 22t8 30v340q0 16-8 30t-22 22L510-85q-14 8-30 8t-30-8Zm194-525 102-59-266-154-102 59 266 154Zm-164 96 104-61-267-154-104 60 267 155Z", "notice": "M850-450h-90q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h90q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5ZM677-274q8-10 19.83-12 11.82-2 22.17 6l73 54q10 8 12 19.83 2 11.82-6 22.17-8 10-19.83 12-11.82 2-22.17-6l-73-54q-10-8-12-19.83-2-11.82 6-22.17Zm115-460-70 53q-10.35 8-22.17 6Q688-677 680-687q-8-10-6-22t12-20l70-53q10.35-8 22.17-6Q790-786 798-776q8 10 6 22t-12 20ZM210-360h-70q-24.75 0-42.37-17.63Q80-395.25 80-420v-120q0-24.75 17.63-42.38Q115.25-600 140-600h180l155-93q15-9 30-.06 15 8.93 15 26.06v374q0 17.13-15 26.06-15 8.94-30-.06l-155-93h-50v130q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63-8.5-8.62-8.5-21.37v-130Zm250 14v-268l-124 74H140v120h196l124 74Zm100 0v-268q27 24 43.5 58.5T620-480q0 41-16.5 75.5T560-346ZM300-480Z", "users": "M38-254q0-35 18-63.5t50-42.5q73-32 131.5-46T358-420q62 0 120 14t131 46q32 14 50.5 42.5T678-254v34q0 25-17.5 42.5T618-160H98q-25 0-42.5-17.5T38-220v-34Zm824 94H724q5-15 9.5-29.5T738-220v-34q0-63-29-101.5T622-420q69 8 130 22t99 34q33 19 52 47t19 63v34q0 25-17.5 42.5T862-160ZM250-523q-42-42-42-108t42-108q42-42 108-42t108 42q42 42 42 108t-42 108q-42 42-108 42t-108-42Zm426 0q-42 42-108 42-11 0-24.5-1.5T519-488q24-25 36.5-61.5T568-631q0-45-12.5-79.5T519-774q11-3 24.5-5t24.5-2q66 0 108 42t42 108q0 66-42 108ZM98-220h520v-34q0-16-9.5-31T585-306q-72-32-121-43t-106-11q-57 0-106.5 11T130-306q-14 6-23 21t-9 31v34Zm324.5-346.5Q448-592 448-631t-25.5-64.5Q397-721 358-721t-64.5 25.5Q268-670 268-631t25.5 64.5Q319-541 358-541t64.5-25.5ZM358-220Zm0-411Z", "grow": "M102-252q-9-9-9-21.5t9-21.5l228-227q16.93-17 41.97-17Q397-539 414-522l125 125 241-241h-97q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h167q12.75 0 21.38 8.62Q880-680.75 880-668v167q0 12-8.27 21t-20.5 9Q839-471 830-480t-9-21v-93L580-354q-16.93 17-41.97 17Q513-337 496-354L371-478 145-252q-9 9-21.5 9t-21.5-9Z", "fire": "M253-173q-93-93-93-227 0-116 71.5-225T428-811q17-11 34.5-.5T480-780v72q0 34 23.5 57t57.5 23q18 0 33.5-7.5T622-658q8-9 18-12.5t19 2.5q66 45 103.5 116T800-400q0 134-93 227T480-80q-134 0-227-93Zm-33-227q0 63 28.5 118.5T328-189q-4-12-6-24.5t-2-24.5q0-32 12-60t35-51l113-111 113 111q23 23 35 51t12 60q0 12-2 24.5t-6 24.5q51-37 79.5-92.5T740-400q0-54-23-105.5T651-600q-21 15-44 23.5t-46 8.5q-61 0-101-41.5T420-714v-20q-92 66-146 156.5T220-400Zm260 24-71 70q-14 14-21.5 31t-7.5 37q0 41 29 69.5t71 28.5q42 0 71-28.5t29-69.5q0-20-7.5-37T551-306l-71-70Z", "ad": "M480-660q-75 0-127.5 52.5T300-480q0 57 32.5 103.5T419-311q13 5 20 16t3 24q-3 11-12.5 17.5T409-250q-76-23-122.5-87T240-480q0-100 70-170t170-70q79 0 142.5 46.5T709-551q3 11-3 20.5T689-518q-13 4-24-3t-16-20q-19-54-65.5-86.5T480-660Zm0-160q-142 0-241 99t-99 241q0 141 94.5 236T468-141q13 1 21.5 10t8.5 22q0 12-9 20t-21 8q-81-2-151.5-34t-123-86q-52.5-54-83-126T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q163 0 278.5 112.5T879-492q0 12-8 20t-20 9q-13 1-22-7.5T819-492q-10-140-103-234t-236-94Zm302 720L650-231l-35 106q-4 11-15 10.5T586-126l-98-327q-2-9 4-15t15-4l327 98q11 3 11.5 14T835-345l-106 35 132 132q17 17 17 39t-17 39q-17 17-39.5 17T782-100Z", "wds": "M480-80q-82 0-155-31.5t-127.5-86Q143-252 111.5-325T80-480q0-85 32-158t87.5-127q55.5-54 130-84.5T489-880q79 0 150 26.5T763.5-780q53.5 47 85 111.5T880-527q0 108-63 170.5T650-294h-75q-18 0-31 14t-13 31q0 27 14.5 46t14.5 44q0 38-21 58.5T480-80Zm0-400Zm-198 11q15-15 15-35t-15-35q-15-15-35-15t-35 15q-15 15-15 35t15 35q15 15 35 15t35-15Zm126-170q15-15 15-35t-15-35q-15-15-35-15t-35 15q-15 15-15 35t15 35q15 15 35 15t35-15Zm214 0q15-15 15-35t-15-35q-15-15-35-15t-35 15q-15 15-15 35t15 35q15 15 35 15t35-15Zm131 170q15-15 15-35t-15-35q-15-15-35-15t-35 15q-15 15-15 35t15 35q15 15 35 15t35-15ZM480-140q11 0 15.5-4.5T500-159q0-14-14.5-26T471-238q0-46 30-81t76-35h73q76 0 123-44.5T820-527q0-132-100-212.5T489-820q-146 0-247.5 98.5T140-480q0 141 99.5 240.5T480-140Z", "bell": "M190-200q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h50v-304q0-84 49.5-150.5T420-798v-22q0-25 17.5-42.5T480-880q25 0 42.5 17.5T540-820v22q81 17 130.5 83.5T720-564v304h50q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H190Zm290-302Zm0 422q-33 0-56.5-23.5T400-160h160q0 33-23.5 56.5T480-80ZM300-260h360v-304q0-75-52.5-127.5T480-744q-75 0-127.5 52.5T300-564v304Z", "gear": "M421-80q-14 0-25-9t-13-23l-15-94q-19-7-40-19t-37-25l-86 40q-14 6-28 1.5T155-226L97-330q-8-13-4.5-27t15.5-23l80-59q-2-9-2.5-20.5T185-480q0-9 .5-20.5T188-521l-80-59q-12-9-15.5-23t4.5-27l58-104q8-13 22-17.5t28 1.5l86 40q16-13 37-25t40-18l15-95q2-14 13-23t25-9h118q14 0 25 9t13 23l15 94q19 7 40.5 18.5T669-710l86-40q14-6 27.5-1.5T804-734l59 104q8 13 4.5 27.5T852-580l-80 57q2 10 2.5 21.5t.5 21.5q0 10-.5 21t-2.5 21l80 58q12 8 15.5 22.5T863-330l-58 104q-8 13-22 17.5t-28-1.5l-86-40q-16 13-36.5 25.5T592-206l-15 94q-2 14-13 23t-25 9H421Zm15-60h88l14-112q33-8 62.5-25t53.5-41l106 46 40-72-94-69q4-17 6.5-33.5T715-480q0-17-2-33.5t-7-33.5l94-69-40-72-106 46q-23-26-52-43.5T538-708l-14-112h-88l-14 112q-34 7-63.5 24T306-642l-106-46-40 72 94 69q-4 17-6.5 33.5T245-480q0 17 2.5 33.5T254-413l-94 69 40 72 106-46q24 24 53.5 41t62.5 25l14 112Zm44-210q54 0 92-38t38-92q0-54-38-92t-92-38q-54 0-92 38t-38 92q0 54 38 92t92 38Zm0-130Z", "t_pay": "M540-420q-50 0-85-35t-35-85q0-50 35-85t85-35q50 0 85 35t35 85q0 50-35 85t-85 35ZM220-280q-24.75 0-42.37-17.63Q160-315.25 160-340v-400q0-24.75 17.63-42.38Q195.25-800 220-800h640q24.75 0 42.38 17.62Q920-764.75 920-740v400q0 24.75-17.62 42.37Q884.75-280 860-280H220Zm100-60h440q0-42 29-71t71-29v-200q-42 0-71-29t-29-71H320q0 42-29 71t-71 29v200q42 0 71 29t29 71Zm450 180H100q-24.75 0-42.37-17.63Q40-195.25 40-220v-430q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62 8.5 8.63 8.5 21.38v430h670q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5ZM220-340v-400 400Z", "t_bill": "M222-80q-43.75 0-74.37-30.63Q117-141.25 117-185v-95q0-12.75 8.63-21.38Q134.25-310 147-310h97v-552q0-5.25 4.5-7.13Q253-871 257-867l36 36q4.64 5 10.82 5 6.18 0 11.18-5l38-38q4.64-5 10.82-5 6.18 0 11.18 5l37 38q4.64 5 10.82 5 6.18 0 11.18-5l38-38q4.64-5 10.82-5 6.18 0 11.18 5l38 38q4.64 5 10.82 5 6.18 0 11.18-5l38-38q4.64-5 10.82-5 6.18 0 11.18 5l38 38q4.64 5 10.82 5 6.18 0 11.18-5l38-38q4.64-5 10.82-5 6.18 0 11.18 5l38 38q4.64 5 10.82 5 6.18 0 11.18-5l36-36q4-4 8.5-2.13 4.5 1.88 4.5 7.13v677q0 43.75-30.62 74.37Q781.75-80 738-80H222Zm516-60q20 0 32.5-12.5T783-185v-595H304v470h359q12.75 0 21.38 8.62Q693-292.75 693-280v94.85q0 20.15 12.5 32.65T738-140ZM387-682h180q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H387q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5Zm0 134h180q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H387q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5Zm303-74q-12 0-21-9t-9-21q0-12 9-21t21-9q12 0 21 9t9 21q0 12-9 21t-21 9Zm0 129q-12 0-21-9t-9-21q0-12 9-21t21-9q12 0 21 9t9 21q0 12-9 21t-21 9ZM221-140h412v-110H177v65q0 20 12.65 32.5T221-140Zm-44 0v-110 110Z", "t_card": "M880-740v520q0 24-18 42t-42 18H140q-24 0-42-18t-18-42v-520q0-24 18-42t42-18h680q24 0 42 18t18 42ZM140-631h680v-109H140v109Zm0 129v282h680v-282H140Zm0 282v-520 520Z", "t_new": "M730-530H630q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h100v-100q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62 8.5 8.63 8.5 21.38v100h100q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H790v100q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63-8.5-8.62-8.5-21.37v-100Zm-478 7q-42-42-42-108t42-108q42-42 108-42t108 42q42 42 42 108t-42 108q-42 42-108 42t-108-42ZM40-220v-34q0-35 17.5-63.5T108-360q75-33 133.34-46.5t118.5-13.5Q420-420 478-406.5T611-360q33 15 51 43t18 63v34q0 24.75-17.62 42.37Q644.75-160 620-160H100q-24.75 0-42.37-17.63Q40-195.25 40-220Zm60 0h520v-34q0-16-9-30.5T587-306q-71-33-120-43.5T360-360q-58 0-107.5 10.5T132-306q-15 7-23.5 21.5T100-254v34Zm324.5-346.5Q450-592 450-631t-25.5-64.5Q399-721 360-721t-64.5 25.5Q270-670 270-631t25.5 64.5Q321-541 360-541t64.5-25.5ZM360-631Zm0 411Z", "t_date": "M700-200h-90q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h90v-90q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62 8.5 8.63 8.5 21.38v90h90q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5h-90v90q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63Q700-97.25 700-110v-90Zm-520 40q-24 0-42-18t-18-42v-540q0-24 18-42t42-18h65v-28q0-13.6 9-22.8 9-9.2 23.02-9.2t23.5 9.2Q310-861.6 310-848v28h260v-28q0-13.6 9-22.8 9-9.2 23.02-9.2t23.5 9.2Q635-861.6 635-848v28h65q24 0 42 18t18 42v269q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63-8.5-8.62-8.5-21.37v-79H180v350h290q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H180Zm0-470h520v-130H180v130Zm0 0v-130 130Z", "t_note": "M190-410q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h240q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H190Zm0-165q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h410q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H190Zm0-165q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h410q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H190Zm330 550v-81q0-5.57 2-10.78 2-5.22 7-10.22l211.61-210.77q9.11-9.12 20.25-13.18Q772-520 783-520q12 0 23 4.5t20 13.5l37 37q9 9 13 20t4 22q0 11-4.5 22.5t-13.58 20.62L652-169q-5 5-10.22 7-5.21 2-10.78 2h-81q-12.75 0-21.37-8.63Q520-177.25 520-190Zm300-233-37-37 37 37ZM580-220h38l121-122-18-19-19-18-122 121v38Zm141-141-19-18 37 37-18-19Z", "t_wait": "M308-140h344v-127q0-72-50-121.5T480-438q-72 0-122 49.5T308-267v127Zm294-432q50-50 50-122v-126H308v126q0 72 50 122t122 50q72 0 122-50ZM190-80q-13 0-21.5-8.5T160-110q0-13 8.5-21.5T190-140h58v-127q0-71 40-129t106-84q-66-27-106-85t-40-129v-126h-58q-13 0-21.5-8.5T160-850q0-13 8.5-21.5T190-880h580q13 0 21.5 8.5T800-850q0 13-8.5 21.5T770-820h-58v126q0 71-40 129t-106 85q66 26 106 84t40 129v127h58q13 0 21.5 8.5T800-110q0 13-8.5 21.5T770-80H190Z", "t_ext": "M820-740H140v520h360q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H140q-24 0-42-18t-18-42v-520q0-24 18-42t42-18h680q24 0 42 18t18 42v280q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63-8.5-8.62-8.5-21.37v-280Zm-680 0v520-210 4-314Zm340 218 340-218v55L496-473q-7.5 5-15.75 5T464-473L140-678v-62l340 218Zm325 362H620q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h185l-53-53q-9-9-8.5-21t9.5-21.39q9-8.61 21-8.61t21 9l104 104q5 5 7 10.09t2 10.91q0 5-2 10.5t-7 10.5L795-65q-9 9-21 9t-21-9q-9-9-8.5-21t8.5-21l52-53Z", "t_cancel": "m480-318-78 79q-9 9-21 9t-21-9q-9-9-9-21.5t9-21.5l78-78-79-78q-9-9-9-21t9-21q9-9 21.5-9t21.5 9l78 78 78-79q9-9 21-9t21 9q9 9 9 21.5t-9 21.5l-78 78 79 78q9 9 9 21t-9 21q-9 9-21.5 9t-21.5-9l-78-78ZM180-80q-24 0-42-18t-18-42v-620q0-24 18-42t42-18h65v-28q0-13.6 9-22.8 9-9.2 23.02-9.2t23.5 9.2Q310-861.6 310-848v28h340v-28q0-13.6 9-22.8 9-9.2 23.02-9.2t23.5 9.2Q715-861.6 715-848v28h65q24 0 42 18t18 42v620q0 24-18 42t-42 18H180Zm0-60h600v-430H180v430Zm0-490h600v-130H180v130Zm0 0v-130 130Z", "t_fire": "M253-173q-93-93-93-227 0-116 71.5-225T428-811q17-11 34.5-.5T480-780v72q0 34 23.5 57t57.5 23q18 0 33.5-7.5T622-658q8-9 18-12.5t19 2.5q66 45 103.5 116T800-400q0 134-93 227T480-80q-134 0-227-93Zm-33-227q0 63 28.5 118.5T328-189q-4-12-6-24.5t-2-24.5q0-32 12-60t35-51l113-111 113 111q23 23 35 51t12 60q0 12-2 24.5t-6 24.5q51-37 79.5-92.5T740-400q0-54-23-105.5T651-600q-21 15-44 23.5t-46 8.5q-61 0-101-41.5T420-714v-20q-92 66-146 156.5T220-400Zm260 24-71 70q-14 14-21.5 31t-7.5 37q0 41 29 69.5t71 28.5q42 0 71-28.5t29-69.5q0-20-7.5-37T551-306l-71-70Z", "t_ok": "M140-160q-24.75 0-42.37-17.63Q80-195.25 80-220v-34q0-34 17-62.5t51-43.5q72-32 132-46t120-14q14 0 29 .75t27 2.25q12.12 1.55 20.56 11.64 8.44 10.08 6.44 22.5-2 10.86-11.5 18.36T450-358q-14-1-27-1.5t-23-.5q-58 0-105.5 10.5T172-306q-17 8-24.5 23t-7.5 29v34h319q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H140Zm485-68 192-192q9-9 21-9t21 9q9 9 9 21t-9 21L646-165q-9 9-21 9t-21-9l-99-99q-9-9-9-21t9-21q9-9 21-9t21 9l78 78ZM292-524q-42-42-42-108t42-108q42-42 108-42t108 42q42 42 42 108t-42 108q-42 42-108 42t-108-42Zm153 290Zm19.5-333.5Q490-593 490-632t-25.5-64.5Q439-722 400-722t-64.5 25.5Q310-671 310-632t25.5 64.5Q361-542 400-542t64.5-25.5ZM400-632Z", "t_att": "M132-120q-24 0-42-18t-18-42v-600q0-24 18-42t42-18h696q24 0 42 18t18 42v600q0 24-18 42t-42 18H132Zm0-60h696v-600H132v600Zm228-100q17 0 28.5-11.5T400-320q0-17-11.5-28.5T360-360H240q-17 0-28.5 11.5T200-320q0 17 11.5 28.5T240-280h120Zm222-193-29-29q-12-12-28-11.5T497-501q-11 12-11.5 28t11.5 28l64 64q9 9 21 9t21-9l149-149q12-12 12-28t-12-28q-12-12-28.5-12T695-586L582-473Zm-222 33q17 0 28.5-11.5T400-480q0-17-11.5-28.5T360-520H240q-17 0-28.5 11.5T200-480q0 17 11.5 28.5T240-440h120Zm0-160q17 0 28.5-11.5T400-640q0-17-11.5-28.5T360-680H240q-17 0-28.5 11.5T200-640q0 17 11.5 28.5T240-600h120ZM132-180v-600 600Z", "t_grow": "M128.5-128.63Q120-137.25 120-150v-46q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62 8.5 8.63 8.5 21.38v46q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63Zm165 0Q285-137.25 285-150v-206q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62 8.5 8.63 8.5 21.38v206q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63Zm165 0Q450-137.25 450-150v-146q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62 8.5 8.63 8.5 21.38v146q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63Zm165 0Q615-137.25 615-150v-246q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62 8.5 8.63 8.5 21.38v246q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63Zm165 0Q780-137.25 780-150v-366q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62 8.5 8.63 8.5 21.38v366q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63ZM559.5-499q-11.5 0-22.46-4.7-10.97-4.69-20.04-13.3L400-634 172-407q-9.07 9-21.53 8.5-12.47-.5-21.34-9.5-8.13-9-8.63-21t8.5-21l229-227q9.07-8.87 20.04-12.93Q389-694 400-694t22.34 4.07Q433.68-685.87 442-677l118 118 229-229q9-9 21-9t20.87 9q8.13 9 8.63 21t-8.5 21L602-517q-8 9-19.5 13.5t-23 4.5Z"};
  function nic(k) { return '<svg class="ms" viewBox="0 -960 960 960" aria-hidden="true"><path d="' + (NIC[k] || "") + '"/></svg>'; }
  /* 사이드바: 자주 쓰는 메뉴(직무별) + 묶음. 광고 · WDS는 들어가면 아래에 하위 메뉴가 펼쳐져요 */
  var SNAV = [["센터", [["ops/center/reservations", "cal"], ["ops/center/classes", "cls"], ["ops/center/cupping", "cup"], ["ops/center/orders", "bean"], ["ops/center/notices", "notice"]]],
    ["멤버", [["ops/members", "users"], ["ops/members/growth", "grow"], ["ops/coaching", "fire"]]],
    ["상담", [["ops/applications", "inbox"], ["ops/applications/insights", "chart"], ["ops/applications/onboarding", "join"]]],
    ["브랜드", [["@ad", "ad"], ["@wds", "wds"]]]];
  var FAVS = { ops: ["ops/applications", "ops/center/orders", "ops/center/reservations"], edu: ["ops/center/classes", "ops/center/cupping", "ops/members"], lead: ["ops/applications", "ops/center/reservations", "ops/applications/insights"], mk: ["ad-report/performance", "ops/applications/insights", "ops/applications"], ds: ["wds/product", "ad-report/creative", "ops/center/notices"] };
  var FAVT = { "ad-report/performance": ["광고 성과", "ad"], "ad-report/creative": ["광고 소재", "ad"], "wds/product": ["WDS 프로덕트", "wds"] };
  function favList() { var j = (me && me.job) || ""; return FAVS[j === "edu_manager" ? "edu" : j === "ops_manager" || j === "intern" ? "ops" : j === "marketer" ? "mk" : j === "designer" ? "ds" : "lead"]; }

  /* ---------- 주소 ---------- */
  function readUrl() {
    var q = new URLSearchParams(location.search);
    if (!q.get("page") && LEGACY_HASH[location.hash]) { q.set("page", LEGACY_HASH[location.hash]); history.replaceState(null, "", location.pathname + "?" + q.toString()); }
    st.q = q; st.page = q.get("page") || "home";
    if (!findItem(st.page)) st.page = "home";
  }
  function go(page, extra, replace) {
    var q = new URLSearchParams(); q.set("page", page);
    if (extra) Object.keys(extra).forEach(function (k) { if (extra[k] != null && extra[k] !== "") q.set(k, extra[k]); });
    history[replace ? "replaceState" : "pushState"](null, "", location.pathname + "?" + q.toString());
    readUrl(); render();
  }
  function setQ(k, v) { // 같은 화면에서 값만 바꾸기
    var q = new URLSearchParams(location.search); if (v == null || v === "") q.delete(k); else q.set(k, v);
    history.pushState(null, "", location.pathname + "?" + q.toString()); readUrl(); renderOverlay();
  }

  /* ---------- 스타일 ---------- */
  function css() {
    if (document.getElementById("wcShellCss")) return;
    var l = document.createElement("link"); l.rel = "stylesheet";
    l.href = "https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css";
    document.head.appendChild(l);
    var s = document.createElement("style"); s.id = "wcShellCss";
    s.textContent = [
      "#topAdBanner{display:none!important}",
      "#wcShell{--bg:#F2F4F6;--t1:#191F28;--t2:#333D4B;--t3:#8B95A1;--t4:#B0B8C1;--bd:#E5E8EB;--bl:#3376FB;--bl1:#EEF6FF;--bl7:#1B64DA;--er:#F04452;--er1:#FFEEEE;--ok:#32B06A;--ok1:#F0FAF6;",
      "position:fixed;inset:0;z-index:9000;display:flex;flex-direction:column;background:var(--bg);color:var(--t1);font-family:'Pretendard Variable',Pretendard,-apple-system,sans-serif;font-size:15px;line-height:22px;letter-spacing:-.3px;font-variant-numeric:tabular-nums;-webkit-font-smoothing:antialiased}",
      "#wcShell *{box-sizing:border-box;margin:0;padding:0}",
      "#wcShell button{font:inherit;cursor:pointer;border:0;background:none;color:inherit}",
      "#wcShell .hd{height:56px;flex:none;background:#fff;border-bottom:1px solid var(--bd);display:flex;align-items:center;padding-right:24px;position:relative}",
      "#wcShell .logo{width:296px;flex:none;padding-left:24px;display:flex;align-items:center}#wcShell .logo img{height:30px;width:auto;display:block}",
      "#wcShell .crumb{color:var(--t3);display:flex;gap:8px}#wcShell .crumb b{color:var(--t1);font-weight:600}",
      "#wcShell .search{position:absolute;left:50%;transform:translateX(-50%);width:400px;height:38px;border:1px solid var(--bd);border-radius:10px;display:flex;align-items:center;padding:0 12px;gap:8px;color:var(--t3)}",
      "#wcShell .kbd{margin-left:auto;font-size:13px;line-height:18px;letter-spacing:-.1px;border:1px solid var(--bd);border-radius:6px;padding:0 8px;font-weight:600}",
      "#wcShell .hr{margin-left:auto;display:flex;align-items:center;gap:16px;position:relative}",
      "#wcShell .bell{position:relative;width:22px;height:22px}#wcShell .bell i{position:absolute;right:-1px;top:-1px;width:7px;height:7px;border-radius:50%;background:var(--er)}",
      "#wcShell .me{display:flex;align-items:center;gap:8px;font-weight:600}",
      "#wcShell .badge{display:inline-flex;align-items:center;height:24px;padding:0 8px;border-radius:6px;font-size:13px;letter-spacing:-.1px;font-weight:600;line-height:1;white-space:nowrap}",
      "#wcShell .badge.bl{color:var(--bl7);background:var(--bl1)}#wcShell .badge.ok{color:#028450;background:var(--ok1)}#wcShell .badge.er{color:#D22030;background:var(--er1)}",
      "#wcShell .body{flex:1;display:flex;min-height:0;position:relative}",
      "#wcShell .rail{width:88px;flex:none;background:#fff;border-right:1px solid var(--bd);padding:16px 8px;display:flex;flex-direction:column;gap:4px}",
      "#wcShell .rail a{display:block;text-align:center;padding:12px 0;border-radius:10px;font-weight:600;color:var(--t2);cursor:pointer;text-decoration:none}",
      "#wcShell .rail a:hover{color:var(--t1)}#wcShell .rail a.on{color:var(--bl);background:var(--bl1)}#wcShell .rail .sp{margin-top:auto}",
      "#wcShell .side{width:208px;flex:none;background:#fff;border-right:1px solid var(--bd);padding:24px 8px;overflow:auto}",
      "#wcShell .side h4{font-size:13px;line-height:18px;letter-spacing:-.1px;color:var(--t3);font-weight:600;padding:0 16px 8px}",
      "#wcShell .side a{display:block;padding:12px 16px;color:var(--t2);cursor:pointer;text-decoration:none}#wcShell .side a:hover{color:var(--t1)}",
      "#wcShell .side a.on{color:var(--t1);font-weight:700;box-shadow:inset 3px 0 0 var(--bl)}",
      "#wcShell .main{flex:1;min-width:0;overflow:auto;padding:32px;position:relative}",
      "#wcShell .ph{display:flex;align-items:center;margin-bottom:24px;gap:12px}#wcShell .ph h1{font-size:24px;line-height:32px;letter-spacing:-.6px;font-weight:700}#wcShell .ph .sub{color:var(--t3)}#wcShell .ph .btns{margin-left:auto;display:flex;gap:8px}",
      "#wcShell .btn{display:inline-flex;align-items:center;justify-content:center;font-weight:600;white-space:nowrap}",
      "#wcShell .btn.md{height:38px;padding:0 16px;border-radius:10px}#wcShell .btn.lg{height:48px;padding:0 20px;border-radius:14px;font-size:18px;line-height:26px;letter-spacing:-.4px}",
      "#wcShell .btn.pri{background:var(--bl);color:#fff}#wcShell .btn.weak{background:var(--bl1);color:var(--bl7)}#wcShell .btn[disabled]{opacity:.4;cursor:default}",
      "#wcShell .card{background:#fff;border:1px solid var(--bd);border-radius:16px}",
      "#wcShell table{width:100%;border-collapse:collapse}",
      "#wcShell th{text-align:left;font-size:13px;line-height:18px;letter-spacing:-.1px;color:var(--t3);font-weight:600;padding:12px 24px;border-bottom:1px solid var(--bd)}",
      "#wcShell td{padding:12px 24px;border-bottom:1px solid var(--bd);color:var(--t2);height:56px}#wcShell td.n{color:var(--t1);font-weight:600}",
      "#wcShell tr:last-child td{border-bottom:0}#wcShell tr.click{cursor:pointer}#wcShell tr.click:hover td{background:#FAFBFC}#wcShell tr.on td{background:var(--bl1)}",
      "#wcShell select.sel{height:36px;min-width:160px;border:1px solid var(--bd);border-radius:10px;background:#fff;padding:0 12px;font:600 15px 'Pretendard Variable',Pretendard,sans-serif;color:var(--t1)}",
      "#wcShell select.sel:focus{outline:0;border-color:var(--bl);box-shadow:0 0 0 3px var(--bl1)}#wcShell select.sel:disabled{color:var(--t3);opacity:1}",
      "#wcShell .mx td,#wcShell .mx th{text-align:center}#wcShell .mx td:first-child,#wcShell .mx th:first-child{text-align:left}",
      "#wcShell .ck{width:22px;height:22px;border-radius:6px;border:1.6px solid var(--t4);display:inline-flex;align-items:center;justify-content:center;vertical-align:middle}",
      "#wcShell .ck.on{background:var(--bl);border-color:var(--bl)}#wcShell .ck.on:after{content:'';width:10px;height:6px;border-left:2px solid #fff;border-bottom:2px solid #fff;transform:rotate(-45deg) translate(1px,-1px)}",
      "#wcShell .ck[disabled]{opacity:.4;cursor:default}",
      "#wcShell .note{font-size:13px;line-height:18px;letter-spacing:-.1px;color:var(--t3);padding:12px 24px;display:flex;gap:8px;align-items:center;border-top:1px solid var(--bd)}",
      "#wcShell .sec{font-size:18px;line-height:26px;letter-spacing:-.4px;font-weight:700;margin:32px 0 12px}",
      "#wcShell .empty{padding:64px 24px;text-align:center;color:var(--t3)}#wcShell .empty b{display:block;color:var(--t1);font-size:18px;line-height:26px;letter-spacing:-.4px;margin-bottom:4px}",
      "#wcShell .drawer{position:absolute;top:0;right:0;bottom:0;width:440px;background:#fff;border-left:1px solid var(--bd);box-shadow:-12px 0 32px rgba(25,31,40,.08);display:flex;flex-direction:column;z-index:26}",
      "#wcShell .dh{display:flex;align-items:center;padding:24px 24px 16px}#wcShell .dh h3{font-size:18px;line-height:26px;letter-spacing:-.4px;font-weight:700}#wcShell .dh button{margin-left:auto}",
      "#wcShell .db{padding:8px 24px 24px;flex:1;overflow:auto}#wcShell .who{display:flex;gap:8px;align-items:center;margin-bottom:24px}#wcShell .who b{font-size:24px;line-height:32px;letter-spacing:-.6px}",
      "#wcShell .kv{display:grid;grid-template-columns:112px 1fr;row-gap:16px}#wcShell .kv dt{color:var(--t3)}#wcShell .kv dd{color:var(--t1);font-weight:600}",
      "#wcShell .pop{position:absolute;top:44px;right:0;width:340px;background:#fff;border:1px solid var(--bd);border-radius:16px;box-shadow:0 8px 24px rgba(25,31,40,.10);padding:8px;z-index:20;max-height:420px;overflow:auto}",
      "#wcShell .pop p{padding:12px 12px;border-radius:10px}#wcShell .pop p small{display:block;color:var(--t3);font-size:13px;line-height:18px;letter-spacing:-.1px}",
      "#wcShell .pop a{display:block;padding:12px 12px;border-radius:10px;cursor:pointer;color:var(--t2);text-decoration:none}#wcShell .pop a:hover,#wcShell .pop a.on{background:var(--bl1);color:var(--bl7)}",
      "#wcShell .cmd{position:absolute;inset:0;background:rgba(25,31,40,.24);z-index:30;display:flex;justify-content:center;padding-top:96px}",
      "#wcShell .cmd .box{width:560px;background:#fff;border-radius:16px;box-shadow:0 16px 48px rgba(25,31,40,.18);overflow:hidden;height:max-content}",
      "#wcShell .cmd input{width:100%;height:56px;border:0;border-bottom:1px solid var(--bd);padding:0 20px;font:500 18px 'Pretendard Variable',Pretendard,sans-serif;outline:0}",
      "#wcShell .cmd .list{max-height:360px;overflow:auto;padding:8px}#wcShell .cmd .list a{display:flex;justify-content:space-between;padding:12px 12px;border-radius:10px;cursor:pointer;color:var(--t2);text-decoration:none}",
      "#wcShell .cmd .list a.on{background:var(--bl1);color:var(--bl7)}#wcShell .cmd .list a small{color:var(--t3)}",
      "#wcShell .toast{position:absolute;left:50%;bottom:32px;transform:translateX(-50%);background:var(--t1);color:#fff;padding:12px 20px;border-radius:12px;font-weight:600;z-index:40}",
      "#wcShell .fb{display:flex;gap:8px;align-items:center;margin-bottom:16px;flex-wrap:wrap}#wcShell .fb .r{margin-left:auto}",
      "#wcShell .seg{display:flex;border:1px solid var(--bd);border-radius:10px;background:#fff;padding:4px;height:38px}",
      "#wcShell .seg button{padding:0 16px;border-radius:7px;font-weight:600;color:var(--t3)}#wcShell .seg button.on{background:var(--bl1);color:var(--bl)}",
      "#wcShell .kpi{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-bottom:24px}",
      "#wcShell .kpi>*{background:#fff;border:1px solid var(--bd);border-radius:16px;padding:16px 24px 20px;text-align:left}#wcShell .kpi .kbtn:hover{border-color:var(--bl)}",
      "#wcShell .kpi p{color:var(--t3)}#wcShell .kpi b{display:block;font-size:24px;line-height:32px;letter-spacing:-.6px;font-weight:700;margin-top:4px}#wcShell .kpi b.sm{font-size:24px;line-height:32px;letter-spacing:-.6px}",
      "#wcShell .kpi b small{font-size:18px;line-height:26px;letter-spacing:-.4px;color:var(--t3);font-weight:600;margin-left:4px}",
      "#wcShell .inp{display:flex;align-items:center;gap:8px;height:38px;border:1px solid var(--bd);border-radius:10px;background:#fff;padding:0 12px;width:240px}",
      "#wcShell .inp input{border:0;outline:0;font:inherit;width:100%;background:none}#wcShell .inp:focus-within{border-color:var(--bl);box-shadow:0 0 0 3px var(--bl1)}",
      "#wcShell .chip{display:inline-flex;align-items:center;gap:4px;height:38px;padding:0 12px;border-radius:10px;background:var(--bl1);color:var(--bl7);font-weight:600}#wcShell .chip svg{width:14px;height:14px}",
      "#wcShell .cnt{margin-left:auto;color:var(--t3)}#wcShell .tsub{color:var(--t3);font-size:13px;line-height:18px;letter-spacing:-.1px;font-weight:500}",
      "#wcShell .badge.mu{color:#6B7684;background:#fff;border:1px solid var(--bd)}",
      "#wcShell .pg{display:flex;justify-content:space-between;align-items:center;padding:12px 24px;color:var(--t3);font-size:13px;line-height:18px;letter-spacing:-.1px;border-top:1px solid var(--bd)}",
      "#wcShell .pg .p{display:flex;gap:4px}#wcShell .pg .p button{width:32px;height:32px;border-radius:8px;font-weight:600;color:var(--t2)}#wcShell .pg .p button.on{color:var(--bl);background:var(--bl1)}",
      "#wcShell .ctitle{font-size:18px;line-height:26px;letter-spacing:-.4px;min-width:200px;text-align:center}#wcShell .hint{color:var(--t3);font-size:13px;line-height:18px;letter-spacing:-.1px;margin-top:12px}",
      "#wcShell .cal{display:grid;grid-template-columns:repeat(7,1fr);overflow:hidden}#wcShell .cal .wk{padding:12px 12px;font-size:13px;line-height:18px;letter-spacing:-.1px;color:var(--t3);font-weight:600;border-bottom:1px solid var(--bd)}",
      "#wcShell .cday{display:flex;flex-direction:column;align-items:flex-start;gap:4px;padding:12px 12px;min-height:96px;border-right:1px solid var(--bd);border-bottom:1px solid var(--bd);text-align:left}",
      "#wcShell .cal.week .cday{min-height:260px}#wcShell .cday:nth-child(7n){border-right:0}#wcShell .cday:hover{background:#FAFBFC}#wcShell .cday.out{opacity:.4}",
      "#wcShell .cday .dn{font-weight:700}#wcShell .cday.today .dn{color:#fff;background:var(--bl);border-radius:999px;padding:0 8px}",
      "#wcShell .cday .ev{font-size:13px;line-height:18px;letter-spacing:-.1px;color:var(--bl7);max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      "#wcShell .cday .cnt2{font-size:13px;line-height:18px;letter-spacing:-.1px;color:var(--t2)}#wcShell .cday .more{font-size:12px;line-height:16px;letter-spacing:0;color:var(--t3)}",
      "#wcShell .tl{margin-bottom:16px}#wcShell .tlh{display:flex;gap:8px;align-items:baseline;padding:16px 24px;border-bottom:1px solid var(--bd)}",
      "#wcShell .tlsc{overflow-x:auto}#wcShell .tlin{position:relative;padding-bottom:8px}",
      "#wcShell .axis{position:relative;height:32px;margin-left:120px;border-bottom:1px solid var(--bd)}#wcShell .axis span{position:absolute;top:8px;transform:translateX(-50%);font-size:12px;line-height:16px;letter-spacing:0;color:var(--t3)}",
      "#wcShell .lane{display:flex;height:44px;border-bottom:1px solid #F2F4F6}#wcShell .ln{position:sticky;left:0;z-index:2;background:#fff;width:120px;flex:none;padding:12px 16px;font-size:13px;line-height:18px;letter-spacing:-.1px;font-weight:600;color:var(--t2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
      "#wcShell .lane .tr{position:relative;flex:1}#wcShell .bar{position:absolute;top:7px;height:30px;border-radius:8px;background:var(--bl1);color:var(--bl7);font-size:13px;line-height:18px;letter-spacing:-.1px;font-weight:600;padding:0 8px;text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;border:1px solid var(--bl2,#D1E7FF)}",
      "#wcShell .bar:hover{border-color:var(--bl)}#wcShell .bar.blk{background:#fff;color:var(--t2);border:1px dashed var(--t4)}#wcShell .now{position:absolute;top:0;bottom:0;width:2px;background:var(--er);z-index:1}",
      "#wcShell .df{padding:16px 24px 24px}#wcShell .row2{display:flex;gap:8px}#wcShell .row2 .btn{flex:1}",
      "#wcShell .btn.dweak{background:var(--er1);color:#D22030}#wcShell .why{font-size:13px;line-height:18px;letter-spacing:-.1px;color:var(--t3);margin-top:12px;display:flex;gap:8px;align-items:flex-start}#wcShell .why svg{flex:none;margin-top:4px}",
      "#wcShell .cgrp{padding:16px 0;border-bottom:1px solid var(--bd)}",
      "#wcShell .cmd .box.cf{width:420px;padding:24px}#wcShell .cf h3{font-size:18px;line-height:26px;letter-spacing:-.4px;margin-bottom:12px}#wcShell .cf .cfb{margin-bottom:24px;color:var(--t2)}",
      "#wcShell .cday.red .dn{color:var(--er)}#wcShell .cday.today.red .dn{color:#fff}#wcShell .cday .dn em{font-style:normal;font-size:12px;line-height:16px;letter-spacing:0;font-weight:600;margin-left:4px}",
      "#wcShell .cday .ev.g{color:#028450}#wcShell .hint .lg{display:inline-block;width:8px;height:8px;border-radius:2px;margin:0 4px 0 8px;vertical-align:middle}#wcShell .hint .lg.bl{background:var(--bl7)}#wcShell .hint .lg.g{background:#028450}",
      "#wcShell .vw.fs{position:fixed;inset:0;z-index:25;background:var(--bg);padding:24px 32px;overflow:auto}#wcShell .fst{font-size:18px;line-height:26px;letter-spacing:-.4px;margin-right:16px}",
      "#wcShell .form label{display:flex;flex-direction:column;gap:8px;font-size:13px;line-height:18px;letter-spacing:-.1px;color:var(--t3);font-weight:600;margin-bottom:12px}",
      "#wcShell .form input,#wcShell .form select,#wcShell .form textarea{height:44px;border:1px solid var(--bd);border-radius:10px;padding:0 12px;font:500 15px 'Pretendard Variable',Pretendard,sans-serif;color:var(--t1);background:#fff}",
      "#wcShell .form textarea{height:auto;padding:12px 12px;resize:vertical}#wcShell .form :focus{outline:0;border-color:var(--bl);box-shadow:0 0 0 3px var(--bl1)}",
      "#wcShell .form .two{display:flex;gap:8px}#wcShell .form .two label{flex:1}#wcShell .form .tsub{margin:-4px 0 12px}",
      "#wcShell .chip2{height:34px;padding:0 16px;border-radius:999px;border:1px solid var(--bd);background:#fff;font-weight:600;color:var(--t2)}#wcShell .chip2.on{background:var(--bl1);color:var(--bl7);border-color:var(--bl1)}",
      "#wcShell .dayg{margin-bottom:12px;overflow:hidden}#wcShell .dgh{display:flex;gap:8px;align-items:baseline;padding:12px 24px;border-bottom:1px solid var(--bd)}#wcShell .cat{color:var(--bl7);font-weight:600}",
      "#wcShell .prow{display:flex;gap:8px;align-items:center;padding:12px 0;border-bottom:1px solid var(--bd);cursor:pointer}#wcShell .prow:hover b{color:var(--bl7)}#wcShell .prow .badge{margin-left:auto}",
      "#wcShell .kpi.home>button{cursor:pointer}#wcShell .kpi.home>button:hover{border-color:var(--bl)}",
      "#wcShell .act .arow{display:flex;gap:12px;align-items:baseline;padding:12px 24px;border-bottom:1px solid var(--bd)}#wcShell .act .arow:last-child{border-bottom:0}#wcShell .act .arow .t{margin-left:auto;white-space:nowrap}",
      "#wcShell .badge.wa{color:#B45309;background:#FFF3E0}#wcShell .r2{margin-left:auto}#wcShell .dgh .ck{margin-right:4px}",
      "#wcShell .bulk{position:sticky;top:0;z-index:4;display:flex;gap:8px;align-items:center;background:#fff;border:1px solid var(--bl);border-radius:16px;padding:12px 16px;margin-bottom:12px;box-shadow:0 4px 16px rgba(51,118,251,.12)}#wcShell .bulk b{margin-right:auto}",
      "#wcShell .opts{display:flex;flex-wrap:wrap;gap:8px}#wcShell .opt{height:36px;padding:0 16px;border-radius:10px;border:1px solid var(--bd);background:#fff;font-weight:600;color:var(--t2)}#wcShell .opt.on{background:var(--bl);border-color:var(--bl);color:#fff}#wcShell .opt[disabled]{opacity:.4;cursor:default}",
      "#wcShell table.mini th,#wcShell table.mini td{padding:12px 8px;height:auto}#wcShell .warnbox{background:var(--er1);color:#D22030;border-radius:12px;padding:12px 16px;margin-bottom:12px}",
      "#wcShell .rich{margin-top:24px;padding-top:20px;border-top:1px solid var(--bd);color:var(--t2);line-height:1.7}#wcShell .rich p{margin:0 0 8px}#wcShell .rich ul,#wcShell .rich ol{padding-left:20px}#wcShell .rich img{max-width:100%;border-radius:12px}",
      "#wcShell .cmd .box.cf.wide{width:640px;max-height:calc(100vh - 140px);overflow:auto}#wcShell .form .chk{flex-direction:row;align-items:center;gap:8px;color:var(--t2);font-size:15px;line-height:22px;letter-spacing:-.3px}#wcShell .form .chk input{height:auto;width:18px;height:18px}",
      "#wcShell .rtb{display:flex;gap:8px;margin:4px 0 8px}#wcShell .rtb button{height:30px;padding:0 12px;border-radius:8px;border:1px solid var(--bd);font-size:13px;line-height:18px;letter-spacing:-.1px;color:var(--t2)}",
      "#wcShell .redit{min-height:220px;border:1px solid var(--bd);border-radius:10px;padding:12px;outline:0;line-height:1.7;margin-bottom:12px}#wcShell .redit:focus{border-color:var(--bl);box-shadow:0 0 0 3px var(--bl1)}",
      "#wcShell .dtabs button{white-space:nowrap}#wcShell .dtabs{display:flex;gap:4px;border-bottom:1px solid var(--bd);margin:24px 0 16px}#wcShell .dtabs button{padding:12px 12px;font-weight:600;color:var(--t3);border-bottom:2px solid transparent;margin-bottom:-1px}#wcShell .dtabs button.on{color:var(--t1);border-color:var(--t1)}",
      "#wcShell .sec2{font-size:13px;line-height:18px;letter-spacing:-.1px;color:var(--t3);font-weight:600;margin:16px 0 8px}#wcShell .dinp{height:36px;border:1px solid var(--bd);border-radius:10px;padding:0 12px;font:inherit}",
      "#wcShell .hrow{display:flex;gap:12px;align-items:center;padding:12px 0;border-bottom:1px solid var(--bd)}#wcShell .hrow>div{display:flex;flex-direction:column;flex:1}#wcShell .hrow.col{flex-direction:column;align-items:stretch}#wcShell .lnk{color:#D22030;font-size:13px;line-height:18px;letter-spacing:-.1px;font-weight:600}",
      "#wcShell .kv2{display:grid;grid-template-columns:1fr 1fr;gap:12px}#wcShell .kv2>div{border:1px solid var(--bd);border-radius:12px;padding:12px 16px}#wcShell .kv2 b{font-size:24px;line-height:32px;letter-spacing:-.6px}#wcShell .kv.sm{row-gap:8px;font-size:14px;line-height:20px;letter-spacing:-.2px;margin-top:8px;grid-template-columns:96px 1fr}",
      "#wcShell td.nw,#wcShell .nw{white-space:nowrap}#wcShell .kv.wide{grid-template-columns:120px 1fr}",
      "#wcShell .chip{height:32px;padding:0 12px;border:1px solid var(--bd);border-radius:999px;font-weight:600;color:var(--t2);background:#fff}#wcShell .chip.on{border-color:var(--bl);color:var(--bl);background:#F2F7FF}#wcShell .vsep{width:1px;height:20px;background:var(--bd);margin:0 4px}",
      "#wcShell table.gr th{white-space:nowrap}#wcShell table.gr td{vertical-align:middle}#wcShell .dcell{display:flex;align-items:center;gap:8px}#wcShell .up{color:#1BA56A;font-weight:700}#wcShell .dn{color:#E42939;font-weight:700}#wcShell .mu{color:var(--t3)}#wcShell b.g{font-size:18px;line-height:26px;letter-spacing:-.4px}#wcShell b.r.ok{color:#1BA56A}#wcShell b.r.mid{color:#C77700}#wcShell b.r.low{color:#E42939}#wcShell .warn{color:#E42939}",
      "#wcShell .card.note{padding:20px 24px;margin-bottom:16px}#wcShell .card.note p{margin-top:8px;color:var(--t2);line-height:1.6}#wcShell details.few{margin-top:16px}#wcShell details.few summary{cursor:pointer;font-weight:600;padding:8px 0}#wcShell .chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}",
      "#wcShell .kv2.k3{grid-template-columns:1fr 1fr 1fr}#wcShell .drow{display:flex;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid var(--bd)}#wcShell .drow>b:first-child{width:56px}",
      "#wcShell .cnf{border:1px solid var(--bd);border-radius:12px;padding:12px;margin-bottom:12px}#wcShell .cnf textarea,#wcShell .cn textarea{width:100%;border:1px solid var(--bd);border-radius:10px;padding:12px;font:inherit;resize:vertical;box-sizing:border-box}#wcShell .cnr{display:flex;align-items:center;gap:8px;margin-top:8px;flex-wrap:wrap}#wcShell .sel.sm{height:32px;width:auto;min-width:72px}#wcShell .ck{display:inline-flex;gap:8px;align-items:center;cursor:pointer;white-space:nowrap}#wcShell .ck input{width:16px;height:16px;margin:0}",
      "#wcShell .cn{padding:12px 0;border-bottom:1px solid var(--bd)}#wcShell .cnh{display:flex;align-items:center;gap:8px}#wcShell .cnh button.badge{cursor:pointer;border:0}#wcShell .cnt{white-space:pre-wrap;line-height:1.6;margin-top:8px}#wcShell .btn.sm{height:30px;padding:0 12px;font-size:13px;line-height:18px;letter-spacing:-.1px;border-radius:8px}",
      "#wcShell .kpi.k5{grid-template-columns:repeat(5,1fr)}#wcShell .strip{display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin:-8px 0 16px;color:var(--t2)}#wcShell .seg2{display:flex;gap:4px;border-bottom:1px solid var(--bd);margin:4px 0 16px;overflow-x:auto}#wcShell .seg2 button{padding:12px 12px;font-weight:600;color:var(--t3);border-bottom:2px solid transparent;margin-bottom:-1px;white-space:nowrap}#wcShell .seg2 button b{font-weight:600;margin-left:2px}#wcShell .seg2 button.on{color:var(--t1);border-color:var(--t1)}",
      "#wcShell table.ap td{vertical-align:middle}#wcShell .apn{display:flex;align-items:center;gap:4px;flex-wrap:wrap}#wcShell .apn+.tsub{margin-top:2px;max-width:360px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#wcShell b.ok2{color:#1BA56A}#wcShell b.blt{color:var(--bl)}",
      "#wcShell .opts2{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:16px 0 8px}#wcShell .opts2 .sel{width:100%;margin-top:4px}#wcShell .attr{border:1px solid var(--bd);border-radius:12px;padding:16px 16px}#wcShell .attr .ah{display:flex;gap:8px;justify-content:space-between;align-items:flex-start;font-weight:600;line-height:1.5}",
      "#wcShell .qa{padding:12px 0;border-bottom:1px solid var(--bd)}#wcShell .qa p:last-child{margin-top:4px}#wcShell .qa p+p{line-height:1.6;white-space:pre-wrap}#wcShell .frm{display:grid;grid-template-columns:88px 1fr;gap:12px 12px;align-items:center;margin:16px 0}#wcShell .dinp.w{width:100%;box-sizing:border-box}#wcShell textarea.msg{width:100%;height:240px;border:1px solid var(--bd);border-radius:12px;padding:12px;font:inherit;line-height:1.6;margin-top:12px;box-sizing:border-box;resize:vertical}",
      "#wcShell .badge.wa{color:#B25E00;background:#FFF6E8}#wcShell .dn{color:#E42939}#wcShell .wa{color:#C77700}#wcShell .okt{color:#1BA56A}#wcShell .box.cf.wide{width:560px;max-width:calc(100vw - 32px)}#wcShell .sadd{display:grid;grid-template-columns:110px 1fr 1fr auto;gap:8px;margin:16px 0}#wcShell .sadd .dinp{height:38px;width:100%;box-sizing:border-box}",
      "#wcShell .g2{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px}#wcShell .card.pad{padding:20px 24px}#wcShell .card.pad h3{font-size:18px;line-height:26px;letter-spacing:-.4px;font-weight:700;margin:0 0 16px}#wcShell .g3{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}#wcShell b.big{font-size:24px;line-height:32px;letter-spacing:-.6px;display:block;margin:4px 0}",
      "#wcShell .il{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin-bottom:8px}#wcShell .il small{font-size:13px;line-height:18px;letter-spacing:-.1px;font-weight:500;color:var(--t3);margin-left:2px}#wcShell .ibar,#wcShell .fn,#wcShell .cs{margin-bottom:16px}#wcShell .ibar>i,#wcShell .fn>i{display:block;height:8px;border-radius:4px;background:var(--bl)}#wcShell .ibar>i.mu{background:var(--t4)}#wcShell .fn>i.f0{background:#333D4B}#wcShell .fn>i.f2{background:#7F77DD}#wcShell .fn>i.f3{background:#1BA56A}",
      "#wcShell .dets{display:flex;flex-wrap:wrap;gap:4px 12px;margin-top:8px;font-size:13px;line-height:18px;letter-spacing:-.1px;color:var(--t3)}#wcShell .stk{display:flex;height:8px;border-radius:4px;overflow:hidden;margin-bottom:4px}#wcShell .stk i.ok{background:#1BA56A}#wcShell .stk i.er{background:#F04452}#wcShell .stk i.pd{background:var(--t4)}",
      "#wcShell .card.tw{overflow-x:auto}#wcShell table.ob td,#wcShell table.ob th{white-space:nowrap}#wcShell table.ob .vl{border-left:1px solid var(--bd)}#wcShell .okb{display:inline-flex;align-items:center;gap:4px;height:30px;padding:0 12px;border-radius:8px;color:#028450;border:1px solid #BDE9D3;font-weight:600}#wcShell .okb small{color:var(--t3);font-weight:500}#wcShell .lnk2{text-align:left;font:inherit;color:inherit}#wcShell .lnk2:hover b{color:var(--bl)}",
      "#wcShell .card.todo{padding:8px 0}#wcShell .tgh{display:flex;justify-content:space-between;align-items:center;padding:12px 24px 8px;font-size:13px;line-height:18px;letter-spacing:-.1px;font-weight:600;color:var(--t3)}#wcShell .ti{display:flex;align-items:center;gap:16px;padding:12px 24px;border-top:1px solid var(--bd)}#wcShell .ti .tt{flex:1;font-weight:600}#wcShell .ti.done .tt{color:var(--t3);text-decoration:line-through}#wcShell .ckb{width:22px;height:22px;border-radius:6px;border:1.5px solid #C9CED4;display:flex;align-items:center;justify-content:center;flex:none}#wcShell .ckb.on{background:var(--bl);border-color:var(--bl)}",
      "#wcShell .be .frm{grid-template-columns:96px 1fr;align-items:start}#wcShell .be .frm>label{padding-top:8px}#wcShell .be{width:720px;max-height:calc(100vh - 64px);overflow:auto}#wcShell .dr{display:flex;align-items:center;gap:8px;flex-wrap:wrap}#wcShell .dr .dinp{height:38px;width:auto!important;flex:0 0 auto}#wcShell .be input[data-bspn]{width:260px!important}",
      "#wcShell .rads{display:flex;flex-direction:column;gap:8px;margin:16px 0}#wcShell .rad{display:flex;flex-direction:column;align-items:flex-start;gap:2px;padding:12px 16px;border:1px solid var(--bd);border-radius:12px;text-align:left}#wcShell .rad.on{border-color:var(--bl);background:#F7FAFF}#wcShell .col2{display:flex;flex-direction:column;gap:8px;margin-top:16px}#wcShell .btn.ghost{background:#fff;color:var(--t2)}#wcShell .btn.dng{background:#F04452;color:#fff}#wcShell .ovl{max-height:220px;overflow:auto;margin:12px 0}#wcShell .note2{border:1px solid var(--bd);border-radius:12px;padding:12px 16px;margin:12px 0;line-height:1.6}",
      "#wcShell .main.flush{padding:0}#wds.inshell{--top:56px}#wds.inshell .top .menu,#wds.inshell .top .logo,#wds.inshell .top .ver,#wds.inshell nav.areas{display:none!important}#wds.inshell .side{height:calc(100vh - 56px - var(--top))}",
      "#wcShell .hrow .num{width:24px;height:24px;border-radius:12px;background:var(--bl1);color:var(--bl7);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:13px;line-height:18px;letter-spacing:-.1px;flex:none}#wcShell .scg{display:grid;grid-template-columns:1fr 1fr;gap:8px 12px}#wcShell .sc{display:flex;flex-direction:column;gap:4px;font-size:13px;line-height:18px;letter-spacing:-.1px;color:var(--t3)}#wcShell .sc.w2{grid-column:1/-1;margin-top:8px}#wcShell .sc .dinp{width:100%;box-sizing:border-box;color:var(--t1)}",
      "#wcShell .live{border:1px solid var(--bd);border-radius:16px;padding:20px;text-align:center}#wcShell .lv-n{display:block;font-size:18px;line-height:26px;letter-spacing:-.4px;margin:8px 0}#wcShell .lnk2.blt{color:var(--bl);font-weight:600;margin-right:8px}#wcShell .lv-t{line-height:1.1;font-size:56px;font-weight:700;letter-spacing:-1px;font-variant-numeric:tabular-nums;margin:8px 0 12px}",
      "#wcShell .adhost{padding:24px 32px}#wcShell #wcAd{min-height:0;background:transparent}#wcShell #wcAd .wa-top{display:none!important}#wcShell #wcAd .wa-head button[data-v],#wcShell #wcAd nav.wx-nav{display:none!important}",
      "#wcShell .btn.weak{background:#fff;color:var(--t2);box-shadow:inset 0 0 0 1px var(--bd)}#wcShell .btn.weak:hover{box-shadow:inset 0 0 0 1px var(--t4)}#wcShell .btn.dweak{background:#fff;color:#D22030;box-shadow:inset 0 0 0 1px var(--bd)}#wcShell .btn.pri:hover{background:var(--bl7)}",
      "#wcShell .drawer{width:600px}#wcShell .drawer .who{font-size:24px;line-height:32px;letter-spacing:-.6px}#wcShell select.sel{border-radius:999px;min-width:0;padding:0 36px 0 16px;height:38px;appearance:none;-webkit-appearance:none;background:#fff url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath d='M3 4.5l3 3 3-3' fill='none' stroke='%236B7684' stroke-width='1.6' stroke-linecap='round'/%3E%3C/svg%3E\") no-repeat right 14px center}#wcShell select.sel.sm{height:32px;padding:0 32px 0 12px}",
      "#wcShell .chip{height:36px;padding:0 16px;border-radius:999px;background:#fff;color:var(--t2);box-shadow:inset 0 0 0 1px var(--bd)}#wcShell .chip.on{background:#fff;color:var(--bl);box-shadow:inset 0 0 0 1px var(--bl)}#wcShell .chip2.on{background:#fff;color:var(--bl);border-color:var(--bl)}",
      "#wcShell .st{display:inline-flex;align-items:center;gap:8px;font-weight:600;color:var(--t2);white-space:nowrap}#wcShell .st:before{content:'';width:7px;height:7px;border-radius:50%;background:var(--t4);flex:none}#wcShell .st.bl:before{background:var(--bl)}#wcShell .st.ok:before{background:#1BA56A}#wcShell .st.er:before{background:#F04452}#wcShell .st.wa:before{background:#E58A00}",
      "#wcShell .tg{display:inline-flex;align-items:center;height:22px;padding:0 8px;border-radius:6px;font-size:12px;line-height:16px;letter-spacing:0;font-weight:600;color:var(--bl7);background:var(--bl1);vertical-align:1px}#wcShell .tg.er{color:#D22030;background:var(--er1)}#wcShell .tg.mu{color:var(--t3);background:#fff;box-shadow:inset 0 0 0 1px var(--bd)}",
      "#wcShell .sum1{margin-left:auto;color:var(--t3);font-size:13px;line-height:18px;letter-spacing:-.1px}#wcShell .sum1 b{color:var(--t1);font-weight:600}#wcShell .btn.menu-dots{width:38px;padding:0;flex:none}#wcShell .pop2{position:absolute;right:0;top:44px;background:#fff;border:1px solid var(--bd);border-radius:12px;box-shadow:0 8px 24px rgba(0,0,0,.08);padding:8px;min-width:180px;z-index:40}#wcShell .pop2 button{display:block;width:100%;text-align:left;padding:12px 12px;border-radius:8px;font-weight:600;color:var(--t2)}#wcShell .pop2 button:hover{background:var(--bg)}#wcShell .pop2 button.red{color:#D22030}",
      "#wcShell .stepr{display:flex;margin:20px 0 4px}#wcShell .stepr .s{flex:1;display:flex;flex-direction:column;align-items:center;gap:8px;position:relative;font-size:13px;line-height:18px;letter-spacing:-.1px;font-weight:600;color:var(--t4)}#wcShell .stepr .s:before{content:'';position:absolute;top:11px;left:-50%;right:50%;height:2px;background:var(--bd)}#wcShell .stepr .s:first-child:before{display:none}#wcShell .stepr .s.dn:before,#wcShell .stepr .s.cur:before{background:var(--bl)}#wcShell .stepr .s i{width:24px;height:24px;border-radius:50%;border:2px solid var(--bd);background:#fff;z-index:1;display:flex;align-items:center;justify-content:center}#wcShell .stepr .s.dn i{background:var(--bl);border-color:var(--bl)}#wcShell .stepr .s.cur i{border-color:var(--bl);box-shadow:0 0 0 4px var(--bl1)}#wcShell .stepr .s.cur i:after{content:'';width:8px;height:8px;border-radius:50%;background:var(--bl)}#wcShell .stepr .s.dn,#wcShell .stepr .s.cur{color:var(--t1)}#wcShell .stepr .s[data-apst]:hover{color:var(--bl)}",
      "#wcShell .box1{border:1px solid var(--bd);border-radius:14px;padding:16px 20px;display:flex;align-items:center;gap:16px}#wcShell .box1>div{flex:1}#wcShell .box1 b{font-size:18px;line-height:26px;letter-spacing:-.4px;font-weight:700}#wcShell .negb{display:flex;align-items:center;gap:12px;border:1px solid var(--bd);border-radius:14px;padding:12px 16px;margin-top:16px}#wcShell .note1{display:flex;gap:12px;padding:12px 0;border-bottom:1px solid var(--bd)}#wcShell .note1>span:first-child{width:110px;flex:none}#wcShell .sec2.fl2{display:flex;justify-content:space-between;align-items:center}#wcShell .row3{display:flex;gap:8px}#wcShell .row3 .btn.pri{flex:1}",
      "#wcShell .back{color:var(--t3);font-weight:600;margin-bottom:16px;display:block}#wcShell .mgrid{display:grid;grid-template-columns:340px minmax(0,1fr);gap:20px;align-items:start}#wcShell .prof{padding:24px}#wcShell .prof h2{font-size:24px;line-height:32px;letter-spacing:-.6px;font-weight:700;display:flex;gap:8px;align-items:center;margin-bottom:4px}",
      "#wcShell .per{margin-top:20px}#wcShell .per .l{display:flex;justify-content:space-between;font-size:13px;line-height:18px;letter-spacing:-.1px;color:var(--t3)}#wcShell .per .pbar{height:6px;border-radius:3px;box-shadow:inset 0 0 0 1px var(--bd);margin:8px 0 8px;overflow:hidden}#wcShell .per .pbar i{display:block;height:100%;background:var(--bl);border-radius:3px}#wcShell .per .d{display:flex;justify-content:space-between;align-items:baseline}#wcShell .per .d b{font-size:24px;line-height:32px;letter-spacing:-.6px;font-weight:700}",
      "#wcShell .acts{display:flex;gap:8px;margin-top:20px}#wcShell .acts .btn{flex:1}#wcShell .acts span{flex:none}#wcShell .inf{border-top:1px solid var(--bd);margin-top:20px;padding-top:8px}#wcShell .inf>div{display:flex;justify-content:space-between;padding:8px 0}#wcShell .inf>div>span:first-child{color:var(--t3)}#wcShell .inf>div>span:last-child{font-weight:600}",
      "#wcShell .rc{padding:0}#wcShell .rc .dtabs{margin:0;padding:0 28px}#wcShell .rcb{padding:4px 28px 28px}#wcShell .stats{display:grid;grid-template-columns:repeat(3,1fr);margin-top:20px}#wcShell .stats>div+div{border-left:1px solid var(--bd);padding-left:24px}#wcShell .stats p{font-size:13px;line-height:18px;letter-spacing:-.1px;color:var(--t3)}#wcShell .stats b{font-size:24px;line-height:32px;letter-spacing:-.6px;font-weight:700}#wcShell .stats b small{font-size:15px;line-height:22px;letter-spacing:-.3px;color:var(--t3);margin-left:2px}",
      "#wcShell .dom3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}#wcShell .dom3>div{border:1px solid var(--bd);border-radius:14px;padding:16px 16px 12px}#wcShell .dom3 .h{display:flex;justify-content:space-between;align-items:baseline}#wcShell .dom3 .spk svg{width:100%;height:48px}#wcShell .mtl>div{display:flex;gap:16px;padding:12px 0;border-bottom:1px solid var(--bd);align-items:center}#wcShell .mtl .d{width:120px;color:var(--t3);font-size:13px;line-height:18px;letter-spacing:-.1px;flex:none}#wcShell .mtl .t{flex:1;font-weight:600}",
      "#wcShell .cgrid{display:grid;grid-template-columns:minmax(0,1fr) 380px;gap:20px;align-items:start}#wcShell .card.pad .ch{display:flex;align-items:center;margin-bottom:12px}#wcShell .card.pad .ch h3{margin:0}#wcShell .seg.w3{display:flex;width:100%}#wcShell .seg.w3 button{flex:1}",
      "#wcShell .cgrid .sadd{grid-template-columns:1fr 1fr!important}#wcShell .cgrid .sadd>button{grid-column:1/-1}#wcShell .cwide .scg{grid-template-columns:repeat(4,minmax(0,1fr))}#wcShell .cwide .sc.w2{grid-column:span 2}#wcShell .cwide>.sec2:first-child{margin-top:0}#wcShell .sum1+.seg.r{margin-left:16px}#wcShell .rads.g2{display:grid;grid-template-columns:1fr 1fr;gap:8px}#wcShell .rads.g2 .rad{margin:0}#wcShell .swr{display:flex;align-items:center;gap:12px;padding:16px 0 0;border-top:1px solid var(--bd);margin-top:16px}#wcShell .swr>div{flex:1}#wcShell .swr b{font-weight:600}#wcShell .sw{width:44px;height:26px;border-radius:13px;border:0;background:#d1d6db;position:relative;flex:none;cursor:pointer;transition:background .15s}#wcShell .sw:after{content:'';position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.15);transition:left .15s}#wcShell .sw.on{background:var(--bl)}#wcShell .sw.on:after{left:21px}#wcShell .rcb .kv2{margin-top:20px}@media(max-width:1000px){#wcShell .cgrid{grid-template-columns:1fr}}",
      "#wcShell .mwrap{position:relative;flex:none}#wcShell .btn.lg.menu-dots{width:52px}#wcShell .pop2.up{top:auto;bottom:60px;left:0;right:auto}#wcShell .pop2[hidden]{display:none}#wcShell .row3 .f1{flex:1}#wcShell .opt.on{background:#fff;border-color:var(--bl);color:var(--bl);box-shadow:inset 0 0 0 1px var(--bl)}#wcShell .drawer .kv a{color:var(--bl);text-decoration:none;font-weight:600}#wcShell .drawer .who .st{font-size:15px;line-height:22px;letter-spacing:-.3px;margin-left:4px}",
      "#wcShell .gate{margin:auto;text-align:center}#wcShell .gate b{display:block;font-size:18px;line-height:26px;letter-spacing:-.4px;margin-bottom:8px}#wcShell .gate p{color:var(--t3);margin-bottom:24px}",
      /* v3 compact */
      "#wcShell:not(.adm){font-size:14px;line-height:20px;letter-spacing:-.2px}#wcShell:not(.adm) .me{font-weight:500}",
      "#wcShell .rail a{font-weight:500;color:var(--t3);padding:8px 0}#wcShell .rail a.on{font-weight:600;color:var(--bl)}#wcShell .side{padding:20px 8px}#wcShell .side a{padding:8px 16px}#wcShell .side a.on{font-weight:600}#wcShell .side h4{font-weight:500;font-size:12px;line-height:16px;letter-spacing:0}",
      "#wcShell:not(.adm) .main{padding:24px 32px}#wcShell:not(.adm) .ph{margin-bottom:16px}#wcShell:not(.adm) .ph h1{font-size:24px;line-height:32px;letter-spacing:-.6px}#wcShell:not(.adm) .ph .sub{font-size:14px;line-height:20px;letter-spacing:-.2px}",
      "#wcShell:not(.adm) .btn.md{height:34px;padding:0 16px;border-radius:8px;font-size:14px;line-height:20px;letter-spacing:-.2px}#wcShell:not(.adm) .btn.sm{height:28px;padding:0 12px;font-size:13px;line-height:18px;letter-spacing:-.1px;border-radius:7px}#wcShell:not(.adm) .btn.lg{height:44px;font-size:15px;line-height:22px;letter-spacing:-.3px;border-radius:10px;padding:0 20px}#wcShell:not(.adm) .btn.menu-dots{width:34px}#wcShell:not(.adm) .btn.lg.menu-dots{width:44px}",
      "#wcShell:not(.adm) .card{border-radius:12px}#wcShell:not(.adm) th{font-size:12px;line-height:16px;letter-spacing:0;font-weight:500;padding:8px 16px;background:#FAFBFC}#wcShell:not(.adm) .card table tr:first-child th:first-child{border-top-left-radius:11px}#wcShell:not(.adm) .card table tr:first-child th:last-child{border-top-right-radius:11px}",
      "#wcShell:not(.adm) td{padding:8px 16px;height:auto;color:var(--t1);border-bottom-color:#F2F4F6}#wcShell:not(.adm) tr:last-child>td{border-bottom:0}#wcShell:not(.adm) td .tsub{font-size:12px;line-height:16px;letter-spacing:0}#wcShell:not(.adm) tr.on td{background:#F5F9FF}#wcShell:not(.adm) tr.on td:first-child{box-shadow:inset 3px 0 0 var(--bl)}",
      "#wcShell:not(.adm) .inp{height:34px;border-radius:8px;font-size:14px;line-height:20px;letter-spacing:-.2px}#wcShell:not(.adm) select.sel{height:34px;font-size:14px;line-height:20px;letter-spacing:-.2px;font-weight:500;padding:0 32px 0 12px;background-position:right 11px center}#wcShell:not(.adm) select.sel.sm{height:30px}",
      "#wcShell:not(.adm) .seg{height:34px;border-radius:8px;padding:2px}#wcShell:not(.adm) .seg button{padding:0 12px;border-radius:6px;font-size:13px;line-height:18px;letter-spacing:-.1px;font-weight:500}#wcShell:not(.adm) .seg button.on{font-weight:600;color:var(--bl7)}",
      "#wcShell:not(.adm) .seg2{margin:0 0 12px;gap:2px}#wcShell:not(.adm) .seg2 button{font-weight:500;padding:8px 12px 12px}#wcShell:not(.adm) .seg2 button.on{font-weight:600}#wcShell:not(.adm) .seg2 button b{font-weight:500}#wcShell:not(.adm) .dtabs{margin:16px 0 12px}#wcShell:not(.adm) .dtabs button{font-weight:500;padding:8px 12px 12px}#wcShell:not(.adm) .dtabs button.on{font-weight:600}",
      "#wcShell:not(.adm) .fb{gap:8px;margin-bottom:12px}#wcShell:not(.adm) .chip{height:30px;font-weight:500;font-size:13px;line-height:18px;letter-spacing:-.1px}#wcShell:not(.adm) .chip.on{font-weight:600}#wcShell:not(.adm) .sec{font-size:15px;line-height:22px;letter-spacing:-.3px;font-weight:600;margin:20px 0 8px}#wcShell:not(.adm) .sec2{font-size:12px;line-height:16px;letter-spacing:0;font-weight:500}",
      "#wcShell:not(.adm) .kpi{gap:0;background:#fff;border:1px solid var(--bd);border-radius:12px;margin-bottom:16px;overflow:hidden}#wcShell:not(.adm) .kpi>*{border:0;border-radius:0;padding:12px 20px;background:#fff;min-width:0}#wcShell:not(.adm) .kpi>*+*{border-left:1px solid #F2F4F6}#wcShell:not(.adm) .kpi .kbtn:hover,#wcShell:not(.adm) .kpi.home>button:hover{background:#FAFBFC;border-color:#F2F4F6}",
      "#wcShell:not(.adm) .kpi p{font-size:12px;line-height:16px;letter-spacing:0}#wcShell:not(.adm) .kpi b,#wcShell:not(.adm) .kpi b.sm{font-size:18px;line-height:26px;letter-spacing:-.4px;margin-top:2px}#wcShell:not(.adm) .kpi b small{font-size:13px;line-height:18px;letter-spacing:-.1px;font-weight:500}#wcShell:not(.adm) .kpi .x,#wcShell:not(.adm) .kpi .tsub{display:block;font-size:12px;line-height:16px;letter-spacing:0;color:var(--t3);margin-top:1px}",
      "#wcShell:not(.adm) .st{height:24px;padding:0 8px;border-radius:6px;font-size:13px;letter-spacing:-.1px;font-weight:600;background:#F2F4F6;color:#4E5968;gap:0;line-height:1}#wcShell:not(.adm) .st:before{display:none}#wcShell:not(.adm) .st.bl{background:#E8F3FF;color:#1B64DA}#wcShell:not(.adm) .st.ok{background:#E5F6EE;color:#0E8A55}#wcShell:not(.adm) .st.er{background:#FFEEEE;color:#D22030}#wcShell:not(.adm) .st.wa{background:#FFF4E6;color:#C26E00}",
      "#wcShell:not(.adm) .okb{height:24px;padding:0 8px;border:0;border-radius:6px;background:#E5F6EE;color:#0E8A55;font-size:13px;line-height:18px;letter-spacing:-.1px}#wcShell:not(.adm) .okb svg{display:none}",
      "#wcShell:not(.adm) .drawer{width:520px}#wcShell:not(.adm) .dh{padding:20px 24px 8px}#wcShell:not(.adm) .dh h3{font-size:12px;line-height:16px;letter-spacing:0;font-weight:500;color:var(--t3)}#wcShell:not(.adm) .db{padding:4px 24px 20px}#wcShell:not(.adm) .df{padding:12px 24px;border-top:1px solid var(--bd)}",
      "#wcShell:not(.adm) .who,#wcShell:not(.adm) .drawer .who{margin-bottom:12px;font-size:18px;line-height:26px;letter-spacing:-.4px}#wcShell:not(.adm) .who b,#wcShell:not(.adm) .drawer .who b{font-size:18px;line-height:26px;letter-spacing:-.4px}#wcShell:not(.adm) .drawer .who .st{font-size:13px;line-height:18px;letter-spacing:-.1px}#wcShell:not(.adm) .kv{row-gap:8px;grid-template-columns:96px 1fr}#wcShell:not(.adm) .kv dd{font-weight:500}",
      "#wcShell:not(.adm) .card.pad{padding:16px 20px}#wcShell:not(.adm) .card.pad h3{font-size:15px;line-height:22px;letter-spacing:-.3px;font-weight:600;margin-bottom:8px}#wcShell:not(.adm) .dgh{padding:8px 16px;font-size:13px;line-height:18px;letter-spacing:-.1px}#wcShell:not(.adm) .lnk2.blt{font-weight:500}#wcShell:not(.adm) .prow{padding:8px 0;border-bottom-color:#F2F4F6}",
      "#wcShell:not(.adm) td b,#wcShell:not(.adm) .apn b{font-weight:600}#wcShell:not(.adm) .ok2{color:var(--bl7);font-weight:600}",
      "#wcShell:not(.adm) .stp{display:flex;border:1px solid var(--bd);border-radius:10px;overflow:hidden;margin-bottom:4px}#wcShell:not(.adm) .stp button{flex:1;height:40px;font-size:13px;line-height:18px;letter-spacing:-.1px;color:var(--t3);border-left:1px solid var(--bd);white-space:nowrap;padding:0 4px}#wcShell:not(.adm) .stp button:first-child{border-left:0}#wcShell:not(.adm) .stp button.dn{color:var(--t1);background:#F7F9FB}#wcShell:not(.adm) .stp button.cur{background:var(--bl);color:#fff;font-weight:600}#wcShell:not(.adm) .stp button[data-apst]:hover,#wcShell:not(.adm) .stp button[data-pay]:not([disabled]):hover{background:#F2F7FF;color:var(--bl7)}#wcShell:not(.adm) .stp button[disabled]{opacity:.45;cursor:default}",
      "#wcShell:not(.adm) .box1{padding:12px 16px;border-radius:10px}#wcShell:not(.adm) .box1 b{font-size:14px;line-height:20px;letter-spacing:-.2px;font-weight:600}#wcShell:not(.adm) .note1{padding:8px 0}#wcShell:not(.adm) .qa{padding:4px 0}",
      "#wcShell:not(.adm) .who b{font-weight:700}",
      "#wcShell:not(.adm) .btn.menu-dots{color:var(--t2)}#wcShell:not(.adm) .btn.menu-dots svg{width:18px;height:18px}#wcShell:not(.adm) .kpi button.kbtn{text-align:left;font:inherit}",
      "#wcShell:not(.adm) .hg2{display:grid;grid-template-columns:1.25fr 1fr;gap:16px;align-items:start}#wcShell:not(.adm) .hg2 .sec:first-child{margin-top:4px}#wcShell:not(.adm) .pdot{display:inline-block;width:6px;height:6px;border-radius:50%;background:#D1D6DB;margin-right:8px;vertical-align:2px}#wcShell:not(.adm) .pdot.er{background:#F04452}#wcShell:not(.adm) .pdot.wa{background:#E58A00}#wcShell:not(.adm) .kpi.home>button{text-align:left}#wcShell:not(.adm) .kpi.home b{font-size:18px;line-height:26px;letter-spacing:-.4px}",
      "#wcShell:not(.adm) .btn.md.menu-dots,#wcShell:not(.adm) .btn.lg.menu-dots,#wcShell:not(.adm) .btn.menu-dots{padding:0}#wcShell:not(.adm) .btn svg{flex:none}",
      "#wcShell:not(.adm) .kbar{display:block;height:4px;border-radius:2px;background:#F2F4F6;margin:8px 0 4px}#wcShell:not(.adm) .kbar i{display:block;height:4px;border-radius:2px;background:var(--bl)}",
      "#wcShell:not(.adm) .prof h2{font-size:24px;line-height:32px;letter-spacing:-.6px}#wcShell:not(.adm) .inf>div>span:last-child{font-weight:500}#wcShell:not(.adm) .stats b{font-size:18px;line-height:26px;letter-spacing:-.4px}#wcShell:not(.adm) .stats b small{font-weight:500;font-size:13px;line-height:18px;letter-spacing:-.1px}#wcShell:not(.adm) .mtl .t{font-weight:500}#wcShell:not(.adm) .per .d b{font-size:18px;line-height:26px;letter-spacing:-.4px}",
      "#wcShell:not(.adm) .prow .st{margin-left:auto}#wcShell:not(.adm) .prow .tsub{font-size:12px;line-height:16px;letter-spacing:0}",
      "#wcShell:not(.adm) .hrow{padding:8px 0;border-bottom-color:#F2F4F6;gap:8px}#wcShell:not(.adm) .hrow>div .tsub{font-size:12px;line-height:16px;letter-spacing:0}",
      "#wcShell:not(.adm) #wcCoach .co-tabs{display:flex;gap:20px;border-bottom:1px solid var(--bd);margin-bottom:12px}#wcShell:not(.adm) #wcCoach .co-tabs .co-chip{border:0;border-radius:0;background:none;padding:8px 0 12px;font-size:14px;line-height:20px;letter-spacing:-.2px;font-weight:500;color:var(--t3);border-bottom:2px solid transparent;margin-bottom:-1px}#wcShell:not(.adm) #wcCoach .co-tabs .co-chip b{font-weight:500;color:var(--t4);margin-left:4px}#wcShell:not(.adm) #wcCoach .co-tabs .co-chip.on{color:var(--t1);font-weight:600;border-color:var(--t1)}#wcShell:not(.adm) #wcCoach .co-tabs .co-chip.on b{color:var(--bl)}",
      "#wcShell:not(.adm) #wcCoach .co-wrap{display:grid;grid-template-columns:300px minmax(0,1fr);gap:16px;align-items:start}#wcShell:not(.adm) #wcCoach .co-side{width:auto;min-height:0;padding:0;border:1px solid var(--bd);border-radius:12px;background:#fff;overflow:hidden}#wcShell:not(.adm) #wcCoach .co-mc{background:#fff;border:1px solid var(--bd);border-radius:12px;min-width:0}",
      "#wcShell:not(.adm) #wcCoach .co-it{border:0;border-radius:0;border-bottom:1px solid #F2F4F6;padding:12px 16px;margin:0}#wcShell:not(.adm) #wcCoach .co-it:last-child{border-bottom:0}#wcShell:not(.adm) #wcCoach .co-it.on{border-color:#F2F4F6;box-shadow:inset 3px 0 0 var(--bl);background:#F5F9FF}#wcShell:not(.adm) #wcCoach .co-it .co-xn{font-size:14px;line-height:20px;letter-spacing:-.2px;font-weight:600}#wcShell:not(.adm) #wcCoach .co-it .b{font-size:14px;line-height:20px;letter-spacing:-.2px;font-weight:500;color:var(--t1);margin-top:2px}#wcShell:not(.adm) #wcCoach .co-it .s{font-size:12px;line-height:16px;letter-spacing:0}",
      "#wcShell:not(.adm) #wcCoach .co-st{height:22px;display:inline-flex;align-items:center;padding:0 8px;border:0;font-size:12px;line-height:16px;letter-spacing:0;font-weight:600}#wcShell:not(.adm) #wcCoach .co-st.w{background:#FFF4E6;color:#C26E00;border:0}#wcShell:not(.adm) #wcCoach .co-st.d{background:#E8F3FF;color:#1B64DA;border:0}#wcShell:not(.adm) #wcCoach .co-st.s{background:#E5F6EE;color:#0E8A55;border:0}",
      "#wcShell:not(.adm) #wcCoach .co-main{padding:16px 20px 0}#wcShell:not(.adm) #wcCoach .co-h2{font-size:18px;line-height:26px;letter-spacing:-.4px}#wcShell:not(.adm) #wcCoach .co-meta{font-size:12px;line-height:16px;letter-spacing:0;font-weight:500;margin-top:2px}#wcShell:not(.adm) #wcCoach .co-lg{font-size:12px;line-height:16px;letter-spacing:0;font-weight:500;justify-content:flex-start;margin-top:12px}",
      "#wcShell:not(.adm) #wcCoach .co-sh{margin:0 -20px 8px;padding:16px 20px 0;border-top:1px solid #F2F4F6}#wcShell:not(.adm) #wcCoach .co-sh b{font-size:15px;line-height:22px;letter-spacing:-.3px;font-weight:600}#wcShell:not(.adm) #wcCoach .co-sh span{font-size:12px;line-height:16px;letter-spacing:0;font-weight:500}#wcShell:not(.adm) #wcCoach .co-sel{height:30px;border-radius:999px;padding:0 12px;font-weight:500}",
      "#wcShell:not(.adm) #wcCoach .co-tp{gap:8px}#wcShell:not(.adm) #wcCoach .co-f .l{font-size:12px;line-height:16px;letter-spacing:0;font-weight:500;margin-bottom:4px}#wcShell:not(.adm) #wcCoach .co-in{height:34px;border-radius:8px;font-size:14px;line-height:20px;letter-spacing:-.2px;font-weight:600;padding:0 12px}#wcShell:not(.adm) #wcCoach .co-f .co-xnow{font-size:12px;line-height:16px;letter-spacing:0;font-weight:500;margin-top:4px}",
      "#wcShell:not(.adm) #wcCoach .co-c{border:0;border-bottom:1px solid #F2F4F6;border-radius:0;padding:8px 0;margin:0;gap:12px}#wcShell:not(.adm) #wcCoach .co-pin{width:20px;height:20px;font-size:12px;line-height:16px;letter-spacing:0;font-weight:600;background:var(--bl1);color:var(--bl7)}#wcShell:not(.adm) #wcCoach .co-c .rg{font-size:12px;line-height:16px;letter-spacing:0;font-weight:600}#wcShell:not(.adm) #wcCoach .co-c .rg input{height:28px;font-size:13px;line-height:18px;letter-spacing:-.1px;font-weight:600}#wcShell:not(.adm) #wcCoach .co-c .tx{height:32px;font-size:14px;line-height:20px;letter-spacing:-.2px;font-weight:500;border-radius:8px;margin-top:8px}#wcShell:not(.adm) #wcCoach .co-c .co-xwhy{height:30px;border-radius:8px;font-weight:500}#wcShell:not(.adm) #wcCoach .co-c .del{font-size:12px;line-height:16px;letter-spacing:0;font-weight:500}",
      "#wcShell:not(.adm) #wcCoach .co-adds{gap:8px;margin:12px 0 16px}#wcShell:not(.adm) #wcCoach .co-add{flex:none;border:1px solid var(--bd);border-radius:7px;padding:0 12px;height:28px;font-size:13px;line-height:18px;letter-spacing:-.1px;font-weight:600;color:var(--t2)}#wcShell:not(.adm) #wcCoach .co-note{border-radius:8px;font-size:14px;line-height:20px;letter-spacing:-.2px;font-weight:500;min-height:64px;padding:8px 12px}",
      "#wcShell:not(.adm) #wcCoach .co-foot{position:sticky;bottom:0;z-index:2;background:#fff;margin:16px -20px 0;padding:12px 20px;border-top:1px solid var(--bd)}#wcShell:not(.adm) #wcCoach .co-foot .co-xn{font-size:12px;line-height:16px;letter-spacing:0;font-weight:500}#wcShell:not(.adm) #wcCoach .co-btn{height:34px;padding:0 16px;border-radius:8px;font-size:14px;line-height:20px;letter-spacing:-.2px;font-weight:600}",
      "#wcShell:not(.adm) #wcCoach .co-pv{width:auto;border:0;border-top:1px solid #F2F4F6;padding:16px 20px 20px}#wcShell:not(.adm) #wcCoach .co-pv .cap{font-size:15px;line-height:22px;letter-spacing:-.3px;font-weight:600;color:var(--t1);margin-bottom:4px}#wcShell:not(.adm) #wcCoach .co-pv .cap2{font-size:12px;line-height:16px;letter-spacing:0;font-weight:500;margin:0 0 12px}#wcShell:not(.adm) #wcCoach .mo-card{max-width:360px;border-radius:12px;padding:16px}#wcShell:not(.adm) #wcCoach .co-empty{font-size:13px;line-height:18px;letter-spacing:-.1px;padding:32px 12px}",
      "#wcShell:not(.adm) .tdbar{display:flex;gap:8px;margin:0 0 12px}#wcShell:not(.adm) .tdbar button{flex:1;display:flex;align-items:center;justify-content:space-between;gap:8px;height:48px;padding:0 16px;border:1px solid var(--bd);border-radius:12px;background:#fff;font-size:13px;line-height:18px;letter-spacing:-.1px;color:var(--t2);white-space:nowrap}#wcShell:not(.adm) .tdbar button b{font-size:18px;line-height:26px;letter-spacing:-.4px;font-weight:700;color:var(--t1)}#wcShell:not(.adm) .tdbar button.z{color:var(--t3)}#wcShell:not(.adm) .tdbar button.z b{color:#C4CBD3;font-weight:600}#wcShell:not(.adm) .tdbar button.hot b{color:var(--bl)}#wcShell:not(.adm) .tdbar button:hover{border-color:#B9D0FF}#wcShell:not(.adm) .tdbar button.on{border-color:var(--bl);background:#F2F7FF;color:var(--bl7);box-shadow:inset 0 0 0 1px var(--bl)}#wcShell:not(.adm) .tdbar button.on b{color:var(--bl)}",
      "#wcShell:not(.adm) table.ap .apn+.tsub{max-width:none;white-space:nowrap}#wcShell:not(.adm) .er2{color:var(--er);font-weight:600}",
      "#wcShell:not(.adm) .stp.ro button{cursor:default;pointer-events:none;height:34px;font-size:12px;line-height:16px;letter-spacing:0}#wcShell:not(.adm) .stp.ro{margin:12px 0 0}",
      "#wcShell:not(.adm) .nxt{border:1px solid #CFE0FF;background:#F7FAFF;border-radius:12px;padding:16px 16px;margin:12px 0 4px}#wcShell:not(.adm) .nxt h4{font-size:13px;line-height:18px;letter-spacing:-.1px;font-weight:700;color:var(--bl7);margin:0 0 12px}#wcShell:not(.adm) .nxt .g3f{display:grid;grid-template-columns:1.15fr 1fr .85fr;gap:8px}#wcShell:not(.adm) .nxt label{display:block;font-size:12px;line-height:16px;letter-spacing:0;color:var(--t3);margin-bottom:4px}#wcShell:not(.adm) .nxt .dinp,#wcShell:not(.adm) .nxt select.sel{width:100%;height:36px;background:#fff}#wcShell:not(.adm) .nxt .hint{font-size:12px;line-height:16px;letter-spacing:0;color:var(--t3);margin-top:8px}#wcShell:not(.adm) .nxt .act{display:flex;gap:8px;margin-top:12px}#wcShell:not(.adm) .nxt .act .btn.pri{flex:1}#wcShell:not(.adm) .nxt .act .btn[disabled]{opacity:.4}#wcShell:not(.adm) .nxt textarea{display:block;width:100%;min-height:60px;border:1px solid var(--bd);border-radius:8px;padding:8px 12px;font:inherit;font-size:13px;line-height:18px;letter-spacing:-.1px;resize:vertical;background:#fff;box-sizing:border-box}#wcShell:not(.adm) .nxt .opts{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}#wcShell:not(.adm) .nxt .neg2{display:flex;align-items:center;gap:12px;margin-top:12px;padding-top:12px;border-top:1px solid #E1EBFF;font-size:12px;line-height:16px;letter-spacing:0;color:var(--t3)}#wcShell:not(.adm) .nxt .neg2 .lnk2{font-size:12px;line-height:16px;letter-spacing:0;color:var(--t2)}",
      "#wcShell:not(.adm) .dgh{align-items:center}#wcShell:not(.adm) .dgh .gst{display:flex;gap:4px}#wcShell:not(.adm) .dgh .r2{display:flex;gap:8px}#wcShell:not(.adm) table.op tr.hl td{background:#FFFBF2}#wcShell:not(.adm) table.op tr.hl:hover td{background:#FFF5E3}#wcShell:not(.adm) .big2{font-size:15px;line-height:22px;letter-spacing:-.3px;font-weight:700}",
      "#wcShell:not(.adm) .toast.tu{display:flex;align-items:center;gap:16px;padding:12px 12px 12px 20px}#wcShell:not(.adm) .toast.tu button{color:#8FB6FF;font-weight:700;font-size:14px;line-height:20px;letter-spacing:-.2px;padding:4px 8px;border-radius:8px}#wcShell:not(.adm) .toast.tu button:hover{background:rgba(255,255,255,.1)}",
      "#wcShell:not(.adm) .kline{display:flex;align-items:center;gap:20px;flex-wrap:wrap;margin:-4px 0 16px;font-size:13px;line-height:18px;letter-spacing:-.1px;color:var(--t3)}#wcShell:not(.adm) .kline b{color:var(--t1);font-weight:700;margin:0 2px}#wcShell:not(.adm) .kline em{font-style:normal;color:var(--t3);margin-left:4px}#wcShell:not(.adm) .kline .kl{margin-left:auto;display:inline-flex;align-items:center;gap:2px;height:30px;padding:0 12px 0 12px;border:1px solid var(--bd);border-radius:8px;background:#fff;font-size:13px;line-height:18px;letter-spacing:-.1px;color:var(--t2)}#wcShell:not(.adm) .kline .kl.er{border-color:#FFD0D4;background:#FFF5F6;color:var(--er)}#wcShell:not(.adm) .kline .kl.er b{color:var(--er)}#wcShell:not(.adm) .kline .kl svg{width:14px;height:14px}",
      "#wcShell:not(.adm) .nowc{padding:4px 16px;margin-bottom:12px}#wcShell:not(.adm) .nrow{display:flex;align-items:center;gap:12px;padding:8px 0}#wcShell:not(.adm) .nrow+.nrow{border-top:1px solid var(--bd)}#wcShell:not(.adm) .nrow>p{width:96px;flex:none;font-size:13px;line-height:18px;letter-spacing:-.1px;color:var(--t2)}#wcShell:not(.adm) .nrow>p b{color:var(--bl)}#wcShell:not(.adm) .nrow>div{display:flex;gap:8px;flex-wrap:wrap}#wcShell:not(.adm) .nchip{display:inline-flex;align-items:center;gap:8px;height:30px;padding:0 12px;border:1px solid var(--bd);border-radius:8px;background:#fff;font-size:13px;line-height:18px;letter-spacing:-.1px;white-space:nowrap}#wcShell:not(.adm) .nchip:hover{border-color:#B9D0FF;background:#F7FAFF}#wcShell:not(.adm) .nchip b{font-weight:700;color:var(--bl7)}",
      "#wcShell:not(.adm) .pastb{display:block;width:100%;height:40px;border-top:1px solid var(--bd);font-size:13px;line-height:18px;letter-spacing:-.1px;color:var(--t2);background:#FAFBFC}#wcShell:not(.adm) .pastb:hover{background:#F2F4F6}",
      "#wcShell:not(.adm) .cgrp{padding:12px 0;border-bottom:1px solid var(--bd)}#wcShell:not(.adm) .cgh{display:flex;align-items:center;gap:8px;margin-bottom:4px}#wcShell:not(.adm) .cgh b{font-size:15px;line-height:22px;letter-spacing:-.3px}#wcShell:not(.adm) .cgh .r2{display:flex;gap:8px}#wcShell:not(.adm) .cit{font-size:13px;line-height:18px;letter-spacing:-.1px;color:var(--t2);padding:2px 0}#wcShell:not(.adm) .crl{display:block;font-size:12px;line-height:16px;letter-spacing:0;color:var(--t3);margin:12px 0 4px}#wcShell:not(.adm) .cfb .sel.w,#wcShell:not(.adm) .cfb .dinp.w{width:100%;height:38px}",
      "#wcShell:not(.adm) .xopts{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:16px 0 4px}#wcShell:not(.adm) .xo{display:flex;flex-direction:column;align-items:flex-start;gap:2px;padding:12px 12px;border:1px solid var(--bd);border-radius:10px;background:#fff;text-align:left}#wcShell:not(.adm) .xo b{font-size:14px;line-height:20px;letter-spacing:-.2px;font-weight:600}#wcShell:not(.adm) .xo span{font-size:12px;line-height:16px;letter-spacing:0;color:var(--t3)}#wcShell:not(.adm) .xo:hover{border-color:#B9D0FF}#wcShell:not(.adm) .xo.on{border-color:var(--bl);background:#F2F7FF;box-shadow:inset 0 0 0 1px var(--bl)}#wcShell:not(.adm) .xo.on span{color:var(--bl7)}#wcShell:not(.adm) .xend{font-size:13px;line-height:18px;letter-spacing:-.1px;margin:12px 0 4px;color:var(--t2)}#wcShell:not(.adm) .xend b{color:var(--bl7)}",
      "#wcShell:not(.adm) .cmd .list .cmdh{font-size:12px;line-height:16px;letter-spacing:0;color:var(--t3);padding:12px 16px 4px;margin:0}",
      "#wcShell:not(.adm) table.ob th .thall{margin-left:8px;height:22px;padding:0 8px;border-radius:6px;background:#EEF4FF;color:var(--bl7);font-size:12px;line-height:16px;letter-spacing:0;font-weight:600;vertical-align:middle}#wcShell:not(.adm) table.ob th .thall:hover{background:#DDE9FF}",
      "#wcShell:not(.adm) .card.odue{border-color:#FFD0D4;margin-bottom:12px}#wcShell:not(.adm) .card.odue .tgh{background:#FFF7F8}#wcShell:not(.adm) .card.odue .tgh b{color:var(--er)}",
      "#wcShell:not(.adm) .nchip em{font-style:normal;font-size:12px;line-height:16px;letter-spacing:0;font-weight:600;color:var(--t3);margin-left:2px}#wcShell:not(.adm) .nchip em.er{color:var(--er)}#wcShell:not(.adm) .nchip em.bl{color:var(--bl7)}#wcShell:not(.adm) .nchip.er{border-color:#FFD0D4}#wcShell:not(.adm) .nchip.er b{color:var(--er)}",
      "#wcShell:not(.adm) .rosh{display:flex;align-items:center;justify-content:space-between;margin:20px 0 8px}#wcShell:not(.adm) .rosh .sec{margin:0}#wcShell:not(.adm) .cupgo{display:flex;align-items:center;gap:8px;width:100%;padding:12px 12px;margin-bottom:8px;border:1px solid #CFE0FF;border-radius:10px;background:#F7FAFF;text-align:left;font-size:13px;line-height:18px;letter-spacing:-.1px}#wcShell:not(.adm) .cupgo b{color:var(--bl7)}#wcShell:not(.adm) .cupgo svg{width:14px;height:14px;color:var(--bl7);order:3;margin-left:auto}#wcShell:not(.adm) .cupgo:hover{background:#EEF4FF}",
      "#wcShell:not(.adm) .prow2{display:flex;align-items:center;gap:12px;padding:8px 0;border-bottom:1px solid var(--bd)}#wcShell:not(.adm) .prow2 .pl{flex:1;min-width:0;cursor:pointer}#wcShell:not(.adm) .prow2 .pl b{font-size:14px;line-height:20px;letter-spacing:-.2px;margin-right:8px}#wcShell:not(.adm) .prow2 .pl .tsub{font-size:12px;line-height:16px;letter-spacing:0}#wcShell:not(.adm) .prow2.cx .pl b{color:var(--t3);text-decoration:line-through}#wcShell:not(.adm) .prow2 .lnk{font-size:12px;line-height:16px;letter-spacing:0}",
      "#wcShell:not(.adm) .attg{display:flex;border:1px solid var(--bd);border-radius:8px;overflow:hidden}#wcShell:not(.adm) .attg button{height:28px;padding:0 12px;font-size:12px;line-height:16px;letter-spacing:0;color:var(--t3);background:#fff}#wcShell:not(.adm) .attg button+button{border-left:1px solid var(--bd)}#wcShell:not(.adm) .attg button.on.ok{background:#E8F7EF;color:#0E8A55;font-weight:700}#wcShell:not(.adm) .attg button.on.er{background:#FFF0F1;color:var(--er);font-weight:700}",
      "#wcShell:not(.adm) .wat{color:#B45309;font-weight:600}",
      "#wcShell:not(.adm) .cgrid.lv{grid-template-columns:minmax(0,1fr) 340px}#wcShell:not(.adm) .cgrid.lv .live{padding:12px 0 20px}",
      "#wcShell:not(.adm) .cupfs{position:fixed;inset:0;z-index:200;background:#0B1220;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px}#wcShell:not(.adm) .cupfs .fs-s{font-size:24px;line-height:32px;letter-spacing:-.6px;color:#9AA4B2}#wcShell:not(.adm) .cupfs .fs-n{font-size:56px;font-weight:700}#wcShell:not(.adm) .cupfs .fs-t{font-size:220px;font-weight:700;letter-spacing:-4px;font-variant-numeric:tabular-nums;line-height:1}#wcShell:not(.adm) .cupfs .x{position:absolute;top:24px;right:24px;color:#9AA4B2;font-size:15px;line-height:22px;letter-spacing:-.3px;padding:8px 16px;border:1px solid #2A3445;border-radius:10px}",
      "#wcShell:not(.adm) .bxr{cursor:pointer}#wcShell:not(.adm) .bxr.op{background:#F7FAFF}#wcShell:not(.adm) .bxd{padding:4px 12px 16px 40px;border-bottom:1px solid var(--bd);background:#F7FAFF}#wcShell:not(.adm) .bxd .kv{margin:0}#wcShell:not(.adm) .rfs{display:flex;flex-wrap:wrap;gap:8px}#wcShell:not(.adm) .rfs span{font-size:12px;line-height:16px;letter-spacing:0;color:var(--t2);padding:4px 8px;border-radius:6px;background:#fff;border:1px solid var(--bd)}#wcShell:not(.adm) .rfs b{color:var(--t1)}",
      "#wcShell:not(.adm) .mname b{color:var(--bl7)}#wcShell:not(.adm) .mname:hover b{text-decoration:underline}",
      "#wcShell:not(.adm) .cupfs .fs-s,#wcShell:not(.adm) .cupfs .fs-n{display:block;margin:0;line-height:1.35}#wcShell:not(.adm) .cupfs .fs-n{margin-bottom:8px}#wcShell:not(.adm) .live .opts+.tsub{margin-top:12px}",
      "#wcShell:not(.adm) .card.care{margin-bottom:16px;border-color:#FFE0B8}#wcShell:not(.adm) .card.care .ch{display:flex;align-items:baseline;gap:12px;padding:16px 20px 8px}#wcShell:not(.adm) .card.care .ch h3{font-size:15px;line-height:22px;letter-spacing:-.3px;font-weight:700}#wcShell:not(.adm) .card.care .ch h3 b{color:#B45309}#wcShell:not(.adm) .cmemo{display:flex;gap:8px;justify-content:flex-end}#wcShell:not(.adm) .cmemo .dinp{width:200px;height:28px;font-size:12px;line-height:16px;letter-spacing:0}",
      "#wcCoach .co-ctx{margin:8px 0 12px;font-size:13px;line-height:18px;letter-spacing:-.1px;color:var(--t3)}#wcCoach .co-ctx button{display:inline-flex;align-items:center;gap:4px;height:30px;padding:0 12px;border:1px solid var(--bd);border-radius:8px;background:#fff;font-size:13px;line-height:18px;letter-spacing:-.1px;color:var(--t2)}#wcCoach .co-ctx button b{color:var(--t1)}#wcCoach .co-ctx button span{color:var(--bl7);margin-left:8px}#wcCoach .co-ctxl{margin-top:8px;border:1px solid var(--bd);border-radius:10px;background:#fff;overflow:hidden}#wcCoach .co-ctxr{display:flex;align-items:center;gap:12px;padding:8px 16px;border-top:1px solid var(--bd);cursor:pointer;font-size:13px;line-height:18px;letter-spacing:-.1px}#wcCoach .co-ctxr:first-child{border-top:0}#wcCoach .co-ctxr:hover{background:#F7FAFF}#wcCoach .co-ctxr .d{width:64px;color:var(--t3)}#wcCoach .co-ctxr b{font-weight:600}#wcCoach .co-ctxr .m{flex:1;color:var(--t3)}",
      "#wcCoach .co-same{margin-left:8px;height:32px;padding:0 12px;border:1px solid var(--bd);border-radius:8px;background:#fff;font-size:13px;line-height:18px;letter-spacing:-.1px;font-weight:600;color:var(--t2);white-space:nowrap}#wcCoach .co-same:hover{border-color:#B9D0FF;color:var(--bl7)}#wcCoach .co-in::placeholder{color:#B0B8C1}",
      "#wcCoach .co-xnow{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:12px;line-height:16px;letter-spacing:0}",
      "#wcShell:not(.adm) .isum{display:grid;grid-template-columns:repeat(5,1fr);background:#fff;border:1px solid var(--bd);border-radius:14px;margin-bottom:12px}#wcShell:not(.adm) .isum>div{padding:16px 20px;border-left:1px solid var(--bd)}#wcShell:not(.adm) .isum>div:first-child{border-left:0}#wcShell:not(.adm) .isum p{font-size:13px;line-height:18px;letter-spacing:-.1px;color:var(--t3);margin:0 0 4px}#wcShell:not(.adm) .isum b{font-size:24px;line-height:32px;letter-spacing:-.6px;font-weight:700}#wcShell:not(.adm) .isum b small{font-size:13px;line-height:18px;letter-spacing:-.1px;font-weight:500;color:var(--t3);margin-left:2px}#wcShell:not(.adm) .isum em{display:block;font-style:normal;font-size:12px;line-height:16px;letter-spacing:0;color:var(--t3);margin-top:4px;white-space:nowrap}#wcShell:not(.adm) .upc{color:#0E8A55}#wcShell:not(.adm) .dnc{color:var(--er)}",
      "#wcShell:not(.adm) .card.pad h3 .tsub{font-size:12px;line-height:16px;letter-spacing:0;font-weight:500;margin-left:8px}#wcShell:not(.adm) .card.pad+.card.pad,#wcShell:not(.adm) .fcard{margin-bottom:12px}#wcShell:not(.adm) .fgrid{display:grid;grid-template-columns:1fr 1fr;gap:28px;margin-top:8px}",
      "#wcShell:not(.adm) .drow{display:flex;align-items:center;gap:12px;width:100%;padding:12px 12px;border:1px solid var(--bd);border-radius:10px;background:#fff;margin-bottom:8px;text-align:left}#wcShell:not(.adm) .drow .dl{width:110px;font-size:13px;line-height:18px;letter-spacing:-.1px;color:var(--t2)}#wcShell:not(.adm) .drow b{font-size:15px;line-height:22px;letter-spacing:-.3px;font-weight:700;width:56px}#wcShell:not(.adm) .drow b.dn{color:var(--er)}#wcShell:not(.adm) .drow b.wa{color:#B45309}#wcShell:not(.adm) .drow .tsub{flex:1;font-size:12px;line-height:16px;letter-spacing:0}#wcShell:not(.adm) .drow .dg{font-size:12px;line-height:16px;letter-spacing:0;color:var(--bl7)}#wcShell:not(.adm) .drow:hover{border-color:#B9D0FF}#wcShell:not(.adm) .drow.on{border-color:var(--bl);background:#F7FAFF}#wcShell:not(.adm) .dlist{border:1px solid var(--bd);border-radius:10px;margin:-2px 0 8px;padding:0 12px;background:#fff}#wcShell:not(.adm) .dlist .hrow{cursor:pointer}#wcShell:not(.adm) .dlist .hrow:hover b{color:var(--bl7)}#wcShell:not(.adm) .dlist .lm{max-width:46%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      "#wcShell:not(.adm) table.itab{width:100%;margin-top:8px}#wcShell:not(.adm) table.itab th{font-size:12px;line-height:16px;letter-spacing:0;color:var(--t3);font-weight:500;text-align:left;padding:8px 8px;background:none;border-bottom:1px solid var(--bd)}#wcShell:not(.adm) table.itab td{padding:8px;border-bottom:1px solid #F2F4F6;font-size:13px;line-height:18px;letter-spacing:-.1px}#wcShell:not(.adm) table.itab .r{text-align:right}#wcShell:not(.adm) .ib{display:block;position:relative;height:8px;border-radius:4px;background:#F2F4F6}#wcShell:not(.adm) .ib i{position:absolute;left:0;top:0;height:8px;border-radius:4px;background:#C9DBFF}#wcShell:not(.adm) .ib i.j{background:var(--bl)}",
      "#wcShell:not(.adm) .box.cf.nedit{width:min(1040px,94vw);max-width:none}#wcShell:not(.adm) .ncols{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:20px;margin-top:8px}#wcShell:not(.adm) .ncols .form label{display:block}#wcShell:not(.adm) .opts.nt{margin:4px 0 12px}#wcShell:not(.adm) .npin{display:flex;align-items:center;gap:12px;padding:12px 12px;border:1px solid var(--bd);border-radius:10px;margin-bottom:12px}#wcShell:not(.adm) .npin b{font-size:14px;line-height:20px;letter-spacing:-.2px}#wcShell:not(.adm) .npin .tsub{font-size:12px;line-height:16px;letter-spacing:0;margin-top:2px}#wcShell:not(.adm) .lnkin{display:inline-flex;gap:8px}#wcShell:not(.adm) .lnkin[hidden]{display:none}#wcShell:not(.adm) .lnkin .dinp{height:30px;width:220px}#wcShell:not(.adm) .lnkin button{height:30px}",
      "#wcShell:not(.adm) .npv{background:#F2F4F6;border-radius:14px;padding:16px}#wcShell:not(.adm) .npvc{background:#fff;border-radius:12px;padding:16px;margin-top:8px;box-shadow:0 1px 2px rgba(0,0,0,.04);max-height:420px;overflow:auto}#wcShell:not(.adm) .npvh{display:flex;align-items:center;gap:8px}#wcShell:not(.adm) .npvh b{font-size:15px;line-height:22px;letter-spacing:-.3px}#wcShell:not(.adm) .npvh .pb{font-size:12px;line-height:16px;letter-spacing:0;font-weight:700;color:var(--er);background:#FFF0F1;border-radius:6px;padding:2px 8px}#wcShell:not(.adm) .npvc .rich{margin-top:12px;font-size:14px;line-height:20px;letter-spacing:-.2px}",
      "#wcShell:not(.adm) tr.hd td{color:var(--t3)}#wcShell:not(.adm) .unr{display:flex;flex-wrap:wrap;gap:8px}#wcShell:not(.adm) .unr span{font-size:13px;line-height:18px;letter-spacing:-.1px;padding:4px 8px;border:1px solid var(--bd);border-radius:8px}",
      "#wcShell:not(.adm) .drawer .df .why{margin-top:8px}",
      "#wcShell:not(.adm) .drawer dl.kv{grid-template-columns:132px 1fr}",
      "#wcShell:not(.adm) .kline .kl0{display:inline-flex;align-items:baseline;gap:2px;font-size:13px;line-height:18px;letter-spacing:-.1px;color:var(--t3);background:none;padding:0}#wcShell:not(.adm) .kline .kl0:hover{color:var(--bl7)}#wcShell:not(.adm) .kline em.upc{color:#0E8A55}#wcShell:not(.adm) .kline em.dnc{color:var(--er)}",
      "#wcShell:not(.adm) .htodo{padding:4px 0}#wcShell:not(.adm) .hgrp .hgl{font-size:12px;line-height:16px;letter-spacing:0;font-weight:600;color:var(--t3);padding:12px 16px 2px;margin:0}#wcShell:not(.adm) .hgrp+.hgrp{border-top:1px solid var(--bd)}#wcShell:not(.adm) .hgrp .done{padding:16px 16px;font-size:13px;line-height:18px;letter-spacing:-.1px;color:#0E8A55;margin:0}#wcShell:not(.adm) .hgrp .zero{display:flex;align-items:center;gap:8px;padding:8px 16px 12px;margin:0;font-size:12px;line-height:16px;letter-spacing:0;color:var(--t3)}#wcShell:not(.adm) .hgrp .zero svg{width:14px;height:14px;color:#1BA56A;flex:none}",
      "#wcShell:not(.adm) details.hgrp summary{display:flex;align-items:center;gap:8px;padding:12px 16px;cursor:pointer;font-size:13px;line-height:18px;letter-spacing:-.1px;color:var(--t2);list-style:none}#wcShell:not(.adm) details.hgrp summary::-webkit-details-marker{display:none}#wcShell:not(.adm) details.hgrp summary b{color:var(--t1)}#wcShell:not(.adm) details.hgrp summary::after{content:\"펼치기\";margin-left:auto;font-size:12px;line-height:16px;letter-spacing:0;color:var(--bl7)}#wcShell:not(.adm) details.hgrp[open] summary::after{content:\"접기\"}",
      "#wcShell:not(.adm) .sched tr.live td{background:#F2F7FF}#wcShell:not(.adm) .sched tr.live b{color:var(--bl7)}#wcShell:not(.adm) .sched tr.past td{color:var(--t3)}#wcShell:not(.adm) .sched tr.past b{color:var(--t3);font-weight:500}#wcShell:not(.adm) .sched .lv{font-size:12px;line-height:16px;letter-spacing:0;font-weight:700;color:var(--bl)}",
      "/* 12-15 글자·여백 체계: 본문 최대 1200px · 표 칸 맞춤 */#wcShell .main:not(.flush){display:grid;grid-template-columns:minmax(0,1200px);justify-content:center;align-content:start}#wcShell .main:not(.flush)>button{justify-self:start}#wcShell th{padding:10px 16px}#wcShell td{padding:12px 16px;font-size:14px;line-height:20px;letter-spacing:-.2px}#wcShell td.n{font-size:15px;line-height:22px;letter-spacing:-.3px;font-weight:600}#wcShell .card>table:not(.ob):not(.mx):not(.itab):not(.mini) th,#wcShell .card>table:not(.ob):not(.mx):not(.itab):not(.mini) td{width:1%;white-space:nowrap}#wcShell .card>table:not(.ob):not(.mx):not(.itab):not(.mini) tr>:last-child{width:auto}#wcShell .card.pad{padding:20px}",
      "/* 12-21 디자인 체계: 배경 #F4F5F7 · 카드 흰색 · 선 #E5E8EB · 구분선 #F2F4F6 · 글자 #191F28/#4E5968/#8B95A1/#B0B8C1 · 주 색 #3376FB · 상태 초록/빨강/주황 · 모서리 6/10/12/16 · 여백 4의 배수 */\n#wcShell{--bg:#F4F5F7;--t1:#191F28;--t2:#4E5968;--t3:#8B95A1;--t4:#B0B8C1;--bd:#E5E8EB;--dv:#F2F4F6;--bl:#3376FB;--bl1:#EEF6FF;--bl2:#D1E2FF;--bl7:#2860E1;--er:#F04452;--er1:#FEEEEF;--ok:#32B06A;--ok1:#EAF7EF;--wa:#E08600;--wa1:#FFF4E5;--sh1:0 1px 2px rgba(25,31,40,.04);--sh2:0 12px 32px rgba(25,31,40,.10);font-size:14px;line-height:20px;letter-spacing:-.2px;word-break:keep-all}\n#wcShell .body{flex:1;display:flex;min-height:0;position:relative}\n#wcShell .snav{width:232px;flex:none;background:#fff;border-right:1px solid var(--bd);display:flex;flex-direction:column;padding:20px 12px 12px;overflow:auto}\n#wcShell .slogo{display:block;height:20px;margin:4px 12px 28px;cursor:pointer}#wcShell .slogo svg{height:20px;width:auto;display:block}\n#wcShell .sg{margin-bottom:20px}#wcShell .sg-t{padding:0 12px 4px;font-size:12px;line-height:16px;letter-spacing:0;font-weight:500;color:var(--t3)}\n#wcShell .si{display:flex;align-items:center;gap:12px;height:36px;padding:0 12px;border-radius:10px;color:var(--t2);font-size:14px;line-height:20px;letter-spacing:-.2px;font-weight:500;cursor:pointer;text-decoration:none}\n#wcShell .si svg{width:18px;height:18px;flex:none;fill:none;stroke:var(--t3);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}\n#wcShell .si:hover{color:var(--t1)}#wcShell .si.on{background:var(--bl1);color:var(--bl);font-weight:600}#wcShell .si.on svg{stroke:var(--bl)}#wcShell .si.in{color:var(--t1);font-weight:600}#wcShell .si.in svg{stroke:var(--t1)}\n#wcShell .si.sub{height:32px;padding-left:42px;font-size:13px;line-height:18px;letter-spacing:-.1px}#wcShell .si>svg:last-child:not(:first-child){width:14px;height:14px;margin-left:auto}\n#wcShell .si .cnt{margin-left:auto;font-size:12px;line-height:16px;letter-spacing:0;font-weight:600;color:var(--bl)}#wcShell .si .cnt.e{color:var(--er)}#wcShell .si .cnt:empty{display:none}\n#wcShell .mef{margin-top:auto;display:flex;align-items:center;gap:8px;padding:12px 4px 0;border-top:1px solid var(--dv);position:relative}\n#wcShell .mef .me{flex:1;min-width:0;display:flex;align-items:center;gap:12px;padding:4px 8px;border-radius:10px;text-align:left}#wcShell .mef .me:hover{background:var(--bg)}\n#wcShell .av{width:32px;height:32px;border-radius:50%;background:var(--bl1);color:var(--bl);display:flex;align-items:center;justify-content:center;font-size:13px;line-height:18px;font-weight:600;flex:none}\n#wcShell .me .mt{display:flex;flex-direction:column;min-width:0}#wcShell .me .mt b{font-size:13px;line-height:18px;letter-spacing:-.1px;font-weight:600;color:var(--t1)}#wcShell .me .mt small{font-size:12px;line-height:16px;letter-spacing:0;color:var(--t3);font-weight:500}\n#wcShell .mgear{width:36px;height:36px;border-radius:10px;display:flex;align-items:center;justify-content:center;flex:none}#wcShell .mgear svg{width:18px;height:18px;fill:none;stroke:var(--t3);stroke-width:1.8}#wcShell .mgear:hover,#wcShell .mgear.on{background:var(--bl1)}#wcShell .mgear.on svg{stroke:var(--bl)}\n#wcShell .mef .pop{top:auto;bottom:52px;left:0;right:auto;width:220px}\n#wcShell .col{flex:1;min-width:0;display:flex;flex-direction:column;position:relative}\n#wcShell .hd{height:64px;flex:none;background:var(--bg);border:0;padding:0 32px;gap:16px}\n#wcShell .crumb{font-size:13px;line-height:18px;letter-spacing:-.1px;color:var(--t3);gap:4px}#wcShell .crumb b{color:var(--t1);font-weight:600}\n#wcShell .search{position:static;transform:none;margin-left:auto;width:320px;height:40px;border:1px solid var(--bd);background:#fff;border-radius:12px;padding:0 12px;gap:8px;color:var(--t4);font-size:14px;line-height:20px;letter-spacing:-.2px}\n#wcShell .kbd{font-size:12px;line-height:16px;letter-spacing:0;font-weight:500;color:var(--t3);padding:0 4px}\n#wcShell .hr{margin-left:0}#wcShell .bell{width:40px;height:40px;border:1px solid var(--bd);background:#fff;border-radius:12px;display:flex;align-items:center;justify-content:center}#wcShell .bell svg{width:18px;height:18px;fill:none;stroke:var(--t2);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}\n#wcShell .main{padding:8px 32px 32px}#wcShell:not(.adm) .main{padding:8px 32px 32px}#wcShell .main.flush,#wcShell:not(.adm) .main.flush{padding:0}\n#wds.inshell .side{height:calc(100vh - 64px - var(--top))}\n#wcShell .ph{align-items:flex-end;margin-bottom:20px}#wcShell:not(.adm) .ph{margin-bottom:20px}#wcShell .ph h1,#wcShell:not(.adm) .ph h1{font-size:24px;line-height:32px;letter-spacing:-.6px;font-weight:700}#wcShell .ph .sub,#wcShell:not(.adm) .ph .sub{font-size:14px;line-height:20px;letter-spacing:-.2px;color:var(--t3);margin-bottom:4px}\n#wcShell .sec,#wcShell:not(.adm) .sec{font-size:18px;line-height:26px;letter-spacing:-.4px;font-weight:600;margin:24px 0 12px}#wcShell .sec .tsub{margin-left:8px}\n#wcShell .card,#wcShell:not(.adm) .card{background:#fff;border:0;border-radius:16px;box-shadow:var(--sh1)}#wcShell .card.pad,#wcShell:not(.adm) .card.pad{padding:20px}\n#wcShell:not(.adm) .card table tr:first-child th:first-child{border-top-left-radius:16px}#wcShell:not(.adm) .card table tr:first-child th:last-child{border-top-right-radius:16px}\n#wcShell th,#wcShell:not(.adm) th{height:40px;padding:0 16px;font-size:12px;line-height:16px;letter-spacing:0;font-weight:500;color:var(--t3);background:none;border-bottom:1px solid var(--bd)}\n#wcShell td,#wcShell:not(.adm) td{height:56px;padding:8px 16px;font-size:14px;line-height:20px;letter-spacing:-.2px;color:var(--t1);border-bottom:1px solid var(--dv)}\n#wcShell td.n,#wcShell:not(.adm) td.n{font-size:14px;line-height:20px;letter-spacing:-.2px;font-weight:600}\n#wcShell tr.click:hover td{background:#F9FAFB}#wcShell tr.on td,#wcShell:not(.adm) tr.on td{background:#F7FAFF}#wcShell:not(.adm) tr.on td:first-child{box-shadow:inset 3px 0 0 var(--bl)}\n#wcShell .tsub,#wcShell:not(.adm) td .tsub{font-size:12px;line-height:16px;letter-spacing:0;font-weight:500;color:var(--t3)}\n#wcShell .who2 b{font-weight:600;color:var(--t1)}#wcShell .who2 i{font-style:normal;font-weight:400;color:var(--t3)}\n#wcShell .btn,#wcShell:not(.adm) .btn{gap:4px;border-radius:12px;font-weight:600}\n#wcShell .btn.md,#wcShell:not(.adm) .btn.md{height:40px;padding:0 16px;border-radius:12px;font-size:14px;line-height:20px;letter-spacing:-.2px}\n#wcShell .btn.sm,#wcShell:not(.adm) .btn.sm{height:32px;padding:0 12px;border-radius:10px;font-size:13px;line-height:18px;letter-spacing:-.1px}\n#wcShell .btn.lg,#wcShell:not(.adm) .btn.lg{height:48px;padding:0 20px;border-radius:12px;font-size:15px;line-height:22px;letter-spacing:-.3px}\n#wcShell .btn.pri{background:var(--bl);color:#fff}#wcShell .btn.pri:hover{background:var(--bl7)}\n#wcShell .btn.weak,#wcShell:not(.adm) .btn.weak{background:#fff;color:var(--t1);box-shadow:inset 0 0 0 1px var(--bd)}#wcShell .btn.weak:hover{box-shadow:inset 0 0 0 1px var(--t4)}\n#wcShell .btn.dweak{background:#fff;color:var(--er);box-shadow:inset 0 0 0 1px var(--bd)}#wcShell .btn.dng{background:var(--er);color:#fff}\n#wcShell:not(.adm) .btn.menu-dots,#wcShell:not(.adm) .btn.md.menu-dots{width:40px}#wcShell:not(.adm) .btn.lg.menu-dots{width:48px}\n#wcShell .badge,#wcShell:not(.adm) .st,#wcShell .tg{display:inline-flex;align-items:center;height:24px;padding:0 8px;border-radius:6px;font-size:12px;line-height:16px;letter-spacing:0;font-weight:600;white-space:nowrap;gap:0}\n#wcShell:not(.adm) .st{background:#fff;color:var(--t2);box-shadow:inset 0 0 0 1px var(--bd)}#wcShell:not(.adm) .st:before{display:none}\n#wcShell .badge.bl,#wcShell:not(.adm) .st.bl,#wcShell .tg{background:var(--bl1);color:var(--bl);box-shadow:none}\n#wcShell .badge.ok,#wcShell:not(.adm) .st.ok,#wcShell:not(.adm) .okb{background:var(--ok1);color:var(--ok);box-shadow:none}\n#wcShell .badge.er,#wcShell:not(.adm) .st.er,#wcShell .tg.er{background:var(--er1);color:var(--er);box-shadow:none}\n#wcShell .badge.wa,#wcShell:not(.adm) .st.wa{background:var(--wa1);color:var(--wa);box-shadow:none}\n#wcShell .badge.mu,#wcShell .tg.mu{background:#fff;color:var(--t2);box-shadow:inset 0 0 0 1px var(--bd);border:0}\n#wcShell .seg2,#wcShell:not(.adm) .seg2,#wcShell .dtabs,#wcShell:not(.adm) .dtabs{gap:24px;border-bottom:1px solid var(--bd)}\n#wcShell .seg2 button,#wcShell:not(.adm) .seg2 button,#wcShell .dtabs button,#wcShell:not(.adm) .dtabs button{height:44px;padding:0;font-size:15px;line-height:22px;letter-spacing:-.3px;font-weight:500;color:var(--t3);border-bottom:2px solid transparent;margin-bottom:-1px}\n#wcShell .seg2 button.on,#wcShell:not(.adm) .seg2 button.on,#wcShell .dtabs button.on,#wcShell:not(.adm) .dtabs button.on{color:var(--t1);font-weight:600;border-color:var(--t1)}\n#wcShell .seg2 button b,#wcShell:not(.adm) .seg2 button b{font-size:13px;line-height:18px;letter-spacing:-.1px;font-weight:500;color:var(--t3);margin-left:4px}#wcShell .seg2 button.on b,#wcShell:not(.adm) .seg2 button.on b{color:var(--bl);font-weight:600}\n#wcShell .seg,#wcShell:not(.adm) .seg{height:36px;border:1px solid var(--bd);border-radius:10px;background:#fff;padding:3px}\n#wcShell .seg button,#wcShell:not(.adm) .seg button{height:28px;padding:0 12px;border-radius:7px;font-size:13px;line-height:18px;letter-spacing:-.1px;font-weight:500;color:var(--t2)}#wcShell .seg button.on,#wcShell:not(.adm) .seg button.on{background:var(--bl1);color:var(--bl);font-weight:600}\n#wcShell select.sel,#wcShell:not(.adm) select.sel{height:36px;border:1px solid var(--bd);border-radius:10px;padding:0 32px 0 12px;font-size:13px;line-height:18px;letter-spacing:-.1px;font-weight:500;color:var(--t1);background-position:right 12px center}#wcShell select.sel.sm,#wcShell:not(.adm) select.sel.sm{height:32px}\n#wcShell .inp,#wcShell:not(.adm) .inp{height:36px;border-radius:10px;font-size:13px;line-height:18px;letter-spacing:-.1px}\n#wcShell .dinp{height:40px;border-radius:12px}#wcShell .form input,#wcShell .form select{height:40px;border-radius:12px}#wcShell .form textarea{border-radius:12px}\n#wcShell .chip,#wcShell:not(.adm) .chip{height:32px;padding:0 12px;border-radius:10px;font-size:13px;line-height:18px;letter-spacing:-.1px;font-weight:500;background:#fff;color:var(--t2);box-shadow:inset 0 0 0 1px var(--bd);border:0}\n#wcShell .chip.on,#wcShell:not(.adm) .chip.on{background:var(--bl1);color:var(--bl);font-weight:600;box-shadow:inset 0 0 0 1px var(--bl2)}\n#wcShell .chip2{height:32px;border-radius:10px}#wcShell .opt{height:36px;border-radius:10px}#wcShell .opt.on{background:var(--bl1);color:var(--bl);border-color:var(--bl2);box-shadow:none}\n#wcShell .kpi,#wcShell:not(.adm) .kpi{gap:12px;background:none;border:0;border-radius:0;overflow:visible;margin-bottom:24px}\n#wcShell .kpi>*,#wcShell:not(.adm) .kpi>*{background:#fff;border:0;border-radius:16px;box-shadow:var(--sh1);padding:16px 20px}#wcShell:not(.adm) .kpi>*+*{border-left:0}\n#wcShell .kpi p,#wcShell:not(.adm) .kpi p{font-size:13px;line-height:18px;letter-spacing:-.1px;color:var(--t3)}\n#wcShell .kpi b,#wcShell:not(.adm) .kpi b,#wcShell:not(.adm) .kpi b.sm,#wcShell:not(.adm) .kpi.home b{font-size:28px;line-height:36px;letter-spacing:-.6px;font-weight:700;margin:4px 0 2px}\n#wcShell:not(.adm) .kpi .kbtn:hover,#wcShell:not(.adm) .kpi.home>button:hover{background:#fff;box-shadow:inset 0 0 0 1px var(--bl2)}\n#wcShell .drawer,#wcShell:not(.adm) .drawer{top:16px;right:16px;bottom:16px;width:480px;border:0;border-radius:16px;box-shadow:var(--sh2);overflow:hidden}\n#wcShell:not(.adm) .dh{padding:20px 24px 8px}#wcShell:not(.adm) .dh h3{font-size:12px;line-height:16px;letter-spacing:0;font-weight:500;color:var(--t3)}\n#wcShell:not(.adm) .who,#wcShell:not(.adm) .drawer .who,#wcShell:not(.adm) .who b,#wcShell:not(.adm) .drawer .who b{font-size:18px;line-height:26px;letter-spacing:-.4px}\n#wcShell .kv,#wcShell:not(.adm) .kv{row-gap:12px;column-gap:12px}#wcShell .kv dt{color:var(--t3);font-weight:400}#wcShell .kv dd,#wcShell:not(.adm) .kv dd{color:var(--t1);font-weight:500}\n#wcShell .pop{border:0;border-radius:16px;box-shadow:var(--sh2)}#wcShell .hr .pop{top:48px}\n#wcShell .cmd .box{border-radius:16px}\n#wcShell:not(.adm) .stp{border-radius:12px}#wcShell:not(.adm) .stp button{height:40px}#wcShell:not(.adm) .stp button.dn{background:#fff;color:var(--bl)}#wcShell:not(.adm) .stp button.cur{background:var(--bl);color:#fff}\n#wcShell:not(.adm) .pastb{background:#fff;color:var(--t2)}#wcShell:not(.adm) .pastb:hover{background:#F9FAFB}\n#wcShell:not(.adm) .npv{background:#fff;box-shadow:inset 0 0 0 1px var(--bd)}\n#wcShell:not(.adm) .tdbar button{height:56px;border:0;border-radius:16px;box-shadow:var(--sh1);font-size:13px;line-height:18px;letter-spacing:-.1px}#wcShell:not(.adm) .tdbar button.on{background:#fff;box-shadow:inset 0 0 0 1.5px var(--bl)}#wcShell:not(.adm) .tdbar button b{font-size:18px;line-height:26px}\n#wcShell:not(.adm) .kline .kl{border-radius:10px;height:32px}\n#wcShell .note{color:var(--t3);border-top:1px solid var(--dv)}\n#wcShell .empty b{font-size:15px;line-height:22px;letter-spacing:-.3px;font-weight:600}\n#wcShell .toast{border-radius:12px}\n#wcShell .pg .p button.on{background:var(--bl1);color:var(--bl)}\n#wcShell .ck.on{background:var(--bl);border-color:var(--bl)}\n#wcShell .stage2{display:flex;flex-direction:column;align-items:flex-start;gap:4px}#wcShell .drawer,#wcShell:not(.adm) .drawer{top:72px;right:32px;bottom:24px}#wcShell.hasdr[data-pg='ops/applications'] .main:not(.flush){padding-right:544px}#wcShell.hasdr .xsum{display:none}#wcShell.hasdr table.ap tr>:nth-child(3),#wcShell.hasdr table.ap tr>:nth-child(4),#wcShell.hasdr table.ap col:nth-child(3),#wcShell.hasdr table.ap col:nth-child(4){display:none}#wcShell .ph>div:first-child .sub{display:block;margin:0 0 4px}#wcShell .hgrid{display:grid;grid-template-columns:minmax(0,1fr) 400px;gap:24px;align-items:start}#wcShell .hcol{display:flex;flex-direction:column;gap:24px;min-width:0}#wcShell .hcard{padding:0 0 8px;overflow:hidden}#wcShell .hsh{display:flex;align-items:center;gap:8px;padding:20px 20px 12px}#wcShell .h2t{font-size:18px;line-height:26px;letter-spacing:-.4px;font-weight:600;color:var(--t1)}#wcShell .hsh .more,#wcShell .hfold .more{margin-left:auto;font-size:13px;line-height:18px;letter-spacing:-.1px;color:var(--t3)}#wcShell .hli{display:flex;align-items:center;gap:12px;width:100%;padding:12px 20px;border-top:1px solid var(--dv);text-align:left}#wcShell .hli:hover{background:#F9FAFB}#wcShell .hli .btn{pointer-events:none}#wcShell .hic{width:36px;height:36px;border-radius:10px;display:flex;align-items:center;justify-content:center;flex:none}#wcShell .hic svg{width:18px;height:18px;fill:none;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}#wcShell .hic.b{background:var(--bl1)}#wcShell .hic.b svg{stroke:var(--bl)}#wcShell .hic.o{background:var(--wa1)}#wcShell .hic.o svg{stroke:var(--wa)}#wcShell .hic.r{background:var(--er1)}#wcShell .hic.r svg{stroke:var(--er)}#wcShell .hic.g{background:var(--ok1)}#wcShell .hic.g svg{stroke:var(--ok)}#wcShell .hlt{flex:1;min-width:0;display:flex;flex-direction:column}#wcShell .hlt b{font-size:15px;line-height:22px;letter-spacing:-.3px;font-weight:600}#wcShell .hlt small{font-size:13px;line-height:18px;letter-spacing:-.1px;color:var(--t3)}#wcShell .hdone{padding:12px 20px 16px;color:var(--ok);font-size:14px}#wcShell .hzero{display:flex;gap:8px;align-items:flex-start;padding:12px 20px;border-top:1px solid var(--dv);font-size:12px;line-height:16px;color:var(--t3)}#wcShell .hzero svg{width:14px;height:14px;flex:none;margin-top:1px}#wcShell .hzero svg path{stroke:var(--ok)}#wcShell details.hfold summary{display:flex;align-items:center;gap:8px;padding:16px 20px 8px;cursor:pointer;list-style:none}#wcShell details.hfold summary::-webkit-details-marker{display:none}#wcShell details.hfold[open] .more{visibility:hidden}#wcShell .hks{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}#wcShell .hk{display:flex;flex-direction:column;align-items:flex-start;padding:16px 20px;text-align:left}#wcShell .hk:hover{box-shadow:inset 0 0 0 1px var(--bl2)}#wcShell .hk .tsub2{font-size:13px;line-height:18px;letter-spacing:-.1px;color:var(--t3)}#wcShell .hk b{font-size:28px;line-height:36px;letter-spacing:-.6px;font-weight:700;margin:4px 0 2px}#wcShell .hk b small{font-size:15px;line-height:22px;font-weight:500;color:var(--t3);margin-left:2px}#wcShell .hk .tsub{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}#wcShell .htl{position:relative;padding:4px 20px 8px 40px}#wcShell .htl:before{content:'';position:absolute;left:25px;top:12px;bottom:20px;width:1px;background:var(--bd)}#wcShell .htl .it{position:relative;display:flex;flex-wrap:wrap;align-items:center;gap:8px;width:100%;padding:0 0 16px;text-align:left}#wcShell .htl .it:before{content:'';position:absolute;left:-19px;top:6px;width:9px;height:9px;border-radius:50%;background:#fff;box-shadow:inset 0 0 0 2px var(--t4)}#wcShell .htl .it.on:before{box-shadow:inset 0 0 0 2px var(--bl)}#wcShell .htl .tm{width:44px;font-size:13px;line-height:18px;font-weight:600}#wcShell .htl .dsc{flex-basis:100%;padding-left:52px;font-size:14px;line-height:20px;color:var(--t2)}#wcShell .htl .it.past .tm,#wcShell .htl .it.past .dsc{color:var(--t4)}#wcShell .htl .lv{font-size:12px;line-height:16px;font-weight:600;color:var(--bl)}#wcShell .hact{display:flex;align-items:center;gap:12px;padding:12px 20px;border-top:1px solid var(--dv)}#wcShell .hact i{width:6px;height:6px;border-radius:3px;background:var(--bl);flex:none}#wcShell .hact .t{flex:1;min-width:0}#wcShell .hact>.tsub{white-space:nowrap;color:var(--t4)}#wcShell .dgh,#wcShell:not(.adm) .dgh{padding:16px 20px 12px;border-bottom:1px solid var(--bd);font-size:15px;line-height:22px;letter-spacing:-.3px}#wcShell .dgh b{font-weight:600}#wcShell .dayg{margin-bottom:16px}#wcShell .cat{display:inline-flex;align-items:center;height:24px;padding:0 8px;border-radius:6px;background:var(--bl1);color:var(--bl);font-size:12px;line-height:16px;letter-spacing:0;font-weight:600;white-space:nowrap}#wcShell:not(.adm) table.op tr.hl td,#wcShell:not(.adm) table.op tr.hl:hover td{background:none}#wcShell:not(.adm) table.op tr.hl:hover td{background:#F9FAFB}#wcShell:not(.adm) .nxt{background:#fff;border-color:var(--bl2);border-radius:16px}#wcShell .isum,#wcShell:not(.adm) .isum{border:0;border-radius:16px;box-shadow:var(--sh1)}#wcShell:not(.adm) .isum>div{border-left-color:var(--dv)}#wcShell:not(.adm) .card.care{border:0;box-shadow:var(--sh1),inset 0 0 0 1px #FFE0B8}#wcShell:not(.adm) .nowc,#wcShell:not(.adm) .card.odue{border:0}#wcShell:not(.adm) .card.odue .tgh{background:none}#wcShell:not(.adm) #wcCoach .co-side,#wcShell:not(.adm) #wcCoach .co-mc{border:0;border-radius:16px;box-shadow:var(--sh1)}#wcShell:not(.adm) .drow,#wcShell:not(.adm) .xo,#wcShell:not(.adm) .npin,#wcShell .attr,#wcShell .kv2>div,#wcShell .dom3>div,#wcShell .box1,#wcShell .negb,#wcShell .cnf,#wcShell .note2,#wcShell .rad,#wcShell .live{border-radius:12px}#wcShell .prof h2 .who2 i{font-weight:500}#wcShell .who .who2{margin-right:4px}#wcShell .who .who2 i{font-weight:500;font-size:15px}#wcShell .main:not(.flush){grid-auto-rows:max-content}#wcShell .xsum{display:grid;grid-template-columns:260px minmax(0,1fr) 210px;gap:32px;align-items:center;padding:20px 24px;margin-bottom:20px}#wcShell .xsum .k,#wcShell .k{font-size:12px;line-height:16px;font-weight:500;color:var(--t3)}#wcShell .h2x{font-size:18px;line-height:26px;letter-spacing:-.4px;font-weight:600;color:var(--t1);margin-top:2px}#wcShell .ks{font-size:12px;line-height:16px;color:var(--t3);margin-top:2px}#wcShell .ks b{color:var(--t1);font-weight:600}#wcShell .b1x{font-size:14px;line-height:20px;font-weight:600;color:var(--t1);margin-top:2px}#wcShell .h3x{font-size:15px;line-height:22px;letter-spacing:-.3px;font-weight:600}#wcShell .xtodo{border-left:1px solid var(--dv);padding-left:24px}#wcShell .sbar{display:flex;gap:2px;height:10px;border-radius:5px;overflow:hidden;background:var(--dv)}#wcShell .sbar i{display:block;height:100%}#wcShell .leg{display:flex;gap:8px 20px;margin-top:12px;flex-wrap:wrap}#wcShell .leg span{display:inline-flex;align-items:center;gap:6px;font-size:13px;line-height:18px;color:var(--t2)}#wcShell .leg i{width:8px;height:8px;border-radius:2px}#wcShell .leg b{font-weight:600;color:var(--t1);margin-left:2px}#wcShell table.ag3 th:first-child,#wcShell table.ag3 td:first-child{padding-left:24px}#wcShell table.ag3 th:last-child,#wcShell table.ag3 td:last-child{padding-right:24px}#wcShell table.ag3 td{height:64px;white-space:normal}#wcShell table.ag3 tr.grp td{height:auto;padding:20px 24px 10px;border-bottom:1px solid var(--bd);font-size:14px}#wcShell tr.grp i{display:inline-block;width:8px;height:8px;border-radius:4px;margin-right:8px;vertical-align:1px}#wcShell tr.grp b{font-weight:600}#wcShell tr.grp em{font-style:normal;font-weight:600;color:var(--t3);margin:0 8px 0 6px}#wcShell table.ag3 tr.grp td .tsub{display:inline;margin-left:4px}#wcShell .cpb{color:var(--bl);font-weight:600}#wcShell td .tg{margin-left:6px;height:20px;font-size:11px;padding:0 6px}#wcShell .c2{color:var(--t2)}#wcShell .c3{color:var(--t3)}#wcShell .c4{color:var(--t4)}#wcShell .r{text-align:right}#wcShell th.r{text-align:right}#wcShell .og{display:grid;grid-template-columns:248px minmax(0,1fr);gap:16px;align-items:start}#wcShell .ovln{padding:8px}#wcShell .ovh{display:flex;justify-content:space-between;padding:8px 12px 4px;font-size:12px;line-height:16px;color:var(--t3)}#wcShell .ovi{display:block;width:100%;text-align:left;padding:12px;border-radius:12px;margin-top:2px}#wcShell .ovi:hover{background:#F9FAFB}#wcShell .ovi.on{background:var(--bl1)}#wcShell .ovi.on .ovn b{color:var(--bl)}#wcShell .ovn{display:flex;justify-content:space-between;align-items:baseline}#wcShell .ovn b{font-size:15px;line-height:22px;font-weight:600}#wcShell .ovn em{font-style:normal;font-size:13px;color:var(--t3)}#wcShell .opb{display:block;height:4px;border-radius:2px;background:var(--dv);overflow:hidden;margin-top:8px}#wcShell .ovi.on .opb{background:#DCE8FF}#wcShell .opb i{display:block;height:100%;border-radius:2px;background:var(--bl)}#wcShell .ovt{display:flex;align-items:center;gap:6px;margin-top:8px;font-size:12px;line-height:16px;color:var(--t2)}#wcShell .ovt i{width:6px;height:6px;border-radius:3px}#wcShell .ovd{overflow:hidden;min-width:0}#wcShell .ovdh{padding:20px 24px 16px}#wcShell .osteps{display:flex;align-items:center;gap:12px;margin:0 24px 16px;padding-bottom:16px;border-bottom:1px solid var(--dv)}#wcShell .osp{display:flex;align-items:center;gap:8px;font-size:14px;line-height:20px;color:var(--t3);font-weight:500}#wcShell .osp .sn{width:22px;height:22px;border-radius:11px;box-shadow:inset 0 0 0 1.5px var(--t4);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:600}#wcShell .osp.on{color:var(--t1);font-weight:600}#wcShell .osp.on .sn{background:var(--bl);box-shadow:none;color:#fff}#wcShell .osp.dn .sn{box-shadow:inset 0 0 0 1.5px var(--bl)}#wcShell .osp em{font-style:normal;font-size:12px;font-weight:600;color:var(--bl);background:var(--bl1);border-radius:9px;padding:0 6px;line-height:18px}#wcShell .sline{width:32px;height:1px;background:var(--bd)}#wcShell .oship{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr) minmax(0,1.25fr);gap:12px;margin:0 24px 8px}#wcShell .osf{padding:14px 16px;border:1px solid var(--bd);border-radius:12px}#wcShell .osf .fin{width:100%;margin:6px 0 4px}#wcShell .calc p{display:flex;justify-content:space-between;gap:8px;white-space:nowrap;font-size:14px;line-height:20px;margin-top:4px}#wcShell .calc p span{color:var(--t3)}#wcShell .calc p b{font-weight:600}#wcShell .calc .tt{border-top:1px solid var(--dv);padding-top:6px;margin-top:6px}#wcShell .calc .tt span{color:var(--t1)}#wcShell .calc .tt b{color:var(--bl)}#wcShell .calc .k{margin-bottom:2px}#wcShell .fin{display:inline-flex;align-items:center;gap:2px;width:132px;height:36px;padding:0 12px;border:1px solid var(--bd);border-radius:10px;background:#fff;cursor:text}#wcShell .fin input{flex:1;min-width:0;width:100%;border:0;outline:0;background:none;text-align:right;font:600 14px 'Pretendard Variable',Pretendard,sans-serif;color:var(--t1);font-variant-numeric:tabular-nums}#wcShell .fin input::placeholder{color:var(--t4);font-weight:400}#wcShell .fin em{font-style:normal;font-size:13px;color:var(--t3)}#wcShell .fin:focus-within{border-color:var(--bl);box-shadow:0 0 0 3px var(--bl1)}#wcShell .fin.sv input{color:var(--t2);font-weight:500}#wcShell table.ot th:first-child,#wcShell table.ot td:first-child{padding-left:24px}#wcShell table.ot th:last-child,#wcShell table.ot td:last-child{padding-right:24px}#wcShell table.ot td{height:56px;white-space:normal}#wcShell table.ot tr.mut td{color:var(--t3)}#wcShell .ovdf{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:16px 24px;border-top:1px solid var(--bd);font-size:13px;line-height:18px}#wcShell .ovdf b{color:var(--t1);font-weight:600}#wcShell .og2{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:16px;padding:0 24px 20px}#wcShell .osf2{border:1px solid var(--bd);border-radius:14px;padding:16px 18px}#wcShell .memo{border-radius:10px;box-shadow:inset 0 0 0 1px var(--dv);padding:14px 16px}#wcShell .ml{display:grid;grid-template-columns:1fr 60px 40px;gap:8px;font-size:14px;line-height:20px;padding:6px 0}#wcShell .ml b{text-align:right;font-weight:600}#wcShell .ml em{font-style:normal;text-align:right;font-size:13px;color:var(--t3)}#wcShell .ml.tt{border-top:1px solid var(--dv);margin-top:4px;padding-top:10px}#wcShell .ml.tt b{color:var(--bl)}#wcShell .ocg+.ocg{margin-top:12px;padding-top:12px;border-top:1px solid var(--dv)}#wcShell .ocgh{display:flex;align-items:center;gap:10px;margin-bottom:4px}#wcShell .ocgh b{font-size:14px;font-weight:600}#wcShell .ocgh em{font-style:normal;font-size:12px;color:var(--t3)}#wcShell .ocr{display:grid;grid-template-columns:22px 132px 1fr;gap:10px;align-items:center;padding:6px 0;font-size:13px;line-height:18px}#wcShell .ksum{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));padding:0;margin-bottom:16px;overflow:hidden}#wcShell .ksum>*{padding:18px 24px;border-left:1px solid var(--dv);text-align:left;min-width:0}#wcShell .ksum>*:first-child{border-left:0}#wcShell .ksum button:hover{background:#F9FAFB}#wcShell .kvn{font-size:24px;line-height:32px;letter-spacing:-.6px;font-weight:700;color:var(--t1);margin-top:2px}#wcShell .kvn small{font-size:14px;font-weight:500;color:var(--t3);margin-left:2px}#wcShell .ksum .ks{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#wcShell .er2{color:var(--er);font-weight:600}#wcShell .tlc{padding:16px 0 12px}#wcShell .tlh2{display:flex;align-items:center;gap:8px;padding:0 24px 12px}#wcShell .tlh2 .dl{font-size:18px;line-height:26px;letter-spacing:-.4px;font-weight:600;min-width:180px;text-align:center}#wcShell .ibx{width:36px;height:36px;border:1px solid var(--bd);border-radius:10px;background:#fff;display:flex;align-items:center;justify-content:center}#wcShell .ibx:hover{border-color:var(--t4)}#wcShell .leg2{display:flex;gap:16px;margin-left:auto;margin-right:12px}#wcShell .leg2 span{display:inline-flex;align-items:center;gap:6px;font-size:12px;line-height:16px;color:var(--t2)}#wcShell .leg2 i{width:12px;height:8px;border-radius:2px;background:var(--bl1);box-shadow:inset 0 0 0 1px var(--bl2)}#wcShell .leg2 i.u{background:var(--bl);box-shadow:none}#wcShell .leg2 i.d{background:var(--dv);box-shadow:none}#wcShell .leg2 i.c{background:var(--wa1);box-shadow:inset 0 0 0 1px #FFD9A8}#wcShell .tlb{padding:0 24px}#wcShell .tax{position:relative;height:24px;margin-left:144px;border-bottom:1px solid var(--bd)}#wcShell .tax span{position:absolute;transform:translateX(-50%);font-size:12px;line-height:16px;color:var(--t3)}#wcShell .tcgt{font-size:13px;line-height:18px;font-weight:600;color:var(--t2);padding:14px 0 6px;display:flex;gap:8px}#wcShell .tcgt span{font-weight:500;color:var(--t3)}#wcShell .tce{font-size:13px;color:var(--t3);padding:8px 0 8px 144px}#wcShell .tln{display:flex;height:44px;border-top:1px solid var(--dv)}#wcShell .tcgt+.tln{border-top:0}#wcShell .tlnn{width:144px;flex:none;display:flex;align-items:center;font-size:13px;line-height:18px;font-weight:600;padding-right:8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#wcShell .tlnt{position:relative;flex:1}#wcShell .tlnt .gl{position:absolute;top:0;bottom:0;width:1px;background:var(--dv)}#wcShell .tlnt .nw{position:absolute;top:-1px;bottom:-1px;width:2px;background:var(--er);z-index:2}#wcShell .tbr{position:absolute;top:7px;height:30px;border-radius:8px;background:var(--bl1);box-shadow:inset 0 0 0 1px var(--bl2);color:var(--bl);font-size:12px;line-height:16px;font-weight:600;padding:0 8px;display:flex;align-items:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;z-index:1}#wcShell button.tbr:hover{box-shadow:inset 0 0 0 1.5px var(--bl)}#wcShell .tbr.u{background:var(--bl);color:#fff;box-shadow:none}#wcShell .tbr.d{background:var(--dv);color:var(--t3);box-shadow:none}#wcShell .tbr.c{background:var(--wa1);box-shadow:inset 0 0 0 1px #FFD9A8;color:var(--wa)}#wcShell .tl2{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px;margin-top:16px;align-items:start}#wcShell .csh{display:flex;align-items:baseline;gap:8px;padding:20px 20px 12px}#wcShell .csh b{font-size:18px;line-height:26px;letter-spacing:-.4px;font-weight:600}#wcShell .csh em{font-style:normal;font-size:13px;color:var(--t3)}#wcShell table.rl td{height:52px;padding:0 8px;border-top:1px solid var(--dv);border-bottom:0}#wcShell table.rl td:first-child{padding-left:20px}#wcShell table.rl td:last-child{padding-right:20px}#wcShell .cxr{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 20px;border-top:1px solid var(--dv)}#wcShell table.ct td{height:64px;white-space:normal}#wcShell table.ct td:first-child{padding-left:20px}#wcShell table.ct td:last-child{padding-right:20px}#wcShell table.ct tr.lv td{background:#F7FAFF}#wcShell table.ct tr.lv td:first-child{box-shadow:inset 3px 0 0 var(--bl)}#wcShell .cat.n{background:#fff;color:var(--t2);box-shadow:inset 0 0 0 1px var(--bd)}#wcShell .mbar{display:block;height:4px;width:120px;border-radius:2px;background:var(--dv);overflow:hidden;margin-top:6px}#wcShell .mbar i{display:block;height:100%;border-radius:2px;background:var(--bl)}#wcShell .tday .nrow>p.er2{width:auto;color:var(--er);font-weight:600;margin-right:4px}#wcShell .ng{display:grid;grid-template-columns:400px minmax(0,1fr);gap:16px;align-items:start}#wcShell .nlist{padding:8px}#wcShell .nli{display:block;width:100%;text-align:left;padding:14px;border-radius:12px;margin-top:2px}#wcShell .nli:hover{background:#F9FAFB}#wcShell .nli.on{background:var(--bl1)}#wcShell .nli.on b{color:var(--bl)}#wcShell .nli.hd b{color:var(--t3)}#wcShell .nlt{display:flex;align-items:center;gap:6px}#wcShell .nlt b{font-size:15px;line-height:22px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#wcShell .nlm{display:flex;justify-content:space-between;gap:12px;margin-top:6px;font-size:12px;line-height:16px;color:var(--t3)}#wcShell .nlm em{font-style:normal;color:var(--t2);font-weight:500}#wcShell .nli .opb{margin-top:8px}#wcShell .nhb{display:block;width:100%;height:40px;margin-top:4px;border-top:1px solid var(--dv);font-size:13px;color:var(--t2)}#wcShell .ndet{overflow:hidden}#wcShell .ndet .db{padding:24px 28px}#wcShell .ndet .df{padding:12px 28px 20px;border-top:1px solid var(--dv)}#wcShell .ndet .who b{font-size:20px;line-height:28px}#wcShell .unr span{display:inline-flex;align-items:center;height:28px;padding:0 10px;border:1px solid var(--bd);border-radius:8px;font-size:13px}#wcShell details.pmx{margin-top:16px}#wcShell details.pmx>summary{display:flex;align-items:baseline;gap:8px;padding:18px 20px;cursor:pointer;list-style:none}#wcShell details.pmx>summary::-webkit-details-marker{display:none}#wcShell details.pmx>summary b{font-size:18px;line-height:26px;letter-spacing:-.4px;font-weight:600}#wcShell details.pmx>summary .more{margin-left:auto;font-size:13px;color:var(--bl);font-weight:600}#wcShell details.pmx>summary .more:after{content:'펼치기'}#wcShell details.pmx[open]>summary .more:after{content:'접기'}#wcShell details.pmx[open]>summary{border-bottom:1px solid var(--bd)}#wcShell .main:not(.flush){grid-template-columns:minmax(0,1680px)}@media (min-width:1920px){#wcShell{zoom:1.15}}#wcShell{font-size:15px;line-height:22px;letter-spacing:-.3px}#wcShell td,#wcShell:not(.adm) td{font-size:15px;line-height:22px;letter-spacing:-.3px}#wcShell .tsub,#wcShell:not(.adm) td .tsub{font-size:13px;line-height:18px;letter-spacing:-.1px}#wcShell .si{font-size:15px}#wcShell .hlt b{font-size:16px;line-height:24px}#wcShell .hlt small{font-size:14px;line-height:20px}#wcShell .hli{padding:14px 20px}#wcShell .seg2,#wcShell:not(.adm) .seg2{overflow-x:auto;overflow-y:hidden;scrollbar-width:none}#wcShell .seg2::-webkit-scrollbar{display:none}#wcShell .hsh .tsub{margin-left:4px}#wcShell .gbw{display:flex;align-items:center;gap:10px}#wcShell .gbw b{width:32px;font-weight:600}#wcShell .gbar{flex:none;width:96px;height:8px;border-radius:4px;background:var(--dv);overflow:hidden}#wcShell .gbar i{display:block;height:100%;border-radius:4px;background:var(--bl)}#wcShell .gtr{width:52px;font-size:13px;font-weight:700}#wcShell .gtr.up{color:#1E9E57}#wcShell .gtr.dn{color:var(--er)}#wcShell .gtr.fl{color:var(--t3)}#wcShell .hgl{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px;padding:4px 20px 20px}#wcShell .hgl .hli{display:grid;grid-template-columns:40px minmax(0,1fr) 16px;align-items:center;gap:12px;border:1px solid var(--bd);border-radius:12px;padding:16px;min-height:76px;background:#fff}#wcShell .hgl .hli:hover{border-color:var(--bl2);background:#fff}#wcShell .hgl .hch{width:16px;height:16px;fill:none;stroke:var(--t4);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}#wcShell .hfold .hgl{padding-top:0}#wcShell .cgl{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:12px;padding:4px 20px 20px}#wcShell .ctile{display:flex;flex-direction:column;gap:10px;border:1px solid var(--bd);border-radius:12px;padding:16px;background:#fff}#wcShell .ctile.op{grid-column:span 2;border-color:var(--bl2)}#wcShell .ctop{display:flex;align-items:baseline;gap:6px}#wcShell .ctop .n{font-size:16px;line-height:24px}#wcShell .cwhy{display:flex;flex-wrap:wrap;gap:4px}#wcShell .cbot{display:flex;align-items:center;justify-content:space-between;gap:8px}#wcShell .ctile .cmemo{display:flex;gap:6px}#wcShell .ctile .cmemo .dinp{flex:1;min-width:0}#wcShell table.gr .gbw{width:100%}#wcShell table.gr .gbar{flex:1;min-width:80px;max-width:none;width:auto}#wcShell:not(.adm) .tdbar button{flex-direction:column;align-items:flex-start;justify-content:center;gap:2px;height:76px;padding:0 20px}#wcShell:not(.adm) .tdbar button b{font-size:22px;line-height:30px}#wcShell table.ct{table-layout:fixed;width:100%}#wcShell table.ct th,#wcShell table.ct td{width:auto!important}#wcShell .ndet .row3{justify-content:flex-end}#wcShell .ndet .row3>:first-child{margin-right:auto}#wcShell .ndet .row3 .f1,#wcShell .ndet .row3 .btn.pri{flex:none;min-width:132px}#wcShell #wcCoach .co-wrap.emp{display:block}#wcShell #wcCoach .co-wrap.emp .co-mc{display:none}#wcShell #wcCoach .co-wrap.emp .co-side{width:100%;max-width:none}#wcShell .og1{padding:20px 24px 8px}#wcShell .og1 .osf2{border:0;padding:0;max-width:none;box-shadow:none;background:none}#wcShell .hks{grid-template-columns:repeat(3,minmax(0,1fr))}#wcShell .ksum.k3{grid-template-columns:repeat(3,minmax(0,1fr))}#wcShell .drawer.mdw{width:600px;max-width:100%}#wcShell .drawer.mdw .prof{box-shadow:none;border:0;border-radius:0;padding:0 0 20px;margin:0;border-bottom:1px solid var(--dv);background:none}#wcShell .drawer.mdw .prof h2{font-size:20px;line-height:28px}#wcShell .drawer.mdw .rc{padding:16px 0 0;box-shadow:none;border:0;background:none}#wcShell .drawer.mdw .dom3{grid-template-columns:repeat(3,minmax(0,1fr))}#wcShell .drawer .dom3 .dgb{margin:14px 0 6px}#wcShell .drawer .dom3 .dgb .gbar{flex:1;width:auto}#wcShell .rfr{padding:12px 0;border-top:1px solid var(--dv)}#wcShell .rfr div{display:flex;align-items:center;gap:8px;margin-bottom:4px}#wcShell .rfr b{font-weight:600}#wcShell .si svg.ms{width:20px;height:20px;fill:var(--t3);stroke:none}#wcShell .si.on svg.ms{fill:var(--bl)}#wcShell .si.in svg.ms{fill:var(--t1)}#wcShell .hgl .hic{width:40px;height:40px;border-radius:12px;background:var(--bl1)}#wcShell .hic svg.ms{width:24px;height:24px;fill:var(--bl);stroke:none}#wcShell .bell svg.ms{width:22px;height:22px;fill:var(--t2);stroke:none}#wcShell .mgear svg.ms{width:20px;height:20px;fill:var(--t3);stroke:none}#wcShell .mgear.on svg.ms{fill:var(--bl)}#wcShell .hgl .hlt small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#wcShell .aptabs{margin:0 0 12px}#wcShell .apsub{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 12px}#wcShell .apsub .chip b{font-weight:600;color:var(--t3);margin-left:2px}#wcShell .apsub .chip.on b{color:var(--bl)}#wcShell .apsub .chip.hot b{color:var(--bl)}#wcShell table.ap.fx{table-layout:fixed}#wcShell table.ap.fx th,#wcShell table.ap.fx td{width:auto!important;white-space:normal}#wcShell table.ap.fx td .tsub{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block}#wcShell table.ap .apn{flex-wrap:nowrap;overflow:hidden}#wcShell .stage2 .tsub{white-space:nowrap}"
    ].join("\n");
    document.head.appendChild(s);
  }

  /* ---------- 틀 ---------- */
  function frame() {
    root.innerHTML =
      '<div class="body"><aside class="snav"><a class="slogo" data-go="home" aria-label="WECOFFEE 홈">' + LOGO_SVG + '</a><nav class="snl"></nav><div class="mef"><button class="me" data-act="me"></button><button class="mgear" data-go="settings/accounts" aria-label="계정 설정">' + nic("gear") + "</button></div></aside>" +
      '<div class="col"><header class="hd"><div class="crumb"></div>' +
      '<button class="search" data-act="cmd">' + ICON.search + '<span>메뉴, 멤버 찾기</span><span class="kbd">Ctrl K</span></button>' +
      '<div class="hr"><button class="bell" data-act="bell" aria-label="최근 활동">' + nic("bell") + "</button></div></header>" +
      '<main class="main"></main></div></div>';
    root.addEventListener("click", onClick);
    var cnIn = function (e) { if (e.target.getAttribute && e.target.getAttribute("data-apn")) { APN.text = e.target.value; return; } if (e.target.hasAttribute && e.target.hasAttribute("data-crs")) { var crt = root.querySelector("[data-crt]"); if (crt) { crt.style.display = e.target.value ? "none" : "block"; if (!e.target.value) crt.focus(); } return; } var ak = e.target.getAttribute && e.target.getAttribute("data-aps"); if (ak) { APN[ak] = e.target.value; if (ak === "d") { var sb2 = root.querySelector("[data-apsave]"); if (sb2) sb2.textContent = e.target.value ? "확정하고 안내 메시지 복사" : "일정 조율 중으로 저장"; } return; } if (e.type === "change" && e.target.closest && e.target.closest(".drawer")) { var s1 = e.target.getAttribute("data-ast"), j1 = e.target.getAttribute("data-ajn"); if (s1) return apStatus(s1, e.target.value, e.target); if (j1 != null) return apJoin(j1, e.target.value, e.target); } var k = e.target.getAttribute && e.target.getAttribute("data-cn"); if (!k || k === "edit") return; CN[k] = k === "vis" ? e.target.checked : e.target.value; };
    root.addEventListener("input", cnIn); root.addEventListener("change", cnIn);
    root.addEventListener("keydown", obKey); root.addEventListener("input", cupInput);
    root.addEventListener("change", function (e) { if (e.target.getAttribute && e.target.getAttribute("data-obe") === "due") obCommit(e.target); });
    root.addEventListener("focusout", function (e) { var el = e.target; if (!el.getAttribute) return; setTimeout(function () { if (!document.body.contains(el)) return; if (el.getAttribute("data-obe") === "by") obCommit(el); else if (el.getAttribute("data-obnew") != null && !el.value.trim()) { OB.adding = ""; drawOb($(".main")); } }, 120); });
    document.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && (e.key === "k" || e.key === "K")) { e.preventDefault(); openCmd(); }
      if (e.key === "Escape") { if ($(".cmd")) return closePops(); closePops(); if (["res", "panel", "account", "blk", "trn", "ord", "noti", "member", "app", "cup"].some(function (k) { return st.q.get(k); })) return closeDrawer(); if (st.q.get("fs")) { setQ("fs", null); var v = $(".vw"); if (v) drawTl(v); } }
    });
    window.addEventListener("popstate", function () { readUrl(); render(); });
  }

  function render() {
    var f = findItem(st.page), d = f.d; root.classList.toggle("adm", st.page.indexOf("ad-report/") === 0); root.setAttribute("data-pg", st.page);
    document.title = "위커피 Workspace | " + f.it.t;
    $(".crumb").innerHTML = d.id === "home" ? "<b>홈</b>" : esc(d.label) + " <span>›</span> <b>" + esc(f.it.t) + "</b>";
    $(".me").innerHTML = '<span class="av">' + esc(String(me.name || "운").charAt(0)) + '</span><span class="mt"><b>' + esc(me.name || "") + "</b><small>" + esc(me.job_label || "수습") + "</small></span>";
    drawNav(d);
    var main = $(".main"); main.scrollTop = 0; main.classList.remove("flush");
    if (st.page === "settings/accounts") pageAccounts(main);
    else if (st.page === "ops/center/reservations") pageRes(main);
    else if (st.page === "ops/center/classes") pageCls(main);
    else if (st.page === "ops/center/orders") pageOrd(main);
    else if (st.page === "ops/center/notices") pageNoti(main);
    else if (st.page === "ops/members") pageMem(main);
    else if (st.page === "ops/members/growth") pageGrowth(main);
    else if (st.page === "ops/coaching") pageCoach(main);
    else if (st.page === "ops/applications") pageApps(main);
    else if (st.page === "ops/center/cupping") pageCup(main);
    else if (st.page.indexOf("wds/") === 0) pageWds(main);
    else if (st.page.indexOf("ad-report/") === 0) pageAd(main);
    else if (st.page === "ops/applications/insights") pageInsights(main);
    else if (st.page === "ops/applications/onboarding") pageOb(main);
    else if (st.page === "home") pageHome2(main);
    else pageEmpty(main, f.it.t);
  }

  function drawNav(d) {
    var fav = favList(), cur = st.page;
    var si = function (p, ic, label, extra) { var f = findItem(p); if (!f) return ""; return '<a class="si' + (p === cur ? " on" : "") + (extra || "") + '" data-go="' + p + '">' + nic(ic) + "<span>" + esc(label || f.it.t) + '</span><span class="cnt" data-cnt="' + p + '"></span>' + (f.it.need && !can(f.it.need) ? ICON.lock : "") + "</a>"; };
    var grp = function (id) { var g = NAV.filter(function (n) { return n.id === id; })[0], on = g.items.some(function (it) { return it.p === cur; }); return '<a class="si' + (on ? " in" : "") + '" data-go="' + g.items[0].p + '">' + nic(id) + "<span>" + esc(g.label) + "</span></a>" + (on ? g.items.map(function (it) { return '<a class="si sub' + (it.p === cur ? " on" : "") + '" data-go="' + it.p + '"><span>' + esc(it.t) + "</span>" + (it.need && !can(it.need) ? ICON.lock : "") + "</a>"; }).join("") : ""); };
    var h = '<div class="sg">' + si("home", "home", "홈") + "</div>";
    var jb = (me && me.job) || "", ord = jb === "edu_manager" ? ["센터", "멤버", "상담", "브랜드"] : jb === "marketer" || jb === "designer" ? ["브랜드", "상담", "센터", "멤버"] : ["상담", "센터", "멤버", "브랜드"];
    h += SNAV.slice().sort(function (a, b) { return ord.indexOf(a[0]) - ord.indexOf(b[0]); }).map(function (g) { var it = g[1]; return '<div class="sg"><p class="sg-t">' + g[0] + "</p>" + it.map(function (x) { return x[0].charAt(0) === "@" ? grp(x[0].slice(1)) : si(x[0], x[1]); }).join("") + "</div>"; }).join("");
    $(".snl").innerHTML = h; $(".mgear").classList.toggle("on", cur === "settings/accounts");
    navCounts();
  }
  var NCNT = 0;
  async function navCounts() {
    var tk = ++NCNT, ok = await Promise.all([loadApps(false), loadOrd(false)]); if (tk !== NCNT) return;
    var put = function (p, n, red) { $$('[data-cnt="' + p + '"]').forEach(function (el) { el.textContent = n ? n : ""; el.className = "cnt" + (red ? " e" : ""); }); };
    if (ok[0]) { var cb = curBatch(); put("ops/applications", AP.list.filter(function (a) { return (cb === "all" || a.desired_batch === cb) && (apIs(a, "new") || apIs(a, "nodate") || apIs(a, "today") || apIs(a, "nores")); }).length); }
    if (ok[1]) put("ops/center/orders", OD.list.filter(function (o) { var x = o.status || "주문 접수"; return x === "주문 접수" || x === "입금 확인 중"; }).length, 1);
  }

  /* ---------- 화면 ---------- */
  function pageEmpty(main, title) {
    main.innerHTML = '<div class="ph"><h1>' + esc(title) + "</h1></div>" +
      '<div class="card empty"><b>이 화면은 2단계에서 옮겨요</b>지금은 기존 관리자 페이지에서 쓰고 있어요.</div>';
  }
  function pageHome(main) {
    main.innerHTML = '<div class="ph"><h1>홈</h1><span class="sub">' + esc(me.job_label) + "</span></div>" +
      '<div class="card empty"><b>직무별 홈 위젯은 2단계에서 붙여요</b>지금은 왼쪽 메뉴로 이동해 주세요.</div>';
  }

  var acc = { list: [], perms: [] };
  async function pageAccounts(main) {
    main.innerHTML = '<div class="ph"><h1>계정 · 직무</h1><span class="sub">불러오는 중</span></div>';
    var r1 = await sb.rpc("wc_admin_list"), r2 = await sb.from("wc_job_perms").select("job,action");
    if (st.page !== "settings/accounts") return;
    if (r1.error || r2.error) { main.innerHTML = '<div class="ph"><h1>계정 · 직무</h1></div><div class="card empty"><b>불러오지 못했어요</b>새로고침해 주세요.</div>'; return; }
    acc.all = r1.data || []; acc.list = acc.all.filter(function (a) { return a.active; }); acc.off = acc.all.filter(function (a) { return !a.active; }); acc.perms = r2.data || []; try { await loadMem(false); } catch (e) {}
    drawAccounts(main);
  }
  function inviteBox() { var X = { job: null, mp: true }, box = document.createElement("div"); box.className = "cmd";
    box.innerHTML = '<div class="box cf"><h3>운영팀 추가</h3><p class="tsub">입력한 이메일로 초대 링크가 가요. 본인이 링크에서 비밀번호를 정하면 로그인할 수 있어요.</p><div class="frm"><label>이름</label><input class="dinp w" data-iv="name" placeholder="이름"><label>이메일</label><input class="dinp w" data-iv="email" type="email" placeholder="name@example.com"><label>직무</label><div class="opts" style="margin:0">' + JOBS.filter(function (j) { return j[0] !== "ceo" && j[0] !== "developer"; }).map(function (j) { return '<button class="chip" data-ivj="' + j[0] + '">' + j[1] + "</button>"; }).join("") + '</div><label>멤버 페이지</label><div class="npin" style="margin:0"><button class="sw on" data-ivmp="1" aria-label="멤버 페이지 로그인"></button><div><b>멤버 페이지 로그인도 만들기</b><p class="tsub">운영팀으로 예약 · 신청 · 주문을 할 수 있어요</p></div></div><label class="ivph">연락처</label><input class="dinp w ivph" data-iv="phone" inputmode="tel" placeholder="010-0000-0000"></div><div class="row2"><button class="btn lg weak" data-cl="1">닫기</button><button class="btn lg pri" data-ok="1">초대 보내기</button></div></div>';
    root.appendChild(box);
    box.addEventListener("click", async function (e) { if (e.target === box || e.target.closest("[data-cl]")) return box.remove(); var j = e.target.closest("[data-ivj]"); if (j) { X.job = j.getAttribute("data-ivj"); $$("[data-ivj]", box).forEach(function (x) { x.classList.toggle("on", x === j); }); return; } if (e.target.closest("[data-ivmp]")) { X.mp = !X.mp; $("[data-ivmp]", box).classList.toggle("on", X.mp); $$(".ivph", box).forEach(function (x) { x.style.display = X.mp ? "" : "none"; }); return; }
      if (!e.target.closest("[data-ok]")) return; var v = function (k) { return ($('[data-iv="' + k + '"]', box).value || "").trim(); }, nm = v("name"), em = v("email"), p = v("phone");
      if (!nm) return toast("이름을 적어 주세요"); if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) return toast("이메일을 확인해 주세요"); if (!X.job) return toast("직무를 골라 주세요"); if (X.mp && dg(p).length < 10) return toast("연락처를 정확히 적어 주세요");
      var r = await sb.functions.invoke("wc-staff", { body: { action: "invite", name: nm, email: em, job: X.job } }); if (r.error) { var ec = ""; try { ec = (await r.error.context.json()).error || ""; } catch (e) {} return toast(ec === "already_admin" ? "이미 관리자 계정이 있는 이메일이에요" : ec === "no_permission" ? "계정 설정 권한이 없어요" : "초대를 보내지 못했어요. 이메일을 확인하고 다시 시도해 주세요"); } var exU = !!(r.data && r.data.existing_user);
      if (X.mp) { var q = await sb.from("members").insert([{ name: nm, phone: ph(p), batch: "운영팀", end_date: "2099-12-31", status: "활동 중" }]); if (q.error) toast("초대는 보냈지만 멤버 페이지 로그인은 만들지 못했어요"); }
      box.remove(); toast(exU ? nm + " 님은 이미 가입된 이메일이라 바로 로그인할 수 있어요" : nm + " 님께 초대 링크를 보냈어요"); await loadMem(true); pageAccounts($(".main")); }); }
  function staffOf(name) { return (MB.staff || []).filter(function (m) { return m.name === name && String(m.batch).replace(/[\[\]]/g, "").trim() === "운영팀"; })[0]; }
  function drawAccounts(main) {
    var edit = can("account_settings"), tab = st.q.get("atab2") === "amb" ? "amb" : "ops";
    var owners = {}; acc.list.forEach(function (a) { owners[a.job] = (owners[a.job] || 0) + 1; });
    var sel = st.q.get("account"), amb = (MB.staff || []).filter(function (m) { return String(m.batch).replace(/[\[\]]/g, "").trim() === "앰버서더"; });
    var rows = acc.list.map(function (a, i) {
      var lockLast = FIXED[a.job] && owners[a.job] <= 1, mp = staffOf(a.name);
      var jl = (JOBS.filter(function (j) { return j[0] === a.job; })[0] || [0, a.job || "–"])[1];
      return '<tr class="click' + (sel === a.name ? " on" : "") + '" data-acc="' + esc(a.name) + '"><td class="n">' + esc(a.name) + '</td><td class="tsub">' + esc(a.email) + "</td>" +
        '<td class="nw"><span class="n">' + esc(jl) + "</span>" + (edit && !lockLast ? ' <button class="btn sm weak" style="margin-left:8px" data-jobi="' + i + '">바꾸기</button>' : "") + "</td>" +
        '<td><span class="st ok">사용 중</span></td><td>' + (mp ? '<span class="st ok">있음</span> <span class="tsub">' + esc(ph(mp.phone)) + "</span>" : '<span class="st">없음</span>') + '</td><td class="tsub">' + (a.updated_at ? fmt(a.updated_at) + " " + esc(a.updated_by || "") : "–") + "</td></tr>";
    }).join("");
    var has = {}; acc.perms.forEach(function (p) { has[p.job + ":" + p.action] = 1; });
    var mx = JOBS.map(function (j) {
      return '<tr><td class="n">' + j[1] + "</td>" + ACTIONS.map(function (a) {
        var on = FIXED[j[0]] || has[j[0] + ":" + a[0]];
        return '<td><button class="ck' + (on ? " on" : "") + '" data-perm="' + j[0] + ":" + a[0] + '"' + (!edit || FIXED[j[0]] ? " disabled" : "") + ' aria-pressed="' + (on ? "true" : "false") + '" aria-label="' + j[1] + " " + a[1] + '"></button></td>';
      }).join("") + "</tr>";
    }).join("");
    main.innerHTML =
      '<div class="ph"><h1>계정 · 직무</h1><span class="sub">운영팀 ' + acc.list.length + "명 · 앰버서더 " + amb.length + "명</span>" + (edit ? '<div class="btns"><button class="btn md pri" data-act="' + (tab === "amb" ? "ambadd" : "invite") + '">' + (tab === "amb" ? "앰버서더 추가" : "운영팀 추가") + "</button></div>" : "") + "</div>" +
      '<div class="seg2"><button class="' + (tab === "ops" ? "on" : "") + '" data-at2="ops">운영팀 <b>' + acc.list.length + '</b></button><button class="' + (tab === "amb" ? "on" : "") + '" data-at2="amb">앰버서더 <b>' + amb.length + "</b></button></div>" +
      (tab === "ops" ?
      '<div class="card"><table><tr><th style="width:14%">이름</th><th style="width:22%">이메일</th><th style="width:20%">직무</th><th style="width:10%">관리자</th><th style="width:16%">멤버 페이지 로그인</th><th>마지막 변경</th></tr>' + rows + "</table>" +
      (acc.off && acc.off.length ? '<button class="pastb" data-accoff="1">' + (acc.showOff ? "사용 중지한 계정 접기" : "사용 중지한 계정 " + acc.off.length + "명") + "</button>" + (acc.showOff ? "<table>" + acc.off.map(function (a) { return '<tr class="hd"><td class="n" style="width:120px">' + esc(a.name) + '</td><td class="tsub">' + esc(a.email) + '</td><td class="tsub" style="width:330px">' + (a.updated_at ? fmt(a.updated_at) + " " + esc(a.updated_by || "") + " 사용 중지" : "사용 중지") + '</td><td style="width:120px;text-align:right">' + (edit ? '<button class="btn sm weak" data-accon="' + esc(a.email) + '">다시 켜기</button>' : "") + "</td></tr>"; }).join("") + "</table>" : "") : "") +
      '<p class="note">' + (edit ? ICON.info + "운영팀 추가는 이메일 초대 링크로 해요. 사용 중지는 관리자와 멤버 페이지 로그인을 같이 막아요." : ICON.lock + "계정 · 직무 설정은 전체 권한 직무만 할 수 있어요.") + "</p></div>" +
      '<details class="card pmx"' + (acc.pmxOpen ? " open" : "") + '><summary><b>직무별로 할 수 있는 일</b><span class="tsub">메뉴별 잠금은 개발이 끝난 뒤에 정해요</span><span class="more"></span></summary><table class="mx"><tr><th style="width:200px">직무</th>' + ACTIONS.map(function (a) { return "<th>" + a[1] + "</th>"; }).join("") + "</tr>" + mx + "</table>" +
      '<p class="note">' + ICON.lock + "전체 권한 직무는 바꿀 수 없어요.</p></details>"
      : '<div class="card"><table><tr><th style="width:160px">이름</th><th>연락처</th><th style="width:180px">등록일</th><th style="width:100px"></th></tr>' + (amb.length ? amb.map(function (m) { return '<tr><td class="n">' + esc(m.name) + "</td><td>" + esc(ph(m.phone)) + '</td><td class="tsub">' + esc(m.created_at ? dD(String(m.created_at).slice(0, 10)) : "–") + '</td><td style="text-align:right">' + (edit ? '<button class="lnk mu" data-ambdel="' + esc(m.id) + '">삭제</button>' : "") + "</td></tr>"; }).join("") : '<tr><td colspan="4" class="empty">등록된 앰버서더가 없어요</td></tr>') + '</table><p class="note">' + ICON.info + "앰버서더는 멤버 페이지 로그인에서 앰버서더를 고르고 이름과 연락처로 들어와요. 관리자 화면에는 들어올 수 없어요.</p></div>");
    var pmx = $("details.pmx", main); if (pmx) pmx.addEventListener("toggle", function () { acc.pmxOpen = pmx.open; });
    $$("[data-at2]", main).forEach(function (b) { b.addEventListener("click", function () { setQ("atab2", b.getAttribute("data-at2") === "amb" ? "amb" : null); drawAccounts(main); }); });
    var af = $("[data-accoff]", main); if (af) af.addEventListener("click", function () { acc.showOff = !acc.showOff; drawAccounts(main); });
    $$("[data-accon]", main).forEach(function (b) { b.addEventListener("click", function () { var em = b.getAttribute("data-accon"); confirmBox("다시 켜기", "<p><b>" + esc(em) + "</b> 계정을 다시 사용할 수 있게 할까요?</p><p class=\"tsub\" style=\"margin-top:8px\">관리자 로그인이 다시 열려요. 멤버 페이지 로그인은 필요하면 다시 만들어요.</p>", "다시 켜기", async function () { var r = await sb.rpc("wc_admin_set_active", { p_email: em, p_active: true }); if (r.error) return toast("다시 켜지 못했어요. 다시 시도해 주세요"); toast("계정을 다시 켰어요"); pageAccounts(main); }); }); });
    $$("[data-ambdel]", main).forEach(function (b) { b.addEventListener("click", function () { var m = (MB.staff || []).filter(function (x) { return String(x.id) === b.getAttribute("data-ambdel"); })[0]; if (!m) return; confirmBox("앰버서더 삭제", "<p><b>" + esc(m.name) + "</b> 님의 앰버서더 계정을 삭제할까요?</p><p class=\"tsub\">멤버 페이지에 더 이상 로그인할 수 없어요.</p>", "삭제", async function () { var r = await sb.from("members").delete().eq("id", m.id); toast(r.error ? "삭제하지 못했어요. 다시 시도해 주세요" : "삭제했어요"); await loadMem(true); drawAccounts(main); }); }); });
    $$("[data-jobi]", main).forEach(function (s) {
      s.addEventListener("click", async function (e) {
        e.stopPropagation(); var a = acc.list[+s.getAttribute("data-jobi")];
        var nj = await chooseBox({ title: "직무 바꾸기", sub: esc(a.name + " 님 · 지금 " + ((JOBS.filter(function (j) { return j[0] === a.job; })[0] || [0, "–"])[1])), sel: a.job, grid: 1, radios: JOBS.map(function (j) { return { v: j[0], label: j[1] }; }), buttons: [{ v: "__back", label: "닫기" }, { v: "__sel", label: "바꾸기", tone: "pri" }] });
        if (!nj || nj === a.job) return;
        var r = await sb.rpc("wc_set_job", { p_email: a.email, p_job: nj });
        if (r.error) { toast(/last_owner/.test(r.error.message) ? "전체 권한 직무가 1명만 남아 있어 바꿀 수 없어요" : "바꾸지 못했어요. 다시 시도해 주세요"); }
        else { toast(a.name + " 님 직무를 바꿨어요 · " + JOBS.filter(function (j) { return j[0] === nj; })[0][1]); if (a.email === me.email) await loadMe(); }
        pageAccounts(main);
      });
    });
    $$("button.ck", main).forEach(function (b) {
      b.addEventListener("click", async function () {
        if (b.disabled) return;
        var k = b.getAttribute("data-perm").split(":"), on = !b.classList.contains("on"); b.disabled = true;
        var r = await sb.rpc("wc_set_perm", { p_job: k[0], p_action: k[1], p_on: on });
        toast(r.error ? "바꾸지 못했어요. 다시 시도해 주세요" : "권한을 바꿨어요");
        if (!r.error) await loadMe();
        pageAccounts(main);
      });
    });
    renderOverlay();
  }

  /* ---------- 센터 › 예약 현황 ---------- */
  var RS = { res: [], blk: [], trnCancel: [], loadedAt: 0 };
  var CENTER = { all: "전체", mapo: "마포 센터", gwangjin: "광진 센터" };
  function ymd(d) { return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function addDays(s, n) { var p = s.split("-").map(Number), d = new Date(p[0], p[1] - 1, p[2] + n); return ymd(d); }
  function dow(s) { var p = s.split("-").map(Number); return "일월화수목금토"[new Date(p[0], p[1] - 1, p[2]).getDay()]; }
  function dayH(s) { var t = ymd(new Date()), tm = addDays(t, 1); return (s === t ? "오늘 · " : s === tm ? "내일 · " : "") + dL(s); }
  function mdK(s) { var p = String(s || "").split("-"); return p.length < 3 ? s : (+p[1]) + "월 " + (+p[2]) + "일 (" + dow(s) + ")"; }
  function md(s) { return /^\d{4}-\d{2}-\d{2}/.test(String(s || "")) ? dD(String(s).slice(0, 10)) : s; }
  function tm(t) { var m = String(t || "").trim().match(/^(\d{1,2}):(\d{2})/); return m ? (+m[1]) * 60 + (+m[2]) : null; }
  function span(r) { var p = String(r.res_time || "").split("~"); return [tm(p[0]), tm(p[1])]; }
  function isCancel(r) { return String(r.status || "").indexOf("취소") > -1; }
  function shown(r) { // 화면 표시 상태 (지금 관리자 페이지와 같은 기준)
    var st = r.status || ""; if (isCancel(r)) return st;
    var e = span(r)[1]; if (e != null && r.res_date) { var p = r.res_date.split("-").map(Number), end = new Date(p[0], p[1] - 1, p[2], 0, e); if (end < new Date()) return "이용완료"; }
    return st.replace(/\s/g, "") === "이용완료" ? "이용완료" : st;
  }
  function badgeOf(st) { var c = st === "당일 취소" ? "er" : (st === "예약완료" || st === "접수완료") ? "bl" : st === "이용 중" ? "ok" : "mu"; return '<span class="st ' + c + '">' + esc(st) + "</span>"; }
  function centerKey() { var c = st.q.get("center"); return CENTER[c] ? c : "all"; }
  function inCenter(x) { var c = CENTER[centerKey()]; return c === "전체" || x.center === c; }
  function spaceOf(r) { return String(r.space_equip || "").split(" ")[0]; }

  async function loadRes(force) {
    if (!force && Date.now() - RS.loadedAt < 60000) return true;
    var from = addDays(ymd(new Date()), -60), mon = ymd(new Date()).slice(0, 7);
    var r = await Promise.all([
      sb.from("reservations").select("id,created_at,batch,name,phone,res_date,res_time,center,space_equip,status,cancel_reason,purpose,plan_beans").gte("res_date", from).order("created_at", { ascending: false }).limit(2000),
      sb.from("blocks").select("id,category,block_date,start_time,end_time,center,space_equip,reason,capacity,target_batch").gte("block_date", from).limit(2000),
      sb.from("trainings").select("id,created_at,batch,name,phone,content,status,cancel_reason").eq("status", "당일 취소").gte("created_at", addDays(mon + "-01", -40)).limit(500)
    ]);
    if (r[0].error) return false;
    RS.res = r[0].data || []; RS.blk = (r[1].data || []); RS.trnCancel = (r[2].data || []); RS.loadedAt = Date.now();
    return true;
  }

  var HOL = {}, GCAL = {};
  async function loadHolidays(y) { // 공공데이터포털 특일 정보 (지금 관리자 페이지와 같은 키)
    if (HOL["y" + y]) return; HOL["y" + y] = 1;
    try {
      var r = await fetch("https://apis.data.go.kr/B090041/openapi/service/SpcdeInfoService/getRestDeInfo?serviceKey=dd13ab368b573e49574bd2b121ecf8b4dd4673e273e64135156968f533954bd5&solYear=" + y + "&numOfRows=100&_type=json");
      var it = (((await r.json()).response || {}).body || {}).items; it = it && it.item; (Array.isArray(it) ? it : it ? [it] : []).forEach(function (x) { if (x.isHoliday === "Y") { var d = String(x.locdate); HOL[d.slice(0, 4) + "-" + d.slice(4, 6) + "-" + d.slice(6, 8)] = x.dateName; } });
    } catch (e) { HOL["y" + y] = 0; }
  }
  async function loadGcal(y, m) { // 위커피 구글 캘린더 (읽기 전용, 지금 관리자 페이지와 같은 키)
    var k = y + "-" + m; if (GCAL[k]) return GCAL[k];
    try {
      var url = "https://www.googleapis.com/calendar/v3/calendars/" + encodeURIComponent("wecoffeekorea@gmail.com") + "/events?key=AIzaSyAjtrSlv56VPhtqMYGsQd0L4q1AlZTW1Ng&timeMin=" + new Date(y, m - 1, 1).toISOString() + "&timeMax=" + new Date(y, m, 0, 23, 59, 59).toISOString() + "&singleEvents=true&orderBy=startTime";
      var r = await fetch(url); if (!r.ok) return [];
      GCAL[k] = ((await r.json()).items || []).map(function (e) { var s = e.start || {}; if (/^blk/.test(e.id || "")) return null; /* 수업·훈련 블록에서 자동으로 만든 일정은 위에서 블록으로 이미 보여줌 */ if (s.date) return { date: s.date, time: "종일", text: e.summary || "일정" }; if (s.dateTime) return { date: s.dateTime.slice(0, 10), time: s.dateTime.slice(11, 16), text: e.summary || "일정" }; return null; }).filter(Boolean);
      return GCAL[k];
    } catch (e) { return []; }
  }

  async function pageRes(main) {
    if (!RS.loadedAt) main.innerHTML = '<div class="ph"><h1>예약 현황</h1><span class="sub">불러오는 중</span></div>';
    var ok = await loadRes(false); try { await loadMem(false); } catch (e) {}
    if (st.page !== "ops/center/reservations") return;
    if (!ok) { main.innerHTML = '<div class="ph"><h1>예약 현황</h1></div><div class="card empty"><b>불러오지 못했어요</b>새로고침해 주세요.</div>'; return; }
    drawRes(main);
  }

  function roastFree() {
    var today = ymd(new Date()), nw = new Date(), nowM = nw.getHours() * 60 + nw.getMinutes(), M = {};
    RS.res.forEach(function (r) { if (!inCenter(r)) return; var mt = /^로스팅존\s*\((.+)\)\s*$/.exec(String(r.space_equip || "").trim()); if (!mt) return; var c = String(r.center || "").replace(" 센터", ""), k = c + "||" + mt[1]; M[k] = M[k] || { c: c, e: mt[1], b: [] }; if (r.res_date === today && !isCancel(r)) { var p = span(r); if (p[0] != null && p[1] != null && p[1] > nowM) M[k].b.push(p); } });
    return Object.keys(M).sort().map(function (k) { var x = M[k], b = x.b.sort(function (p, q) { return p[0] - q[0]; }), t = nowM, fr = [], now = b.some(function (p) { return p[0] <= nowM && nowM < p[1]; });
      b.forEach(function (p) { if (p[0] - t >= 30) fr.push([t, p[0]]); t = Math.max(t, p[1]); }); if (1440 - t >= 30) fr.push([t, 1440]);
      return { c: x.c, e: x.e, free: !now, fr: fr, nowM: nowM }; });
  }
  function kpis() {
    var today = ymd(new Date()), now = new Date(), nowMin = now.getHours() * 60 + now.getMinutes(), mon = today.slice(0, 7);
    var td = RS.res.filter(function (r) { return r.res_date === today && !isCancel(r) && inCenter(r); });
    var first = null, last = null, using = 0;
    var byC = {}, useSp = {};
    td.forEach(function (r) { var s = span(r), c = String(r.center || "").replace(" 센터", ""); if (c) byC[c] = (byC[c] || 0) + 1; if (s[0] != null && (first == null || s[0] < first)) first = s[0]; if (s[1] != null && (last == null || s[1] > last)) last = s[1]; if (s[0] != null && s[1] != null && s[0] <= nowMin && nowMin < s[1]) { using++; var sp = String(spaceOf(r) || r.space_equip || "").replace(/\s*\d+번$/, ""); if (sp) useSp[sp] = (useSp[sp] || 0) + 1; } });
    var hm = function (m) { return m == null ? "–" : ("0" + Math.floor(m / 60)).slice(-2) + ":" + ("0" + (m % 60)).slice(-2); };
    var cancels = cancelList(mon);
    var jn = function (o) { return Object.keys(o).map(function (k) { return k + " " + o[k]; }).join(" · "); };
    return { today: td.length, using: using, inout: first == null ? "예약 없음" : hm(first) + " – " + hm(last), cancel: cancels.reduce(function (a, x) { return a + x.items.length; }, 0), cancels: cancels, byC: jn(byC), useSp: jn(useSp), over4: cancels.filter(function (x) { return x.items.length >= 4; }).length };
  }
  function cancelList(mon) {
    var map = {};
    function add(phone, name, batch, desc, reason, date) { var k = String(phone || "").replace(/\D/g, ""); if (!k) return; (map[k] = map[k] || { name: name, batch: batch, phone: k, items: [] }).items.push({ date: date, desc: desc, reason: reason || "사유 미기재" }); }
    RS.res.forEach(function (r) { if (r.status === "당일 취소" && String(r.res_date || r.created_at).indexOf(mon) === 0 && inCenter(r)) add(r.phone, r.name, r.batch, (r.space_equip || "-") + " " + String(r.res_time || "").replace(/\s+/g, ""), r.cancel_reason, r.res_date); });
    RS.trnCancel.forEach(function (t) { var c = String(t.content || "").split("||").map(function (x) { return x.trim(); }); var d = c.length >= 5 ? c[0] : String(t.created_at).slice(0, 10); if (d.indexOf(mon) !== 0) return; if (c.length >= 5 && CENTER[centerKey()] !== "전체" && c[3] !== CENTER[centerKey()]) return; add(t.phone, t.name, t.batch, c.length >= 5 ? c[4] : "수업·훈련", t.cancel_reason, d); });
    return Object.keys(map).map(function (k) { return map[k]; }).sort(function (a, b) { return b.items.length - a.items.length; });
  }

  function drawRes(main) {
    var view = st.q.get("view") || "timeline", ck = centerKey(), k = kpis(), today = ymd(new Date()), now = new Date(), nowMin = now.getHours() * 60 + now.getMinutes();
    var seg = function (key, val, label) { return '<button class="' + (val === (st.q.get(key) || (key === "view" ? "timeline" : key === "center" ? "all" : "")) ? "on" : "") + '" data-q="' + key + "=" + val + '">' + label + "</button>"; };
    var tdr = RS.res.filter(function (r) { return r.res_date === today && !isCancel(r) && inCenter(r); }), hm2 = function (m) { return ("0" + Math.floor(m / 60)).slice(-2) + ":" + ("0" + (m % 60)).slice(-2); };
    var nx = tdr.filter(function (r) { var p = span(r); return p[0] != null && p[0] > nowMin; }).sort(function (a, b) { return span(a)[0] - span(b)[0]; })[0];
    var head = '<div class="ph"><h1>예약 현황</h1><div class="btns"><div class="seg">' + seg("center", "all", "전체 센터") + seg("center", "mapo", "마포") + seg("center", "gwangjin", "광진") + "</div>" +
      '<div class="seg">' + seg("view", "timeline", "타임라인") + seg("view", "list", "목록") + seg("view", "calendar", "캘린더") + "</div></div></div>" +
      '<div class="card ksum">' +
        '<div><p class="k">오늘 예약</p><p class="kvn">' + k.today + '<small>건</small></p><p class="ks">' + esc(k.byC || "예약 없음") + "</p></div>" +
        '<div><p class="k">지금 이용 중</p><p class="kvn' + (k.using ? " cpb" : "") + '">' + k.using + '<small>명</small></p><p class="ks">' + esc(k.useSp || "비어 있어요") + "</p></div>" +
        (function () { var rf = roastFree(), fn = rf.filter(function (x) { return x.free; }).length; return '<button data-q="panel=roast"><p class="k">지금 빈 로스팅기</p><p class="kvn">' + fn + '<small>대</small></p><p class="ks">' + (rf.length ? "전체 " + rf.length + "대 · 오늘 빈 시간 보기" : "로스팅존 예약 기록이 없어요") + "</p></button>"; })() +
        '<button data-q="panel=cancels"><p class="k">이번 달 당일 취소</p><p class="kvn">' + k.cancel + '<small>건</small></p><p class="ks">' + (k.over4 ? '<span class="er2">4회 넘은 멤버 ' + k.over4 + "명</span> · 패널티 확인" : "4회 넘은 멤버 없음") + "</p></button></div>";
    main.innerHTML = head + '<div class="vw"></div>';
    var vw = $(".vw", main);
    if (view === "calendar") prepCal(vw); else if (view === "timeline") drawTl(vw); else drawList(vw);
    $$("[data-q]", main).forEach(function (b) { b.addEventListener("click", function () { var kv = b.getAttribute("data-q").split("="); var q = new URLSearchParams(location.search); q.set(kv[0], kv[1]); if (kv[0] !== "panel") { q.delete("p"); } history.pushState(null, "", location.pathname + "?" + q.toString()); readUrl(); render(); }); });
    renderOverlay();
  }
  function drawTl(vw) {
    var day = st.q.get("date") || ymd(new Date()), today = ymd(new Date()), H0 = 7, H1 = 24;
    var centers = CENTER[centerKey()] === "전체" ? ["마포 센터", "광진 센터"] : [CENTER[centerKey()]];
    var now = new Date(), nowMin = now.getHours() * 60 + now.getMinutes(), past = day < today;
    var x = function (m) { return Math.max(0, Math.min(100, (m - H0 * 60) / ((H1 - H0) * 60) * 100)); };
    var axis = ""; for (var h = H0; h <= H1; h += 1) axis += '<span style="left:' + x(h * 60) + '%">' + h + "</span>";
    var grid = ""; for (var g = H0; g <= H1; g += 1) grid += '<i class="gl" style="left:' + x(g * 60) + '%"></i>';
    var nowLine = day === today && nowMin >= H0 * 60 && nowMin <= H1 * 60 ? '<i class="nw" style="left:' + x(nowMin) + '%"></i>' : "";
    var kind = function (s, e) { return past || (day === today && e <= nowMin) ? " d" : day === today && s <= nowMin && nowMin < e ? " u" : ""; };
    var body = centers.map(function (c) {
      var rs = RS.res.filter(function (r) { return r.res_date === day && r.center === c && !isCancel(r); });
      var bl = RS.blk.filter(function (b) { return b.block_date === day && b.center === c; });
      var lanes = {}; rs.forEach(function (r) { (lanes[r.space_equip || "기타"] = lanes[r.space_equip || "기타"] || []).push(r); });
      var names = Object.keys(lanes).sort();
      var row = function (label, inner) { return '<div class="tln"><div class="tlnn">' + esc(label) + '</div><div class="tlnt">' + grid + inner + nowLine + "</div></div>"; };
      return '<div class="tcg"><p class="tcgt">' + esc(c) + '<span>예약 ' + rs.length + "건</span></p>" +
        (bl.length ? row("수업 · 훈련", bl.map(function (b) { var s = tm(b.start_time), e = tm(b.end_time); if (s == null || e == null) return ""; return '<span class="tbr c" style="left:' + x(s) + "%;width:" + Math.max(2, x(e) - x(s)) + '%">' + esc(b.reason || b.category || "") + "</span>"; }).join("")) : "") +
        (names.length ? names.map(function (n) { return row(n, lanes[n].map(function (r) { var s = span(r); if (s[0] == null || s[1] == null) return ""; return '<button class="tbr' + kind(s[0], s[1]) + '" data-res="' + esc(r.id) + '" style="left:' + x(s[0]) + "%;width:" + Math.max(2, x(s[1]) - x(s[0])) + '%">' + esc(nb(r.name, r.batch)) + "</button>"; }).join("")); }).join("") : (bl.length ? "" : '<p class="tce">이 날짜에 예약이 없어요</p>')) + "</div>";
    }).join("");
    var fs = st.q.get("fs") === "1";
    vw.classList.toggle("fs", fs);
    var ic = function (d) { return '<button class="ibx" data-d="' + d + '" aria-label="' + (d < 0 ? "이전 날" : "다음 날") + '">' + (d < 0 ? ICON.chev.replace("<svg", '<svg style="transform:rotate(180deg)"') : ICON.chev) + "</button>"; };
    var lower = "";
    if (!fs && day === today) {
      var hm2 = function (m) { return ("0" + Math.floor(m / 60)).slice(-2) + ":" + ("0" + (m % 60)).slice(-2); };
      var up = RS.res.filter(function (r) { var p = span(r); return r.res_date === day && !isCancel(r) && inCenter(r) && p[0] != null && p[0] > nowMin; }).sort(function (a, b) { return span(a)[0] - span(b)[0]; });
      var cl = cancelList(today.slice(0, 7)).sort(function (a, b) { return b.items.length - a.items.length; }).slice(0, 5);
      lower = '<div class="tl2"><div class="card"><div class="csh"><b>남은 예약</b><em>' + up.length + "건</em></div>" + (up.length ? '<table class="fx rl"><colgroup><col style="width:124px"><col style="width:140px"><col><col style="width:84px"></colgroup>' + up.slice(0, 8).map(function (r) { var p = span(r); return '<tr class="click" data-res="' + esc(r.id) + '"><td><b>' + hm2(p[0]) + "–" + hm2(p[1]) + "</b></td><td>" + nbH(r.name, r.batch) + '</td><td class="c2">' + esc(String(r.center || "").replace(" 센터", "") + " · " + (r.space_equip || "")) + '</td><td class="r"><button class="btn sm weak" data-rcx="' + esc(r.id) + '">취소</button></td></tr>'; }).join("") + "</table>" + (up.length > 8 ? '<button class="pastb" data-q2="view=list">' + (up.length - 8) + "건 더 보기</button>" : "") : '<p class="empty" style="padding:32px">오늘 남은 예약이 없어요</p>') + "</div>" +
        '<div class="card"><div class="csh"><b>당일 취소</b><em>이번 달</em></div>' + (cl.length ? cl.map(function (m) { var over = m.items.length >= 4; return '<div class="cxr"><div>' + nbH(m.name, m.batch) + '<p class="ks' + (over ? " er2" : "") + '">이번 달 ' + m.items.length + "회</p></div>" + (over ? '<button class="btn sm pri" data-q2="panel=cancels">패널티 확인</button>' : "") + "</div>"; }).join("") : '<p class="empty" style="padding:32px">이번 달 당일 취소가 없어요</p>') + "</div></div>";
    }
    vw.innerHTML = '<div class="card tlc"><div class="tlh2">' + (fs ? '<b class="fst">실시간 센터 현황</b>' : "") + ic(-1) + '<b class="dl">' + esc(dL(day)) + "</b>" + ic(1) + (day !== today ? '<button class="btn sm weak" data-d="0">오늘</button>' : "") +
      '<span class="leg2"><span><i class="u"></i>이용 중</span><span><i></i>예약</span><span><i class="d"></i>끝남</span><span><i class="c"></i>수업 · 훈련</span></span><button class="btn sm ' + (fs ? "pri" : "weak") + '" data-fs>' + (fs ? "전체 화면 닫기" : "전체 화면") + "</button></div>" +
      '<div class="tlb"><div class="tax">' + axis + "</div>" + body + "</div></div>" + lower;
    var fb = $("[data-fs]", vw); if (fb) fb.addEventListener("click", function () { setQ("fs", fs ? null : "1"); drawTl(vw); });
    $$("[data-d]", vw).forEach(function (b) { b.addEventListener("click", function () { var v = +b.getAttribute("data-d"); setQ("date", v === 0 ? null : addDays(day, v)); drawTl(vw); }); });
    $$(".tbr[data-res],tr[data-res]", vw).forEach(function (b) { b.addEventListener("click", function (e) { if (e.target.closest("[data-rcx]")) return; setQ("res", b.getAttribute("data-res")); }); });
    $$("[data-rcx]", vw).forEach(function (b) { b.addEventListener("click", function (e) { e.stopPropagation(); setQ("res", b.getAttribute("data-rcx")); cancelRes(); }); });
    $$("[data-q2]", vw).forEach(function (b) { b.addEventListener("click", function () { var kv = b.getAttribute("data-q2").split("="); setQ(kv[0], kv[1]); if (kv[0] === "view") render(); }); });
  }

  function drawList(vw) {
    var qtxt = (st.q.get("q") || "").toLowerCase(), sp = st.q.get("space") || "", dt = st.q.get("date") || "", page = Math.max(1, +(st.q.get("p") || 1)), per = 20;
    var monthAgo = addDays(ymd(new Date()), -30), tdy = ymd(new Date()), past = st.q.get("past") === "1";
    var spaces = {}; RS.res.forEach(function (r) { var s = spaceOf(r); if (s) spaces[s] = 1; });
    var rows = RS.res.filter(function (r) {
      return (r.res_date || "") >= monthAgo && inCenter(r) && (!sp || spaceOf(r) === sp) && (!dt || r.res_date === dt) &&
        (!qtxt || ((r.name || "") + " " + (r.phone || "")).toLowerCase().indexOf(qtxt) > -1);
    });
    var tkey = function (r) { var s0 = span(r)[0]; return (r.res_date || "") + ("000" + (s0 == null ? 0 : s0)).slice(-4); };
    var upc = rows.filter(function (r) { return (r.res_date || "") >= tdy; }).sort(function (a, b) { return tkey(a) < tkey(b) ? -1 : 1; }), pst = rows.filter(function (r) { return (r.res_date || "") < tdy; }).sort(function (a, b) { return tkey(a) < tkey(b) ? 1 : -1; });
    rows = dt ? rows.sort(function (a, b) { return tkey(a) < tkey(b) ? -1 : 1; }) : upc.concat(past ? pst : []);
    var pages = Math.max(1, Math.ceil(rows.length / per)); if (page > pages) page = pages;
    var cur = rows.slice((page - 1) * per, page * per), sel = st.q.get("res");
    vw.innerHTML =
      '<div class="fb"><label class="inp">' + ICON.search + '<input data-f="q" placeholder="이름, 연락처" value="' + esc(st.q.get("q") || "") + '"></label>' +
      '<select class="sel" data-f="space"><option value="">전체 공간</option>' + Object.keys(spaces).sort().map(function (s) { return '<option' + (s === sp ? " selected" : "") + ">" + esc(s) + "</option>"; }).join("") + "</select>" +
      (dt ? '<button class="chip" data-clear="date">' + md(dt) + " " + ICON.x + "</button>" : "") +
      '<span class="cnt">' + (dt ? rows.length + "건" : "오늘부터 " + upc.length + "건") + "</span></div>" +
      '<div class="card"><table><tr><th style="width:190px">날짜 · 시간</th><th>공간</th><th>멤버</th><th>로스팅할 생두</th><th style="width:120px">상태</th></tr>' +
      (cur.length ? cur.map(function (r) {
        var beans = (Array.isArray(r.plan_beans) ? r.plan_beans : []).map(function (b) { return b && (b.name || b.n || b.bean); }).filter(Boolean).join(", ");
        return '<tr class="click' + (sel === String(r.id) ? " on" : "") + '" data-res="' + esc(r.id) + '"><td class="nw">' + esc(md(r.res_date)) + "<br><span class=\"tsub\">" + esc(String(r.res_time || "").replace(/\s+/g, "")) + "</span></td><td>" + esc(r.space_equip || "-") + '<br><span class="tsub">' + esc(r.center || "") + '</span></td><td>' + nbH(r.name, r.batch) + "</td><td>" + (esc(beans) || "–") + "</td><td>" + badgeOf(shown(r)) + "</td></tr>";
      }).join("") : '<tr><td colspan="6" class="empty">조건에 맞는 예약이 없어요</td></tr>') + "</table>" +
      (!dt && pst.length ? '<button class="pastb" data-past="1">' + (past ? "지난 예약 접기" : "지난 30일 예약 " + pst.length + "건 보기") + "</button>" : "") +
      (pages > 1 ? '<div class="pg"><span>' + rows.length + "건 중 " + ((page - 1) * per + 1) + "–" + Math.min(page * per, rows.length) + '</span><div class="p">' +
        Array.from({ length: pages }, function (_, i) { return '<button class="' + (i + 1 === page ? "on" : "") + '" data-page="' + (i + 1) + '">' + (i + 1) + "</button>"; }).slice(Math.max(0, page - 5), Math.max(0, page - 5) + 10).join("") + "</div></div>" : "") +
      "</div>";
    var t; $$("[data-f]", vw).forEach(function (el) {
      el.addEventListener(el.tagName === "SELECT" ? "change" : "input", function () { clearTimeout(t); t = setTimeout(function () { var q = new URLSearchParams(location.search); var v = el.value.trim(); if (v) q.set(el.getAttribute("data-f"), v); else q.delete(el.getAttribute("data-f")); q.delete("p"); history.replaceState(null, "", location.pathname + "?" + q.toString()); readUrl(); var keep = el.tagName === "INPUT"; drawList(vw); if (keep) { var n = $('[data-f="q"]', vw); n.focus(); n.setSelectionRange(n.value.length, n.value.length); } }, el.tagName === "SELECT" ? 0 : 250); });
    });
    $$("[data-page]", vw).forEach(function (b) { b.addEventListener("click", function () { setQ("p", b.getAttribute("data-page")); drawList(vw); $(".main").scrollTop = 0; }); });
    $$("[data-clear]", vw).forEach(function (b) { b.addEventListener("click", function () { setQ(b.getAttribute("data-clear"), null); drawList(vw); }); });
    $$("[data-past]", vw).forEach(function (b) { b.addEventListener("click", function () { setQ("past", past ? null : "1"); drawList(vw); }); });
    $$("tr[data-res]", vw).forEach(function (tr) { tr.addEventListener("click", function () { setQ("res", tr.getAttribute("data-res")); }); });
  }

  async function prepCal(vw) {
    var mode = st.q.get("cal") || "week", off = +(st.q.get("off") || 0), b = new Date(), months = [];
    if (mode === "month") { var m0 = new Date(b.getFullYear(), b.getMonth() + off, 1); months = [[m0.getFullYear(), m0.getMonth() + 1]]; var p = new Date(m0.getFullYear(), m0.getMonth() - 1, 1), n = new Date(m0.getFullYear(), m0.getMonth() + 1, 1); months.push([p.getFullYear(), p.getMonth() + 1], [n.getFullYear(), n.getMonth() + 1]); }
    else { var s0 = new Date(b); s0.setDate(b.getDate() - b.getDay() + off * 7); var e0 = new Date(s0); e0.setDate(s0.getDate() + 6); months = [[s0.getFullYear(), s0.getMonth() + 1], [e0.getFullYear(), e0.getMonth() + 1]]; }
    drawCal(vw);
    var ys = {}; months.forEach(function (x) { ys[x[0]] = 1; });
    await Promise.all(Object.keys(ys).map(function (y) { return loadHolidays(+y); }).concat(months.map(function (x) { return loadGcal(x[0], x[1]); })));
    if (st.page === "ops/center/reservations" && (st.q.get("view") === "calendar") && document.body.contains(vw)) drawCal(vw);
  }
  function gcalOn(d) {
    var all = []; Object.keys(GCAL).forEach(function (k) { (GCAL[k] || []).forEach(function (g) { if (g.date === d) all.push(g); }); });
    var c = CENTER[centerKey()]; if (c !== "전체") { var kw = c.split(" ")[0]; all = all.filter(function (g) { return String(g.text).indexOf(kw) > -1; }); }
    var seen = {}; return all.filter(function (g) { var k = g.time + g.text; if (seen[k]) return false; seen[k] = 1; return true; });
  }
  function drawCal(vw) {
    var mode = st.q.get("cal") || "week", off = +(st.q.get("off") || 0), today = ymd(new Date()), days = [];
    var base = new Date(); base.setHours(0, 0, 0, 0);
    if (mode === "month") { var m0 = new Date(base.getFullYear(), base.getMonth() + off, 1), start = new Date(m0); start.setDate(1 - m0.getDay()); for (var i = 0; i < 42; i++) { var d = new Date(start); d.setDate(start.getDate() + i); days.push({ d: ymd(d), out: d.getMonth() !== m0.getMonth() }); } }
    else { var s0 = new Date(base); s0.setDate(base.getDate() - base.getDay() + off * 7); for (var j = 0; j < 7; j++) { var d2 = new Date(s0); d2.setDate(s0.getDate() + j); days.push({ d: ymd(d2) }); } }
    var title = mode === "month" ? (function () { var m0 = new Date(base.getFullYear(), base.getMonth() + off, 1); return m0.getFullYear() + "년 " + (m0.getMonth() + 1) + "월"; })() : md(days[0].d) + " – " + md(days[6].d);
    var cell = function (x) {
      var rs = RS.res.filter(function (r) { return r.res_date === x.d && !isCancel(r) && inCenter(r); });
      var by = {}; rs.forEach(function (r) { var s = spaceOf(r) || "기타"; by[s] = (by[s] || 0) + 1; });
      var bl = RS.blk.filter(function (b) { return b.block_date === x.d && inCenter(b); });
      var hol = HOL[x.d], gc = gcalOn(x.d), wd = new Date(x.d.replace(/-/g, "/")).getDay();
      return '<button class="cday' + (x.out ? " out" : "") + (x.d === today ? " today" : "") + (hol || wd === 0 ? " red" : "") + '" data-day="' + x.d + '"><span class="dn">' + (+x.d.slice(8)) + (hol ? ' <em>' + esc(hol) + "</em>" : "") + "</span>" +
        gc.slice(0, 3).map(function (g) { return '<span class="ev g">' + esc((g.time === "종일" ? "" : g.time + " ") + g.text) + "</span>"; }).join("") + (gc.length > 3 ? '<span class="more">구글 일정 ' + (gc.length - 3) + "개 더</span>" : "") +
        bl.slice(0, 3).map(function (b) { return '<span class="ev">' + esc(b.start_time + " " + (b.reason || b.category || "")) + "</span>"; }).join("") + (bl.length > 3 ? '<span class="more">일정 ' + (bl.length - 3) + "개 더</span>" : "") +
        Object.keys(by).sort().map(function (s) { return '<span class="cnt2">' + esc(s) + " " + by[s] + "</span>"; }).join("") + "</button>";
    };
    vw.innerHTML = '<div class="fb"><div class="seg"><button class="' + (mode === "week" ? "on" : "") + '" data-cal="week">주</button><button class="' + (mode === "month" ? "on" : "") + '" data-cal="month">월</button></div>' +
      '<button class="btn md weak" data-off="-1">이전</button><b class="ctitle">' + esc(title) + '</b><button class="btn md weak" data-off="1">다음</button>' + (off ? '<button class="btn md weak" data-off="0">오늘</button>' : "") +
      '<span class="r"></span>' + (can("account_settings") ? '<button class="btn md weak" data-backfill>수업·훈련 일정 구글 캘린더에 반영</button>' : "") + '<button class="btn md pri" data-addev>구글 캘린더 일정 추가</button></div>' +
      '<div class="card cal ' + mode + '">' + "일월화수목금토".split("").map(function (w) { return '<div class="wk">' + w + "</div>"; }).join("") + days.map(cell).join("") + "</div>" +
      '<p class="hint"><span class="lg bl"></span>수업·훈련 일정 <span class="lg g"></span>구글 캘린더 일정 · 공간 이름 옆 숫자는 취소를 뺀 예약 건수예요. 날짜를 누르면 그날 예약 목록이 열려요.</p>';
    $$("[data-cal]", vw).forEach(function (b) { b.addEventListener("click", function () { var q = new URLSearchParams(location.search); q.set("cal", b.getAttribute("data-cal")); q.delete("off"); history.pushState(null, "", location.pathname + "?" + q.toString()); readUrl(); drawCal(vw); }); });
    $$("[data-off]", vw).forEach(function (b) { b.addEventListener("click", function () { var v = +b.getAttribute("data-off"); setQ("off", v === 0 ? null : String(off + v)); drawCal(vw); }); });
    var ab = $("[data-addev]", vw); if (ab) ab.addEventListener("click", function () { addEvent(vw); });
    var bf = $("[data-backfill]", vw); if (bf) bf.addEventListener("click", function () {
      confirmBox("수업·훈련 일정 반영", "<p>오늘 이후 수업·훈련 스케줄을 구글 캘린더에 한 번에 만들어요. 이미 만든 일정은 내용만 맞춰요.</p>", "반영하기", async function () {
        var r = await sb.functions.invoke("gcal-sync", { body: { action: "backfill" } });
        toast(r.error ? "반영하지 못했어요. 다시 시도해 주세요" : (r.data.done + "개 반영했어요" + (r.data.fail ? " · " + r.data.fail + "개 실패" : "")));
      });
    });
    $$("[data-day]", vw).forEach(function (b) { b.addEventListener("click", function () { var q = new URLSearchParams(location.search); q.set("view", "list"); q.set("date", b.getAttribute("data-day")); q.delete("cal"); q.delete("off"); q.delete("p"); history.pushState(null, "", location.pathname + "?" + q.toString()); readUrl(); render(); }); });
  }

  function addEvent(vw) {
    var c = document.createElement("div"); c.className = "cmd"; var d0 = st.q.get("date") || ymd(new Date()), ck = centerKey();
    c.innerHTML = '<div class="box cf"><h3>구글 캘린더 일정 추가</h3><div class="cfb form">' +
      '<label>제목<input data-k="title" maxlength="100" placeholder="예: 마포 센터 정기 점검"></label>' +
      '<label>날짜<input type="date" data-k="date" value="' + d0 + '"></label>' +
      '<div class="two"><label>시작<input type="time" data-k="start" step="600"></label><label>끝<input type="time" data-k="end" step="600"></label></div>' +
      '<p class="tsub">시간을 비우면 종일 일정으로 만들어요.</p>' +
      '<label>센터<select data-k="center"><option value="">공통</option><option value="mapo"' + (ck === "mapo" ? " selected" : "") + '>마포</option><option value="gwangjin"' + (ck === "gwangjin" ? " selected" : "") + ">광진</option></select></label>" +
      '<label>메모<textarea data-k="memo" rows="3" maxlength="500"></textarea></label>' +
      '</div><div class="row2"><button class="btn lg weak" data-x="no">닫기</button><button class="btn lg pri" data-x="ok">추가하기</button></div></div>';
    root.appendChild(c); $('[data-k="title"]', c).focus();
    c.addEventListener("click", async function (e) {
      var b = e.target.closest("[data-x]"); if (e.target === c || (b && b.getAttribute("data-x") === "no")) return c.remove(); if (!b) return;
      var v = {}; $$("[data-k]", c).forEach(function (el) { v[el.getAttribute("data-k")] = el.value.trim(); });
      if (!v.title) { toast("제목을 적어 주세요"); return; }
      if ((v.start && !v.end) || (!v.start && v.end) || (v.start && v.end && v.end <= v.start)) { toast("끝 시간을 시작 시간보다 뒤로 맞춰 주세요"); return; }
      b.disabled = true;
      var r = await sb.functions.invoke("gcal-sync", { body: { action: "create", title: v.title, date: v.date, start: v.start, end: v.end, center: v.center, memo: v.memo } });
      if (r.error) { b.disabled = false; toast("추가하지 못했어요. 다시 시도해 주세요"); return; }
      c.remove(); toast("구글 캘린더에 추가했어요"); Object.keys(GCAL).forEach(function (k) { delete GCAL[k]; }); prepCal(vw);
    });
  }
  function resDrawer() {
    var id = st.q.get("res"), panel = st.q.get("panel");
    if (panel === "roast") {
      var rf = roastFree(), hm3 = function (m) { return m >= 1440 ? "24:00" : ("0" + Math.floor(m / 60)).slice(-2) + ":" + ("0" + (m % 60)).slice(-2); }, byC = {};
      rf.forEach(function (x) { (byC[x.c] = byC[x.c] || []).push(x); });
      return { title: "오늘 로스팅존 빈 시간", close: "panel", body: '<p class="tsub" style="margin-bottom:12px">지금부터 밤 12시까지 예약이 없는 시간이에요. 30분보다 짧은 틈은 빼요.</p>' +
        (rf.length ? Object.keys(byC).sort().map(function (c) { return '<p class="sec2">' + esc(c) + ' 센터</p>' + byC[c].map(function (x) { return '<div class="rfr"><div><b>' + esc(x.e) + "</b>" + (x.free ? '<span class="st ok">지금 비어 있어요</span>' : '<span class="st gray">지금 사용 중</span>') + '</div><p class="tsub">' + (x.fr.length ? x.fr.map(function (f) { return (f[0] === x.nowM ? "지금" : hm3(f[0])) + "–" + hm3(f[1]); }).join(" · ") : "오늘 남은 빈 시간이 없어요") + "</p></div>"; }).join(""); }).join("") : '<p class="empty">최근 60일 로스팅존 예약 기록이 없어요</p>') };
    }
    if (panel === "cancels") {
      var cl = cancelList(ymd(new Date()).slice(0, 7));
      return { title: "이번 달 당일 취소", close: "panel", body: '<p class="tsub" style="margin-bottom:12px">한 달에 4회 이상이면 패널티 대상이에요. 운영팀 취소는 세지 않아요.</p>' + (cl.length ? cl.map(function (m) { var mm = memByPhone(m.phone), over = m.items.length >= 4, pen = mm && mm.status === "패널티 정지";
        return '<div class="cgrp' + (over ? " over" : "") + '"><div class="cgh"><b>' + esc(m.name || "") + '</b><span class="tsub">' + esc(m.batch || "-") + '</span><span class="st ' + (over ? "er" : "gray") + '">' + m.items.length + "회</span>" + (pen ? '<span class="st gray">패널티 정지 중</span>' : "") + '<span class="r2">' + (mm ? '<button class="btn sm weak" data-gomem="' + esc(mm.id) + '">멤버 상세</button>' : "") + (over && mm && !pen ? '<button class="btn sm dweak" data-pen="' + esc(mm.id) + '">패널티 적용</button>' : "") + "</span></div>" +
          m.items.map(function (it) { return '<p class="cit">' + esc(md(it.date)) + " · " + esc(it.desc) + ' <span class="tsub">' + esc(it.reason) + "</span></p>"; }).join("") + "</div>"; }).join("") : '<p class="empty">이번 달 당일 취소가 없어요</p>') };
    }
    if (!id) return null;
    var r = RS.res.filter(function (x) { return String(x.id) === id; })[0]; if (!r) return null;
    var s = shown(r), canCancel = !isCancel(r) && s !== "이용완료";
    var beans = (Array.isArray(r.plan_beans) ? r.plan_beans : []).map(function (b) { return b && (b.name || b.n || b.bean); }).filter(Boolean).join(", ");
    return { title: "예약 상세", close: "res",
      body: '<div class="who">' + nbH(r.name, r.batch) + badgeOf(s) + "</div>" +
        '<dl class="kv"><dt>일시</dt><dd>' + esc(md(r.res_date)) + " " + esc(String(r.res_time || "").replace(/\s+/g, "")) + "</dd><dt>센터 · 공간</dt><dd>" + esc((r.center || "") + " · " + (r.space_equip || "-")) + "</dd>" +
        "<dt>로스팅할 생두</dt><dd>" + (esc(beans) || "–") + "</dd>" + (r.purpose ? "<dt>목적</dt><dd>" + esc(r.purpose) + "</dd>" : "") +
        "<dt>연락처</dt><dd>" + esc(r.phone ? ph(r.phone) : "–") + "</dd><dt>예약한 시각</dt><dd>" + esc(fmt(r.created_at)) + "</dd>" + (r.cancel_reason ? "<dt>취소 사유</dt><dd>" + esc(r.cancel_reason) + "</dd>" : "") + "</dl>",
      foot: '<div class="row2"><button class="btn lg weak" data-act="member">멤버 상세 보기</button><button class="btn lg dweak" data-act="rcancel"' + (canCancel ? "" : " disabled") + ">운영팀 취소</button></div>" +
        '<p class="why">' + ICON.info + (canCancel ? (r.res_date >= ymd(new Date()) && r.phone ? "운영팀 취소는 당일 취소 횟수에 들어가지 않고, 멤버에게 취소 알림이 가요." : "운영팀 취소는 당일 취소 횟수에 들어가지 않아요.") : "이미 끝났거나 취소된 예약은 취소할 수 없어요.") + "</p>" };
  }
  function confirmBox(title, html, okLabel, onOk) {
    var c = document.createElement("div"); c.className = "cmd";
    c.innerHTML = '<div class="box cf"><h3>' + esc(title) + '</h3><div class="cfb">' + html + '</div><div class="row2"><button class="btn lg weak" data-x="no">닫기</button><button class="btn lg pri" data-x="ok">' + esc(okLabel) + "</button></div></div>";
    root.appendChild(c);
    c.addEventListener("click", async function (e) { var b = e.target.closest("[data-x]"); if (e.target === c || (b && b.getAttribute("data-x") === "no")) return c.remove(); if (b) { b.disabled = true; await onOk(); c.remove(); } });
  }
  function cancelRes() {
    var r = RS.res.filter(function (x) { return String(x.id) === st.q.get("res"); })[0]; if (!r) return;
    var notify = !!(r.phone && r.res_date >= ymd(new Date()));
    confirmBox("예약 운영팀 취소", '<p><b>' + esc(nb(r.name, r.batch)) + "</b> · " + esc(md(r.res_date) + " " + String(r.res_time || "").replace(/\s+/g, "")) + "<br>" + esc((r.center || "") + " · " + (r.space_equip || "")) + "</p><label class=\"crl\">취소 사유" + (notify ? " · 멤버 알림에 같이 보내요" : "") + '</label><select class="sel w" data-crs><option>센터 사정</option><option>장비 점검</option><option>수업 · 행사 일정</option><option value="">직접 입력</option></select><input class="dinp w" data-crt placeholder="사유를 적어 주세요" style="display:none;margin-top:8px">' + "<p class=\"tsub\" style=\"margin-top:8px\">운영팀 취소는 당일 취소 횟수에 들어가지 않아요.</p>", "운영팀 취소", async function () {
      var rs0 = root.querySelector("[data-crs]"), rt0 = root.querySelector("[data-crt]"), why = (rs0 && rs0.value) || (rt0 && rt0.value.trim()) || "운영팀 사정";
      var u = await sb.from("reservations").update({ status: "운영팀 취소", cancel_reason: why }).eq("id", r.id);
      if (u.error) { toast("취소하지 못했어요. 다시 시도해 주세요"); return; }
      if (notify) { try { await sb.from("member_notifications").insert([{ member_phone: r.phone, member_name: r.name, title: "예약이 운영팀 사정으로 취소됐어요", message: r.name + "님의 " + mdK(r.res_date) + " " + String(r.res_time || "").replace(/\s+/g, "") + " " + (r.space_equip || "") + " 예약이 취소됐어요.\n사유: " + why + "\n\n불편을 드려 죄송해요. 다른 시간으로 다시 예약해 주세요.", related_type: "reservation_cancel", related_id: String(r.id) }]); } catch (e) {} }
      toast(notify ? "운영팀 취소로 처리하고 멤버에게 알림을 보냈어요" : "운영팀 취소로 처리했어요");
      await loadRes(true); render();
    });
  }

  /* ---------- 센터 › 수업 · 훈련 ---------- */
  var CL = { blk: [], trn: [], loadedAt: 0 };
  function tInfo(t) { var c = String(t.content || "").split("||").map(function (x) { return x.trim(); }); return c.length >= 5 ? { date: c[0], space: c[1], time: c[2], center: c[3], key: c[4] } : null; }
  function blkKey(b) { return "[" + b.category + "] " + b.reason; }
  function nT(x) { return String(x || "").replace(/(\d{1,2}:\d{2}):\d{2}/g, "$1").replace(/\s+/g, ""); }
  function trnOfBlk(b) { // 지금 관리자 페이지와 같은 기준으로 스케줄의 신청자 찾기
    var k = blkKey(b).replace(/\s+/g, ""), tr = nT(b.start_time + "~" + b.end_time);
    return CL.trn.filter(function (t) { var i = tInfo(t); return i && i.date === b.block_date && i.center === b.center && i.key.replace(/\s+/g, "") === k && nT(i.time) === tr; });
  }
  async function loadCls(force) {
    if (!force && Date.now() - CL.loadedAt < 60000) return true;
    var today = ymd(new Date()), wk = addDays(today, -7);
    var r = await Promise.all([
      sb.from("blocks").select("id,category,block_date,start_time,end_time,center,space_equip,reason,capacity,target_batch,is_cupping,series_id,manager_name").gte("block_date", wk).order("block_date").order("start_time").limit(1000),
      sb.from("trainings").select("id,created_at,batch,name,phone,content,status,cancel_reason,added_by").gte("content", wk).limit(3000),
      sb.from("training_attendance").select("training_id,state,checked_by,checked_at").gte("checked_at", new Date(Date.now() - 30 * 864e5).toISOString()).limit(3000)
    ]);
    if (r[0].error || r[1].error) return false;
    CL.past = (r[0].data || []).filter(function (b) { return b.block_date < today; }); CL.blk = (r[0].data || []).filter(function (b) { return b.block_date >= today; }); CL.trn = r[1].data || []; CL.att = {}; ((r[2] && !r[2].error && r[2].data) || []).forEach(function (a) { CL.att[a.training_id] = a; }); CL.loadedAt = Date.now(); return true;
  }
  function blkEnded(b) { var t = ymd(new Date()); if (b.block_date < t) return true; if (b.block_date > t) return false; var n = new Date(), m = String(b.end_time || "").split(":"); return n.getHours() * 60 + n.getMinutes() >= +m[0] * 60 + +(m[1] || 0); }
  function blkStarted(b) { var t = ymd(new Date()); if (b.block_date < t) return true; if (b.block_date > t) return false; var n = new Date(), m = String(b.start_time || "").split(":"); return n.getHours() * 60 + n.getMinutes() >= +m[0] * 60 + +(m[1] || 0); }
  function attOf(b) { var live = trnOfBlk(b).filter(function (t) { return !isCancel(t); }), done = live.filter(function (t) { return CL.att[t.id]; }); return { n: live.length, done: done.length, came: done.filter(function (t) { return CL.att[t.id].state === "참석"; }).length, left: live.length - done.length }; }
  function isAttBlk(b) { return b.category !== "센터 점검(차단)"; }
  async function pageCls(main) {
    if (!CL.loadedAt) main.innerHTML = '<div class="ph"><h1>수업 · 훈련</h1><span class="sub">불러오는 중</span></div>';
    var ok = await loadCls(false); if (st.page !== "ops/center/classes") return;
    if (!ok) { main.innerHTML = '<div class="ph"><h1>수업 · 훈련</h1></div><div class="card empty"><b>불러오지 못했어요</b>새로고침해 주세요.</div>'; return; }
    drawCls(main);
  }
  function capText(b, n) { if (b.capacity == null) return n ? n + "명" : "–"; if (+b.capacity === 0) return '<span class="badge bl">오픈 예정</span>'; return n >= b.capacity ? '<span class="badge er">정원 마감</span>' : "신청 <b>" + n + "</b>명 · 정원 " + b.capacity + "명"; }
  function batchText(v) { v = String(v || "").trim(); return v ? (/^\d+$/.test(v) ? v + "기" : v) : "전체 기수"; }
  function drawCls(main) {
    var tab = st.q.get("tab") || "schedule", cat = st.q.get("cat") || "", ck = centerKey();
    var seg = function (key, val, label, def) { var cur = st.q.get(key) || def; return '<button class="' + (val === cur ? "on" : "") + '" data-q="' + key + "=" + val + '">' + label + "</button>"; };
    var cats = {}; CL.blk.forEach(function (b) { if (b.category) cats[b.category] = 1; });
    var head = '<div class="ph"><h1>수업 · 훈련</h1><div class="btns"><button class="btn md pri" data-act="blknew">스케줄 등록</button></div></div>' +
      '<div class="seg2">' + seg("tab", "schedule", "스케줄", "schedule") + seg("tab", "apply", "신청자", "schedule") + "</div>" +
      '<div class="fb"><div class="seg">' + seg("center", "all", "전체", "all") + seg("center", "mapo", "마포", "all") + seg("center", "gwangjin", "광진", "all") + '</div><span class="catslot"></span></div>';
    var tdy = ymd(new Date()), todayL = CL.blk.filter(function (b) { return b.block_date === tdy && inCenter(b) && isAttBlk(b); }).sort(function (a, b) { return String(a.start_time).localeCompare(String(b.start_time)); });
    var miss = CL.blk.concat(CL.past || []).filter(function (b) { return inCenter(b) && isAttBlk(b) && blkEnded(b) && attOf(b).left > 0; }).sort(function (a, b) { return (b.block_date + b.start_time).localeCompare(a.block_date + a.start_time); });
    var strip = miss.length ? '<div class="card nowc tday">' +
      (miss.length ? '<div class="nrow"><p class="er2">출석 체크 전 ' + miss.length + '개</p><div>' + miss.slice(0, 6).map(function (b) { return '<button class="nchip er" data-oblk="' + esc(b.id) + '"><b>' + esc(md(b.block_date)) + "</b> " + esc(b.reason || "") + ' <span class="tsub">' + attOf(b).left + "명 남음</span></button>"; }).join("") + (miss.length > 6 ? '<span class="tsub">외 ' + (miss.length - 6) + "개</span>" : "") + "</div></div>" : "") + "</div>" : "";
    main.innerHTML = head + strip + '<div class="vw"></div>';
    $$("[data-oblk]", main).forEach(function (b) { b.addEventListener("click", function () { var q = new URLSearchParams(location.search); q.set("tab", "schedule"); q.delete("trn"); q.set("blk", b.getAttribute("data-oblk")); history.pushState(null, "", location.pathname + "?" + q.toString()); readUrl(); renderOverlay(); }); });
    $$("[data-q]", main).forEach(function (b) { b.addEventListener("click", function () { var kv = b.getAttribute("data-q").split("="); var q = new URLSearchParams(location.search); q.set(kv[0], kv[1]); if (kv[0] === "tab") { q.delete("blk"); q.delete("trn"); } history.pushState(null, "", location.pathname + "?" + q.toString()); readUrl(); render(); }); });
    var vw = $(".vw", main);
    if (tab === "apply") drawApply(vw); else drawSched(vw, cats, cat);
    renderOverlay();
  }
  function drawSched(vw, cats, cat) {
    var list = CL.blk.filter(function (b) { return inCenter(b) && (!cat || b.category === cat); });
    var byDay = {}; list.forEach(function (b) { (byDay[b.block_date] = byDay[b.block_date] || []).push(b); });
    var sel = st.q.get("blk");
    var slot = vw.parentNode && vw.parentNode.querySelector(".catslot");
    if (slot) { slot.innerHTML = '<div class="seg"><button class="' + (!cat ? "on" : "") + '" data-q="cat=">전체 ' + CL.blk.filter(inCenter).length + "</button>" +
      Object.keys(cats).sort().map(function (c) { var n = CL.blk.filter(function (b) { return inCenter(b) && b.category === c; }).length; return '<button class="' + (cat === c ? "on" : "") + '" data-q="cat=' + encodeURIComponent(c) + '">' + esc(c) + " " + n + "</button>"; }).join("") + "</div>";
      $$("[data-q]", slot).forEach(function (b) { b.addEventListener("click", function () { var v = decodeURIComponent(b.getAttribute("data-q").slice(4)); setQ("cat", v || null); drawSched(vw, cats, v); }); }); }
    vw.innerHTML = "" +
      (list.length ? Object.keys(byDay).sort().map(function (d) {
        return '<div class="card dayg"><div class="dgh"><b>' + esc(dayH(d)) + '</b><span class="tsub">' + byDay[d].length + "개</span></div><table class=\"fx ct\"><colgroup><col style=\"width:10%\"><col style=\"width:9%\"><col style=\"width:25%\"><col style=\"width:18%\"><col style=\"width:12%\"><col style=\"width:10%\"><col style=\"width:16%\"></colgroup>" + byDay[d].map(function (b) {
          var n = trnOfBlk(b).filter(function (t) { return !isCancel(t); }).length, live = blkStarted(b) && !blkEnded(b), cap = +b.capacity || 0, full = cap && n >= cap;
          return '<tr class="click' + (sel === String(b.id) ? " on" : "") + (live ? " lv" : "") + '" data-blk="' + esc(b.id) + (b.is_cupping ? '" data-cupgo="1' : "") + '"><td class="nw"><b>' + esc(b.start_time + "–" + b.end_time) + "</b>" + (live ? '<p class="cpb ks">진행 중</p>' : "") + '</td><td><span class="cat' + (b.is_cupping ? "" : " n") + '">' + esc(b.category || "-") + '</span></td><td><b class="b1x">' + esc(b.reason || "") + "</b>" + (b.is_cupping ? ' <span class="tg">커핑</span>' : "") + (b.series_id ? ' <span class="tg mu">반복</span>' : "") + '</td><td class="c2">' + esc(String(b.center || "").replace(" 센터", "") + " · " + (b.space_equip || "전체")) + "</td><td>" + (b.manager_name ? esc(b.manager_name) : '<span class="er2">정하지 않음</span>') + '</td><td class="c2">' + esc(batchText(b.target_batch)) + "</td><td>" + (+b.capacity === 0 ? '<span class="badge bl">오픈 예정</span>' : full ? '<span class="er2">정원 마감</span>' : "신청 <b>" + n + "</b>명" + (cap ? ' <span class="c3">· 정원 ' + cap + "명</span>" : "")) + (cap ? '<span class="mbar"><i style="width:' + Math.min(100, Math.round(n / cap * 100)) + "%" + (full ? ";background:var(--er)" : "") + '"></i></span>' : "") + "</td></tr>";
        }).join("") + "</table></div>";
      }).join("") : '<div class="card empty"><b>진행 예정인 스케줄이 없어요</b></div>');
    $$("[data-q]", vw).forEach(function (b) { b.addEventListener("click", function () { var v = decodeURIComponent(b.getAttribute("data-q").slice(4)); setQ("cat", v || null); drawSched(vw, cats, v); }); });
    $$("tr[data-blk]", vw).forEach(function (tr) { tr.addEventListener("click", function () { if (tr.getAttribute("data-cupgo")) return go("ops/center/cupping", { cup: tr.getAttribute("data-blk") }); setQ("blk", tr.getAttribute("data-blk")); }); });
  }
  function drawApply(vw) {
    var qtxt = (st.q.get("q") || "").toLowerCase(), sel = st.q.get("trn"), today = ymd(new Date());
    var list = CL.trn.filter(function (t) { var i = tInfo(t); if (!i || i.date < today) return false; if (CENTER[centerKey()] !== "전체" && i.center !== CENTER[centerKey()]) return false; return !qtxt || ((t.name || "") + " " + (t.phone || "") + " " + i.key).toLowerCase().indexOf(qtxt) > -1; })
      .sort(function (a, b) { var x = tInfo(a), y = tInfo(b); return (x.date + x.time).localeCompare(y.date + y.time); });
    var nth = function (t) { var k = tInfo(t).key; return CL.trn.filter(function (x) { var i = tInfo(x); return x.phone === t.phone && !isCancel(x) && i && i.key === k; }).length; };
    vw.innerHTML = '<div class="fb"><label class="inp">' + ICON.search + '<input data-f="q" placeholder="이름, 연락처, 수업 이름" value="' + esc(st.q.get("q") || "") + '"></label><span class="cnt">' + list.length + "건</span></div>" +
      '<div class="card"><table><tr><th style="width:190px">날짜 · 시간</th><th>수업 · 훈련</th><th>멤버</th><th style="width:120px">상태</th></tr>' +
      (list.length ? list.slice(0, 300).map(function (t) { var i = tInfo(t), n = nth(t);
        return '<tr class="click' + (sel === String(t.id) ? " on" : "") + '" data-trn="' + esc(t.id) + '"><td class="n">' + esc(md(i.date)) + '<br><span class="tsub">' + esc(i.time) + "</span></td><td>" + esc(i.key) + '<br><span class="tsub">' + esc(i.center + " · " + i.space) + '</span></td><td>' + nbH(t.name, t.batch) + (n >= 2 ? ' <span class="badge mu">' + n + "회차</span>" : "") + "</td><td>" + badgeOf(t.status === "접수완료" ? "접수완료" : t.status) + "</td></tr>";
      }).join("") : '<tr><td colspan="4" class="empty">조건에 맞는 신청이 없어요</td></tr>') + "</table></div>";
    var tm; var inp = $('[data-f="q"]', vw); inp.addEventListener("input", function () { clearTimeout(tm); tm = setTimeout(function () { var q = new URLSearchParams(location.search); if (inp.value.trim()) q.set("q", inp.value.trim()); else q.delete("q"); history.replaceState(null, "", location.pathname + "?" + q.toString()); readUrl(); drawApply(vw); var n = $('[data-f="q"]', vw); n.focus(); n.setSelectionRange(n.value.length, n.value.length); }, 250); });
    $$("tr[data-trn]", vw).forEach(function (tr) { tr.addEventListener("click", function () { setQ("trn", tr.getAttribute("data-trn")); }); });
  }
  function dmenu(items) { return '<div class="mwrap"><button class="btn lg weak menu-dots" data-pop="1" aria-label="더 보기">' + ICON.dots + '</button><div class="pop2 up" hidden>' + items.filter(Boolean).map(function (x) { return '<button ' + x[0] + (x[2] ? ' class="red"' : "") + ">" + x[1] + "</button>"; }).join("") + "</div></div>"; }
  function clsDrawer() {
    var bid = st.q.get("blk"), tid = st.q.get("trn");
    if (bid) {
      var b = CL.blk.concat(CL.past || []).filter(function (x) { return String(x.id) === bid; })[0]; if (!b) return null;
      var ts = trnOfBlk(b), live = ts.filter(function (t) { return !isCancel(t); }), att = blkStarted(b) && isAttBlk(b), A = attOf(b), cupB = b.is_cupping === true || b.is_cupping === "true";
      return { title: "스케줄 상세", close: "blk",
        body: '<div class="who"><b>' + esc(b.reason || "") + '</b><span class="badge bl">' + esc(b.category || "-") + "</span></div>" +
          '<dl class="kv"><dt>일시</dt><dd>' + esc(md(b.block_date) + " " + b.start_time + "–" + b.end_time) + "</dd><dt>센터 · 공간</dt><dd>" + esc((b.center || "") + " · " + (b.space_equip || "전체")) + "</dd><dt>진행 매니저</dt><dd>" + (b.manager_name ? esc(b.manager_name) : '<span class="tsub">정하지 않음</span>') + "</dd><dt>대상</dt><dd>" + esc(batchText(b.target_batch)) + "</dd><dt>정원</dt><dd>" + (b.capacity == null ? "제한 없음" : +b.capacity === 0 ? "오픈 예정" : b.capacity + "명") + "</dd>" + (b.is_cupping ? "<dt>커핑</dt><dd>커핑 세션으로 운영</dd>" : "") + "</dl>" +
          '<div class="rosh"><p class="sec">신청자 ' + live.length + "명" + (att ? ' <span class="tsub">· 출석 ' + A.came + " · 노쇼 " + (A.done - A.came) + (A.left ? " · 체크 전 " + A.left : "") + "</span>" : "") + "</p>" + (att && A.left ? '<button class="btn sm weak" data-attall="' + esc(b.id) + '">남은 ' + A.left + "명 모두 참석</button>" : "") + "</div>" +
          (cupB ? '<button class="cupgo" data-cupgo="' + esc(b.id) + '">' + ICON.chev + "<b>커핑 세션 열기</b><span class=\"tsub\">라인업 · 참가자 승인 · 진행 화면</span></button>" : "") +
          (ts.length ? ts.map(function (t) { var cx = isCancel(t), a = CL.att[t.id]; return '<div class="prow2' + (cx ? " cx" : "") + '"><div class="pl" data-trn="' + esc(t.id) + '"><b>' + esc(t.name || "") + '</b><span class="tsub">' + esc(t.batch || "-") + " · " + esc(fmt(t.created_at)) + (t.added_by ? " · 운영팀 추가" + (AP.admins[t.added_by] ? " " + esc(AP.admins[t.added_by]) : "") : "") + "</span></div>" +
            (cx ? badgeOf(t.status) : (att ? '<div class="attg"><button class="' + (a && a.state === "참석" ? "on ok" : "") + '" data-att="' + esc(t.id) + ':참석">참석</button><button class="' + (a && a.state === "노쇼" ? "on er" : "") + '" data-att="' + esc(t.id) + ':노쇼">노쇼</button></div>' : badgeOf(t.status)) + (blkEnded(b) ? "" : '<button class="lnk mu" data-tcx="' + esc(t.id) + '">운영팀 취소</button>')) + "</div>"; }).join("") : '<p class="tsub">아직 신청자가 없어요</p>'),
        foot: '<div class="row3">' + dmenu([['data-blkcopy="' + esc(b.id) + '"', "이 스케줄로 새로 만들기"], live.length ? ['data-act="csv"', "신청자 명단 내려받기"] : null, ['data-act="blkdel"', "스케줄 삭제", 1]]) + (b.category !== "센터 점검(차단)" && !(b.is_cupping === true || b.is_cupping === "true") ? '<button class="btn lg weak f1" data-act="blkedit">수정</button><button class="btn lg pri" data-act="rosteradd">명단에 멤버 추가</button>' : '<button class="btn lg pri" data-act="blkedit">수정</button>') + "</div>" };
    }
    if (tid) {
      var t = CL.trn.filter(function (x) { return String(x.id) === tid; })[0]; if (!t) return null; var i = tInfo(t) || {};
      var can2 = !isCancel(t);
      return { title: "신청 상세", close: "trn",
        body: '<div class="who">' + nbH(t.name, t.batch) + badgeOf(t.status) + "</div>" +
          '<dl class="kv"><dt>수업 · 훈련</dt><dd>' + esc(i.key || t.content || "") + "</dd><dt>일시</dt><dd>" + esc(md(i.date) + " " + (i.time || "")) + "</dd><dt>센터 · 공간</dt><dd>" + esc((i.center || "") + " · " + (i.space || "")) + "</dd><dt>연락처</dt><dd>" + esc(t.phone ? ph(t.phone) : "–") + "</dd><dt>신청한 시각</dt><dd>" + esc(fmt(t.created_at)) + "</dd>" + (t.cancel_reason ? "<dt>취소 사유</dt><dd>" + esc(t.cancel_reason) + "</dd>" : "") + "</dl>",
        foot: '<div class="row2"><button class="btn lg dweak" data-act="tcancel"' + (can2 ? "" : " disabled") + ">운영팀 취소</button></div>" +
          '<p class="why">' + ICON.info + (can2 ? "운영팀 취소는 당일 취소 횟수에 들어가지 않아요. 커핑 세션이면 참가자 명단에서도 함께 빠져요." : "이미 취소된 신청이에요.") + "</p>" };
    }
    return null;
  }
  function cancelTrn() {
    var t = CL.trn.filter(function (x) { return String(x.id) === st.q.get("trn"); })[0]; if (!t) return; var i = tInfo(t) || {};
    confirmBox("신청 운영팀 취소", "<p><b>" + esc(nb(t.name, t.batch)) + "</b> · " + esc(i.key || "") + "<br>" + esc(md(i.date) + " " + (i.time || "")) + '</p><p class="tsub" style="margin-top:8px">운영팀 취소는 당일 취소 횟수에 들어가지 않아요. 커핑 세션이면 참가자 명단에서도 함께 빠져요.</p>', "운영팀 취소", async function () {
      var u = await sb.from("trainings").update({ status: "운영팀 취소" }).eq("id", t.id);
      if (u.error) { toast("취소하지 못했어요. 다시 시도해 주세요"); return; }
      try { // 지금 관리자 페이지와 같은 방식으로 커핑 참가자에서 빼기
        var b = CL.blk.filter(function (x) { return x.block_date === i.date && (x.start_time + "~" + x.end_time) === i.time && x.center === i.center && blkKey(x) === i.key; })[0];
        if (b) { var s2 = await sb.from("cupping_sessions").select("id").eq("block_id", b.id).maybeSingle();
          if (s2.data) { var ps = await sb.from("cupping_participants").select("*, members(phone)").eq("session_id", s2.data.id); var dg = String(t.phone || "").replace(/\D/g, "");
            for (var k = 0; k < (ps.data || []).length; k++) { var p = ps.data[k], pp = p.member_id ? (p.members && p.members.phone) : p.guest_phone; if (String(pp || "").replace(/\D/g, "") === dg) await sb.from("cupping_participants").delete().eq("id", p.id); } } }
      } catch (e) {}
      toast("운영팀 취소로 처리했어요"); await loadCls(true); render();
    });
  }
  function csvBlk() {
    var b = CL.blk.filter(function (x) { return String(x.id) === st.q.get("blk"); })[0]; if (!b) return;
    var rows = [["이름", "기수", "연락처", "상태", "신청한 시각"]].concat(trnOfBlk(b).map(function (t) { return [t.name || "", t.batch || "", t.phone || "", t.status || "", fmt(t.created_at)]; }));
    var csv = "﻿" + rows.map(function (r) { return r.map(function (v) { return '"' + String(v).replace(/"/g, '""') + '"'; }).join(","); }).join("\n");
    var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" })); a.download = b.block_date + " " + (b.reason || "신청자") + " 명단.csv"; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  }

  /* ---------- 센터 › 생두 주문 ---------- */
  var OD = { list: [], loadedAt: 0, sel: {} };
  var PAY = ["주문 접수", "입금 대기", "입금 확인 중", "입금 확인", "품절", "주문 취소"], OFLOW = ["주문 접수", "입금 대기", "입금 확인 중", "입금 확인", "센터 도착"];
  function pDel(s) { if (!s) return null; var m = String(s).match(/(\d{1,2})[\/\-.월]\s*(\d{1,2})/), y = new Date().getFullYear(); if (m) return new Date(y, +m[1] - 1, +m[2]); var d = new Date(s); return isNaN(d) ? null : d; }
  function delKey(o) { var d = pDel(o.delivery_date); return d ? ymd(d) : "미정"; }
  function itemName(o) { var n = String(o.item_name || ""), m = n.match(/(.+) \[(?:희망:\s*)?(\d+)[\/.](\d+)\s*\((월|화|수|목|금|토|일)\).*?\]/); if (m) return m[1].trim(); var m2 = n.match(/(.+) \[(.*?)\]/); return m2 ? m2[1].trim() : n; }
  function ro(w) { var c = String(w).charCodeAt(String(w).length - 1) - 0xAC00; if (c < 0 || c > 11171) return w + "로"; var j = c % 28; return w + (j === 0 || j === 8 ? "로" : "으로"); }
  function won(v) { var n = Number(String(v || "").replace(/[^\d]/g, "")); return n ? n.toLocaleString("ko-KR") + "원" : "–"; }
  function expired(o) { var now = Date.now(), base = (o.updated_at ? new Date(o.updated_at) : pDel(o.delivery_date) || new Date(o.created_at)).getTime(), s = o.status || "주문 접수";
    if (["주문 접수", "입금 대기", "입금 확인 중", "입금 확인", "대기"].indexOf(s) > -1) return false; if (s === "주문 취소" || s === "품절") return now - base > 48 * 3600e3; if (s === "센터 도착") return now - base > 7 * 24 * 3600e3; return false; }
  function ordBadge(s) { s = s || "주문 접수"; var c = s === "센터 도착" ? "ok" : s === "입금 확인" ? "bl" : (s === "주문 취소" || s === "품절") ? "mu" : (s === "입금 대기" || s === "입금 확인 중") ? "wa" : "er"; return '<span class="st ' + c + '">' + esc(s) + "</span>"; }
  async function loadOrd(force) {
    if (!force && Date.now() - OD.loadedAt < 60000) return true;
    var r = await sb.from("orders").select("id,created_at,vendor,item_name,url,quantity,total_price,batch,name,phone,status,center,delivery_date,updated_at").gte("created_at", new Date(Date.now() - 120 * 864e5).toISOString()).order("created_at", { ascending: false }).limit(2000);
    if (r.error) return false; OD.list = r.data || []; OD.loadedAt = Date.now(); return true;
  }
  async function pageOrd(main) {
    if (!OD.loadedAt) main.innerHTML = '<div class="ph"><h1>생두 주문</h1><span class="sub">불러오는 중</span></div>';
    var ok = await loadOrd(false); if (st.page !== "ops/center/orders") return;
    if (!ok) { main.innerHTML = '<div class="ph"><h1>생두 주문</h1></div><div class="card empty"><b>불러오지 못했어요</b>새로고침해 주세요.</div>'; return; }
    drawOrd(main);
  }
  function ordRows() {
    var q = (st.q.get("q") || "").toLowerCase(), v = st.q.get("vendor") || "", only = st.q.get("only") === "new";
    return OD.list.filter(function (o) { return inCenter(o) && (!v || o.vendor === v) && (!q || [o.name, o.phone, o.vendor, o.item_name, o.center].join(" ").toLowerCase().indexOf(q) > -1) && (only ? (o.status || "주문 접수") === "주문 접수" : !expired(o)); });
  }
  var OPAY = ["입금 확인 중", "입금 대기", "주문 접수"];
  function oAmt(o) { return Number(String(o.total_price || "").replace(/[^\d]/g, "")) || 0; }
  function oAgo(o) { var d = Math.floor((Date.now() - new Date(o.created_at).getTime()) / 864e5); return d <= 0 ? "오늘" : d + "일 전"; }
  /* 생두 주문: 발주일 → 생두사 → 3단계(금액 입력 · 입금 확인 · 발주와 도착). 금액 저장은 관리자 페이지와 같이 '주문 접수'면 '입금 대기'로 바꾸고 invoice_logs에 남겨요 */
  OD.draft = OD.draft || {}; OD.ship = OD.ship || {}; OD.inv = OD.inv || {}; OD.arr = OD.arr || {}; OD.pay = OD.pay || null;
  var OST = ["주문 접수", "입금 대기", "입금 확인 중", "입금 확인", "센터 도착"], OCOL = ["#F04452", "#E08600", "#FFB54C", "#3376FB", "#32B06A"], OLAB = ["금액 입력 전", "입금 대기", "입금 확인 중", "입금 확인", "센터 도착"];
  function oSt(o) { return o.status || "주문 접수"; }
  function oLive(o) { return ["주문 취소", "품절"].indexOf(oSt(o)) < 0; }
  function oKg(o) { return parseFloat(String(o.quantity || "0").replace(/[^\d.]/g, "")) || 0; }
  function wonN(n) { return Number(n || 0).toLocaleString("ko-KR") + "원"; }
  function oVendors(L) { var m = {}; L.forEach(function (o) { var v = o.vendor || "생두사 미정"; (m[v] = m[v] || []).push(o); }); return m; }
  function oAgg(L) { var m = {}, k = []; L.forEach(function (o) { var n = itemName(o); if (!m[n]) { m[n] = { n: n, kg: 0, c: 0 }; k.push(n); } m[n].kg += oKg(o); m[n].c++; }); return k.map(function (x) { return m[x]; }); }
  function vStage(L) { if (L.some(function (o) { return oSt(o) === "주문 접수"; })) return 1; if (L.some(function (o) { return oSt(o) === "입금 대기" || oSt(o) === "입금 확인 중"; })) return 2; if (L.some(function (o) { return oSt(o) === "입금 확인"; })) return 3; return 4; }
  function vLabel(L) { var c = function (s) { return L.filter(function (o) { return oSt(o) === s; }).length; }, st0 = vStage(L);
    if (st0 === 1) { var left = c("주문 접수"); return [left === L.length ? "금액 입력 전" : "금액 " + left + "건 남음", left === L.length ? "var(--er)" : "var(--bl)"]; }
    if (st0 === 2) return c("입금 확인 중") ? ["입금 확인 " + c("입금 확인 중") + "건", "var(--wa)"] : ["입금 기다림 " + c("입금 대기") + "건", "#FFB54C"];
    if (st0 === 3) return ["도착 처리 " + c("입금 확인") + "건", "var(--bl)"];
    return ["도착 완료", "var(--ok)"]; }
  function oKeys() { var m = {}; OD.list.forEach(function (o) { if (inCenter(o)) (m[delKey(o)] = m[delKey(o)] || []).push(o); }); return m; }
  function drawOrd(main) {
    var KM = oKeys(), today = ymd(new Date()), keys = Object.keys(KM).sort();
    var active = keys.filter(function (k) { var L = KM[k].filter(oLive); return k === "미정" || (L.length && L.some(function (o) { return oSt(o) !== "센터 도착"; })) || k >= today; });
    var past = keys.filter(function (k) { return active.indexOf(k) < 0; }).reverse();
    var up = active.filter(function (k) { return k !== "미정" && k >= today; }), old = active.filter(function (k) { return k !== "미정" && k < today; }).reverse();
    active = up.concat(old).concat(active.indexOf("미정") > -1 ? ["미정"] : []); /* 다가오는 발주일 먼저, 그다음 도착 처리가 남은 지난 발주일(최근 순) */
    var dk = st.q.get("dk"); if (!dk || !KM[dk]) dk = up[0] || old[0] || active[0] || past[0] || "";
    var seg = function (val, label) { return '<button class="' + (centerKey() === val ? "on" : "") + '" data-oc="' + val + '">' + label + "</button>"; };
    var kLab = function (k) { return k === "미정" ? "발주일 미정" : dD(k) + " 발주"; };
    var tabs = active.concat(dk && active.indexOf(dk) < 0 && st.q.get("view") !== "past" ? [dk] : []);
    var head = '<div class="ph"><h1>생두 주문</h1><div class="btns"><div class="seg">' + seg("all", "전체 센터") + seg("mapo", "마포") + seg("gwangjin", "광진") + "</div></div></div>" +
      '<div class="seg2">' + tabs.map(function (k) { return '<button class="' + (k === dk && st.q.get("view") !== "past" ? "on" : "") + '" data-odk="' + esc(k) + '">' + esc(kLab(k)) + "<b>" + KM[k].filter(oLive).length + "</b></button>"; }).join("") + '<button class="' + (st.q.get("view") === "past" ? "on" : "") + '" data-ov="past">지난 발주</button></div>';
    if (st.q.get("view") === "past") {
      main.innerHTML = head + '<div class="card"><table class="fx"><colgroup><col style="width:200px"><col style="width:110px"><col><col style="width:150px"><col style="width:140px"></colgroup><tr><th>발주일</th><th class="r">주문</th><th style="padding-left:32px">생두사</th><th class="r">입금 합계</th><th>상태</th></tr>' +
        (past.length ? past.map(function (k) { var L = KM[k].filter(oLive), vs = Object.keys(oVendors(L)), sum = L.reduce(function (a, o) { return a + oAmt(o); }, 0), done = L.every(function (o) { return oSt(o) === "센터 도착"; }); return '<tr class="click" data-odk="' + esc(k) + '"><td><b>' + esc(kLab(k)) + '</b></td><td class="r">' + L.length + '건</td><td class="c2" style="padding-left:32px">' + esc(vs.join(", ")) + '</td><td class="r">' + wonN(sum) + '</td><td><span class="st ' + (done ? "ok" : "") + '">' + (done ? "도착 완료" : "진행 중") + "</span></td></tr>"; }).join("") : '<tr><td colspan="5" class="empty">지난 발주가 없어요</td></tr>') + "</table></div>";
      return ordBind(main, {});
    }
    var ALL = (KM[dk] || []), L = ALL.filter(oLive), off = ALL.length - L.length, VM = oVendors(L), vs = Object.keys(VM).sort(function (a, b) { return vStage(VM[a]) - vStage(VM[b]) || VM[b].length - VM[a].length; });
    if (!L.length) { main.innerHTML = head + '<div class="card empty"><b>이 발주일에 주문이 없어요</b>취소, 품절된 주문만 있어요.</div>'; return ordBind(main, {}); }
    var ven = st.q.get("ven"); if (!ven || !VM[ven]) ven = vs[0];
    var V = VM[ven], vst = vStage(V), stg = +(st.q.get("ostg") || 0) || Math.min(vst, 3);
    var cs = OST.map(function (s) { return L.filter(function (o) { return oSt(o) === s; }).length; });
    var todo = [cs[0] ? "금액 입력 " + cs[0] + "건" : "", cs[2] ? "입금 확인 " + cs[2] + "건" : "", cs[3] ? "도착 처리 " + cs[3] + "건" : ""].filter(Boolean);
    var sum = '<div class="card xsum"><div><p class="k">' + esc(dk === "미정" ? "발주일 미정" : dL(dk) + " 발주") + '</p><p class="h2x">주문 ' + L.length + "건 · 생두사 " + vs.length + '곳</p><p class="ks">' + (off ? "품절, 취소 " + off + "건 제외" : "&nbsp;") + "</p></div>" +
      '<div><div class="sbar">' + cs.map(function (n, i) { return n ? '<i style="flex:' + n + ";background:" + OCOL[i] + '"></i>' : ""; }).join("") + '</div><div class="leg">' + cs.map(function (n, i) { return "<span><i style=\"background:" + OCOL[i] + '"></i>' + OLAB[i] + "<b>" + n + "</b></span>"; }).join("") + "</div></div>" +
      '<div class="xtodo"><p class="k">지금 할 일</p><p class="b1x">' + esc(todo[0] || "다 처리했어요") + '</p><p class="ks">' + esc(todo.slice(1).join(" · ")) + "</p></div></div>";
    var vlist = '<div class="card ovln"><div class="ovh"><span>생두사</span><span>진행</span></div>' + vs.map(function (v) { var X = VM[v], lb = vLabel(X), p = X.reduce(function (a, o) { return a + OST.indexOf(oSt(o)); }, 0) / (4 * X.length); return '<button class="ovi' + (v === ven ? " on" : "") + '" data-oven="' + esc(v) + '"><span class="ovn"><b>' + esc(v) + "</b><em>" + X.length + '건</em></span><span class="opb"><i style="width:' + Math.round(p * 100) + '%"></i></span><span class="ovt"><i style="background:' + lb[1] + '"></i>' + esc(lb[0]) + "</span></button>"; }).join("") + "</div>";
    var agg = oAgg(V), n0 = V.filter(function (o) { return oSt(o) === "주문 접수"; }), n2 = V.filter(function (o) { return ["입금 대기", "입금 확인 중"].indexOf(oSt(o)) > -1; }), n3 = V.filter(function (o) { return oSt(o) === "입금 확인"; });
    var stepN = [n0.length, n2.length, n3.length], step = ["금액 입력", "입금 확인", "센터 도착"].map(function (t, i) { var done = vst > i + 1; return '<button class="osp' + (stg === i + 1 ? " on" : "") + (done ? " dn" : "") + '" data-ostg="' + (i + 1) + '"><span class="sn">' + (done ? ICON.check.replace('stroke="#fff"', 'stroke="#3376FB"') : i + 1) + "</span>" + t + (stepN[i] ? "<em>" + stepN[i] + "</em>" : "") + "</button>"; }).join('<i class="sline"></i>');
    var vk = dk + "|" + ven, ship = +(OD.ship[vk] || 0), share = n0.length && ship ? Math.round(ship / V.length) : 0, body = "", foot = "";
    if (stg === 1) {
      var draftN = 0, sumIn = 0; V.forEach(function (o) { var d = OD.draft[o.id]; if (d != null && d !== "") { draftN++; sumIn += +d; } else if (oSt(o) !== "주문 접수") sumIn += oAmt(o) - 0; });
      var newSum = n0.reduce(function (a, o) { var d = OD.draft[o.id]; return a + (d ? +d : 0); }, 0), inv = +(OD.inv[vk] || 0), shipIn = n0.some(function (o) { return OD.draft[o.id]; }) ? share * n0.filter(function (o) { return OD.draft[o.id]; }).length : 0;
      var saved = V.filter(function (o) { return oSt(o) !== "주문 접수"; }).reduce(function (a, o) { return a + oAmt(o); }, 0), tot = saved + newSum + shipIn, diff = inv - tot;
      body = '<div class="oship"><div class="osf"><p class="k">배송비</p><label class="fin"><input data-oship inputmode="numeric" value="' + (ship || "") + '" placeholder="0"><em>원</em></label><p class="ks">' + (!n0.length ? "금액을 다 넣었어요" : ship ? V.length + "명이 나눠서 1명당 <b>" + wonN(Math.round(ship / V.length)) + "</b>" : "넣으면 " + V.length + "명이 똑같이 나눠요") + "</p></div>" +
        '<div class="osf"><p class="k">명세서 총액</p><label class="fin"><input data-oinv inputmode="numeric" value="' + (inv || "") + '" placeholder="0"><em>원</em></label><p class="ks ' + (!inv ? "" : diff === 0 ? "okt" : "wat") + '">' + (!inv ? "넣으면 입력 합계와 맞춰 봐요" : diff === 0 ? "입력 합계와 맞아요" : diff > 0 ? "입력 합계보다 " + wonN(diff) + " 많아요" : "입력 합계보다 " + wonN(-diff) + " 적어요") + "</p></div>" +
        '<div class="osf calc"><p class="k">입력 합계</p><p><span>저장한 금액</span><b>' + wonN(saved) + "</b></p><p><span>새로 넣은 금액</span><b>" + wonN(newSum + shipIn) + '</b></p><p class="tt"><span>합계</span><b>' + wonN(tot) + "</b></p></div></div>" +
        '<table class="fx ot"><colgroup><col style="width:19%"><col style="width:9%"><col><col style="width:8%"><col style="width:19%"><col style="width:15%"></colgroup><tr><th>멤버</th><th>받는 곳</th><th>생두</th><th class="r">수량</th><th class="r">명세서 금액</th><th class="r">입금할 금액</th></tr>' +
        V.map(function (o) { var s0 = oSt(o) === "주문 접수", d = OD.draft[o.id], has = d != null && d !== "", fin = s0 ? (has ? +d + share : null) : (has ? +d : oAmt(o)); return '<tr class="click" data-ord="' + esc(o.id) + '"><td>' + nbH(o.name, o.batch) + '</td><td class="c2">' + esc(String(o.center || "미정").replace(" 센터", "")) + '</td><td class="c2">' + esc(itemName(o)) + '</td><td class="r">' + esc(o.quantity || "") + '</td><td class="r"><label class="fin' + (s0 ? "" : " sv") + '"><input data-oprice="' + esc(o.id) + '" inputmode="numeric" value="' + (has ? d : s0 ? "" : oAmt(o) || "") + '" placeholder="0"><em>원</em></label></td><td class="r">' + (fin != null && fin ? "<b>" + wonN(fin) + "</b>" + (s0 ? "" : '<div class="tsub">저장됨 · ' + esc(oSt(o)) + "</div>") : '<span class="c4">입력 전</span>') + "</td></tr>"; }).join("") + "</table>";
      foot = '<span class="c2">' + (n0.length ? "<b>" + n0.filter(function (o) { return !OD.draft[o.id]; }).length + "건</b> 남았어요. 금액을 저장하면 입금 대기로 바뀌어요" : "모두 저장했어요. 저장한 금액을 고치면 그 금액이 그대로 입금할 금액이 돼요") + '</span><button class="btn md pri" data-osave' + (draftN ? "" : " disabled") + ">" + (draftN ? draftN + "건 저장" : "저장") + "</button>";
    } else if (stg === 2) {
      var P = V.filter(function (o) { return ["입금 대기", "입금 확인 중", "입금 확인"].indexOf(oSt(o)) > -1; }).sort(function (a, b) { return ["입금 확인 중", "입금 대기", "입금 확인"].indexOf(oSt(a)) - ["입금 확인 중", "입금 대기", "입금 확인"].indexOf(oSt(b)); });
      if (!OD.pay || OD.pay.k !== vk) { OD.pay = { k: vk, s: {} }; P.forEach(function (o) { if (oSt(o) === "입금 확인 중") OD.pay.s[o.id] = 1; }); }
      var selP = P.filter(function (o) { return OD.pay.s[o.id] && oSt(o) !== "입금 확인"; });
      body = '<table class="fx ot"><colgroup><col style="width:56px"><col style="width:19%"><col style="width:9%"><col><col style="width:14%"><col style="width:22%"></colgroup><tr><th></th><th>멤버</th><th>받는 곳</th><th>주문</th><th class="r">입금할 금액</th><th style="padding-left:24px">상태</th></tr>' +
        (P.length ? P.map(function (o) { var s0 = oSt(o), can = s0 !== "입금 확인"; return '<tr class="click' + (can ? "" : " mut") + '" data-ord="' + esc(o.id) + '"><td>' + (can ? '<button class="ck' + (OD.pay.s[o.id] ? " on" : "") + '" data-opsel="' + esc(o.id) + '" aria-label="선택"></button>' : "") + "</td><td>" + nbH(o.name, o.batch) + '</td><td class="c2">' + esc(String(o.center || "미정").replace(" 센터", "")) + '</td><td class="c2">' + esc(itemName(o) + " " + (o.quantity || "")) + '</td><td class="r"><b>' + won(o.total_price) + '</b></td><td style="padding-left:24px">' + ordBadge(s0) + (s0 !== "입금 확인" ? '<span class="tsub" style="display:inline;margin-left:8px">' + esc(s0 === "입금 확인 중" ? ago(o.updated_at || o.created_at) : (o.updated_at ? ago(o.updated_at) + "부터" : "")) + "</span>" : "") + "</td></tr>"; }).join("") : '<tr><td colspan="6" class="empty">입금을 기다리는 주문이 없어요</td></tr>') + "</table>";
      foot = '<span class="c2">' + (selP.length ? "<b>" + selP.length + "건</b>을 골랐어요. 통장 입금 내역과 맞는지 보고 확인해 주세요" : "멤버가 입금했다고 누르면 여기에 먼저 올라와요") + '</span><button class="btn md pri" data-opaybulk' + (selP.length ? "" : " disabled") + ">" + (selP.length ? selP.length + "건 입금 확인" : "입금 확인") + "</button>";
    } else {
      var byC = {}, arrSel = n3.filter(function (o) { return OD.arr[o.id]; }); n3.forEach(function (o) { var c = o.center || "센터 미정"; (byC[c] = byC[c] || []).push(o); });
      body = '<div class="og1">' +
        '<div class="osf2"><p class="h3x">센터 도착 처리</p><p class="ks" style="margin-bottom:12px">생두가 센터에 오면 받은 것만 골라 처리해요</p>' +
        (n3.length ? Object.keys(byC).sort().map(function (c) { var X = byC[c], all = X.every(function (o) { return OD.arr[o.id]; }); return '<div class="ocg"><div class="ocgh"><button class="ck' + (all ? " on" : "") + '" data-oarrc="' + esc(c) + '" aria-label="' + esc(c) + ' 모두 선택"></button><b>' + esc(c) + "</b><em>" + X.length + "건</em></div>" + X.map(function (o) { return '<div class="ocr"><button class="ck' + (OD.arr[o.id] ? " on" : "") + '" data-oarr="' + esc(o.id) + '" aria-label="선택"></button>' + nbH(o.name, o.batch) + '<span class="c2">' + esc(itemName(o) + " " + (o.quantity || "")) + "</span></div>"; }).join("") + "</div>"; }).join("") : '<p class="empty" style="padding:24px 0">' + (V.some(function (o) { return oSt(o) === "센터 도착"; }) && !n3.length && !n0.length && !n2.length ? "모두 센터에 도착했어요" : "입금 확인된 주문이 없어요") + "</p>") + "</div></div>";
      foot = '<span class="c2">' + (arrSel.length ? "<b>" + arrSel.length + "건</b>을 골랐어요" : "도착한 주문을 골라 주세요") + '</span><button class="btn md pri" data-oarrgo' + (arrSel.length ? "" : " disabled") + ">" + (arrSel.length ? arrSel.length + "건 센터 도착 처리" : "센터 도착 처리") + "</button>";
    }
    var det = '<div class="card ovd"><div class="ovdh"><div><p class="h2x">' + esc(ven) + '</p><p class="ks">' + V.length + "건 · " + esc(agg.map(function (a) { return a.n + " " + a.kg + "kg"; }).join(" · ")) + '</p></div></div><div class="osteps">' + step + "</div>" + body + '<div class="ovdf">' + foot + "</div></div>";
    main.innerHTML = head + sum + '<div class="og">' + vlist + det + "</div>";
    ordBind(main, { V: V, vk: vk, n0: n0, share: share, n3: n3 });
  }
  function ordBind(main, X) {
    var re = function () { drawOrd(main); };
    $$("[data-oc]", main).forEach(function (b) { b.addEventListener("click", function () { setQ("center", b.getAttribute("data-oc") === "all" ? null : b.getAttribute("data-oc")); re(); }); });
    $$("[data-odk]", main).forEach(function (b) { b.addEventListener("click", function () { var q = new URLSearchParams(location.search); q.set("dk", b.getAttribute("data-odk")); ["view", "ven", "ostg", "ord"].forEach(function (k) { q.delete(k); }); history.pushState(null, "", location.pathname + "?" + q.toString()); readUrl(); re(); }); });
    $$("[data-ov]", main).forEach(function (b) { b.addEventListener("click", function () { setQ("view", "past"); re(); }); });
    $$("[data-oven]", main).forEach(function (b) { b.addEventListener("click", function () { var q = new URLSearchParams(location.search); q.set("ven", b.getAttribute("data-oven")); q.delete("ostg"); q.delete("ord"); history.pushState(null, "", location.pathname + "?" + q.toString()); readUrl(); re(); }); });
    $$("[data-ostg]", main).forEach(function (b) { b.addEventListener("click", function () { setQ("ostg", b.getAttribute("data-ostg")); re(); }); });
    var num = function (v) { return String(v || "").replace(/[^\d]/g, ""); };
    var sh = $("[data-oship]", main); if (sh) sh.addEventListener("change", function () { OD.ship[X.vk] = num(sh.value); re(); });
    var iv = $("[data-oinv]", main); if (iv) iv.addEventListener("change", function () { OD.inv[X.vk] = num(iv.value); re(); });
    $$("[data-oprice]", main).forEach(function (inp) { inp.addEventListener("click", function (e) { e.stopPropagation(); }); inp.addEventListener("change", function () { var id = inp.getAttribute("data-oprice"), v = num(inp.value), o = OD.list.filter(function (x) { return String(x.id) === id; })[0]; if (!o) return; if (oSt(o) !== "주문 접수" && +v === oAmt(o)) delete OD.draft[id]; else OD.draft[id] = v; re(); var nx = $$("[data-oprice]", $(".main")).filter(function (x) { return !x.value; })[0]; if (nx) nx.focus(); }); });
    var sv = $("[data-osave]", main); if (sv) sv.addEventListener("click", async function () {
      var L = X.V.filter(function (o) { var d = OD.draft[o.id]; return d != null && d !== ""; }); if (!L.length) return; sv.disabled = true;
      var fail = 0;
      for (var i = 0; i < L.length; i++) { var o = L[i], base0 = +OD.draft[o.id], s0 = oSt(o) === "주문 접수", tot = s0 ? base0 + X.share : base0, f = tot ? tot.toLocaleString("ko-KR") + "원" : "", old = o.total_price || "", upd = { total_price: f, updated_at: new Date().toISOString() }; if (tot && s0) upd.status = "입금 대기";
        var u = await sb.from("orders").update(upd).eq("id", o.id); if (u.error) { fail++; continue; }
        try { await sb.from("invoice_logs").insert([{ order_id: String(o.id), action: "price_changed", field_name: "total_price", old_value: old, new_value: f, performed_by: me.email || "unknown", target_member: o.name || "" }]); } catch (e) {}
        delete OD.draft[o.id]; }
      toast(fail ? (L.length - fail) + "건 저장했어요 · " + fail + "건은 저장하지 못했어요" : L.length + "건 저장했어요 · 입금 대기로 바꿨어요"); await loadOrd(true); re(); });
    $$("[data-opsel]", main).forEach(function (b) { b.addEventListener("click", function (e) { e.stopPropagation(); var id = b.getAttribute("data-opsel"); if (OD.pay.s[id]) delete OD.pay.s[id]; else OD.pay.s[id] = 1; re(); }); });
    var pb = $("[data-opaybulk]", main); if (pb) pb.addEventListener("click", function () { OD.sel = {}; X.V.forEach(function (o) { if (OD.pay && OD.pay.s[o.id] && oSt(o) !== "입금 확인") OD.sel[o.id] = 1; }); OD.pay = null; bulkOrd("입금 확인"); });
    $$("[data-oarr]", main).forEach(function (b) { b.addEventListener("click", function () { var id = b.getAttribute("data-oarr"); if (OD.arr[id]) delete OD.arr[id]; else OD.arr[id] = 1; re(); }); });
    $$("[data-oarrc]", main).forEach(function (b) { b.addEventListener("click", function () { var c = b.getAttribute("data-oarrc"), L = X.n3.filter(function (o) { return (o.center || "센터 미정") === c; }), all = L.every(function (o) { return OD.arr[o.id]; }); L.forEach(function (o) { if (all) delete OD.arr[o.id]; else OD.arr[o.id] = 1; }); re(); }); });
    var ag = $("[data-oarrgo]", main); if (ag) ag.addEventListener("click", function () { OD.sel = {}; X.n3.forEach(function (o) { if (OD.arr[o.id]) OD.sel[o.id] = 1; }); OD.arr = {}; bulkOrd("센터 도착"); });
    $$("tr[data-ord]", main).forEach(function (tr) { tr.addEventListener("click", function (e) { if (e.target.closest("input,button,label")) return; var q = new URLSearchParams(location.search); q.delete("panel"); q.set("ord", tr.getAttribute("data-ord")); history.pushState(null, "", location.pathname + "?" + q.toString()); readUrl(); renderOverlay(); }); });
    $$("tr[data-odk]", main).forEach(function (tr) { tr.addEventListener("click", function () { var q = new URLSearchParams(location.search); q.set("dk", tr.getAttribute("data-odk")); q.delete("view"); history.pushState(null, "", location.pathname + "?" + q.toString()); readUrl(); re(); }); });
    renderOverlay();
  }

  async function quickPaid(o, main) {
    var old = o.status || "주문 접수", u = await sb.from("orders").update({ status: "입금 확인", updated_at: new Date().toISOString() }).eq("id", o.id);
    if (u.error) return toast("바꾸지 못했어요. 다시 시도해 주세요");
    await logOrd([o], function () { return old; }, "입금 확인"); o.status = "입금 확인"; drawOrd(main);
    toastUndo(o.name + " 님 입금 확인했어요", async function () { var r = await sb.from("orders").update({ status: old, updated_at: new Date().toISOString() }).eq("id", o.id); if (r.error) return toast("되돌리지 못했어요. 주문 상세에서 바꿔 주세요"); await logOrd([o], function () { return "입금 확인"; }, old); o.status = old; toast("되돌렸어요"); if (st.page === "ops/center/orders") drawOrd($(".main")); });
  }
  function toastUndo(msg, fn) {
    $$(".toast").forEach(function (x) { x.remove(); });
    var t = document.createElement("div"); t.className = "toast tu"; t.innerHTML = "<span>" + esc(msg) + '</span><button type="button">되돌리기</button>'; root.appendChild(t);
    var tm = setTimeout(function () { t.remove(); }, 6000); $("button", t).addEventListener("click", function () { clearTimeout(tm); t.remove(); fn(); });
  }
  async function logOrd(list, oldOf, to) { try { await sb.from("invoice_logs").insert(list.map(function (o) { return { order_id: String(o.id), action: "status_changed", field_name: "status", old_value: oldOf(o), new_value: to, performed_by: me.email || "unknown", target_member: o.name || "" }; })); } catch (e) {} }
  function bulkOrd(to) {
    var L = OD.list.filter(function (o) { return OD.sel[o.id]; });
    var skip = 0; if (to === "센터 도착") { var ok2 = L.filter(function (o) { return o.status === "입금 확인"; }); skip = L.length - ok2.length; L = ok2; if (!L.length) { toast("입금 확인된 주문이 없어요"); return; } }
    confirmBox((to === "센터 도착" ? "센터 도착 처리 " : "선택한 주문 ") + L.length + "건", "<p>상태를 <b>" + esc(ro(to)) + "</b> 바꿀까요?</p>" + (skip ? '<p class="tsub">입금 확인 전이거나 이미 도착한 ' + skip + "건은 빼고 바꿔요.</p>" : ""), "바꾸기", async function () {
      var u = await sb.from("orders").update({ status: to, updated_at: new Date().toISOString() }).in("id", L.map(function (o) { return o.id; }));
      if (u.error) { toast("한 번에 바꾸지 못했어요. 다시 시도해 주세요"); return; }
      await logOrd(L, function (o) { return o.status || "주문 접수"; }, to); OD.sel = {}; toast(L.length + "건 상태를 " + ro(to) + " 바꿨어요"); await loadOrd(true); render();
    });
  }
  function setOrd(o, to) {
    var old = o.status || "주문 접수"; if (old === to) return;
    var back = ["입금 확인 중", "입금 확인", "센터 도착"].indexOf(old) > -1 && (to === "입금 대기" || to === "주문 접수");
    confirmBox("주문 상태 변경", (back ? '<p class="warnbox">지금 <b>' + esc(old) + "</b> 상태예요. <b>" + esc(to) + "</b> 상태로 되돌려요.</p>" : "") + "<p><b>" + esc(o.name || "") + "</b> · " + esc(itemName(o)) + "<br>" + esc(old) + " → <b>" + esc(to) + "</b></p>", "바꾸기", async function () {
      var u = await sb.from("orders").update({ status: to, updated_at: new Date().toISOString() }).eq("id", o.id);
      if (u.error) { toast("바꾸지 못했어요. 다시 시도해 주세요"); return; }
      await logOrd([o], function () { return old; }, to); toast("상태를 " + ro(to) + " 바꿨어요"); await loadOrd(true); render();
    });
  }
  function ordDrawer() {
    var p = st.q.get("panel") || "";
    if (p.indexOf("sum:") === 0) {
      var k = p.slice(4), L0 = ordRows().filter(function (o) { return delKey(o) === k && ["주문 취소", "품절"].indexOf(o.status) < 0; }), L = L0.filter(function (o) { return o.status === "입금 확인" || o.status === "센터 도착"; }), UP = L0.filter(function (o) { return OPAY.indexOf(o.status || "주문 접수") > -1; });
      var agg = {}; L.forEach(function (o) { var key = (o.vendor || "") + "||" + itemName(o); var a = agg[key] = agg[key] || { v: o.vendor || "", n: itemName(o), q: 0, w: 0, c: 0 }; a.q += parseFloat(String(o.quantity || "0").replace(/[^\d.]/g, "")) || 0; a.w += Number(String(o.total_price || "").replace(/[^\d]/g, "")) || 0; a.c++; });
      var list = Object.keys(agg).map(function (x) { return agg[x]; }).sort(function (a, b) { return (a.v + a.n).localeCompare(b.v + b.n); });
      var txt = list.map(function (a) { return "[" + a.v + "] " + a.n + " " + a.q + " (" + a.c + "명)"; }).join("\n");
      return { title: (k === "미정" ? "발주일 미정" : md(k)) + " 발주 요약", close: "panel",
        body: (list.length ? '<p class="tsub" style="margin-bottom:8px">입금 확인된 주문만 모았어요</p><table class="mini"><tr><th>생두사 · 상품</th><th>수량</th><th>주문</th><th style="text-align:right">금액</th></tr>' + list.map(function (a) { return "<tr><td>" + esc(a.n) + '<br><span class="tsub">' + esc(a.v) + "</span></td><td>" + a.q + "</td><td>" + a.c + '명</td><td style="text-align:right">' + a.w.toLocaleString("ko-KR") + "원</td></tr>"; }).join("") + "</table>" : '<p class="empty">입금 확인된 주문이 없어요</p>') + (UP.length ? '<p class="sec2">미입금 ' + UP.length + '건 <span class="tsub">요약에 안 들어가요</span></p>' + UP.map(function (o) { return '<div class="hrow"><div><b>' + esc(o.name || "") + '</b><span class="tsub">' + esc(itemName(o) + " · " + (o.quantity || "") + " · " + (o.status || "주문 접수")) + "</span></div></div>"; }).join("") : ""),
        foot: list.length ? '<div class="row2"><button class="btn lg weak" data-act="copysum" data-txt="' + esc(txt) + '">발주 요약 복사</button></div>' : "" };
    }
    var id = st.q.get("ord"); if (!id) return null; var o = OD.list.filter(function (x) { return String(x.id) === id; })[0]; if (!o) return null;
    var s = o.status || "주문 접수";
    return { title: "주문 상세", close: "ord",
      body: '<div class="who"><b>' + esc(o.name || "") + '</b><span class="tsub" style="font-size:14px;line-height:20px;letter-spacing:-.2px">' + esc(o.batch || "") + "</span>" + ((s === "주문 취소" || s === "품절") ? ordBadge(s) : "") + "</div>" +
        '<p class="sec2 fl2">상태<span class="tsub" style="font-size:12px;line-height:16px;letter-spacing:0">누르면 바뀌어요</span></p><div class="stp">' + OFLOW.map(function (x, k) { var cur = OFLOW.indexOf(s), dis = x === "센터 도착" ? !(s === "입금 확인" || s === "센터 도착") : (s === "센터 도착" && x !== "입금 확인"); return '<button class="' + (k === cur ? "cur" : cur > k ? "dn" : "") + '"' + (k === cur ? "" : ' data-pay="' + x + '"') + (dis && k !== cur ? " disabled" : "") + ">" + x + "</button>"; }).join("") + '</div><p class="tsub" style="font-size:12px;line-height:16px;letter-spacing:0;margin:8px 0 16px">센터 도착은 입금 확인 뒤에 바꿀 수 있어요.</p>' +
        '<dl class="kv"><dt>상품</dt><dd>' + esc(itemName(o)) + "</dd><dt>생두사</dt><dd>" + (o.url ? '<a href="' + esc(o.url) + '" target="_blank" rel="noopener">' + esc(o.vendor || "") + "</a>" : esc(o.vendor || "")) + "</dd><dt>수량 · 금액</dt><dd>" + esc(o.quantity || "") + " · " + won(o.total_price) + "</dd><dt>받는 센터</dt><dd>" + esc(o.center || "미지정") + "</dd><dt>발주일</dt><dd>" + esc(o.delivery_date ? md(delKey(o)) : "미정") + "</dd><dt>연락처</dt><dd>" + esc(o.phone ? ph(o.phone) : "–") + "</dd><dt>주문한 시각</dt><dd>" + esc(fmt(o.created_at)) + "</dd></dl>" +
        "", foot: (function () { var k = OFLOW.indexOf(s), nx = k > -1 && k < OFLOW.length - 1 ? OFLOW[k === 1 ? 3 : k + 1] : null; return '<div class="row3">' + dmenu([s !== "주문 취소" ? ['data-pay="주문 취소"', "주문 취소", 1] : null, s !== "품절" ? ['data-pay="품절"', "품절로 바꾸기"] : null]) + (nx ? '<button class="btn lg pri" data-pay="' + nx + '">' + nx + ((nx.charCodeAt(nx.length - 1) - 44032) % 28 ? "으로" : "로") + " 바꾸기</button>" : k < 0 ? '<button class="btn lg pri" data-pay="주문 접수">주문 접수로 되돌리기</button>' : "") + "</div>"; })() };
  }
  /* ---------- 센터 › 공지사항 ---------- */
  var NT = { list: [], loadedAt: 0 };
  async function loadNoti(force) { if (!force && Date.now() - NT.loadedAt < 60000) return true; var r = await Promise.all([sb.from("notices").select("id,created_at,updated_at,title,content,status,is_pinned,target_batch").order("created_at", { ascending: false }).limit(300), sb.from("notice_reads").select("notice_id,member_phone").limit(5000), sb.from("member_notifications").select("related_id").eq("related_type", "notice").limit(5000)]); if (r[0].error) return false; NT.list = r[0].data || []; NT.reads = r[1].error ? null : {}; if (NT.reads) (r[1].data || []).forEach(function (x) { (NT.reads[x.notice_id] = NT.reads[x.notice_id] || {})[dg(x.member_phone)] = 1; }); NT.sent = {}; (r[2].error ? [] : r[2].data || []).forEach(function (x) { NT.sent[x.related_id] = (NT.sent[x.related_id] || 0) + 1; }); NT.loadedAt = Date.now(); return true; }
  function notiTargets(tb) { var by = {}; MB.list.forEach(function (m) { if (["활동 중", "연장 활동 중", "단일권 이용"].indexOf(mStat(m)) < 0) return; if (tb && m.batch !== tb) return; var p = dg(m.phone); if (p) by[p] = m; }); return Object.keys(by).map(function (k) { return by[k]; }); }
  function activeBatches() { var b = {}; MB.list.forEach(function (m) { if (["활동 중", "연장 활동 중", "단일권 이용"].indexOf(mStat(m)) > -1 && m.batch) b[m.batch] = 1; }); return Object.keys(b).sort(function (a, c) { return bn(c) - bn(a); }); }
  async function pageNoti(main) {
    if (!NT.loadedAt) main.innerHTML = '<div class="ph"><h1>공지사항</h1><span class="sub">불러오는 중</span></div>';
    var ok = await loadNoti(false); try { await loadMem(false); } catch (e) {} if (st.page !== "ops/center/notices") return;
    if (!ok) { main.innerHTML = '<div class="ph"><h1>공지사항</h1></div><div class="card empty"><b>불러오지 못했어요</b>새로고침해 주세요.</div>'; return; }
    var L = NT.list.slice().sort(function (a, b) { return (b.is_pinned ? 1 : 0) - (a.is_pinned ? 1 : 0) || String(b.created_at).localeCompare(String(a.created_at)); }), live = L.filter(function (n) { return n.status === "발행"; }), hid = L.filter(function (n) { return n.status !== "발행"; });
    if (!st.q.get("noti") && (live[0] || hid[0])) { var q0 = new URLSearchParams(location.search); q0.set("noti", (live[0] || hid[0]).id); history.replaceState(null, "", location.pathname + "?" + q0.toString()); readUrl(); }
    var item = function (n) { var tg = notiTargets(n.target_batch).length, rd = NT.reads && NT.reads[n.id] ? Object.keys(NT.reads[n.id]).length : 0, on = st.q.get("noti") === String(n.id);
      return '<button class="nli' + (on ? " on" : "") + (n.status !== "발행" ? " hd" : "") + '" data-noti="' + n.id + '"><span class="nlt">' + (n.is_pinned ? '<span class="tg er">필독</span>' : "") + "<b>" + esc(n.title || "") + '</b></span><span class="nlm"><span>' + esc(dD(n.created_at) + " · " + (n.target_batch || "전체 멤버")) + "</span>" + (n.is_pinned && NT.reads ? "<em>" + rd + "명 읽음</em>" : n.status !== "발행" ? "<em>숨김</em>" : "") + "</span>" + (n.is_pinned && NT.reads && tg ? '<span class="opb"><i style="width:' + Math.round(rd / tg * 100) + '%"></i></span>' : "") + "</button>"; };
    main.innerHTML = '<div class="ph"><h1>공지사항</h1><span class="sub">발행 중 ' + live.length + "개" + (hid.length ? " · 숨긴 공지 " + hid.length + "개" : "") + '</span><div class="btns"><button class="btn md pri" data-act="nnew">공지 쓰기</button></div></div>' +
      '<div class="ng"><div class="card nlist">' + (live.length ? live.map(item).join("") : '<p class="empty">발행 중인 공지가 없어요</p>') + (hid.length ? '<button class="nhb" data-nhid="1">' + (NT.showHid ? "숨긴 공지 접기" : "숨긴 공지 " + hid.length + "개 보기") + "</button>" + (NT.showHid ? hid.map(item).join("") : "") : "") + '</div><div class="card ndet"></div></div>' +
      '<p class="tsub" style="margin-top:12px">필독 공지는 올릴 때 대상 멤버의 알림함에도 가요. 읽음은 멤버가 멤버 페이지에서 공지를 연 기록이에요.</p>';
    $$("[data-noti]", main).forEach(function (tr) { tr.addEventListener("click", function () { setQ("noti", tr.getAttribute("data-noti")); $$("[data-noti]", main).forEach(function (x) { x.classList.toggle("on", x === tr); }); }); });
    var hb = $("[data-nhid]", main); if (hb) hb.addEventListener("click", function () { NT.showHid = !NT.showHid; pageNoti(main); });
    renderOverlay();
  }
  function notiDrawer() {
    var n = NT.list.filter(function (x) { return String(x.id) === st.q.get("noti"); })[0]; if (!n) return null;
    var div = document.createElement("div"); div.innerHTML = n.content || ""; div.querySelectorAll("script,style,iframe").forEach(function (x) { x.remove(); });
    var tg = notiTargets(n.target_batch), rdm = NT.reads && NT.reads[n.id] || {}, unread = tg.filter(function (m) { return !rdm[dg(m.phone)]; });
    return { title: "공지 상세", close: "noti",
      body: '<div class="who"><b>' + esc(n.title || "") + "</b></div>" + '<dl class="kv"><dt>구분</dt><dd>' + (n.is_pinned ? "필독" : "일반") + "</dd><dt>대상</dt><dd>" + esc(n.target_batch || "전체 멤버") + " · " + tg.length + "명</dd><dt>상태</dt><dd>" + (n.status === "발행" ? '<span class="st ok">발행 중</span>' : '<span class="st">숨김</span>') + "</dd><dt>올린 날</dt><dd>" + esc(fmt(n.created_at)) + "</dd>" + (n.is_pinned ? "<dt>읽음</dt><dd>" + (NT.reads ? "읽음 " + (tg.length - unread.length) + "명 · 전체 " + tg.length + "명" : "기록 전") + "</dd><dt>알림 보냄</dt><dd>" + (NT.sent[String(n.id)] || 0) + "명</dd>" : "") + '</dl><div class="rich">' + div.innerHTML + "</div>" +
        (n.is_pinned && NT.reads && unread.length ? '<p class="sec2">아직 안 읽은 멤버 ' + unread.length + '명</p><div class="unr">' + unread.slice(0, 40).map(function (m) { return "<span>" + nbH(m.name, m.batch) + "</span>"; }).join("") + (unread.length > 40 ? '<span class="tsub">외 ' + (unread.length - 40) + "명</span>" : "") + "</div>" : ""),
      foot: '<div class="row3">' + dmenu([['data-act="ndel"', "공지 삭제", 1]]) + '<button class="btn lg weak f1" data-act="nvis">' + (n.status === "발행" ? "숨기기" : "다시 발행하기") + '</button><button class="btn lg pri f1" data-act="nedit">수정</button></div>' };
  }
  function notiEditor(n) {
    n = n || {}; var c = document.createElement("div"); c.className = "cmd"; var E = { tb: n.target_batch || "", pin: !!n.is_pinned, st: n.status || "발행" }, bs = activeBatches(); if (E.tb && bs.indexOf(E.tb) < 0) bs.unshift(E.tb);
    var sideTxt = function () { var t = notiTargets(E.tb).length; return E.pin ? (n.id && n.is_pinned ? "이미 보낸 필독 공지라 알림은 다시 보내지 않아요" : "올리면 대상 " + t + "명의 알림함에도 가요") : "일반 공지는 알림함으로 보내지 않아요 · 대상 " + t + "명"; };
    c.innerHTML = '<div class="box cf nedit"><h3>' + (n.id ? "공지 수정" : "새 공지") + '</h3><div class="ncols"><div class="cfb form">' +
      '<label>제목<input data-k="title" maxlength="120" value="' + esc(n.title || "") + '"></label>' +
      '<label>대상</label><div class="opts nt">' + ['<button class="chip' + (!E.tb ? " on" : "") + '" data-ntb="">전체 멤버</button>'].concat(bs.map(function (b) { return '<button class="chip' + (E.tb === b ? " on" : "") + '" data-ntb="' + esc(b) + '">' + esc(b) + "</button>"; })).join("") + "</div>" +
      '<div class="npin"><button class="sw' + (E.pin ? " on" : "") + '" data-npin="1" aria-label="필독"></button><div><b>필독으로 맨 위에 고정</b><p class="tsub" data-nsend>' + esc(sideTxt()) + "</p></div></div>" +
      '<div class="rtb"><button data-cmd="bold"><b>굵게</b></button><button data-cmd="insertUnorderedList">목록</button><button data-cmd="createLink">링크</button><span class="lnkin" hidden><input class="dinp" data-lnk placeholder="https://"><button data-lnkok="1">넣기</button></span></div><div class="redit" contenteditable="true">' + (n.content || "") + "</div>" +
      '</div><div class="npv"><p class="tsub">멤버 화면 미리보기</p><div class="npvc"><div class="npvh"><span class="pb" data-pvb>' + (E.pin ? "필독" : "공지") + '</span><b data-pvt>' + esc(n.title || "제목") + '</b></div><p class="tsub" data-pvd>' + esc(dD(new Date())) + '</p><div class="rich" data-pvc>' + (n.content || '<p class="tsub">본문을 쓰면 여기에 보여요</p>') + '</div></div></div></div>' +
      '<div class="row2"><button class="btn lg weak" data-x="no">닫기</button><button class="btn lg pri" data-x="ok">' + (n.id ? "저장" : E.pin ? "올리고 알림 보내기" : "올리기") + "</button></div></div>";
    root.appendChild(c);
    var pv = function () { $("[data-pvt]", c).textContent = $('[data-k="title"]', c).value || "제목"; $("[data-pvc]", c).innerHTML = $(".redit", c).innerHTML || '<p class="tsub">본문을 쓰면 여기에 보여요</p>'; $("[data-pvb]", c).textContent = E.pin ? "필독" : "공지"; $("[data-nsend]", c).textContent = sideTxt(); if (!n.id) $('[data-x="ok"]', c).textContent = E.pin ? "올리고 알림 보내기" : "올리기"; };
    c.addEventListener("input", pv);
    var sel = null; $$("[data-cmd]", c).forEach(function (b) { b.addEventListener("mousedown", function (e) { e.preventDefault(); var cmd = b.getAttribute("data-cmd"); if (cmd === "createLink") { var s0 = window.getSelection(); sel = s0.rangeCount ? s0.getRangeAt(0) : null; var li = $(".lnkin", c); li.hidden = false; $("[data-lnk]", c).focus(); } else { document.execCommand(cmd); pv(); } }); });
    c.addEventListener("click", async function (e) {
      if (e.target.closest("[data-lnkok]")) { var u = $("[data-lnk]", c).value.trim(); $(".lnkin", c).hidden = true; if (!u) return; if (!/^https?:\/\//.test(u)) u = "https://" + u; var s1 = window.getSelection(); if (sel) { s1.removeAllRanges(); s1.addRange(sel); } document.execCommand("createLink", false, u); pv(); return; }
      var tb = e.target.closest("[data-ntb]"); if (tb) { E.tb = tb.getAttribute("data-ntb"); $$("[data-ntb]", c).forEach(function (x) { x.classList.toggle("on", x === tb); }); pv(); return; }
      if (e.target.closest("[data-npin]")) { E.pin = !E.pin; $("[data-npin]", c).classList.toggle("on", E.pin); pv(); return; }
      var b = e.target.closest("[data-x]"); if (e.target === c || (b && b.getAttribute("data-x") === "no")) return c.remove(); if (!b) return;
      var payload = { title: $('[data-k="title"]', c).value.trim(), content: $(".redit", c).innerHTML, status: n.id ? (n.status || "발행") : "발행", is_pinned: E.pin, target_batch: E.tb || null };
      if (!payload.title) return toast("제목을 적어 주세요"); if (!$(".redit", c).innerText.trim()) return toast("내용을 적어 주세요");
      b.disabled = true; var r = n.id ? await sb.from("notices").update(payload).eq("id", n.id).select().single() : await sb.from("notices").insert([payload]).select().single();
      if (r.error) { b.disabled = false; return toast("저장하지 못했어요. 다시 시도해 주세요"); }
      var sent = 0, nid = (r.data && r.data.id) || n.id; if (E.pin && !(n.id && n.is_pinned) && nid) { var tg = notiTargets(E.tb), txt = $(".redit", c).innerText.trim().replace(/\s+/g, " ").slice(0, 120); if (tg.length) { var q = await sb.from("member_notifications").insert(tg.map(function (m) { return { member_phone: m.phone, member_name: m.name, title: "필독 공지 · " + payload.title, message: txt + (txt.length >= 120 ? "…" : "") + "\n\n멤버 페이지 공지사항에서 전체 내용을 볼 수 있어요.", related_type: "notice", related_id: String(nid) }; })); if (!q.error) sent = tg.length; } }
      c.remove(); toast(n.id ? "저장했어요" + (sent ? " · " + sent + "명에게 알림을 보냈어요" : "") : "공지를 올렸어요" + (sent ? " · " + sent + "명에게 알림을 보냈어요" : "")); await loadNoti(true); render();
    });
  }

  /* ---------- 멤버 › 멤버 리스트 ---------- */
  var MB = { list: [], cancels: {}, loadedAt: 0 };
  var MSTAT = ["활동 중 (전체)", "활동 중", "연장 활동 중", "단일권 이용", "활동 일시정지", "패널티 정지", "활동 종료"];
  var MOPT = [["1", "1개월 연장", "220,000원"], ["3", "3개월 연장", "550,000원"], ["6", "6개월 연장", "1,100,000원"], ["bonus", "보너스 1개월", "무료 제공"], ["day", "단일권 추가", "별도 안내"]];
  function dg(p) { return String(p || "").replace(/\D/g, ""); }
  function ph(p) { var d = dg(p); return d.length === 11 ? d.slice(0, 3) + "-" + d.slice(3, 7) + "-" + d.slice(7) : (p || "–"); }
  function mStat(m) { var t = new Date(); t.setHours(0, 0, 0, 0); var exp = true; if (m.end_date && m.end_date.length === 10) { var e = new Date(m.end_date); e.setHours(0, 0, 0, 0); if (e >= t) exp = false; } var s = m.status || "활동 중"; if (s === "패널티 정지" || s === "활동 일시정지") return s; return exp ? "활동 종료" : s; }
  function mBadge(s) { var c = s === "패널티 정지" ? "er" : s === "활동 일시정지" ? "wa" : s === "활동 종료" ? "mu" : "ok"; return '<span class="badge ' + c + '">' + esc(s) + "</span>"; }
  function bn(b) { return parseInt(String(b || "").replace(/[^0-9]/g, "") || 0, 10); }
  function dleft(d) { if (!d) return ""; var t = new Date(); t.setHours(0, 0, 0, 0); var e = new Date(d); e.setHours(0, 0, 0, 0); var n = Math.round((e - t) / 864e5); return n >= 0 ? "D-" + n : ""; }
  async function loadMem(force) {
    if (!force && Date.now() - MB.loadedAt < 60000) return true;
    var mon = ymd(new Date()).slice(0, 7);
    var r = await Promise.all([sb.from("members").select("*").order("created_at", { ascending: false }).limit(3000),
      sb.from("reservations").select("phone,res_date").eq("status", "당일 취소").gte("res_date", mon + "-01").limit(2000),
      sb.from("trainings").select("phone,content").eq("status", "당일 취소").gte("content", mon + "-01").limit(2000),
      sb.from("member_history").select("id,member_name,member_phone,action_detail,amount,created_at,pay_status").eq("pay_status", "pending").limit(1000),
      sb.from("member_history").select("member_phone,action_detail,created_at").like("action_detail", "연장 안내%").gte("created_at", new Date(Date.now() - 45 * 864e5).toISOString()).limit(1000)]);
    if (r[0].error) return false; MB.staff = (r[0].data || []).filter(function (m) { return isRole(m.batch); }); MB.list = (r[0].data || []).filter(function (m) { return !isRole(m.batch); }); MB.cancels = {};
    (r[1].data || []).concat((r[2].data || []).filter(function (t) { return String(t.content || "").indexOf(mon) === 0; })).forEach(function (x) { var k = dg(x.phone); if (k) MB.cancels[k] = (MB.cancels[k] || 0) + 1; });
    MB.pend = {}; ((r[3] && r[3].data) || []).forEach(function (h) { if (h.pay_status === "pending" && String(h.action_detail || "").indexOf("신규") < 0) MB.pend[dg(h.member_phone)] = h; });
    MB.notice = {}; ((r[4] && r[4].data) || []).forEach(function (h) { var k = dg(h.member_phone); if (String(h.action_detail || "").indexOf("연장 안내") === 0 && (!MB.notice[k] || MB.notice[k] < h.created_at)) MB.notice[k] = h.created_at; });
    MB.loadedAt = Date.now(); return true;
  }
  async function pageMem(main) {
    if (!MB.loadedAt) main.innerHTML = '<div class="ph"><h1>멤버 리스트</h1><span class="sub">불러오는 중</span></div>';
    var ok = await loadMem(false); if (st.page !== "ops/members") return;
    if (!ok) { main.innerHTML = '<div class="ph"><h1>멤버 리스트</h1></div><div class="card empty"><b>불러오지 못했어요</b>새로고침해 주세요.</div>'; return; }
    drawMem(main); if (st.q.get("member")) renderOverlay();
  }


  var MD = { id: null, hist: null, act: null, app: null };
  async function loadMemDetail(m) {
    if (MD.id === m.id && MD.hist) return; MD = { id: m.id, hist: null, act: null, app: null };
    var p = m.phone, l4 = dg(p).slice(-4);
    var r = await Promise.all([sb.from("member_history").select("*").in("member_phone", vars(p)).order("created_at", { ascending: false }),
      sb.from("reservations").select("id,res_date,res_time,space_equip,center,status").ilike("phone", "%" + l4).order("res_date", { ascending: false }).limit(200),
      sb.from("trainings").select("id,content,status,created_at,phone").ilike("phone", "%" + l4).order("created_at", { ascending: false }).limit(200),
      sb.from("applications").select("created_at,desired_batch,desired_center,interest_area,acquisition_channel,status,join_status,counselor_name,survey_job,survey_goal,survey_curious,survey_expectations,admin_memo,phone").ilike("phone", "%" + l4).order("created_at", { ascending: false }).limit(10)]);
    if (MD.id !== m.id) return;
    var same = function (x) { return dg(x.phone) === dg(p); };
    MD.hist = r[0].data || []; MD.act = { res: (r[1].data || []).filter(same), trn: (r[2].data || []).filter(same) }; MD.app = (r[3].data || []).filter(same);
    renderOverlay();
  }
  function memByPhone(p) { var d = dg(p); return d ? MB.list.filter(function (m) { return dg(m.phone) === d; })[0] : null; }
  function curMember() { return MB.list.filter(function (x) { return String(x.id) === st.q.get("member"); })[0]; }
  function memDrawerOld() {
    var m = MB.list.filter(function (x) { return String(x.id) === st.q.get("member"); })[0]; if (!m) return null;
    if (MD.id !== m.id || !MD.hist) loadMemDetail(m);
    var tab = st.q.get("mtab") || "manage", s = mStat(m), cc = MB.cancels[dg(m.phone)] || 0;
    var tabs = [["manage", "관리"], ["coach", "코칭"], ["pay", "결제 · 연장"], ["act", "이용 기록"], ["consult", "상담"]];
    var body = '<div class="who">' + nbH(m.name, m.batch) + mBadge(s) + "</div>" +
      '<dl class="kv wide"><dt>연락처</dt><dd>' + esc(ph(m.phone)) + "</dd><dt>활동 종료일</dt><dd>" + esc(m.end_date ? dD(m.end_date) : "미설정") + " " + (s !== "활동 종료" ? '<span class="tsub">' + dleft(m.end_date) + "</span>" : "") + "</dd><dt>이번 달 당일 취소</dt><dd>" + cc + "회</dd></dl>" +
      '<div class="dtabs">' + tabs.map(function (t) { return '<button class="' + (t[0] === tab ? "on" : "") + '" data-mtab="' + t[0] + '">' + t[1] + "</button>"; }).join("") + "</div>";
    if (tab === "manage") {
      body += '<p class="sec2">연장</p><div class="opts">' + MOPT.map(function (o) { return '<button class="opt" data-mopt="' + o[0] + '">' + o[1] + "</button>"; }).join("") + "</div>" +
        '<p class="sec2">상태</p><div class="opts"><button class="opt" data-mopt="pause"' + (m.status === "활동 일시정지" ? " disabled" : "") + '>활동 일시정지</button><button class="opt" data-mopt="resume"' + (m.status !== "활동 일시정지" ? " disabled" : "") + '>활동 재개</button><button class="opt" data-mopt="release">' + (m.status === "패널티 정지" ? "패널티 해제" : "패널티 적용") + "</button></div>" +
        '<p class="sec2">활동 종료일 직접 바꾸기</p><div class="opts"><input type="date" class="dinp" data-mdate value="' + esc(m.end_date || "") + '"><button class="btn md weak" data-mopt="date">적용</button></div>' +
        '<p class="tsub" style="margin-top:12px">연장은 활동 중이면 지금 종료일에 이어서, 종료됐으면 오늘부터 늘어나요. 일시정지하면 남은 기간을 기록해 두고, 재개하면 그만큼 다시 늘려요.</p>';
    } else if (tab === "coach") body += coachTab(m);
    else if (!MD.hist) body += '<p class="empty">불러오는 중</p>';
    else if (tab === "pay") { var tot = 0, pend = 0; MD.hist.forEach(function (h) { if (h.pay_status === "pending") pend++; else tot += amtN(h.amount); });
      body += '<div class="kv2"><div><p class="tsub">총 결제</p><b>' + (tot ? won(tot) : "–") + '</b></div><div><p class="tsub">결제 확인 전</p><b class="' + (pend ? "dn" : "") + '">' + pend + "건</b></div></div>" +
        (MD.hist.length ? MD.hist.map(function (h) { if (isPayRow(h)) { var cf = h.pay_status === "confirmed", how = h.pay_method === "기타" ? "기타: " + (h.pay_memo || "") : (h.pay_method || "");
          return '<div class="hrow"><div><b>' + esc(payTitle(h)) + ' <span class="badge ' + (cf ? "ok" : "er") + '">' + (cf ? "결제 확인" : "확인 전") + '</span></b><span class="tsub">' + esc(cf ? ["결제일 " + (h.paid_at ? dD(String(h.paid_at).slice(0, 10)) : "–"), how, h.confirmed_by ? "확인 " + (AP.admins[h.confirmed_by] || "") : ""].filter(Boolean).join(" · ") : "가입 완료 " + fmt(h.created_at)) + " · " + esc(h.amount || "-") + '</span></div><button class="btn sm ' + (cf ? "weak" : "pri") + '" data-hpay="' + esc(h.id) + '">' + (cf ? "수정" : "결제 확인") + '</button><button class="lnk mu" data-hdel="' + esc(h.id) + '">삭제</button></div>'; }
          return '<div class="hrow"><div><b>' + esc(h.action_detail || "") + '</b><span class="tsub">' + esc(fmt(h.created_at)) + " · " + esc(h.amount || "-") + '</span></div><button class="lnk mu" data-hdel="' + esc(h.id) + '">삭제</button></div>'; }).join("") + '<p class="tsub" style="margin-top:12px">연장 기록을 지우면 늘어난 종료일도 원래대로 돌아가요. 총 결제는 확인 전 결제를 빼고 더해요.</p>' : '<p class="empty">결제 · 연장 기록이 없어요</p>'); }
    else if (tab === "act") { var res = MD.act.res.filter(function (r) { return !isCancel(r); }), tr = MD.act.trn.filter(function (t) { return !isCancel(t); });
      body += '<div class="kv2"><div><p class="tsub">센터 예약</p><b>' + res.length + '회</b></div><div><p class="tsub">수업 · 훈련</p><b>' + tr.length + "회</b></div></div>" +
        '<p class="sec2">최근 예약</p>' + (res.slice(0, 8).map(function (r) { return '<div class="hrow"><div><b>' + esc(md(r.res_date)) + " " + esc(String(r.res_time || "").replace(/\s+/g, "")) + '</b><span class="tsub">' + esc((r.center || "") + " · " + (r.space_equip || "")) + "</span></div></div>"; }).join("") || '<p class="tsub">없어요</p>') +
        '<p class="sec2">최근 수업 · 훈련</p>' + (tr.slice(0, 8).map(function (t) { var i = tInfo(t) || {}; return '<div class="hrow"><div><b>' + esc(i.key || t.content || "") + '</b><span class="tsub">' + esc(md(i.date) + " " + (i.time || "")) + "</span></div></div>"; }).join("") || '<p class="tsub">없어요</p>'); }
    else if (tab === "consult") body += MD.app.length ? MD.app.map(function (a) { return '<div class="hrow col"><b>' + esc((a.desired_batch || "") + " 신청 · " + String(a.created_at || "").slice(0, 10)) + '</b><dl class="kv sm"><dt>진행</dt><dd>' + esc((a.status || "-") + (a.join_status ? " · " + a.join_status : "")) + "</dd><dt>희망 센터</dt><dd>" + esc(a.desired_center || "-") + "</dd><dt>관심 분야</dt><dd>" + esc(a.interest_area || "-") + "</dd><dt>알게 된 경로</dt><dd>" + esc(a.acquisition_channel || "-") + "</dd><dt>하는 일</dt><dd>" + esc(a.survey_job || "-") + "</dd><dt>목표</dt><dd>" + esc(a.survey_goal || "-") + "</dd><dt>상담 담당</dt><dd>" + esc(a.counselor_name || "-") + "</dd>" + (a.admin_memo ? "<dt>메모</dt><dd>" + esc(a.admin_memo) + "</dd>" : "") + "</dl></div>"; }).join("") : '<p class="empty">상담 · 설문 기록이 없어요</p>';
    return { title: "멤버 상세", close: "member", body: body };
  }
  function addMx(d, n) { var o = d.getDate(), eom = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate() === o; d.setDate(1); d.setMonth(d.getMonth() + n); var last = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate(); d.setDate(eom ? last : Math.min(o, last)); } // 관리자 49: 말일이면 연장 후에도 말일
  function addM(d, n) { var o = d.getDate(); d.setMonth(d.getMonth() + n); if (d.getDate() !== o) d.setDate(0); }
  function f8(d) { return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  async function histAdd(m, detail, amount) { try { await sb.from("member_history").insert([{ member_name: m.name || "", member_phone: m.phone || "", action_detail: detail, amount: amount || "-", performed_by: me.email || "unknown" }]); } catch (e) {} }
  async function memOpt(opt) {
    var m = MB.list.filter(function (x) { return String(x.id) === st.q.get("member"); })[0]; if (!m) return;
    var t = new Date(); t.setHours(0, 0, 0, 0); var base = new Date(t), cur = m.end_date && m.end_date.length === 10 ? new Date(m.end_date) : null; if (cur) cur.setHours(0, 0, 0, 0);
    var active = cur && cur >= t; if (active) base = new Date(cur);
    var title = nb(m.name, m.batch || "기수 미정"), done = async function (msg) { toast(msg); MD.hist = null; await loadMem(true); render(); };
    if (opt === "release") { var ns = m.status === "패널티 정지" ? "활동 중" : "패널티 정지";
      return confirmBox(title, "<p>상태를 <b>" + esc(ns) + "</b>(으)로 바꿀까요?</p>".replace("(으)로", ns === "활동 중" ? "으로" : "로"), "바꾸기", async function () { var u = await sb.from("members").update({ status: ns }).eq("id", m.id); if (u.error) return toast("바꾸지 못했어요. 다시 시도해 주세요"); await histAdd(m, (ns === "패널티 정지" ? "패널티 적용" : "패널티 해제") + " (→ " + ns + ")"); done(ns === "패널티 정지" ? "패널티를 적용했어요" : "패널티를 해제했어요"); }); }
    if (opt === "pause") { var remain = cur ? Math.max(0, Math.round((cur - t) / 864e5)) : 0;
      return confirmBox(title, "<p>활동을 <b>일시정지</b>할까요?</p><p class=\"tsub\">남은 기간 " + remain + "일을 기록해 두고, 재개하면 그만큼 다시 늘려요.</p>", "일시정지", async function () { var u = await sb.from("members").update({ status: "활동 일시정지" }).eq("id", m.id); if (u.error) return toast("바꾸지 못했어요. 다시 시도해 주세요"); await histAdd(m, "활동 일시정지 시작 (잔여 " + remain + "일 · 종료일 " + (m.end_date || "미설정") + ")"); done("활동을 일시정지했어요 · 남은 기간 " + remain + "일"); }); }
    if (opt === "resume") { // 지금 관리자 페이지와 같은 계산: 마지막 재개 이후 첫 정지 기록의 잔여일수로 복원
      var vs = [m.phone, dg(m.phone)].filter(Boolean);
      var ps = await sb.from("member_history").select("action_detail,created_at").in("member_phone", vs).like("action_detail", "활동 일시정지 시작%").order("created_at", { ascending: false }).limit(20);
      var rs = await sb.from("member_history").select("created_at").in("member_phone", vs).like("action_detail", "활동 재개%").order("created_at", { ascending: false }).limit(1);
      var last = rs.data && rs.data[0] ? new Date(rs.data[0].created_at) : null, open = (ps.data || []).filter(function (p) { return !last || new Date(p.created_at) > last; });
      var info = null; if (open.length) { var first = open[open.length - 1], mm = String(first.action_detail || "").match(/잔여\s*(\d+)\s*일/), pd = new Date(first.created_at); pd.setHours(0, 0, 0, 0); info = { pd: pd, remain: mm ? +mm[1] : null }; }
      var newEnd = m.end_date || "", pdays = 0, rem = null;
      if (info) { pdays = Math.max(0, Math.floor((t - info.pd) / 864e5)); var ne; if (info.remain != null) { rem = info.remain; ne = new Date(t); ne.setDate(ne.getDate() + rem); } else { ne = new Date(cur || t); ne.setDate(ne.getDate() + pdays); rem = Math.max(0, Math.round((ne - t) / 864e5)); } newEnd = f8(ne); }
      return confirmBox(title, info ? "<p>활동을 <b>재개</b>할까요?</p><p class=\"tsub\">정지 시작 " + f8(info.pd) + " · 정지 " + pdays + "일 · 남은 기간 " + rem + "일<br>종료일 " + esc(m.end_date || "미설정") + " → <b>" + newEnd + "</b></p>" : "<p>일시정지 기록을 찾지 못했어요.</p><p class=\"tsub\">종료일은 그대로 두고 상태만 연장 활동 중으로 바꿔요. 필요하면 종료일을 직접 바꿔 주세요.</p>", "재개", async function () {
        var upd = info ? { status: "연장 활동 중", end_date: newEnd } : { status: "연장 활동 중" }; var u = await sb.from("members").update(upd).eq("id", m.id); if (u.error) return toast("바꾸지 못했어요. 다시 시도해 주세요");
        await histAdd(m, info ? "활동 재개 (정지 " + pdays + "일 · 잔여 " + rem + "일 → 종료일 " + newEnd + ")" : "활동 재개 (정지 기록 없음 · 종료일 유지)"); done("활동을 재개했어요"); }); }
    if (opt === "date") { var v = ($("[data-mdate]") || {}).value; if (!v) return toast("날짜를 골라 주세요");
      return confirmBox(title, "<p>활동 종료일을 <b>" + esc(v) + "</b>(으)로 바꿀까요?</p>".replace("(으)로", "로"), "바꾸기", async function () { var u = await sb.from("members").update({ end_date: v }).eq("id", m.id); if (u.error) return toast("날짜를 바꾸지 못했어요. 다시 시도해 주세요"); await histAdd(m, "종료일 수동 변경 (" + (m.end_date || "미설정") + " → " + v + ")"); done("종료일을 바꿨어요"); }); }
    var o = MOPT.filter(function (x) { return x[0] === opt; })[0]; if (!o) return; var nd = new Date(base), ts = "연장 활동 중";
    if (opt === "1" || opt === "bonus") addMx(nd, 1); else if (opt === "3") addMx(nd, 3); else if (opt === "6") addMx(nd, 6); else if (opt === "day") { nd.setDate(nd.getDate() + 1); ts = "단일권 이용"; }
    confirmBox(title, "<p>" + (active ? "이어서 " : "오늘부터 ") + "<b>" + esc(o[1]) + "</b>을 적용할까요?</p><p class=\"tsub\">종료일 " + esc(m.end_date || "미설정") + " → <b>" + f8(nd) + "</b> · " + esc(o[2]) + "</p>", "적용", async function () {
      var u = await sb.from("members").update({ status: ts, end_date: f8(nd) }).eq("id", m.id); if (u.error) return toast("바꾸지 못했어요. 다시 시도해 주세요"); await histAdd(m, o[1], o[2]); done(o[1] + "을 적용했어요"); });
  }
  function histDel(hid) {
    var m = MB.list.filter(function (x) { return String(x.id) === st.q.get("member"); })[0], h = (MD.hist || []).filter(function (x) { return String(x.id) === hid; })[0]; if (!m || !h) return;
    confirmBox("기록 삭제", "<p><b>" + esc(h.action_detail || "") + "</b></p><p class=\"tsub\">삭제하면 이 기록으로 늘어난 종료일이 원래대로 돌아가요.</p>", "삭제", async function () {
      var r = await sb.from("member_history").delete().eq("id", h.id); if (r.error) return toast("삭제하지 못했어요. 다시 시도해 주세요");
      var a = String(h.action_detail || ""); if (m.end_date) { var d = new Date(m.end_date), ch = true; if (/1개월 연장|보너스 1개월/.test(a)) addM(d, -1); else if (/3개월 연장/.test(a)) addM(d, -3); else if (/6개월 연장/.test(a)) addM(d, -6); else if (/당일권 추가|단일권 추가/.test(a)) d.setDate(d.getDate() - 1); else ch = false;
        if (ch) { var upd = { end_date: f8(d) }; if (m.status === "연장 활동 중" || m.status === "단일권 이용") { var rest = await sb.from("member_history").select("action_detail").eq("member_phone", m.phone); if (!(rest.data || []).some(function (x) { return /연장|보너스|당일권|단일권/.test(String(x.action_detail || "")); })) upd.status = "활동 중"; } await sb.from("members").update(upd).eq("id", m.id); } }
      toast("기록을 지우고 종료일을 원래대로 돌렸어요"); MD.hist = null; await loadMem(true); render();
    });
  }
  var MTAB = [["act", "활동 중"], ["soon", "2주 안에 종료"], ["pause", "일시정지"], ["pen", "패널티 정지"], ["end", "활동 종료"], ["all", "전체"]];
  function mGroup(m, k) { var s = mStat(m), d = dleft(m.end_date); if (k === "all") return true; if (k === "act") return ["활동 중", "연장 활동 중", "단일권 이용"].indexOf(s) > -1; if (k === "soon") return s !== "활동 종료" && s !== "활동 일시정지" && d && +d.slice(2) <= 14; if (k === "pay") return !!(MB.pend && MB.pend[dg(m.phone)]); if (k === "pause") return s === "활동 일시정지"; if (k === "pen") return s === "패널티 정지"; return s === "활동 종료"; }
  function mDot(s) { var c = s === "패널티 정지" ? "er" : s === "활동 일시정지" ? "wa" : s === "활동 종료" ? "" : s === "단일권 이용" ? "bl" : "ok"; return '<span class="st ' + c + '">' + esc(s) + "</span>"; }
  function memRows() {
    var q = (st.q.get("q") || "").toLowerCase(), g = st.q.get("mt") || "act", b = st.q.get("batch") || "";
    return MB.list.filter(function (m) { return (!b || m.batch === b) && (q ? [m.batch, m.name, m.phone, dg(m.phone)].join(" ").toLowerCase().indexOf(q) > -1 : mGroup(m, g)); })
      .sort(function (a, b2) { var td = function (m) { var d = dg(m.phone); return (MB.pend && MB.pend[d]) || (mGroup(m, "soon") && !(MB.notice && MB.notice[d])) ? 1 : 0; }, t = td(b2) - td(a); if (t) return t; if (g === "soon") return String(a.end_date).localeCompare(String(b2.end_date)); return bn(b2.batch) - bn(a.batch) || String(a.name || "").localeCompare(String(b2.name || "")); });
  }
  function memGo(id, tab) { var q = new URLSearchParams(location.search); if (id) { q.set("member", id); if (tab) q.set("mtab", tab); else q.delete("mtab"); } else { q.delete("member"); q.delete("mtab"); } history.pushState(null, "", location.pathname + "?" + q.toString()); readUrl(); render(); }
  function drawMem(main) {
    var rows = memRows(), page = Math.max(1, +(st.q.get("p") || 1)), per = 30, pages = Math.max(1, Math.ceil(rows.length / per)); if (page > pages) page = pages;
    var g = st.q.get("mt") || "act", batches = {}; MB.list.forEach(function (m) { if (m.batch) batches[m.batch] = 1; });
    var gc = function (k) { return MB.list.filter(function (m) { return mGroup(m, k); }).length; }, ext = MB.list.filter(function (m) { return mGroup(m, "act") && mStat(m) === "연장 활동 중"; }).length, one = MB.list.filter(function (m) { return mGroup(m, "act") && mStat(m) === "단일권 이용"; }).length;
    var tb = function (k, label, hot) { var n = gc(k); return '<button class="' + (g === k && !st.q.get("q") ? "on" : "") + (n ? (hot ? " hot" : "") : " z") + '" data-mt="' + (g === k ? "act" : k) + '"><span>' + label + "</span><b>" + n + "</b></button>"; };
    main.innerHTML = '<div class="ph"><h1>멤버 리스트</h1><span class="sub">활동 중 ' + gc("act") + "명 · 연장 " + ext + " · 단일권 " + one + '</span><div class="btns" style="position:relative"><button class="btn md weak menu-dots" data-mmenu="1">' + ICON.dots + "</button></div></div>" +
      '<div class="tdbar">' + tb("soon", "2주 안에 종료", 1) + tb("pay", "연장 결제 확인 전", 1) + tb("pause", "일시정지") + tb("pen", "패널티 정지") + "</div>" +
      '<div class="fb"><label class="inp">' + ICON.search + '<input data-f="q" placeholder="이름, 연락처, 기수" value="' + esc(st.q.get("q") || "") + '"></label><select class="sel" data-f="mt">' + MTAB.map(function (t) { return '<option value="' + t[0] + '"' + (t[0] === g ? " selected" : "") + ">" + (t[0] === "act" ? "활동 중 (전체)" : t[1]) + "</option>"; }).join("") + '</select><select class="sel" data-f="batch"><option value="">전체 기수</option>' + Object.keys(batches).sort(function (a, b) { return bn(b) - bn(a); }).map(function (x) { return "<option" + (x === st.q.get("batch") ? " selected" : "") + ">" + esc(x) + "</option>"; }).join("") + '</select><span class="cnt">' + rows.length + "명</span></div>" +
      '<div class="card"><table><tr><th style="width:20%">멤버</th><th style="width:16%">연락처</th><th style="width:12%">상태</th><th style="width:20%">활동 종료일</th><th style="width:14%">등록일</th><th style="text-align:right">다음 할 일</th></tr>' +
      (rows.length ? rows.slice((page - 1) * per, page * per).map(function (m) { var s = mStat(m), cc = MB.cancels[dg(m.phone)] || 0, d = s !== "활동 종료" ? dleft(m.end_date) : "";
        return '<tr class="click" data-member="' + esc(m.id) + '"><td>' + nbH(m.name, m.batch) + (cc >= 4 ? ' <span class="tg er">당일 취소 ' + cc + "회</span>" : "") + '</td><td class="nw">' + esc(ph(m.phone)) + "</td><td>" + mDot(s) + '</td><td class="nw">' + esc(m.end_date ? dD(m.end_date) : "–") + (d ? ' <span class="tsub"' + (+d.slice(2) <= 14 ? ' style="color:var(--er)"' : "") + ">" + d + "</span>" : "") + '</td><td class="tsub nw">' + esc(m.created_at ? dD(String(m.created_at).slice(0, 10)) : "–") + '</td><td class="nw" style="text-align:right">' + memNext(m) + "</td></tr>"; }).join("") : '<tr><td colspan="7" class="empty">조건에 맞는 멤버가 없어요</td></tr>') + "</table>" +
      (pages > 1 ? '<div class="pg"><span>' + rows.length + "명 중 " + ((page - 1) * per + 1) + "–" + Math.min(page * per, rows.length) + '</span><div class="p">' + Array.from({ length: pages }, function (_, i) { return '<button class="' + (i + 1 === page ? "on" : "") + '" data-page="' + (i + 1) + '">' + (i + 1) + "</button>"; }).slice(Math.max(0, page - 5), Math.max(0, page - 5) + 10).join("") + "</div></div>" : "") + "</div>";
    var tm; var inp = $('[data-f="q"]', main); inp.addEventListener("input", function () { clearTimeout(tm); tm = setTimeout(function () { var q = new URLSearchParams(location.search); inp.value.trim() ? q.set("q", inp.value.trim()) : q.delete("q"); q.delete("p"); history.replaceState(null, "", location.pathname + "?" + q.toString()); readUrl(); drawMem(main); var n = $('[data-f="q"]', main); n.focus(); n.setSelectionRange(n.value.length, n.value.length); }, 250); });
    $$("select[data-f]", main).forEach(function (el) { el.addEventListener("change", function () { var q = new URLSearchParams(location.search); el.value ? q.set(el.getAttribute("data-f"), el.value) : q.delete(el.getAttribute("data-f")); q.delete("p"); history.pushState(null, "", location.pathname + "?" + q.toString()); readUrl(); drawMem(main); }); });
    $$("[data-mt]", main).forEach(function (b) { b.addEventListener("click", function () { var q = new URLSearchParams(location.search); q.set("mt", b.getAttribute("data-mt")); q.delete("q"); q.delete("p"); history.pushState(null, "", location.pathname + "?" + q.toString()); readUrl(); drawMem(main); }); });
    $$("[data-page]", main).forEach(function (b) { b.addEventListener("click", function () { setQ("p", b.getAttribute("data-page")); drawMem(main); main.scrollTop = 0; }); });
    $$("tr[data-member]", main).forEach(function (tr) { tr.addEventListener("click", function () { memGo(tr.getAttribute("data-member")); }); });
    $$("[data-mnext]", main).forEach(function (b) { b.addEventListener("click", function (e) { e.stopPropagation(); var p = b.getAttribute("data-mnext").split(":"), m = MB.list.filter(function (x) { return String(x.id) === p[1]; })[0]; if (!m) return; if (p[0] === "pay") return extPayBox(m, MB.pend[dg(m.phone)], function () { drawMem(main); }); extNotice(m, function () { drawMem(main); }); }); });
    var mm = $("[data-mmenu]", main); if (mm) mm.addEventListener("click", function (e) { e.stopPropagation(); var w = mm.parentNode, old = $(".pop2", w); if (old) return old.remove(); var p = document.createElement("div"); p.className = "pop2"; p.innerHTML = '<button data-go="settings/accounts?atab2=amb">운영팀 · 앰버서더 계정</button><button data-act="mcsv">목록 내려받기</button>'; w.appendChild(p); setTimeout(function () { document.addEventListener("click", function h() { p.remove(); document.removeEventListener("click", h); }); }, 0); });
  }
  function memNext(m) { var d = dg(m.phone), pd = MB.pend && MB.pend[d], nt = MB.notice && MB.notice[d];
    if (pd) return '<button class="btn sm pri" data-mnext="pay:' + esc(m.id) + '">결제 확인</button>';
    if (mGroup(m, "soon")) return nt ? '<span class="tsub">안내함 ' + esc(dD(nt)) + '</span> <button class="btn sm weak" data-mnext="ntc:' + esc(m.id) + '">다시 복사</button>' : '<button class="btn sm weak" data-mnext="ntc:' + esc(m.id) + '">연장 안내 복사</button>';
    return ""; }
  function extMsg(m) { var e = String(m.end_date || ""), ed = e.length === 10 ? (+e.slice(5, 7)) + "월 " + (+e.slice(8)) + "일" : "곧";
    return "안녕하세요 " + (m.name || "") + "님, 위커피 운영팀이에요.\n" + (m.name || "") + "님의 활동 기간이 " + ed + "에 끝나요.\n\n계속 함께하시려면 아래에서 연장 기간을 골라 알려 주세요.\n" + MOPT.filter(function (o) { return /^\d+$/.test(o[0]); }).map(function (o) { return "· " + o[1] + " " + o[2]; }).join("\n") + "\n\n연장하면 지금 종료일에서 이어서 늘어나요.\n입금 방법은 기간을 알려 주시면 바로 안내해 드릴게요."; }
  async function extNotice(m, after) { var t = extMsg(m), ok = true; try { await navigator.clipboard.writeText(t); } catch (e) { ok = false; }
    await histAdd(m, "연장 안내 보냄 (종료일 " + (m.end_date || "미설정") + ")"); MB.notice = MB.notice || {}; MB.notice[dg(m.phone)] = new Date().toISOString(); after && after();
    if (ok) return toast(m.name + " 님 연장 안내를 복사했어요 · 안내함으로 표시했어요");
    var box = document.createElement("div"); box.className = "cmd"; box.innerHTML = '<div class="box cf"><h3>연장 안내 문구</h3><p class="tsub">복사해서 ' + esc(m.name || "") + ' 님께 보내 주세요 · 안내함으로 표시했어요</p><textarea class="msg" readonly>' + esc(t) + '</textarea><div class="row2"><button class="btn lg weak" data-cl="1">닫기</button><button class="btn lg pri" data-ok="1">복사</button></div></div>';
    root.appendChild(box); box.addEventListener("click", function (e) { if (e.target === box || e.target.closest("[data-cl]")) return box.remove(); if (e.target.closest("[data-ok]")) { $("textarea", box).select(); try { document.execCommand("copy"); toast("복사했어요"); } catch (x) {} box.remove(); } }); }
  function extPayBox(m, row, after) { if (!row) return; var t = ymd(new Date()), P = { method: null };
    var box = document.createElement("div"); box.className = "cmd";
    box.innerHTML = '<div class="box cf"><h3>연장 결제 확인</h3><p class="tsub">' + esc(nb(m.name, m.batch) + " · " + (row.action_detail || "") + " · " + dD(row.created_at) + " 적용") + '</p><div class="frm"><label>결제일</label><input type="date" class="dinp w" data-pd max="' + t + '" value="' + t + '"><label>금액</label><input class="dinp w" data-pa inputmode="numeric" value="' + (amtN(row.amount) ? amtN(row.amount).toLocaleString("ko-KR") : "") + '"><label>결제 방법</label><div class="opts" style="margin:0">' + ["계좌이체", "카드", "기타"].map(function (x) { return '<button class="chip" data-pm="' + x + '">' + x + "</button>"; }).join("") + '</div><label class="pmemo" style="display:none">내용</label><input class="dinp w pmemo" data-pme maxlength="30" placeholder="기타 결제 내용 (30자까지)" style="display:none"></div><div class="row2"><button class="btn lg weak" data-cl="1">닫기</button><button class="btn lg pri" data-ok="1">결제 확인</button></div></div>';
    root.appendChild(box);
    box.addEventListener("click", async function (e) { if (e.target === box || e.target.closest("[data-cl]")) return box.remove(); var pm = e.target.closest("[data-pm]"); if (pm) { P.method = pm.getAttribute("data-pm"); $$("[data-pm]", box).forEach(function (b) { b.classList.toggle("on", b === pm); }); $$(".pmemo", box).forEach(function (el) { el.style.display = P.method === "기타" ? "" : "none"; }); return; }
      if (!e.target.closest("[data-ok]")) return; var d = $("[data-pd]", box).value, a = amtN($("[data-pa]", box).value), memo = $("[data-pme]", box).value.trim();
      if (!d || d > t) return toast("결제일은 오늘이나 지난 날짜로 골라 주세요"); if (!P.method) return toast("결제 방법을 골라 주세요"); if (P.method === "기타" && !memo) return toast("기타 결제 내용을 적어 주세요");
      var u = await sb.from("member_history").update({ pay_status: "confirmed", paid_at: d, amount: a ? a.toLocaleString("ko-KR") + "원" : row.amount, pay_method: P.method, pay_memo: P.method === "기타" ? memo : null, confirmed_by: me.email || "admin", confirmed_at: new Date().toISOString() }).eq("id", row.id);
      if (u.error) return toast("결제 확인을 남기지 못했어요. 다시 시도해 주세요"); delete MB.pend[dg(m.phone)]; MD.hist = null; box.remove(); toast(m.name + " 님 연장 결제를 확인했어요"); after && after(); }); }
  function drawMemDetail(main, m) {
    if (MD.id !== m.id || !MD.hist) loadMemDetail(m); if (!GR.people) loadGrowth(false);
    var s = mStat(m), cc = MB.cancels[dg(m.phone)] || 0, tab = st.q.get("mtab") || "act", p = dg(m.phone), a = GR.act ? GR.act[p] : null, ck = GR.chk ? GR.chk[p] : null;
    var t0 = new Date(String(m.created_at || "").slice(0, 10) || ymd(new Date())), t1 = m.end_date ? new Date(m.end_date) : null, now = new Date(), pct = t1 ? Math.max(0, Math.min(100, (now - t0) / ((t1 - t0) || 1) * 100)) : 0, d = s !== "활동 종료" ? dleft(m.end_date) : "";
    var ext = (MD.hist || []).filter(function (h) { return /연장|보너스/.test(h.action_detail || ""); }).length, pend = (MD.hist || []).filter(function (h) { return h.pay_status === "pending"; }).length;
    var back = st.page === "ops/members/growth" ? "성장 현황" : "멤버 리스트";
    var L = '<div class="card prof"><h2>' + nbH(m.name, m.batch) + '</h2><div class="tsub" style="font-size:15px;line-height:22px;letter-spacing:-.3px">' + mDot(s) + (ext ? " · 연장 " + ext + "회" : "") + "</div>" +
      '<div class="per"><div class="l"><span>' + esc(dD(t0)) + " 등록</span><span>" + esc(m.end_date ? dD(m.end_date) : "–") + ' 종료</span></div><div class="pbar"><i style="width:' + pct + '%"></i></div><div class="d"><span class="tsub">활동 기간</span><b>' + (d || (s === "활동 종료" ? "종료" : "–")) + "</b></div></div>" +
      '<div class="acts"><button class="btn md pri" data-mext="1">연장</button><button class="btn md weak" data-mtab="coach">코칭 기록</button><span style="position:relative"><button class="btn md weak menu-dots" data-mmore="1">' + ICON.dots + "</button></span></div>" +
      '<div class="inf"><div><span>연락처</span><span>' + esc(ph(m.phone)) + "</span></div><div><span>등록</span><span>" + esc(m.created_at ? dD(String(m.created_at).slice(0, 10)) : "–") + (pend ? ' · <span class="warn">결제 확인 전</span>' : "") + "</span></div><div><span>이번 달 당일 취소</span><span" + (cc >= 4 ? ' class="warn"' : "") + ">" + cc + "회</span></div><div><span>마지막 방문</span><span>" + (a && a.last ? (dayAgo(a.last) <= 0 ? "오늘" : dayAgo(a.last) + "일 전") : "–") + "</span></div><div><span>마지막 확인</span><span>" + (ck ? (dayAgo(ck.at) <= 0 ? "오늘" : dayAgo(ck.at) + "일 전") + (ck.by ? " · " + esc(ck.by) : "") : "기록 없음") + "</span></div></div></div>";
    var tabs = [["act", "활동"], ["coach", "코칭"], ["pay", "결제 · 연장"], ["consult", "상담 · 설문"]], R;
    if (tab === "act") { var g = (GR.people || {})[p] || { doms: {}, entries: {} };
      R = '<div class="stats"><div><p>방문율</p><b>' + (a && a.rate != null ? a.rate + "<small>%</small>" : "–") + "</b></div><div><p>센터 이용</p><b>" + (a ? a.res : 0) + "<small>회</small></b></div><div><p>수업 · 훈련</p><b>" + (a ? a.trn : 0) + "<small>회</small></b></div></div>" +
        '<p class="sec2">역량 추이 <span class="tsub" style="font-weight:500">처음 3회 → 최근 3회</span></p><div class="dom3">' + DOMS.map(function (dn) { var o = g.doms[dn], n = (g.entries[dn] || []).length; return '<div><div class="h"><b>' + dn + '</b><span class="tsub">' + (o ? esc(o.src) : "") + "</span></div>" + (o ? (function () { var im = Math.round(o.improve * 10) / 10, c = im >= 0.5 ? "up" : im <= -0.5 ? "dn" : "fl"; return '<div class="gbw dgb"><b>' + (Math.round(o.recent * 10) / 10).toFixed(1) + '</b><span class="gbar"><i style="width:' + Math.max(0, Math.min(100, o.recent * 10)) + '%"></i></span><span class="gtr ' + c + '">' + (c === "up" ? "▲ " + Math.abs(im).toFixed(1) : c === "dn" ? "▼ " + Math.abs(im).toFixed(1) : "–") + '</span></div><div class="tsub">처음 ' + r1(o.early) + "점 → 최근 " + r1(o.recent) + "점</div>"; })() : '<p class="tsub" style="margin-top:12px">' + (n ? "평가 " + n + "회 · 3회부터 추이를 보여요" : "평가가 아직 없어요") + "</p>") + "</div>"; }).join("") + "</div>";
      if (!MD.act) R += '<p class="empty">불러오는 중</p>';
      else { var items = MD.act.res.filter(function (r) { return !isCancel(r); }).map(function (r) { return { d: r.res_date, t: (r.space_equip || "") + " · " + String(r.res_time || "").replace(/\s+/g, ""), k: String(r.center || "").replace(" 센터", "") }; })
          .concat(MD.act.trn.filter(function (t) { return !isCancel(t); }).map(function (t) { var i = tInfo(t) || {}; return { d: i.date || String(t.created_at).slice(0, 10), t: i.key || "", k: String(i.center || "").replace(" 센터", "") + (i.time ? " · " + i.time : "") }; })).sort(function (x, y) { return String(y.d).localeCompare(String(x.d)); }).slice(0, 12);
        R += '<p class="sec2">최근 이용</p>' + (items.length ? '<div class="mtl">' + items.map(function (x) { return '<div><span class="d">' + esc(md(x.d)) + '</span><span class="t">' + esc(x.t) + '</span><span class="tsub">' + esc(x.k) + "</span></div>"; }).join("") + "</div>" : '<p class="tsub">이용 기록이 없어요</p>'); }
    } else if (tab === "coach") R = coachTab(m).replace(/^<div class="kv2 k3">.*?<\/div><\/div>/, "");
    else { var old = memDrawerOld(), bd = old ? old.body : "", k = bd.indexOf('class="dtabs"'); R = k > -1 ? bd.slice(bd.indexOf("</div>", k) + 6) : '<p class="empty">불러오는 중</p>'; }
    var od = $(".drawer"); if (od) od.remove(); var dr = document.createElement("div"); dr.className = "drawer mdw";
    dr.innerHTML = '<div class="dh"><h3>멤버 상세</h3><button data-act="close" aria-label="닫기">' + ICON.x + '</button></div><div class="db">' + L + '<div class="rc"><div class="dtabs">' + tabs.map(function (t) { return '<button class="' + (t[0] === tab ? "on" : "") + '" data-mtab="' + t[0] + '">' + t[1] + "</button>"; }).join("") + '</div><div class="rcb">' + R + "</div></div></div>";
    $(".col").appendChild(dr); root.classList.add("hasdr"); $$("tr[data-member]").forEach(function (tr) { tr.classList.toggle("on", tr.getAttribute("data-member") === String(m.id)); });
  }
  function memMore(btn) { var m = curMember(); if (!m) return; var w = btn.parentNode, old = $(".pop2", w); if (old) return old.remove(); var p = document.createElement("div"); p.className = "pop2";
    p.innerHTML = (m.status === "활동 일시정지" ? '<button data-mopt="resume">활동 재개</button>' : '<button data-mopt="pause">활동 일시정지</button>') + '<button data-mdatebox="1">활동 종료일 바꾸기</button><button data-mopt="release" class="' + (m.status === "패널티 정지" ? "" : "red") + '">' + (m.status === "패널티 정지" ? "패널티 해제" : "패널티 적용") + "</button>";
    w.appendChild(p); setTimeout(function () { document.addEventListener("click", function h() { p.remove(); document.removeEventListener("click", h); }); }, 0); }
  function memExtBox() { var m = curMember(); if (!m) return; var t = new Date(); t.setHours(0, 0, 0, 0); var cur = m.end_date && m.end_date.length === 10 ? new Date(m.end_date) : null; if (cur) cur.setHours(0, 0, 0, 0); var base = cur && cur >= t ? new Date(cur) : new Date(t), X = { opt: null, method: null, paid: null };
    var endOf = function (opt) { var nd = new Date(base); if (opt === "1" || opt === "bonus") addMx(nd, 1); else if (opt === "3") addMx(nd, 3); else if (opt === "6") addMx(nd, 6); else if (opt === "day") nd.setDate(nd.getDate() + 1); return f8(nd); };
    var box = document.createElement("div"); box.className = "cmd";
    var draw = function () { var o = MOPT.filter(function (x) { return x[0] === X.opt; })[0], free = X.opt === "bonus";
      box.innerHTML = '<div class="box cf wide"><h3>연장</h3><p class="tsub">' + esc(nb(m.name, m.batch) + " · 지금 종료일 " + (m.end_date ? dD(m.end_date) : "미설정")) + '</p><div class="xopts">' + MOPT.map(function (x) { return '<button class="xo' + (X.opt === x[0] ? " on" : "") + '" data-xo="' + x[0] + '"><b>' + x[1] + "</b><span>" + x[2] + "</span></button>"; }).join("") + "</div>" +
        (o ? '<p class="xend">종료일 ' + (m.end_date ? dD(m.end_date) : "미설정") + ' → <b>' + dD(endOf(X.opt)) + "</b>" + (X.opt === "day" ? " · 단일권 이용" : "") + "</p>" : '<p class="xend tsub">기간을 고르면 바뀌는 종료일을 보여 줘요</p>') +
        (o && !free ? '<div class="frm"><label>금액</label><input class="dinp w" data-xa inputmode="numeric" value="' + (amtN(o[2]) ? amtN(o[2]).toLocaleString("ko-KR") : "") + '" placeholder="금액"><label>결제 방법</label><div class="opts" style="margin:0">' + ["계좌이체", "카드", "기타"].map(function (x) { return '<button class="chip' + (X.method === x ? " on" : "") + '" data-xm="' + x + '">' + x + "</button>"; }).join("") + '</div><label>결제</label><div class="opts" style="margin:0"><button class="chip' + (X.paid === true ? " on" : "") + '" data-xp="1">결제 확인했어요</button><button class="chip' + (X.paid === false ? " on" : "") + '" data-xp="0">아직이에요</button></div></div>' + (X.paid === false ? '<p class="tsub" style="margin-top:8px">결제 확인 전으로 남아서 멤버 리스트와 홈 처리할 일에 보여요.</p>' : "") : "") +
        '<div class="row2"><button class="btn lg weak" data-cl="1">닫기</button><button class="btn lg pri" data-ok="1"' + (o && (free || X.paid !== null) ? "" : " disabled") + ">연장 적용</button></div></div>"; };
    draw(); root.appendChild(box);
    box.addEventListener("click", async function (e) { if (e.target === box || e.target.closest("[data-cl]")) return box.remove(); var xa = $("[data-xa]", box), keepA = xa ? xa.value : null;
      var xo = e.target.closest("[data-xo]"); if (xo) { X.opt = xo.getAttribute("data-xo"); return draw(); } var xm = e.target.closest("[data-xm]"); if (xm) { X.method = xm.getAttribute("data-xm"); draw(); if (keepA != null && $("[data-xa]", box)) $("[data-xa]", box).value = keepA; return; } var xp = e.target.closest("[data-xp]"); if (xp) { X.paid = xp.getAttribute("data-xp") === "1"; draw(); if (keepA != null && $("[data-xa]", box)) $("[data-xa]", box).value = keepA; return; }
      if (!e.target.closest("[data-ok]")) return; var o = MOPT.filter(function (x) { return x[0] === X.opt; })[0]; if (!o) return; var free = X.opt === "bonus", a = amtN(keepA);
      if (!free && X.paid && !X.method) return toast("결제 방법을 골라 주세요");
      var ne = endOf(X.opt), u = await sb.from("members").update({ status: X.opt === "day" ? "단일권 이용" : "연장 활동 중", end_date: ne }).eq("id", m.id); if (u.error) return toast("바꾸지 못했어요. 다시 시도해 주세요");
      var h = { member_name: m.name || "", member_phone: m.phone || "", action_detail: o[1], amount: free ? o[2] : (a ? a.toLocaleString("ko-KR") + "원" : o[2]), performed_by: me.email || "unknown" };
      if (!free) { h.pay_status = X.paid ? "confirmed" : "pending"; if (X.method) h.pay_method = X.method; if (X.paid) { h.paid_at = ymd(new Date()); h.confirmed_by = me.email || "admin"; h.confirmed_at = new Date().toISOString(); } }
      try { await sb.from("member_history").insert([h]); } catch (x) {} box.remove(); toast(o[1] + "을 적용했어요 · 종료일 " + dD(ne) + (!free && !X.paid ? " · 결제 확인 전" : "")); MD.hist = null; await loadMem(true); render(); }); }
  function memDateBox() { var m = curMember(); if (!m) return; var box = document.createElement("div"); box.className = "cmd"; box.innerHTML = '<div class="box cf"><h3>활동 종료일 바꾸기</h3><p class="tsub">' + esc(nb(m.name, m.batch) + " · 지금 " + (m.end_date ? dD(m.end_date) : "미설정")) + '</p><div class="frm"><label>새 종료일</label><input type="date" class="dinp w" data-mdate value="' + esc(m.end_date || "") + '"></div><div class="row2"><button class="btn lg weak" data-cl="1">닫기</button><button class="btn lg pri" data-ok="1">다음</button></div></div>'; root.appendChild(box);
    box.addEventListener("click", function (e) { if (e.target === box || e.target.closest("[data-cl]")) return box.remove(); if (e.target.closest("[data-ok]")) { memOpt("date"); box.remove(); } }); }
  function memCsv() { var rows = [["기수", "이름", "연락처", "상태", "활동 종료일", "등록일"]].concat(memRows().map(function (m) { return [m.batch || "", m.name || "", m.phone || "", mStat(m), m.end_date || "", String(m.created_at || "").slice(0, 10)]; }));
    var csv = "﻿" + rows.map(function (r) { return r.map(function (v) { return '"' + String(v).replace(/"/g, '""') + '"'; }).join(","); }).join("\n"); var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" })); a.download = "멤버 리스트 " + ymd(new Date()) + ".csv"; a.click(); }

  /* ---------- 멤버 › 성장 현황 + 코칭 로그 ---------- */
  // 계산은 지금 관리자 페이지(커핑 12 computeGrowth)와 같아요: 역량별 3회 이상, 처음 k회 평균 → 최근 k회 평균 (k = min(3, n/2))
  var DOMS = ["센서리", "로스팅", "추출"], GR = { people: null, act: null, chk: null, busy: false }, STALE = 14;
  function avg(a) { return a.length ? a.reduce(function (x, y) { return x + y; }, 0) / a.length : null; }
  function r1(v) { return v == null ? null : Math.round(v * 10) / 10; }
  function sgn(v) { var r = Math.round(v * 10) / 10; return (r > 0 ? "+" : "") + r.toFixed(1); }
  function trend(vals) { var n = vals.length; if (n < 3) return null; var w = Math.min(3, Math.floor(n / 2)), e = avg(vals.slice(0, w)), r = avg(vals.slice(n - w)); return { improve: r - e, early: e, recent: r, n: n, k: w }; }
  function devAcc(d) { return Math.max(0, Math.min(10, 10 - Number(d) * 1.5)); }
  function byAt(a, b) { return new Date(a.at) - new Date(b.at); }
  function growthOf(phone, coach, sens) {
    var doms = {}, ent = {}, so = (sens || []).slice().sort(byAt);
    DOMS.forEach(function (d) { ent[d] = ((coach || {})[d] || []).slice().sort(byAt); });
    if (so.length >= 3) { var t = trend(so.map(function (r) { return devAcc(r.dev); })); if (t) doms["센서리"] = Object.assign(t, { level: t.recent, src: "커핑 정확도", series: so.map(function (r) { return { v: r1(devAcc(r.dev)), at: r.at, raw: r.dev }; }) }); }
    DOMS.forEach(function (d) { if (doms[d]) return; var p = ent[d]; if (p.length >= 3) { var t2 = trend(p.map(function (x) { return Number(x.score); })); if (t2) doms[d] = Object.assign(t2, { level: t2.recent, src: "교육 매니저", series: p.map(function (x) { return { v: Number(x.score), at: x.at }; }) }); } });
    var c = Object.keys(doms); return { phone: phone, doms: doms, entries: ent, score: c.length ? avg(c.map(function (d) { return doms[d].improve; })) : null, level: c.length ? avg(c.map(function (d) { return doms[d].level; })) : null, contrib: c.length, enough: !!c.length };
  }
  async function allRows(t, cols) { var out = []; for (var i = 0; i < 60; i++) { var r = await sb.from(t).select(cols).order("id", { ascending: true }).range(i * 1000, i * 1000 + 999); if (r.error) throw r.error; out = out.concat(r.data || []); if ((r.data || []).length < 1000) break; } return out; }
  function trnDate(t) { var i = tInfo(t); return i && /\d{4}-\d{2}-\d{2}/.test(i.date) ? i.date : String(t.created_at || "").slice(0, 10); }
  function trnCat(t) { var m = String((tInfo(t) || {}).key || "").match(/^\[(.*?)\]/); return m ? m[1] : ""; }
  function wk(s) { var t = new Date(s); if (isNaN(t)) return null; t.setHours(0, 0, 0, 0); return Math.floor(t.getTime() / 6048e5); }
  function visit(rs, ts) { // 지금 페이지 '자발적 방문율'과 같은 계산: 취소·오늘 이후 제외, 첫 활동 주부터 이번 주까지 중 센터 예약이 있던 주 비율
    var rd = rs.map(function (r) { return String(r.res_date || "").slice(0, 10); }).filter(Boolean), td = ts.filter(function (t) { var c = trnCat(t); return c !== "기본 수업" && c !== "세미나" && c !== "대회"; }).map(trnDate).filter(Boolean);
    var tm = rd.concat(td).map(function (x) { return new Date(x).getTime(); }).filter(function (x) { return !isNaN(x); }), last = rd.slice().sort().slice(-1)[0] || "";
    if (!tm.length) return { rate: null, last: last, res: rd.length, trn: ts.length };
    var weeks = Math.max(1, wk(new Date()) - wk(new Date(Math.min.apply(null, tm))) + 1), w = {}; rd.forEach(function (x) { var b = wk(x); if (b != null) w[b] = 1; });
    return { rate: Math.round(Object.keys(w).length / weeks * 100), last: last, res: rd.length, trn: ts.length };
  }
  async function loadGrowth(force) {
    if (GR.busy || (!force && GR.people)) return; GR.busy = true;
    try {
      var r = await Promise.all([sb.from("coach_notes").select("id,member_phone,eval_domain,score,created_at,note,author_name,visible").not("score", "is", null).not("eval_domain", "is", null).order("created_at", { ascending: true }), sb.rpc("member_sensory_series")]);
      var coach = {}, sens = {};
      (r[0].data || []).forEach(function (n) { var p = dg(n.member_phone); if (!p) return; ((coach[p] = coach[p] || {})[n.eval_domain] = coach[p][n.eval_domain] || []).push({ id: n.id, score: n.score, at: n.created_at, note: n.note || "", author: n.author_name || "", visible: !!n.visible }); });
      if (!r[1].error) (r[1].data || []).forEach(function (x) { var p = dg(x.member_phone); if (p && x.deviation != null) (sens[p] = sens[p] || []).push({ dev: Number(x.deviation), at: x.session_date }); });
      GR.coach = coach; GR.sens = sens; GR.people = {}; Object.keys(coach).concat(Object.keys(sens)).forEach(function (p) { GR.people[p] = growthOf(p, coach[p], sens[p]); });
      var ck = await sb.rpc("member_last_checks"); GR.chk = ck.error ? {} : (ck.data || {});
    } catch (e) { GR.people = GR.people || {}; GR.chk = GR.chk || {}; }
    GR.busy = false; if (st.page === "ops/members/growth") render();
    if (!GR.act) { try { var a = await Promise.all([allRows("reservations", "id,phone,status,res_date"), allRows("trainings", "id,phone,status,content,created_at")]); var t = ymd(new Date()), by = {};
      a[0].forEach(function (x) { var p = dg(x.phone), d = String(x.res_date || "").slice(0, 10); if (!p || isCancel(x) || (d && d > t)) return; (by[p] = by[p] || { r: [], t: [] }).r.push(x); });
      a[1].forEach(function (x) { var p = dg(x.phone), d = trnDate(x); if (!p || isCancel(x) || (d && d > t)) return; (by[p] = by[p] || { r: [], t: [] }).t.push(x); });
      GR.act = {}; Object.keys(by).forEach(function (p) { GR.act[p] = visit(by[p].r, by[p].t); }); } catch (e) { GR.act = {}; } if (st.page === "ops/members/growth") render(); }
  }
  function spark(series, w, h) {
    if (!series || series.length < 2) return ""; var vs = series.map(function (p) { return p.v; }), mn = Math.min.apply(null, vs), mx = Math.max.apply(null, vs), rg = (mx - mn) || 1, n = vs.length, pd = 4;
    var X = function (i) { return (i / (n - 1)) * (w - pd * 2) + pd; }, Y = function (v) { return h - pd - ((v - mn) / rg) * (h - pd * 2); }, col = vs[n - 1] >= vs[0] ? "#1BA56A" : "#E42939";
    return '<svg width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + " " + h + '"><polyline points="' + vs.map(function (v, i) { return X(i).toFixed(1) + "," + Y(v).toFixed(1); }).join(" ") + '" fill="none" stroke="' + col + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="' + X(n - 1).toFixed(1) + '" cy="' + Y(vs[n - 1]).toFixed(1) + '" r="3" fill="#fff" stroke="' + col + '" stroke-width="2"/></svg>';
  }
  function impCls(v) { return v > 0.3 ? "up" : v < -0.3 ? "dn" : "mu"; }
  function dayAgo(s) { if (!s) return null; var a = new Date(String(s).slice(0, 10)), t = new Date(ymd(new Date())); return Math.round((t - a) / 864e5); }
  function roster() { // 활동 중 멤버 (운영팀·앰버서더 제외), 연락처당 최신 기수
    var by = {}; MB.list.forEach(function (m) { var p = dg(m.phone); if (!p || /^(운영팀|앰버서더)$/.test(String(m.batch || "").replace(/[\[\]]/g, "").trim())) return; if (["활동 중", "연장 활동 중", "단일권 이용"].indexOf(mStat(m)) < 0) return; if (!by[p] || bn(m.batch) > bn(by[p].batch)) by[p] = m; });
    return by;
  }
  async function pageGrowth(main) {
    if (!MB.loadedAt || !GR.people) main.innerHTML = '<div class="ph"><h1>성장 현황</h1><span class="sub">불러오는 중</span></div>';
    await loadMem(false); if (!GR.people) { loadGrowth(false); return; } if (st.page !== "ops/members/growth") return;
    var sort = st.q.get("sort") || "g", skill = st.q.get("skill") || "", batch = st.q.get("batch") || "", rate = st.q.get("rate") || "", stale = st.q.get("stale") === "1";
    var ros = roster(), people = Object.keys(ros).map(function (p) { var g = GR.people[p] || { phone: p, doms: {}, entries: {}, score: null, enough: false }; return Object.assign({}, g, { m: ros[p] }); });
    var band = function (p) { var a = GR.act && GR.act[p]; return !a || a.rate == null ? "" : a.rate >= 60 ? "ok" : a.rate >= 30 ? "mid" : "low"; };
    var chkD = function (p) { var c = GR.chk[p]; var d = c ? dayAgo(c.at) : null; return d == null ? 1e9 : d; };
    var pool = people.filter(function (x) { return (!batch || x.m.batch === batch) && (!rate || band(x.phone) === rate); });
    var staleN = pool.filter(function (x) { return chkD(x.phone) > STALE; }).length; if (stale) pool = pool.filter(function (x) { return chkD(x.phone) > STALE; });
    var val = function (x) { return skill ? (x.doms[skill] ? x.doms[skill].improve : null) : x.score; };
    var qual = sort === "c" ? pool.slice().sort(function (a, b) { return chkD(b.phone) - chkD(a.phone); }) : pool.filter(function (x) { return val(x) != null; }).sort(function (a, b) { return val(b) - val(a) || ((b.level || 0) - (a.level || 0)); });
    var few = sort === "c" ? [] : pool.filter(function (x) { return val(x) == null; });
    var batches = {}; people.forEach(function (x) { if (x.m.batch) batches[x.m.batch] = 1; });
    var up = people.filter(function (x) { return x.score != null && x.score > 0.3; }).length;
    var chip = function (k, v, t) { return '<button class="chip' + ((st.q.get(k) || "") === v ? " on" : "") + '" data-gq="' + k + "=" + v + '">' + t + "</button>"; };
    main.innerHTML = '<div class="ph"><h1>성장 현황</h1><span class="sub">활동 중 ' + people.length + '명</span><div class="btns"><button class="btn md weak" data-act="grrule">계산 기준</button></div></div>' +
      (st.q.get("rule") ? '<div class="card note"><b>이렇게 계산해요</b><p>역량(센서리 · 로스팅 · 추출)마다 평가가 3회 이상 쌓이면 처음 몇 회 평균과 최근 몇 회 평균을 비교해요. 비교 구간은 최대 3회예요.</p><p>센서리는 커핑 편차를 정확도(0–10)로 바꿔 쓰고, 커핑 기록이 없으면 교육 매니저 점수를 써요. 로스팅 · 추출은 교육 매니저 점수예요.</p><p>종합 성장은 반영된 역량 개선폭의 평균이에요. 지금 수준은 동점일 때만 순서를 정해요.</p><p>방문율은 첫 활동 주부터 이번 주까지 센터 예약이 있던 주의 비율이에요. 취소와 오늘 이후 일정은 빼요.</p></div>' : "") +
      (function () { var care = people.map(function (x) { var why = [], c = GR.chk[x.phone], cd = chkD(x.phone), a = GR.act ? GR.act[x.phone] : null; if (c && cd <= 0) return null; if (x.score != null && x.score < -0.3) why.push(["er", "하락 " + sgn(x.score)]); if (a && a.rate != null && a.rate < 30) why.push(["wa", "방문 " + a.rate + "%"]); if (cd > STALE) why.push(["gray", cd >= 1e9 ? "확인 기록 없음" : "확인 " + cd + "일 전"]); return why.length ? { x: x, why: why, cd: cd } : null; }).filter(Boolean).sort(function (p, q) { var w = function (k) { return k.why.reduce(function (t, y) { return t + (y[0] === "er" ? 4 : y[0] === "wa" ? 2 : 1); }, 0); }; return w(q) - w(p) || q.cd - p.cd; });
        return '<div class="card care"><div class="ch"><h3>챙겨야 할 멤버 <b>' + care.length + '</b></h3><span class="tsub">하락 · 방문율 30% 미만 · ' + STALE + "일 넘게 확인 안 함 중 하나라도 해당해요</span></div>" + (care.length ? '<div class="cgl">' + care.slice(0, GR.careAll ? 999 : 12).map(function (k) { var x = k.x, c = GR.chk[x.phone], op = GR.careOpen === x.phone;
          return '<div class="ctile' + (op ? " op" : "") + '"><div class="ctop"><button class="lnk2" data-gm="' + esc(x.m.id) + '"><b class="n">' + esc(x.m.name || "") + '</b></button><span class="tsub">' + esc(x.m.batch || "") + '</span></div><div class="cwhy">' + k.why.map(function (w) { return '<span class="st ' + w[0] + '">' + esc(w[1]) + "</span>"; }).join("") + '</div><div class="cbot"><span class="tsub">마지막 확인 ' + (c && c.at ? esc(dD(c.at) + (c.by ? " · " + c.by : "")) : "없음") + "</span>" + (op ? "" : '<button class="btn sm weak" data-careopen="' + esc(x.phone) + '">확인 완료</button>') + "</div>" + (op ? '<div class="cmemo"><input class="dinp" data-carememo placeholder="한 줄 메모 (선택) · 코칭 기록에 남아요" maxlength="80"><button class="btn sm weak" data-carex="1">취소</button><button class="btn sm pri" data-caresave="' + esc(x.phone) + '">남기기</button></div>' : "") + "</div>"; }).join("") + "</div>" + (care.length > 12 ? '<button class="pastb" data-careall="1">' + (GR.careAll ? "접기" : "나머지 " + (care.length - 12) + "명 더 보기") + "</button>" : "") : '<p class="empty" style="padding:20px">지금 챙길 멤버가 없어요</p>') + "</div>"; })() +
      '<div class="kline"><span>성장 중 <b>' + up + '</b>명</span><span>방문율 30% 미만 <b>' + (GR.act ? people.filter(function (x) { return band(x.phone) === "low"; }).length : "–") + '</b>명</span><span>확인 ' + STALE + "일 넘음 <b>" + staleN + '</b>명</span><span>추이 집계 전 <b>' + people.filter(function (x) { return !x.enough; }).length + "</b>명</span></div>" +
      '<p class="sec2" style="margin:4px 0 8px">전체 멤버</p>' +
      '<div class="fb">' + chip("sort", "", "성장 큰 순") + chip("sort", "c", "확인 오래된 순") + '<span class="vsep"></span>' + chip("skill", "", "전체 역량") + DOMS.map(function (d) { return chip("skill", d, d); }).join("") +
      '<span class="vsep"></span><select class="sel" data-gf="batch"><option value="">전체 기수</option>' + Object.keys(batches).sort(function (a, b) { return bn(b) - bn(a); }).map(function (x) { return "<option" + (x === batch ? " selected" : "") + ">" + esc(x) + "</option>"; }).join("") + '</select><select class="sel" data-gf="rate"><option value="">전체 방문율</option><option value="ok"' + (rate === "ok" ? " selected" : "") + '>60% 이상</option><option value="mid"' + (rate === "mid" ? " selected" : "") + '>30–59%</option><option value="low"' + (rate === "low" ? " selected" : "") + ">30% 미만</option></select>" + (stale ? '<button class="chip on" data-gq="stale=">확인 ' + STALE + "일 넘음만 ✕</button>" : "") + "</div>" +
      '<div class="card"><table class="gr grm"><tr><th style="width:64px">' + (sort === "c" ? "" : "순위") + '</th><th style="width:170px">멤버</th><th style="width:110px">' + (skill ? skill + " 성장" : "종합 성장") + "</th>" + DOMS.map(function (d) { return '<th style="width:22%">' + d + "</th>"; }).join("") + '<th style="width:160px">방문</th><th style="width:210px">마지막 확인</th></tr>' +
      (qual.length ? qual.map(function (x, i) { var v = val(x), a = GR.act ? GR.act[x.phone] : null, c = GR.chk[x.phone], cd = c ? dayAgo(c.at) : null, vd = a && a.last ? dayAgo(a.last) : null;
        return '<tr class="click" data-gm="' + esc(x.m.id) + '"><td class="tsub">' + (sort === "c" ? "" : i + 1) + '</td><td class="nw"><b class="n">' + esc(x.m.name || "") + '</b> <span class="tsub">' + esc(x.m.batch || "") + '</span></td><td><b class="g ' + (v == null ? "mu" : impCls(v)) + '">' + (v == null ? "–" : sgn(v)) + "</b></td>" +
          DOMS.map(function (d) { var o = x.doms[d]; return "<td>" + (o ? (function () { var im = Math.round(o.improve * 10) / 10, c = im >= 0.5 ? "up" : im <= -0.5 ? "dn" : "fl"; return '<div class="gbw"><b>' + (Math.round(o.recent * 10) / 10).toFixed(1) + '</b><span class="gbar"><i style="width:' + Math.max(0, Math.min(100, o.recent * 10)) + '%"></i></span><span class="gtr ' + c + '">' + (c === "up" ? "▲ " + Math.abs(im).toFixed(1) : c === "dn" ? "▼ " + Math.abs(im).toFixed(1) : "–") + "</span></div>"; })() : '<span class="tsub">' + ((x.entries[d] || []).length ? "평가 " + (x.entries[d] || []).length + "회 · 3회부터 보여요" : "평가 없음") + "</span>") + "</td>"; }).join("") +
          "<td>" + (!GR.act ? '<span class="tsub">불러오는 중</span>' : !a || a.rate == null ? '<span class="tsub">기록 없음</span>' : '<b class="r ' + band(x.phone) + '">' + a.rate + '%</b> <span class="tsub' + (vd > STALE ? " warn" : "") + '">' + (vd == null ? "" : vd <= 0 ? "오늘 방문" : vd + "일 전 방문") + "</span>") + "</td>" +
          '<td class="nw">' + (c && cd != null && cd <= 0 ? '<span class="badge ok">오늘 확인</span>' + (c.mine && c.id != null ? ' <button class="lnk mu" data-chkundo="' + esc(x.phone) + '">되돌리기</button>' : "") : '<span class="' + (cd > STALE ? "warn" : "tsub") + '">' + (c && c.at ? esc(dD(c.at) + (c.by ? " · " + c.by : "")) : "기록 없음") + "</span>") + "</td></tr>"; }).join("")
        : '<tr><td colspan="8" class="empty">' + (sort === "c" ? "조건에 맞는 멤버가 없어요" : "조건에 맞는 멤버가 아직 없어요. 세션마다 역량과 점수를 남기면 3회부터 잡혀요") + "</td></tr>") + "</table></div>" +
      (few.length ? '<details class="few"><summary>추이 집계 전 ' + few.length + '명 <span class="tsub">' + (skill ? skill + " " : "") + '평가가 3회 미만이에요</span></summary><div class="chips">' + few.map(function (x) { return '<button class="chip" data-gm="' + esc(x.m.id) + '">' + esc(x.m.name || "") + ' <span class="tsub">' + esc(x.m.batch || "") + "</span></button>"; }).join("") + "</div></details>" : "");
    $$("[data-gq]", main).forEach(function (b) { b.addEventListener("click", function () { var kv = b.getAttribute("data-gq").split("="); setQ(kv[0], kv[1]); render(); }); });
    $$("select[data-gf]", main).forEach(function (el) { el.addEventListener("change", function () { setQ(el.getAttribute("data-gf"), el.value); render(); }); });
    $$("[data-careopen]", main).forEach(function (b) { b.addEventListener("click", function () { GR.careOpen = b.getAttribute("data-careopen"); render(); }); });
    $$("[data-careall]", main).forEach(function (b) { b.addEventListener("click", function () { GR.careAll = !GR.careAll; render(); }); });
    $$("[data-carex]", main).forEach(function (b) { b.addEventListener("click", function () { GR.careOpen = null; render(); }); });
    var cmi = $("[data-carememo]", main); if (cmi) { cmi.focus(); cmi.addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.isComposing) $("[data-caresave]", main).click(); if (e.key === "Escape") { GR.careOpen = null; render(); } }); }
    $$("[data-caresave]", main).forEach(function (b) { b.addEventListener("click", async function () { var ph = b.getAttribute("data-caresave"), memo = ((cmi || {}).value || "").trim(); b.disabled = true; var r = await sb.rpc("member_check_add", { p_phone: ph }); if (r.error) { b.disabled = false; return toast("확인 기록을 남기지 못했어요. 다시 시도해 주세요"); } GR.chk[ph] = r.data || { at: new Date().toISOString(), mine: true };
      if (memo) { var n = await sb.rpc("coach_note_add", { p_scope: "member", p_member_phone: ph, p_session_id: null, p_participant_id: null, p_bean_id: null, p_ref_id: null, p_visible: false, p_author_name: (me && me.name) || "", p_ref_label: "확인", p_eval_domain: null, p_score: null, p_note: "[확인] " + memo }); if (n.error) toast("확인은 남겼지만 메모는 저장하지 못했어요"); }
      GR.careOpen = null; toast(memo ? "확인 완료와 메모를 남겼어요" : "확인 완료로 기록했어요"); render(); }); });
    $$("[data-gm]", main).forEach(function (el) { el.addEventListener("click", function (e) { if (e.target.closest("[data-chkadd],[data-chkundo]")) return; var q = new URLSearchParams(location.search); q.set("member", el.getAttribute("data-gm")); q.set("mtab", "coach"); history.pushState(null, "", location.pathname + "?" + q.toString()); readUrl(); render(); }); });
    renderOverlay();
  }
  async function chkAdd(ph, btn) { if (btn) btn.disabled = true; var r = await sb.rpc("member_check_add", { p_phone: ph }); if (r.error) { if (btn) btn.disabled = false; return toast(/not_admin/.test(r.error.message || "") ? "관리자 계정으로 로그인해 주세요" : "확인 기록을 남기지 못했어요. 다시 시도해 주세요"); } GR.chk[ph] = r.data; toast("확인 완료로 기록했어요"); render(); }
  async function chkUndo(ph) { var c = GR.chk[ph]; if (!c || c.id == null) return; var r = await sb.rpc("member_check_undo", { p_id: Number(c.id) }); if (r.error) return toast("취소하지 못했어요. 다시 시도해 주세요"); var k = await sb.rpc("member_last_checks"); GR.chk = k.error ? GR.chk : (k.data || {}); render(); }
  /* 멤버 상세 › 코칭 탭: 성장 코칭 로그(scope member) + 역량 추이 */
  var CN = { phone: null, list: null, dom: "", score: "", vis: false, text: "", edit: null, busy: false };
  async function loadCN(p, force) { if (!force && CN.phone === p && CN.list) return; CN.phone = p; CN.list = null; var r = await sb.from("coach_notes").select("*").eq("scope", "member").eq("member_phone", p).order("created_at", { ascending: false }); if (CN.phone !== p) return; CN.list = r.data || []; if (!GR.people) await loadGrowth(false); renderOverlay(); }
  function coachTab(m) {
    var p = dg(m.phone); if (CN.phone !== p || !CN.list) { loadCN(p); return '<p class="empty">불러오는 중</p>'; }
    var g = (GR.people || {})[p] || { doms: {}, entries: {} }, a = GR.act ? GR.act[p] : null;
    var h = '<div class="kv2 k3"><div><p class="tsub">방문율</p><b>' + (a && a.rate != null ? a.rate + "%" : "–") + '</b></div><div><p class="tsub">센터 이용</p><b>' + (a ? a.res : 0) + '회</b></div><div><p class="tsub">수업 · 훈련</p><b>' + (a ? a.trn : 0) + "회</b></div></div>";
    h += '<p class="sec2">역량 추이</p>' + DOMS.map(function (d) { var o = g.doms[d], n = (g.entries[d] || []).length;
      return '<div class="drow"><b>' + d + "</b>" + (o ? spark(o.series, 96, 30) + '<span class="tsub">' + r1(o.early) + " → </span><b>" + r1(o.recent) + '</b><span class="' + impCls(o.improve) + '">' + sgn(o.improve) + '</span><span class="tsub">' + esc(o.src) + "</span>" : '<span class="tsub">' + (n ? n + "회 평가 · 3회부터 추이를 보여요" : "평가 없음") + "</span>") + "</div>"; }).join("");
    h += '<p class="sec2">성장 코칭 로그</p><div class="cnf"><textarea data-cn="text" rows="3" placeholder="이 멤버의 성장 과정과 코칭 포인트를 남겨 주세요">' + esc(CN.text) + '</textarea><div class="cnr"><span class="tsub">성장 평가 (선택)</span>' + DOMS.map(function (d) { return '<button class="chip' + (CN.dom === d ? " on" : "") + '" data-cndom="' + d + '">' + d + "</button>"; }).join("") +
      '<select class="sel sm" data-cn="score"><option value="">점수</option>' + Array.from({ length: 11 }, function (_, i) { return "<option" + (String(i) === CN.score ? " selected" : "") + ">" + i + "</option>"; }).join("") + '</select><span class="tsub">/ 10</span></div>' +
      '<div class="cnr"><button class="chip' + (CN.vis ? " on" : "") + '" data-cnpub="1">' + (CN.vis ? "멤버에게 공개" : "비공개로 남기기") + '</button><span style="flex:1"></span><button class="btn md pri" data-act="cnadd"' + (CN.busy ? " disabled" : "") + ">등록</button></div></div>";
    h += CN.list.length ? CN.list.map(function (n) { var id = String(n.id);
      return '<div class="cn"><div class="cnh">' + (n.score != null && n.eval_domain ? '<span class="badge bl">' + esc(n.eval_domain) + " " + n.score + "/10</span>" : "") + '<span class="tsub">' + esc(n.author_name || n.author_email || "운영팀") + " · " + esc(fmt(n.created_at)) + '</span><span style="flex:1"></span><button class="badge ' + (n.visible ? "ok" : "mu") + '" data-cnvis="' + esc(id) + '" title="누르면 바뀌어요">' + (n.visible ? "공개" : "비공개") + '</button><button class="lnk mu" data-cnedit="' + esc(id) + '">수정</button><button class="lnk mu" data-cndel="' + esc(id) + '">삭제</button></div>' +
        (CN.edit === id ? '<textarea data-cn="edit" rows="3">' + esc(n.note || "") + '</textarea><div class="cnr"><span style="flex:1"></span><button class="btn sm weak" data-cnedit="">취소</button><button class="btn sm pri" data-cnsave="' + esc(id) + '">저장</button></div>' : '<p class="cnt">' + esc(n.note || "") + "</p>" + (n.edited_at ? '<span class="tsub">수정됨 · ' + esc(fmt(n.edited_at)) + "</span>" : "")) + "</div>"; }).join("") : '<p class="empty">아직 코칭 로그가 없어요</p>';
    return h;
  }
  async function cnAdd(m) {
    if (CN.busy) return; var note = CN.text.trim(); if (!note) return toast("내용을 입력해 주세요"); if (!!CN.dom !== (CN.score !== "")) return toast("역량과 점수를 함께 골라 주세요");
    CN.busy = true; renderOverlay();
    var r = await sb.rpc("coach_note_add", { p_scope: "member", p_member_phone: dg(m.phone), p_session_id: null, p_participant_id: null, p_bean_id: null, p_ref_id: null, p_visible: CN.vis, p_author_name: (me && me.name) || "", p_ref_label: "", p_eval_domain: CN.dom || null, p_score: CN.score === "" ? null : +CN.score, p_note: note });
    CN.busy = false; if (r.error) { renderOverlay(); return toast(/unauthorized/i.test(r.error.message || "") ? "로그인이 만료됐어요. 다시 로그인해 주세요" : "등록하지 못했어요. 다시 시도해 주세요"); }
    var had = !!CN.dom; CN.text = ""; CN.dom = ""; CN.score = ""; CN.vis = false; toast("코칭 로그를 남겼어요"); if (had) await loadGrowth(true); loadCN(dg(m.phone), true);
  }
  function cnId(id) { return /^\d+$/.test(String(id)) ? Number(id) : id; }
  async function cnAfter(m, scored) { if (scored) await loadGrowth(true); await loadCN(dg(m.phone), true); }

  /* ---------- 멤버 › 로스팅 코칭 (/test13 모듈을 쉘 안에 바로 그려요) ---------- */
  (function () {
    "use strict";
    var SB_URL = "https://dqvzowmhxorxhiqoibmk.supabase.co", SB_KEY = "sb_publishable_DSi3rGnuQhy6OtML_3ukEA_7ptfaoK-";
    var sb = null, docBound = false;
    var S = { roasts: [], mem: {}, coach: {}, filter: "todo", sel: null, f: null, drag: null, nextRes: {}, saving: false };
  
    /* ── 공통 ── */
    function $(id) { return document.getElementById(id); }
    function esc(v) { return String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
    function p2(n) { return String(n).padStart(2, "0"); }
    function mmss(s) { if (s == null || !isFinite(s)) return "-"; s = Math.round(s); return Math.floor(s / 60) + ":" + p2(s % 60); }
    function parseT(v) { var m = String(v || "").trim().match(/^(\d{1,2}):(\d{2})$/); return m ? +m[1] * 60 + +m[2] : null; }
    function num(v) { var n = parseFloat(String(v == null ? "" : v).replace(/[^\d.\-]/g, "")); return isFinite(n) ? n : null; }
    function t1(v) { return v == null ? "-" : (Math.round(v * 10) / 10).toFixed(1); }
    var DOW = ["일", "월", "화", "수", "목", "금", "토"];
    function kDate(iso, withTime) {
      var d = new Date(iso); if (isNaN(d)) return "";
      return (d.getFullYear() !== new Date().getFullYear() ? d.getFullYear() + ". " : "") + p2(d.getMonth() + 1) + ". " + p2(d.getDate()) + " (" + DOW[d.getDay()] + ")" + (withTime ? " " + p2(d.getHours()) + ":" + p2(d.getMinutes()) : "");
    }
    function shortDate(iso) { return kDate(iso, false); }
    function toast(m) {
      var t = $("wcCoToast"); if (!t) { t = document.createElement("div"); t.id = "wcCoToast"; document.body.appendChild(t); }
      t.textContent = m; t.className = "on"; clearTimeout(t._h); t._h = setTimeout(function () { t.className = ""; }, 2200);
    }
    function digits(s) { return String(s || "").replace(/\D/g, ""); }
  
    /* ── 스타일 ── */
    function style() {
      if ($("wcCoStyle")) return;
      var st = document.createElement("style"); st.id = "wcCoStyle";
      st.textContent = [
        "#wcCoach{--p:#3376FB;--pl:#EEF6FF;--t1:#191f28;--t2:#4e5968;--t3:#8b95a1;--t4:#b0b8c1;--bd:#e5e8eb;--bd2:#f2f4f6;font-family:'Pretendard Variable',Pretendard,-apple-system,sans-serif;color:var(--t1);padding:0;-webkit-font-smoothing:antialiased}",
        "#wcCoach *{box-sizing:border-box}",
        "#wcCoach .co-pc{max-width:1680px;margin:0 auto;background:#fff;border:1px solid var(--bd);border-radius:20px;overflow:hidden}",
        "#wcCoach .co-top{display:flex;align-items:center;gap:12px;padding:24px 28px;border-bottom:1px solid var(--bd2)}",
        "#wcCoach .co-top h1{font-size:18px;line-height:26px;letter-spacing:-.4px;font-weight:700;margin:0}",
        "#wcCoach .co-tag{font-size:12px;line-height:16px;letter-spacing:0;font-weight:700;color:var(--p);border:1px solid #D1E7FF;border-radius:6px;padding:4px 8px}",
        "#wcCoach .co-wrap{display:flex;align-items:stretch}",
        "#wcCoach .co-side{width:260px;flex-shrink:0;border-right:1px solid var(--bd2);padding:20px 16px;min-height:calc(100vh - 140px)}",
        "#wcCoach .co-chips{display:flex;gap:8px;margin-bottom:16px}",
        "#wcCoach .co-chip{white-space:nowrap;border:1.5px solid var(--bd);border-radius:99px;padding:8px 12px;font-size:13px;line-height:18px;letter-spacing:-.1px;font-weight:700;color:var(--t2);background:#fff;cursor:pointer;font-family:inherit}",
        "#wcCoach .co-chip.on{border-color:var(--p);color:var(--p);background:var(--pl)}",
        "#wcCoach .co-it{border:1px solid var(--bd);border-radius:12px;padding:16px;margin-bottom:8px;cursor:pointer;background:#fff}",
        "#wcCoach .co-it.on{border-color:var(--p);box-shadow:0 0 0 3px rgba(51,118,251,.10)}",
        "#wcCoach .co-it .co-xn{display:flex;justify-content:space-between;align-items:center;font-size:14px;line-height:20px;letter-spacing:-.2px;font-weight:700}",
        "#wcCoach .co-it .b{font-size:13px;line-height:18px;letter-spacing:-.1px;color:var(--t2);font-weight:600;margin-top:4px;word-break:keep-all}",
        "#wcCoach .co-it .s{font-size:12px;line-height:16px;letter-spacing:0;color:var(--t3);margin-top:4px}",
        "#wcCoach .co-st{font-size:12px;line-height:16px;letter-spacing:0;font-weight:700;border-radius:6px;padding:2px 8px;white-space:nowrap}",
        "#wcCoach .co-st.w{color:#e8590c;border:1px solid #ffd8a8}#wcCoach .co-st.d{color:var(--t3);border:1px solid var(--bd)}#wcCoach .co-st.s{color:var(--p);border:1px solid #D1E7FF}",
        "#wcCoach .co-empty{font-size:14px;line-height:20px;letter-spacing:-.2px;color:var(--t3);text-align:center;padding:40px 0}",
        "#wcCoach .co-main{flex:1;min-width:0;padding:24px 28px 28px}",
        "#wcCoach .co-h2{font-size:18px;line-height:26px;letter-spacing:-.4px;font-weight:700}",
        "#wcCoach .co-meta{font-size:13px;line-height:18px;letter-spacing:-.1px;color:var(--t3);margin-top:8px;font-weight:500}",
        "#wcCoach .co-warn{font-size:13px;line-height:18px;letter-spacing:-.1px;color:#e8590c;margin-top:8px;font-weight:600}",
        "#wcCoach .co-lg{display:flex;gap:16px;font-size:13px;line-height:18px;letter-spacing:-.1px;font-weight:600;color:var(--t2);justify-content:flex-end;margin-top:20px;flex-wrap:wrap}",
        "#wcCoach .co-lg i{display:inline-block;width:16px;height:0;border-top:2.5px solid;vertical-align:middle;margin-right:4px}",
        "#wcCoach .co-chart svg{display:block;user-select:none;-webkit-user-select:none}",
        "#wcCoach .co-sh{display:flex;justify-content:space-between;align-items:center;margin:28px 0 12px;gap:12px}",
        "#wcCoach .co-sh b{font-size:15px;line-height:22px;letter-spacing:-.3px;font-weight:700}",
        "#wcCoach .co-sh span{font-size:13px;line-height:18px;letter-spacing:-.1px;color:var(--t3);font-weight:600}",
        "#wcCoach .co-sel{border:1px solid var(--bd);border-radius:10px;padding:8px 12px;font-size:13px;line-height:18px;letter-spacing:-.1px;font-weight:600;color:var(--t1);font-family:inherit;background:#fff;max-width:420px}",
        "#wcCoach .co-tp{display:grid;grid-template-columns:repeat(5,1fr);gap:12px}",
        "#wcCoach .co-f .l{font-size:13px;line-height:18px;letter-spacing:-.1px;color:var(--t3);font-weight:600;margin-bottom:8px}",
        "#wcCoach .co-in{width:100%;border:1px solid var(--bd);border-radius:12px;height:46px;padding:0 16px;font-size:15px;line-height:22px;letter-spacing:-.3px;font-weight:700;color:var(--t1);font-family:inherit;outline:none;background:#fff}",
        "#wcCoach .co-in:focus{border-color:var(--p);box-shadow:0 0 0 3px rgba(51,118,251,.12)}",
        "#wcCoach .co-in.bad{border-color:#f04452}",
        "#wcCoach .co-f .co-xnow{font-size:12px;line-height:16px;letter-spacing:0;color:var(--t3);margin-top:8px;font-weight:600}",
        "#wcCoach .co-err{font-size:13px;line-height:18px;letter-spacing:-.1px;color:#f04452;font-weight:600;margin-top:8px}",
        "#wcCoach .co-c{display:flex;gap:12px;border:1px solid var(--bd);border-radius:12px;padding:16px;margin-bottom:8px;background:#fff}",
        "#wcCoach .co-pin{width:24px;height:24px;border-radius:50%;background:var(--p);color:#fff;font-size:13px;line-height:18px;letter-spacing:-.1px;font-weight:700;display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:2px}",
        "#wcCoach .co-c .bd{flex:1;min-width:0}",
        "#wcCoach .co-c .rg{display:flex;align-items:center;gap:8px;font-size:13px;line-height:18px;letter-spacing:-.1px;font-weight:700;color:var(--p)}",
        "#wcCoach .co-c .rg input{width:64px;height:30px;border:1px solid var(--bd);border-radius:8px;padding:0 8px;font-size:13px;line-height:18px;letter-spacing:-.1px;font-weight:700;color:var(--p);font-family:inherit;outline:none}",
        "#wcCoach .co-c .rg input:focus{border-color:var(--p)}",
        "#wcCoach .co-c .co-xph{color:var(--t3);font-weight:600}",
        "#wcCoach .co-c .tx{width:100%;margin-top:8px;border:1px solid var(--bd);border-radius:10px;height:40px;padding:0 12px;font-size:14px;line-height:20px;letter-spacing:-.2px;font-weight:600;color:var(--t1);font-family:inherit;outline:none}",
        "#wcCoach .co-c .co-xwhy{width:100%;margin-top:8px;border:1px solid var(--bd);border-radius:10px;height:36px;padding:0 12px;font-size:13px;line-height:18px;letter-spacing:-.1px;font-weight:500;color:var(--t2);font-family:inherit;outline:none}",
        "#wcCoach .co-c .tx:focus,#wcCoach .co-c .co-xwhy:focus{border-color:var(--p)}",
        "#wcCoach .co-c .del{border:none;background:none;font-size:13px;line-height:18px;letter-spacing:-.1px;font-weight:600;color:var(--t3);cursor:pointer;font-family:inherit;padding:4px 8px;align-self:flex-start}",
        "#wcCoach .co-adds{display:flex;gap:8px}",
        "#wcCoach .co-add{flex:1;border:1.5px dashed var(--bd);border-radius:12px;padding:12px;text-align:center;font-size:14px;line-height:20px;letter-spacing:-.2px;font-weight:700;color:var(--t3);cursor:pointer;background:#fff;font-family:inherit}",
        "#wcCoach .co-note{width:100%;border:1px solid var(--bd);border-radius:12px;padding:12px 16px;font-size:14px;line-height:20px;letter-spacing:-.2px;font-weight:500;color:var(--t1);font-family:inherit;outline:none;min-height:70px;resize:vertical;margin-top:4px}",
        "#wcCoach .co-note:focus{border-color:var(--p)}",
        "#wcCoach .co-foot{display:flex;justify-content:space-between;align-items:center;margin-top:20px;gap:12px}",
        "#wcCoach .co-foot .co-xn{font-size:13px;line-height:18px;letter-spacing:-.1px;color:var(--t3);font-weight:600}",
        "#wcCoach .co-btns{display:flex;gap:8px}",
        "#wcCoach .co-btn{height:46px;padding:0 20px;border-radius:12px;font-size:15px;line-height:22px;letter-spacing:-.3px;font-weight:700;display:flex;align-items:center;cursor:pointer;font-family:inherit;border:none}",
        "#wcCoach .co-btn.co-xp{background:var(--p);color:#fff}#wcCoach .co-btn.co-xg{background:#fff;border:1px solid var(--bd);color:var(--t2)}",
        "#wcCoach .co-btn:disabled{opacity:.4;cursor:default}",
        "#wcCoach .co-pv{width:400px;flex-shrink:0;border-left:1px solid var(--bd2);padding:24px 24px 28px}",
        "#wcCoach .co-pv .cap{font-size:13px;line-height:18px;letter-spacing:-.1px;font-weight:700;color:var(--p);margin-bottom:12px}",
        "#wcCoach .co-pv .cap2{font-size:13px;line-height:18px;letter-spacing:-.1px;color:var(--t3);font-weight:600;margin:-8px 0 12px}",
        "#wcCoach .mo-card{border:1px solid var(--bd);border-radius:16px;padding:20px;background:#fff}",
        "#wcCoach .mo-badge{display:inline-block;padding:4px 8px;border-radius:6px;font-size:12px;line-height:16px;letter-spacing:0;font-weight:700;background:var(--p);color:#fff}",
        "#wcCoach .mo-t{font-size:15px;line-height:22px;letter-spacing:-.3px;font-weight:700;margin-top:8px}",
        "#wcCoach .mo-s{font-size:14px;line-height:20px;letter-spacing:-.2px;color:var(--t3);font-weight:500;margin-top:4px}",
        "#wcCoach .mo-d{font-size:14px;line-height:20px;letter-spacing:-.2px;color:#666;font-weight:500;margin-top:4px}",
        "#wcCoach .mo-goal{margin-top:20px;padding-top:20px;border-top:1px solid var(--bd2)}",
        "#wcCoach .mo-gt{font-size:15px;line-height:22px;letter-spacing:-.3px;font-weight:700}",
        "#wcCoach .mo-gd{font-size:13px;line-height:18px;letter-spacing:-.1px;color:#6b7684;margin-top:4px}",
        "#wcCoach .mo-gp{margin-top:12px}",
        "#wcCoach .mo-gp div{display:flex;justify-content:space-between;padding:12px 0;border-bottom:1px solid var(--bd2);font-size:14px;line-height:20px;letter-spacing:-.2px;font-weight:600;color:var(--t2)}",
        "#wcCoach .mo-gp b{color:var(--t1);font-weight:700}",
        "#wcCoach .mo-gp em{font-style:normal;font-size:12px;line-height:16px;letter-spacing:0;color:var(--t4);font-weight:600;margin-left:8px}",
        "#wcCoach .mo-sp{display:flex;gap:12px;padding:12px 0}",
        "#wcCoach .mo-sp .tm{width:86px;flex-shrink:0;font-size:13px;line-height:18px;letter-spacing:-.1px;font-weight:700;color:var(--p)}",
        "#wcCoach .mo-sp .tx{font-size:14px;line-height:20px;letter-spacing:-.2px;font-weight:500;word-break:keep-all}",
        "#wcCoach .mo-nt{font-size:14px;line-height:20px;letter-spacing:-.2px;color:var(--t2);margin-top:12px;word-break:keep-all;white-space:pre-wrap}",
        "#wcCoach .co-gate{max-width:420px;margin:120px auto;background:#fff;border:1px solid var(--bd);border-radius:20px;padding:32px;text-align:center}",
        "#wcCoach .co-gate b{display:block;font-size:18px;line-height:26px;letter-spacing:-.4px;font-weight:700}",
        "#wcCoach .co-gate p{font-size:14px;line-height:20px;letter-spacing:-.2px;color:var(--t2);margin:12px 0 20px}",
        "#wcCoach .co-gate a{display:inline-flex;height:46px;padding:0 20px;border-radius:12px;background:var(--p);color:#fff;font-weight:700;font-size:15px;line-height:22px;letter-spacing:-.3px;align-items:center;text-decoration:none}",
        "#wcCoToast{position:fixed;left:50%;bottom:32px;transform:translate(-50%,20px);background:#191f28;color:#fff;font-size:14px;line-height:20px;letter-spacing:-.2px;font-weight:600;padding:12px 20px;border-radius:12px;opacity:0;transition:.2s;z-index:99999;pointer-events:none;font-family:'Pretendard Variable',Pretendard,sans-serif}",
        "#wcCoToast.on{opacity:1;transform:translate(-50%,0)}",
        "@container (max-width:1400px){#wcCoach .co-wrap{flex-wrap:wrap}#wcCoach .co-pv{width:100%;border-left:0;border-top:1px solid var(--bd2)}#wcCoach .co-pv .mo-card{max-width:390px}}"
      ].join("");
      document.head.appendChild(st);
    }
  
    /* ── 로스팅 지점 ── */
    function evAt(r, type) { var e = ((r.log && r.log.ev) || []).filter(function (x) { return x[0] === type; })[0]; return e ? e[1] : null; }
    function btAt(r, s) { var bt = (r.log && r.log.bt) || []; if (s == null || !bt.length) return null; var i = s / 2, j = Math.floor(i); if (j + 1 >= bt.length) return bt[bt.length - 1]; var a = bt[j], b = bt[j + 1]; if (a == null || b == null) return a == null ? b : a; return a + (b - a) * (i - j); }
    function points(r) {
      var drop = evAt(r, 6), bt = (r.log && r.log.bt) || [];
      if (drop == null && bt.length) drop = (bt.length - 1) * 2;
      var p = { charge_temp: btAt(r, 0), tp_s: evAt(r, 10), yellow_s: evAt(r, 1), fc_s: evAt(r, 2), drop_s: drop, drop_temp: btAt(r, drop) };
      p.dev_s = p.fc_s != null && p.drop_s != null ? p.drop_s - p.fc_s : null;
      p.dtr = p.dev_s != null && p.drop_s ? p.dev_s / p.drop_s * 100 : null;
      return p;
    }
    function ror(bt) {
      var raw = bt.map(function (v, i) { return i < 15 || v == null || bt[i - 15] == null ? null : (v - bt[i - 15]) * 2; });
      return raw.map(function (v, i) { if (v == null) return null; var w = raw.slice(Math.max(0, i - 3), i + 4).filter(function (x) { return x != null; }); return w.reduce(function (a, b) { return a + b; }, 0) / w.length; });
    }
    // 목표 곡선: 이번 곡선을 목표 지점에 맞게 시간축을 당기고 늘림 · 투입 온도 차이는 터닝까지 줄어들고, 배출 온도 차이는 1차 크랙부터 배출까지 늘어남
    function targetCurve(r, P, T) {
      var src = [0], dst = [0];
      var tpT = P.tp_s != null && P.yellow_s && T.yellow_s ? P.tp_s * Math.min(1.3, Math.max(.7, T.yellow_s / P.yellow_s)) : P.tp_s;
      [[P.tp_s, tpT], [P.yellow_s, T.yellow_s], [P.fc_s, T.fc_s], [P.drop_s, T.drop_s]].forEach(function (a) {
        if (a[0] != null && a[1] != null && a[0] > src[src.length - 1] && a[1] > dst[dst.length - 1]) { src.push(a[0]); dst.push(a[1]); }
      });
      if (src.length < 2) return null;
      var end = dst[dst.length - 1], out = [];
      for (var t = 0; t <= end; t += 2) {
        var s = null;
        for (var i = 1; i < dst.length; i++) if (t <= dst[i]) { s = src[i - 1] + (src[i] - src[i - 1]) * (t - dst[i - 1]) / (dst[i] - dst[i - 1]); break; }
        var v = btAt(r, s); if (v == null) { out.push(null); continue; }
        if (T.charge_temp != null && P.charge_temp != null && tpT) v += (T.charge_temp - P.charge_temp) * Math.max(0, 1 - t / tpT);
        if (T.drop_temp != null && P.drop_temp != null && T.fc_s != null && T.drop_s > T.fc_s && t > T.fc_s) v += (T.drop_temp - P.drop_temp) * (t - T.fc_s) / (T.drop_s - T.fc_s);
        out.push(Math.round(v * 10) / 10);
      }
      return out;
    }
  
    /* ── 그래프 ── */
    function chart(box, W, H, r, F, mini) {
      var P0 = points(r), A = r.log || {}, bt = A.bt || [], et = A.et || [];
      var tgt = F && validate(F.targets).length === 0 ? targetCurve(r, P0, F.targets) : null;
      var xMax = Math.max(600, Math.ceil(Math.max(bt.length * 2, tgt ? tgt.length * 2 : 0) / 60) * 60);
      var all = bt.concat(tgt || []).filter(function (v) { return v != null; });
      var Y0 = Math.max(0, Math.floor((Math.min.apply(null, all.concat([80])) - 10) / 20) * 20), Y1 = Math.ceil((Math.max.apply(null, all.concat(et.filter(function (v) { return v != null; }), [220])) + 10) / 20) * 20;
      var M = { l: mini ? 34 : 44, r: mini ? 14 : 44, t: 14, b: 28 };
      var x = function (s) { return M.l + s / xMax * (W - M.l - M.r); }, y = function (v) { return M.t + (1 - (v - Y0) / (Y1 - Y0)) * (H - M.t - M.b); }, yr = function (v) { return M.t + (1 - v / 30) * (H - M.t - M.b); };
      var path = function (arr, fy, dash, col, w) { var d = ""; arr.forEach(function (v, i) { if (v == null) return; d += (d ? "L" : "M") + x(i * 2).toFixed(1) + " " + fy(v).toFixed(1); }); return d ? '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + w + '"' + (dash ? ' stroke-dasharray="6 4"' : "") + ' stroke-linejoin="round"/>' : ""; };
      var g = "";
      for (var v = Math.ceil(Y0 / 40) * 40; v <= Y1; v += 40) g += '<line x1="' + M.l + '" x2="' + (W - M.r) + '" y1="' + y(v) + '" y2="' + y(v) + '" stroke="#f2f4f6"/><text x="' + (M.l - 8) + '" y="' + (y(v) + 4) + '" font-size="11" fill="#b0b8c1" text-anchor="end">' + v + "</text>";
      if (!mini) for (var rv = 5; rv <= 30; rv += 5) g += '<text x="' + (W - M.r + 8) + '" y="' + (yr(rv) + 4) + '" font-size="11" fill="#32B06A" opacity=".7">' + rv + "</text>";
      for (var s = 0; s <= xMax; s += (mini ? 120 : 60)) g += '<text x="' + x(s) + '" y="' + (H - 8) + '" font-size="11" fill="#b0b8c1" text-anchor="middle">' + (s / 60) + ":00</text>";
      var steps = F ? F.steps : [];
      if (!mini) {
        steps.forEach(function (st, k) { if (st.pre || st.from_s == null || st.to_s == null) return; g += '<rect x="' + x(st.from_s) + '" y="' + M.t + '" width="' + Math.max(3, x(st.to_s) - x(st.from_s)) + '" height="' + (H - M.t - M.b) + '" fill="#3376FB" opacity="' + (k % 2 ? .05 : .09) + '"/>'; });
        if (S.drag && S.drag.a != null && S.drag.b != null) { var a = Math.min(S.drag.a, S.drag.b), b = Math.max(S.drag.a, S.drag.b); g += '<rect x="' + x(a) + '" y="' + M.t + '" width="' + Math.max(2, x(b) - x(a)) + '" height="' + (H - M.t - M.b) + '" fill="#3376FB" opacity=".18"/>'; }
        g += path(et, y, 0, "#4e5968", 1.4);
        var tp = P0.tp_s, dr = P0.drop_s, rr = ror(bt);
        g += path(rr.map(function (v, i) { return (tp == null || i * 2 < tp + 30 || (dr != null && i * 2 > dr - 8) || v == null) ? null : Math.max(0, Math.min(30, v)); }), yr, 0, "#32B06A", 1.4);
        g += path(bt, y, 0, "#3376FB", 2.2);
        var lab = { 10: "TP", 1: "옐로", 2: "1차 크랙", 6: "배출" };
        [10, 1, 2, 6].forEach(function (t) { var ss = evAt(r, t); if (ss == null) return; var vv = btAt(r, ss); g += '<circle cx="' + x(ss) + '" cy="' + y(vv) + '" r="3.5" fill="#fff" stroke="#3376FB" stroke-width="2"/><text x="' + x(ss) + '" y="' + (y(vv) + (t === 10 ? 18 : 16)) + '" font-size="11" font-weight="600" fill="#8b95a1" text-anchor="middle">' + lab[t] + "</text>"; });
      } else g += path(bt, y, 0, "#b0b8c1", 1.8);
      if (tgt) {
        g += path(tgt, y, 1, "#F59F00", 2.4);
        var T = F.targets;
        var tps = [["투입", 0, T.charge_temp, "투입 " + t1(T.charge_temp) + "℃"], ["옐로", T.yellow_s, null, "옐로 " + mmss(T.yellow_s)], ["1차 크랙", T.fc_s, null, "1차 크랙 " + mmss(T.fc_s)], ["배출", T.drop_s, T.drop_temp, "배출 " + mmss(T.drop_s) + " · " + t1(T.drop_temp) + "℃"]];
        tps.forEach(function (q, i) {
          if (q[1] == null) return; var vv = q[2] != null ? q[2] : tgt[Math.min(tgt.length - 1, Math.round(q[1] / 2))]; if (vv == null) return;
          var cx = x(q[1]), cy = y(vv), sz = mini ? 4 : 5;
          g += '<rect x="' + (cx - sz) + '" y="' + (cy - sz) + '" width="' + (sz * 2) + '" height="' + (sz * 2) + '" transform="rotate(45 ' + cx + " " + cy + ')" fill="#fff" stroke="#F59F00" stroke-width="2.2"/>';
          if (!mini) g += '<text x="' + (cx + (i === 0 ? 10 : 0)) + '" y="' + (cy - 12) + '" font-size="12" font-weight="700" fill="#e8590c" text-anchor="' + (i === 0 ? "start" : "middle") + '">' + esc(q[3]) + "</text>";
        });
      }
      if (!mini) {
        var n = 0; steps.forEach(function (st) { n++; var cx = st.pre ? x(0) + 6 : x(((st.from_s || 0) + (st.to_s || st.from_s || 0)) / 2); g += '<circle cx="' + cx + '" cy="' + (M.t + 12) + '" r="10" fill="#3376FB"/><text x="' + cx + '" y="' + (M.t + 16) + '" font-size="11.5" font-weight="700" fill="#fff" text-anchor="middle">' + n + "</text>"; });
      } else {
        g += '<line x1="' + (M.l + 6) + '" x2="' + (M.l + 22) + '" y1="' + (M.t + 6) + '" y2="' + (M.t + 6) + '" stroke="#F59F00" stroke-width="2.4" stroke-dasharray="5 3"/><text x="' + (M.l + 27) + '" y="' + (M.t + 10) + '" font-size="11.5" font-weight="700" fill="#e8590c">목표</text><line x1="' + (M.l + 64) + '" x2="' + (M.l + 80) + '" y1="' + (M.t + 6) + '" y2="' + (M.t + 6) + '" stroke="#b0b8c1" stroke-width="2"/><text x="' + (M.l + 85) + '" y="' + (M.t + 10) + '" font-size="11.5" font-weight="700" fill="#8b95a1">지난번</text>';
      }
      box.innerHTML = '<svg width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + " " + H + '">' + g + "</svg>";
      box._x2s = function (px) { return Math.max(0, Math.min(xMax, (px - M.l) / (W - M.l - M.r) * xMax)); };
    }
  
    /* ── 데이터 ── */
    async function load() {
      var a = await sb.from("member_roasts").select("id,source,machine,center,equip,bean,title,charge_g,drop_g,roasted_at,member_id,reservation_id,log").eq("match_status", "matched").order("roasted_at", { ascending: false }).limit(300);
      if (a.error) throw a.error;
      S.roasts = a.data || [];
      var ids = Array.from(new Set(S.roasts.map(function (r) { return r.member_id; }).filter(Boolean)));
      if (ids.length) { var m = await sb.from("members").select("id,name,batch").in("id", ids); (m.data || []).forEach(function (x) { S.mem[x.id] = x; }); }
      var c = await sb.from("roast_coaching").select("*");
      if (c.error) throw c.error;
      S.coach = {}; (c.data || []).forEach(function (x) { S.coach[x.roast_id] = x; });
    }
    async function nextRes(memberId) {
      if (memberId in S.nextRes) return S.nextRes[memberId];
      var m = S.mem[memberId]; S.nextRes[memberId] = null; if (!m) return null;
      var d = new Date(), today = d.getFullYear() + "-" + p2(d.getMonth() + 1) + "-" + p2(d.getDate());
      try {
        var q = await sb.from("reservations").select("id,name,batch,res_date,res_time,center,space_equip,status").eq("name", m.name).gte("res_date", today).like("space_equip", "로스팅존%").eq("status", "예약완료").order("res_date", { ascending: true }).limit(10);
        S.nextRes[memberId] = ((q.data) || []).filter(function (r) { return digits(r.batch) === digits(m.batch); })[0] || null;
      } catch (e) {}
      return S.nextRes[memberId];
    }
    function memLabel(r) { var m = S.mem[r.member_id]; return m ? nb(m.name, m.batch) : "멤버"; }
    function equipLabel(r) { return String(r.center || "").replace(" 센터", "") + " " + (r.equip || ""); }
    function statusOf(r) { var c = S.coach[r.id]; return c ? c.status : "todo"; }
  
    /* ── 화면: 목록 ── */
    function renderSide() {
      var cnt = { todo: 0, draft: 0, sent: 0 }; S.roasts.forEach(function (r) { cnt[statusOf(r)]++; });
      var list = S.roasts.filter(function (r) { var s = statusOf(r); return S.filter === "all" || (S.sel && S.sel.id === r.id) || (S.filter === "todo" ? s !== "sent" : s === "sent"); });   // 고른 기록은 보낸 뒤에도 목록에 남김
      var tb = $("coTabs"), tabs = '<button class="co-chip' + (S.filter === "todo" ? " on" : "") + '" data-flt="todo">코칭 전 <b>' + (cnt.todo + cnt.draft) + "</b></button>" +
        '<button class="co-chip' + (S.filter === "sent" ? " on" : "") + '" data-flt="sent">코칭 완료 <b>' + cnt.sent + "</b></button>" +
        '<button class="co-chip' + (S.filter === "all" ? " on" : "") + '" data-flt="all">전체 <b>' + S.roasts.length + "</b></button>";
      var h = tb ? "" : '<div class="co-chips">' + tabs + "</div>"; if (tb) tb.innerHTML = tabs;
      if (!list.length) h += '<div class="co-empty">' + (S.filter === "sent" ? "보낸 코칭이 없어요" : "코칭할 로스팅 프로파일이 없어요") + "</div>";
      h += list.map(function (r) {
        var s = statusOf(r), P = points(r);
        var badge = s === "sent" ? '<span class="co-st s">코칭 완료</span>' : s === "draft" ? '<span class="co-st d">임시 저장</span>' : '<span class="co-st w">코칭 전</span>';
        return '<div class="co-it' + (S.sel && S.sel.id === r.id ? " on" : "") + '" data-rid="' + esc(r.id) + '"><div class="co-xn">' + esc(memLabel(r)) + " " + badge + '</div><div class="b">' + esc(r.bean || r.title || "생두 정보 없음") + '</div><div class="s">' + esc(shortDate(r.roasted_at) + " · " + equipLabel(r) + " · " + mmss(P.drop_s)) + "</div></div>";
      }).join("");
      $("coSide").innerHTML = h; $("coSide").parentNode.classList.toggle("emp", !list.length);
    }
  
    /* ── 화면: 상세 ── */
    function blankForm(r) {
      var c = S.coach[r.id], P = points(r);
      if (c) return { targets: Object.assign({}, c.targets || {}), steps: JSON.parse(JSON.stringify(c.steps || [])), note: c.note || "", ref: c.ref_roast_id || "", status: c.status };
      return { targets: { charge_temp: null, yellow_s: null, fc_s: null, drop_s: null, drop_temp: null }, steps: [], note: "", ref: "", status: "todo" };
    }
    function validate(T) {
      var e = [];
      ["charge_temp", "yellow_s", "fc_s", "drop_s", "drop_temp"].forEach(function (k) { if (T[k] == null) e.push(k); });
      if (T.yellow_s != null && T.fc_s != null && T.yellow_s >= T.fc_s) e.push("order");
      if (T.fc_s != null && T.drop_s != null && T.fc_s >= T.drop_s) e.push("order");
      return e;
    }
    function refOptions(r) {
      var toks = String(r.bean || "").toLowerCase().split(/\s+/).filter(function (w) { return w.length >= 2; });
      var score = function (x) { var b = String(x.bean || "").toLowerCase(); return toks.filter(function (w) { return b.indexOf(w) >= 0; }).length; };
      return S.roasts.filter(function (x) { return x.id !== r.id; }).map(function (x) { var sc = score(x); return { x: x, s: sc, g: sc > 0 ? 0 : x.member_id && x.member_id === r.member_id ? 1 : 2 }; })
        .sort(function (a, b) { return a.g - b.g || b.s - a.s || new Date(b.x.roasted_at) - new Date(a.x.roasted_at); }).slice(0, 40).map(function (o) { o.x.__g = o.g; return o.x; });
    }
    function ctxLine(r) { var mine = S.roasts.filter(function (x) { return x.id !== r.id && x.member_id && x.member_id === r.member_id; }).sort(function (a, b) { return new Date(b.roasted_at) - new Date(a.roasted_at); }), sent = mine.filter(function (x) { return S.coach[x.id] && S.coach[x.id].status === "sent"; });
      if (!mine.length) return '<div class="co-ctx"><span>이 멤버의 지난 로스팅이 없어요</span></div>';
      return '<div class="co-ctx' + (S.ctxOpen ? " op" : "") + '"><button id="coCtx">이 멤버 지난 코칭 <b>' + sent.length + "</b>건 · 지난 로스팅 <b>" + mine.length + "</b>건 <span>" + (S.ctxOpen ? "접기" : "펼치기") + "</span></button>" + (S.ctxOpen ? '<div class="co-ctxl">' + mine.slice(0, 5).map(function (x) { var c = S.coach[x.id], P2 = points(x); return '<div class="co-ctxr" data-rid="' + esc(x.id) + '"><span class="d">' + esc(shortDate(x.roasted_at)) + "</span><b>" + esc(x.bean || "생두 정보 없음") + '</b><span class="m">' + esc(["투입 " + t1(P2.charge_temp) + "℃", "1차 " + mmss(P2.fc_s), "배출 " + mmss(P2.drop_s)].join(" · ")) + "</span>" + (c && c.status === "sent" ? '<span class="st ok">코칭 보냄</span>' : c ? '<span class="st wa">임시 저장</span>' : '<span class="st">코칭 전</span>') + "</div>"; }).join("") + "</div>" : "") + "</div>"; }
    function renderMain() {
      var r = S.sel, box = $("coMain");
      if (!r) { box.innerHTML = '<div class="co-empty" style="padding:120px 0">왼쪽에서 로스팅 프로파일을 골라 주세요</div>'; $("coPv").innerHTML = ""; return; }
      var P = points(r), F = S.f, T = F.targets, bad = validate(T);
      var h = '<div class="co-h2">' + esc(r.bean || r.title || "생두 정보 없음") + "</div>" +
        '<div class="co-meta">' + esc([memLabel(r), kDate(r.roasted_at, true), (r.center || "") + " " + (r.equip || ""), r.charge_g ? "투입 " + Math.round(r.charge_g).toLocaleString() + "g" + (r.drop_g ? " → 배출 " + Math.round(r.drop_g).toLocaleString() + "g (감량 " + ((1 - r.drop_g / r.charge_g) * 100).toFixed(1) + "%)" : "") : ""].filter(Boolean).join(" · ")) + "</div>" +
        (r.source === "boost" ? '<div class="co-warn">S7X의 원두 온도는 표면(IR) 온도라 이지스터 기록과 숫자를 그대로 비교하면 안 돼요</div>' : "") +
        ctxLine(r) +
        '<div class="co-lg"><span><i style="border-color:#3376FB"></i>이번 원두 온도</span><span><i style="border-color:#4e5968"></i>드럼 온도</span><span><i style="border-color:#32B06A"></i>RoR</span><span><i style="border-color:#F59F00;border-top-style:dashed"></i>목표 원두 온도</span></div>' +
        '<div class="co-chart" id="coChart"></div>' +
        '<div class="co-sh"><b>1. 목표 지점</b><select class="co-sel sel" id="coRef"><option value="">레퍼런스에서 불러오기</option>' + (function () { var L = refOptions(r), G = ["같은 생두", "같은 멤버", "나머지"]; return [0, 1, 2].map(function (g) { var xs = L.filter(function (x) { return x.__g === g; }); return xs.length ? '<optgroup label="' + G[g] + '">' + xs.map(function (x) { return '<option value="' + esc(x.id) + '"' + (F.ref === x.id ? " selected" : "") + ">" + esc((x.bean || "생두 정보 없음") + " · " + shortDate(x.roasted_at) + " · " + equipLabel(x) + " · " + memLabel(x)) + "</option>"; }).join("") + "</optgroup>" : ""; }).join(""); })() + '</select><button class="co-same" id="coSame">이번 값 그대로</button></div>' +
        '<div class="co-tp">' +
        fld("charge_temp", "투입 온도", t1(T.charge_temp), "이번 " + t1(P.charge_temp) + "℃", "℃") +
        fld("yellow_s", "옐로", mmss(T.yellow_s), "이번 " + mmss(P.yellow_s)) +
        fld("fc_s", "1차 크랙", mmss(T.fc_s), "이번 " + mmss(P.fc_s)) +
        fld("drop_s", "배출 시간", mmss(T.drop_s), "이번 " + mmss(P.drop_s) + (T.fc_s != null && T.drop_s > T.fc_s ? " · 발달 " + mmss(T.drop_s - T.fc_s) + " (" + ((T.drop_s - T.fc_s) / T.drop_s * 100).toFixed(1) + "%)" : "")) +
        fld("drop_temp", "배출 온도", t1(T.drop_temp), "이번 " + t1(P.drop_temp) + "℃", "℃") +
        "</div>" +
        (bad.indexOf("order") >= 0 ? '<div class="co-err">옐로 → 1차 크랙 → 배출 순서로 시간이 늘어나야 해요</div>' : bad.length && S.tried ? '<div class="co-err">다섯 칸을 모두 채워 주세요. 시간은 4:40처럼 적어요</div>' : "") +
        '<div class="co-sh"><b>2. 구간별 조작</b><span>그래프에서 구간을 드래그해서 추가해요</span></div>' +
        F.steps.map(function (st, i) {
          return '<div class="co-c" data-i="' + i + '"><span class="co-pin">' + (i + 1) + '</span><div class="bd">' +
            (st.pre ? '<div class="rg"><span>투입 전</span></div>' : '<div class="rg"><input data-k="from_s" value="' + esc(mmss(st.from_s)) + '"><span class="co-xph">~</span><input data-k="to_s" value="' + esc(mmss(st.to_s)) + '"><span class="co-xph">' + esc(phase(st)) + "</span></div>") +
            '<input class="tx" data-k="text" placeholder="조작 (예: 화력 85 · 풍량 52 유지)" maxlength="80" value="' + esc(st.text) + '">' +
            '<input class="co-xwhy" data-k="why" placeholder="이유 (선택)" maxlength="120" value="' + esc(st.why) + '">' +
            '</div><button class="del" data-del="' + i + '">삭제</button></div>';
        }).join("") +
        '<div class="co-adds"><button class="co-add" id="coAddPre">투입 전 항목 추가</button><button class="co-add" id="coAdd">구간 추가</button></div>' +
        '<div class="co-sh"><b>3. 전체 코멘트</b><span>선택</span></div><textarea class="co-note" id="coNote" maxlength="600" placeholder="멤버에게 전할 말이 있으면 적어 주세요">' + esc(F.note) + "</textarea>" +
        '<div class="co-foot"><span class="co-xn">' + (F.status === "sent" ? "보낸 코칭이에요. 고친 뒤 다시 보낼 수 있어요" : "테스트 중이라 멤버 화면에는 아직 보이지 않아요") + '</span><div class="co-btns"><button class="co-btn co-xg" id="coSave">임시 저장</button><button class="co-btn co-xp" id="coSend"' + (bad.length ? " disabled" : "") + ">" + (F.status === "sent" ? "다시 보내기" : "멤버에게 코칭 보내기") + "</button></div></div>";
      box.innerHTML = h;
      drawChart(); renderPv();
    }
    function fld(k, l, v, now, unit) { var empty = S.f.targets[k] == null; return '<div class="co-f"><div class="l">' + l + '</div><input class="co-in' + (empty && S.tried ? " bad" : "") + '" data-t="' + k + '" value="' + esc(empty || v === "-" ? "" : v + (unit || "")) + '" placeholder="' + esc(now) + '"><div class="co-xnow">' + (empty ? "" : esc(now)) + "</div></div>"; }
    function phase(st) {
      var T = S.f.targets, a = st.from_s, b = st.to_s; if (a == null || b == null) return "";
      var mid = (a + b) / 2;
      if (T.fc_s != null && mid >= T.fc_s) return "· 발달";
      if (T.yellow_s != null && mid >= T.yellow_s) return "· 옐로 → 1차 크랙";
      return "· 투입 → 옐로";
    }
    function drawChart() {
      var c = $("coChart"); if (!c || !S.sel) return;
      chart(c, Math.max(560, c.clientWidth || 880), 400, S.sel, S.f, false);
    }
  
    /* ── 미리보기: 멤버의 다음 로스팅존 예약 카드 ── */
    async function renderPv() {
      var r = S.sel, box = $("coPv"); if (!r || !box) return;
      var F = S.f, T = F.targets, P = points(r), bad = validate(T);
      var res = await nextRes(r.member_id);
      if (S.sel !== r) return;
      var head = res ? '<span class="mo-badge">센터 예약</span><div class="mo-t">' + esc(res.center) + '</div><div class="mo-s">' + esc(kDate(res.res_date + "T00:00:00") + " | " + res.res_time) + '</div><div class="mo-d">' + esc(String(res.space_equip || "").replace("로스팅존", "로스팅존")) + "</div>"
        : '<span class="mo-badge">센터 예약</span><div class="mo-t">' + esc(r.center || "") + '</div><div class="mo-s">다음 로스팅존 예약 날짜 | 시간</div><div class="mo-d">로스팅존 (' + esc(r.equip || "") + ")</div>";
      var steps = F.steps.filter(function (s) { return s.text; });
      var h = '<div class="cap">멤버 화면 미리보기</div><div class="cap2">' + (res ? "이 멤버의 다음 로스팅존 예약 카드에 이렇게 보여요" : "이 멤버는 아직 다음 로스팅존 예약이 없어요. 예약하면 그 예약 카드에 이렇게 보여요") + '</div><div class="mo-card">' + head +
        '<div class="mo-goal"><div class="mo-gt">' + esc((r.bean || "") + " 로스팅 목표") + '</div><div class="mo-gd">교육 매니저가 ' + esc(shortDate(r.roasted_at)) + " 로스팅을 보고 정했어요</div>" +
        (bad.length ? "" : '<div id="coMini" style="margin-top:12px"></div>') +
        '<div class="mo-gp">' +
        '<div>투입 온도<span><b>' + t1(T.charge_temp) + "℃</b><em>지난번 " + t1(P.charge_temp) + "℃</em></span></div>" +
        "<div>옐로<span><b>" + mmss(T.yellow_s) + "</b><em>지난번 " + mmss(P.yellow_s) + "</em></span></div>" +
        "<div>1차 크랙<span><b>" + mmss(T.fc_s) + "</b><em>지난번 " + mmss(P.fc_s) + "</em></span></div>" +
        "<div>배출<span><b>" + mmss(T.drop_s) + " · " + t1(T.drop_temp) + "℃</b><em>지난번 " + mmss(P.drop_s) + "</em></span></div></div>" +
        (steps.length ? '<div style="margin-top:16px">' + steps.map(function (s) { return '<div class="mo-sp"><span class="tm">' + (s.pre ? "투입 전" : esc(mmss(s.from_s) + " ~ " + mmss(s.to_s))) + '</span><span class="tx">' + esc(s.text) + "</span></div>"; }).join("") + "</div>" : "") +
        (F.note ? '<div class="mo-nt">' + esc(F.note) + "</div>" : "") +
        "</div></div>";
      box.innerHTML = h;
      var m = $("coMini"); if (m) chart(m, 308, 180, r, F, true);
    }
  
    /* ── 저장 ── */
    async function save(send) {
      if (S.saving || !S.sel) return;
      var r = S.sel, F = S.f;
      if (send && validate(F.targets).length) { S.tried = true; renderMain(); toast("목표 지점 다섯 칸을 채워 주세요. 그대로 두려면 '이번 값 그대로'를 눌러요"); return; }
      S.saving = true;
      var row = { roast_id: r.id, member_id: r.member_id, ref_roast_id: F.ref || null, targets: F.targets,
        steps: F.steps.filter(function (s) { return s.pre || (s.from_s != null && s.to_s != null); }).map(function (s) { return { pre: !!s.pre, from_s: s.pre ? null : s.from_s, to_s: s.pre ? null : s.to_s, text: String(s.text || "").trim(), why: String(s.why || "").trim() }; }),
        note: String(F.note || "").trim() || null, updated_at: new Date().toISOString() };
      if (send) { row.status = "sent"; row.sent_at = new Date().toISOString(); } else if (!S.coach[r.id] || S.coach[r.id].status !== "sent") row.status = "draft";
      try {
        var q = await sb.from("roast_coaching").upsert(row, { onConflict: "roast_id" }).select().single();
        if (q.error) throw q.error;
        S.coach[r.id] = q.data; F.status = q.data.status;
        toast(send ? "코칭을 보냈어요" : "임시 저장했어요");
        renderSide(); renderMain();
      } catch (e) { console.error("[로스팅 코칭] 저장 실패", e); toast("저장하지 못했어요. 잠시 후 다시 시도해 주세요"); }
      finally { S.saving = false; }
    }
  
    /* ── 이벤트 ── */
    function select(id) {
      var r = S.roasts.filter(function (x) { return x.id === id; })[0]; if (!r) return;
      S.sel = r; S.f = blankForm(r); S.drag = null; S.tried = false;
      renderSide(); renderMain();
      try { history.replaceState(null, "", "#" + id); } catch (e) {}
    }
    function bind() {
      var root = $("wcCoach");
      root.addEventListener("click", function (e) {
        var t = e.target;
        var flt = t.closest("[data-flt]"); if (flt) { S.filter = flt.getAttribute("data-flt"); renderSide(); return; }
        var it = t.closest("[data-rid]"); if (it) { select(it.getAttribute("data-rid")); return; }
        if (t.id === "coAdd") { var T = S.f.targets; S.f.steps.push({ from_s: 0, to_s: T.yellow_s || 60, text: "", why: "" }); sortSteps(); renderMain(); return; }
        if (t.id === "coAddPre") { if (!S.f.steps.some(function (s) { return s.pre; })) S.f.steps.unshift({ pre: true, text: "", why: "" }); renderMain(); return; }
        var del = t.closest("[data-del]"); if (del) { S.f.steps.splice(+del.getAttribute("data-del"), 1); renderMain(); return; }
        if (t.id === "coSave") { save(false); return; }
        if (t.id === "coCtx" || t.closest("#coCtx")) { S.ctxOpen = !S.ctxOpen; renderMain(); return; }
        if (t.id === "coSame") { var P0 = points(S.sel); S.f.targets = { charge_temp: P0.charge_temp != null ? Math.round(P0.charge_temp * 10) / 10 : null, yellow_s: P0.yellow_s != null ? Math.round(P0.yellow_s) : null, fc_s: P0.fc_s != null ? Math.round(P0.fc_s) : null, drop_s: P0.drop_s != null ? Math.round(P0.drop_s) : null, drop_temp: P0.drop_temp != null ? Math.round(P0.drop_temp * 10) / 10 : null }; renderMain(); return; }
        if (t.id === "coSend") { save(true); return; }
      });
      root.addEventListener("change", function (e) {
        var t = e.target;
        if (t.id === "coRef") {
          S.f.ref = t.value; var x = S.roasts.filter(function (r) { return r.id === t.value; })[0];
          if (x) { var P = points(x); S.f.targets = { charge_temp: P.charge_temp != null ? Math.round(P.charge_temp * 10) / 10 : null, yellow_s: P.yellow_s != null ? Math.round(P.yellow_s) : null, fc_s: P.fc_s != null ? Math.round(P.fc_s) : null, drop_s: P.drop_s != null ? Math.round(P.drop_s) : null, drop_temp: P.drop_temp != null ? Math.round(P.drop_temp * 10) / 10 : null }; }
          renderMain(); return;
        }
        if (t.hasAttribute("data-t")) { var k = t.getAttribute("data-t"); S.f.targets[k] = /_s$/.test(k) ? parseT(t.value) : num(t.value); renderMain(); return; }
        var c = t.closest(".co-c"); if (c && t.hasAttribute("data-k")) {
          var st = S.f.steps[+c.getAttribute("data-i")], kk = t.getAttribute("data-k");
          if (kk === "from_s" || kk === "to_s") { var v = parseT(t.value); if (v != null) st[kk] = v; if (st.from_s != null && st.to_s != null && st.from_s > st.to_s) { var z = st.from_s; st.from_s = st.to_s; st.to_s = z; } sortSteps(); renderMain(); }
          else { st[kk] = t.value; drawChart(); renderPv(); }
        }
        if (t.id === "coNote") { S.f.note = t.value; renderPv(); }
      });
      root.addEventListener("input", function (e) {
        var t = e.target, c = t.closest(".co-c");
        if (c && (t.getAttribute("data-k") === "text" || t.getAttribute("data-k") === "why")) { S.f.steps[+c.getAttribute("data-i")][t.getAttribute("data-k")] = t.value; schedulePv(); }
        if (t.id === "coNote") { S.f.note = t.value; schedulePv(); }
      });
      // 그래프에서 구간 드래그 → 구간 추가
      root.addEventListener("mousedown", function (e) {
        var c = e.target.closest("#coChart"); if (!c || !c._x2s) return;
        var rc = c.getBoundingClientRect(); S.drag = { a: c._x2s(e.clientX - rc.left), b: null }; e.preventDefault();
      });
      if (docBound) return; docBound = true;
      document.addEventListener("mousemove", function (e) {
        if (!S.drag) return; var c = $("coChart"); if (!c) return; var rc = c.getBoundingClientRect();
        S.drag.b = c._x2s(e.clientX - rc.left); drawChart();
      });
      document.addEventListener("mouseup", function () {
        if (!S.drag) return; var d = S.drag; S.drag = null;
        if (d.b != null && Math.abs(d.b - d.a) >= 6) { S.f.steps.push({ from_s: Math.round(Math.min(d.a, d.b)), to_s: Math.round(Math.max(d.a, d.b)), text: "", why: "" }); sortSteps(); renderMain(); var ins = document.querySelectorAll("#coMain .co-c .tx"); var last = null; S.f.steps.forEach(function (s, i) { if (!s.text && !s.pre) last = i; }); if (last != null && ins[last]) ins[last].focus(); }
        else drawChart();
      });
      var rz = null; window.addEventListener("resize", function () { clearTimeout(rz); rz = setTimeout(drawChart, 120); });
    }
    var pvT = null; function schedulePv() { clearTimeout(pvT); pvT = setTimeout(renderPv, 250); }
    function sortSteps() { S.f.steps.sort(function (a, b) { return (a.pre ? -1 : a.from_s) - (b.pre ? -1 : b.from_s); }); }
  
    /* ── 시작 ── */
    window.__wcCoachMount = async function (host, client) {
      style(); sb = client; S.sel = null; S.f = null;
      host.innerHTML = '<div id="wcCoach"><div class="co-tabs" id="coTabs"></div><div class="co-wrap"><div class="co-side" id="coSide"></div><div class="co-mc"><div class="co-main" id="coMain"></div><div class="co-pv" id="coPv"></div></div></div></div>';
      bind();
      try { await load(); } catch (e) { $("coMain").innerHTML = '<div class="co-empty" style="padding:120px 0">로스팅 기록을 불러오지 못했어요. 잠시 후 새로고침해 주세요</div>'; return; }
      if (!$("coSide")) return;
      renderSide();
      var want = (location.hash || "").slice(1), first = S.roasts.filter(function (r) { return r.id === want; })[0] || S.roasts.filter(function (r) { return statusOf(r) !== "sent"; })[0];
      if (first) select(first.id); else renderMain();
    };
  })();
  
  function pageCoach(main) {
    main.innerHTML = '<div class="ph"><h1>로스팅 코칭</h1><span class="sub">수집된 로스팅 기록을 보고 다음 로스팅 목표와 구간별 조작을 정해요</span></div><div id="coHost" style="container-type:inline-size"></div>';
    window.__wcCoachMount($("#coHost", main), sb);
  }
  /* ---------- 상담 › 가입 신청 · 상담 ---------- */
  var AP = { list: [], loadedAt: 0, bc: {}, admins: {} };
  var AST = ["대기", "상담 일정 조율 중", "상담 일정 확정", "설문 완료", "상담 완료", "미가입"], AJN = [["", "미정"], ["고민 중", "고민 중"], ["가입 완료", "가입 완료"], ["다음 기수 희망", "다음 기수 희망"], ["연락 두절", "연락 두절"], ["연락 후 미가입", "연락 후 미가입"], ["상담 후 미가입", "상담 후 미가입"]];
  var NEGJ = ["연락 두절", "연락 후 미가입", "상담 후 미가입"];
  var STG = [["act", "진행 중", ["대기", "상담 일정 조율 중", "상담 일정 확정", "설문 완료"]], ["wait", "대기", ["대기"]], ["coord", "일정 조율 중", ["상담 일정 조율 중"]], ["conf", "일정 확정 · 설문 완료", ["상담 일정 확정", "설문 완료"]], ["done", "상담 완료", ["상담 완료"]], ["no", "미가입", ["미가입"]], ["all", "전체", null]];
  function cl(v) { return v == null || v === "null" || v === "undefined" ? "" : String(v).trim(); }
  function batchPeriod(b) { var n = bn(b); if (!n) return null; var s = AP.bc[b] ? new Date(AP.bc[b] + "T00:00:00") : (function () { var d = new Date(2026, 4, 1); d.setMonth(d.getMonth() + (n - 34) * 2); return d; })(); var e = new Date(s); e.setMonth(e.getMonth() + 6); e.setDate(e.getDate() - 1); var c = new Date(s); c.setDate(c.getDate() + 14); return { start: f8(s), end: f8(e), close: f8(c), saved: !!AP.bc[b] }; }
  async function loadApps(force) {
    if (!force && Date.now() - AP.loadedAt < 60000) return true;
    var r = await Promise.all([sb.from("applications").select("*").order("created_at", { ascending: false }).limit(3000), sb.from("batch_config").select("batch,start_date").order("start_date", { ascending: false })]);
    if (r[0].error) return false; AP.list = r[0].data || []; AP.bc = {}; AP.latest = null; (r[1].data || []).forEach(function (x) { AP.bc[x.batch] = x.start_date; if (!AP.latest) AP.latest = x.batch; });
    if (!AP.adminsLoaded) { AP.adminsLoaded = true; try { var a = await sb.rpc("wc_admin_list"); (a.data || []).forEach(function (x) { AP.admins[x.email] = x.name; }); } catch (e) {} }
    AP.loadedAt = Date.now(); return true;
  }
  function contactOf(a) { var e = cl(a.contact_owner_email); return e ? (AP.admins[e] || "") : ""; }
  function callInfo(a) { var t = cl(a.call_time); if (!t) return null; if (/^\d{4}-\d{2}-\d{2}/.test(t)) { var p = t.split(" "), tm = p[1] || ""; var h = tm ? +tm.slice(0, 2) : null; return { set: true, date: p[0], time: tm, label: md(p[0]) + (tm ? " " + tm.slice(0, 5) : ""), msg: mdK(p[0]) + (tm ? " " + (h >= 12 ? "오후 " : "오전 ") + ((h % 12) || 12) + ":" + tm.slice(3, 5) : "") }; } return { set: false, label: t }; }

  async function pageApps(main) {
    if (!AP.loadedAt) main.innerHTML = '<div class="ph"><h1>신청 목록</h1><span class="sub">불러오는 중</span></div>';
    var ok = await loadApps(false); if (st.page !== "ops/applications") return;
    if (!ok) { main.innerHTML = '<div class="ph"><h1>신청 목록</h1></div><div class="card empty"><b>불러오지 못했어요</b>새로고침해 주세요.</div>'; return; }
    drawApps(main);
  }
  function apBatches() { var m = {}; AP.list.forEach(function (a) { if (a.desired_batch) m[a.desired_batch] = 1; }); return Object.keys(m).sort(function (a, b) { return bn(b) - bn(a); }); }
  function curBatch() { var b = st.q.get("batch"); if (b) return b; var bs = apBatches(); return AP.latest && bs.indexOf(AP.latest) > -1 ? AP.latest : (bs[0] || "all"); }
  function apBadges(a) { // 이름 옆 태그는 1개만: 가입 완료 > 이관 > 연락 두절 이력 > 설문 > 이전 신청
    var ph = dg(a.phone), cm = String(a.admin_memo || "").split("|||").filter(function (m) { return m.indexOf("[자동]") > -1 && m.indexOf("이관") > -1; }).pop(), mm = cm && cm.match(/(\d+기)\s*→\s*(\d+기)/);
    if (mm) return '<span class="tg mu">' + esc(mm[1]) + "에서 이관</span>";
    if (ph && AP.list.some(function (x) { return x.id !== a.id && dg(x.phone) === ph && (x.status === "연락 두절" || x.join_status === "연락 두절"); })) return '<span class="tg er">연락 두절 이력</span>';
    return "";
  }
  function apStage(a) { var s = a.status || "대기"; return s === "대기" ? 0 : s === "상담 일정 조율 중" ? 1 : (s === "상담 일정 확정" || s === "설문 완료") ? 2 : s === "상담 완료" ? (a.join_status === "가입 완료" ? 4 : 3) : 4; }
  function apSt(a) { var s = a.status || "대기", j = a.join_status || "", t, c;
    if (j === "가입 완료") { t = j; c = "ok"; } else if (s === "미가입" || /미가입/.test(j)) { t = j && j !== "미가입" ? j : "미가입"; c = "er"; } else if (s === "상담 완료" && j) { t = j; c = j === "고민 중" ? "wa" : j === "연락 두절" ? "" : "bl"; }
    else { t = s === "상담 일정 조율 중" ? "일정 조율 중" : (s === "상담 일정 확정" || s === "설문 완료") ? "일정 확정" : s; c = s === "대기" || s === "연락 두절" ? "" : s === "상담 일정 조율 중" ? "wa" : "bl"; }
    var stp = j === "가입 완료" ? 5 : (s === "미가입" || /미가입/.test(j) || j === "연락 두절") ? 0 : apStage(a) + 1;
    return '<div class="stage2"><span class="st ' + c + '">' + esc(t) + "</span>" + (stp ? '<span class="tsub">5단계 중 ' + stp + "단계</span>" : "") + "</div>"; }
  var APF = [["act", "진행 중"], ["wait", "대기"], ["coord", "일정 조율 중"], ["conf", "일정 확정 · 설문 완료"], ["done", "상담 완료"], ["no", "미가입 전체"], ["no1", "미가입 · 연락 두절"], ["no2", "미가입 · 연락 후"], ["no3", "미가입 · 상담 후"], ["all", "전체"]];
  var APT = [["new", "새 신청"], ["nodate", "일정 미정"], ["today", "오늘 상담"], ["nores", "결과 미입력"], ["think", "고민 중"]];
  function apIs(a, k) { var s = a.status || "대기", j = a.join_status || "", c = callInfo(a), td = ymd(new Date()), cf = s === "상담 일정 확정" || s === "설문 완료";
    switch (k) {
      case "act": return ["대기", "상담 일정 조율 중", "상담 일정 확정", "설문 완료"].indexOf(s) > -1;
      case "wait": case "new": return s === "대기";
      case "coord": return s === "상담 일정 조율 중";
      case "conf": return cf;
      case "done": return s === "상담 완료";
      case "no": return s === "미가입";
      case "no1": return s === "미가입" && j === "연락 두절";
      case "no2": return s === "미가입" && j === "연락 후 미가입";
      case "no3": return s === "미가입" && j === "상담 후 미가입";
      case "nodate": return s === "상담 일정 조율 중" || (cf && !(c && c.set));
      case "today": return cf && c && c.set && c.date === td;
      case "nores": return (cf && c && c.set && c.date < td) || (s === "상담 완료" && !j);
      case "think": return s === "상담 완료" && j === "고민 중";
      case "joined": return j === "가입 완료";
      case "todo": return apIs(a, "new") || apIs(a, "nodate") || apIs(a, "today") || apIs(a, "nores");
      default: return true; } }
  function apNext(a) { var s = a.status || "대기", j = a.join_status || "", c = callInfo(a), td = ymd(new Date());
    if (s === "미가입" || j === "가입 완료") return null;
    if (s === "대기" || s === "상담 일정 조율 중" || !(c && c.set) && s !== "상담 완료") return ["sch", "일정 잡기", "weak"];
    if (s === "상담 완료") return ["res", "결과 입력", "pri"];
    if (c.date <= td) return ["res", "결과 입력", "pri"];
    return ["msg", "안내 메시지", "weak"]; }
  function drawApps(main) {
    var batch = curBatch(), q = (st.q.get("q") || "").trim().toLowerCase(), qd = q.replace(/\D/g, ""), stg = st.q.get("stage") || "todo", own = st.q.get("own") || "";
    var base = q ? AP.list.filter(function (a) { return (a.name && a.name.toLowerCase().indexOf(q) > -1) || (qd && dg(a.phone).indexOf(qd) > -1); }) : AP.list.filter(function (a) { return batch === "all" || a.desired_batch === batch; });
    if (own) base = base.filter(function (a) { return own === "-" ? !cl(a.counselor_name) : cl(a.counselor_name) === own; });
    var total = base.length, joined = base.filter(function (d) { return d.join_status === "가입 완료"; }).length, today = ymd(new Date());
    var cnt = function (k) { return base.filter(function (a) { return apIs(a, k); }).length; };
    var bp = batch !== "all" && !q ? batchPeriod(batch) : null, owners = {}; Object.keys(AP.admins).forEach(function (k) { owners[AP.admins[k]] = 1; }); AP.list.forEach(function (a) { var c = cl(a.counselor_name); if (c) owners[c] = 1; });
    var inTodo = stg === "todo" || ["new", "nodate", "today", "nores"].indexOf(stg) > -1, inNo = /^no\d?$/.test(stg), inDone = stg === "done" || stg === "think" || stg === "joined", tabOn = inTodo ? "todo" : inNo ? "no" : inDone ? "done" : stg; /* 고민 중 · 가입은 상담 완료 탭 안의 묶음으로만 보여요 */
    var callKey = function (a) { var c = callInfo(a); return c && c.set ? c.date + (c.time || "") : "~"; };
    var byCall = function (x, y) { var ka = callKey(x), kb = callKey(y); return ka !== kb ? (ka < kb ? -1 : 1) : new Date(x.created_at) - new Date(y.created_at); };
    var byNew = function (x, y) { return new Date(x.created_at) - new Date(y.created_at); }, byRecent = function (x, y) { return new Date(y.created_at) - new Date(x.created_at); };
    // [키, 제목, 색, 한 줄 설명, 거르는 조건, 정렬]
    var S = {
      todo: [["today", "오늘 상담", "var(--bl)", "상담이 끝나면 결과를 남겨 주세요", "today", byCall], ["nores", "결과 입력", "var(--er)", "상담은 끝났는데 결과가 없어요", "nores", byCall], ["new", "연락 전 새 신청", "var(--wa)", "신청한 순서대로 연락해요", "new", byNew], ["nodate", "일정 미정", "#FFB54C", "상담 날짜를 정해 주세요", "nodate", byNew]],
      act: [["wait", "대기", "var(--er)", "아직 연락하지 않았어요", "wait", byNew], ["coord", "일정 조율 중", "var(--wa)", "", "coord", byNew], ["conf", "일정 확정 · 설문 완료", "var(--bl)", "", "conf", byCall]],
      done: [["d0", "결과 입력", "var(--er)", "결과를 적어야 가입 단계로 넘어가요", function (a) { return apIs(a, "done") && !a.join_status; }, byCall], ["d1", "고민 중", "#FFB54C", "다시 연락할 날을 정해요", "think", byCall], ["d2", "가입 완료", "var(--ok)", "", "joined", byRecent], ["d3", "그 밖의 결과", "var(--t4)", "", function (a) { return apIs(a, "done") && a.join_status && ["고민 중", "가입 완료"].indexOf(a.join_status) < 0; }, byRecent]],
      think: [["t", "고민 중", "#FFB54C", "다시 연락할 날을 정해요", "think", byCall]],
      joined: [["j", "가입 완료", "var(--ok)", "", "joined", byRecent]],
      no: [["no1", "연락 두절", "var(--t4)", "", "no1", byRecent], ["no2", "연락 후 미가입", "var(--t4)", "", "no2", byRecent], ["no3", "상담 후 미가입", "var(--t4)", "", "no3", byRecent], ["no0", "미가입", "var(--t4)", "", function (a) { return apIs(a, "no") && !apIs(a, "no1") && !apIs(a, "no2") && !apIs(a, "no3"); }, byRecent]],
      all: [["a0", "대기", "var(--er)", "", "wait", byNew], ["a1", "일정 조율 중", "var(--wa)", "", "coord", byNew], ["a2", "일정 확정 · 설문 완료", "var(--bl)", "", "conf", byCall], ["a3", "상담 완료", "#FFB54C", "", function (a) { return apIs(a, "done") && a.join_status !== "가입 완료"; }, byCall], ["a4", "가입 완료", "var(--ok)", "", "joined", byRecent], ["a5", "미가입", "var(--t4)", "", "no", byRecent]]
    };
    var only = { think: "d1", joined: "d2" }[stg] || stg, secs = (S[tabOn] || S.all).filter(function (x) { return !(inTodo && stg !== "todo" && x[0] !== stg) && !(inNo && stg !== "no" && x[0] !== stg) && !(inDone && stg !== "done" && x[0] !== only); });
    var used = {}, groups = secs.map(function (x) { var f = typeof x[4] === "function" ? x[4] : function (a) { return apIs(a, x[4]); }; var L = base.filter(function (a) { return !used[a.id] && f(a); }).sort(x[5]); L.forEach(function (a) { used[a.id] = 1; }); return { s: x, L: L }; }).filter(function (g) { return g.L.length; });
    var shown = groups.reduce(function (n, g) { return n + g.L.length; }, 0);
    // 요약 막대
    var B = [["대기", "wait", "#F04452"], ["상담 진행", function (a) { return apIs(a, "coord") || apIs(a, "conf"); }, "#E08600"], ["결과 입력 전", function (a) { return apIs(a, "done") && !a.join_status; }, "#FF8A95"], ["고민 중", "think", "#FFB54C"], ["가입", "joined", "#32B06A"], ["미가입", "no", "#C9CED4"]].map(function (b) { var f = typeof b[1] === "function" ? b[1] : function (a) { return apIs(a, b[1]); }; return [b[0], base.filter(f).length, b[2]]; });
    var nT = cnt("today"), nR = cnt("nores"), nN = cnt("new");
    var cell = function (a) { var c = callInfo(a), cs = cl(a.counselor_name), nx = apNext(a), sv = a.survey_job || a.survey_edu, ai = attrInfo(a), ch = ai && ai.kind === "ad" ? ai.real : cl(a.survey_channel || a.acquisition_channel), td = c && c.set && c.date === today, late = c && c.set && c.date < today && apIs(a, "nores");
      return '<tr class="click' + (st.q.get("app") === String(a.id) ? " on" : "") + '" data-app="' + esc(a.id) + '"><td><div class="apn">' + nbH(a.name || "이름 없음", a.desired_batch || "") + " " + apBadges(a) + '</div><div class="tsub">' + esc([String(a.desired_center || "").replace(" 센터", "") || "센터 미정", sv ? "설문 완료" : "설문 전"].join(" · ")) + "</div></td>" +
        '<td class="c2">' + (esc(ch) || '<span class="c3">–</span>') + '</td><td class="c2 nw">' + esc(dD(a.created_at)) + "</td>" +
        '<td class="nw">' + (c ? (c.set ? (td ? '<b class="cpb">' + esc(c.time || "시간 미정") + '</b><span class="tg">오늘</span>' : '<span class="' + (late ? "er2" : "") + '">' + esc(dD(c.date) + " " + (c.time || "")) + "</span>") : '<span class="c3">' + esc(c.label) + " 희망</span>") : '<span class="c3">정하지 않음</span>') + "</td>" +
        '<td class="nw">' + (cs ? esc(cs) : '<span class="c3">미정</span>') + "</td><td>" + apSt(a) + '</td><td class="r">' + (nx ? '<button class="btn sm ' + nx[2] + '" data-apdo="' + nx[0] + ":" + esc(a.id) + '">' + nx[1] + "</button>" : "") + "</td></tr>"; };
    var TB = [["todo", "할 일", cnt("todo")], ["act", "진행 중", cnt("act")], ["done", "상담 완료", cnt("done")], ["no", "미가입", cnt("no")], ["all", "전체", total]];
    main.innerHTML = '<div class="ph"><h1>신청 목록</h1><div class="btns" style="position:relative"><select class="sel" data-f="batch"' + (q ? " disabled" : "") + '><option value="all"' + (batch === "all" ? " selected" : "") + ">전체 기수</option>" + apBatches().map(function (x) { return "<option" + (x === batch ? " selected" : "") + ">" + esc(x) + "</option>"; }).join("") + '</select><button class="btn md weak menu-dots" data-apmenu="1" aria-label="더 보기">' + ICON.dots + "</button></div></div>" +
      '<div class="card xsum"><div><p class="k">' + esc(q ? "검색 결과" : batch === "all" ? "전체 기수" : batch + (bp ? " · 모집 마감 " + dL(bp.close) : "")) + '</p><p class="h2x">신청 ' + total + "명 · 가입 " + joined + '명</p><p class="ks">전환율 ' + (total ? Math.round(joined / total * 100) : 0) + "%</p></div>" +
        '<div><div class="sbar">' + B.filter(function (b) { return b[1]; }).map(function (b) { return '<i style="flex:' + b[1] + ";background:" + b[2] + '"></i>'; }).join("") + '</div><div class="leg">' + B.map(function (b) { return '<span><i style="background:' + b[2] + '"></i>' + b[0] + "<b>" + b[1] + "</b></span>"; }).join("") + "</div></div>" +
        '<div class="xtodo"><p class="k">지금 할 일</p><p class="b1x">' + (nT ? "오늘 상담 " + nT + "건" : nR ? "결과 입력 " + nR + "건" : nN ? "연락 " + nN + "건" : "다 처리했어요") + '</p><p class="ks">' + [nT && nR ? "결과 입력 " + nR + "건" : "", (nT || nR) && nN ? "연락 " + nN + "건" : ""].filter(Boolean).join(" · ") + "</p></div></div>" +
      '<div class="seg2 aptabs">' + TB.map(function (x) { return '<button class="' + (x[0] === tabOn ? "on" : "") + '" data-stage="' + x[0] + '">' + x[1] + "<b>" + x[2] + "</b></button>"; }).join("") + "</div>" +
      '<div class="fb"><label class="inp">' + ICON.search + '<input data-f="q" placeholder="이름, 연락처로 찾기" value="' + esc(st.q.get("q") || "") + '"></label><select class="sel" data-f="own"><option value="">담당 전체</option>' + Object.keys(owners).sort().map(function (x) { return "<option" + (x === own ? " selected" : "") + ">" + esc(x) + "</option>"; }).join("") + '<option value="-"' + (own === "-" ? " selected" : "") + ">담당 미정</option></select>" +
        (inTodo && stg !== "todo" || inNo && stg !== "no" || inDone && stg !== "done" ? '<button class="chip on" data-stage="' + tabOn + '">' + esc(secs[0] ? secs[0][1] : "") + " 묶음만 보는 중 " + ICON.x + "</button>" : "") + '<span class="sum1">' + shown + "건</span></div>" +
      '<div class="card"><table class="ap fx ag3"><colgroup><col style="width:21%"><col style="width:15%"><col style="width:11%"><col style="width:16%"><col style="width:9%"><col style="width:14%"><col></colgroup><tr><th>신청자</th><th>유입</th><th>신청일</th><th>상담 일정</th><th>담당</th><th>단계</th><th class="r">다음 할 일</th></tr>' +
      (groups.length ? groups.map(function (g) { return '<tr class="grp"><td colspan="7"><i style="background:' + g.s[2] + '"></i><b>' + esc(g.s[1]) + "</b><em>" + g.L.length + "</em>" + (g.s[3] ? '<span class="tsub">' + esc(g.s[3]) + "</span>" : "") + "</td></tr>" + g.L.map(cell).join(""); }).join("") : '<tr><td colspan="7" class="empty">' + (q ? "찾는 신청이 없어요" : tabOn === "todo" ? "처리할 신청이 없어요" : "이 단계에 있는 신청이 없어요") + "</td></tr>") + "</table></div>";
    var tm; var inp = $('[data-f="q"]', main); inp.addEventListener("input", function () { clearTimeout(tm); tm = setTimeout(function () { var qq = new URLSearchParams(location.search); inp.value.trim() ? qq.set("q", inp.value.trim()) : qq.delete("q"); history.replaceState(null, "", location.pathname + "?" + qq.toString()); readUrl(); drawApps(main); var n = $('[data-f="q"]', main); n.focus(); n.setSelectionRange(n.value.length, n.value.length); }, 250); });
    $$("select[data-f]", main).forEach(function (el) { el.addEventListener("change", function () { setQ(el.getAttribute("data-f"), el.value); drawApps(main); }); });
    $$("[data-stage]", main).forEach(function (b) { b.addEventListener("click", function () { setQ("stage", b.getAttribute("data-stage") === "todo" ? null : b.getAttribute("data-stage")); drawApps(main); }); });
    $$("[data-apdo]", main).forEach(function (b) { b.addEventListener("click", function (e) { e.stopPropagation(); var p = b.getAttribute("data-apdo").split(":"), id = p.slice(1).join(":"); APN.id = null; if (p[0] === "msg") { var a0 = apById(id), c0 = callInfo(a0); return msgBox(a0, (c0.msg || c0.label).replace(/^(\d+)월 (\d+)일 \((.)\)/, "$1월 $2일($3),")); } setQ("app", id); }); });
    $("[data-apmenu]", main).addEventListener("click", function (e) { e.stopPropagation(); var w = e.currentTarget.parentNode, old = $(".pop2", w); if (old) return old.remove(); var p = document.createElement("div"); p.className = "pop2"; p.innerHTML = '<button data-act="apcsv">목록 내려받기</button>' + (bp ? '<button data-act="bcfg">' + esc(batch) + " 기수 설정</button>" : ""); w.appendChild(p); setTimeout(function () { document.addEventListener("click", function h() { p.remove(); document.removeEventListener("click", h); }); }, 0); });
    $$("tr[data-app]", main).forEach(function (tr) { tr.addEventListener("click", function () { var qq = new URLSearchParams(location.search); qq.set("app", tr.getAttribute("data-app")); history.pushState(null, "", location.pathname + "?" + qq.toString()); readUrl(); renderOverlay(); }); });
    renderOverlay();
  }

  function apById(id) { return AP.list.filter(function (a) { return String(a.id) === String(id); })[0]; }
  function apRefresh() { if (st.page === "ops/applications") { var m = $(".main"); if (m) drawApps(m); } else render(); }
  /* 진행 상태: 지금 페이지와 같아요. 조율 중 · 확정 · 설문 완료로 바꾸면 담당자(필수)와 일정을 받아요 */
  async function apStatus(id, v, el) {
    var a = apById(id); if (!a) return; var prev = a.status || "대기";
    var r = await sb.from("applications").update({ status: v }).eq("id", id); if (r.error) { if (el) el.value = prev; return toast("상태를 바꾸지 못했어요. 다시 시도해 주세요"); }
    a.status = v; if (["상담 일정 조율 중", "상담 일정 확정", "설문 완료"].indexOf(v) > -1) { apRefresh(); return schedBox(a); }
    toast("진행 상태를 바꿨어요"); apRefresh();
  }
  function schedBox(a) {
    var c = callInfo(a) || {}, cs = cl(a.counselor_name), names = Object.keys(AP.admins).map(function (k) { return AP.admins[k]; });
    var box = document.createElement("div"); box.className = "cmd";
    box.innerHTML = '<div class="box cf"><h3>상담 일정 · 담당</h3><p class="tsub">' + esc(nb(a.name, a.desired_batch)) + ' · 담당자는 꼭 적어 주세요. 일정은 정해지면 넣어요</p>' +
      '<div class="frm"><label>상담 담당</label><input class="dinp w" data-sc="cs" list="wcAdm" value="' + esc(cs) + '" placeholder="이름"><datalist id="wcAdm">' + names.map(function (n) { return '<option value="' + esc(n) + '">'; }).join("") + '</datalist>' +
      '<label>상담 날짜</label><input type="date" class="dinp w" data-sc="d" value="' + esc(c.set ? c.date : "") + '"><label>상담 시간</label><input type="time" class="dinp w" data-sc="t" value="' + esc(c.set ? c.time : "") + '"></div>' +
      (c.set === false ? '<p class="tsub">신청 때 적은 통화 선호 시간: ' + esc(c.label) + "</p>" : "") + '<div class="row2"><button class="btn lg weak" data-cl="1">닫기</button><button class="btn lg pri" data-ok="1">저장</button></div></div>';
    root.appendChild(box); var close = function () { box.remove(); };
    box.addEventListener("click", async function (e) { if (e.target === box || e.target.closest("[data-cl]")) return close(); if (!e.target.closest("[data-ok]")) return;
      var csv = $('[data-sc="cs"]', box).value.trim(), d = $('[data-sc="d"]', box).value, t = $('[data-sc="t"]', box).value; if (!csv) { $('[data-sc="cs"]', box).focus(); return toast("상담 담당자를 적어 주세요"); }
      var ct = [d, t].filter(Boolean).join(" "); var r = await sb.from("applications").update({ call_time: ct || null, counselor_name: csv }).eq("id", a.id); if (r.error) return toast("저장하지 못했어요. 다시 시도해 주세요");
      a.call_time = ct; a.counselor_name = csv; close(); apRefresh(); if (!d) return toast("담당자를 지정했어요");
      var when = callInfo(a).label.replace(/^(\d+)월 (\d+)일 \((.)\)/, "$1월 $2일($3),"); msgBox(a, when); });
  }
  async function surveyUrl(id) { try { var r = await sb.rpc("ensure_survey_code", { p_id: id }); if (!r.error && r.data) return "https://www.wecoffee.co.kr/survey?c=" + r.data; } catch (e) {} return "https://www.wecoffee.co.kr/survey?uid=" + id; }
  async function msgBox(a, when) {
    var url = await surveyUrl(a.id), txt = apMsg(a, when || "미정", url), box = document.createElement("div"); box.className = "cmd";
    box.innerHTML = '<div class="box cf"><h3>상담 안내 메시지</h3><p class="tsub">복사해서 ' + esc(a.name || "") + ' 님께 보내 주세요</p><textarea class="msg" readonly>' + esc(txt) + '</textarea><div class="row2"><button class="btn lg weak" data-cl="1">닫기</button><button class="btn lg pri" data-ok="1">복사</button></div></div>';
    root.appendChild(box); box.addEventListener("click", function (e) { if (e.target === box || e.target.closest("[data-cl]")) return box.remove(); if (e.target.closest("[data-ok]")) { navigator.clipboard.writeText(txt).then(function () { toast("메시지를 복사했어요"); box.remove(); }, function () { $("textarea", box).select(); toast("복사가 안 돼요. 직접 선택해서 복사해 주세요"); }); } });
  }
  /* 가입 여부: 지금 페이지(updateAppStatus + 이관 기록)와 같은 동작 */
  async function apJoin(id, v, el) {
    var a = apById(id); if (!a) return; var prev = a.join_status || ""; if (prev === v) return; if (el) el.value = prev;
    var who = esc(nb(a.name, a.desired_batch));
    var memOf = async function () { var q = await sb.from("members").select("id,phone,batch").ilike("phone", "%" + dg(a.phone).slice(-8)); return (q.data || []).filter(function (m) { return dg(m.phone) === dg(a.phone); }); };
    if (v === "다음 기수 희망") {
      var mm = String(a.desired_batch || "").trim().match(/^(\d+)\s*기$/); if (!mm) return toast("희망 기수가 '37기' 형식이 아니라 옮기지 못했어요. 희망 기수를 고친 뒤 다시 바꿔 주세요");
      var nb = (+mm[1] + 1) + "기", wasJoined = prev === "가입 완료";
      return confirmBox("다음 기수로 옮기기", "<p>" + who + "을 <b>" + nb + "</b>로 옮길까요?</p><p class=\"tsub\">" + (wasJoined ? "가입 완료를 취소하고 멤버 리스트에서도 빼요. " : "") + "진행 상태는 대기로, 일정과 담당은 비워요. 상담 기록은 그대로 남아요.</p>", "옮기기", async function () {
        if (wasJoined) { var ms = (await memOf()).filter(function (m) { return String(m.batch || "").replace(/[\[\]]/g, "") === a.desired_batch; }); for (var i = 0; i < ms.length; i++) await sb.from("members").delete().eq("id", ms[i].id); MB.loadedAt = 0; }
        var post = a.status === "상담 완료", cs = cl(a.counselor_name), co = contactOf(a), wh = post ? (cs || co) : co;
        var auto = "[자동] " + ymd(new Date()) + " " + a.desired_batch + " → " + nb + " 이관 (다음 기수 희망 · " + (post ? "상담 후" : "연락 후") + (wh ? " · 담당 " + wh : "") + ")";
        var memo = a.admin_memo ? a.admin_memo + "|||" + auto : auto;
        var r = await sb.from("applications").update({ desired_batch: nb, status: "대기", call_time: null, counselor_name: null, join_status: v, admin_memo: memo }).eq("id", a.id); if (r.error) return toast("옮기지 못했어요. 다시 시도해 주세요");
        Object.assign(a, { desired_batch: nb, status: "대기", call_time: null, counselor_name: null, join_status: v, admin_memo: memo }); toast(nb + "로 옮겼어요. 상담 기록은 그대로 남아 있어요"); apRefresh(); });
    }
    if (prev === "가입 완료") return confirmBox("가입 여부 변경", "<p>" + who + "의 가입 여부를 <b>" + esc(v || "미정") + "</b>로 바꿀까요?</p><p class=\"tsub\">멤버 리스트에서도 빠져요.</p>", "바꾸고 멤버에서 빼기", async function () {
      var upd = { join_status: v }; if (NEGJ.indexOf(v) > -1) upd.status = "미가입"; var r = await sb.from("applications").update(upd).eq("id", a.id); if (r.error) return toast("바꾸지 못했어요. 다시 시도해 주세요"); Object.assign(a, upd);
      var ms = await memOf(); for (var i = 0; i < ms.length; i++) await sb.from("members").delete().eq("id", ms[i].id); MB.loadedAt = 0; toast(ms.length ? a.name + " 님을 멤버 리스트에서 뺐어요" : "가입 여부를 바꿨어요"); apRefresh(); });
    var upd = { join_status: v }; if (NEGJ.indexOf(v) > -1) upd.status = "미가입";
    if (v !== "가입 완료") { var r = await sb.from("applications").update(upd).eq("id", a.id); if (r.error) return toast("바꾸지 못했어요. 다시 시도해 주세요"); Object.assign(a, upd); toast(upd.status ? "가입 여부를 바꾸고 진행 상태를 미가입으로 옮겼어요" : "가입 여부를 바꿨어요"); return apRefresh(); }
    // 가입 완료: 35기부터 멤버 자동 등록. 종료일은 같은 기수 멤버 → 기수 시작일 +6개월 -1일 순서
    var n = bn(a.desired_batch), ex = n >= 35 ? await memOf() : [], end = null;
    if (n >= 35 && !ex.length) { await loadMem(false); var same = MB.list.filter(function (m) { return m.batch === a.desired_batch && m.end_date; })[0]; if (same) end = same.end_date; else if (AP.bc[a.desired_batch]) end = batchPeriod(a.desired_batch).end; }
    var go = async function (endDate) {
      var r = await sb.from("applications").update(upd).eq("id", a.id); if (r.error) return toast("바꾸지 못했어요. 다시 시도해 주세요"); a.join_status = v;
      if (n >= 35 && !ex.length) { if ((await memOf()).length) { toast(a.name + " 님은 이미 멤버로 등록돼 있어요"); return apRefresh(); }
        var ins = await sb.from("members").insert([{ name: a.name, phone: a.phone, batch: a.desired_batch, end_date: endDate, status: "활동 중" }]); MB.loadedAt = 0;
        toast(ins.error ? "가입 완료로 바꿨지만 멤버 등록은 안 됐어요. 멤버 리스트에서 확인해 주세요" : a.name + " 님을 멤버로 등록했어요 · 종료일 " + endDate); }
      else toast(ex.length ? "가입 완료로 바꿨어요 · 이미 멤버로 등록돼 있어요" : "가입 완료로 바꿨어요"); apRefresh();
    };
    if (n >= 35 && !ex.length && !end) return bcfgBox(a.desired_batch, function (e) { go(e); });
    if (n >= 35 && !ex.length) return confirmBox("가입 완료", "<p>" + who + "을 멤버로 등록할까요?</p><p class=\"tsub\">" + esc(a.desired_batch) + " · 활동 종료일 " + esc(end) + "</p>", "가입 완료 · 멤버 등록", function () { go(end); });
    go(null);
  }
  function bcfgBox(batch, after) {
    var p = batchPeriod(batch) || {}, box = document.createElement("div"); box.className = "cmd";
    var paint = function () { var v = $('[data-bc="s"]', box).value; if (!v) return; var s = new Date(v + "T00:00:00"), e = new Date(s); e.setMonth(e.getMonth() + 6); e.setDate(e.getDate() - 1); var c = new Date(s); c.setDate(c.getDate() + 14); $(".bcp", box).textContent = "활동 종료 " + f8(e) + " · 모집 마감 " + f8(c); };
    box.innerHTML = '<div class="box cf"><h3>' + esc(batch) + ' 기수 설정</h3><p class="tsub">' + (after ? "이 기수 시작일이 아직 없어요. 시작일을 저장하면 멤버 등록을 이어서 해요" : "기수는 2개월마다 홀수 달 1일에 시작하고 6개월 활동해요") + '</p><div class="frm"><label>시작일</label><input type="date" class="dinp w" data-bc="s" value="' + esc(p.start || "") + '"></div><p class="bcp tsub"></p><div class="row2"><button class="btn lg weak" data-cl="1">닫기</button><button class="btn lg pri" data-ok="1">저장</button></div></div>';
    root.appendChild(box); paint(); $('[data-bc="s"]', box).addEventListener("input", paint);
    box.addEventListener("click", async function (e) { if (e.target === box || e.target.closest("[data-cl]")) return box.remove(); if (!e.target.closest("[data-ok]")) return; var v = $('[data-bc="s"]', box).value; if (!v) return toast("시작일을 골라 주세요");
      var r = await sb.from("batch_config").upsert([{ batch: batch, start_date: v }], { onConflict: "batch" }); if (r.error) return toast("저장하지 못했어요. 다시 시도해 주세요"); AP.bc[batch] = v; box.remove(); toast(batch + " 시작일을 저장했어요"); if (after) after(batchPeriod(batch).end); else apRefresh(); });
  }
  /* 유입 기록: 지금 페이지(wcAttrInfo)와 같은 판정 */
  var APAGE = { "/": "메인 페이지", "/about-wecoffee": "모바일 랜딩페이지", "/apply": "신청 페이지", "/join": "가입 안내 페이지", "/about": "소개 페이지", "/growth": "성장 과정 페이지", "/benefits": "멤버 혜택 페이지", "/reviews": "멤버 후기 페이지", "/interview": "멤버 후기 더보기 페이지", "/ambassador": "앰버서더 페이지", "/survey": "설문 페이지" };
  function aDec(x) { x = String(x || "").replace(/\+/g, " "); try { x = decodeURIComponent(x); } catch (e) {} return x.trim(); }
  function aAd(t) { return !!t && (t.paid === true || t.medium === "paid_social" || !!t.campaign || !!t.content); }
  function aPlat(t) { var s = String(t.source || "").toLowerCase(), r = String(t.ref || "").toLowerCase(); if (s === "ig" || /instagram/.test(s + r)) return "인스타그램"; if (s === "fb" || /facebook|fb\.com/.test(s + r)) return "페이스북"; if (s === "an" || s === "msg" || /threads/.test(s + r)) return s === "msg" ? "메신저" : (s === "an" ? "메타 광고 네트워크" : "스레드"); if (/naver/.test(s + r)) return "네이버"; if (/bing\./.test(s + r)) return "빙"; if (/google/.test(s + r)) return "구글"; if (/daum|kakao/.test(s + r)) return /kakao/.test(s + r) ? "카카오" : "다음"; return r ? r.replace(/^www\./, "") : ""; }
  function aKind(t) { if (aAd(t)) return "광고"; if (!t.ref && !t.source) return ""; var r = String(t.ref || ""); return /search|naver\.com$|google\.|bing\.|daum\.net$/.test(r) && !/instagram|facebook/.test(r) ? "검색" : "링크"; }
  function aWho(t) { var p = aPlat(t), k = aKind(t); return k ? (p ? p + " " : "") + k : "직접 유입"; }
  function aPage(t) { var l = String(t.landing || "").replace(/\/+$/, "") || "/"; return APAGE[l] || l; }
  function aDay(iso) { var d = new Date(iso); return isNaN(d) ? null : Math.floor((d.getTime() + 9 * 3600e3) / 864e5); }
  function aRo(w) { var c = String(w || "").charCodeAt(String(w || "").length - 1) - 0xAC00; if (c < 0 || c > 11171) return w + "로"; var j = c % 28; return w + (j === 0 || j === 8 ? "로" : "으로"); }
  function attrInfo(app) {
    var a = app && app.attribution; if (!a || (!a.first && !a.last)) return null; var f = a.first || a.last, l = a.last || a.first, adT = aAd(l) ? l : (aAd(f) ? f : null);
    var known = function (t) { return !!(t && (t.ref || t.source || aAd(t))); }, kind = adT ? "ad" : (known(f) || known(l) ? "link" : "none");
    var gap = null, d0 = aDay(f.at), d1 = aDay(app.created_at || (l && l.at)); if (d0 != null && d1 != null) gap = Math.max(0, d1 - d0); var gt = gap == null ? "" : (gap === 0 ? "같은 날" : gap + "일 뒤"), sum;
    if (kind === "ad") { var ap = aPlat(adT) || "메타"; sum = aAd(f) ? aRo(ap + " 광고") + " 처음 들어와 " + gt + " 신청했어요." : aRo(aWho(f)) + " 처음 들어왔고, " + (gt ? gt + " " : "") + ap + " 광고를 보고 신청했어요."; }
    else if (kind === "link") sum = aRo(aWho(f)) + " 처음 들어와 " + gt + " 신청했어요."; else sum = aRo("직접 유입") + " 처음 들어와 " + gt + " 신청했어요.";
    return { f: f, l: l, kind: kind, sum: sum.replace(/\s+/g, " "), real: adT ? (aPlat(adT) || "메타") + " 광고" : aWho(f), camp: adT ? aDec(adT.campaign) : "", set: adT ? aDec(adT.term) : "", ad: adT ? aDec(adT.content) : "" };
  }
  function aWhen(iso) { var d = new Date(iso); return isNaN(d) ? "" : fmt(d); }
  var ILV = { "꼭 가입하고 싶어요": "꼭 가입하고 싶어요. 오래 지켜봐 왔어요.", "상담 후 결정하고 싶어요": "상담 후 예상과 비슷하다면 가입 의향이 있어요.", "아직 고민 중이에요": "관심이 생겨서 좀 더 알아보고 싶어요." };
  var APN = { id: null, text: "" };
  function apDrawer() {
    var a = apById(st.q.get("app")); if (!a) return null; if (APN.id !== a.id) { APN.id = a.id; APN.text = ""; APN.all = false; APN.sch = false; APN.res = ""; APN.cs = cl(a.counselor_name) || (me && me.name) || ""; var c1 = callInfo(a); APN.d = c1 && c1.set ? c1.date : ""; APN.t = c1 && c1.set ? c1.time : ""; }
    var c = callInfo(a), cs = cl(a.counselor_name), co = contactOf(a), i = attrInfo(a), sg = apStage(a), neg = a.status === "미가입", nx = apNext(a), mode = APN.sch ? "sch" : nx ? nx[0] : "";
    if (mode === "msg") mode = "";
    var steps = ["대기", "일정 조율", "일정 확정", "상담 완료", "가입 결과"];
    var b = '<p class="tsub">' + esc((a.desired_batch || "미정") + " 신청 · " + fmt(a.created_at)) + '</p><div class="who"><b>' + esc(a.name || "이름 없음") + "</b>" + apBadges(a) + '</div><p class="tsub" style="font-size:13px;line-height:18px;letter-spacing:-.1px;margin-top:-8px">' + esc([ph(a.phone), a.desired_center ? a.desired_center + " 희망" : "", a.interest_area].filter(Boolean).join(" · ")) + "</p>" +
      (neg ? '<div class="negb"><span class="st er">미가입</span><span class="tsub">' + esc(a.join_status || "") + '</span><button class="btn sm weak" data-apst="대기" style="margin-left:auto">다시 진행</button></div>' :
      '<div class="stp ro">' + steps.map(function (t, k) { var cls = k < sg ? "dn" : k === sg ? "cur" : ""; return '<button tabindex="-1" class="' + cls + '">' + (k === 4 && sg === 4 && a.join_status ? esc(a.join_status) : t) + "</button>"; }).join("") + "</div>");
    if (mode === "sch") {
      var names = {}; Object.keys(AP.admins).forEach(function (k) { names[AP.admins[k]] = 1; }); if (APN.cs) names[APN.cs] = 1;
      b += '<div class="nxt"><h4>다음 할 일 · 상담 일정 ' + (c && c.set ? "바꾸기" : "잡기") + '</h4><div class="g3f"><div><label>상담 담당</label><select class="sel" data-aps="cs">' + Object.keys(names).sort().map(function (n) { return "<option" + (n === APN.cs ? " selected" : "") + ">" + esc(n) + "</option>"; }).join("") + '</select></div><div><label>날짜</label><input type="date" class="dinp" data-aps="d" value="' + esc(APN.d) + '"></div><div><label>시간</label><input type="time" class="dinp" data-aps="t" value="' + esc(APN.t) + '"></div></div>' +
        (c && !c.set ? '<p class="hint">신청 때 적은 통화 선호 시간 · ' + esc(c.label) + "</p>" : "") +
        '<div class="act">' + (APN.sch ? '<button class="btn md weak" data-apschx="1">닫기</button>' : "") + '<button class="btn md pri" data-apsave="1">' + (APN.d ? "확정하고 안내 메시지 복사" : "일정 조율 중으로 저장") + "</button></div>" +
        (sg < 3 ? '<div class="neg2"><span>가입 안 함으로 정리</span><button class="lnk2" data-apjn="연락 두절">연락 두절</button><button class="lnk2" data-apjn="연락 후 미가입">연락 후 미가입</button></div>' : "") + "</div>";
    } else if (mode === "res") {
      var R = [["가입 완료", "가입 완료"], ["고민 중", "고민 중"], ["다음 기수 희망", "다음 기수로"], ["상담 후 미가입", "미가입"]];
      b += '<div class="nxt"><h4>다음 할 일 · ' + (a.status === "상담 완료" ? "가입 결과 남기기" : "상담 결과 남기기") + '</h4><textarea data-apn="1" rows="2" placeholder="상담 내용 (선택)">' + esc(APN.text) + '</textarea><div class="opts">' + R.map(function (x) { return '<button class="chip' + ((APN.res || a.join_status) === x[0] ? " on" : "") + '" data-apres="' + x[0] + '">' + x[1] + "</button>"; }).join("") + '</div><div class="act"><button class="btn md pri" data-apdone="1"' + (APN.res ? "" : " disabled") + ">" + (a.status === "상담 완료" ? "저장" : "상담 완료로 저장") + "</button></div></div>";
    }
    if (c && c.set && mode !== "sch") b += '<div class="box1" style="margin-top:12px"><div><p class="tsub">상담 일정</p><b>' + esc(c.label) + (cs ? " · " + esc(cs) : "") + "</b>" + (co && co !== cs ? '<p class="tsub">연락 담당 ' + esc(co) + "</p>" : "") + '</div><button class="btn sm weak" data-apschopen="1">바꾸기</button></div>';
    else if (!c && cs && mode !== "sch") b += '<p class="tsub" style="margin-top:12px">상담 담당 ' + esc(cs) + "</p>";
    b += '<p class="sec2">유입</p>' + (!i ? '<p class="tsub">' + (String(a.created_at || "") < "2026-11-10" ? "11월 10일 이전 신청은 유입 기록이 없어요" : "유입 기록이 없어요") + " · 설문 답 " + esc(cl(a.survey_channel || a.acquisition_channel) || "없음") + "</p>" : "<p><b>" + esc(i.sum) + '</b></p><p class="tsub">' + esc("처음 " + aWho(i.f) + " · " + aPage(i.f) + " · " + aWhen(i.f.at)) + "</p>" + (i.kind === "ad" ? '<p class="tsub">' + esc([i.camp, i.set, i.ad].filter(Boolean).join(" › ") || "캠페인 기록 없음") + "</p>" : ""));
    var qa = [["거주 지역", a.survey_region], ["연령대", a.survey_age_group], ["직업 · 연차", a.survey_job], ["알게 된 경로", a.survey_channel || a.acquisition_channel], ["알게 된 지", a.survey_duration || a.known_duration], ["수료한 커피 교육", a.survey_edu], ["이전 교육에서 아쉬웠던 점", a.survey_edu_feedback], ["커피 지식에서 궁금한 점", a.survey_curious], ["이루고 싶은 목표", a.survey_goal], ["기대하는 점", a.survey_expectations]];
    var has = a.survey_job || a.survey_edu || a.survey_region || a.survey_age_group, shown = APN.all ? qa : qa.filter(function (x) { return x[0] === "직업 · 연차" || x[0] === "이루고 싶은 목표"; });
    b += '<p class="sec2 fl2">사전 설문' + (has ? '<button class="lnk2 blt" data-apall="1">' + (APN.all ? "접기" : "전체 10개 보기") + "</button>" : "") + "</p>" + (has ? shown.map(function (x) { return '<div class="qa"><p class="tsub">' + x[0] + "</p><p>" + (cl(x[1]) ? esc(x[1]) : '<span class="tsub">미작성</span>') + "</p></div>"; }).join("") + (ILV[a.interest_level] ? '<div class="qa"><p class="tsub">관심도</p><p>' + esc(ILV[a.interest_level]) + "</p></div>" : "") : '<p class="tsub">아직 사전 설문을 작성하지 않았어요. 안내 메시지에 설문 링크가 들어 있어요.</p>');
    var notes = String(a.admin_memo || "").split("|||").filter(function (x) { return x.trim(); }).reverse();
    b += '<p class="sec2">상담 기록</p>' + (mode === "res" ? "" : '<div class="cnf"><textarea data-apn="1" rows="2" placeholder="통화 · 상담 내용을 남겨 주세요">' + esc(APN.text) + '</textarea><div class="cnr"><span style="flex:1"></span><button class="btn sm pri" data-act="apnote">기록 추가</button></div></div>') +
      (notes.length ? notes.map(function (n) { var p = n.split(":::"), auto = n.indexOf("[자동]") === 0; return '<div class="note1"><span class="tsub">' + esc(p.length === 2 ? memoLb(p[0]) : auto ? "자동 기록" : "") + "</span><span" + (auto ? ' class="tsub"' : "") + ">" + esc(p.length === 2 ? p[1] : n.replace(/^\[자동\]\s*/, "").trim()) + "</span></div>"; }).join("") : '<p class="tsub">기록이 없어요</p>');
    var others = AP.list.filter(function (x) { return x.id !== a.id && dg(x.phone) && dg(x.phone) === dg(a.phone); });
    if (others.length) b += '<p class="sec2">다른 신청 ' + others.length + "건</p>" + others.map(function (x) { return '<div class="hrow"><div><b>' + esc(x.desired_batch || "미정") + '</b><span class="tsub">' + esc(fmt(x.created_at) + " · " + (x.status || "대기") + (x.join_status ? " · " + x.join_status : "")) + '</span></div><button class="lnk mu" data-apgo="' + esc(x.id) + '">열기</button></div>'; }).join("");
    return { title: "신청 상세", close: "app", body: b, foot: '<div class="row3"><button class="btn lg weak f1" data-apmsg="1">안내 메시지</button><button class="btn lg weak f1" data-apsurl="1">설문 링크</button></div>' };
  }
  async function apSaveSched() {
    var a = apById(st.q.get("app")); if (!a) return; var cs = (APN.cs || "").trim(), d = APN.d, t = APN.t; if (!cs) return toast("상담 담당을 골라 주세요");
    var ct = d ? [d, t].filter(Boolean).join(" ") : (callInfo(a) && !callInfo(a).set ? a.call_time : null), sv = d ? (a.status === "설문 완료" ? "설문 완료" : "상담 일정 확정") : "상담 일정 조율 중";
    var r = await sb.from("applications").update({ call_time: ct, counselor_name: cs, status: sv }).eq("id", a.id); if (r.error) return toast("저장하지 못했어요. 다시 시도해 주세요");
    Object.assign(a, { call_time: ct, counselor_name: cs, status: sv }); APN.sch = false; apRefresh(); renderOverlay();
    if (!d) return toast("일정 조율 중으로 저장했어요 · 담당 " + cs);
    var when = callInfo(a).label.replace(/^(\d+)월 (\d+)일 \((.)\)/, "$1월 $2일($3),"), url = await surveyUrl(a.id), txt = apMsg(a, when, url);
    try { await navigator.clipboard.writeText(txt); toast("일정을 확정하고 안내 메시지를 복사했어요"); } catch (e) { msgBox(a, when); }
  }
  async function apSaveResult() {
    var a = apById(st.q.get("app")); if (!a || !APN.res) return; var v = APN.res, t = APN.text.trim(), upd = {};
    if (t) { var d = new Date(), h = d.getHours(), lb = (d.getMonth() + 1) + "/" + d.getDate() + " " + (h >= 12 ? "오후" : "오전") + " " + ((h % 12) || 12) + ":" + ("0" + d.getMinutes()).slice(-2); upd.admin_memo = a.admin_memo ? a.admin_memo + "|||" + lb + ":::" + t : lb + ":::" + t; }
    if (a.status !== "상담 완료") upd.status = "상담 완료";
    if (Object.keys(upd).length) { var r = await sb.from("applications").update(upd).eq("id", a.id); if (r.error) return toast("저장하지 못했어요. 다시 시도해 주세요"); Object.assign(a, upd); }
    APN.text = ""; APN.res = ""; if (a.join_status === v) { toast("상담 결과를 저장했어요"); apRefresh(); return renderOverlay(); }
    await apJoin(a.id, v, null); renderOverlay();
  }
  async function apNote() {
    var a = apById(st.q.get("app")); if (!a) return; var t = APN.text.trim(); if (!t) return toast("내용을 입력해 주세요");
    var d = new Date(), h = d.getHours(), lb = (d.getMonth() + 1) + "/" + d.getDate() + " " + (h >= 12 ? "오후" : "오전") + " " + ((h % 12) || 12) + ":" + ("0" + d.getMinutes()).slice(-2);
    var memo = a.admin_memo ? a.admin_memo + "|||" + lb + ":::" + t : lb + ":::" + t; var r = await sb.from("applications").update({ admin_memo: memo }).eq("id", a.id); if (r.error) return toast("기록을 추가하지 못했어요. 다시 시도해 주세요");
    a.admin_memo = memo; APN.text = ""; toast("상담 기록을 추가했어요"); renderOverlay();
  }
  function apCsv() { var rows = AP.list.filter(function (a) { var b = curBatch(); return b === "all" || a.desired_batch === b; }); var hd = ["신청일", "기수", "이름", "연락처", "희망 센터", "관심 분야", "유입 경로", "실제 유입", "진행 상태", "가입 여부", "상담 일정", "상담 담당", "연락 담당"];
    var csv = "﻿" + [hd].concat(rows.map(function (a) { var i = attrInfo(a), c = callInfo(a); return [String(a.created_at || "").slice(0, 10), a.desired_batch, a.name, a.phone, a.desired_center, a.interest_area, cl(a.survey_channel || a.acquisition_channel), i ? i.real : "", a.status || "대기", a.join_status || "", c ? c.label : "", cl(a.counselor_name), contactOf(a)]; })).map(function (r) { return r.map(function (v) { return '"' + String(v == null ? "" : v).replace(/"/g, '""').replace(/\n/g, " ") + '"'; }).join(","); }).join("\n");
    var el = document.createElement("a"); el.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" })); el.download = "가입 신청 " + curBatch() + " " + ymd(new Date()) + ".csv"; el.click(); }
  function apMsg(a, when, url) { return '안녕하세요 ' + (a.name || "") + '님, 통화했던 위커피 운영팀입니다.\n상담 일정은 ' + when + ' 입니다.\n\n오시기 전에 아래 설문을 작성해 주세요.\n\n[위커피 센터 주소]\n마포 센터: 서울 마포구 월드컵북로 41 301호\n광진 센터: 서울 광진구 능동로36길 18 3층\n\n*센터에는 따로 주차 공간이 없어요.\n차로 오시면 근처 공영 주차장을 이용해 주세요.\n\n[상담 전 작성설문]\n' + url + '\n\n[상담 전에 홈페이지 내용을 확인해 주세요]\nwww.wecoffee.co.kr'; }
  /* ---------- 가입 결제 확인 (관리자 45와 같은 RPC) ---------- */
  function amtN(s) { var m = String(s || "").replace(/,/g, "").match(/-?\d+/); return m ? parseInt(m[0], 10) : 0; }
  function isPayRow(h) { return h && (h.pay_status === "pending" || h.pay_status === "confirmed"); }
  function payTitle(h) { var b = (String(h.action_detail || "").match(/^(\d+기)/) || [])[1] || String(h.action_detail || "").split(" ")[0]; return b + " 신규 가입 결제"; }
  function payBox(mem, row, done) {
    var edit = !!(row && row.pay_status === "confirmed"), t = ymd(new Date()), P = { method: edit ? row.pay_method : null, busy: false };
    var box = document.createElement("div"); box.className = "cmd";
    var draw = function () { $$("[data-pm]", box).forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-pm") === P.method); }); $(".pmemo", box).style.display = P.method === "기타" ? "" : "none"; };
    box.innerHTML = '<div class="box cf"><h3>' + (edit ? "결제 확인 수정" : "결제 확인") + '</h3><p class="tsub">' + esc(nb(mem.name, mem.batch)) + ' · 신규 가입 결제</p><div class="frm"><label>결제일</label><input type="date" class="dinp w" data-pd max="' + t + '" value="' + esc(edit && row.paid_at ? String(row.paid_at).slice(0, 10) : t) + '"><label>금액</label><input class="dinp w" data-pa inputmode="numeric" value="' + (amtN(row && row.amount) || 1650000).toLocaleString("ko-KR") + '"><label>결제 방법</label><div class="opts" style="margin:0"><button class="chip" data-pm="계좌이체">계좌이체</button><button class="chip" data-pm="카드">카드</button><button class="chip" data-pm="기타">기타</button></div><label class="pmemo">내용</label><input class="dinp w pmemo" data-pme maxlength="30" placeholder="기타 결제 내용 (30자까지)" value="' + esc((row && row.pay_memo) || "") + '"></div>' +
      (edit ? '<p><button class="lnk mu" data-pun="1">확인 취소 · 확인 전으로 돌리기</button></p>' : "") + '<div class="row2"><button class="btn lg weak" data-cl="1">닫기</button><button class="btn lg pri" data-ok="1">' + (edit ? "저장" : "결제 확인") + "</button></div></div>";
    root.appendChild(box); draw(); $$(".pmemo", box).forEach(function (el) { el.style.display = P.method === "기타" ? "" : "none"; });
    $("[data-pa]", box).addEventListener("input", function (e) { var n = amtN(e.target.value); e.target.value = n ? n.toLocaleString("ko-KR") : ""; });
    box.addEventListener("click", async function (e) {
      if (e.target === box || e.target.closest("[data-cl]")) return box.remove();
      var pm = e.target.closest("[data-pm]"); if (pm) { P.method = pm.getAttribute("data-pm"); draw(); $$(".pmemo", box).forEach(function (el) { el.style.display = P.method === "기타" ? "" : "none"; }); return; }
      if (P.busy) return;
      if (e.target.closest("[data-pun]")) { P.busy = true; var u = await sb.rpc("admin_unconfirm_payment", { p_history_id: row.id }); P.busy = false; if (u.error || !u.data || !u.data.ok) return toast("확인 취소에 실패했어요"); box.remove(); toast("결제 확인을 취소했어요. 확인 전으로 돌아갔어요"); return done && done(); }
      if (!e.target.closest("[data-ok]")) return;
      var d = $("[data-pd]", box).value, a = amtN($("[data-pa]", box).value), memo = $("[data-pme]", box).value.trim();
      if (!d || d > t) return toast("결제일은 오늘이나 지난 날짜로 골라 주세요"); if (!P.method) return toast("결제 방법을 골라 주세요"); if (P.method === "기타" && !memo) return toast("기타 결제 내용을 적어 주세요");
      P.busy = true; var r = await sb.rpc("admin_confirm_payment", { p_member_id: mem.id, p_paid_at: d, p_amount: a, p_method: P.method, p_memo: P.method === "기타" ? memo : null }); P.busy = false;
      var x = r.data; if (r.error || !x || !x.ok) { var why = x && { auth: "로그인이 풀렸어요. 다시 로그인해 주세요", memo: "기타 결제 내용을 적어 주세요", date: "오늘이나 지난 날짜만 넣을 수 있어요", member: "멤버를 찾지 못했어요", amount: "금액을 확인해 주세요", memo_long: "내용은 30자까지 적을 수 있어요" }[x.reason]; return toast(why || "결제 확인에 실패했어요. 다시 시도해 주세요"); }
      box.remove(); toast("결제 확인을 남겼어요"); done && done(x.row);
    });
  }
  /* ---------- 운영팀 · 앰버서더 계정 (관리자 파트 8과 같은 저장 방식) ---------- */
  var ROLES = ["운영팀", "앰버서더"];
  function isRole(b) { return ROLES.indexOf(String(b || "").replace(/[\[\]]/g, "").trim()) > -1; }
  function staffBox() {
    var box = document.createElement("div"); box.className = "cmd";
    var draw = function () {
      var list = (MB.staff || []).slice().sort(function (a, b) { return ROLES.indexOf(String(a.batch).replace(/[\[\]]/g, "")) - ROLES.indexOf(String(b.batch).replace(/[\[\]]/g, "")) || String(a.name).localeCompare(String(b.name), "ko"); });
      $(".stl", box).innerHTML = list.length ? list.map(function (m) { var r = String(m.batch).replace(/[\[\]]/g, "").trim(); return '<div class="hrow"><div><b>' + esc(m.name) + '</b><span class="tsub">' + esc(ph(m.phone)) + '</span></div><select class="sel sm" data-srole="' + esc(m.id) + '">' + ROLES.map(function (x) { return "<option" + (x === r ? " selected" : "") + ">" + x + "</option>"; }).join("") + '</select><button class="lnk mu" data-sdel="' + esc(m.id) + '">삭제</button></div>'; }).join("") : '<p class="empty">등록된 계정이 없어요</p>';
      $(".stc", box).textContent = list.length + "명";
    };
    box.innerHTML = '<div class="box cf wide"><h3>운영팀 · 앰버서더 계정</h3><p class="tsub">여기 등록한 분은 멤버 페이지 로그인에서 기수 대신 운영팀이나 앰버서더를 고르고 이름과 연락처로 들어와요. 멤버처럼 예약 · 신청 · 주문을 할 수 있고, 활동 종료일은 없어요.</p>' +
      '<div class="sadd"><select class="sel" data-sr>' + ROLES.map(function (x) { return "<option>" + x + "</option>"; }).join("") + '</select><input class="dinp" data-sn placeholder="이름"><input class="dinp" data-sp placeholder="010-0000-0000" inputmode="tel"><button class="btn md pri" data-sa="1">추가</button></div>' +
      '<p class="sec2">등록된 계정 <span class="stc"></span></p><div class="stl"></div><div class="row2"><button class="btn lg weak" data-cl="1">닫기</button></div></div>';
    root.appendChild(box); draw();
    $("[data-sp]", box).addEventListener("input", function (e) { var d = dg(e.target.value).slice(0, 11); e.target.value = d.length > 7 ? d.slice(0, 3) + "-" + d.slice(3, 7) + "-" + d.slice(7) : d.length > 3 ? d.slice(0, 3) + "-" + d.slice(3) : d; });
    var reload = async function () { await loadMem(true); draw(); };
    box.addEventListener("change", async function (e) { var s = e.target.closest("[data-srole]"); if (!s) return; var r = await sb.from("members").update({ batch: s.value }).eq("id", s.getAttribute("data-srole")); toast(r.error ? "구분을 바꾸지 못했어요. 다시 시도해 주세요" : "구분을 " + s.value + ro(s.value).slice(s.value.length) + " 바꿨어요"); reload(); });
    box.addEventListener("click", async function (e) {
      if (e.target === box || e.target.closest("[data-cl]")) { box.remove(); return render(); }
      if (e.target.closest("[data-sa]")) { var role = $("[data-sr]", box).value, nm = $("[data-sn]", box).value.trim(), p = $("[data-sp]", box).value; if (!nm) return toast("이름을 입력해 주세요"); if (dg(p).length < 10) return toast("연락처를 정확히 입력해 주세요");
        if ((MB.staff || []).some(function (m) { return dg(m.phone) === dg(p) && String(m.batch).replace(/[\[\]]/g, "") === role && m.name === nm; })) return toast("이미 같은 구분으로 등록된 계정이에요");
        var r = await sb.from("members").insert([{ name: nm, phone: ph(p), batch: role, end_date: "2099-12-31", status: "활동 중" }]); if (r.error) return toast("계정을 추가하지 못했어요. 다시 시도해 주세요"); $("[data-sn]", box).value = ""; $("[data-sp]", box).value = ""; toast(nm + " 님을 " + role + " 계정으로 추가했어요"); return reload(); }
      var dl = e.target.closest("[data-sdel]"); if (dl) { var m = (MB.staff || []).filter(function (x) { return String(x.id) === dl.getAttribute("data-sdel"); })[0]; if (!m) return; box.remove();
        return confirmBox("계정 삭제", "<p><b>" + esc(m.name) + "</b> 님의 " + esc(String(m.batch).replace(/[\[\]]/g, "")) + " 계정을 삭제할까요?</p><p class=\"tsub\">멤버 페이지에 더 이상 로그인할 수 없어요.</p>", "삭제", async function () { var r = await sb.from("members").delete().eq("id", m.id); toast(r.error ? "삭제하지 못했어요. 다시 시도해 주세요" : "계정을 삭제했어요"); await loadMem(true); staffBox(); }); }
    });
  }
  /* ---------- 상담 › 인사이트 (관리자 파트 4 + 5 + 7 계산 그대로) ---------- */
  function durRank(s) { var t = String(s || "").replace(/\s+/g, ""); if (/(일주일|1주|한주)/.test(t)) return 1; if (/(1개월|한달|1달)/.test(t)) return 2; if (/3개월/.test(t)) return 3; if (/6개월/.test(t)) return 4; if (/1년이내/.test(t)) return 5; if (/(1년이상|1년\+|1년넘)/.test(t)) return 6; return 99; }
  function durLabel(s) { return { 1: "일주일 이내", 2: "1개월 이내", 3: "3개월 이내", 4: "6개월 이내", 5: "1년 이내", 6: "1년 이상" }[durRank(s)] || String(s || "").trim(); }
  function etcOf(v) { return v.replace(/^기타\s*[:\-(（·]?\s*/, "").replace(/[)）]\s*$/, "").trim(); }
  function movedOut(batch) { var RX = /(\d+기)\s*→\s*(\d+기)\s*이관\s*\(([^)]*)\)/, out = [], unknown = 0;
    AP.list.forEach(function (a) { if (!a.admin_memo || a.desired_batch === batch) return; a.admin_memo.split("|||").forEach(function (seg) { if (seg.indexOf("[자동]") < 0) return; var m = seg.match(RX); if (!m || m[1] !== batch) return; var why = m[3], stg = /상담 후/.test(why) ? "상담 후 미가입" : (/연락 후/.test(why) ? "연락 후 미가입" : ""); if (!stg) { unknown++; return; } var who = (why.match(/담당\s+([^·)]+)/) || [])[1]; var c = Object.assign({}, a, { desired_batch: batch, status: "미가입", join_status: stg, counselor_name: stg === "상담 후 미가입" ? (who ? who.trim() : "") : "", __mv: m[2], __mvWho: who ? who.trim() : "" }); out.push(c); }); });
    return { list: out, unknown: unknown }; }
  function insight(data) {
    var I = { total: data.length }; I.ghost = data.filter(function (d) { return d.status === "연락 두절" || d.join_status === "연락 두절"; }).length; I.contacted = I.total - I.ghost;
    I.counseled = data.filter(function (d) { return d.status === "상담 완료" || (d.status === "미가입" && d.join_status === "상담 후 미가입"); }).length; I.joined = data.filter(function (d) { return d.join_status === "가입 완료"; }).length;
    I.conv = I.total ? Math.round(I.joined / I.total * 100) : 0; I.s1 = data.filter(function (d) { return d.join_status === "연락 후 미가입"; }).length; I.s2 = data.filter(function (d) { return d.join_status === "상담 후 미가입"; }).length;
    I.pre = I.contacted ? Math.round(I.s1 / I.contacted * 100) : 0; I.post = I.counseled ? Math.round(I.s2 / I.counseled * 100) : 0;
    I.pending = data.filter(function (a) { var g = a.status === "연락 두절" || a.join_status === "연락 두절"; return !(g || ["가입 완료", "연락 후 미가입", "상담 후 미가입"].indexOf(a.join_status) > -1); }).length;
    var cm = {}; data.forEach(function (d) { var cn = cl(d.counselor_name) || "미지정"; var x = cm[cn] = cm[cn] || { total: 0, joined: 0, drop: 0, pend: 0 }; x.total++; if (d.join_status === "가입 완료") x.joined++; else if (["연락 후 미가입", "상담 후 미가입", "연락 두절"].indexOf(d.join_status) > -1) x.drop++; else x.pend++; });
    I.counselors = Object.keys(cm).filter(function (k) { return k !== "미지정"; }).map(function (k) { return [k, cm[k]]; }).sort(function (a, b) { return b[1].joined / (b[1].total || 1) - a[1].joined / (a[1].total || 1); }); I.cm = cm;
    var sm = {}, add = function (nm, k) { nm = nm || "미기록"; (sm[nm] = sm[nm] || { pre: 0, post: 0, ghost: 0 })[k]++; };
    data.forEach(function (d) { var co = d.__mv ? "" : contactOf(d); if (d.join_status === "상담 후 미가입") add(cl(d.counselor_name) || co, "post"); else if (d.join_status === "연락 후 미가입") add(d.__mv ? d.__mvWho : co, "pre"); else if (d.join_status === "연락 두절" || d.status === "연락 두절") add(co, "ghost"); });
    I.stages = Object.keys(sm).map(function (k) { var s = sm[k]; return { nm: k, s: s, t: s.pre + s.post + s.ghost }; }).filter(function (x) { return x.t; }).sort(function (a, b) { return (a.nm === "미기록") - (b.nm === "미기록") || b.t - a.t; });
    var ch = {}, noAns = 0; data.forEach(function (d) { var raw = String(d.survey_channel || d.acquisition_channel || "").trim(), ad = attrInfo(d) && attrInfo(d).kind === "ad"; if (!raw && !ad) { noAns++; return; } var c = raw.indexOf("기타") === 0 ? (etcOf(raw) || "기타") : raw; c = ad ? "광고" : c.replace(/\s+/g, " ").replace(/\s*·\s*/g, "·"); var x = ch[c] = ch[c] || { total: 0, det: {} }; x.total++; var dur = String(d.survey_duration || d.known_duration || (c === "광고" ? d.ad_duration : "") || ""); var det = c === "기타" ? "" : (c === "인스타그램" && !d.survey_channel ? (d.follow_duration || d.is_follow || "") : durLabel(dur)); if (det) x.det[det] = (x.det[det] || 0) + 1; });
    I.channels = Object.keys(ch).map(function (k) { return [k, ch[k]]; }).sort(function (a, b) { return b[1].total - a[1].total; }); I.noAns = noAns; I.insta = ch["인스타그램"] ? ch["인스타그램"].total : 0; I.ad = ch["광고"] ? ch["광고"].total : 0;
    var fq = {}; data.forEach(function (a) { String(a.survey_goal || a.interest_area || "").split(",").map(function (s) { return s.trim(); }).filter(Boolean).forEach(function (v) { if (v.indexOf("기타") === 0) v = etcOf(v) || "기타"; fq[v] = (fq[v] || 0) + 1; }); });
    I.interest = Object.keys(fq).map(function (k) { return [k, fq[k]]; }).sort(function (a, b) { return b[1] - a[1]; });
    var kd = {}; data.forEach(function (d) { var v = d.survey_duration || d.known_duration; if (v) { v = durLabel(v); kd[v] = (kd[v] || 0) + 1; } }); I.known = Object.keys(kd).map(function (k) { return [k, kd[k]]; }).sort(function (a, b) { return durRank(a[0]) - durRank(b[0]) || b[1] - a[1]; });
    return I;
  }
  async function pageInsights(main) {
    if (!AP.loadedAt) main.innerHTML = '<div class="ph"><h1>인사이트</h1><span class="sub">불러오는 중</span></div>';
    var ok = await loadApps(false); if (st.page !== "ops/applications/insights") return; if (!ok) { main.innerHTML = '<div class="ph"><h1>인사이트</h1></div><div class="card empty"><b>불러오지 못했어요</b>새로고침해 주세요.</div>'; return; }
    var batch = curBatch(), base = AP.list.filter(function (a) { return batch === "all" || a.desired_batch === batch; }), mv = batch !== "all" ? movedOut(batch) : { list: [], unknown: 0 }, data = base.concat(mv.list), I = insight(data); I.mv = mv;
    var bl = apBatches(), pb = batch !== "all" ? bl[bl.indexOf(batch) + 1] : null, P = null, same = null, today = ymd(new Date()), bp = batch !== "all" ? batchPeriod(batch) : null, open = bp && today <= bp.close;
    if (pb) { var pbase = AP.list.filter(function (a) { return a.desired_batch === pb; }); P = pbase.length ? insight(pbase.concat(movedOut(pb).list)) : null;
      var pp = batchPeriod(pb); if (open && pp) { var left = Math.round((new Date(bp.close) - new Date(today)) / 864e5), cut = addDays(pp.close, -left); same = { left: left, n: pbase.filter(function (a) { return kst(a.created_at) <= cut; }).length }; } }
    var think = data.filter(function (a) { return a.join_status === "고민 중"; }).length, prog = I.pending - think;
    var W = function (k) { return data.filter(function (d) { return k === "s1" ? d.join_status === "연락 후 미가입" : k === "s2" ? d.join_status === "상담 후 미가입" : k === "gh" ? (d.join_status === "연락 두절" || d.status === "연락 두절") : k === "th" ? d.join_status === "고민 중" : false; }); };
    var open2 = st.q.get("drop") || "";
    var cmpN = function (cur, prev, unit, lab) { if (prev == null) return ""; var d = cur - prev; return '<em>' + esc(lab) + " " + prev + unit + (d === 0 ? " · 같아요" : ' · <span class="' + (d > 0 ? "upc" : "dnc") + '">' + (d > 0 ? "+" : "−") + Math.abs(d) + unit + "</span>") + "</em>"; };
    var pc = function (n, t) { return t ? Math.round(n / t * 100) : 0; };
    var dropRow = function (k, label, n, base, sub, tone) { var on = open2 === k; return '<button class="drow' + (on ? " on" : "") + '" data-drop="' + (on ? "" : k) + '"><span class="dl">' + label + '</span><b class="' + (tone || "") + '">' + n + "명</b>" + (base != null ? '<span class="tsub">' + base + "</span>" : "") + '<span class="dg">' + (n ? (on ? "접기" : "명단") : "") + "</span></button>" + (on && n ? '<div class="dlist">' + W(k).map(function (a) { var last = String(a.admin_memo || "").split("|||").filter(function (x) { return x.trim() && x.indexOf("[자동]") < 0; }).pop() || ""; return '<div class="hrow click" data-apopen="' + esc(a.id) + '"><div><b>' + esc(a.name || "") + '</b><span class="tsub">' + esc([a.desired_batch, cl(a.counselor_name) || contactOf(a) || "담당 미지정"].filter(Boolean).join(" · ")) + '</span></div><span class="tsub lm">' + esc(last.split(":::").pop() || "기록 없음") + "</span></div>"; }).join("") + "</div>" : ""); };
    var chJ = {}; data.forEach(function (d) { var raw = String(d.survey_channel || d.acquisition_channel || "").trim(), ad = attrInfo(d) && attrInfo(d).kind === "ad"; if (!raw && !ad) return; var c = raw.indexOf("기타") === 0 ? (etcOf(raw) || "기타") : raw; c = ad ? "광고" : c.replace(/\s+/g, " ").replace(/\s*·\s*/g, "·"); if (d.join_status === "가입 완료") chJ[c] = (chJ[c] || 0) + 1; });
    var cs = I.counselors.map(function (c) { return c[0]; }), stg = {}; I.stages.forEach(function (x) { stg[x.nm] = x.s; }); Object.keys(stg).forEach(function (k) { if (k !== "미기록" && cs.indexOf(k) < 0) cs.push(k); });
    main.innerHTML = '<div class="ph"><h1>인사이트</h1><span class="sub">' + (batch === "all" ? "전체 기수" : esc(batch) + (bp ? (open ? " · 모집 마감까지 " + Math.round((new Date(bp.close) - new Date(today)) / 864e5) + "일" : " · 모집 마감") : "")) + '</span><div class="btns"><select class="sel" data-ib><option value="all"' + (batch === "all" ? " selected" : "") + ">전체 기수</option>" + bl.map(function (x) { return "<option" + (x === batch ? " selected" : "") + ">" + esc(x) + "</option>"; }).join("") + '</select><button class="btn md weak" data-act="inscsv">내려받기</button></div></div>' +
      (!I.total ? '<div class="card empty"><b>집계할 기록이 부족해요</b></div>' :
      '<div class="isum"><div><p>신청</p><b>' + I.total + "<small>명</small></b>" + (same ? cmpN(I.total, same.n, "명", pb + " 같은 시점") : P ? cmpN(I.total, P.total, "명", pb + " 최종") : "") + '</div><div><p>가입 전환율</p><b class="blt">' + I.conv + '<small>%</small></b><em>가입 ' + I.joined + "명" + (P ? " · " + esc(pb) + " 최종 " + P.conv + "%" : "") + '</em></div><div><p>진행 중</p><b>' + prog + '<small>명</small></b><em>상담 전 · 상담 일정</em></div><div><p>고민 중</p><b>' + think + '<small>명</small></b><em>상담 후 결정 전</em></div><div><p>이탈</p><b>' + (I.s1 + I.s2) + '<small>명</small></b><em>연락 두절 ' + I.ghost + "명 별도</em></div></div>" +
      '<div class="card pad fcard"><h3>전환 퍼널 · 이탈 <span class="tsub">숫자를 누르면 명단이 펼쳐지고, 이름을 누르면 신청 상세가 열려요</span></h3><div class="fgrid"><div>' + [["신청 접수", I.total], ["연락 성공", I.contacted], ["상담 완료", I.counseled], ["가입 완료", I.joined]].map(function (x, i) { var p = pc(x[1], I.total); return '<div class="fn"><div class="il"><span>' + x[0] + ' <small class="tsub">' + p + '%</small></span><b>' + x[1] + '<small>명</small></b></div><i style="width:' + p + '%" class="f' + i + '"></i></div>'; }).join("") + "</div><div>" +
        dropRow("gh", "연락 두절", I.ghost, "이탈률에 넣지 않아요", "", "") + dropRow("s1", "연락 후 미가입", I.s1, "상담 전 이탈률 " + I.pre + "%", "", I.pre >= 20 ? "dn" : "") + dropRow("s2", "상담 후 미가입", I.s2, "상담 후 이탈률 " + I.post + "%", "", I.post >= 30 ? "dn" : "") + dropRow("th", "고민 중", think, "다시 연락할 사람", "", "wa") +
        (mv.list.length || mv.unknown ? '<p class="tsub" style="margin-top:8px">다음 기수 이관 ' + (mv.list.length + mv.unknown) + "명은 위 이탈에 포함" + (mv.unknown ? " · 단계 기록 없는 " + mv.unknown + "명 제외" : "") + "</p>" : "") + "</div></div></div>" +
      '<div class="card pad"><h3>유입 경로 <span class="tsub">경로별 신청 · 가입 · 전환율 · 광고 비용 대비 결과는 광고 성과에서 봐요</span></h3><table class="itab"><tr><th>경로</th><th style="width:30%"></th><th style="width:80px;text-align:right">신청</th><th style="width:80px;text-align:right">가입</th><th style="width:90px;text-align:right">전환율</th><th>알게 된 지</th></tr>' + I.channels.map(function (c) { var j = chJ[c[0]] || 0, dets = Object.keys(c[1].det).map(function (k) { return [k, c[1].det[k]]; }).sort(function (a, b) { return durRank(a[0]) - durRank(b[0]) || b[1] - a[1]; }).slice(0, 3); return "<tr><td><b>" + esc(c[0]) + '</b></td><td><i class="ib"><i style="width:' + pc(c[1].total, I.total) + '%"></i><i class="j" style="width:' + pc(j, I.total) + '%"></i></i></td><td class="r">' + c[1].total + '</td><td class="r">' + j + '</td><td class="r"><b class="' + (pc(j, c[1].total) >= I.conv ? "upc" : "") + '">' + pc(j, c[1].total) + '%</b></td><td class="tsub">' + esc(dets.map(function (d) { return d[0] + " " + d[1]; }).join(" · ")) + "</td></tr>"; }).join("") + (I.noAns ? '<tr><td class="tsub">미응답 · 설문 전</td><td></td><td class="r tsub">' + I.noAns + '</td><td></td><td></td><td></td></tr>' : "") + "</table></div>" +
      '<div class="card pad"><h3>상담자별 <span class="tsub">연락 단계 이탈은 연락 담당, 상담 후 이탈은 상담 담당 기준</span></h3><table class="itab"><tr><th>담당</th><th style="width:28%"></th><th class="r">맡은</th><th class="r">가입</th><th class="r">전환율</th><th class="r">연락 후</th><th class="r">상담 후</th><th class="r">두절</th><th class="r">진행 중</th></tr>' + cs.map(function (k) { var c = I.cm[k] || { total: 0, joined: 0, drop: 0, pend: 0 }, sg = stg[k] || { pre: 0, post: 0, ghost: 0 }; return "<tr><td><b>" + esc(k) + '</b></td><td><div class="stk"><i class="ok" style="width:' + pc(c.joined, c.total) + '%"></i><i class="er" style="width:' + pc(c.drop, c.total) + '%"></i><i class="pd" style="width:' + pc(c.pend, c.total) + '%"></i></div></td><td class="r">' + c.total + '</td><td class="r">' + c.joined + '</td><td class="r"><b>' + pc(c.joined, c.total) + '%</b></td><td class="r">' + sg.pre + '</td><td class="r">' + sg.post + '</td><td class="r">' + sg.ghost + '</td><td class="r">' + c.pend + "</td></tr>"; }).join("") + (stg["미기록"] ? '<tr><td class="tsub">담당 기록 없음</td><td></td><td></td><td></td><td></td><td class="r tsub">' + stg["미기록"].pre + '</td><td class="r tsub">' + stg["미기록"].post + '</td><td class="r tsub">' + stg["미기록"].ghost + "</td><td></td></tr>" : "") + "</table></div>" +
      '<div class="g2"><div class="card pad"><h3>관심 분야 <span class="tsub">가입 목적</span></h3>' + (I.interest.slice(0, 8).map(function (x) { var p = pc(x[1], I.total); return '<div class="ibar"><div class="il"><span>' + esc(x[0]) + "</span><b>" + x[1] + "<small>명 · " + p + '%</small></b></div><i style="width:' + Math.max(p, 2) + '%"></i></div>'; }).join("") || '<p class="tsub">데이터 없음</p>') + "</div>" +
      '<div class="card pad"><h3>위커피를 알게 된 지</h3>' + (I.known.slice(0, 6).map(function (x) { var p = pc(x[1], I.total); return '<div class="ibar"><div class="il"><span>' + esc(x[0]) + "</span><b>" + x[1] + "<small>명 · " + p + '%</small></b></div><i style="width:' + Math.max(p, 2) + '%"></i></div>'; }).join("") || '<p class="tsub">데이터 없음</p>') + "</div></div>");
    var s = $("[data-ib]", main); if (s) s.addEventListener("change", function () { setQ("batch", s.value); render(); });
    $$("[data-drop]", main).forEach(function (b) { b.addEventListener("click", function () { setQ("drop", b.getAttribute("data-drop") || null); var sc = main.scrollTop; pageInsights(main).then(function () { main.scrollTop = sc; }); }); });
    $$("[data-apopen]", main).forEach(function (b) { b.addEventListener("click", function () { setQ("app", b.getAttribute("data-apopen")); }); });
    AP.lastInsight = { batch: batch, I: I }; renderOverlay();
  }
  function insCsv() { var L = AP.lastInsight; if (!L) return; var I = L.I, R = [["구분", "항목", "값", "비고"]], p = function (a, b, c, d) { R.push([a, b, c, d || ""]); };
    p("요약", "총 신청", I.total); p("요약", "가입 완료", I.joined); p("요약", "최종 가입 전환율", I.conv + "%"); p("요약", "상담 완료", I.counseled); p("요약", "진행 중", I.pending); p("요약", "연락 두절", I.ghost, "이탈률 미포함");
    p("이탈", "상담 전 이탈률", I.pre + "%", "연락 성공 " + I.contacted + "명 기준"); p("이탈", "상담 후 이탈률", I.post + "%", "상담 완료 " + I.counseled + "명 기준"); p("이탈", "실질 이탈률", (I.contacted ? Math.round((I.s1 + I.s2) / I.contacted * 100) : 0) + "%", "(연락 후 + 상담 후 미가입) / 연락 성공");
    if (I.mv.list.length || I.mv.unknown) p("이탈", "다음 기수 이관", I.mv.list.length + I.mv.unknown, "단계 기록 없음 " + I.mv.unknown);
    I.stages.forEach(function (x) { p("담당자별 이탈 단계", x.nm, x.t, "상담 후 " + x.s.post + " · 연락 후 " + x.s.pre + " · 연락 두절 " + x.s.ghost); });
    Object.keys(I.cm).forEach(function (k) { var s = I.cm[k]; p("상담자별 성과", k, "가입 " + s.joined + "명 · 상담 " + s.total + "명", "이탈 " + s.drop + " · 진행 중 " + s.pend); });
    I.channels.forEach(function (c) { p("유입 경로", c[0], c[1].total, Object.keys(c[1].det).map(function (k) { return k + " " + c[1].det[k]; }).join(" · ")); }); if (I.noAns) p("유입 경로", "미응답 (설문 전)", I.noAns);
    I.interest.forEach(function (x) { p("관심 분야", x[0], x[1]); }); I.known.forEach(function (x) { p("인지 기간", x[0], x[1]); });
    var csv = "﻿" + R.map(function (r) { return r.map(function (v) { return '"' + String(v == null ? "" : v).replace(/"/g, '""') + '"'; }).join(","); }).join("\n"); var el = document.createElement("a"); el.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" })); el.download = "인사이트 " + L.batch + " " + ymd(new Date()) + ".csv"; el.click(); }
  /* ---------- 상담 › 신입 기수 온보딩 (관리자 46 · 47과 같은 데이터) ---------- */
  var OB = { data: null, todos: null, adding: "", edit: null };
  var OCLS = [{ k: "rp", n: "로스팅 실습", m: /로스팅 실습/ }, { k: "rt", n: "로스팅 이론", m: /로스팅 이론/ }, { k: "ex", n: "추출 실습", m: /추출 실습/ }, { k: "cf", n: "커피 개론", m: /커피 개론/ }];
  var OIT = [{ k: "contract", n: "계약서", btn: "작성 확인" }, { k: "ot", n: "OT", btn: "참석 확인" }, { k: "opentalk", n: "오픈톡방", btn: "초대 확인" }];
  var OTPL = [["before", "기수 오픈톡방 개설·초대", -9], ["before", "OT 진행", -2], ["before", "기본 수업 일정 공지", 0], ["after", "공지방 미참여자 확인", 14], ["after", "OT 미참석자 계약서 작성", 14], ["after", "인스타 팔로우 안내", 14], ["after", "센터 출입 비밀번호 공유", 14], ["after", "이용 규칙 리마인드", 14], ["after", "후발 가입자 추가 교육", 14], ["after", "주말 수요 파악", 14]];
  function kst(ts) { return new Date(new Date(ts).getTime() + 9 * 3600e3).toISOString().slice(0, 10); }
  function addD(s, n) { var p = s.split("-"); return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2] + n)).toISOString().slice(0, 10); }
  function dDiff(a, b) { var x = a.split("-"), y = b.split("-"); return Math.round((Date.UTC(+y[0], +y[1] - 1, +y[2]) - Date.UTC(+x[0], +x[1] - 1, +x[2])) / 864e5); }
  function vars(p) { var d = dg(p), v = [p, d]; if (d.length === 11) v.push(d.slice(0, 3) + "-" + d.slice(3, 7) + "-" + d.slice(7)); return v.filter(function (x, i, a) { return x && a.indexOf(x) === i; }); }
  function obBatch() { var b = st.q.get("batch"); if (b) return b; var t = kst(Date.now()), bs = Object.keys(AP.bc).sort(function (a, b2) { return AP.bc[b2] < AP.bc[a] ? -1 : 1; }); return bs.filter(function (x) { return AP.bc[x] <= t; })[0] || bs[0] || ""; }
  async function loadOb(force) {
    await loadApps(false); await loadMem(false); var b = obBatch(); if (!force && OB.data && OB.data.batch === b) return;
    var start = AP.bc[b] || "", mems = MB.list.filter(function (m) { return m.batch === b; }).sort(function (x, y) { return String(x.created_at).localeCompare(String(y.created_at)); });
    var phones = []; mems.forEach(function (m) { phones = phones.concat(vars(m.phone)); }); var ids = mems.map(function (m) { return m.id; }), pays = [], checks = [], trs = [], ntcs = [], attm = {};
    if (mems.length) { var r = await Promise.all([sb.from("member_history").select("id,member_phone,action_detail,amount,created_at,pay_status,paid_at,pay_method,pay_memo,confirmed_by,confirmed_at").in("member_phone", phones).in("pay_status", ["pending", "confirmed"]), sb.from("onboarding_checks").select("member_id,item,done_at,done_by").in("member_id", ids), sb.from("trainings").select("id,phone,content,status,created_at").in("phone", phones).like("content", "%[기본 수업]%"), sb.from("member_history").select("member_phone,action_detail,created_at").in("member_phone", phones).like("action_detail", "수업 신청 안내%")]); pays = r[0].data || []; checks = r[1].data || []; trs = r[2].data || []; ntcs = (r[3] && r[3].data || []).filter(function (h) { return String(h.action_detail || "").indexOf("수업 신청 안내") === 0; }); if (trs.length) { var ar = await sb.from("training_attendance").select("training_id,state").in("training_id", trs.map(function (x) { return x.id; })); ((ar && !ar.error && ar.data) || []).forEach(function (a) { attm[a.training_id] = a.state; }); } }
    var ci = function (c) { c = String(c || "").split(" || "); return { date: c[0] || "", time: c[2] || "", center: String(c[3] || "").replace(/ ?센터$/, ""), name: c[c.length - 1] || "" }; };
    var ended = function (x) { var t = kst(Date.now()); if (x.date < t) return true; if (x.date > t) return false; var m = String(x.time).match(/~\s*(\d{1,2}):(\d{2})/); if (!m) return false; var n = new Date(Date.now() + 9 * 3600e3); return n.getUTCHours() * 60 + n.getUTCMinutes() >= +m[1] * 60 + +m[2]; };
    var rows = mems.map(function (m) { var d = dg(m.phone), join = kst(m.created_at), pr = pays.filter(function (p) { return dg(p.member_phone) === d; }).sort(function (a, c) { return (a.pay_status === "pending" ? 0 : 1) - (c.pay_status === "pending" ? 0 : 1) || String(c.created_at).localeCompare(String(a.created_at)); });
      var pay = pr.filter(function (p) { return p.pay_status === "pending"; })[0] || pr[0] || null, ck = {}; checks.forEach(function (c) { if (c.member_id === m.id) ck[c.item] = c; }); var from = addD(join, -14), cls = {};
      OCLS.forEach(function (C) { var mine = trs.filter(function (t) { if (dg(t.phone) !== d || isCancel(t)) return false; var x = ci(t.content); return C.m.test(x.name) && x.date >= from; }).map(function (t) { var x = ci(t.content); x.att = attm[t.id] || ""; return x; }).sort(function (a, c) { return a.date.localeCompare(c.date); }); var ed = mine.filter(ended), dn = ed.filter(function (x) { return x.att === "참석"; }), ck2 = ed.filter(function (x) { return !x.att; }), up = mine.filter(function (x) { return !ended(x); }); cls[C.k] = dn.length ? { s: "done", ci: dn[dn.length - 1] } : up.length ? { s: "up", ci: up[0] } : ck2.length ? { s: "chk", ci: ck2[ck2.length - 1] } : { s: "none", noshow: ed.length > 0 }; });
      var nt = ntcs.filter(function (h) { return dg(h.member_phone) === d; }).map(function (h) { return h.created_at; }).sort().pop() || null;
      return { m: m, join: join, late: !!start && join > start, pay: pay, paid: !!(pay && pay.pay_status === "confirmed"), ck: ck, cls: cls, ntc: nt }; });
    OB.data = { batch: b, start: start, deadline: start ? addD(start, 14) : "", rows: rows };
    var td = await sb.from("onboarding_todos").select("*").eq("batch", b).order("phase").order("sort").order("created_at"); OB.todos = td.data || [];
    if (!OB.todos.length && start && start >= "2026-11-01") await obSeed();
  }
  async function obSeed() { var b = OB.data.batch, s = OB.data.start; var r = await sb.from("onboarding_todos").insert(OTPL.map(function (t, i) { return { batch: b, phase: t[0], title: t[1], due_date: s ? addD(s, t[2]) : null, sort: (i + 1) * 10, created_by: me.email || "" }; })).select(); if (r.error) return toast("할 일 목록을 만들지 못했어요"); OB.todos = r.data || []; }
  var OF = [["all", "전체", function () { return true; }], ["pay", "결제 확인 전", function (r) { return !r.paid; }], ["first", "첫 수업 전", function (r) { return r.cls.rp.s !== "done"; }], ["miss", "미신청 수업 있음", function (r) { return OCLS.some(function (C) { return r.cls[C.k].s === "none"; }); }], ["late", "후발 가입", function (r) { return r.late; }]];
  async function pageOb(main) {
    if (!OB.data) main.innerHTML = '<div class="ph"><h1>신입 기수 온보딩</h1><span class="sub">불러오는 중</span></div>';
    try { await loadOb(false); } catch (e) { main.innerHTML = '<div class="ph"><h1>신입 기수 온보딩</h1></div><div class="card empty"><b>불러오지 못했어요</b>새로고침해 주세요.</div>'; return; }
    if (st.page !== "ops/applications/onboarding") return; drawOb(main);
  }
  function drawOb(main) {
    var D = OB.data, N = D.rows.length, t = kst(Date.now()), md2 = function (s) { return String(s || "").split("-").length < 3 ? "" : dD(s); };
    var when = ""; if (D.deadline) { var dd = dDiff(D.deadline, t); when = dd > 0 ? "모집 마감 후 " + dd + "일째" : dd === 0 ? "오늘 모집 마감" : "모집 마감까지 " + (-dd) + "일"; }
    var cnt = function (f) { return D.rows.filter(f).length; }, F = OF.filter(function (x) { return x[0] === (st.q.get("of") || "all"); })[0] || OF[0];
    var kc = function (l, n, w, g) { var p = N ? Math.round(n / N * 100) : 0; return '<div><p>' + l + "</p><b>" + n + "<small>/ " + N + '</small></b><i class="kbar"><i style="width:' + p + "%" + (p >= 100 ? ";background:#1BA56A" : "") + '"></i></i><span class="tsub' + (g ? " okt" : "") + '">' + w + "</span></div>"; };
    var nPay = cnt(function (r) { return r.paid; }), nCt = cnt(function (r) { return r.ck.contract; }), nOt = cnt(function (r) { return r.ck.ot; }), nF = cnt(function (r) { return r.cls.rp.s === "done"; }), nFu = cnt(function (r) { return r.cls.rp.s === "up"; }), nAll = cnt(function (r) { return OCLS.every(function (C) { return r.cls[C.k].s === "done"; }); });
    var rest = function (n, w) { return n === N ? ["모두 완료", 1] : [w + " " + (N - n) + "명", 0]; };
    var h = '<div class="ph"><h1>신입 기수 온보딩</h1><span class="sub">' + esc(D.batch) + '</span><div class="btns"><select class="sel" data-obb>' + Object.keys(AP.bc).sort(function (a, b) { return AP.bc[b] < AP.bc[a] ? -1 : 1; }).map(function (x) { return "<option" + (x === D.batch ? " selected" : "") + ">" + esc(x) + "</option>"; }).join("") + "</select></div></div>" +
      '<div class="strip">' + (D.start ? "<span>활동 시작 <b>" + dD(D.start) + "</b></span><span>모집 마감 <b>" + dD(D.deadline) + "</b></span>" : "") + "<span>신입 멤버 <b>" + N + "명</b></span>" + (when ? '<span class="badge wa">' + when + "</span>" : "") + "</div>";
    var tdRow = function (x) { var done = !!x.done_at, e = OB.edit && OB.edit.id === x.id ? OB.edit.f : "", w;
        if (e === "due") w = '<input type="date" class="dinp" data-obe="due" data-id="' + esc(x.id) + '" value="' + esc(x.due_date || "") + '">'; else { var dd2 = x.due_date ? dDiff(x.due_date, t) : null; w = '<button class="lnk2 ' + (!done && dd2 > 0 ? "dn" : "tsub") + '" data-obf="due" data-id="' + esc(x.id) + '">' + (x.due_date ? md(x.due_date) + (!done && dd2 > 0 ? " · " + dd2 + "일 지남" : "") : "마감일 없음") + "</button>"; }
        var by = e === "by" ? '<input class="dinp" data-obe="by" data-id="' + esc(x.id) + '" maxlength="20" placeholder="담당자 이름" value="' + esc(x.assignee || "") + '">' : '<button class="lnk2 tsub" data-obf="by" data-id="' + esc(x.id) + '">' + (done ? esc(AP.admins[x.done_by] || "완료") + " · " + md2(kst(x.done_at)) + " 완료" : esc(x.assignee || "담당 미정")) + "</button>";
        return '<div class="ti' + (done ? " done" : "") + '"><button class="ckb' + (done ? " on" : "") + '" data-obt="' + esc(x.id) + '" aria-label="완료">' + (done ? ICON.check : "") + '</button><span class="tt">' + esc(x.title) + "</span>" + w + by + '<button class="lnk mu" data-obdel="' + esc(x.id) + '">삭제</button></div>'; };
    var over = (OB.todos || []).filter(function (x) { return !x.done_at && x.due_date && x.due_date < t; });
    if (over.length) h += '<div class="card todo odue"><div class="tgh"><span>마감 지난 기수 할 일 <b>' + over.length + '</b></span><span class="tsub">체크하면 아래 목록에도 완료로 남아요</span></div>' + over.map(tdRow).join("") + "</div>";
    if (!N) h += '<div class="card empty"><b>' + esc(D.batch) + " 멤버가 아직 없어요</b>가입 완료로 바꾸면 여기에 보여요.</div>";
    else {
      var a = rest(nPay, "확인 전"), b = rest(nCt, "작성 전"), c = rest(nOt, "미참석"), fw = nF === N ? ["모두 완료", 1] : [[nFu ? "신청 중 " + nFu + "명" : "", N - nF - nFu ? "미신청 " + (N - nF - nFu) + "명" : ""].filter(Boolean).join(" · "), 0];
      h += '<div class="kpi k5">' + kc("결제 확인", nPay, a[0], a[1]) + kc("계약서", nCt, b[0], b[1]) + kc("OT 참석", nOt, c[0], c[1]) + kc("첫 수업 (로스팅 실습)", nF, fw[0], fw[1]) + kc("기본 수업 4종 완료", nAll, nAll === N ? "모두 완료" : "진행 중", nAll === N) + "</div>";
      h += '<div class="seg2">' + OF.map(function (x) { return '<button class="' + (x[0] === F[0] ? "on" : "") + '" data-of="' + x[0] + '">' + x[1] + " <b>" + cnt(x[2]) + "</b></button>"; }).join("") + "</div>";
      var list = D.rows.filter(F[2]), showC = F[0] === "first" || F[0] === "miss", ALL = { contract: "모두 작성", ot: "모두 참석", opentalk: "모두 초대" };
      h += '<div class="card tw"><table class="ob"><tr><th>멤버</th>' + (showC ? "" : "<th>결제</th>") + (showC ? [] : OIT).map(function (I) { var left = list.filter(function (r) { return !r.ck[I.k]; }).length; return "<th>" + I.n + (left ? ' <button class="thall" data-oball="' + I.k + '">' + ALL[I.k] + " " + left + "</button>" : "") + "</th>"; }).join("") + OCLS.map(function (C, i) { return '<th class="' + (i === 0 ? "vl" : "") + '">' + "①②③④".charAt(i) + " " + C.n + "</th>"; }).join("") + (showC ? '<th style="text-align:right">신청 안내</th>' : "") + "</tr>" +
        (list.length ? list.map(function (r) { var i = D.rows.indexOf(r), p = r.pay;
          return '<tr><td class="nw"><button class="lnk2" data-obm="' + i + '"><b>' + esc(r.m.name) + "</b></button>" + (r.late ? ' <span class="badge wa">후발</span>' : "") + '<div class="tsub">' + md2(r.join) + " 가입" + (showC ? " · " + esc(ph(r.m.phone)) : "") + "</div></td>" +
            (showC ? "" : "<td>" + (r.paid ? '<button class="okb" data-obpay="' + i + '">' + md2(String(p.paid_at || "").slice(0, 10)) + ' <small>' + esc(p.pay_method === "기타" ? "기타" : p.pay_method || "") + "</small></button>" : '<button class="btn sm weak" data-obpay="' + i + '">결제 확인</button>') + "</td>") +
            (showC ? [] : OIT).map(function (I) { var c = r.ck[I.k]; return "<td>" + (c ? '<button class="okb" data-obun="' + i + '" data-k="' + I.k + '">' + md2(kst(c.done_at)) + "</button>" : '<button class="btn sm weak" data-obck="' + i + '" data-k="' + I.k + '">' + I.btn + "</button>") + "</td>"; }).join("") +
            OCLS.map(function (C, k) { var x = r.cls[C.k], vl = k === 0 ? "vl " : ""; return x.s === "done" ? '<td class="' + vl + '"><b class="okt">수강 완료</b><div class="tsub">' + md2(x.ci.date) + " " + esc(x.ci.center) + "</div></td>" : x.s === "up" ? '<td class="' + vl + '"><b class="blt">신청 중</b><div class="tsub">' + md2(x.ci.date) + " " + esc(x.ci.center) + "</div></td>" : x.s === "chk" ? '<td class="' + vl + '"><b class="wat">출석 체크 전</b><div class="tsub">' + md2(x.ci.date) + " " + esc(x.ci.center) + "</div></td>" : '<td class="' + vl + '"><span class="tsub">' + (x.noshow ? "노쇼 · 다시 신청 필요" : "미신청") + "</span></td>"; }).join("") + (showC ? '<td class="nw" style="text-align:right">' + (OCLS.some(function (C) { return r.cls[C.k].s === "none"; }) ? (r.ntc ? '<span class="tsub">안내함 ' + md2(kst(r.ntc)) + '</span> <button class="btn sm weak" data-obntc="' + i + '">다시 복사</button>' : '<button class="btn sm weak" data-obntc="' + i + '">신청 안내 복사</button>') : '<span class="tsub">모두 신청</span>') + "</td>" : "") + "</tr>"; }).join("") : '<tr><td colspan="10" class="empty">해당하는 멤버가 없어요</td></tr>') + "</table></div>" +
        '<p class="tsub" style="margin:8px 0 0">결제는 결제 확인 창에서 남긴 기록 기준이에요. 기본 수업은 가입일 2주 전부터 신청한 것만 세고, 수강 완료는 출석 체크에서 참석한 수업만 세요.</p>';
    }
    h += '<p class="sec2" style="margin-top:32px;font-size:15px;line-height:22px;letter-spacing:-.3px;color:var(--t1)">기수 할 일 <span class="tsub">체크하면 완료한 근무자와 날짜가 남아요 · 마감일과 담당은 눌러서 바꿔요</span></p>';
    if (!OB.todos || !OB.todos.length) h += '<div class="card empty"><b>' + esc(D.batch) + ' 할 일이 아직 없어요</b><button class="btn md weak" data-obseed="1" style="margin-top:12px">기본 목록으로 만들기</button></div>';
    else h += '<div class="card todo">' + [["before", "모집 마감 전"], ["after", "모집 마감 후 (15일 이후)"]].map(function (G) {
      return '<div class="tgh"><span>' + G[1] + '</span><button class="lnk mu" data-obadd="' + G[0] + '">할 일 추가</button></div>' + OB.todos.filter(function (x) { return x.phase === G[0]; }).map(function (x) { var done = !!x.done_at, e = OB.edit && OB.edit.id === x.id ? OB.edit.f : "", w;
        if (e === "due") w = '<input type="date" class="dinp" data-obe="due" data-id="' + esc(x.id) + '" value="' + esc(x.due_date || "") + '">'; else { var dd2 = x.due_date ? dDiff(x.due_date, t) : null; w = '<button class="lnk2 ' + (!done && dd2 > 0 ? "dn" : "tsub") + '" data-obf="due" data-id="' + esc(x.id) + '">' + (x.due_date ? md(x.due_date) + (!done && dd2 > 0 ? " · " + dd2 + "일 지남" : "") : "마감일 없음") + "</button>"; }
        var by = e === "by" ? '<input class="dinp" data-obe="by" data-id="' + esc(x.id) + '" maxlength="20" placeholder="담당자 이름" value="' + esc(x.assignee || "") + '">' : '<button class="lnk2 tsub" data-obf="by" data-id="' + esc(x.id) + '">' + (done ? esc(AP.admins[x.done_by] || "완료") + " · " + md2(kst(x.done_at)) + " 완료" : esc(x.assignee || "담당 미정")) + "</button>";
        return '<div class="ti' + (done ? " done" : "") + '"><button class="ckb' + (done ? " on" : "") + '" data-obt="' + esc(x.id) + '" aria-label="완료">' + (done ? ICON.check : "") + '</button><span class="tt">' + esc(x.title) + "</span>" + w + by + '<button class="lnk mu" data-obdel="' + esc(x.id) + '">삭제</button></div>'; }).join("") +
        (OB.adding === G[0] ? '<div class="ti"><input class="dinp" style="flex:1" data-obnew="' + G[0] + '" maxlength="60" placeholder="할 일을 적고 Enter"></div>' : ""); }).join("") + "</div>";
    main.innerHTML = h;
    var s = $("[data-obb]", main); if (s) s.addEventListener("change", function () { OB.data = null; setQ("batch", s.value); render(); });
    var ni = $("[data-obnew]", main) || $("[data-obe]", main); if (ni) ni.focus();
  }
  async function obClick(e) {
    var D = OB.data; if (!D || st.page !== "ops/applications/onboarding") return false; var t = e.target, el, main = $(".main");
    if ((el = t.closest("[data-of]"))) { setQ("of", el.getAttribute("data-of")); drawOb(main); return true; }
    if ((el = t.closest("[data-oball]"))) { var k0 = el.getAttribute("data-oball"), I0 = OIT.filter(function (x) { return x.k === k0; })[0], F0 = OF.filter(function (x) { return x[0] === (st.q.get("of") || "all"); })[0] || OF[0], L0 = D.rows.filter(F0[2]).filter(function (r) { return !r.ck[k0]; });
      confirmBox(I0.n + " 모두 체크", "<p>아직 체크하지 않은 <b>" + L0.length + "명</b>을 " + I0.n + " " + I0.btn.replace(" 확인", "") + "으로 체크할까요?</p><p class=\"tsub\" style=\"margin-top:8px\">" + esc(L0.map(function (r) { return r.m.name; }).join(", ")) + "</p><p class=\"tsub\">빠진 사람은 체크한 뒤 그 칸을 눌러 취소해요.</p>", L0.length + "명 체크", async function () { var now = new Date().toISOString(), q = await sb.from("onboarding_checks").upsert(L0.map(function (r) { return { member_id: r.m.id, item: k0, done_at: now, done_by: me.email || "" }; })).select(); if (q.error) return toast("저장하지 못했어요. 다시 시도해 주세요"); L0.forEach(function (r) { r.ck[k0] = { member_id: r.m.id, item: k0, done_at: now, done_by: me.email || "" }; }); toast(L0.length + "명 " + I0.n + " 체크했어요"); drawOb(main); }); return true; }
    if ((el = t.closest("[data-obntc]"))) { var rn = D.rows[+el.getAttribute("data-obntc")]; obNotice(rn, D, main); return true; }
    if ((el = t.closest("[data-obm]"))) { var m = D.rows[+el.getAttribute("data-obm")].m; go("ops/members", { member: m.id, mtab: "pay" }); return true; }
    if ((el = t.closest("[data-obpay]"))) { var r = D.rows[+el.getAttribute("data-obpay")]; payBox(r.m, r.pay, async function () { await loadOb(true); drawOb(main); }); return true; }
    if ((el = t.closest("[data-obck]"))) { var r2 = D.rows[+el.getAttribute("data-obck")], k = el.getAttribute("data-k"); el.disabled = true; var q = await sb.from("onboarding_checks").upsert({ member_id: r2.m.id, item: k, done_at: new Date().toISOString(), done_by: me.email || "" }).select().single(); if (q.error) { el.disabled = false; toast("저장하지 못했어요. 다시 시도해 주세요"); return true; } r2.ck[k] = q.data; drawOb(main); return true; }
    if ((el = t.closest("[data-obun]"))) { var r3 = D.rows[+el.getAttribute("data-obun")], k3 = el.getAttribute("data-k"), I = OIT.filter(function (x) { return x.k === k3; })[0], c = r3.ck[k3];
      confirmBox(I.n + " 체크 취소", "<p><b>" + esc(r3.m.name) + "</b> 님의 " + I.n + " 체크를 취소할까요?</p><p class=\"tsub\">" + esc(kst(c.done_at)) + (AP.admins[c.done_by] ? " · " + esc(AP.admins[c.done_by]) : "") + " 확인</p>", "체크 취소", async function () { var q = await sb.from("onboarding_checks").delete().eq("member_id", r3.m.id).eq("item", k3); if (q.error) return toast("저장하지 못했어요. 다시 시도해 주세요"); delete r3.ck[k3]; drawOb(main); }); return true; }
    if (t.closest("[data-obseed]")) { await obSeed(); drawOb(main); return true; }
    if ((el = t.closest("[data-obadd]"))) { OB.adding = OB.adding === el.getAttribute("data-obadd") ? "" : el.getAttribute("data-obadd"); OB.edit = null; drawOb(main); return true; }
    var td = function (id) { return (OB.todos || []).filter(function (x) { return String(x.id) === id; })[0]; };
    if ((el = t.closest("[data-obt]"))) { var x = td(el.getAttribute("data-obt")); el.disabled = true; await obPatch(x, x.done_at ? { done_at: null, done_by: null } : { done_at: new Date().toISOString(), done_by: me.email || "" }); return true; }
    if ((el = t.closest("[data-obf]"))) { var x2 = td(el.getAttribute("data-id")); if (el.getAttribute("data-obf") === "by" && x2.done_at) return true; OB.edit = { id: x2.id, f: el.getAttribute("data-obf") }; OB.adding = ""; drawOb(main); return true; }
    if ((el = t.closest("[data-obdel]"))) { var x3 = td(el.getAttribute("data-obdel")); confirmBox("할 일 삭제", "<p><b>" + esc(x3.title) + "</b></p><p>이 할 일을 지울까요?</p>", "삭제", async function () { var q = await sb.from("onboarding_todos").delete().eq("id", x3.id); if (q.error) return toast("삭제하지 못했어요"); OB.todos = OB.todos.filter(function (y) { return y.id !== x3.id; }); drawOb(main); }); return true; }
    return false;
  }
  async function obNotice(r, D, main) { var miss = OCLS.filter(function (C) { return r.cls[C.k].s === "none"; }).map(function (C) { return C.n; });
    var txt = "안녕하세요 " + r.m.name + "님, 위커피 운영팀이에요.\n" + D.batch + " 기본 수업 중 아직 신청하지 않은 수업이 있어요.\n" + miss.map(function (x) { return "· " + x; }).join("\n") + "\n\n멤버 페이지에서 일정을 골라 신청해 주세요." + (r.cls.rp.s === "none" ? "\n첫 수업인 로스팅 실습부터 신청하면 좋아요." : ""), ok = true;
    try { await navigator.clipboard.writeText(txt); } catch (e) { ok = false; }
    try { await sb.from("member_history").insert([{ member_name: r.m.name || "", member_phone: r.m.phone || "", action_detail: "수업 신청 안내 보냄 (" + miss.join(", ") + ")", amount: "-", performed_by: me.email || "unknown" }]); } catch (e) {}
    r.ntc = new Date().toISOString(); drawOb(main); if (ok) return toast(r.m.name + " 님 신청 안내를 복사했어요 · 안내함으로 표시했어요");
    var box = document.createElement("div"); box.className = "cmd"; box.innerHTML = '<div class="box cf"><h3>수업 신청 안내 문구</h3><p class="tsub">복사해서 ' + esc(r.m.name) + ' 님께 보내 주세요 · 안내함으로 표시했어요</p><textarea class="msg" readonly>' + esc(txt) + '</textarea><div class="row2"><button class="btn lg weak" data-cl="1">닫기</button><button class="btn lg pri" data-ok="1">복사</button></div></div>';
    root.appendChild(box); box.addEventListener("click", function (e) { if (e.target === box || e.target.closest("[data-cl]")) return box.remove(); if (e.target.closest("[data-ok]")) { $("textarea", box).select(); try { document.execCommand("copy"); toast("복사했어요"); } catch (x) {} box.remove(); } }); }
  async function obPatch(x, vals) { var r = await sb.from("onboarding_todos").update(vals).eq("id", x.id).select().single(); if (r.error) { toast("저장하지 못했어요. 다시 시도해 주세요"); return; } Object.assign(x, r.data || vals); drawOb($(".main")); }
  async function obKey(e) {
    var el = e.target; if (!el.getAttribute) return; var nw = el.getAttribute("data-obnew"), ed = el.getAttribute("data-obe"); if (!nw && !ed) return;
    if (e.key === "Escape") { OB.adding = ""; OB.edit = null; return drawOb($(".main")); } if (e.key !== "Enter" || e.isComposing) return; e.preventDefault();
    if (nw) { var v = el.value.trim(); if (!v) return; var mx = OB.todos.filter(function (x) { return x.phase === nw; }).reduce(function (m, x) { return Math.max(m, x.sort || 0); }, 0); el.disabled = true; var r = await sb.from("onboarding_todos").insert({ batch: OB.data.batch, phase: nw, title: v, sort: mx + 10, created_by: me.email || "" }).select().single(); if (r.error) { el.disabled = false; return toast("추가하지 못했어요"); } OB.todos.push(r.data); OB.adding = ""; return drawOb($(".main")); }
    obCommit(el);
  }
  async function obCommit(el) { if (!OB.edit) return; var x = (OB.todos || []).filter(function (y) { return String(y.id) === el.getAttribute("data-id"); })[0], f = el.getAttribute("data-obe"), v = el.value.trim(); OB.edit = null; if (!x) return drawOb($(".main"));
    if (f === "due") { if ((x.due_date || "") === v) return drawOb($(".main")); return obPatch(x, { due_date: v || null }); } if ((x.assignee || "") === v) return drawOb($(".main")); obPatch(x, { assignee: v || null }); }
  /* ---------- 센터 › 수업 · 훈련 스케줄 등록 · 수정 · 삭제 (관리자 페이지 saveBlockData · deleteBlock과 같은 동작) ---------- */
  var BCAT = ["기본 수업", "정기 훈련", "센터 점검(차단)", "세미나", "대회", "협업 행사"], BLOCKCAT = "센터 점검(차단)";
  function chooseBox(o) { return new Promise(function (res) { var box = document.createElement("div"), sel = o.sel || (o.radios ? o.radios[0].v : null); box.className = "cmd";
    var draw = function () { box.innerHTML = '<div class="box cf wide"><h3>' + esc(o.title) + "</h3>" + (o.sub ? '<p class="tsub">' + o.sub + "</p>" : "") + (o.radios ? '<div class="rads' + (o.grid ? " g2" : "") + '">' + o.radios.map(function (r) { return '<button class="rad' + (r.v === sel ? " on" : "") + '" data-rv="' + r.v + '"><b>' + esc(r.label) + '</b><span class="tsub">' + esc(r.desc || "") + "</span></button>"; }).join("") + "</div>" : "") + (o.html || "") +
      '<div class="' + (o.stack ? "col2" : "row2") + '">' + o.buttons.map(function (b) { return '<button class="btn lg ' + (b.tone || "weak") + '" data-bv="' + b.v + '">' + esc(typeof b.label === "function" ? b.label(sel) : b.label) + "</button>"; }).join("") + "</div></div>"; };
    draw(); root.appendChild(box);
    box.addEventListener("click", function (e) { if (e.target === box) { box.remove(); return res(null); } var r = e.target.closest("[data-rv]"); if (r) { sel = r.getAttribute("data-rv"); return draw(); } var b = e.target.closest("[data-bv]"); if (!b) return; var v = b.getAttribute("data-bv"); box.remove(); res(v === "__back" ? null : v === "__sel" ? sel : v); }); }); }
  function mnt(t) { var m = String(t || "").trim().match(/(\d{1,2}):(\d{2})/); return m ? +m[1] * 60 + +m[2] : null; }
  function spTok(s) { s = String(s || "").trim(); if (!s || s.indexOf("전체") >= 0) return null; return s.split(",").map(function (x) { return x.trim(); }).filter(Boolean); }
  function zoneOf(eq) { return /아스토리아|시네소|페마|산레모|이글원/.test(eq) ? "에스프레소존" : (/이지스터|스트롱홀드/.test(eq) ? "로스팅존" : ""); }
  function nZone(z) { z = String(z || "").replace(/\s+/g, ""); return z === "스터디룸" ? "스터디존" : z; }
  function isZone(t) { return /(존|룸)$/.test(String(t || "").trim()); }
  function eqKey(s) { return String(s || "").replace(/\s+/g, "").replace(/\([^()]*\)/g, ""); }
  function tokHit(a, b) { if (isZone(a) && isZone(b)) return nZone(a) === nZone(b); if (isZone(a)) return nZone(a) === nZone(zoneOf(b)); if (isZone(b)) return nZone(b) === nZone(zoneOf(a)); var x = eqKey(a), y = eqKey(b); return !!x && !!y && (x.indexOf(y) >= 0 || y.indexOf(x) >= 0); }
  function resTok(rs) { rs = String(rs || "").trim(); var i = rs.indexOf(" ("); return i < 0 ? rs : rs.slice(i + 2).replace(/\)$/, ""); }
  function hitRes(bs, rs) { var t = spTok(bs); if (!t) return true; var r = resTok(rs); return t.some(function (x) { return tokHit(x, r); }); }
  function hitBlk(a, b) { var x = spTok(a), y = spTok(b); if (!x || !y) return true; return x.some(function (t) { return y.some(function (u) { return tokHit(t, u); }); }); }
  async function findOverlaps(items, excl) {
    excl = (excl || []).map(String); var out = { res: [], blks: [] }; if (!items.length) return out; var dates = items.map(function (p) { return p.block_date; }).filter(function (x, i, a) { return a.indexOf(x) === i; }), center = items[0].center;
    var r = await Promise.all([sb.from("reservations").select("id,name,phone,batch,res_date,res_time,center,space_equip,status").in("res_date", dates).eq("center", center), sb.from("blocks").select("*").in("block_date", dates).eq("center", center)]), seen = {};
    (r[0].data || []).forEach(function (x) { var s = String(x.status || ""); if (s.indexOf("취소") > -1 || (s.indexOf("완료") > -1 && s.indexOf("이용") > -1)) return; var tt = String(x.res_time || "").split("~"), rs = mnt(tt[0]), re = mnt(tt[1]); if (rs == null || re == null) return; if (items.some(function (p) { return p.block_date === x.res_date && rs < mnt(p.end_time) && re > mnt(p.start_time) && hitRes(p.space_equip, x.space_equip); }) && !seen[x.id]) { seen[x.id] = 1; out.res.push(x); } });
    out.res.sort(function (a, b) { return (a.res_date + a.res_time).localeCompare(b.res_date + b.res_time); });
    (r[1].data || []).forEach(function (b) { if (excl.indexOf(String(b.id)) > -1 || b.category === BLOCKCAT) return; if (!items.some(function (p) { return p.block_date === b.block_date && mnt(b.start_time) < mnt(p.end_time) && mnt(b.end_time) > mnt(p.start_time) && hitBlk(p.space_equip, b.space_equip); })) return; out.blks.push({ b: b, n: trnOfBlk(b).filter(function (t) { return !isCancel(t); }).length }); });
    return out;
  }
  function confirmOverlaps(ov, label) {
    if (!ov.res.length && !ov.blks.length) return Promise.resolve("keep");
    var h = (ov.res.length ? '<div class="ovl">' + ov.res.slice(0, 30).map(function (r) { return '<div class="hrow"><div><b>' + esc(nb(r.name, r.batch)) + '</b><span class="tsub">' + esc(md(r.res_date) + " " + String(r.res_time || "").replace(/\s+/g, "")) + '</span></div><span class="tsub">' + esc(r.space_equip || "") + "</span></div>"; }).join("") + (ov.res.length > 30 ? '<p class="tsub">외 ' + (ov.res.length - 30) + "건</p>" : "") + "</div>" : "") +
      (ov.blks.length ? '<div class="note2"><b>겹치는 수업 · 훈련 스케줄 ' + ov.blks.length + "개</b>" + ov.blks.slice(0, 6).map(function (x) { return "<div>" + esc(md(x.b.block_date) + " " + x.b.start_time + " " + x.b.reason) + (x.n ? " · 신청 " + x.n + "명" : "") + "</div>"; }).join("") + '<p class="tsub">자동으로 취소되지 않아요. 스케줄을 직접 삭제하거나 옮겨 주세요.</p></div>' : "") +
      (ov.res.length ? '<p class="tsub">예약도 운영팀 취소하면 멤버 ' + ov.res.map(function (r) { return r.phone || r.name; }).filter(function (x, i, a) { return a.indexOf(x) === i; }).length + "명에게 취소 알림이 가요. 당일 취소 횟수에는 들어가지 않아요.</p>" : "");
    return chooseBox({ title: ov.res.length ? "겹치는 예약 " + ov.res.length + "건" : "겹치는 수업 · 훈련 스케줄 " + ov.blks.length + "개", sub: label, html: h, stack: true, buttons: ov.res.length ? [{ v: "cancel", label: "예약도 운영팀 취소하고 저장", tone: "pri" }, { v: "keep", label: "예약은 그대로 두고 저장" }, { v: "__back", label: "돌아가기", tone: "ghost" }] : [{ v: "keep", label: "그대로 저장", tone: "pri" }, { v: "__back", label: "돌아가기", tone: "ghost" }] });
  }
  async function cancelOverRes(list, why) {
    if (!list || !list.length) return 0; var u = await sb.from("reservations").update({ status: "운영팀 취소" }).in("id", list.map(function (r) { return r.id; })); if (u.error) { toast("겹치는 예약을 취소하지 못했어요. 예약 목록에서 직접 취소해 주세요"); return 0; }
    var t = ymd(new Date()), n = list.filter(function (r) { return r.res_date >= t && r.phone; }).map(function (r) { return { member_phone: r.phone, member_name: r.name, title: "예약이 운영팀 사정으로 취소됐어요", message: r.name + "님의 " + mdK(r.res_date) + " " + String(r.res_time || "").replace(/\s+/g, "") + " " + (r.space_equip || "") + " 예약이 " + (why ? "운영팀 일정 [" + why + "] 때문에" : "운영팀 사정으로") + " 취소됐어요.\n\n불편을 드려 죄송해요. 다른 시간으로 다시 예약해 주세요.", related_type: "reservation_cancel", related_id: String(r.id) }; });
    if (n.length) try { await sb.from("member_notifications").insert(n); } catch (e) {} return list.length;
  }
  async function siblings(b) { if (!b || !b.series_id) return []; var r = await sb.from("blocks").select("*").eq("series_id", b.series_id).gte("block_date", ymd(new Date())).order("block_date").order("start_time"); return r.data || []; }
  async function chooseScope(b, sibs, verb, ex) {
    ex = ex || {}; var after = sibs.filter(function (x) { return x.block_date > b.block_date || (x.block_date === b.block_date && (String(x.id) === String(b.id) || x.start_time >= b.start_time)); });
    var span = function (a) { return a.length ? a[0].block_date.slice(5).replace("-", "/") + " – " + a[a.length - 1].block_date.slice(5).replace("-", "/") + " · " + a.length + "개" : ""; }, cnt = function (v) { return v === "one" ? 1 : v === "after" ? after.length : sibs.length; };
    var v = await chooseBox({ title: "반복 스케줄 " + verb, sub: esc((b.reason || "") + " · " + (b.center || "") + " · " + dow(b.block_date) + " " + b.start_time), html: ex.html || "", radios: [{ v: "one", label: "이 스케줄만", desc: md(b.block_date) + (ex.one || "") }, { v: "after", label: "이 스케줄과 이후 스케줄", desc: span(after) + (ex.after || "") }, { v: "all", label: "반복 스케줄 전체", desc: span(sibs) + (ex.all || "") + " · 지난 스케줄은 그대로" }],
      buttons: [{ v: "__back", label: "닫기" }, { v: "__sel", label: verb + "하기", tone: verb === "삭제" ? "dng" : "pri" }] });
    if (!v) return null; return { scope: v, targets: v === "one" ? [b] : v === "after" ? after : sibs };
  }
  async function updOne(old, np) {
    var r = await sb.from("blocks").update(np).eq("id", old.id), out = { error: r.error, updated: 0, notis: [] }; if (r.error) return out;
    try { var ok = "[" + old.category + "] " + old.reason, otr = old.start_time + "~" + old.end_time, nk = "[" + np.category + "] " + np.reason, ntr = np.start_time + "~" + np.end_time;
      var fr = await sb.from("trainings").select("*").like("content", old.block_date + " ||%");
      var aff = (fr.data || []).filter(function (t) { if (isCancel(t)) return false; var c = String(t.content || "").split("||").map(function (s) { return s.trim(); }); return c.length >= 5 && c[0] === old.block_date && c[2] === otr && c[3] === old.center && c[4] === ok; });
      for (var i = 0; i < aff.length; i++) { var c = String(aff[i].content || "").split("||").map(function (s) { return s.trim(); }); c[0] = np.block_date; c[1] = np.space_equip || "공간 미정"; c[2] = ntr; c[3] = np.center; c[4] = nk; await sb.from("trainings").update({ content: c.join(" || ") }).eq("id", aff[i].id); }
      out.updated = aff.length;
      try { await sb.from("cupping_sessions").update({ scheduled_at: new Date(np.block_date + "T" + np.start_time + ":00+09:00").toISOString(), title: np.reason, center: np.center }).eq("block_id", old.id); } catch (e) {}
      var ch = []; if (old.block_date !== np.block_date) ch.push("날짜: " + old.block_date + " → " + np.block_date); if (otr !== ntr) ch.push("시간: " + otr + " → " + ntr); if (old.center !== np.center) ch.push("센터: " + old.center + " → " + np.center); if ((old.space_equip || "전체") !== (np.space_equip || "전체")) ch.push("공간·장비: " + (old.space_equip || "전체") + " → " + (np.space_equip || "전체")); if (old.reason !== np.reason) ch.push("스케줄 이름: " + old.reason + " → " + np.reason);
      if (ch.length) aff.forEach(function (t) { out.notis.push({ phone: t.phone, name: t.name, reason: old.reason, date: old.block_date, changes: ch, id: String(old.id) }); });
    } catch (e) {} return out;
  }
  function mergeNotis(list) { var by = {}; list.forEach(function (n) { var k = n.phone || n.name; (by[k] = by[k] || []).push(n); }); return Object.keys(by).map(function (k) { var a = by[k], f = a[0];
    return { member_phone: f.phone, member_name: f.name, title: "신청한 수업·훈련 정보가 바뀌었어요", message: a.length === 1 ? f.name + "님이 신청하신 [" + f.reason + "]의 정보가 다음과 같이 바뀌었어요.\n\n" + f.changes.join("\n") + "\n\n일정을 확인하고 참여가 어려우면 신청을 취소해 주세요." : f.name + "님이 신청하신 일정 " + a.length + "개의 정보가 다음과 같이 바뀌었어요.\n\n" + a.map(function (n) { return "[" + n.reason + "] " + mdK(n.date) + "\n" + n.changes.join("\n"); }).join("\n\n") + "\n\n일정을 확인하고 참여가 어려우면 신청을 취소해 주세요.", related_type: "training_change", related_id: f.id }; }); }
  function sessPayload(b) { var d = 90; if (b.start_time && b.end_time) { var x = mnt(b.end_time) - mnt(b.start_time); if (x > 0) d = x; } return { block_id: b.id, slug: b.block_date + "-cupping-" + Math.random().toString(36).slice(2, 6), title: b.reason || "커핑 세션", type: "sensory_training", center: String(b.center || "").indexOf("광진") > -1 ? "gwangjin" : "mapo", scheduled_at: b.block_date + "T" + (b.start_time || "14:00") + ":00+09:00", duration_min: d, status: "upcoming" }; }
  async function syncCupping(ids, on) { // 관리자 페이지와 같아요: 켜면 세션이 없는 스케줄에 세션을 만들고, 끄면 세션은 남겨 둬요
    if (!ids.length) return; await sb.from("blocks").update({ is_cupping: on }).in("id", ids); if (!on) return;
    var r = await sb.from("blocks").select("id,block_date,start_time,end_time,center,reason,category").in("id", ids), ex = await sb.from("cupping_sessions").select("block_id").in("block_id", ids), has = {}; (ex.data || []).forEach(function (x) { has[x.block_id] = 1; });
    var p = (r.data || []).filter(function (b) { return !has[b.id]; }).map(sessPayload); if (p.length) await sb.from("cupping_sessions").insert(p);
  }
  var BE = null, SPC = null;
  async function spaceOpts() { if (SPC) return SPC; var r = await sb.from("blocks").select("center,space_equip").limit(3000), m = { "마포 센터": {}, "광진 센터": {} }; (r.data || []).forEach(function (b) { (spTok(b.space_equip) || []).forEach(function (t) { t = t.replace(/\s+\(/g, " (").replace(/,$/, ""); if (t && m[b.center]) m[b.center][t] = 1; }); }); SPC = {}; Object.keys(m).forEach(function (c) { SPC[c] = Object.keys(m[c]).sort(function (a, b) { return (isZone(b) - isZone(a)) || a.localeCompare(b, "ko"); }); }); return SPC; }
  var MGRS = null; async function mgrList() { if (MGRS) return MGRS; try { var r = await sb.rpc("wc_admin_list"); MGRS = (r.data || []).filter(function (a) { return a.active !== false && a.name; }).sort(function (a, b) { return ((b.job_label === "교육 매니저") - (a.job_label === "교육 매니저")) || String(a.name).localeCompare(String(b.name), "ko"); }); } catch (e) { MGRS = []; } return MGRS; }
  async function blkEditor(b, tpl) {
    var sp = await spaceOpts(), d0 = st.q.get("date") || ymd(new Date());
    if (!b && tpl) { await blkEditor(null); Object.assign(BE, { category: tpl.category, reason: tpl.reason || "", center: tpl.center, spaces: spTok(tpl.space_equip) || [], date: addDays(tpl.block_date < ymd(new Date()) ? ymd(new Date()) : tpl.block_date, 7), st: tpl.start_time, en: tpl.end_time, cap: tpl.capacity == null ? "" : String(tpl.capacity), batch: tpl.target_batch || "", cup: tpl.is_cupping === true || tpl.is_cupping === "true", mgr: tpl.manager_name || "", mgrEtc: !!tpl.manager_name && !(MGRS || []).some(function (a) { return a.name === tpl.manager_name; }) }); var bx = root.querySelector(".box.be"); if (bx && BE.redraw) BE.redraw(); return; }
    BE = b ? { id: b.id, old: b, category: b.category, reason: b.reason || "", center: b.center, spaces: spTok(b.space_equip) || [], date: b.block_date, end: "", mode: "daily", dows: [], span: false, allDay: b.start_time === "00:00" && b.end_time === "23:59", st: b.start_time, en: b.end_time, cap: b.capacity == null ? "" : String(b.capacity), batch: b.target_batch || "", cup: b.is_cupping === true || b.is_cupping === "true", mgr: b.manager_name || "", mgrEtc: false }
      : { id: null, category: "정기 훈련", reason: "", center: CENTER[centerKey()] === "전체" ? "마포 센터" : CENTER[centerKey()], spaces: [], date: d0, end: "", mode: "daily", dows: [], span: false, allDay: false, st: "14:00", en: "16:00", cap: "", batch: "", cup: false, mgr: "", mgrEtc: false };
    var mgrs = await mgrList(); if (BE.mgr && !mgrs.some(function (a) { return a.name === BE.mgr; })) BE.mgrEtc = true;
    var box = document.createElement("div"); box.className = "cmd";
    var draw = function () { var E = BE, list = (sp[E.center] || []).concat(E.spaces.filter(function (x) { return (sp[E.center] || []).indexOf(x) < 0; })), isB = E.category === BLOCKCAT, rng = !E.id && E.end && E.end !== E.date, dates = rng ? blkDates() : null;
      box.innerHTML = '<div class="box cf wide be"><h3>' + (E.id ? "스케줄 수정" : "스케줄 등록") + "</h3>" +
        '<div class="frm"><label>구분</label><div class="opts" style="margin:0">' + BCAT.map(function (c) { return '<button class="chip' + (E.category === c ? " on" : "") + '" data-bc="' + c + '">' + c + "</button>"; }).join("") + '</div>' +
        '<label>이름</label><input class="dinp w" data-bf="reason" placeholder="' + (isB ? "예: 정기 점검" : "예: 센서리 훈련 커핑") + '" value="' + esc(E.reason) + '">' +
        '<label>센터</label><div class="seg">' + ["마포 센터", "광진 센터"].map(function (c) { return '<button class="' + (E.center === c ? "on" : "") + '" data-bctr="' + c + '">' + c.replace(" 센터", "") + "</button>"; }).join("") + "</div>" +
        '<label>공간 · 장비</label><div><div class="opts" style="margin:0"><button class="chip' + (!E.spaces.length ? " on" : "") + '" data-bsp="">공간 전체</button>' + list.map(function (x) { return '<button class="chip' + (E.spaces.indexOf(x) > -1 ? " on" : "") + '" data-bsp="' + esc(x) + '">' + esc(x) + "</button>"; }).join("") + '</div><input class="dinp" data-bspn placeholder="목록에 없으면 적고 Enter" style="margin-top:8px;width:240px"></div>' +
        '<label>날짜</label><div class="dr"><input type="date" class="dinp" data-bf="date" value="' + esc(E.date) + '">' + (E.id ? "" : '<span class="tsub">–</span><input type="date" class="dinp" data-bf="end" value="' + esc(E.end) + '"><span class="tsub">여러 날이면 끝나는 날도 골라요</span>') + "</div>" +
        (rng ? '<label>반복</label><div><div class="seg">' + [["daily", "매일"], ["weekly", "매주"], ["monthly", "매월"]].map(function (m) { return '<button class="' + (!E.span && E.mode === m[0] ? "on" : "") + '" data-bmode="' + m[0] + '">' + m[1] + "</button>"; }).join("") + (isB && !E.allDay ? '<button class="' + (E.span ? "on" : "") + '" data-bmode="span">이어서 (첫날 시작 ~ 마지막 날 종료)</button>' : "") + "</div>" +
          (E.mode === "weekly" && !E.span ? '<div class="opts" style="margin:8px 0 0">' + "일월화수목금토".split("").map(function (w, i) { return '<button class="chip' + (E.dows.indexOf(i) > -1 ? " on" : "") + '" data-bdow="' + i + '">' + w + "</button>"; }).join("") + "</div>" : "") + '<p class="tsub" style="margin-top:8px">' + (dates.error ? '<span class="dn">' + esc(dates.error) + "</span>" : dates.dates.length + "개 스케줄을 만들어요") + "</p></div>" : "") +
        '<label>시간</label><div class="dr">' + (isB ? '<button class="chip' + (E.allDay ? " on" : "") + '" data-ballday="1">하루 종일</button>' : "") + (E.allDay ? "" : '<input type="time" class="dinp" data-bf="st" value="' + esc(E.st) + '"><span class="tsub">–</span><input type="time" class="dinp" data-bf="en" value="' + esc(E.en) + '">') + "</div>" +
        '<label>진행 매니저</label><div><div class="opts" style="margin:0"><button class="chip' + (!E.mgr && !E.mgrEtc ? " on" : "") + '" data-bmgr="">정하지 않음</button>' + mgrs.map(function (a) { return '<button class="chip' + (!E.mgrEtc && E.mgr === a.name ? " on" : "") + '" data-bmgr="' + esc(a.name) + '">' + esc(a.name) + (a.job_label ? ' <span class="tsub">' + esc(a.job_label) + "</span>" : "") + "</button>"; }).join("") + '<button class="chip' + (E.mgrEtc ? " on" : "") + '" data-bmgretc="1">직접 입력</button></div>' + (E.mgrEtc ? '<input class="dinp" data-bf="mgr" maxlength="30" placeholder="진행하는 분 이름" value="' + esc(E.mgr) + '" style="margin-top:8px;width:240px">' : "") + '<p class="tsub" style="margin-top:8px">위커피 캘린더 일정 제목 끝에 이름이 붙어요</p></div>' +
        (isB ? "" : '<label>정원</label><div class="dr"><input class="dinp" data-bf="cap" inputmode="numeric" style="width:96px" value="' + esc(E.cap) + '"><span class="tsub">비우면 제한 없음 · 0이면 오픈 예정</span></div><label>대상 기수</label><div class="dr"><input class="dinp" data-bf="batch" style="width:96px" placeholder="전체" value="' + esc(E.batch) + '"><span class="tsub">비우면 전체 기수 · 숫자만 적어도 돼요</span></div>' +
          '<label>커핑</label><button class="chip' + (E.cup ? " on" : "") + '" data-bcup="1" style="justify-self:start">' + (E.cup ? "커핑 세션으로 운영해요" : "커핑 세션으로 운영 안 해요") + "</button>") + "</div>" +
        '<div class="row2"><button class="btn lg weak" data-cl="1">닫기</button><button class="btn lg pri" data-ok="1"' + (BE.busy ? " disabled" : "") + ">" + (E.id ? "저장" : "등록") + "</button></div></div>"; };
    BE.redraw = draw; draw(); root.appendChild(box);
    box.addEventListener("input", function (e) { var f = e.target.getAttribute("data-bf"); if (!f) return; BE[f] = e.target.value; if (f === "end" || f === "date") { var p = e.target.selectionStart; draw(); } });
    box.addEventListener("keydown", function (e) { if (e.target.hasAttribute("data-bspn") && e.key === "Enter" && !e.isComposing) { var v = e.target.value.trim(); if (v && BE.spaces.indexOf(v) < 0) BE.spaces.push(v); draw(); } });
    box.addEventListener("click", async function (e) { var t = e.target, el;
      if (t === box || t.closest("[data-cl]")) return box.remove();
      if ((el = t.closest("[data-bc]"))) { BE.category = el.getAttribute("data-bc"); if (BE.category !== BLOCKCAT) { BE.allDay = false; BE.span = false; } return draw(); }
      if ((el = t.closest("[data-bctr]"))) { BE.center = el.getAttribute("data-bctr"); BE.spaces = []; return draw(); }
      if ((el = t.closest("[data-bsp]"))) { var v = el.getAttribute("data-bsp"); if (!v) BE.spaces = []; else { var i = BE.spaces.indexOf(v); i > -1 ? BE.spaces.splice(i, 1) : BE.spaces.push(v); } return draw(); }
      if ((el = t.closest("[data-bmode]"))) { var m = el.getAttribute("data-bmode"); if (m === "span") BE.span = !BE.span; else { BE.mode = m; BE.span = false; } return draw(); }
      if ((el = t.closest("[data-bdow]"))) { var d = +el.getAttribute("data-bdow"), j = BE.dows.indexOf(d); j > -1 ? BE.dows.splice(j, 1) : BE.dows.push(d); return draw(); }
      if (t.closest("[data-ballday]")) { BE.allDay = !BE.allDay; if (BE.allDay) BE.span = false; return draw(); }
      if (t.closest("[data-bcup]")) { BE.cup = !BE.cup; return draw(); }
      if ((el = t.closest("[data-bmgr]"))) { BE.mgr = el.getAttribute("data-bmgr"); BE.mgrEtc = false; return draw(); }
      if (t.closest("[data-bmgretc]")) { if (!BE.mgrEtc) { BE.mgrEtc = true; BE.mgr = mgrs.some(function (a) { return a.name === BE.mgr; }) ? "" : BE.mgr; draw(); var mi = box.querySelector("[data-bf=mgr]"); if (mi) mi.focus(); } return; }
      if (t.closest("[data-ok]")) { if (BE.busy) return; BE.busy = true; var ok = await blkSave(); BE.busy = false; if (ok) { box.remove(); closeDrawer(); await loadCls(true); render(); } else draw(); }
    });
  }
  function blkDates() { var E = BE, s = E.date, en = E.end; if (!s) return { error: "시작 날짜를 골라 주세요", dates: [] }; if (!en || en === s) return { dates: [s], range: false }; if (en < s) return { error: "끝나는 날이 시작하는 날보다 늦어야 해요", dates: [] };
    var sd = new Date(s + "T00:00:00"), ed = new Date(en + "T00:00:00"), out = [];
    if (E.span || E.mode === "daily") for (var d = new Date(sd); d <= ed; d.setDate(d.getDate() + 1)) out.push(f8(d));
    else if (E.mode === "weekly") { var dw = E.dows.length ? E.dows : [sd.getDay()]; for (var d2 = new Date(sd); d2 <= ed; d2.setDate(d2.getDate() + 1)) if (dw.indexOf(d2.getDay()) > -1) out.push(f8(d2)); }
    else for (var i = 0; i < 121; i++) { var t = new Date(sd.getFullYear(), sd.getMonth() + i, 1), last = new Date(t.getFullYear(), t.getMonth() + 1, 0).getDate(); t.setDate(Math.min(sd.getDate(), last)); if (t > ed) break; out.push(f8(t)); }
    if (!out.length) return { error: "이 기간에 해당하는 날짜가 없어요", dates: [] }; if (out.length > 60) return { error: "한 번에 60개까지 등록할 수 있어요. 지금은 " + out.length + "개예요", dates: [] }; return { dates: out, range: true }; }
  async function blkSave() {
    var E = BE, st0 = E.allDay ? "00:00" : E.st, en0 = E.allDay ? "23:59" : E.en, batch = String(E.batch || "").trim(); if (/^\d+$/.test(batch)) batch += "기";
    if (!E.date || !st0 || !en0 || !E.reason.trim()) { toast("필수 항목을 모두 입력해 주세요"); return false; } if (E.cap !== "" && !/^-?\d+$/.test(String(E.cap).trim())) { toast("정원은 숫자로 입력해 주세요"); return false; }
    var isB = E.category === BLOCKCAT, base = { start_time: st0, end_time: en0, category: E.category, center: E.center, space_equip: E.spaces.length ? E.spaces.join(", ") : "전체", reason: E.reason.trim(), capacity: isB || E.cap === "" ? null : parseInt(E.cap, 10), target_batch: isB ? null : (batch || null), is_cupping: isB ? false : E.cup, manager_name: String(E.mgr || "").trim() || null };
    var label = esc("[" + E.category + "] " + base.reason + " · " + E.center), ids = [];
    if (E.id) {
      if (en0 <= st0) { toast("종료 시간이 시작 시간보다 늦어야 해요"); return false; }
      var old = E.old, targets = [old], scope = "one";
      if (old.series_id && old.series_kind !== "span" && old.block_date === E.date) { var sibs = await siblings(old); if (sibs.length > 1) { var pk = await chooseScope(old, sibs, "수정"); if (!pk) return false; scope = pk.scope; targets = pk.targets; } }
      var items = targets.map(function (b) { return { old: b, p: Object.assign({}, base, { block_date: scope === "one" ? E.date : b.block_date }) }; });
      var ov = await findOverlaps(items.map(function (x) { return x.p; }), targets.map(function (b) { return b.id; })); var act = await confirmOverlaps(ov, label + " · " + (items.length === 1 ? md(items[0].p.block_date) : items.length + "개")); if (!act) return false;
      var up = 0, notis = []; for (var i = 0; i < items.length; i++) { var r = await updOne(items[i].old, items[i].p); if (r.error) { toast("저장하지 못했어요. 다시 시도해 주세요"); return false; } up += r.updated; notis = notis.concat(r.notis); }
      var nt = 0; if (notis.length) { var mg = mergeNotis(notis), nr = await sb.from("member_notifications").insert(mg); if (!nr.error) nt = mg.length; }
      var cn = act === "cancel" ? await cancelOverRes(ov.res, base.reason) : 0; ids = targets.map(function (b) { return b.id; }); await syncCupping(ids, base.is_cupping);
      toast((items.length > 1 ? "스케줄 " + items.length + "개를 수정했어요" : "저장했어요") + (up ? " · 신청 " + up + "건 정보도 바꿨어요" + (nt ? " (멤버 " + nt + "명에게 알림)" : "") : "") + (cn ? " · 겹친 예약 " + cn + "건 운영팀 취소" : "")); return true;
    }
    var rr = blkDates(); if (rr.error) { toast(rr.error); return false; } var span = rr.range && E.span && isB && !E.allDay;
    if (!span && en0 <= st0) { toast("종료 시간이 시작 시간보다 늦어야 해요"); return false; }
    var ps = rr.dates.map(function (d, k) { return Object.assign({}, base, { block_date: d, start_time: span ? (k === 0 ? st0 : "00:00") : st0, end_time: span ? (k === rr.dates.length - 1 ? en0 : "23:59") : en0 }); });
    if (ps.length > 1) { var sid = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) { var r = Math.random() * 16 | 0; return (c === "x" ? r : (r & 3 | 8)).toString(16); }); ps.forEach(function (p) { p.series_id = sid; p.series_kind = span ? "span" : E.mode; }); }
    var ov2 = await findOverlaps(ps, []), act2 = await confirmOverlaps(ov2, label + " · " + (ps.length === 1 ? md(ps[0].block_date) : ps.length + "개")); if (!act2) return false;
    var ins = await sb.from("blocks").insert(ps).select("id"); if (ins.error) { toast("저장하지 못했어요. 다시 시도해 주세요"); return false; }
    ids = (ins.data || []).map(function (x) { return x.id; }); var cn2 = act2 === "cancel" ? await cancelOverRes(ov2.res, base.reason) : 0; if (base.is_cupping) await syncCupping(ids, true);
    toast((ps.length > 1 ? "스케줄 " + ps.length + "개를 등록했어요" : "등록했어요") + (cn2 ? " · 겹친 예약 " + cn2 + "건 운영팀 취소" : "")); return true;
  }
  async function blkApplicants(b) { var k = "[" + b.category + "] " + b.reason, tr = b.start_time + "~" + b.end_time, r = await sb.from("trainings").select("*").like("content", b.block_date + " ||%"); return (r.data || []).filter(function (t) { if (isCancel(t)) return false; var c = String(t.content || "").split("||").map(function (s) { return s.trim(); }); return c.length >= 5 && c[0] === b.block_date && c[2] === tr && c[3] === b.center && c[4] === k; }); }
  async function removeCupPart(t, b) { var s = await sb.from("cupping_sessions").select("id").eq("block_id", b.id).maybeSingle(); if (!s.data) return; var ps = await sb.from("cupping_participants").select("*, members(phone)").eq("session_id", s.data.id), d = dg(t.phone); for (var i = 0; i < (ps.data || []).length; i++) { var p = ps.data[i], pp = p.member_id ? (p.members && p.members.phone) : p.guest_phone; if (dg(pp) === d) await sb.from("cupping_participants").delete().eq("id", p.id); } }
  async function blkDelete(b) {
    var run = async function (targets) { var by = {}, total = 0;
      for (var i = 0; i < targets.length; i++) { var x = targets[i], aff = await blkApplicants(x); total += aff.length;
        for (var j = 0; j < aff.length; j++) { var t = aff[j]; try { await sb.from("trainings").update({ status: "운영팀 취소", cancel_reason: "일정 삭제" }).eq("id", t.id); await removeCupPart(t, x); } catch (e) {} var k = t.phone || t.name; (by[k] = by[k] || { phone: t.phone, name: t.name, list: [], id: String(x.id) }).list.push(x); }
        try { await sb.from("cupping_sessions").update({ status: "cancelled" }).eq("block_id", x.id).neq("status", "ended"); } catch (e) {}
        var d = await sb.from("blocks").delete().eq("id", x.id); if (d.error) { toast("삭제하지 못했어요. 다시 시도해 주세요"); await loadCls(true); return render(); } }
      var notis = Object.keys(by).map(function (k) { var m = by[k]; return { member_phone: m.phone, member_name: m.name, title: "신청한 수업·훈련이 취소됐어요", message: m.list.length === 1 ? m.name + "님이 신청하신 [" + m.list[0].reason + "] (" + m.list[0].block_date + " " + m.list[0].start_time + "~" + m.list[0].end_time + ") 일정이 운영팀 사정으로 취소됐어요.\n\n불편을 드려 죄송해요. 다른 일정을 신청해 주세요." : m.name + "님이 신청하신 일정 " + m.list.length + "개가 운영팀 사정으로 취소됐어요.\n\n" + m.list.map(function (y) { return "[" + y.reason + "] " + y.block_date + " " + y.start_time + "~" + y.end_time; }).join("\n") + "\n\n불편을 드려 죄송해요. 다른 일정을 신청해 주세요.", related_type: "training_cancel", related_id: m.id }; });
      if (notis.length) try { await sb.from("member_notifications").insert(notis); } catch (e) {}
      toast((targets.length > 1 ? "스케줄 " + targets.length + "개를 삭제했어요" : "삭제했어요") + (total ? " · 신청 " + total + "건은 운영팀 취소로 처리했어요" : "")); closeDrawer(); await loadCls(true); render(); };
    if (b.series_id) { var sibs = await siblings(b); if (sibs.length > 1) { var cnt = {}; sibs.forEach(function (x) { cnt[x.id] = trnOfBlk(x).filter(function (t) { return !isCancel(t); }).length; }); var sum = function (a) { return a.reduce(function (s, x) { return s + (cnt[x.id] || 0); }, 0); }, after = sibs.filter(function (x) { return x.block_date > b.block_date || (x.block_date === b.block_date && x.start_time >= b.start_time); });
      var pk = await chooseScope(b, sibs, "삭제", { one: " · 신청 " + (cnt[b.id] || 0) + "명", after: " · 신청 " + sum(after) + "명", all: " · 신청 " + sum(sibs) + "명", html: '<p class="tsub">신청은 운영팀 취소로 바뀌고 멤버에게 알림이 가요. 커핑 세션도 함께 취소돼요. 이미 끝난 커핑 세션은 남겨 둬요.</p>' }); if (pk) run(pk.targets); return; } }
    var aff = await blkApplicants(b);
    confirmBox("스케줄 삭제", aff.length ? "<p>이 스케줄에 신청자 <b>" + aff.length + "명</b>이 있어요.</p><p class=\"tsub\">삭제하면 신청은 운영팀 취소로 바뀌고 멤버에게 알림이 가요.</p>" : "<p>이 스케줄을 삭제할까요?</p>", "삭제", function () { return run([b]); });
  }
  /* ---------- WDS (wds-bundle.json을 쉘 안에 바로 그려요 · 스타일은 #wds 안에만 적용돼요) ---------- */
  var WDS = { node: null, busy: false };
  async function pageWds(main) {
    var area = { "wds/product": "프로덕트", "wds/visual": "비주얼", "wds/ops": "운영" }[st.page];
    main.classList.add("flush");
    if (!WDS.node) {
      main.innerHTML = '<p class="empty">WDS 문서를 불러오는 중이에요</p>'; if (WDS.busy) return; WDS.busy = true;
      try { var r = await fetch(BASE + "wds-bundle.json"); var d = await r.json();
        var stl = document.createElement("style"); stl.textContent = d.css; document.head.appendChild(stl);
        var el = document.createElement("div"); el.id = "wds"; el.className = "inshell"; el.innerHTML = d.html;
        $$("[data-wds-src]", el).forEach(function (im) { var k = im.getAttribute("data-wds-src"); if (d.img[k]) im.src = d.img[k]; });
        if (st.page.indexOf("wds/") !== 0) { WDS.busy = false; return; } main.innerHTML = ""; main.appendChild(el); WDS.node = el;
        (0, eval)(d.js);
      } catch (e) { main.innerHTML = '<div class="card empty"><b>WDS 문서를 불러오지 못했어요</b>새로고침해 주세요.</div>'; WDS.busy = false; return; }
      WDS.busy = false;
    } else { main.innerHTML = ""; main.appendChild(WDS.node); }
    var tab = $('[data-area-tab="' + area + '"]', WDS.node); if (tab && tab.getAttribute("aria-current") !== "true") tab.click();
  }
  /* 수업 명단에 멤버 추가 (관리자 43 · admin_add_training) */
  async function rosterAdd(b) {
    await loadMem(false); var key = blkKey(b), content = b.block_date + " || " + (b.space_equip || "공간 미정") + " || " + b.start_time + "~" + b.end_time + " || " + b.center + " || " + key, box = document.createElement("div"), q = "";
    var inList = function (m) { return trnOfBlk(b).some(function (t) { return !isCancel(t) && dg(t.phone) === dg(m.phone); }); };
    var draw = function () { var qq = q.trim().toLowerCase(), qd = qq.replace(/\D/g, ""), list = qq ? MB.list.filter(function (m) { return (m.name || "").toLowerCase().indexOf(qq) > -1 || (qd.length >= 3 && dg(m.phone).indexOf(qd) > -1); }).slice(0, 20) : [];
      $(".rl", box).innerHTML = !qq ? '<p class="tsub">이름이나 연락처로 찾아요</p>' : list.length ? list.map(function (m) { var n = CL.trn.filter(function (t) { var i = tInfo(t); return i && !isCancel(t) && dg(t.phone) === dg(m.phone) && i.key === key; }).length, has = inList(m);
        return '<div class="hrow"><div><b>' + esc(m.name) + ' <span class="tsub">' + esc(m.batch || "") + '</span></b><span class="tsub">' + esc(mStat(m)) + (n ? " · 이 수업 " + n + "회 신청" : "") + (has ? "" : " · 추가하면 " + (n + 1) + "회차") + "</span></div>" + (has ? '<span class="badge mu">추가됨</span>' : '<button class="btn sm pri" data-radd="' + esc(m.id) + '">추가</button>') + "</div>"; }).join("") : '<p class="tsub">찾는 멤버가 없어요</p>'; };
    box.className = "cmd"; box.innerHTML = '<div class="box cf wide"><h3>명단에 멤버 추가</h3><p class="tsub">' + esc(md(b.block_date) + " " + b.start_time + " · " + b.reason) + ' · 재수강처럼 운영팀이 직접 넣을 때 써요</p><label class="inp" style="margin:16px 0 8px;width:100%">' + ICON.search + '<input data-rq placeholder="이름, 연락처"></label><div class="rl"></div><div class="row2"><button class="btn lg weak" data-cl="1">닫기</button></div></div>';
    root.appendChild(box); draw(); var inp = $("[data-rq]", box); inp.focus(); inp.addEventListener("input", function () { q = inp.value; draw(); });
    box.addEventListener("click", async function (e) { if (e.target === box || e.target.closest("[data-cl]")) { box.remove(); return render(); } var a = e.target.closest("[data-radd]"); if (!a) return; a.disabled = true;
      var r = await sb.rpc("admin_add_training", { p_member_id: a.getAttribute("data-radd"), p_content: content }), d = r.data, why = d && d.reason;
      if (r.error || !d || !d.ok) { a.disabled = false; toast(why === "dup" ? "이미 이 수업 명단에 있어요" : why === "auth" ? "관리자 로그인이 필요해요" : why === "member" ? "멤버 정보를 찾지 못했어요" : "추가하지 못했어요. 다시 시도해 주세요"); if (why === "dup") { await loadCls(true); draw(); } return; }
      toast("명단에 추가했어요"); if (d.row) CL.trn.push(d.row); else await loadCls(true); draw(); });
  }
  /* ---------- 센터 › 커핑 (관리자 커핑 1~9와 같은 데이터 · 같은 저장 방식) ---------- */
  var CP = { list: [], loadedAt: 0, s: null, beans: [], parts: [], apps: [], refs: {}, recs: null, refBean: null, editBean: null, liveT: null };
  var IKEYS = ["int_fragrance", "int_aroma", "int_flavor", "int_aftertaste", "int_acidity", "int_sweetness", "int_mouthfeel"], QKEYS = ["q_fragrance", "q_aroma", "q_flavor", "q_aftertaste", "q_acidity", "q_sweetness", "q_mouthfeel", "q_overall"];
  var KLAB = { fragrance: "프래그런스", aroma: "아로마", flavor: "플레이버", aftertaste: "애프터테이스트", acidity: "산미", sweetness: "단맛", mouthfeel: "마우스필", overall: "종합" };
  var REFCOLS = IKEYS.concat(QKEYS, ["nonuniform_cups", "defective_cups", "cva_score", "form_type", "extrinsic"]);
  var AMODE = [["full", "묘사 + 정동 (전체 CVA)", "강도 · 품질 모두 입력 · CVA 점수와 정확도 둘 다 기록"], ["descriptive", "묘사 평가만", "강도(0–15) · 향미만 · 정확도만 기록"], ["affective", "정동 평가만", "품질(1–9) · 컵 평가만 · CVA 점수만 기록"]];
  var LIVEDEF = [["분쇄 & 프래그런스 평가", 180], ["물 붓기 & 침지 (93°C · 4분)", 240], ["크러스트 브레이크 & 웻 아로마", 120], ["스키밍 & 식히기", 120], ["테이스팅 (70→55→38°C)", 840]];
  function cva(q, nu, de) { var v = QKEYS.map(function (k) { return q[k]; }); if (v.some(function (x) { return x == null; })) return null; var s = v.reduce(function (a, b) { return a + Number(b); }, 0); return Math.max(0, Math.round(100 * (0.65625 * s + 52.75 - 2 * (Number(nu) || 0) - 4 * (Number(de) || 0))) / 100); }
  function cupOn(b) { return b.is_cupping === true || b.is_cupping === "true"; }
  async function loadCupList(force) {
    if (!force && Date.now() - CP.loadedAt < 60000) return true; var from = new Date(); from.setDate(from.getDate() - 45);
    var r = await sb.from("blocks").select("*").gte("block_date", f8(from)).order("block_date").order("start_time").limit(800); if (r.error) return false;
    var all = r.data || [], ids = all.map(function (b) { return b.id; }), ss = {};
    if (ids.length) { var s = await sb.from("cupping_sessions").select("*").in("block_id", ids); (s.data || []).forEach(function (x) { ss[x.block_id] = x; }); }
    CP.list = all.filter(function (b) { return cupOn(b) || ss[b.id]; }).map(function (b) { return { b: b, s: ss[b.id] || null }; }); /* 지금 관리자 페이지와 같이 '커핑 세션으로 운영'을 켠 스케줄만 */ CP.loadedAt = Date.now(); return true;
  }
  async function pageCup(main) {
    if (!CP.loadedAt) main.innerHTML = '<div class="ph"><h1>커핑</h1><span class="sub">불러오는 중</span></div>';
    var ok = await loadCupList(false); await loadCls(false); if (st.page !== "ops/center/cupping") return;
    if (!ok) { main.innerHTML = '<div class="ph"><h1>커핑</h1></div><div class="card empty"><b>불러오지 못했어요</b>새로고침해 주세요.</div>'; return; }
    if (st.q.get("cup")) return drawCupDetail(main);
    var t = ymd(new Date()), when = st.q.get("when") || "up", ck = centerKey();
    var list = CP.list.filter(function (x) { return inCenter(x.b) && (when === "up" ? x.b.block_date >= t : x.b.block_date < t); }); if (when !== "up") list.reverse();
    var by = {}; list.forEach(function (x) { (by[x.b.block_date] = by[x.b.block_date] || []).push(x); });
    var seg = function (k, v, l, d) { return '<button class="' + ((st.q.get(k) || d) === v ? "on" : "") + '" data-cq="' + k + "=" + v + '">' + l + "</button>"; };
    main.innerHTML = '<div class="ph"><h1>커핑</h1><span class="sub">센서리 훈련 커핑 세션</span></div><div class="fb"><div class="seg">' + seg("center", "all", "전체", "all") + seg("center", "mapo", "마포", "all") + seg("center", "gwangjin", "광진", "all") + '</div><div class="seg r">' + seg("when", "up", "예정", "up") + seg("when", "past", "지난 45일", "up") + "</div></div>" +
      (list.length ? Object.keys(by).map(function (d) { return '<div class="card dayg"><div class="dgh"><b>' + esc(dayH(d)) + "</b></div><table>" + by[d].map(function (x) { var b = x.b, s = x.s, n = trnOfBlk(b).filter(function (q) { return !isCancel(q); }).length;
        return '<tr class="click' + (st.q.get("cup") === String(b.id) ? " on" : "") + '" data-cup="' + esc(b.id) + '"><td class="n nw" style="width:160px">' + esc(b.start_time + "–" + b.end_time) + '</td><td style="width:34%"><b>' + esc(b.reason || "") + '</b> <span class="tsub">' + esc(String(b.center || "").replace(" 센터", "")) + '</span></td><td class="nw" style="width:22%">' + esc(capT(n, b.capacity)) + '</td><td class="nw">' + (!s ? '<span class="badge mu">세션 만들기 전</span>' : (s.status === "cancelled" ? '<span class="badge mu">취소됨</span>' : "") + (s.reference_revealed ? ' <span class="badge ok">레퍼런스 공개</span>' : "") + (s.records_revealed ? ' <span class="badge bl">결과 공개</span>' : "") + (!cupOn(b) ? ' <span class="badge wa">커핑 운영 꺼짐</span>' : "")) + "</td></tr>"; }).join("") + "</table></div>"; }).join("") : '<div class="card empty"><b>' + (when === "up" ? "예정된 커핑이 없어요" : "지난 커핑이 없어요") + "</b>수업 · 훈련에서 스케줄을 만들 때 커핑 세션으로 운영을 켜면 여기에 보여요.</div>");
    $$("[data-cq]", main).forEach(function (el) { el.addEventListener("click", function () { var kv = el.getAttribute("data-cq").split("="); setQ(kv[0], kv[1]); }); });
    $$("tr[data-cup]", main).forEach(function (tr) { tr.addEventListener("click", function () { cupGo(tr.getAttribute("data-cup")); }); });
    renderOverlay();
  }
  function cupGo(id) { var q = new URLSearchParams(location.search); if (id) q.set("cup", id); else q.delete("cup"); q.delete("ctab"); history.pushState(null, "", location.pathname + "?" + q.toString()); readUrl(); render(); }
  function drawCupDetail(main) {
    var x = CP.list.filter(function (y) { return String(y.b.id) === st.q.get("cup"); })[0]; if (!x) { main.innerHTML = '<button class="back" data-cupback="1">‹ 커핑</button><div class="card empty"><b>세션을 찾지 못했어요</b></div>'; return; }
    var b = x.b, tab = st.q.get("ctab") || "prep", body = function (t) { var d = cupDrawer(t), h = d ? d.body : "", k = h.indexOf('class="dtabs"'); return k > -1 ? h.slice(h.indexOf("</div>", k) + 6) : h; };
    var n = trnOfBlk(b).filter(function (t) { return !isCancel(t); }).length;
    var head = '<button class="back" data-cupback="1">‹ 커핑</button><div class="ph"><div><h1>' + esc(b.reason || "커핑 세션") + '</h1><p class="tsub" style="font-size:15px;line-height:22px;letter-spacing:-.3px;margin-top:2px">' + esc(md(b.block_date) + " " + b.start_time + "–" + b.end_time + " · " + (b.center || "") + " · " + capT(n, b.capacity)) + '</p></div><div class="btns"><button class="btn md weak" data-go="ops/center/classes?blk=' + esc(b.id) + '">스케줄 수정</button>' + (CP.bid === String(b.id) && CP.s ? '<button class="btn md weak" data-cpurl="1">세션 링크 복사</button><button class="btn md weak" data-cpqr="1">QR 크게 보기</button>' + (tab === "live" ? "" : '<button class="btn md pri" data-ctab="live">진행 화면</button>') : "") + "</div></div>";
    if (CP.bid !== String(b.id)) { cupDrawer(); if (!(CP.bid === String(b.id) && CP.noSess)) { main.innerHTML = head + '<p class="empty">불러오는 중</p>'; return; } }
    if (!CP.s) { main.innerHTML = head + '<div class="card pad">' + body("prep") + "</div>"; return; }
    var tabs = [["prep", "준비"], ["ref", "레퍼런스"], ["live", "진행"], ["recs", "결과"]], mode = CP.s.assess_mode || "full", R;
    if (tab === "prep") {
      var side = '<div class="card pad"><div class="ch"><h3>참가자 ' + (CP.parts.length + CP.apps.filter(function (t) { return !CP.parts.some(function (p) { return dg(pPhone(p)) === dg(t.phone); }); }).length) + '명</h3><span class="tsub" style="margin-left:auto;font-size:12px;line-height:16px;letter-spacing:0">입장 ' + CP.parts.filter(function (p) { return p.approved; }).length + " · 승인 대기 " + CP.parts.filter(function (p) { return !p.approved; }).length + " · 미입장 " + CP.apps.filter(function (t) { return !CP.parts.some(function (p) { return dg(pPhone(p)) === dg(t.phone); }); }).length + "</span></div>" + body("parts") + '</div><div class="card pad" style="margin-top:16px"><div class="ch"><h3>평가 · 공개</h3></div><div class="seg w3">' + AMODE.map(function (m) { return '<button class="' + (mode === m[0] ? "on" : "") + '" data-amode="' + m[0] + '">' + esc(m[1].replace(/\s*\(.*\)$/, "")) + "</button>"; }).join("") + '</div><p class="tsub" style="margin-top:8px">' + esc((AMODE.filter(function (m) { return m[0] === mode; })[0] || AMODE[0])[2]) + '</p>' +
        '<div class="swr"><div><b>레퍼런스 공개</b><p class="tsub">참가자가 교육 매니저 평가와 비교해요</p></div><button class="sw' + (CP.s.reference_revealed ? " on" : "") + '" data-rvref="1" aria-label="레퍼런스 공개"></button></div><div class="swr"><div><b>참가자 결과 공개</b><p class="tsub">참가자끼리 결과를 볼 수 있어요</p></div><button class="sw' + (CP.s.records_revealed ? " on" : "") + '" data-rvrec="1" aria-label="결과 공개"></button></div></div>';
      R = '<div class="cgrid"><div class="card pad"><div class="ch"><h3>라인업 ' + CP.beans.length + '종</h3></div>' + body("lineup") + "</div><div>" + side + "</div></div>";
    } else if (tab === "live") { var pend = CP.parts.filter(function (p) { return !p.approved; }), inN = CP.parts.filter(function (p) { return p.approved; }).length;
      var side2 = '<div class="card pad"><div class="ch"><h3>승인 대기 ' + pend.length + '</h3><span class="tsub" style="margin-left:auto;font-size:12px;line-height:16px;letter-spacing:0">입장 ' + inN + "명</span></div>" + (pend.length ? pend.map(function (p) { var nm = p.member_id ? (p.members && p.members.name) || "멤버" : p.guest_name || "게스트"; return '<div class="hrow"><div><b>' + esc(nm) + '</b><span class="tsub">' + esc(p.member_id ? (p.members && p.members.batch) || "멤버" : "게스트") + '</span></div><button class="btn sm pri" data-pok="' + p.id + '">승인</button></div>'; }).join("") : '<p class="tsub">기다리는 참가자가 없어요</p>') + "</div>" +
        '<div class="card pad" style="margin-top:12px"><div class="ch"><h3>공개</h3></div><div class="swr"><div><b>레퍼런스 공개</b><p class="tsub">참가자가 교육 매니저 평가와 비교해요</p></div><button class="sw' + (CP.s.reference_revealed ? " on" : "") + '" data-rvref="1" aria-label="레퍼런스 공개"></button></div><div class="swr"><div><b>참가자 결과 공개</b><p class="tsub">참가자끼리 결과를 볼 수 있어요</p></div><button class="sw' + (CP.s.records_revealed ? " on" : "") + '" data-rvrec="1" aria-label="결과 공개"></button></div></div>';
      R = '<div class="cgrid lv"><div class="card pad">' + body("live").replace('<p class="tsub">참가자 화면 타이머도 같이 움직여요</p>', '<p class="tsub">참가자 화면 타이머도 같이 움직여요</p><div class="opts" style="justify-content:center;margin-top:4px"><button class="btn md weak" data-cupfs="1">TV에 띄울 전체 화면</button></div>') + "</div><div>" + side2 + "</div></div>";
    } else { var bb = body(tab); if (tab === "ref") { var k2 = bb.indexOf('<p class="sec2">교육 매니저 레퍼런스'); bb = k2 > -1 ? bb.slice(k2) : bb.replace(/^[\s\S]*?(<p class="empty">)/, "$1"); } R = '<div class="card pad cwide">' + bb + "</div>"; }
    main.innerHTML = head + '<div class="seg2">' + tabs.map(function (t) { return '<button class="' + (t[0] === tab ? "on" : "") + '" data-ctab="' + t[0] + '">' + t[1] + "</button>"; }).join("") + "</div>" + R;
  }
  async function cupOpen(bid) {
    var x = CP.list.filter(function (y) { return String(y.b.id) === bid; })[0]; if (!x) return; CP.s = null; CP.bid = bid;
    CP.b = x.b; if (!x.s) { CP.s = null; CP.noSess = true; return renderOverlay(); } CP.noSess = false;
    CP.s = x.s; await cupLoad(); renderOverlay();
  }
  async function cupLoad() {
    var sid = CP.s.id, r = await Promise.all([sb.from("cupping_beans").select("*").eq("session_id", sid).order("sort_order", { ascending: true }), sb.from("cupping_participants").select("*, members(name, batch, phone)").eq("session_id", sid).order("joined_at", { ascending: true }), sb.from("cupping_sessions").select("*").eq("id", sid).maybeSingle(), blkApplicants(CP.b)]);
    CP.beans = r[0].data || []; CP.parts = r[1].data || []; if (r[2].data) CP.s = r[2].data; CP.apps = r[3] || []; CP.refs = {};
    if (CP.beans.length) { var rf = await sb.from("cupping_references").select("*").in("bean_id", CP.beans.map(function (b) { return b.id; })); (rf.data || []).forEach(function (x) { CP.refs[x.bean_id] = x; }); }
    if (!CP.refBean || !CP.beans.some(function (b) { return b.id === CP.refBean; })) CP.refBean = CP.beans[0] ? CP.beans[0].id : null; CP.recs = null;
  }
  function pPhone(p) { return p.member_id ? (p.members && p.members.phone) : p.guest_phone; }
  function cupUrl() { return "https://www.wecoffee.co.kr/cupping?slug=" + (CP.s && CP.s.slug || ""); }
  function cupDrawer(tabOv) {
    var bid = st.q.get("cup"); if (!bid) return null; if (CP.bid !== bid) { cupOpen(bid); return { title: "커핑 세션", close: "cup", body: '<p class="empty">불러오는 중</p>' }; } if (!CP.s) return { title: "커핑 세션", close: "cup", body: CP.noSess ? '<div class="who"><b>' + esc(CP.b.reason || "") + '</b></div><p class="tsub" style="margin:8px 0 16px">' + esc(md(CP.b.block_date) + " " + CP.b.start_time + "–" + CP.b.end_time + " · " + (CP.b.center || "")) + '</p><div class="card empty"><b>아직 커핑 세션이 없어요</b>세션을 만들면 라인업과 참가자를 설정할 수 있어요.<div style="margin-top:12px"><button class="btn md pri" data-cpnew="1">커핑 세션 만들기</button></div></div>' : '<p class="empty">불러오는 중</p>' };
    var b = CP.b, s = CP.s, tab = tabOv || st.q.get("ctab") || "lineup", mode = s.assess_mode || "full";
    var h = '<div class="who"><b>' + esc(b.reason || s.title || "") + "</b>" + (s.reference_revealed ? '<span class="badge ok">레퍼런스 공개</span>' : "") + (s.records_revealed ? '<span class="badge bl">결과 공개</span>' : "") + '</div><dl class="kv"><dt>일시</dt><dd>' + esc(md(b.block_date) + " " + b.start_time + "–" + b.end_time) + "</dd><dt>센터</dt><dd>" + esc(b.center || "") + '</dd><dt>세션 링크</dt><dd><button class="lnk2 blt" data-cpurl="1">링크 복사</button> <button class="lnk2 blt" data-cpqr="1">QR 크게 보기</button></dd></dl>' +
      '<div class="dtabs">' + [["lineup", "라인업 " + CP.beans.length], ["parts", "참가자 " + (CP.parts.length + CP.apps.filter(function (t) { return !CP.parts.some(function (p) { return dg(pPhone(p)) === dg(t.phone); }); }).length)], ["ref", "레퍼런스"], ["live", "진행"], ["recs", "결과"]].map(function (t) { return '<button class="' + (t[0] === tab ? "on" : "") + '" data-ctab="' + t[0] + '">' + t[1] + "</button>"; }).join("") + "</div>";
    if (tab === "lineup") {
      h += CP.beans.map(function (bn, i) { if (CP.editBean === bn.id) return beanForm(bn); var op = CP.openBean != null && String(CP.openBean) === String(bn.id), rf0 = CP.refs[bn.id]; return '<div class="hrow bxr' + (op ? " op" : "") + '" data-bexp="' + bn.id + '"><span class="num">' + (i + 1) + '</span><div><b>' + esc(bn.name) + (CP.refs[bn.id] ? ' <span class="badge ok">레퍼런스</span>' : "") + '</b><span class="tsub">' + esc([bn.origin, bn.farm, bn.process, bn.variety, bn.altitude, bn.roast_level].filter(Boolean).join(" · ")) + '</span></div><button class="lnk mu" data-bmv="' + bn.id + ':up"' + (i ? "" : " disabled") + '>위로</button><button class="lnk mu" data-bmv="' + bn.id + ':down"' + (i < CP.beans.length - 1 ? "" : " disabled") + '>아래로</button><button class="lnk mu" data-bed="' + bn.id + '">수정</button><button class="lnk mu" data-bdel="' + bn.id + '">삭제</button></div>' + (op ? '<div class="bxd"><dl class="kv">' + [["산지", bn.origin], ["농장", bn.farm], ["가공", bn.process], ["품종", bn.variety], ["고도", bn.altitude], ["로스팅", bn.roast_level]].filter(function (x) { return x[1]; }).map(function (x) { return "<dt>" + x[0] + "</dt><dd>" + esc(x[1]) + "</dd>"; }).join("") + (bn.source_url ? '<dt>생두사</dt><dd><a href="' + esc(bn.source_url) + '" target="_blank" rel="noopener">상품 보기</a></dd>' : "") + "</dl>" +
          (rf0 ? '<p class="sec2" style="margin-top:12px">레퍼런스</p><div class="rfs">' + IKEYS.filter(function (k) { return rf0[k] != null; }).map(function (k) { return "<span>" + KLAB[k.replace(/^int_/, "")] + " <b>" + rf0[k] + "</b></span>"; }).join("") + (rf0.cva_score != null ? "<span>CVA <b>" + rf0.cva_score + "</b></span>" : "") + "</div>" + ((rf0.ref_flavor_notes || rf0.desc_flavor || []).length ? '<p class="tsub" style="margin-top:8px">향미 노트 · ' + esc((rf0.ref_flavor_notes || rf0.desc_flavor).join(", ")) + "</p>" : "") : '<p class="tsub" style="margin-top:8px">레퍼런스가 아직 없어요 · <button class="lnk2 blt" data-ctab="ref" data-rfb="' + bn.id + '">레퍼런스 입력</button></p>') + "</div>" : ""); }).join("") +
        (CP.editBean === "new" ? beanForm(null) : '<div class="opts" style="margin-top:12px"><button class="btn md pri" data-bed="new">원두 추가</button><button class="btn md weak" data-bpast="1">지난 라인업 불러오기</button>' + (CP.beans.length ? '<button class="lnk mu" style="margin-left:auto" data-bdelall="1">전체 삭제</button>' : "") + "</div>");
    } else if (tab === "parts") {
      var joined = {}; CP.parts.forEach(function (p) { var k = dg(pPhone(p)); if (k) joined[k] = 1; });
      var nth = function (ph) { var k = blkKey(b).replace(/\s+/g, ""), d = dg(ph); return d ? CL.trn.filter(function (t) { var i = tInfo(t); return i && !isCancel(t) && dg(t.phone) === d && i.key.replace(/\s+/g, "") === k; }).length : 0; };
      h += CP.parts.map(function (p) { var m = !!p.member_id, nm = m ? (p.members && p.members.name) || "멤버" : p.guest_name || "게스트", sub = m ? (p.members && p.members.batch) || "" : "게스트", n = nth(pPhone(p)); return '<div class="hrow"><div><span><b>' + esc(nm) + "</b>" + (m && sub ? ' <span class="tsub">' + esc(sub) + "</span>" : "") + '</span><span class="tsub">' + esc((m ? "멤버" : "게스트") + " · " + ({ member: "멤버", pre_registered: "사전 등록", walk_in: "현장 참여" }[p.join_type] || p.join_type || "") + (n >= 2 ? " · " + n + "회차" : "")).replace("멤버 · 멤버", "멤버") + "</span></div>" + (p.approved ? '<span class="st ok">입장</span>' : '<button class="btn sm pri" data-pok="' + p.id + '">승인</button><span class="st wa">승인 대기</span>') + '<button class="lnk mu" data-pdel="' + p.id + '">삭제</button></div>'; }).join("") +
        CP.apps.filter(function (t) { return !joined[dg(t.phone)]; }).map(function (t) { var n = nth(t.phone); return '<div class="hrow"><div><span><b>' + esc(t.name || "신청자") + '</b> <span class="tsub">' + esc(t.batch || "") + '</span></span><span class="tsub">수업 신청 · 아직 안 들어왔어요' + (n >= 2 ? " · " + n + "회차" : "") + '</span></div><span class="st">미입장</span></div>'; }).join("") +
        (!CP.parts.length && !CP.apps.length ? '<p class="empty">참가자가 없어요</p>' : "") +
        '<p class="sec2">사전 등록</p><div class="sadd" style="grid-template-columns:1fr 1fr auto;margin-top:0"><input class="dinp" data-preq placeholder="멤버 이름이나 게스트 이름"><input class="dinp" data-prep placeholder="게스트면 연락처"><button class="btn md weak" data-preadd="1">등록</button></div><div class="prel"></div><p class="tsub">멤버 이름을 적으면 목록에서 골라요. 같은 이름이 여러 명이면 기수로 구분해요.</p>';
    } else if (tab === "ref") {
      var bn2 = CP.beans.filter(function (x) { return x.id === CP.refBean; })[0], rf = bn2 ? CP.refs[bn2.id] || {} : {}, showI = mode !== "affective", showQ = mode !== "descriptive";
      h += '<p class="sec2">평가 모드</p><div class="rads">' + AMODE.map(function (m) { return '<button class="rad' + (mode === m[0] ? " on" : "") + '" data-amode="' + m[0] + '"><b>' + m[1] + '</b><span class="tsub">' + m[2] + "</span></button>"; }).join("") + "</div>";
      h += '<p class="sec2">공개</p><div class="opts"><button class="chip' + (s.reference_revealed ? " on" : "") + '" data-rvref="1">' + (s.reference_revealed ? "레퍼런스 공개 중 · 누르면 숨겨요" : "레퍼런스 공개하기") + '</button><button class="chip' + (s.records_revealed ? " on" : "") + '" data-rvrec="1">' + (s.records_revealed ? "참가자 결과 공개 중 · 누르면 숨겨요" : "참가자 결과 공개하기") + "</button></div>";
      if (!CP.beans.length) h += '<p class="empty">라인업에 원두를 먼저 넣어 주세요</p>';
      else { h += '<p class="sec2">교육 매니저 레퍼런스</p><div class="opts">' + CP.beans.map(function (x, i) { return '<button class="chip' + (x.id === CP.refBean ? " on" : "") + '" data-rfb="' + x.id + '">' + (i + 1) + ". " + esc(x.name) + (CP.refs[x.id] ? " ✓" : "") + "</button>"; }).join("") + "</div>";
        var cell = function (k, lo, hi) { var key = k.replace(/^(int|q)_/, ""); return '<label class="sc"><span>' + KLAB[key] + '</span><input type="number" class="dinp" data-rk="' + k + '" min="' + lo + '" max="' + hi + '" step="1" value="' + (rf[k] != null ? rf[k] : "") + '" placeholder="' + lo + "–" + hi + '"></label>'; };
        if (showI) h += '<p class="tsub" style="margin:12px 0 8px">강도 (0–15)</p><div class="scg">' + IKEYS.map(function (k) { return cell(k, 0, 15); }).join("") + '</div><label class="sc w2"><span>향미 노트</span><input class="dinp" data-rk="ref_flavor_notes" value="' + esc((rf.ref_flavor_notes || rf.desc_flavor || []).join(", ")) + '" placeholder="쉼표로 구분"></label>';
        if (showQ) h += '<p class="tsub" style="margin:12px 0 8px">품질 (1–9)</p><div class="scg">' + QKEYS.map(function (k) { return cell(k, 1, 9); }).join("") + '</div><div class="scg"><label class="sc"><span>불균일 컵</span><input type="number" class="dinp" data-rk="nonuniform_cups" min="0" max="5" value="' + (rf.nonuniform_cups != null ? rf.nonuniform_cups : "") + '"></label><label class="sc"><span>결점 컵</span><input type="number" class="dinp" data-rk="defective_cups" min="0" max="5" value="' + (rf.defective_cups != null ? rf.defective_cups : "") + '"></label></div><p class="tsub cvap"></p>';
        h += '<label class="sc w2"><span>메모 (쉼표로 구분)</span><input class="dinp" data-rk="ref_notes" value="' + esc((rf.ref_notes || []).join(", ")) + '"></label><label class="sc w2"><span>외재 정보</span><input class="dinp" data-rk="extrinsic" value="' + esc(rf.extrinsic || "") + '"></label><div class="opts" style="margin-top:12px"><button class="btn md pri" data-rfsave="1">레퍼런스 저장</button></div>'; }
    } else if (tab === "live") {
      var T = liveTS(), cur = T.phases[T.idx];
      h += '<div class="live"><p class="tsub">' + (T.idx < 0 ? "시작 전" : T.idx >= T.phases.length ? "모든 단계를 마쳤어요" : T.phases.length + "단계 중 " + (T.idx + 1) + "단계") + '</p><b class="lv-n">' + esc(cur ? cur.name : T.idx < 0 ? "시작하면 1단계부터 진행해요" : "끝") + '</b><div class="lv-t" data-lvt>' + mmss(liveRemain(T)) + '</div><div class="opts" style="justify-content:center"><button class="btn md weak" data-lv="prev">이전 단계</button><button class="btn md pri" data-lv="toggle">' + (T.running ? "일시정지" : "시작") + '</button><button class="btn md weak" data-lv="next">다음 단계</button><button class="btn md weak" data-lv="reset">처음으로</button></div><p class="tsub">참가자 화면 타이머도 같이 움직여요</p></div>' +
        '<p class="sec2">단계별 시간 (분)</p>' + T.phases.map(function (p, i) { return '<div class="hrow"><div><b class="' + (i === T.idx ? "blt" : "") + '">' + (i + 1) + ". " + esc(p.name) + '</b></div><input type="number" class="dinp" data-lvm="' + i + '" style="width:80px" min="0" step="0.5" value="' + Math.round(p.secs / 6) / 10 + '"></div>'; }).join("") + '<div class="opts" style="margin-top:12px"><button class="btn md weak" data-lv="save">단계 시간 저장</button></div>';
      cupTick();
    } else if (tab === "recs") {
      if (!CP.recs) { cupRecs(); h += '<p class="empty">불러오는 중</p>'; }
      else if (!CP.recs.people.length) h += '<p class="empty">아직 입력된 평가가 없어요</p>';
      else h += '<p class="tsub" style="margin-bottom:8px">레퍼런스 대비 평균 편차 기준 · 순위는 매기지 않아요</p>' + [["near", "근접", "편차 1.0 이하", "ok"], ["ok", "적정", "편차 1.0–2.5", "wa"], ["far", "편차 큼", "편차 2.5 초과", "er"], ["none", "레퍼런스 없음", "비교 대상 미입력", "mu"]].map(function (B) { var ps = CP.recs.people.filter(function (p) { return p.band === B[0]; }); return ps.length ? '<p class="sec2"><span class="badge ' + B[3] + '">' + B[1] + '</span> <span class="tsub">' + B[2] + " · " + ps.length + "명</span></p>" + ps.map(function (p) { return '<div class="hrow"><div>' + (p.mid ? '<button class="lnk2 mname" data-gomem="' + esc(p.mid) + '"><b>' + esc(p.name) + "</b></button>" : "<b>" + esc(p.name) + "</b>") + '<span class="tsub">원두 ' + p.beans + "종" + (p.avgScore != null ? " · CVA 평균 " + p.avgScore.toFixed(1) : "") + "</span></div><b>" + (p.avgDev != null ? p.avgDev.toFixed(2) : "–") + "</b></div>"; }).join("") : ""; }).join("");
    }
    return { title: "커핑 세션", close: "cup", body: h };
  }
  function beanForm(bn) { bn = bn || {}; var f = function (k, l, v, w) { return '<label class="sc' + (w ? " w2" : "") + '"><span>' + l + '</span><input class="dinp" data-bk="' + k + '" value="' + esc(v || "") + '"></label>'; };
    return '<div class="cnf"><div class="scg">' + f("name", "원두 이름", bn.name, 1) + f("origin", "산지", bn.origin) + f("farm", "농장", bn.farm) + f("process", "가공", bn.process) + f("altitude", "고도", bn.altitude) + f("variety", "품종", bn.variety) + f("roast_level", "로스팅", bn.roast_level) + f("source_url", "생두사 상품 링크 (멤버가 원두 이름을 누르면 이동)", bn.source_url, 1) + '</div><div class="cnr"><span style="flex:1"></span><button class="btn sm weak" data-bed="">취소</button><button class="btn sm pri" data-bsave="' + (bn.id || "new") + '">' + (bn.id ? "저장" : "추가") + "</button></div></div>"; }
  function mmss(s) { s = Math.max(0, s | 0); return ("0" + Math.floor(s / 60)).slice(-2) + ":" + ("0" + s % 60).slice(-2); }
  function liveTS() { var v = CP.s.timer_state; if (typeof v === "string") try { v = JSON.parse(v); } catch (e) { v = null; } if (!v || !v.phases) v = { v: 1, phases: LIVEDEF.map(function (p) { return { name: p[0], secs: p[1] }; }), idx: -1, running: false, endsAt: null, remain: null }; CP.s.timer_state = v; return v; }
  function liveRemain(T) { var p = T.phases[T.idx]; if (!p) return 0; return T.running ? Math.max(0, Math.round(((T.endsAt || 0) - Date.now()) / 1000)) : (T.remain != null ? T.remain : p.secs); }
  function cupFs() { var T = liveTS(), cur = T.phases[T.idx], box = document.createElement("div"); box.className = "cupfs"; box.innerHTML = '<button class="x" data-cl="1">닫기 · Esc</button><p class="fs-s">' + esc(CP.b.reason || "") + '</p><b class="fs-n" data-lvn>' + esc(cur ? cur.name : "곧 시작해요") + '</b><div class="fs-t" data-lvt>' + mmss(liveRemain(T)) + '</div><p class="fs-s" data-lvi>' + (T.idx >= 0 && T.idx < T.phases.length ? T.phases.length + "단계 중 " + (T.idx + 1) + "단계" : "") + "</p>"; root.appendChild(box); try { box.requestFullscreen && box.requestFullscreen(); } catch (e) {}
    var close = function () { box.remove(); document.removeEventListener("keydown", k); try { document.fullscreenElement && document.exitFullscreen(); } catch (e) {} }, k = function (e) { if (e.key === "Escape") close(); }; document.addEventListener("keydown", k); box.addEventListener("click", function (e) { if (e.target.closest("[data-cl]")) close(); }); }
  function cupTick() { clearInterval(CP.liveT); CP.liveT = setInterval(function () { var els = $$("[data-lvt]"), el = els[0]; if (!el || st.q.get("ctab") !== "live") { clearInterval(CP.liveT); return; } var T = liveTS(); els.forEach(function (x) { x.textContent = mmss(liveRemain(T)); }); var nn = $("[data-lvn]"); if (nn) nn.textContent = T.phases[T.idx] ? T.phases[T.idx].name : "곧 시작해요"; var ni = $("[data-lvi]"); if (ni) ni.textContent = T.idx >= 0 && T.idx < T.phases.length ? T.phases.length + "단계 중 " + (T.idx + 1) + "단계" : ""; if (T.running && liveRemain(T) <= 0 && T.idx < T.phases.length) { liveAct("next"); } }, 500); }
  async function liveWrite(T) { T.v = 1; T.updatedAt = Date.now(); var r = await sb.from("cupping_sessions").update({ timer_state: T, updated_at: new Date().toISOString() }).eq("id", CP.s.id); if (r.error) toast("타이머를 맞추지 못했어요. 다시 시도해 주세요"); renderOverlay(); }
  function liveAct(a) { var T = liveTS(), n = T.phases.length;
    if (a === "toggle") { if (T.idx < 0 || T.idx >= n) { T.idx = 0; T.remain = null; } if (T.running) { T.remain = liveRemain(T); T.running = false; T.endsAt = null; } else { T.running = true; T.endsAt = Date.now() + (T.remain != null ? T.remain : T.phases[T.idx].secs) * 1000; T.remain = null; } }
    else if (a === "next") { T.idx = T.idx < 0 ? 0 : Math.min(n, T.idx + 1); if (T.idx >= n) { T.running = false; T.remain = null; T.endsAt = null; } else if (T.running) { T.endsAt = Date.now() + T.phases[T.idx].secs * 1000; T.remain = null; } else T.remain = T.phases[T.idx].secs; }
    else if (a === "prev") { T.idx = T.idx >= n ? n - 1 : Math.max(0, T.idx - 1); if (T.running) { T.endsAt = Date.now() + T.phases[T.idx].secs * 1000; T.remain = null; } else T.remain = T.phases[T.idx].secs; }
    else if (a === "reset") { T.idx = -1; T.running = false; T.endsAt = null; T.remain = null; }
    else if (a === "save") { $$("[data-lvm]").forEach(function (inp) { var i = +inp.getAttribute("data-lvm"), m = parseFloat(inp.value); if (isNaN(m) || m < 0) m = 0; if (T.phases[i]) T.phases[i].secs = Math.round(m * 60); }); if (!T.running && T.idx >= 0 && T.idx < n) T.remain = T.phases[T.idx].secs; toast("단계 시간을 저장했어요"); }
    liveWrite(T); }
  async function cupRecs() { var r = await sb.from("cupping_records").select("*").eq("session_id", CP.s.id), recs = r.data || [], names = {};
    var mids = {}; CP.parts.forEach(function (p) { names[p.id] = p.member_id ? (p.members && p.members.name) || "멤버" : p.guest_name || "게스트"; if (p.member_id) mids[p.id] = p.member_id; });
    var by = {}; recs.forEach(function (x) { if (!(IKEYS.some(function (k) { return x[k] != null; }) || x.cva_score != null)) return; (by[x.participant_id] = by[x.participant_id] || []).push(x); });
    CP.recs = { people: Object.keys(by).map(function (pid) { var rs = by[pid], sc = rs.map(function (x) { return x.cva_score == null ? null : +x.cva_score; }).filter(function (v) { return v != null; }), ds = 0, dn = 0;
      rs.forEach(function (x) { var ref = CP.refs[x.bean_id]; if (!ref) return; IKEYS.forEach(function (k) { if (x[k] != null && ref[k] != null) { ds += Math.abs(+x[k] - +ref[k]); dn++; } }); }); var dv = dn ? ds / dn : null;
      return { name: names[pid] || "참가자", mid: mids[pid] || null, beans: rs.length, avgScore: sc.length ? sc.reduce(function (a, b) { return a + b; }, 0) / sc.length : null, avgDev: dv, band: dv == null ? "none" : dv <= 1 ? "near" : dv <= 2.5 ? "ok" : "far" }; }).sort(function (a, b) { return (a.avgDev == null) - (b.avgDev == null) || (a.avgDev || 0) - (b.avgDev || 0); }) };
    renderOverlay(); }
  function cupQr() { var box = document.createElement("div"); box.className = "cmd"; box.innerHTML = '<div class="box cf" style="text-align:center"><h3>' + esc(CP.b.reason || "") + '</h3><p class="tsub">참가자가 휴대폰으로 찍으면 세션에 들어와요</p><div class="qrb" style="display:flex;justify-content:center;margin:20px 0"></div><p class="tsub" style="word-break:break-all">' + esc(cupUrl()) + '</p><div class="row2"><button class="btn lg weak" data-cl="1">닫기</button></div></div>'; root.appendChild(box);
    box.addEventListener("click", function (e) { if (e.target === box || e.target.closest("[data-cl]")) box.remove(); });
    var mk = function () { try { new window.QRCode($(".qrb", box), { text: cupUrl(), width: 320, height: 320, correctLevel: window.QRCode.CorrectLevel.M }); } catch (e) {} };
    if (window.QRCode) mk(); else { var sc = document.createElement("script"); sc.src = "https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"; sc.onload = mk; sc.onerror = function () { $(".qrb", box).innerHTML = '<p class="tsub">QR 코드를 불러오지 못했어요</p>'; }; document.head.appendChild(sc); } }
  async function cupClick(e) {
    if (st.q.get("cup") && !CP.s && CP.noSess && e.target.closest("[data-cpnew]")) { var c = await sb.from("cupping_sessions").insert([sessPayload(CP.b)]).select().single(); if (c.error) { toast("커핑 세션을 만들지 못했어요. 다시 시도해 주세요"); return true; } await syncCupping([CP.b.id], true); CP.loadedAt = 0; CP.bid = null; await loadCupList(true); toast("커핑 세션을 만들었어요"); render(); return true; }
    if (!st.q.get("cup") || !CP.s) return false; var t = e.target, el, sid = CP.s.id, re = async function (msg) { if (msg) toast(msg); await cupLoad(); CP.loadedAt = 0; renderOverlay(); };
    if ((el = t.closest("[data-ctab]"))) { setQ("ctab", el.getAttribute("data-ctab")); return true; }
    if (t.closest("[data-cpurl]")) { navigator.clipboard.writeText(cupUrl()).then(function () { toast("커핑 세션 링크를 복사했어요"); }); return true; }
    if (t.closest("[data-cpqr]")) { cupQr(); return true; }
    if ((el = t.closest("[data-bed]"))) { CP.editBean = el.getAttribute("data-bed") || null; renderOverlay(); return true; }
    if ((el = t.closest("[data-bsave]"))) { var v = {}; $$("[data-bk]").forEach(function (i) { v[i.getAttribute("data-bk")] = i.value.trim() || null; }); if (!v.name) { toast("원두 이름을 입력해 주세요"); return true; }
      var id = el.getAttribute("data-bsave"), r = id === "new" ? await sb.from("cupping_beans").insert([Object.assign({ session_id: sid, sort_order: CP.beans.length }, v)]) : await sb.from("cupping_beans").update(v).eq("id", id); if (r.error) { toast("저장하지 못했어요. 다시 시도해 주세요"); return true; } CP.editBean = id === "new" ? "new" : null; await re(id === "new" ? "원두를 추가했어요" : "원두 정보를 수정했어요"); return true; }
    if ((el = t.closest("[data-bmv]"))) { var p = el.getAttribute("data-bmv").split(":"), i = CP.beans.findIndex(function (x) { return String(x.id) === p[0]; }), j = p[1] === "up" ? i - 1 : i + 1; if (i < 0 || j < 0 || j >= CP.beans.length) return true; var a = CP.beans[i], b2 = CP.beans[j];
      await Promise.all([sb.from("cupping_beans").update({ sort_order: b2.sort_order }).eq("id", a.id), sb.from("cupping_beans").update({ sort_order: a.sort_order }).eq("id", b2.id)]); await re(); return true; }
    if ((el = t.closest("[data-bdel]"))) { var bid = el.getAttribute("data-bdel"); confirmBox("원두 삭제", "<p>이 원두를 라인업에서 삭제할까요?</p>", "삭제", async function () { var r = await sb.from("cupping_beans").delete().eq("id", bid); if (r.error) return toast("삭제하지 못했어요. 다시 시도해 주세요"); await re("삭제했어요"); }); return true; }
    if (t.closest("[data-bdelall]")) { confirmBox("라인업 전체 삭제", "<p>원두 <b>" + CP.beans.length + "종</b>을 모두 삭제할까요?</p><p class=\"tsub\">입력해 둔 레퍼런스도 함께 사라져요. 되돌릴 수 없어요.</p>", "전체 삭제", async function () { var r = await sb.from("cupping_beans").delete().in("id", CP.beans.map(function (x) { return x.id; })); if (r.error) return toast("삭제하지 못했어요"); await re("라인업을 비웠어요"); }); return true; }
    if (t.closest("[data-bpast]")) { pastLineup(); return true; }
    if ((el = t.closest("[data-pok]"))) { var r2 = await sb.from("cupping_participants").update({ approved: true }).eq("id", el.getAttribute("data-pok")); if (r2.error) toast("승인하지 못했어요"); else await re("승인했어요"); return true; }
    if ((el = t.closest("[data-pdel]"))) { var part = CP.parts.filter(function (x) { return String(x.id) === el.getAttribute("data-pdel"); })[0]; confirmBox("참가자 삭제", "<p>이 참가자를 삭제할까요?</p><p class=\"tsub\">연결된 수업 신청도 함께 운영팀 취소돼요.</p>", "삭제", async function () {
      var r = await sb.from("cupping_participants").delete().eq("id", part.id); if (r.error) return toast("삭제하지 못했어요"); var d = dg(pPhone(part)); if (d) { var ls = (await blkApplicants(CP.b)).filter(function (x) { return dg(x.phone) === d; }); for (var k = 0; k < ls.length; k++) await sb.from("trainings").update({ status: "운영팀 취소", cancel_reason: "커핑 참가자 삭제 연동" }).eq("id", ls[k].id); CL.loadedAt = 0; } await re("삭제했어요"); }); return true; }
    if ((el = t.closest("[data-premem]"))) { var mid = el.getAttribute("data-premem"); if (CP.parts.some(function (x) { return String(x.member_id) === mid; })) { toast("이미 등록된 멤버예요"); return true; } var r3 = await sb.from("cupping_participants").insert([{ session_id: sid, member_id: mid, role: "participant", join_type: "pre_registered", approved: true }]); if (r3.error) toast("등록하지 못했어요"); else { $("[data-preq]").value = ""; await re("참가자를 등록했어요"); } return true; }
    if (t.closest("[data-preadd]")) { var nm = $("[data-preq]").value.trim(), ph2 = $("[data-prep]").value.trim(); if (!nm) { toast("이름을 입력해 주세요"); return true; } if (!ph2) { toast("멤버는 목록에서 골라 주세요. 게스트면 연락처를 적어 주세요"); return true; } var r4 = await sb.from("cupping_participants").insert([{ session_id: sid, guest_name: nm, guest_phone: ph2, role: "participant", join_type: "pre_registered", approved: true }]); if (r4.error) toast("등록하지 못했어요"); else await re("게스트를 등록했어요"); return true; }
    if ((el = t.closest("[data-amode]"))) { var md2 = el.getAttribute("data-amode"), r5 = await sb.from("cupping_sessions").update({ assess_mode: md2 }).eq("id", sid); if (r5.error) toast("평가 모드를 바꾸지 못했어요"); else { CP.s.assess_mode = md2; toast("평가 모드를 바꿨어요"); renderOverlay(); } return true; }
    if (t.closest("[data-rvref]")) { var on = !CP.s.reference_revealed, go = async function () { var r = await sb.from("cupping_sessions").update({ reference_revealed: on, updated_at: new Date().toISOString() }).eq("id", sid); if (r.error) return toast("바꾸지 못했어요"); CP.s.reference_revealed = on; CP.loadedAt = 0; toast(on ? "레퍼런스를 공개했어요" : "레퍼런스 공개를 취소했어요"); renderOverlay(); };
      var miss = CP.beans.filter(function (x) { var r = CP.refs[x.id]; return !(r && (IKEYS.some(function (k) { return r[k] != null; }) || (r.ref_notes || []).length || (r.ref_flavor_notes || []).length)); });
      if (on && miss.length) confirmBox("레퍼런스 미입력 확인", "<p>레퍼런스가 없는 원두가 <b>" + miss.length + "종</b> 있어요 (" + esc(miss.map(function (x) { return x.name; }).join(", ")) + ").</p><p class=\"tsub\">지금 공개하면 이 원두는 참가자 정확도 비교가 보이지 않아요.</p>", "그래도 공개", go); else go(); return true; }
    if (t.closest("[data-rvrec]")) { var on2 = !CP.s.records_revealed, r6 = await sb.from("cupping_sessions").update({ records_revealed: on2, updated_at: new Date().toISOString() }).eq("id", sid); if (r6.error) toast("바꾸지 못했어요"); else { CP.s.records_revealed = on2; CP.loadedAt = 0; toast(on2 ? "참가자 결과를 공개했어요" : "결과 공개를 취소했어요"); renderOverlay(); } return true; }
    if ((el = t.closest("[data-rfb]"))) { CP.refBean = el.getAttribute("data-rfb"); renderOverlay(); return true; }
    if (t.closest("[data-rfsave]")) { var g = function (k) { var i = $('[data-rk="' + k + '"]'); return i ? i.value.trim() : ""; }, num = function (k) { var v = g(k); return v === "" ? null : parseFloat(v); }, lst = function (k) { return g(k).split(",").map(function (x) { return x.trim(); }).filter(Boolean); };
      var q = {}; QKEYS.forEach(function (k) { q[k] = num(k); }); var pl = { session_id: sid, bean_id: CP.refBean, ref_notes: lst("ref_notes"), ref_flavor_notes: lst("ref_flavor_notes"), nonuniform_cups: num("nonuniform_cups"), defective_cups: num("defective_cups"), extrinsic: g("extrinsic") || null, form_type: "cva", cva_score: (CP.s.assess_mode || "full") !== "descriptive" ? cva(q, num("nonuniform_cups"), num("defective_cups")) : null };
      IKEYS.forEach(function (k) { pl[k] = num(k); }); Object.assign(pl, q); var r7 = await sb.from("cupping_references").upsert(pl, { onConflict: "bean_id" }); if (r7.error) { toast("레퍼런스를 저장하지 못했어요"); return true; } CP.refs[CP.refBean] = Object.assign(CP.refs[CP.refBean] || {}, pl); toast("레퍼런스를 저장했어요" + (pl.cva_score != null ? " · CVA " + pl.cva_score.toFixed(1) : "")); renderOverlay(); return true; }
    if ((el = t.closest("[data-lv]"))) { liveAct(el.getAttribute("data-lv")); return true; }
    return false;
  }
  function cupInput(e) { var el = e.target; if (!el.getAttribute) return;
    if (el.hasAttribute("data-preq")) { var q = el.value.trim(), box = $(".prel"); if (!box) return; if (q.length < 1) { box.innerHTML = ""; return; } loadMem(false).then(function () { var ms = MB.list.filter(function (m) { return (m.name || "").indexOf(q) > -1; }).slice(0, 8); box.innerHTML = ms.map(function (m) { return '<div class="hrow"><div><b>' + esc(m.name) + '</b><span class="tsub">' + esc((m.batch || "") + " · " + mStat(m)) + '</span></div><button class="btn sm weak" data-premem="' + esc(m.id) + '">멤버로 등록</button></div>'; }).join(""); }); }
    if (el.hasAttribute("data-rk") && /^q_|cups$/.test(el.getAttribute("data-rk"))) { var g = function (k) { var i = $('[data-rk="' + k + '"]'); return i && i.value !== "" ? +i.value : null; }, q2 = {}; QKEYS.forEach(function (k) { q2[k] = g(k); }); var c = cva(q2, g("nonuniform_cups"), g("defective_cups")), p = $(".cvap"); if (p) p.textContent = c == null ? "품질 8항목을 모두 넣으면 CVA 점수를 계산해요" : "CVA 점수 " + c.toFixed(2); }
  }
  async function pastLineup() {
    var r = await sb.from("cupping_sessions").select("id,title,scheduled_at").neq("id", CP.s.id).order("scheduled_at", { ascending: false }).limit(40), ss = r.data || [], ids = ss.map(function (x) { return x.id; }), cnt = {};
    if (ids.length) { var b = await sb.from("cupping_beans").select("session_id").in("session_id", ids); (b.data || []).forEach(function (x) { cnt[x.session_id] = (cnt[x.session_id] || 0) + 1; }); }
    ss = ss.filter(function (x) { return cnt[x.id]; }); if (!ss.length) return toast("불러올 지난 라인업이 없어요");
    var v = await chooseBox({ title: "지난 라인업 불러오기", sub: "원두와 레퍼런스를 함께 복사해요. 지금 라인업 뒤에 붙어요", radios: ss.slice(0, 12).map(function (x) { return { v: x.id, label: (x.title || "커핑") + " · 원두 " + cnt[x.id] + "종", desc: String(x.scheduled_at || "").slice(0, 10) }; }), buttons: [{ v: "__back", label: "닫기" }, { v: "__sel", label: "불러오기", tone: "pri" }] }); if (!v) return;
    var sb2 = await sb.from("cupping_beans").select("*").eq("session_id", v).order("sort_order", { ascending: true }), src = sb2.data || [], base = CP.beans.length;
    var ins = await sb.from("cupping_beans").insert(src.map(function (x, i) { return { session_id: CP.s.id, sort_order: base + i, name: x.name, origin: x.origin || null, farm: x.farm || null, process: x.process || null, altitude: x.altitude || null, variety: x.variety || null, roast_level: x.roast_level || null, source_url: x.source_url || null }; })).select("id,sort_order"); if (ins.error) return toast("불러오지 못했어요. 다시 시도해 주세요");
    var byO = {}, n = 0; (ins.data || []).forEach(function (x) { byO[x.sort_order] = x.id; });
    var rr = await sb.from("cupping_references").select("*").in("bean_id", src.map(function (x) { return x.id; })), rb = {}; (rr.data || []).forEach(function (x) { rb[x.bean_id] = x; });
    var rows = []; src.forEach(function (x, i) { var f = rb[x.id], nid = byO[base + i]; if (!f || !nid) return; var o = {}, has = false; REFCOLS.forEach(function (k) { if (f[k] != null) { o[k] = f[k]; has = true; } }); if ((f.ref_notes || []).length) { o.ref_notes = f.ref_notes; has = true; } if ((f.ref_flavor_notes || []).length) { o.ref_flavor_notes = f.ref_flavor_notes; has = true; } if (has) rows.push(Object.assign({ session_id: CP.s.id, bean_id: nid }, o)); });
    if (rows.length) { var u = await sb.from("cupping_references").upsert(rows, { onConflict: "bean_id" }); if (!u.error) n = rows.length; }
    toast(src.length + "종 불러왔어요" + (n ? " · 레퍼런스 " + n + "개 포함" : "")); await cupLoad(); renderOverlay();
  }
  /* ---------- 광고 (ad-shell.js: /ad-report와 같은 코드를 쉘 안에 바로 그려요 · 광고 관리 스위치는 여기서 건드리지 않아요) ---------- */
  var AD = { node: null, busy: false, ready: false }, ADV = { "ad-report/performance": "perf", "ad-report/audience": "who", "ad-report/copy": "copy", "ad-report/creative": "make", "ad-report/manage": "manage", "ad-report/guide": "guide" };
  function adTab() { var v = ADV[st.page]; if (!v || !AD.node) return; var n = 0, t = setInterval(function () { var b = $('.wa-head button[data-v="' + v + '"]', AD.node) || $('button[data-v="' + v + '"]', AD.node); if (b) { clearInterval(t); if (!b.classList.contains("on")) b.click(); } else if (++n > 80) clearInterval(t); }, 100); }
  function pageAd(main) {
    main.classList.add("flush");
    if (AD.node) { main.innerHTML = ""; main.appendChild(AD.node); return adTab(); }
    main.innerHTML = '<p class="empty">광고 화면을 불러오는 중이에요</p>'; if (AD.busy) return; AD.busy = true;
    var go = function () { var el = document.createElement("div"); el.className = "adhost"; AD.node = el; window.__wcShellLogo = LOGO; if (st.page.indexOf("ad-report/") === 0) { main.innerHTML = ""; main.appendChild(el); }
      window.__wcAdMount(el, function (ok) { AD.busy = false; if (!ok) { el.innerHTML = '<div class="card empty"><b>광고 화면을 불러오지 못했어요</b>새로고침해 주세요.</div>'; AD.node = null; return; } adTab(); }); };
    if (window.__wcAdMount) return go(); var sc = document.createElement("script"); sc.src = BASE + "ad-shell.js"; sc.onload = go; sc.onerror = function () { AD.busy = false; main.innerHTML = '<div class="card empty"><b>광고 화면을 불러오지 못했어요</b>새로고침해 주세요.</div>'; }; document.body.appendChild(sc);
  }
  /* ---------- 홈 ---------- */
  async function pageHome2(main) {
    var today = ymd(new Date()), DASH = "–";
    main.innerHTML = '<div class="ph"><h1>홈</h1><span class="sub">' + esc(dL(today)) + '</span></div><p class="empty" style="padding:40px">불러오는 중</p>';
    var ok = await Promise.all([loadRes(false), loadCls(false), loadApps(false), loadOrd(false), loadMem(false)]);
    var since = new Date(Date.now() - 30 * 864e5).toISOString();
    var ex = await Promise.all([sb.from("member_history").select("member_phone,action_detail").eq("pay_status", "pending").limit(1000), sb.rpc("member_last_checks"), sb.rpc("admin_activity_feed", { p_limit: 8 }), sb.from("member_roasts").select("id").gte("roasted_at", since).limit(2000), sb.from("roast_coaching").select("roast_id,status").limit(5000), sb.from("cupping_sessions").select("id,status,block_id").neq("status", "ended").limit(200)]);
    var cps = (ex[5] && !ex[5].error && ex[5].data || []).filter(function (x) { return x.status !== "cancelled"; }), cpp = cps.length ? await sb.from("cupping_participants").select("id,session_id").eq("approved", false).in("session_id", cps.map(function (x) { return x.id; })) : { data: [] };
    var cpL = (function () { var p0 = (cpp.data || [])[0], s0 = p0 ? cps.filter(function (x) { return x.id === p0.session_id; })[0] : null; return s0 && s0.block_id ? "ops/center/cupping?cup=" + s0.block_id + "&ctab=live" : "ops/center/cupping"; })();
    if (st.page !== "home") return;
    var k = ok[0] ? kpis() : null, blk = ok[1] ? CL.blk.filter(function (b) { return b.block_date === today && b.category !== "센터 점검(차단)" && inCenter(b); }) : [];
    var dd = function (n) { return addDays(today, -n); }, appsIn = function (a, b) { return AP.list.filter(function (x) { var d = kst(x.created_at); return d >= dd(a) && d <= dd(b); }).length; }, wk = ok[2] ? appsIn(6, 0) : null, pw = ok[2] ? appsIn(13, 7) : null;
    var pend = {}, pendNew = {}; (ex[0].data || []).forEach(function (h) { if (String(h.action_detail || "").indexOf("신규") > -1) pendNew[dg(h.member_phone)] = 1; else pend[dg(h.member_phone)] = 1; });
    var chk = ex[1].error ? null : (ex[1].data || {}), stale = ok[4] && chk ? MB.list.filter(function (m) { if (!mGroup(m, "act")) return false; var c = chk[dg(m.phone)] || chk[m.phone]; return !c || !c.at || (Date.now() - new Date(c.at)) / 864e5 > 14; }).length : null;
    var cb = ok[2] ? curBatch() : null, inB = function (a) { return cb === "all" || a.desired_batch === cb; }, apN = function (kk) { return ok[2] ? AP.list.filter(function (a) { return inB(a) && apIs(a, kk); }).length : null; };
    var coached = {}; (ex[4] && !ex[4].error && ex[4].data || []).forEach(function (x) { if (x.status === "sent") coached[x.roast_id] = 1; }); var coachTodo = ex[3] && !ex[3].error ? (ex[3].data || []).filter(function (r) { return !coached[r.id]; }).length : null;
    var attMiss = ok[1] ? CL.blk.concat(CL.past || []).filter(function (b) { return inCenter(b) && isAttBlk(b) && blkEnded(b) && attOf(b).left > 0; }).length : null;
    var soonN = ok[4] ? MB.list.filter(function (m) { return mGroup(m, "soon") && !(MB.notice && MB.notice[dg(m.phone)]); }).length : null;
    var odN = ok[3] ? OD.list.filter(function (o) { return inCenter(o) && (o.status || "주문 접수") === "주문 접수"; }).length : null, odP = ok[3] ? OD.list.filter(function (o) { return inCenter(o) && o.status === "입금 확인 중"; }).length : null;
    var odBy = function (s0) { if (!ok[3]) return ""; var m = {}; OD.list.forEach(function (o) { if (inCenter(o) && (o.status || "주문 접수") === s0) { var k = delKey(o); m[k] = (m[k] || 0) + 1; } }); var ks = Object.keys(m).sort(); return ks.length > 1 ? ks.map(function (k) { return (k === "미정" ? "발주일 미정" : dD(k)) + " " + m[k] + "건"; }).join(" · ") : ""; };
    // [직무, 라벨, 수, 단위, 메뉴, 이동, 급함]
    var T = [["ops", "입금 확인할 생두 주문", odP, "건", "생두 주문", "ops/center/orders?ostg=2", 1, odBy("입금 확인 중")], ["ops", "금액 넣을 생두 주문", odN, "건", "생두 주문", "ops/center/orders", 1, odBy("주문 접수")], ["ops", "신입 결제 확인 전", ex[0].error ? null : Object.keys(pendNew).length, "명", "신입 기수 온보딩", "ops/applications/onboarding?of=pay", 1], ["ops", "연장 결제 확인 전", ex[0].error ? null : Object.keys(pend).length, "명", "멤버 리스트", "ops/members?mt=pay", 1],
      ["ops", "새 신청 · 연락 전", apN("new"), "건", "신청 목록", "ops/applications?stage=new", 0], ["ops", "상담 일정 미정", apN("nodate"), "건", "신청 목록", "ops/applications?stage=nodate", 0], ["ops", "상담 결과 미입력", apN("nores"), "건", "신청 목록", "ops/applications?stage=nores", 1], ["ops", "고민 중 신청", apN("think"), "건", "신청 목록", "ops/applications?stage=think", 0],
      ["ops", "2주 안 종료 · 연장 안내 전", soonN, "명", "멤버 리스트", "ops/members?mt=soon", 0], ["ops", "이번 달 당일 취소 4회 이상", k ? k.over4 : null, "명", "예약 현황", "ops/center/reservations?panel=cancels", 0],
      ["edu", "코칭 전 로스팅 기록", coachTodo, "건", "로스팅 코칭", "ops/coaching", 0], ["edu", "커핑 승인 대기", cpp.error ? null : (cpp.data || []).length, "명", "커핑", cpL, 1], ["edu", "출석 체크 안 한 수업", attMiss, "개", "수업 · 훈련", "ops/center/classes", 1], ["edu", "14일 넘게 확인 안 한 멤버", stale, "명", "성장 현황", "ops/members/growth", 0]];
    var job = (me && me.job) || "", mine = job === "edu_manager" ? "edu" : job === "ops_manager" || job === "intern" ? "ops" : "all", G = { ops: "운영 매니저", edu: "교육 매니저" };
    var TI = { "입금 확인할 생두 주문": ["t_pay", "b", "입금 확인할 생두 주문", "멤버가 입금했다고 눌렀어요"], "금액 넣을 생두 주문": ["t_bill", "b", "금액 넣을 생두 주문", ""], "신입 결제 확인 전": ["t_card", "b", "신입 멤버 결제 확인", ""], "연장 결제 확인 전": ["t_card", "b", "연장 결제 확인", ""],
      "새 신청 · 연락 전": ["t_new", "b", "연락 전 새 신청", ""], "상담 일정 미정": ["t_date", "b", "상담 날짜를 안 정한 신청", ""], "상담 결과 미입력": ["t_note", "b", "상담 결과를 안 적은 신청", ""], "고민 중 신청": ["t_wait", "b", "고민 중인 신청", ""],
      "2주 안 종료 · 연장 안내 전": ["t_ext", "b", "연장 안내 보낼 멤버", "2주 안에 활동이 끝나요"], "이번 달 당일 취소 4회 이상": ["t_cancel", "b", "당일 취소 4회 넘은 멤버", "이번 달"],
      "코칭 전 로스팅 기록": ["t_fire", "b", "코칭할 로스팅 기록", "최근 30일"], "커핑 승인 대기": ["t_ok", "b", "커핑 승인 기다리는 멤버", ""], "출석 체크 안 한 수업": ["t_att", "b", "출석 체크 안 한 수업", ""], "14일 넘게 확인 안 한 멤버": ["t_grow", "b", "성장 현황을 14일 넘게 안 본 멤버", ""] };
    var item = function (t) { var x = TI[t[1]] || ["t_note", "b", t[1], ""]; return '<button class="hli" data-go="' + esc(t[5]) + '"><span class="hic ' + x[1] + '">' + nic(x[0]) + '</span><span class="hlt"><b>' + esc(x[2]) + " " + t[2] + t[3] + "</b>" + ((t[7] || x[3]) ? "<small>" + esc(t[7] || x[3]) + "</small>" : "") + '</span><svg class="hch" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button>'; };
    var group = function (g, label, open) { var L = T.filter(function (t) { return t[0] === g; }), on = L.filter(function (t) { return t[2]; }).sort(function (a, b) { return b[6] - a[6]; }), zero = L.filter(function (t) { return t[2] === 0; }), n = on.reduce(function (a, t) { return a + (t[2] || 0); }, 0);
      if (!open) return '<details class="card hcard hfold"><summary><span class="h2t">' + label + '</span><span class="tsub">' + on.length + "가지 · " + n + '건</span><span class="more">펼치기</span></summary><div class="hgl">' + on.map(item).join("") + "</div></details>";
      return '<div class="card hcard"><div class="hsh"><span class="h2t">' + label + '</span><span class="tsub">' + on.length + "가지 · " + n + "건</span></div>" + (on.length ? '<div class="hgl">' + on.map(item).join("") + "</div>" : '<p class="hdone">다 처리했어요</p>') + "</div>"; };
    var cntOf = function (g) { return T.filter(function (t) { return t[0] === g; }).reduce(function (a, t) { return a + (t[2] || 0); }, 0); }, myN = mine === "all" ? cntOf("ops") + cntOf("edu") : cntOf(mine);
    var todoH = mine === "all" ? group("ops", "운영 매니저 할 일", 1) + group("edu", "교육 매니저 할 일", 1) : group(mine, "내 할 일", 1) + group(mine === "ops" ? "edu" : "ops", mine === "ops" ? "교육 매니저 할 일" : "운영 매니저 할 일", 0);
    // 오늘 일정: 수업 · 상담 · 커핑
    var nowM = new Date().getHours() * 60 + new Date().getMinutes(), mins = function (s) { var p = String(s || "").split(":"); return +p[0] * 60 + +(p[1] || 0); };
    var ev = blk.map(function (b) { var cup = b.is_cupping === true || b.is_cupping === "true", n = trnOfBlk(b).filter(function (t) { return !isCancel(t); }).length; return { s: mins(b.start_time), e: mins(b.end_time), t: String(b.start_time).slice(0, 5), k: cup ? "커핑" : "수업", c: cup ? "bl" : "gray", nm: b.reason || b.category || "", sub: [String(b.center || "").replace(" 센터", ""), b.space_equip].filter(Boolean).join(" · "), r: capT(n, b.capacity), go: cup ? "ops/center/cupping?cup=" + b.id : "ops/center/classes?blk=" + b.id }; })
      .concat(ok[2] ? AP.list.filter(function (a) { var c = callInfo(a); return c && c.set && c.date === today && (a.status === "상담 일정 확정" || a.status === "설문 완료"); }).map(function (a) { var c = callInfo(a), s = mins(c.time || "00:00"); return { s: s, e: s + 60, t: (c.time || "").slice(0, 5), k: "상담", c: "wa", nm: (a.name || "") + " 상담", sub: [String(a.desired_center || "").replace(" 센터", ""), a.desired_batch].filter(Boolean).join(" · "), r: cl(a.counselor_name) || "담당 미정", go: "ops/applications?stage=today&app=" + a.id }; }) : [])
      .sort(function (a, b) { var x = a.s <= nowM && nowM < a.e, y = b.s <= nowM && nowM < b.e; return (y - x) || a.s - b.s; });
    var chipK = { "커핑": "bl", "상담": "wa", "수업": "" };
    var sched = ev.length ? '<div class="htl">' + ev.map(function (x) { var live = x.s <= nowM && nowM < x.e, past = nowM >= x.e; return '<button class="it' + (live ? " on" : past ? " past" : "") + '" data-go="' + esc(x.go) + '"><span class="tm">' + esc(x.t) + '</span><span class="st ' + (chipK[x.k] || "") + '">' + x.k + "</span>" + (live ? '<span class="lv">진행 중</span>' : "") + '<span class="dsc">' + esc([x.nm, x.sub, x.r].filter(Boolean).join(" · ")) + "</span></button>"; }).join("") + "</div>" : '<p class="empty">오늘 수업, 상담, 커핑이 없어요</p>';
    var items = (ex[2].data && ex[2].data.items) || [];
    var kc = function (go, label, n, unit, sub) { return '<button class="card hk" data-go="' + go + '"><span class="tsub2">' + label + '</span><b>' + (n == null ? DASH : n) + "<small>" + unit + "</small></b><span class=\"tsub\">" + (sub || "") + "</span></button>"; };
    main.innerHTML = '<div class="ph"><div><h1>' + esc(dL(today)) + '</h1></div><div class="btns"><div class="seg">' + [["all", "전체 센터"], ["mapo", "마포"], ["gwangjin", "광진"]].map(function (c) { return '<button class="' + (centerKey() === c[0] ? "on" : "") + '" data-hc="' + c[0] + '">' + c[1] + "</button>"; }).join("") + "</div></div></div>" +
      '<div class="hgrid"><div class="hcol">' + todoH +
      '<div class="hks">' + kc("ops/center/reservations", "오늘 센터 예약", k ? k.today : null, "건", k && k.byC ? k.byC : "") + kc("ops/center/reservations", "지금 이용 중", k ? k.using : null, "명", "")  + kc("ops/applications", "최근 7일 신청", wk, "명", wk == null ? "" : wk === pw ? "지난주와 같아요" : "지난주보다 " + Math.abs(wk - pw) + "명 " + (wk > pw ? "많아요" : "적어요")) + "</div></div>" +
      '<div class="hcol"><div class="card hcard"><div class="hsh"><span class="h2t">오늘 일정</span><button class="more" data-go="ops/center/reservations">예약 현황</button></div>' + sched + "</div>" +
      '<div class="card hcard"><div class="hsh"><span class="h2t">최근 활동</span></div>' + (items.length ? items.map(function (x) { return '<div class="hact"><i></i><span class="t">' + esc(actT(x.title)) + (x.body ? ' <span class="tsub">' + esc(x.body) + "</span>" : "") + '</span><span class="tsub">' + esc(ago(x.created_at)) + "</span></div>"; }).join("") : '<p class="empty">최근 활동이 없어요</p>') + "</div></div></div>";
    $$("[data-hc]", main).forEach(function (b) { b.addEventListener("click", function () { setQ("center", b.getAttribute("data-hc") === "all" ? null : b.getAttribute("data-hc")); pageHome2(main); }); });
  }

  /* ---------- Drawer ---------- */
  function renderOverlay() {
    var old = $(".drawer"); if (old) old.remove(); root.classList.remove("hasdr"); if (!root.querySelector(".body")) return;
    if (st.page === "ops/center/cupping" && st.q.get("cup")) { var cm = $(".main"); if (cm) { var sc2 = cm.scrollTop; drawCupDetail(cm); cm.scrollTop = sc2; } return; }
    if ((st.page === "ops/members" || st.page === "ops/members/growth") && st.q.get("member")) { var mx = curMember(); if (mx) { var odb = $(".drawer.mdw .db"), sc = odb ? odb.scrollTop : 0; drawMemDetail(null, mx); var ndb = $(".drawer.mdw .db"); if (ndb) ndb.scrollTop = sc; } return; }
    if (st.page === "ops/center/notices") { var nd = $(".ndet"); if (nd) { var dn = notiDrawer(); nd.innerHTML = dn ? '<div class="db">' + dn.body + "</div>" + (dn.foot ? '<div class="df">' + dn.foot + "</div>" : "") : '<p class="empty">왼쪽에서 공지를 골라 주세요</p>'; } return; }
    var DR = { "ops/applications/insights": apDrawer, "ops/center/reservations": resDrawer, "ops/center/classes": clsDrawer, "ops/center/orders": ordDrawer, "ops/applications": apDrawer };
    if (DR[st.page]) {
      ["res", "blk", "trn", "ord", "noti", "member", "app", "cup"].forEach(function (k) { $$("tr[data-" + k + "]").forEach(function (tr) { tr.classList.toggle("on", tr.getAttribute("data-" + k) === st.q.get(k)); }); });
      var d = DR[st.page](); if (!d) return;
      var dr = document.createElement("div"); dr.className = "drawer";
      dr.innerHTML = '<div class="dh"><h3>' + esc(d.title) + '</h3><button data-act="close" aria-label="닫기">' + ICON.x + '</button></div><div class="db">' + d.body + "</div>" + (d.foot ? '<div class="df">' + d.foot + "</div>" : "");
      $(".col").appendChild(dr); root.classList.add("hasdr"); return;
    }
    $$("tr[data-acc]").forEach(function (tr) { tr.classList.toggle("on", tr.getAttribute("data-acc") === st.q.get("account")); });
    var name = st.q.get("account"); if (!name || st.page !== "settings/accounts") return;
    var a = acc.list.filter(function (x) { return x.name === name; })[0]; if (!a) return;
    var has = {}; acc.perms.forEach(function (p) { if (p.job === a.job) has[p.action] = 1; });
    var list = ACTIONS.map(function (x) { var on = FIXED[a.job] || has[x[0]]; return "<dt>" + x[1] + "</dt><dd" + (on ? "" : ' style="color:#8B95A1;font-weight:500"') + ">" + (on ? "가능" : "잠금") + "</dd>"; }).join("");
    var el = document.createElement("div"); el.className = "drawer";
    el.innerHTML = '<div class="dh"><h3>계정 상세</h3><button data-act="close" aria-label="닫기">' + ICON.x + "</button></div>" +
      '<div class="db"><div class="who"><b>' + esc(a.name) + '</b><span class="badge bl">' + esc(a.job_label) + "</span></div>" +
      '<dl class="kv"><dt>이메일</dt><dd>' + esc(a.email) + "</dd><dt>멤버 페이지</dt><dd>" + (staffOf(a.name) ? "로그인 있음 · " + esc(ph(staffOf(a.name).phone)) : "로그인 없음") + "</dd><dt>마지막 변경</dt><dd>" + (a.updated_at ? fmt(a.updated_at) + " " + esc(a.updated_by || "") : "–") + "</dd>" + list + "</dl></div>" +
      (can("account_settings") && !(FIXED[a.job] && acc.list.filter(function (x) { return x.job === a.job; }).length <= 1) && !(me && me.email === a.email) ? '<div class="df"><div class="row2"><button class="btn lg dweak" data-accstop="' + esc(a.email) + '">사용 중지</button></div><p class="why">' + ICON.info + "관리자와 멤버 페이지 로그인을 같이 막아요. 기록은 그대로 남고, 다시 켤 수 있어요.</p></div>" : "");
    $(".col").appendChild(el); root.classList.add("hasdr");
  }

  function closeDrawer() { var q = new URLSearchParams(location.search), had = false; ["account", "res", "panel", "blk", "trn", "ord", "noti", "member", "mtab", "app", "atab", "cup", "ctab"].forEach(function (k) { if (q.has(k)) { q.delete(k); had = true; } }); if (!had) return; history.pushState(null, "", location.pathname + "?" + q.toString()); readUrl(); renderOverlay(); }
  /* ---------- 팝업 ---------- */
  function closePops() { $$(".pop,.cmd").forEach(function (p) { p.remove(); }); }
  async function openBell() {
    closePops();
    var pop = document.createElement("div"); pop.className = "pop"; pop.innerHTML = "<p>불러오는 중</p>"; $(".hr").appendChild(pop);
    var r = await sb.rpc("admin_activity_feed", { p_limit: 10 });
    var items = (r.data && r.data.items) || [];
    pop.innerHTML = items.length ? items.map(function (x) { return "<p>" + esc(actT(x.title)) + "<small>" + esc([x.body, ago(x.created_at)].filter(Boolean).join(" · ")) + "</small></p>"; }).join("") : "<p>최근 활동이 없어요</p>";
  }
  function openMe() {
    closePops();
    var pop = document.createElement("div"); pop.className = "pop"; pop.style.width = "220px";
    pop.innerHTML = "<p>" + esc(me.name) + "<small>" + esc(me.job_label) + "</small></p><a data-act=\"logout\">로그아웃</a>";
    $(".mef").appendChild(pop);
  }
  function openCmd() {
    closePops();
    var all = []; NAV.forEach(function (d) { d.items.forEach(function (it) { all.push({ p: it.p, t: it.t, d: d.label }); }); });
    var c = document.createElement("div"); c.className = "cmd";
    c.innerHTML = '<div class="box"><input placeholder="메뉴 이름, 멤버 이름 · 연락처로 찾기" aria-label="메뉴 · 멤버 찾기"><div class="list"></div></div>';
    root.appendChild(c);
    var inp = $("input", c), list = $(".list", c), idx = 0, cur = [];
    function draw() {
      var k = inp.value.trim();
      var kd = k.replace(/\D/g, ""), mem = k && MB.loadedAt ? MB.list.filter(function (m) { return String(m.name || "").indexOf(k) > -1 || (kd.length >= 3 && dg(m.phone).indexOf(kd) > -1); }).slice(0, 6).map(function (m) { return { p: "ops/members?member=" + m.id, t: m.name || "", d: [bClean(m.batch), ph(m.phone), mStat(m)].filter(Boolean).join(" · "), mem: 1 }; }) : [];
      cur = mem.concat(all.filter(function (x) { return !k || (x.t + x.d).indexOf(k) > -1; }));
      idx = Math.min(idx, Math.max(cur.length - 1, 0));
      list.innerHTML = cur.length ? cur.map(function (x, i) { return (x.mem && i === 0 ? '<p class="cmdh">멤버</p>' : !x.mem && (i === 0 || cur[i - 1].mem) && k ? '<p class="cmdh">메뉴</p>' : "") + '<a class="' + (i === idx ? "on" : "") + '" data-go="' + x.p + '">' + esc(x.t) + "<small>" + esc(x.d) + "</small></a>"; }).join("") : '<p class="empty" style="padding:24px">찾는 메뉴가 없어요</p>';
    }
    inp.addEventListener("input", function () { idx = 0; draw(); });
    inp.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { idx = Math.min(idx + 1, cur.length - 1); draw(); e.preventDefault(); }
      if (e.key === "ArrowUp") { idx = Math.max(idx - 1, 0); draw(); e.preventDefault(); }
      if (e.key === "Enter" && cur[idx]) { closePops(); var gp = cur[idx].p.split("?"), gq = {}; if (gp[1]) new URLSearchParams(gp[1]).forEach(function (v, k2) { gq[k2] = v; }); go(gp[0], gq); }
    });
    c.addEventListener("click", function (e) { if (e.target === c) closePops(); });
    draw(); inp.focus(); if (!MB.loadedAt) loadMem(false).then(function () { if (document.body.contains(c)) draw(); });
  }
  function toast(msg) {
    $$(".toast").forEach(function (x) { x.remove(); });
    var t = document.createElement("div"); t.className = "toast"; t.textContent = msg; root.appendChild(t);
    setTimeout(function () { t.remove(); }, 2400);
  }

  /* ---------- 클릭 ---------- */
  async function onClick(e) {
    var g = e.target.closest("[data-go]");
    if (g) { e.preventDefault(); closePops(); var gv = g.getAttribute("data-go").split("?"), gx = {}; if (gv[1]) new URLSearchParams(gv[1]).forEach(function (v, k) { gx[k] = v; }); go(gv[0], gx); return; }
    var pp = e.target.closest("[data-pop]"); $$(".pop2.up").forEach(function (p) { if (!pp || p !== pp.nextElementSibling) p.hidden = true; }); if (pp) { pp.nextElementSibling.hidden = !pp.nextElementSibling.hidden; return; }
    var a = e.target.closest("[data-act]");
    if (a) {
      var act = a.getAttribute("data-act");
      if (act === "cmd") return openCmd();
      if (act === "bell") return $(".pop") ? closePops() : openBell();
      if (act === "me") return $(".pop") ? closePops() : openMe();
      if (act === "close") return closeDrawer();
      if (act === "rcancel") return cancelRes();
      if (act === "tcancel") return cancelTrn();
      if (act === "csv") return csvBlk();
      if (act === "nnew") return notiEditor(null);
      if (act === "mcsv") return memCsv();
      if (act === "apcsv") return apCsv();
      if (act === "blknew") return blkEditor(null);
      if (act === "rosteradd") { var rb = CL.blk.filter(function (x) { return String(x.id) === st.q.get("blk"); })[0]; if (rb) return rosterAdd(rb); return; }
      if (act === "blkedit" || act === "blkdel") { var bb = CL.blk.filter(function (x) { return String(x.id) === st.q.get("blk"); })[0]; if (!bb) return; return act === "blkedit" ? blkEditor(bb) : blkDelete(bb); }
      if (act === "inscsv") return insCsv();
      if (act === "staff") return staffBox();
      if (act === "invite") return inviteBox();
      if (act === "ambadd") return staffBox();
      if (act === "bcfg") return bcfgBox(curBatch());
      if (act === "apnote") return apNote();
      if (act === "grrule") return setQ("rule", st.q.get("rule") ? "" : "1");
      if (act === "cnadd") return cnAdd(curMember());
      if (act === "nedit") return notiEditor(NT.list.filter(function (x) { return String(x.id) === st.q.get("noti"); })[0]);
      if (act === "nvis") { var nv = NT.list.filter(function (x) { return String(x.id) === st.q.get("noti"); })[0]; if (!nv) return; var ns = nv.status === "발행" ? "숨김" : "발행"; var rv = await sb.from("notices").update({ status: ns }).eq("id", nv.id); if (rv.error) return toast("바꾸지 못했어요. 다시 시도해 주세요"); toast(ns === "발행" ? "다시 발행했어요" : "숨겼어요"); await loadNoti(true); render(); return; }
      if (act === "ndel") { var nn = NT.list.filter(function (x) { return String(x.id) === st.q.get("noti"); })[0]; if (!nn) return; return confirmBox("공지 삭제", "<p><b>" + esc(nn.title || "") + "</b><br>삭제하면 되돌릴 수 없어요.</p>", "삭제", async function () { var r = await sb.from("notices").delete().eq("id", nn.id); if (r.error) return toast("삭제하지 못했어요. 다시 시도해 주세요"); toast("삭제했어요"); closeDrawer(); await loadNoti(true); render(); }); }
      if (act === "copysum") { var t = a.getAttribute("data-txt"); try { await navigator.clipboard.writeText(t); toast("발주 요약을 복사했어요"); } catch (e) { toast("복사하지 못했어요"); } return; }
      if (act === "member") { var rr = RS.res.filter(function (x) { return String(x.id) === st.q.get("res"); })[0]; await loadMem(false); var mm0 = rr && memByPhone(rr.phone); return mm0 ? go("ops/members", { member: mm0.id }) : toast("멤버 리스트에서 이 연락처를 찾지 못했어요"); }
      if (act === "logout") { await sb.auth.signOut(); location.reload(); return; }
    }
    if (await obClick(e)) return;
    if (await cupClick(e)) return;
    var hp = e.target.closest("[data-hpay]"); if (hp) { var m9 = curMember(), h9 = (MD.hist || []).filter(function (x) { return String(x.id) === hp.getAttribute("data-hpay"); })[0]; if (!AP.adminsLoaded) loadApps(false); return payBox(m9, h9, function () { MD.hist = null; renderOverlay(); }); }
    var ca = e.target.closest("[data-chkadd]"); if (ca) return chkAdd(ca.getAttribute("data-chkadd"), ca);
    var cu = e.target.closest("[data-chkundo]"); if (cu) return chkUndo(cu.getAttribute("data-chkundo"));
    if (e.target.closest("[data-apsch]")) return schedBox(apById(st.q.get("app")));
    if (e.target.closest("[data-apsave]")) return apSaveSched();
    var as0 = e.target.closest("[data-accstop]"); if (as0) { var em0 = as0.getAttribute("data-accstop"), a0 = acc.list.filter(function (x) { return x.email === em0; })[0]; if (!a0) return; var mp0 = staffOf(a0.name); return confirmBox("사용 중지", "<p><b>" + esc(a0.name) + "</b> 님 계정을 사용 중지할까요?</p><p class=\"tsub\" style=\"margin-top:8px\">관리자 로그인" + (mp0 ? "과 멤버 페이지 로그인" : "") + "을 막아요. 누가 언제 막았는지 최근 활동에 남아요.</p>", "사용 중지", async function () { var r = await sb.rpc("wc_admin_set_active", { p_email: em0, p_active: false }); if (r.error) { var em_ = String(r.error.message || ""); return toast(em_.indexOf("self") >= 0 ? "내 계정은 사용 중지할 수 없어요" : em_.indexOf("last_owner") >= 0 ? "마지막 남은 전체 권한 계정은 사용 중지할 수 없어요" : "사용 중지하지 못했어요. 다시 시도해 주세요"); } if (mp0) await sb.from("members").delete().eq("id", mp0.id); toast(a0.name + " 님 계정을 사용 중지했어요"); closeDrawer(); await loadMem(true); pageAccounts($(".main")); }); }
    if (e.target.closest("[data-cupfs]")) return cupFs();
    var bx0 = e.target.closest("[data-bexp]"); if (bx0 && !e.target.closest("button")) { CP.openBean = CP.openBean === bx0.getAttribute("data-bexp") ? null : bx0.getAttribute("data-bexp"); var mc = $(".main"); if (mc && st.q.get("cup")) { var sc5 = mc.scrollTop; drawCupDetail(mc); mc.scrollTop = sc5; } else renderOverlay(); return; }
    var bc0 = e.target.closest("[data-blkcopy]"); if (bc0) { closePops(); var tb0 = CL.blk.concat(CL.past || []).filter(function (x) { return String(x.id) === bc0.getAttribute("data-blkcopy"); })[0]; if (tb0) return blkEditor(null, tb0); }
    var cg0 = e.target.closest("[data-cupgo]"); if (cg0) return go("ops/center/cupping", { cup: cg0.getAttribute("data-cupgo") });
    var tx0 = e.target.closest("[data-tcx]"); if (tx0) { var q3 = new URLSearchParams(location.search); q3.delete("blk"); q3.set("trn", tx0.getAttribute("data-tcx")); history.pushState(null, "", location.pathname + "?" + q3.toString()); readUrl(); renderOverlay(); return cancelTrn(); }
    var at0 = e.target.closest("[data-att]"); if (at0) { var pa = at0.getAttribute("data-att").split(":"), cur0 = CL.att[pa[0]]; if (cur0 && cur0.state === pa[1]) { var d0 = await sb.from("training_attendance").delete().eq("training_id", pa[0]); if (d0.error) return toast("저장하지 못했어요. 다시 시도해 주세요"); delete CL.att[pa[0]]; return renderOverlay(); }
      var rw = { training_id: pa[0], state: pa[1], checked_by: me.email || "", checked_at: new Date().toISOString() }, u0 = await sb.from("training_attendance").upsert(rw); if (u0.error) return toast("저장하지 못했어요. 다시 시도해 주세요"); CL.att[pa[0]] = rw; renderOverlay(); var mn0 = $(".main"); if (mn0 && st.page === "ops/center/classes") { var sc0 = mn0.scrollTop; drawCls(mn0); mn0.scrollTop = sc0; } return; }
    var aa0 = e.target.closest("[data-attall]"); if (aa0) { var bb0 = CL.blk.concat(CL.past || []).filter(function (x) { return String(x.id) === aa0.getAttribute("data-attall"); })[0]; if (!bb0) return; var L9 = trnOfBlk(bb0).filter(function (t) { return !isCancel(t) && !CL.att[t.id]; });
      return confirmBox("모두 참석", "<p>체크 전인 <b>" + L9.length + "명</b>을 참석으로 체크할까요?</p><p class=\"tsub\" style=\"margin-top:8px\">" + esc(L9.map(function (t) { return t.name; }).join(", ")) + "</p><p class=\"tsub\">안 온 사람은 체크한 뒤 노쇼로 바꿔요.</p>", L9.length + "명 참석", async function () { var now = new Date().toISOString(), rows = L9.map(function (t) { return { training_id: t.id, state: "참석", checked_by: me.email || "", checked_at: now }; }), u1 = await sb.from("training_attendance").upsert(rows); if (u1.error) return toast("저장하지 못했어요. 다시 시도해 주세요"); rows.forEach(function (r) { CL.att[r.training_id] = r; }); toast(L9.length + "명 참석으로 체크했어요"); render(); }); }
    var gm = e.target.closest("[data-gomem]"); if (gm) return go("ops/members", { member: gm.getAttribute("data-gomem") });
    var pn = e.target.closest("[data-pen]"); if (pn) { var pm = MB.list.filter(function (x) { return String(x.id) === pn.getAttribute("data-pen"); })[0]; if (!pm) return; var pc = (cancelList(ymd(new Date()).slice(0, 7)).filter(function (x) { return x.phone === dg(pm.phone); })[0] || { items: [] }).items.length;
      return confirmBox("패널티 적용", "<p><b>" + esc(nb(pm.name, pm.batch)) + "</b> · 이번 달 당일 취소 " + pc + "회</p><p class=\"tsub\" style=\"margin-top:8px\">상태를 패널티 정지로 바꿔요. 멤버 상세의 ··· 메뉴에서 해제할 수 있어요.</p>", "패널티 적용", async function () { var u = await sb.from("members").update({ status: "패널티 정지" }).eq("id", pm.id); if (u.error) return toast("바꾸지 못했어요. 다시 시도해 주세요"); await histAdd(pm, "패널티 적용 (→ 패널티 정지 · 이번 달 당일 취소 " + pc + "회)"); pm.status = "패널티 정지"; MB.loadedAt = 0; toast("패널티를 적용했어요"); renderOverlay(); }); }
    if (e.target.closest("[data-apdone]")) return apSaveResult();
    if (e.target.closest("[data-apschopen]")) { APN.sch = true; return renderOverlay(); }
    if (e.target.closest("[data-apschx]")) { APN.sch = false; return renderOverlay(); }
    var apr = e.target.closest("[data-apres]"); if (apr) { APN.res = apr.getAttribute("data-apres"); return renderOverlay(); }
    var aps = e.target.closest("[data-apst]"); if (aps) return apStatus(st.q.get("app"), aps.getAttribute("data-apst"), null);
    var apj = e.target.closest("[data-apjn]"); if (apj) { var aa = apById(st.q.get("app")); if (aa && aa.join_status !== apj.getAttribute("data-apjn")) return apJoin(aa.id, apj.getAttribute("data-apjn"), null); return; }
    if (e.target.closest("[data-apall]")) { APN.all = !APN.all; return renderOverlay(); }
    var apn = e.target.closest("[data-apnext]"); if (apn) { var v = apn.getAttribute("data-apnext"); return v === "__join" ? apJoin(st.q.get("app"), "가입 완료", null) : apStatus(st.q.get("app"), v, null); }
    if (e.target.closest("[data-apmsg]")) { var a0 = apById(st.q.get("app")), c0 = a0 && callInfo(a0); return msgBox(a0, c0 && c0.set ? c0.label.replace(/^(\d+)월 (\d+)일 \((.)\)/, "$1월 $2일($3),") : "미정"); }
    if (e.target.closest("[data-apsurl]")) return surveyUrl(st.q.get("app")).then(function (u) { navigator.clipboard.writeText(u).then(function () { toast("설문 링크를 복사했어요"); }); });
    var ag = e.target.closest("[data-apgo]"); if (ag) { setQ("app", ag.getAttribute("data-apgo")); return; }
    var at = e.target.closest("[data-atab]"); if (at) { setQ("atab", at.getAttribute("data-atab")); return; }
    if (e.target.closest("[data-cnpub]")) { CN.vis = !CN.vis; return renderOverlay(); }
    var cdm = e.target.closest("[data-cndom]"); if (cdm) { var dv = cdm.getAttribute("data-cndom"); CN.dom = CN.dom === dv ? "" : dv; return renderOverlay(); }
    var cv = e.target.closest("[data-cnvis]"); if (cv) { var n1 = (CN.list || []).filter(function (x) { return String(x.id) === cv.getAttribute("data-cnvis"); })[0]; if (!n1) return; return sb.rpc("coach_note_set_visible", { p_id: cnId(n1.id), p_visible: !n1.visible }).then(function (r) { if (r.error) return toast("공개 설정을 바꾸지 못했어요"); toast(n1.visible ? "비공개로 바꿨어요" : "멤버에게 공개했어요"); cnAfter(curMember(), n1.score != null); }); }
    var ce = e.target.closest("[data-cnedit]"); if (ce) { CN.edit = ce.getAttribute("data-cnedit") || null; return renderOverlay(); }
    var cs = e.target.closest("[data-cnsave]"); if (cs) { var v2 = (($('[data-cn="edit"]') || {}).value || "").trim(); if (!v2) return toast("내용을 입력해 주세요"); return sb.rpc("coach_note_update", { p_id: String(cs.getAttribute("data-cnsave")), p_note: v2 }).then(function (r) { if (r.error) return toast("수정하지 못했어요. 다시 시도해 주세요"); CN.edit = null; toast("코칭 로그를 수정했어요"); cnAfter(curMember(), true); }); }
    var cd2 = e.target.closest("[data-cndel]"); if (cd2) { var n2 = (CN.list || []).filter(function (x) { return String(x.id) === cd2.getAttribute("data-cndel"); })[0]; if (!n2) return; return confirmBox("코칭 로그 삭제", "<p>이 코칭 로그를 삭제할까요?</p><p class=\"tsub\">멤버에게 공개된 로그면 멤버 화면에서도 사라져요.</p>", "삭제", async function () { var r = await sb.rpc("coach_note_delete", { p_id: cnId(n2.id) }); if (r.error) return toast("삭제하지 못했어요. 다시 시도해 주세요"); toast("코칭 로그를 삭제했어요"); cnAfter(curMember(), n2.score != null); }); }
    var mo = e.target.closest("[data-mopt]"); if (mo && !mo.disabled) return memOpt(mo.getAttribute("data-mopt"));
    var hd = e.target.closest("[data-hdel]"); if (hd) return histDel(hd.getAttribute("data-hdel"));
    var mt = e.target.closest("[data-mtab]"); if (mt) { setQ("mtab", mt.getAttribute("data-mtab")); return; }
    if (e.target.closest("[data-mback]")) return memGo(null);
    if (e.target.closest("[data-cupback]")) return cupGo(null);
    if (e.target.closest("[data-mext]")) return memExtBox();
    var mm2 = e.target.closest("[data-mmore]"); if (mm2) { e.stopPropagation(); return memMore(mm2); }
    if (e.target.closest("[data-mdatebox]")) return memDateBox();
    var py = e.target.closest("[data-pay]");
    if (py && !py.disabled) { var oo = OD.list.filter(function (x) { return String(x.id) === st.q.get("ord"); })[0]; if (oo) setOrd(oo, py.getAttribute("data-pay")); return; }
    var pr = e.target.closest(".prow[data-trn]");
    if (pr) { var q2 = new URLSearchParams(location.search); q2.set("tab", "apply"); q2.delete("blk"); q2.set("trn", pr.getAttribute("data-trn")); history.pushState(null, "", location.pathname + "?" + q2.toString()); readUrl(); render(); return; }
    var tr = e.target.closest("tr[data-acc]");
    if (tr) { setQ("account", tr.getAttribute("data-acc")); return; }
    if (!e.target.closest(".pop,[data-act]")) $$(".pop").forEach(function (p) { p.remove(); }); // 확인 창(.cmd)은 자기 배경을 눌러야 닫힘
  }

  /* ---------- 시작 ---------- */
  async function loadMe() {
    var r = await sb.rpc("wc_me"); if (r.error || !r.data) return false;
    var s = await sb.auth.getSession();
    me = r.data; me.email = (s.data.session && s.data.session.user.email || "").toLowerCase(); me.can = me.can || [];
    return true;
  }
  function gate(title, sub) {
    root.innerHTML = '<div class="gate"><b>' + esc(title) + "</b><p>" + esc(sub) + '</p><a class="btn md pri" href="/operation" style="text-decoration:none">관리자 페이지로 이동</a></div>';
  }
  async function boot() {
    root = document.getElementById("wcShell"); if (!root) return;
    css();
    if (!window.supabase || !window.supabase.createClient) { gate("불러오지 못했어요", "새로고침해 주세요."); return; }
    sb = window.supabase.createClient(SB_URL, SB_KEY);
    var s = await sb.auth.getSession();
    if (!s.data.session) { gate("로그인이 필요해요", "관리자 페이지에서 운영팀 계정으로 로그인한 뒤 다시 열어 주세요."); return; }
    if (!(await loadMe())) { gate("운영팀 계정이 아니에요", "운영팀 계정으로 로그인해 주세요."); return; }
    frame(); readUrl(); render();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
