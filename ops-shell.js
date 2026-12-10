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
      "#wcShell .drawer{position:absolute;top:0;right:0;bottom:0;width:440px;background:#fff;border-left:1px solid var(--bd);box-shadow:-12px 0 32px rgba(25,31,40,.08);display:flex;flex-direction:column;z-index:5}",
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
      if (e.key === "Escape") { closePops(); if (st.q.get("account")) setQ("account", null); }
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

  /* ---------- Drawer ---------- */
  function renderOverlay() {
    var old = $(".drawer"); if (old) old.remove(); if (!root.querySelector(".body")) return;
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
      if (act === "close") return setQ("account", null);
      if (act === "logout") { await sb.auth.signOut(); location.reload(); return; }
    }
    var tr = e.target.closest("tr[data-acc]");
    if (tr) { setQ("account", tr.getAttribute("data-acc")); return; }
    if (!e.target.closest(".pop")) closePops();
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
