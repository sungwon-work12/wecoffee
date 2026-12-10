/* 위커피 운영 도구 통합 쉘 (1단계 · 테스트)
 * 주소: /페이지?page=<영역>/<메뉴>&나머지 값
 * 필요: supabase-js@2, <div id="wcShell"></div>
 * DB: wc_me(), wc_admin_list(), wc_set_job(), wc_set_perm(), wc_job_perms, admin_activity_feed()
 */
(function () {
  "use strict";
  var SB_URL = "https://dqvzowmhxorxhiqoibmk.supabase.co", SB_KEY = "sb_publishable_DSi3rGnuQhy6OtML_3ukEA_7ptfaoK-";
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
      { p: "settings/accounts", t: "계정 · 직무" }, { p: "settings/notifications", t: "알림" }] }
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
  function fmt(ts) { if (!ts) return "–"; var d = new Date(ts); return (d.getMonth() + 1) + "/" + d.getDate() + " " + ("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2); }
  var ICON = {
    search: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8B95A1" stroke-width="2.2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
    bell: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#333D4B" stroke-width="1.8"><path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/></svg>',
    lock: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#8B95A1" stroke-width="2"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
    info: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#8B95A1" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16v.5"/></svg>',
    x: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8B95A1" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg>'
  };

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
      "position:fixed;inset:0;z-index:9000;display:flex;flex-direction:column;background:var(--bg);color:var(--t1);font-family:'Pretendard Variable',Pretendard,-apple-system,sans-serif;font-size:15px;line-height:22.5px;font-variant-numeric:tabular-nums;-webkit-font-smoothing:antialiased}",
      "#wcShell *{box-sizing:border-box;margin:0;padding:0}",
      "#wcShell button{font:inherit;cursor:pointer;border:0;background:none;color:inherit}",
      "#wcShell .hd{height:56px;flex:none;background:#fff;border-bottom:1px solid var(--bd);display:flex;align-items:center;padding-right:24px;position:relative}",
      "#wcShell .logo{width:296px;flex:none;padding-left:24px;display:flex;align-items:center}#wcShell .logo img{height:30px;width:auto;display:block}",
      "#wcShell .crumb{color:var(--t3);display:flex;gap:8px}#wcShell .crumb b{color:var(--t1);font-weight:600}",
      "#wcShell .search{position:absolute;left:50%;transform:translateX(-50%);width:400px;height:38px;border:1px solid var(--bd);border-radius:10px;display:flex;align-items:center;padding:0 12px;gap:8px;color:var(--t3)}",
      "#wcShell .kbd{margin-left:auto;font-size:13px;line-height:19.5px;border:1px solid var(--bd);border-radius:6px;padding:0 6px;font-weight:600}",
      "#wcShell .hr{margin-left:auto;display:flex;align-items:center;gap:16px;position:relative}",
      "#wcShell .bell{position:relative;width:22px;height:22px}#wcShell .bell i{position:absolute;right:-1px;top:-1px;width:7px;height:7px;border-radius:50%;background:var(--er)}",
      "#wcShell .me{display:flex;align-items:center;gap:8px;font-weight:600}",
      "#wcShell .badge{display:inline-flex;align-items:center;height:24px;padding:0 8px;border-radius:6px;font-size:13px;font-weight:600;line-height:1;white-space:nowrap}",
      "#wcShell .badge.bl{color:var(--bl7);background:var(--bl1)}#wcShell .badge.ok{color:#028450;background:var(--ok1)}#wcShell .badge.er{color:#D22030;background:var(--er1)}",
      "#wcShell .body{flex:1;display:flex;min-height:0;position:relative}",
      "#wcShell .rail{width:88px;flex:none;background:#fff;border-right:1px solid var(--bd);padding:16px 8px;display:flex;flex-direction:column;gap:4px}",
      "#wcShell .rail a{display:block;text-align:center;padding:10px 0;border-radius:10px;font-weight:600;color:var(--t2);cursor:pointer;text-decoration:none}",
      "#wcShell .rail a:hover{color:var(--t1)}#wcShell .rail a.on{color:var(--bl);background:var(--bl1)}#wcShell .rail .sp{margin-top:auto}",
      "#wcShell .side{width:208px;flex:none;background:#fff;border-right:1px solid var(--bd);padding:24px 8px;overflow:auto}",
      "#wcShell .side h4{font-size:13px;line-height:19.5px;color:var(--t3);font-weight:600;padding:0 16px 8px}",
      "#wcShell .side a{display:block;padding:10px 16px;color:var(--t2);cursor:pointer;text-decoration:none}#wcShell .side a:hover{color:var(--t1)}",
      "#wcShell .side a.on{color:var(--t1);font-weight:700;box-shadow:inset 3px 0 0 var(--bl)}",
      "#wcShell .main{flex:1;min-width:0;overflow:auto;padding:32px;position:relative}",
      "#wcShell .ph{display:flex;align-items:center;margin-bottom:24px;gap:12px}#wcShell .ph h1{font-size:26px;line-height:35px;font-weight:700}#wcShell .ph .sub{color:var(--t3)}#wcShell .ph .btns{margin-left:auto;display:flex;gap:8px}",
      "#wcShell .btn{display:inline-flex;align-items:center;justify-content:center;font-weight:600;white-space:nowrap}",
      "#wcShell .btn.md{height:38px;padding:0 16px;border-radius:10px}#wcShell .btn.lg{height:48px;padding:0 20px;border-radius:14px;font-size:17px}",
      "#wcShell .btn.pri{background:var(--bl);color:#fff}#wcShell .btn.weak{background:var(--bl1);color:var(--bl7)}#wcShell .btn[disabled]{opacity:.4;cursor:default}",
      "#wcShell .card{background:#fff;border:1px solid var(--bd);border-radius:16px}",
      "#wcShell table{width:100%;border-collapse:collapse}",
      "#wcShell th{text-align:left;font-size:13px;line-height:19.5px;color:var(--t3);font-weight:600;padding:12px 24px;border-bottom:1px solid var(--bd)}",
      "#wcShell td{padding:12px 24px;border-bottom:1px solid var(--bd);color:var(--t2);height:56px}#wcShell td.n{color:var(--t1);font-weight:600}",
      "#wcShell tr:last-child td{border-bottom:0}#wcShell tr.click{cursor:pointer}#wcShell tr.click:hover td{background:#FAFBFC}#wcShell tr.on td{background:var(--bl1)}",
      "#wcShell select.sel{height:36px;min-width:160px;border:1px solid var(--bd);border-radius:10px;background:#fff;padding:0 12px;font:600 15px 'Pretendard Variable',Pretendard,sans-serif;color:var(--t1)}",
      "#wcShell select.sel:focus{outline:0;border-color:var(--bl);box-shadow:0 0 0 3px var(--bl1)}#wcShell select.sel:disabled{color:var(--t3);opacity:1}",
      "#wcShell .mx td,#wcShell .mx th{text-align:center}#wcShell .mx td:first-child,#wcShell .mx th:first-child{text-align:left}",
      "#wcShell .ck{width:22px;height:22px;border-radius:6px;border:1.6px solid var(--t4);display:inline-flex;align-items:center;justify-content:center;vertical-align:middle}",
      "#wcShell .ck.on{background:var(--bl);border-color:var(--bl)}#wcShell .ck.on:after{content:'';width:10px;height:6px;border-left:2px solid #fff;border-bottom:2px solid #fff;transform:rotate(-45deg) translate(1px,-1px)}",
      "#wcShell .ck[disabled]{opacity:.4;cursor:default}",
      "#wcShell .note{font-size:13px;line-height:19.5px;color:var(--t3);padding:12px 24px;display:flex;gap:6px;align-items:center;border-top:1px solid var(--bd)}",
      "#wcShell .sec{font-size:17px;font-weight:700;margin:32px 0 12px}",
      "#wcShell .empty{padding:64px 24px;text-align:center;color:var(--t3)}#wcShell .empty b{display:block;color:var(--t1);font-size:17px;margin-bottom:4px}",
      "#wcShell .drawer{position:absolute;top:0;right:0;bottom:0;width:440px;background:#fff;border-left:1px solid var(--bd);box-shadow:-12px 0 32px rgba(25,31,40,.08);display:flex;flex-direction:column;z-index:26}",
      "#wcShell .dh{display:flex;align-items:center;padding:24px 24px 16px}#wcShell .dh h3{font-size:20px;line-height:29px;font-weight:700}#wcShell .dh button{margin-left:auto}",
      "#wcShell .db{padding:8px 24px 24px;flex:1;overflow:auto}#wcShell .who{display:flex;gap:8px;align-items:center;margin-bottom:24px}#wcShell .who b{font-size:22px;line-height:31px}",
      "#wcShell .kv{display:grid;grid-template-columns:112px 1fr;row-gap:16px}#wcShell .kv dt{color:var(--t3)}#wcShell .kv dd{color:var(--t1);font-weight:600}",
      "#wcShell .pop{position:absolute;top:44px;right:0;width:340px;background:#fff;border:1px solid var(--bd);border-radius:16px;box-shadow:0 8px 24px rgba(25,31,40,.10);padding:8px;z-index:20;max-height:420px;overflow:auto}",
      "#wcShell .pop p{padding:10px 12px;border-radius:10px}#wcShell .pop p small{display:block;color:var(--t3);font-size:13px;line-height:19.5px}",
      "#wcShell .pop a{display:block;padding:10px 12px;border-radius:10px;cursor:pointer;color:var(--t2);text-decoration:none}#wcShell .pop a:hover,#wcShell .pop a.on{background:var(--bl1);color:var(--bl7)}",
      "#wcShell .cmd{position:absolute;inset:0;background:rgba(25,31,40,.24);z-index:30;display:flex;justify-content:center;padding-top:96px}",
      "#wcShell .cmd .box{width:560px;background:#fff;border-radius:16px;box-shadow:0 16px 48px rgba(25,31,40,.18);overflow:hidden;height:max-content}",
      "#wcShell .cmd input{width:100%;height:56px;border:0;border-bottom:1px solid var(--bd);padding:0 20px;font:400 17px 'Pretendard Variable',Pretendard,sans-serif;outline:0}",
      "#wcShell .cmd .list{max-height:360px;overflow:auto;padding:8px}#wcShell .cmd .list a{display:flex;justify-content:space-between;padding:10px 12px;border-radius:10px;cursor:pointer;color:var(--t2);text-decoration:none}",
      "#wcShell .cmd .list a.on{background:var(--bl1);color:var(--bl7)}#wcShell .cmd .list a small{color:var(--t3)}",
      "#wcShell .toast{position:absolute;left:50%;bottom:32px;transform:translateX(-50%);background:var(--t1);color:#fff;padding:12px 20px;border-radius:12px;font-weight:600;z-index:40}",
      "#wcShell .fb{display:flex;gap:8px;align-items:center;margin-bottom:16px;flex-wrap:wrap}#wcShell .fb .r{margin-left:auto}",
      "#wcShell .seg{display:flex;border:1px solid var(--bd);border-radius:10px;background:#fff;padding:3px;height:38px}",
      "#wcShell .seg button{padding:0 14px;border-radius:7px;font-weight:600;color:var(--t3)}#wcShell .seg button.on{background:var(--bl1);color:var(--bl)}",
      "#wcShell .kpi{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-bottom:24px}",
      "#wcShell .kpi>*{background:#fff;border:1px solid var(--bd);border-radius:16px;padding:16px 24px 20px;text-align:left}#wcShell .kpi .kbtn:hover{border-color:var(--bl)}",
      "#wcShell .kpi p{color:var(--t3)}#wcShell .kpi b{display:block;font-size:30px;line-height:40px;font-weight:700;margin-top:4px}#wcShell .kpi b.sm{font-size:22px}",
      "#wcShell .kpi b small{font-size:17px;color:var(--t3);font-weight:600;margin-left:4px}",
      "#wcShell .inp{display:flex;align-items:center;gap:8px;height:38px;border:1px solid var(--bd);border-radius:10px;background:#fff;padding:0 12px;width:240px}",
      "#wcShell .inp input{border:0;outline:0;font:inherit;width:100%;background:none}#wcShell .inp:focus-within{border-color:var(--bl);box-shadow:0 0 0 3px var(--bl1)}",
      "#wcShell .chip{display:inline-flex;align-items:center;gap:4px;height:38px;padding:0 12px;border-radius:10px;background:var(--bl1);color:var(--bl7);font-weight:600}#wcShell .chip svg{width:14px;height:14px}",
      "#wcShell .cnt{margin-left:auto;color:var(--t3)}#wcShell .tsub{color:var(--t3);font-size:13px;line-height:19.5px;font-weight:400}",
      "#wcShell .badge.mu{color:#6B7684;background:#fff;border:1px solid var(--bd)}",
      "#wcShell .pg{display:flex;justify-content:space-between;align-items:center;padding:12px 24px;color:var(--t3);font-size:13px;border-top:1px solid var(--bd)}",
      "#wcShell .pg .p{display:flex;gap:4px}#wcShell .pg .p button{width:32px;height:32px;border-radius:8px;font-weight:600;color:var(--t2)}#wcShell .pg .p button.on{color:var(--bl);background:var(--bl1)}",
      "#wcShell .ctitle{font-size:17px;min-width:200px;text-align:center}#wcShell .hint{color:var(--t3);font-size:13px;margin-top:12px}",
      "#wcShell .cal{display:grid;grid-template-columns:repeat(7,1fr);overflow:hidden}#wcShell .cal .wk{padding:10px 12px;font-size:13px;color:var(--t3);font-weight:600;border-bottom:1px solid var(--bd)}",
      "#wcShell .cday{display:flex;flex-direction:column;align-items:flex-start;gap:4px;padding:10px 12px;min-height:96px;border-right:1px solid var(--bd);border-bottom:1px solid var(--bd);text-align:left}",
      "#wcShell .cal.week .cday{min-height:260px}#wcShell .cday:nth-child(7n){border-right:0}#wcShell .cday:hover{background:#FAFBFC}#wcShell .cday.out{opacity:.4}",
      "#wcShell .cday .dn{font-weight:700}#wcShell .cday.today .dn{color:#fff;background:var(--bl);border-radius:999px;padding:0 8px}",
      "#wcShell .cday .ev{font-size:13px;line-height:18px;color:var(--bl7);max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      "#wcShell .cday .cnt2{font-size:13px;line-height:18px;color:var(--t2)}#wcShell .cday .more{font-size:12px;color:var(--t3)}",
      "#wcShell .tl{margin-bottom:16px}#wcShell .tlh{display:flex;gap:8px;align-items:baseline;padding:16px 24px;border-bottom:1px solid var(--bd)}",
      "#wcShell .tlsc{overflow-x:auto}#wcShell .tlin{position:relative;padding-bottom:8px}",
      "#wcShell .axis{position:relative;height:32px;margin-left:120px;border-bottom:1px solid var(--bd)}#wcShell .axis span{position:absolute;top:8px;transform:translateX(-50%);font-size:12px;color:var(--t3)}",
      "#wcShell .lane{display:flex;height:44px;border-bottom:1px solid #F2F4F6}#wcShell .ln{position:sticky;left:0;z-index:2;background:#fff;width:120px;flex:none;padding:12px 16px;font-size:13px;font-weight:600;color:var(--t2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
      "#wcShell .lane .tr{position:relative;flex:1}#wcShell .bar{position:absolute;top:7px;height:30px;border-radius:8px;background:var(--bl1);color:var(--bl7);font-size:13px;font-weight:600;padding:0 8px;text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;border:1px solid var(--bl2,#D1E7FF)}",
      "#wcShell .bar:hover{border-color:var(--bl)}#wcShell .bar.blk{background:#fff;color:var(--t2);border:1px dashed var(--t4)}#wcShell .now{position:absolute;top:0;bottom:0;width:2px;background:var(--er);z-index:1}",
      "#wcShell .df{padding:16px 24px 24px}#wcShell .row2{display:flex;gap:8px}#wcShell .row2 .btn{flex:1}",
      "#wcShell .btn.dweak{background:var(--er1);color:#D22030}#wcShell .why{font-size:13px;line-height:19.5px;color:var(--t3);margin-top:12px;display:flex;gap:6px;align-items:flex-start}#wcShell .why svg{flex:none;margin-top:3px}",
      "#wcShell .cgrp{padding:16px 0;border-bottom:1px solid var(--bd)}",
      "#wcShell .cmd .box.cf{width:420px;padding:24px}#wcShell .cf h3{font-size:20px;line-height:29px;margin-bottom:12px}#wcShell .cf .cfb{margin-bottom:24px;color:var(--t2)}",
      "#wcShell .cday.red .dn{color:var(--er)}#wcShell .cday.today.red .dn{color:#fff}#wcShell .cday .dn em{font-style:normal;font-size:12px;font-weight:600;margin-left:4px}",
      "#wcShell .cday .ev.g{color:#028450}#wcShell .hint .lg{display:inline-block;width:8px;height:8px;border-radius:2px;margin:0 4px 0 8px;vertical-align:middle}#wcShell .hint .lg.bl{background:var(--bl7)}#wcShell .hint .lg.g{background:#028450}",
      "#wcShell .vw.fs{position:fixed;inset:0;z-index:25;background:var(--bg);padding:24px 32px;overflow:auto}#wcShell .fst{font-size:20px;margin-right:16px}",
      "#wcShell .form label{display:flex;flex-direction:column;gap:6px;font-size:13px;color:var(--t3);font-weight:600;margin-bottom:12px}",
      "#wcShell .form input,#wcShell .form select,#wcShell .form textarea{height:44px;border:1px solid var(--bd);border-radius:10px;padding:0 12px;font:400 15px 'Pretendard Variable',Pretendard,sans-serif;color:var(--t1);background:#fff}",
      "#wcShell .form textarea{height:auto;padding:10px 12px;resize:vertical}#wcShell .form :focus{outline:0;border-color:var(--bl);box-shadow:0 0 0 3px var(--bl1)}",
      "#wcShell .form .two{display:flex;gap:8px}#wcShell .form .two label{flex:1}#wcShell .form .tsub{margin:-4px 0 12px}",
      "#wcShell .gate{margin:auto;text-align:center}#wcShell .gate b{display:block;font-size:20px;line-height:29px;margin-bottom:8px}#wcShell .gate p{color:var(--t3);margin-bottom:24px}"
    ].join("\n");
    document.head.appendChild(s);
  }

  /* ---------- 틀 ---------- */
  function frame() {
    root.innerHTML =
      '<header class="hd"><div class="logo"><img src="' + LOGO + '" alt="WECOFFEE"></div>' +
      '<div class="crumb"></div>' +
      '<button class="search" data-act="cmd">' + ICON.search + '<span>메뉴 찾기</span><span class="kbd">Ctrl K</span></button>' +
      '<div class="hr"><button class="bell" data-act="bell" aria-label="최근 활동">' + ICON.bell + '</button>' +
      '<button class="me" data-act="me"></button></div></header>' +
      '<div class="body"><nav class="rail"></nav><aside class="side"></aside><main class="main"></main></div>';
    root.addEventListener("click", onClick);
    document.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && (e.key === "k" || e.key === "K")) { e.preventDefault(); openCmd(); }
      if (e.key === "Escape") { if ($(".cmd")) return closePops(); closePops(); if (st.q.get("res") || st.q.get("panel") || st.q.get("account")) return closeDrawer(); if (st.q.get("fs")) { setQ("fs", null); var v = $(".vw"); if (v) drawTl(v); } }
    });
    window.addEventListener("popstate", function () { readUrl(); render(); });
  }

  function render() {
    var f = findItem(st.page), d = f.d;
    document.title = "위커피 Workspace | " + f.it.t;
    $(".crumb").innerHTML = d.id === "home" ? "<b>홈</b>" : esc(d.label) + " <span>›</span> <b>" + esc(f.it.t) + "</b>";
    $(".me").innerHTML = esc(me.name || "") + ' <span class="badge bl">' + esc(me.job_label || "수습") + "</span>";
    $(".rail").innerHTML = NAV.map(function (n) {
      return '<a class="' + (n.id === d.id ? "on" : "") + (n.bottom ? " sp" : "") + '" data-go="' + n.items[0].p + '">' + esc(n.label) + "</a>";
    }).join("");
    var side = $(".side");
    if (d.id === "home") { side.style.display = "none"; }
    else {
      side.style.display = "";
      side.innerHTML = "<h4>" + esc(d.label) + "</h4>" + d.items.map(function (it) {
        return '<a class="' + (it.p === st.page ? "on" : "") + '" data-go="' + it.p + '">' + esc(it.t) + (it.need && !can(it.need) ? " " + ICON.lock : "") + "</a>";
      }).join("");
    }
    var main = $(".main"); main.scrollTop = 0;
    if (st.page === "settings/accounts") pageAccounts(main);
    else if (st.page === "ops/center/reservations") pageRes(main);
    else if (st.page === "home") pageHome(main);
    else pageEmpty(main, f.it.t);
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
    acc.list = (r1.data || []).filter(function (a) { return a.active; }); acc.perms = r2.data || [];
    drawAccounts(main);
  }
  function drawAccounts(main) {
    var edit = can("account_settings");
    var owners = {}; acc.list.forEach(function (a) { owners[a.job] = (owners[a.job] || 0) + 1; });
    var sel = st.q.get("account");
    var rows = acc.list.map(function (a, i) {
      var lockLast = FIXED[a.job] && owners[a.job] <= 1;
      var opts = JOBS.map(function (j) { return '<option value="' + j[0] + '"' + (j[0] === a.job ? " selected" : "") + ">" + j[1] + "</option>"; }).join("");
      return '<tr class="click' + (sel === a.name ? " on" : "") + '" data-acc="' + esc(a.name) + '"><td class="n">' + esc(a.name) + "</td><td>" + esc(a.email) + "</td>" +
        '<td><select class="sel" data-i="' + i + '"' + (!edit || lockLast ? " disabled" : "") + ">" + opts + "</select></td>" +
        '<td><span class="badge ok">사용 중</span></td><td>' + (a.updated_at ? fmt(a.updated_at) + " " + esc(a.updated_by || "") : "–") + "</td></tr>";
    }).join("");
    var has = {}; acc.perms.forEach(function (p) { has[p.job + ":" + p.action] = 1; });
    var mx = JOBS.map(function (j) {
      return '<tr><td class="n">' + j[1] + "</td>" + ACTIONS.map(function (a) {
        var on = FIXED[j[0]] || has[j[0] + ":" + a[0]];
        return '<td><button class="ck' + (on ? " on" : "") + '" data-perm="' + j[0] + ":" + a[0] + '"' + (!edit || FIXED[j[0]] ? " disabled" : "") + ' aria-pressed="' + (on ? "true" : "false") + '" aria-label="' + j[1] + " " + a[1] + '"></button></td>';
      }).join("") + "</tr>";
    }).join("");
    main.innerHTML =
      '<div class="ph"><h1>계정 · 직무</h1><span class="sub">운영팀 ' + acc.list.length + "명</span></div>" +
      '<div class="card"><table><tr><th style="width:160px">이름</th><th>이메일</th><th style="width:220px">직무</th><th style="width:120px">상태</th><th style="width:200px">마지막 변경</th></tr>' + rows + "</table>" +
      '<p class="note">' + (edit ? ICON.info + "대표·개발자가 1명씩만 남아 있으면 그 계정의 직무는 바꿀 수 없어요. 바꾼 내용은 바로 적용되고 최근 활동에 남아요."
        : ICON.lock + "계정 · 직무 설정은 대표·개발자만 할 수 있어요.") + "</p></div>" +
      '<p class="sec">직무별로 할 수 있는 일</p>' +
      '<div class="card"><table class="mx"><tr><th style="width:200px">직무</th>' + ACTIONS.map(function (a) { return "<th>" + a[1] + "</th>"; }).join("") + "</tr>" + mx + "</table>" +
      '<p class="note">' + ICON.lock + "대표·개발자는 전체 권한이라 바꿀 수 없어요.</p></div>";
    $$("select.sel", main).forEach(function (s) {
      s.addEventListener("click", function (e) { e.stopPropagation(); });
      s.addEventListener("change", async function () {
        var a = acc.list[+s.getAttribute("data-i")], nj = s.value; s.disabled = true;
        var r = await sb.rpc("wc_set_job", { p_email: a.email, p_job: nj });
        if (r.error) { toast(/last_owner/.test(r.error.message) ? "대표·개발자가 1명만 남아 있어 바꿀 수 없어요" : "바꾸지 못했어요. 다시 시도해 주세요"); }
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
  function md(s) { var p = String(s || "").split("-"); return p.length < 3 ? s : (+p[1]) + "월 " + (+p[2]) + "일 (" + dow(s) + ")"; }
  function tm(t) { var m = String(t || "").trim().match(/^(\d{1,2}):(\d{2})/); return m ? (+m[1]) * 60 + (+m[2]) : null; }
  function span(r) { var p = String(r.res_time || "").split("~"); return [tm(p[0]), tm(p[1])]; }
  function isCancel(r) { return String(r.status || "").indexOf("취소") > -1; }
  function shown(r) { // 화면 표시 상태 (지금 관리자 페이지와 같은 기준)
    var st = r.status || ""; if (isCancel(r)) return st;
    var e = span(r)[1]; if (e != null && r.res_date) { var p = r.res_date.split("-").map(Number), end = new Date(p[0], p[1] - 1, p[2], 0, e); if (end < new Date()) return "이용완료"; }
    return st.replace(/\s/g, "") === "이용완료" ? "이용완료" : st;
  }
  function badgeOf(st) { var c = st === "당일 취소" ? "er" : st === "예약완료" ? "bl" : st === "이용 중" ? "ok" : "mu"; return '<span class="badge ' + c + '">' + esc(st) + "</span>"; }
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
    var ok = await loadRes(false);
    if (st.page !== "ops/center/reservations") return;
    if (!ok) { main.innerHTML = '<div class="ph"><h1>예약 현황</h1></div><div class="card empty"><b>불러오지 못했어요</b>새로고침해 주세요.</div>'; return; }
    drawRes(main);
  }

  function kpis() {
    var today = ymd(new Date()), now = new Date(), nowMin = now.getHours() * 60 + now.getMinutes(), mon = today.slice(0, 7);
    var td = RS.res.filter(function (r) { return r.res_date === today && !isCancel(r) && inCenter(r); });
    var first = null, last = null, using = 0;
    td.forEach(function (r) { var s = span(r); if (s[0] != null && (first == null || s[0] < first)) first = s[0]; if (s[1] != null && (last == null || s[1] > last)) last = s[1]; if (s[0] != null && s[1] != null && s[0] <= nowMin && nowMin < s[1]) using++; });
    var hm = function (m) { return m == null ? "–" : ("0" + Math.floor(m / 60)).slice(-2) + ":" + ("0" + (m % 60)).slice(-2); };
    var cancels = cancelList(mon);
    return { today: td.length, using: using, inout: first == null ? "예약 없음" : hm(first) + " – " + hm(last), cancel: cancels.reduce(function (a, x) { return a + x.items.length; }, 0), cancels: cancels };
  }
  function cancelList(mon) {
    var map = {};
    function add(phone, name, batch, desc, reason, date) { var k = String(phone || "").replace(/\D/g, ""); if (!k) return; (map[k] = map[k] || { name: name, batch: batch, items: [] }).items.push({ date: date, desc: desc, reason: reason || "사유 미기재" }); }
    RS.res.forEach(function (r) { if (r.status === "당일 취소" && String(r.res_date || r.created_at).indexOf(mon) === 0 && inCenter(r)) add(r.phone, r.name, r.batch, (r.space_equip || "-") + " " + String(r.res_time || "").replace(/\s+/g, ""), r.cancel_reason, r.res_date); });
    RS.trnCancel.forEach(function (t) { var c = String(t.content || "").split("||").map(function (x) { return x.trim(); }); var d = c.length >= 5 ? c[0] : String(t.created_at).slice(0, 10); if (d.indexOf(mon) !== 0) return; if (c.length >= 5 && CENTER[centerKey()] !== "전체" && c[3] !== CENTER[centerKey()]) return; add(t.phone, t.name, t.batch, c.length >= 5 ? c[4] : "수업·훈련", t.cancel_reason, d); });
    return Object.keys(map).map(function (k) { return map[k]; }).sort(function (a, b) { return b.items.length - a.items.length; });
  }

  function drawRes(main) {
    var view = st.q.get("view") || "list", ck = centerKey(), k = kpis();
    var seg = function (key, val, label) { return '<button class="' + (val === (st.q.get(key) || (key === "view" ? "list" : key === "center" ? "all" : "")) ? "on" : "") + '" data-q="' + key + "=" + val + '">' + label + "</button>"; };
    var head =
      '<div class="ph"><h1>예약 현황</h1><span class="sub">' + esc(CENTER[ck] === "전체" ? "전체 센터" : CENTER[ck]) + " · " + md(ymd(new Date())) + "</span></div>" +
      '<div class="fb"><div class="seg">' + seg("center", "all", "전체") + seg("center", "mapo", "마포") + seg("center", "gwangjin", "광진") + "</div>" +
      '<div class="seg r">' + seg("view", "list", "목록") + seg("view", "calendar", "캘린더") + seg("view", "timeline", "타임라인") + "</div></div>" +
      '<div class="kpi">' +
        '<div><p>오늘 출입</p><b class="sm">' + k.inout + "</b></div>" +
        "<div><p>오늘 예약</p><b>" + k.today + "<small>건</small></b></div>" +
        "<div><p>지금 이용 중</p><b>" + k.using + "<small>명</small></b></div>" +
        '<button data-q="panel=cancels" class="kbtn"><p>이번 달 당일 취소</p><b>' + k.cancel + "<small>건</small></b></button>" +
      "</div>";
    main.innerHTML = head + '<div class="vw"></div>';
    var vw = $(".vw", main);
    if (view === "calendar") prepCal(vw); else if (view === "timeline") drawTl(vw); else drawList(vw);
    $$("[data-q]", main).forEach(function (b) { b.addEventListener("click", function () { var kv = b.getAttribute("data-q").split("="); var q = new URLSearchParams(location.search); q.set(kv[0], kv[1]); if (kv[0] !== "panel") { q.delete("p"); } history.pushState(null, "", location.pathname + "?" + q.toString()); readUrl(); render(); }); });
    renderOverlay();
  }

  function drawList(vw) {
    var qtxt = (st.q.get("q") || "").toLowerCase(), sp = st.q.get("space") || "", dt = st.q.get("date") || "", page = Math.max(1, +(st.q.get("p") || 1)), per = 20;
    var monthAgo = addDays(ymd(new Date()), -30);
    var spaces = {}; RS.res.forEach(function (r) { var s = spaceOf(r); if (s) spaces[s] = 1; });
    var rows = RS.res.filter(function (r) {
      return (r.res_date || "") >= monthAgo && inCenter(r) && (!sp || spaceOf(r) === sp) && (!dt || r.res_date === dt) &&
        (!qtxt || ((r.name || "") + " " + (r.phone || "")).toLowerCase().indexOf(qtxt) > -1);
    });
    var pages = Math.max(1, Math.ceil(rows.length / per)); if (page > pages) page = pages;
    var cur = rows.slice((page - 1) * per, page * per), sel = st.q.get("res");
    vw.innerHTML =
      '<div class="fb"><label class="inp">' + ICON.search + '<input data-f="q" placeholder="이름, 연락처" value="' + esc(st.q.get("q") || "") + '"></label>' +
      '<select class="sel" data-f="space"><option value="">전체 공간</option>' + Object.keys(spaces).sort().map(function (s) { return '<option' + (s === sp ? " selected" : "") + ">" + esc(s) + "</option>"; }).join("") + "</select>" +
      (dt ? '<button class="chip" data-clear="date">' + md(dt) + " " + ICON.x + "</button>" : "") +
      '<span class="cnt">' + rows.length + "건</span></div>" +
      '<div class="card"><table><tr><th style="width:190px">날짜 · 시간</th><th>공간</th><th>멤버</th><th>기수</th><th>로스팅할 생두</th><th style="width:120px">상태</th></tr>' +
      (cur.length ? cur.map(function (r) {
        var beans = (Array.isArray(r.plan_beans) ? r.plan_beans : []).map(function (b) { return b && (b.name || b.n || b.bean); }).filter(Boolean).join(", ");
        return '<tr class="click' + (sel === String(r.id) ? " on" : "") + '" data-res="' + esc(r.id) + '"><td class="n">' + esc(md(r.res_date)) + "<br><span class=\"tsub\">" + esc(String(r.res_time || "").replace(/\s+/g, "")) + "</span></td><td>" + esc(r.space_equip || "-") + '<br><span class="tsub">' + esc(r.center || "") + '</span></td><td class="n">' + esc(r.name || "") + "</td><td>" + esc(r.batch || "-") + "</td><td>" + (esc(beans) || "–") + "</td><td>" + badgeOf(shown(r)) + "</td></tr>";
      }).join("") : '<tr><td colspan="6" class="empty">조건에 맞는 예약이 없어요</td></tr>') + "</table>" +
      (pages > 1 ? '<div class="pg"><span>' + rows.length + "건 중 " + ((page - 1) * per + 1) + "–" + Math.min(page * per, rows.length) + '</span><div class="p">' +
        Array.from({ length: pages }, function (_, i) { return '<button class="' + (i + 1 === page ? "on" : "") + '" data-page="' + (i + 1) + '">' + (i + 1) + "</button>"; }).slice(Math.max(0, page - 5), Math.max(0, page - 5) + 10).join("") + "</div></div>" : "") +
      "</div>";
    var t; $$("[data-f]", vw).forEach(function (el) {
      el.addEventListener(el.tagName === "SELECT" ? "change" : "input", function () { clearTimeout(t); t = setTimeout(function () { var q = new URLSearchParams(location.search); var v = el.value.trim(); if (v) q.set(el.getAttribute("data-f"), v); else q.delete(el.getAttribute("data-f")); q.delete("p"); history.replaceState(null, "", location.pathname + "?" + q.toString()); readUrl(); var keep = el.tagName === "INPUT"; drawList(vw); if (keep) { var n = $('[data-f="q"]', vw); n.focus(); n.setSelectionRange(n.value.length, n.value.length); } }, el.tagName === "SELECT" ? 0 : 250); });
    });
    $$("[data-page]", vw).forEach(function (b) { b.addEventListener("click", function () { setQ("p", b.getAttribute("data-page")); drawList(vw); $(".main").scrollTop = 0; }); });
    $$("[data-clear]", vw).forEach(function (b) { b.addEventListener("click", function () { setQ(b.getAttribute("data-clear"), null); drawList(vw); }); });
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
  function drawTl(vw) {
    var day = st.q.get("date") || ymd(new Date()), today = ymd(new Date()), H0 = 6, H1 = 24, W = 64;
    var centers = CENTER[centerKey()] === "전체" ? ["마포 센터", "광진 센터"] : [CENTER[centerKey()]];
    var now = new Date(), nowMin = now.getHours() * 60 + now.getMinutes();
    var x = function (m) { return Math.max(0, (m - H0 * 60) / 60 * W); };
    var html = centers.map(function (c) {
      var rs = RS.res.filter(function (r) { return r.res_date === day && r.center === c && !isCancel(r); });
      var bl = RS.blk.filter(function (b) { return b.block_date === day && b.center === c; });
      var lanes = {}; rs.forEach(function (r) { (lanes[r.space_equip || "기타"] = lanes[r.space_equip || "기타"] || []).push(r); });
      var names = Object.keys(lanes).sort();
      var axis = ""; for (var h = H0; h <= H1; h += 1) axis += '<span style="left:' + ((h - H0) * W) + 'px">' + h + "</span>";
      var nowLine = day === today && nowMin >= H0 * 60 ? '<i class="now" style="left:' + x(nowMin) + 'px"></i>' : "";
      var blRow = bl.length ? '<div class="lane"><div class="ln">수업·훈련</div><div class="tr">' + nowLine + bl.map(function (b) { var s = tm(b.start_time), e = tm(b.end_time); if (s == null || e == null) return ""; return '<span class="bar blk" style="left:' + x(s) + "px;width:" + Math.max(24, x(e) - x(s)) + 'px">' + esc(b.reason || b.category || "") + "</span>"; }).join("") + "</div></div>" : "";
      return '<div class="card tl"><div class="tlh"><b>' + esc(c) + '</b><span class="tsub">예약 ' + rs.length + "건</span></div>" +
        '<div class="tlsc"><div class="tlin" style="width:' + (120 + (H1 - H0) * W) + 'px"><div class="axis">' + axis + "</div>" + blRow +
        (names.length ? names.map(function (n) {
          return '<div class="lane"><div class="ln">' + esc(n) + '</div><div class="tr">' + nowLine + lanes[n].map(function (r) { var s = span(r); if (s[0] == null || s[1] == null) return ""; return '<button class="bar" data-res="' + esc(r.id) + '" style="left:' + x(s[0]) + "px;width:" + Math.max(24, x(s[1]) - x(s[0])) + 'px">' + esc((r.batch ? r.batch + " " : "") + (r.name || "")) + "</button>"; }).join("") + "</div></div>";
        }).join("") : '<p class="empty" style="padding:32px">이 날짜에 예약이 없어요</p>') + "</div></div></div>";
    }).join("");
    var fs = st.q.get("fs") === "1";
    vw.classList.toggle("fs", fs);
    vw.innerHTML = '<div class="fb">' + (fs ? '<b class="fst">실시간 센터 현황</b>' : "") + '<button class="btn md weak" data-d="-1">이전 날</button><b class="ctitle">' + esc(md(day)) + '</b><button class="btn md weak" data-d="1">다음 날</button>' + (day !== today ? '<button class="btn md weak" data-d="0">오늘</button>' : "") +
      '<span class="r"></span><button class="btn md ' + (fs ? "pri" : "weak") + '" data-fs>' + (fs ? "전체 화면 닫기" : "전체 화면") + "</button></div>" + html;
    var fb = $("[data-fs]", vw); if (fb) fb.addEventListener("click", function () { setQ("fs", fs ? null : "1"); drawTl(vw); });
    $$("[data-d]", vw).forEach(function (b) { b.addEventListener("click", function () { var v = +b.getAttribute("data-d"); setQ("date", v === 0 ? null : addDays(day, v)); drawTl(vw); }); });
    $$(".bar[data-res]", vw).forEach(function (b) { b.addEventListener("click", function () { setQ("res", b.getAttribute("data-res")); }); });
    var sc = $(".tlsc", vw); if (sc && day === today) sc.scrollLeft = Math.max(0, x(nowMin) - 240);
  }

  function resDrawer() {
    var id = st.q.get("res"), panel = st.q.get("panel");
    if (panel === "cancels") {
      var cl = cancelList(ymd(new Date()).slice(0, 7));
      return { title: "이번 달 당일 취소", body: cl.length ? cl.map(function (m) { return '<div class="cgrp"><div class="who" style="margin-bottom:8px"><b style="font-size:17px">' + esc(m.name || "") + '</b><span class="badge bl">' + esc(m.batch || "-") + '</span><span class="badge er">' + m.items.length + "회</span></div>" + m.items.map(function (it) { return '<p class="tsub" style="padding:4px 0">' + esc(md(it.date)) + " · " + esc(it.desc) + "<br>사유: " + esc(it.reason) + "</p>"; }).join("") + "</div>"; }).join("") : '<p class="empty">이번 달 당일 취소가 없어요</p>', close: "panel" };
    }
    if (!id) return null;
    var r = RS.res.filter(function (x) { return String(x.id) === id; })[0]; if (!r) return null;
    var s = shown(r), canCancel = !isCancel(r) && s !== "이용완료";
    var beans = (Array.isArray(r.plan_beans) ? r.plan_beans : []).map(function (b) { return b && (b.name || b.n || b.bean); }).filter(Boolean).join(", ");
    return { title: "예약 상세", close: "res",
      body: '<div class="who"><b>' + esc(r.name || "") + '</b><span class="badge bl">' + esc(r.batch || "-") + "</span>" + badgeOf(s) + "</div>" +
        '<dl class="kv"><dt>일시</dt><dd>' + esc(md(r.res_date)) + " " + esc(String(r.res_time || "").replace(/\s+/g, "")) + "</dd><dt>센터 · 공간</dt><dd>" + esc((r.center || "") + " · " + (r.space_equip || "-")) + "</dd>" +
        "<dt>로스팅할 생두</dt><dd>" + (esc(beans) || "–") + "</dd>" + (r.purpose ? "<dt>목적</dt><dd>" + esc(r.purpose) + "</dd>" : "") +
        "<dt>연락처</dt><dd>" + esc(r.phone || "–") + "</dd><dt>예약한 시각</dt><dd>" + esc(fmt(r.created_at)) + "</dd>" + (r.cancel_reason ? "<dt>취소 사유</dt><dd>" + esc(r.cancel_reason) + "</dd>" : "") + "</dl>",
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
    confirmBox("예약 운영팀 취소", '<p><b>' + esc((r.batch ? r.batch + " " : "") + (r.name || "")) + "</b> · " + esc(md(r.res_date) + " " + String(r.res_time || "").replace(/\s+/g, "")) + "<br>" + esc((r.center || "") + " · " + (r.space_equip || "")) + "</p><p class=\"tsub\" style=\"margin-top:8px\">" + (notify ? "멤버에게 취소 알림이 가요. " : "") + "운영팀 취소는 당일 취소 횟수에 들어가지 않아요.</p>", "운영팀 취소", async function () {
      var u = await sb.from("reservations").update({ status: "운영팀 취소" }).eq("id", r.id);
      if (u.error) { toast("취소하지 못했어요. 다시 시도해 주세요"); return; }
      if (notify) { try { await sb.from("member_notifications").insert([{ member_phone: r.phone, member_name: r.name, title: "예약이 운영팀 사정으로 취소됐어요", message: r.name + "님의 " + (+r.res_date.slice(5, 7)) + "/" + (+r.res_date.slice(8)) + " " + String(r.res_time || "").replace(/\s+/g, "") + " " + (r.space_equip || "") + " 예약이 운영팀 사정으로 취소됐어요.\n\n불편을 드려 죄송해요. 다른 시간으로 다시 예약해 주세요.", related_type: "reservation_cancel", related_id: String(r.id) }]); } catch (e) {} }
      toast(notify ? "운영팀 취소로 처리하고 멤버에게 알림을 보냈어요" : "운영팀 취소로 처리했어요");
      await loadRes(true); render();
    });
  }

  /* ---------- Drawer ---------- */
  function renderOverlay() {
    var old = $(".drawer"); if (old) old.remove(); if (!root.querySelector(".body")) return;
    if (st.page === "ops/center/reservations") {
      $$("tr[data-res]").forEach(function (tr) { tr.classList.toggle("on", tr.getAttribute("data-res") === st.q.get("res")); });
      var d = resDrawer(); if (!d) return;
      var dr = document.createElement("div"); dr.className = "drawer";
      dr.innerHTML = '<div class="dh"><h3>' + esc(d.title) + '</h3><button data-act="close" aria-label="닫기">' + ICON.x + '</button></div><div class="db">' + d.body + "</div>" + (d.foot ? '<div class="df">' + d.foot + "</div>" : "");
      $(".body").appendChild(dr); return;
    }
    $$("tr[data-acc]").forEach(function (tr) { tr.classList.toggle("on", tr.getAttribute("data-acc") === st.q.get("account")); });
    var name = st.q.get("account"); if (!name || st.page !== "settings/accounts") return;
    var a = acc.list.filter(function (x) { return x.name === name; })[0]; if (!a) return;
    var has = {}; acc.perms.forEach(function (p) { if (p.job === a.job) has[p.action] = 1; });
    var list = ACTIONS.map(function (x) { var on = FIXED[a.job] || has[x[0]]; return "<dt>" + x[1] + "</dt><dd" + (on ? "" : ' style="color:#8B95A1;font-weight:400"') + ">" + (on ? "가능" : "잠금") + "</dd>"; }).join("");
    var el = document.createElement("div"); el.className = "drawer";
    el.innerHTML = '<div class="dh"><h3>계정 상세</h3><button data-act="close" aria-label="닫기">' + ICON.x + "</button></div>" +
      '<div class="db"><div class="who"><b>' + esc(a.name) + '</b><span class="badge bl">' + esc(a.job_label) + "</span></div>" +
      '<dl class="kv"><dt>이메일</dt><dd>' + esc(a.email) + "</dd><dt>마지막 변경</dt><dd>" + (a.updated_at ? fmt(a.updated_at) + " " + esc(a.updated_by || "") : "–") + "</dd>" + list + "</dl></div>";
    $(".body").appendChild(el);
  }

  function closeDrawer() { var q = new URLSearchParams(location.search), had = false; ["account", "res", "panel"].forEach(function (k) { if (q.has(k)) { q.delete(k); had = true; } }); if (!had) return; history.pushState(null, "", location.pathname + "?" + q.toString()); readUrl(); renderOverlay(); }
  /* ---------- 팝업 ---------- */
  function closePops() { $$(".pop,.cmd").forEach(function (p) { p.remove(); }); }
  async function openBell() {
    closePops();
    var pop = document.createElement("div"); pop.className = "pop"; pop.innerHTML = "<p>불러오는 중</p>"; $(".hr").appendChild(pop);
    var r = await sb.rpc("admin_activity_feed", { p_limit: 10 });
    var items = (r.data && r.data.items) || [];
    pop.innerHTML = items.length ? items.map(function (x) { return "<p>" + esc(x.title) + "<small>" + esc(x.body || "") + " · " + fmt(x.created_at) + "</small></p>"; }).join("") : "<p>최근 활동이 없어요</p>";
  }
  function openMe() {
    closePops();
    var pop = document.createElement("div"); pop.className = "pop"; pop.style.width = "220px";
    pop.innerHTML = "<p>" + esc(me.name) + "<small>" + esc(me.job_label) + "</small></p><a data-act=\"logout\">로그아웃</a>";
    $(".hr").appendChild(pop);
  }
  function openCmd() {
    closePops();
    var all = []; NAV.forEach(function (d) { d.items.forEach(function (it) { all.push({ p: it.p, t: it.t, d: d.label }); }); });
    var c = document.createElement("div"); c.className = "cmd";
    c.innerHTML = '<div class="box"><input placeholder="메뉴 이름으로 찾기" aria-label="메뉴 찾기"><div class="list"></div></div>';
    root.appendChild(c);
    var inp = $("input", c), list = $(".list", c), idx = 0, cur = [];
    function draw() {
      var k = inp.value.trim();
      cur = all.filter(function (x) { return !k || (x.t + x.d).indexOf(k) > -1; });
      idx = Math.min(idx, Math.max(cur.length - 1, 0));
      list.innerHTML = cur.length ? cur.map(function (x, i) { return '<a class="' + (i === idx ? "on" : "") + '" data-go="' + x.p + '">' + esc(x.t) + "<small>" + esc(x.d) + "</small></a>"; }).join("") : '<p class="empty" style="padding:24px">찾는 메뉴가 없어요</p>';
    }
    inp.addEventListener("input", function () { idx = 0; draw(); });
    inp.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { idx = Math.min(idx + 1, cur.length - 1); draw(); e.preventDefault(); }
      if (e.key === "ArrowUp") { idx = Math.max(idx - 1, 0); draw(); e.preventDefault(); }
      if (e.key === "Enter" && cur[idx]) { closePops(); go(cur[idx].p); }
    });
    c.addEventListener("click", function (e) { if (e.target === c) closePops(); });
    draw(); inp.focus();
  }
  function toast(msg) {
    $$(".toast").forEach(function (x) { x.remove(); });
    var t = document.createElement("div"); t.className = "toast"; t.textContent = msg; root.appendChild(t);
    setTimeout(function () { t.remove(); }, 2400);
  }

  /* ---------- 클릭 ---------- */
  async function onClick(e) {
    var g = e.target.closest("[data-go]");
    if (g) { e.preventDefault(); closePops(); go(g.getAttribute("data-go")); return; }
    var a = e.target.closest("[data-act]");
    if (a) {
      var act = a.getAttribute("data-act");
      if (act === "cmd") return openCmd();
      if (act === "bell") return $(".pop") ? closePops() : openBell();
      if (act === "me") return $(".pop") ? closePops() : openMe();
      if (act === "close") return closeDrawer();
      if (act === "rcancel") return cancelRes();
      if (act === "member") return toast("멤버 화면은 다음 순서에 옮겨요");
      if (act === "logout") { await sb.auth.signOut(); location.reload(); return; }
    }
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
