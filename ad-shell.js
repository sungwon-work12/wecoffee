/* 광고 화면을 통합 쉘 안에 바로 그려요 (iframe 없음)
   · 기반: /ad-report 페이지 임베드(성과 화면 · 로그인 · 탭 머리)와 같은 코드. 바뀐 점: 로고 주소만 쉘 로고 사용, body 배경 규칙 제거
   · 탭 · 기능 확장: Supabase 함수 ad-report-live 스크립트를 /ad-report 페이지와 똑같이 불러와요 */
(function () {
  if (window.__wcAdMount) return;
  var CSS = "\n\n#wcAd{min-height:100vh;background:#F2F4F6;color:#191F28;letter-spacing:-.02em;word-break:keep-all;font-family:'Pretendard Variable',Pretendard,-apple-system,sans-serif;-webkit-font-smoothing:antialiased}\n#wcAd *{box-sizing:border-box}\n#wcAd button,#wcAd input{font-family:inherit}\n#wcAd .wa-top{background:#fff;border-bottom:1px solid #E5E8EB}\n#wcAd .wa-top-in{max-width:1480px;margin:0 auto;padding:16px 40px;display:flex;align-items:center;justify-content:space-between;gap:12px}\n#wcAd .wa-brand{display:flex;align-items:center;gap:12px}\n#wcAd .wa-brand img{width:120px;height:auto;display:block}\n#wcAd .wa-brand span{font-size:13px;line-height:18px;letter-spacing:-.1px;font-weight:600;color:#8B95A1}\n#wcAd .wa-toplink{display:inline-flex;align-items:center;gap:4px;min-height:36px;padding:0 12px;border:1px solid #E5E8EB;border-radius:12px;font-size:13px;line-height:18px;letter-spacing:-.1px;font-weight:700;color:#4E5968;text-decoration:none;background:#fff}\n#wcAd .wa-main{max-width:1480px;margin:0 auto;padding:40px 40px 64px}\n#wcAd .wa-head{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:16px;margin-bottom:24px}\n#wcAd .wa-head h1{margin:0;font-size:24px;line-height:32px;letter-spacing:-.6px;font-weight:700}\n#wcAd .wa-head p{margin:8px 0 0;font-size:14px;line-height:20px;letter-spacing:-.2px;font-weight:600;color:#8B95A1}\n#wcAd .wa-tabs{display:flex;gap:8px}\n#wcAd .wa-tab{font-size:14px;line-height:20px;letter-spacing:-.2px;font-weight:700;padding:8px 16px;min-height:40px;border-radius:12px;border:1px solid #E5E8EB;background:#fff;color:#4E5968;cursor:pointer}\n#wcAd .wa-tab.on{border-color:#3376FB;color:#3376FB}\n#wcAd .wa-card{background:#fff;border:1px solid #E5E8EB;border-radius:16px;padding:28px 28px;margin-bottom:16px}\n#wcAd .wa-ch{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:20px}\n#wcAd .wa-ch h2{margin:0;font-size:18px;line-height:26px;letter-spacing:-.4px;font-weight:700}\n#wcAd .wa-ch span{font-size:13px;line-height:18px;letter-spacing:-.1px;font-weight:600;color:#8B95A1}\n#wcAd .wa-fn{display:flex;align-items:stretch}\n#wcAd .wa-st{flex:1;min-width:0;padding:0 20px;border-left:1px solid #F2F4F6}\n#wcAd .wa-st:first-child{border-left:0;padding-left:0}\n#wcAd .wa-st .l{font-size:14px;line-height:20px;letter-spacing:-.2px;font-weight:700;color:#8B95A1}\n#wcAd .wa-st .n{font-size:34px;font-weight:700;margin:8px 0 8px;line-height:1.2}\n#wcAd .wa-st .n.dim{color:#B0B8C1}\n#wcAd .wa-st .n small{font-size:15px;line-height:22px;letter-spacing:-.3px;font-weight:700;margin-left:2px}\n#wcAd .wa-st .d{font-size:13px;line-height:18px;letter-spacing:-.1px;font-weight:700;color:#4E5968}\n#wcAd .wa-st .d em{font-style:normal;color:#3376FB}\n#wcAd .wa-bar{height:8px;border-radius:4px;background:#F2F4F6;margin-top:16px;overflow:hidden}\n#wcAd .wa-bar i{display:block;height:100%;background:#3376FB;border-radius:4px}\n#wcAd .wa-split{display:flex;flex-wrap:wrap;gap:12px;margin-top:24px;padding-top:20px;border-top:1px solid #F2F4F6;font-size:14px;line-height:20px;letter-spacing:-.2px;font-weight:700;color:#4E5968;align-items:center}\n#wcAd .wa-split .k{color:#8B95A1;margin-right:4px}\n#wcAd .wa-split .r{margin-left:auto;color:#8B95A1}\n#wcAd .wa-pill{border:1px solid #E5E8EB;border-radius:999px;padding:8px 12px}\n#wcAd .wa-pill b{color:#191F28;margin-left:4px}\n#wcAd .wa-pill.o{border-color:#D1E7FF}#wcAd .wa-pill.o b{color:#3376FB}\n#wcAd .wa-tw{overflow-x:auto}\n#wcAd table{width:100%;min-width:980px;border-collapse:collapse;font-size:14px;line-height:20px;letter-spacing:-.2px}\n#wcAd th{text-align:right;font-size:13px;line-height:18px;letter-spacing:-.1px;color:#8B95A1;font-weight:700;padding:0 12px 12px;border-bottom:1px solid #E5E8EB;white-space:nowrap}\n#wcAd th:first-child,#wcAd td:first-child{text-align:left;padding-left:0}\n#wcAd th:last-child,#wcAd td:last-child{padding-right:0}\n#wcAd td{text-align:right;padding:16px 12px;border-bottom:1px solid #F2F4F6;font-weight:700;white-space:nowrap}\n#wcAd td:first-child{white-space:normal;max-width:460px}\n#wcAd tr:last-child td{border-bottom:0}\n#wcAd td .an{font-size:15px;line-height:22px;letter-spacing:-.3px;font-weight:700}\n#wcAd td .ap{display:block;font-size:13px;line-height:18px;letter-spacing:-.1px;color:#8B95A1;font-weight:600;margin-top:4px}\n#wcAd td.c{color:#3376FB}\n#wcAd td.g{color:#B0B8C1}\n#wcAd .wa-tag{display:inline-block;font-size:12px;line-height:16px;letter-spacing:0;font-weight:700;border-radius:6px;padding:2px 8px;border:1px solid #E5E8EB;color:#8B95A1;margin-left:8px;vertical-align:2px}\n#wcAd .wa-tag.on{border-color:#D1E7FF;color:#3376FB}\n#wcAd .wa-foot{font-size:13px;line-height:18px;letter-spacing:-.1px;color:#8B95A1;font-weight:600;margin-top:16px}\n#wcAd .wa-empty{padding:28px 0;font-size:14px;line-height:20px;letter-spacing:-.2px;font-weight:600;color:#8B95A1;text-align:center}\n#wcAd .wa-cards{display:none}\n/* 11-29: 38기부터 광고 세트로 묶은 표 · 광고로 온 신청만 센 전환 */\n#wcAd tr.ws td{padding-top:20px;padding-bottom:16px}\n#wcAd tr.ws.gap td{border-top:1px solid #E5E8EB}\n#wcAd tr.wd td{padding-top:12px;padding-bottom:12px;font-weight:600;color:#4E5968}\n#wcAd tr.wd td:first-child{padding-left:20px}\n#wcAd tr.wd td .an{font-size:14px;line-height:20px;letter-spacing:-.2px;font-weight:600;color:#4E5968}\n#wcAd .wa-note{font-size:13px;line-height:18px;letter-spacing:-.1px;color:#8B95A1;font-weight:600;margin-top:16px}\n#wcAd .wa-msg{padding:120px 20px;text-align:center;font-size:14px;line-height:20px;letter-spacing:-.2px;font-weight:600;color:#8B95A1}\n/* 로그인 (관리자 Workspace 로그인과 같은 모양) */\n#wcAd .wa-login{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px}\n#wcAd .wa-lcard{width:380px;max-width:100%;padding:48px;background:#fff;border:1px solid #E5E8EB;border-radius:16px;box-shadow:0 2px 8px rgba(0,0,0,.04);color:#333D4B;font-size:14px;line-height:20px;letter-spacing:-.2px}\n#wcAd .wa-llogo{display:flex;flex-direction:column;align-items:center;margin-bottom:32px}\n#wcAd .wa-llogo img{width:160px;height:auto}\n#wcAd .wa-llogo div{font-size:15px;line-height:22px;letter-spacing:-.3px;color:#B0B8C1;font-weight:600;margin-top:12px}\n#wcAd .wa-lcard input{width:100%;padding:12px 12px;border:1px solid #E5E8EB;border-radius:12px;font-size:13px;line-height:18px;letter-spacing:-.1px;color:#191F28;background:#fff;outline:none}\n#wcAd .wa-lcard input:focus{border-color:#3376FB;box-shadow:0 0 0 3px #EEF6FF}\n#wcAd .wa-lbtn{width:100%;height:48px;border:0;border-radius:12px;background:#3376FB;color:#fff;font-size:15px;line-height:22px;letter-spacing:-.3px;font-weight:600;cursor:pointer}\n#wcAd .wa-lbtn:disabled{opacity:.6;cursor:default}\n#wcAd .wa-lerr{margin-top:12px;font-size:13px;line-height:18px;letter-spacing:-.1px;font-weight:600;color:#F04452;text-align:center;min-height:18px}\n@media (max-width:767px){\n  #wcAd .wa-top-in{padding:12px 20px}\n  #wcAd .wa-main{padding:24px 16px 48px}\n  #wcAd .wa-head{padding:0 4px;margin-bottom:16px}\n  #wcAd .wa-head h1{font-size:24px;line-height:32px;letter-spacing:-.6px}\n  #wcAd .wa-head p{font-size:13px;line-height:18px;letter-spacing:-.1px}\n  #wcAd .wa-tabs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;width:100%}\n  #wcAd .wa-tab{padding:0;min-height:42px}\n  #wcAd .wa-card{padding:24px 20px;margin-bottom:16px}\n  #wcAd .wa-ch{margin-bottom:8px}\n  #wcAd .wa-ch h2{font-size:15px;line-height:22px;letter-spacing:-.3px}\n  #wcAd .wa-ch span{font-size:13px;line-height:18px;letter-spacing:-.1px}\n  #wcAd .wa-fn{flex-direction:column}\n  #wcAd .wa-st{padding:16px 0;border-left:0;border-top:1px solid #F2F4F6;display:grid;grid-template-columns:1fr auto;column-gap:12px;align-items:end}\n  #wcAd .wa-st:first-child{border-top:0}\n  #wcAd .wa-st .l{grid-column:1;grid-row:1;font-size:13px;line-height:18px;letter-spacing:-.1px}\n  #wcAd .wa-st .d{grid-column:1;grid-row:2;font-size:13px;line-height:18px;letter-spacing:-.1px;margin-top:4px}\n  #wcAd .wa-st .n{grid-column:2;grid-row:1/3;font-size:24px;line-height:32px;letter-spacing:-.6px;margin:0}\n  #wcAd .wa-st .n small{font-size:13px;line-height:18px;letter-spacing:-.1px}\n  #wcAd .wa-bar{grid-column:1/3;height:6px;margin-top:12px}\n  #wcAd .wa-split{flex-direction:column;align-items:flex-start;font-size:13px;line-height:18px;letter-spacing:-.1px}\n  #wcAd .wa-split .r{margin-left:0}\n  #wcAd .wa-tw{display:none}\n  #wcAd .wa-cards{display:block}\n  #wcAd .wa-ac{display:flex;flex-direction:column;gap:4px;padding:16px 0;border-top:1px solid #F2F4F6}\n  #wcAd .wa-ac:first-child{border-top:0}\n  #wcAd .wa-ac .an{font-size:14px;line-height:20px;letter-spacing:-.2px;font-weight:700}\n  #wcAd .wa-ac .ap{font-size:12px;line-height:16px;letter-spacing:0;font-weight:600;color:#8B95A1}\n  #wcAd .wa-ac .g3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:8px}\n  #wcAd .wa-ac .g3 span{display:flex;flex-direction:column;gap:2px;font-size:14px;line-height:20px;letter-spacing:-.2px;font-weight:700}\n  #wcAd .wa-ac .g3 small{font-size:12px;line-height:16px;letter-spacing:0;font-weight:700;color:#8B95A1}\n  #wcAd .wa-ac .nx{font-size:12px;line-height:16px;letter-spacing:0;font-weight:600;color:#B0B8C1}\n  #wcAd .wa-ac.sub{padding:12px 0 12px 16px}\n  #wcAd .wa-ac.sub .an{font-size:14px;line-height:20px;letter-spacing:-.2px;font-weight:700;color:#4E5968}\n  #wcAd .wa-lcard{padding:40px 28px}\n}\n";
  window.__wcAdMount = function (host, done) {
    var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
    host.innerHTML = '<div id="wcAd"><div class="wa-msg">불러오는 중</div></div>';

(function () {
  var SB_URL = 'https://dqvzowmhxorxhiqoibmk.supabase.co';
  var SB_KEY = 'sb_publishable_DSi3rGnuQhy6OtML_3ukEA_7ptfaoK-';
  var LOGO = window.__wcShellLogo || '';
  var UTM_FROM = '2026-11-24'; // 광고 링크에 utm을 붙인 날 · 이 날 이후 광고비가 나간 광고만 광고별 신청을 셈
  var root = document.getElementById('wcAd');
  var sb, D = null, SEL = null;

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function won(n) { return Math.round(n || 0).toLocaleString('ko-KR'); }
  function man(n) { if (!n) return '0원'; var m = n / 10000; return (m >= 100 ? Math.round(m).toLocaleString('ko-KR') : (Math.round(m * 10) / 10).toLocaleString('ko-KR')) + '만 원'; }
  function pct(a, b) { if (!b) return '—'; var v = a / b * 100; return (v < 10 ? Math.round(v * 100) / 100 : Math.round(v)) + '%'; }
  function ymd(d) { return d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0') + '-' + String(d.getUTCDate()).padStart(2, '0'); }
  function addDays(s, n) { var d = new Date(s + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return ymd(d); }
  function addMonths(s, n) { var d = new Date(s + 'T00:00:00Z'); d.setUTCMonth(d.getUTCMonth() + n); return ymd(d); }
  function kst(iso) { return ymd(new Date(new Date(iso).getTime() + 9 * 3600e3)); }
  function today() { return kst(new Date().toISOString()); }
  function md(s) { return (+s.slice(5, 7)) + '/' + (+s.slice(8, 10)); }
  function mdLong(s) { return (+s.slice(5, 7)) + '월 ' + (+s.slice(8, 10)) + '일'; }
  function num(b) { return parseInt(String(b).replace(/\D/g, ''), 10) || 0; }

  function boot() {
    if (window.supabase && window.supabase.createClient) return start();
    var s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
    s.onload = start;
    s.onerror = function () { root.innerHTML = '<div class="wa-msg">화면을 불러오지 못했어요. 새로고침해 주세요.</div>'; };
    document.head.appendChild(s);
  }

  async function start() {
    sb = window.supabase.createClient(SB_URL, SB_KEY);
    var r = await sb.auth.getSession();
    if (r.data && r.data.session) load(); else renderLogin();
    sb.auth.onAuthStateChange(function (ev) {
      if (ev === 'SIGNED_IN' && !D) load();
      if (ev === 'SIGNED_OUT') { D = null; renderLogin(); }
    });
  }

  function renderLogin() {
    root.innerHTML =
      '<div class="wa-login"><div class="wa-lcard">' +
      '<div class="wa-llogo"><img src="' + LOGO + '" alt="WECOFFEE"><div>Workspace</div></div>' +
      '<form id="waLogin">' +
      '<div style="margin-bottom:12px"><input type="email" id="waEmail" placeholder="관리자 이메일" aria-label="관리자 이메일" required></div>' +
      '<div style="margin-bottom:24px"><input type="password" id="waPw" placeholder="비밀번호" aria-label="비밀번호" required></div>' +
      '<button type="submit" class="wa-lbtn" id="waBtn">로그인</button>' +
      '<div class="wa-lerr" id="waErr"></div>' +
      '</form></div></div>';
    document.getElementById('waLogin').addEventListener('submit', async function (e) {
      e.preventDefault();
      var btn = document.getElementById('waBtn'), err = document.getElementById('waErr');
      btn.disabled = true; err.textContent = '';
      var res = await sb.auth.signInWithPassword({ email: document.getElementById('waEmail').value, password: document.getElementById('waPw').value });
      btn.disabled = false;
      if (res.error) err.textContent = '접근 권한이 없습니다.';
    });
  }

  async function all(table, cols, build) {
    var out = [], f = 0;
    for (;;) {
      var q = sb.from(table).select(cols).range(f, f + 999);
      if (build) q = build(q);
      var r = await q;
      if (r.error) throw r.error;
      out = out.concat(r.data || []);
      if (!r.data || r.data.length < 1000) break;
      f += 1000;
    }
    return out;
  }

  async function load() {
    root.innerHTML = '<div class="wa-msg">불러오는 중</div>';
    try {
      var cfg = await sb.from('batch_config').select('batch,start_date');
      if (cfg.error) throw cfg.error;
      var rows = (cfg.data || []).filter(function (r) { return r.batch && r.start_date; })
        .map(function (r) { return { name: r.batch, n: num(r.batch), start: String(r.start_date).slice(0, 10) }; })
        .sort(function (a, b) { return a.n - b.n; });
      var t = today();
      rows.forEach(function (b, i) {
        b.close = addDays(b.start, 14);
        var prevClose = i > 0 && rows[i - 1].n === b.n - 1 ? rows[i - 1].close : addDays(addMonths(b.start, -2), 14);
        b.from = addDays(prevClose, 1);
        b.to = b.close;
      });
      var batches = rows.filter(function (b) { return b.from <= t; }).slice(-4);
      if (!batches.length) { root.innerHTML = '<div class="wa-msg">기수 설정이 없어요. 관리자 화면에서 기수를 먼저 등록해 주세요.</div>'; return; }
      var minFrom = batches[0].from;
      var names = batches.map(function (b) { return b.name; });
      var res = await Promise.all([
        all('meta_ad_daily', 'date,ad_name,adset_name,campaign_name,spend,link_clicks,apply_start', function (q) { return q.gte('date', minFrom); }),
        all('applications', 'desired_batch,join_status,attribution', function (q) { return q.in('desired_batch', names); }),
        sb.from('meta_sync_log').select('run_at').eq('ok', true).order('id', { ascending: false }).limit(1),
      ]);
      var lastRun = res[2].data && res[2].data[0] ? res[2].data[0].run_at : null;
      D = { batches: batches.map(function (b) { return calc(b, res[0], res[1], t); }), lastRun: lastRun };
      if (!SEL || !D.batches.some(function (b) { return b.name === SEL; })) {
        var cur = D.batches.filter(function (b) { return b.from <= t && t <= b.to; })[0];
        var prev = D.batches[D.batches.length - 2];
        SEL = (cur && cur.spend > 0) || !prev ? (cur || D.batches[D.batches.length - 1]).name : prev.name;
      }
      render();
    } catch (e) {
      console.warn('[ad-report]', e);
      root.innerHTML = '<div class="wa-msg">숫자를 불러오지 못했어요. 운영팀 계정으로 로그인했는지 확인해 주세요.<br><br><button class="wa-tab" id="waOut">다시 로그인</button></div>';
      var o = document.getElementById('waOut');
      if (o) o.onclick = function () { sb.auth.signOut(); };
    }
  }

  function dec(x) { x = String(x || '').replace(/\+/g, ' '); try { x = decodeURIComponent(x); } catch (e) {} return x.trim(); }
  // 신청에 기록된 광고(캠페인 · 광고 세트 · 광고) · 마지막 방문에 광고 이름이 있으면 그것, 없으면 처음 방문
  function touch(app) {
    var a = app.attribution || {};
    var x = (a.last && (a.last.content || a.last.campaign)) ? a.last : ((a.first && (a.first.content || a.first.campaign)) ? a.first : null);
    return x ? { camp: dec(x.campaign), set: dec(x.term), ad: dec(x.content) } : null;
  }
  function adOf(app) { var x = touch(app); return x ? x.ad : ''; }

  function calc(b, ads, apps, t) {
    var inWin = ads.filter(function (r) { return r.date >= b.from && r.date <= b.to; });
    var A = apps.filter(function (r) { return r.desired_batch === b.name; });
    var js = {};
    A.forEach(function (r) { var k = r.join_status || '없음'; js[k] = (js[k] || 0) + 1; });
    var join = js['가입 완료'] || 0;
    var consult = join + (js['상담 후 미가입'] || 0);
    var order = ['가입 완료', '상담 후 미가입', '연락 후 미가입', '연락 두절', '다음 기수 희망'];
    var res = [];
    order.forEach(function (k) { if (js[k]) res.push([k === '가입 완료' ? '가입' : k, js[k]]); });
    Object.keys(js).forEach(function (k) { if (order.indexOf(k) < 0 && k !== '없음') res.push([k, js[k]]); });
    if (js['없음']) res.push(['아직 결과 없음', js['없음']]);

    var per = {};
    inWin.forEach(function (r) {
      var k = r.ad_name || '(이름 없음)';
      var x = per[k] || (per[k] = { name: k, sets: {}, camp: r.campaign_name, sp: 0, clicks: 0, d0: null, d1: null });
      if (r.adset_name && r.adset_name !== k) x.sets[r.adset_name] = 1;
      x.sp += +r.spend || 0; x.clicks += r.link_clicks || 0;
      if (+r.spend > 0) { if (!x.d0 || r.date < x.d0) x.d0 = r.date; if (!x.d1 || r.date > x.d1) x.d1 = r.date; }
    });
    var list = Object.keys(per).map(function (k) { return per[k]; }).filter(function (x) { return x.sp > 0; })
      .sort(function (p, q) { return q.sp - p.sp; });
    var yday = addDays(t, -1);
    list.forEach(function (x) {
      x.live = x.d1 >= yday;
      x.tracked = x.d1 >= UTM_FROM;
      var mine = A.filter(function (a) { return adOf(a) === x.name; });
      x.apps = mine.length;
      x.join = mine.filter(function (a) { return a.join_status === '가입 완료'; }).length;
      x.lost = mine.filter(function (a) { return a.join_status === '연락 두절'; }).length;
    });
    var spend = inWin.reduce(function (s, r) { return s + (+r.spend || 0); }, 0);
    var clicks = inWin.reduce(function (s, r) { return s + (r.link_clicks || 0); }, 0);
    var out = { name: b.name, from: b.from, to: b.to, start: b.start, spend: spend, clicks: clicks, apps: A.length, consult: consult, join: join, res: res, ads: list };
    if (b.to < UTM_FROM) return out;

    /* 11-29 · 신청에 광고가 기록되는 기수: 광고로 온 신청만 세고, 광고는 광고 세트로 묶음 */
    out.tracked = true;
    var spent = inWin.filter(function (r) { return +r.spend > 0; }).map(function (r) { return r.date; }).sort();
    out.adFrom = spent[0] || null;
    var hasStart = inWin.some(function (r) { return r.apply_start != null; });
    out.starts = hasStart ? inWin.reduce(function (s, r) { return s + (r.apply_start || 0); }, 0) : null;
    var camps = {};
    inWin.forEach(function (r) { if (+r.spend > 0 && r.campaign_name) camps[r.campaign_name] = 1; });
    var AD = A.filter(function (a) { var o = touch(a); return !!o && !!camps[o.camp]; }); // 이 기수 캠페인으로 온 신청만
    var cnt = function (L, k) { return L.filter(function (a) { return a.join_status === k; }).length; };
    out.adApps = AD.length;
    out.adJoin = cnt(AD, '가입 완료');
    out.adConsult = out.adJoin + cnt(AD, '상담 후 미가입');
    out.adPending = AD.filter(function (a) { return !a.join_status; }).length;
    var ajs = {};
    AD.forEach(function (r) { var k = r.join_status || '없음'; ajs[k] = (ajs[k] || 0) + 1; });
    out.adRes = [];
    order.forEach(function (k) { if (ajs[k]) out.adRes.push([k === '가입 완료' ? '가입' : k, ajs[k]]); });
    Object.keys(ajs).forEach(function (k) { if (order.indexOf(k) < 0 && k !== '없음') out.adRes.push([k, ajs[k]]); });
    if (ajs['없음']) out.adRes.push(['아직 결과 없음', ajs['없음']]);
    out.otherApps = A.length - AD.length;
    out.otherJoin = join - out.adJoin;

    var sets = {};
    inWin.forEach(function (r) {
      var sn = r.adset_name || '(광고 세트 이름 없음)', an = r.ad_name || '(이름 없음)';
      var S = sets[sn] || (sets[sn] = { name: sn, ads: {}, sp: 0, clicks: 0, d0: null, d1: null });
      var x = S.ads[an] || (S.ads[an] = { name: an, sp: 0, clicks: 0, d0: null, d1: null });
      [S, x].forEach(function (o) {
        o.sp += +r.spend || 0; o.clicks += r.link_clicks || 0;
        if (+r.spend > 0) { if (!o.d0 || r.date < o.d0) o.d0 = r.date; if (!o.d1 || r.date > o.d1) o.d1 = r.date; }
      });
    });
    var stat = function (o, L) {
      o.live = o.d1 >= yday;
      o.apps = L.length; o.join = cnt(L, '가입 완료'); o.lost = cnt(L, '연락 두절');
    };
    out.sets = Object.keys(sets).map(function (k) { return sets[k]; }).filter(function (S) { return S.sp > 0; })
      .sort(function (p, q) { return q.sp - p.sp; });
    out.sets.forEach(function (S) {
      stat(S, AD.filter(function (a) { return touch(a).set === S.name; }));
      S.list = Object.keys(S.ads).map(function (k) { return S.ads[k]; }).filter(function (x) { return x.sp > 0; })
        .sort(function (p, q) { return q.sp - p.sp; });
      S.list.forEach(function (x) { stat(x, AD.filter(function (a) { var o = touch(a); return o.set === S.name && o.ad === x.name; })); });
    });
    out.adCount = out.sets.reduce(function (s, S) { return s + S.list.length; }, 0);
    return out;
  }

  function render() {
    var c = D.batches.filter(function (b) { return b.name === SEL; })[0];
    var base = c.clicks;
    var w = function (n) { return base ? Math.max(n > 0 ? 1 : 0, Math.min(100, n / base * 100)) : 0; };
    var st = [
      ['광고 클릭', base ? won(base) : '—', base ? '회' : '', base ? '메타 광고 링크 클릭 수' : '집행된 광고 없음', '', base ? 100 : 0, false],
      ['신청 시작', '—', '', '집계 준비 중', '', 0, true],
      ['신청 완료', won(c.apps), '명', base ? '클릭 대비 ' : '광고 외 경로 포함', base ? pct(c.apps, base) : '', w(c.apps), false],
      ['상담', won(c.consult), '명', '신청 대비 ', pct(c.consult, c.apps), w(c.consult), false],
      ['가입', won(c.join), '명', '상담 대비 ', pct(c.join, c.consult), w(c.join), false],
    ];
    if (c.tracked) {
      var aw = function (n) { return base ? Math.max(n > 0 ? 1 : 0, Math.min(100, n / base * 100)) : 0; };
      st = [
        ['광고 클릭', base ? won(base) : '—', base ? '회' : '', base ? '메타 광고 링크 클릭 수' : '집행한 광고가 없어요', '', base ? 100 : 0, false],
        c.starts == null
          ? ['신청 시작', '—', '', '집계를 준비하고 있어요', '', 0, true]
          : ['신청 시작', won(c.starts), '명', base ? '클릭 대비 ' : '신청서 첫 칸을 입력한 사람이에요', base ? pct(c.starts, base) : '', aw(c.starts), false],
        ['신청 완료', won(c.adApps), '명', base ? '클릭 대비 ' : '광고로 온 신청이에요', base ? pct(c.adApps, base) : '', aw(c.adApps), false],
        ['상담', won(c.adConsult), '명', c.adConsult ? '신청 대비 ' : (c.adApps && c.adPending === c.adApps ? '신청한 ' + c.adApps + '명 모두 상담 전이에요' : '아직 상담한 사람이 없어요'), c.adConsult ? pct(c.adConsult, c.adApps) : '', aw(c.adConsult), false],
        ['가입', won(c.adJoin), '명', c.adJoin ? '상담 대비 ' : '아직 없어요', c.adJoin ? pct(c.adJoin, c.adConsult) : '', aw(c.adJoin), false],
      ];
    }
    var updated = D.lastRun ? (function () { var k = new Date(new Date(D.lastRun).getTime() + 9 * 3600e3); return (k.getUTCMonth() + 1) + '/' + k.getUTCDate() + ' ' + String(k.getUTCHours()).padStart(2, '0') + ':' + String(k.getUTCMinutes()).padStart(2, '0'); })() : '—';

    var h = '';
    h += '<div class="wa-top"><div class="wa-top-in"><div class="wa-brand"><img src="' + LOGO + '" alt="WECOFFEE"><span>Workspace</span></div>' +
      '<a class="wa-toplink" href="/operation">관리자 화면<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4E5968" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></a></div></div>';
    h += '<div class="wa-main">';
    h += '<div class="wa-head"><div><h1>광고 성과 · ' + esc(c.name) + '</h1><p>모집 기간 ' + mdLong(c.from) + ' ~ ' + mdLong(c.to) + ' · 광고비 매일 06:10 자동 갱신 · 마지막 갱신 ' + updated + '</p></div>' +
      '<div class="wa-tabs" role="group" aria-label="기수 선택">' + D.batches.map(function (b) {
        return '<button type="button" class="wa-tab' + (b.name === SEL ? ' on' : '') + '" data-b="' + esc(b.name) + '" aria-pressed="' + (b.name === SEL) + '">' + esc(b.name) + '</button>';
      }).join('') + '</div></div>';

    var sub = '광고비 ' + man(c.spend) + ' · 가입 1명당 ' + (c.spend && c.join ? man(c.spend / c.join) : '—');
    if (c.tracked) sub = !c.adFrom ? '이 모집 기간에 집행한 광고가 아직 없어요.' : mdLong(c.adFrom) + '부터 광고비 ' + man(c.spend) + '을 썼어요. ' +
      (c.adJoin ? '광고로 가입한 사람은 ' + c.adJoin + '명이고, 1명당 ' + man(c.spend / c.adJoin) + '이 들었어요.' : '광고로 가입한 사람은 아직 없어요.');
    h += '<div class="wa-card"><div class="wa-ch"><h2>단계별 전환</h2><span>' + sub + '</span></div><div class="wa-fn">';
    st.forEach(function (s) {
      h += '<div class="wa-st"><div class="l">' + s[0] + '</div><div class="n' + (s[6] ? ' dim' : '') + '">' + s[1] + '<small>' + s[2] + '</small></div>' +
        '<div class="d">' + s[3] + '<em>' + s[4] + '</em></div><div class="wa-bar"><i style="width:' + s[5] + '%"></i></div></div>';
    });
    var rs = c.tracked ? c.adRes : c.res;
    h += '</div><div class="wa-split"><span class="k">신청 결과</span>' + rs.map(function (r) {
      return '<span class="wa-pill' + (r[0] === '가입' ? ' o' : '') + '">' + esc(r[0]) + '<b>' + r[1] + '명</b></span>';
    }).join('') + (rs.length ? '' : '<span>아직 신청이 없어요</span>') +
      '<span class="r">' + (c.tracked ? '광고로 온 신청 ' + c.adApps + '명 기준이에요.' : '가입 · 상담 신청 관리 기준') + '</span></div>';
    if (c.tracked) h += '<div class="wa-note">' + (c.adFrom ? '광고를 켠 ' + mdLong(c.adFrom) + '부터, ' : '') + esc(c.name) + ' 광고 이름이 기록된 신청만 셌어요.<br>' +
      esc(c.name) + ' 신청은 모두 ' + c.apps + '명이에요. ' + esc(c.name) + ' 광고로 오지 않은 ' + c.otherApps + '명' + (c.otherJoin ? '(가입 ' + c.otherJoin + '명)' : '') + '은 위 숫자에 넣지 않았어요.</div>';
    h += '</div>';

    if (c.tracked) { h += setsCard(c); h += '</div>'; root.innerHTML = h; bindTabs(); return; }
    var top = c.ads.slice(0, 8);
    h += '<div class="wa-card"><div class="wa-ch"><h2>광고별 성과</h2><span>' + (c.ads.length ? '광고비 순 · ' + c.ads.length + '개' + (c.ads.length > top.length ? ' 중 상위 ' + top.length + '개' : '') : '집행된 광고 없음') + '</span></div>';
    if (!top.length) {
      h += '<div class="wa-empty">이 모집 기간에 집행된 광고가 없어요. 광고를 켜면 다음 날 06:10부터 반영돼요.</div>';
    } else {
      var meta = function (x) { var sets = Object.keys(x.sets); return esc((sets.length ? sets.join(' / ') + ' · ' : '') + md(x.d0) + ' ~ ' + (x.live ? '' : md(x.d1))); };
      var tag = function (x) { return '<span class="wa-tag' + (x.live ? ' on' : '') + '">' + (x.live ? '집행 중' : '꺼짐') + '</span>'; };
      var cell = function (x, v, cls) { return x.tracked ? '<td' + (cls ? ' class="' + cls + '"' : '') + '>' + v + '</td>' : '<td class="g">—</td>'; };
      h += '<div class="wa-tw"><table><thead><tr><th>광고</th><th>광고비</th><th>클릭</th><th>클릭당 비용</th><th>신청 완료</th><th>가입</th><th>연락 두절</th><th>가입 1명당 광고비</th></tr></thead><tbody>';
      top.forEach(function (x) {
        h += '<tr><td><span class="an">' + esc(x.name) + tag(x) + '</span><span class="ap">' + meta(x) + '</span></td>' +
          '<td>' + man(x.sp) + '</td><td>' + won(x.clicks) + '</td><td>' + (x.clicks ? won(x.sp / x.clicks) + '원' : '—') + '</td>' +
          cell(x, x.apps) + cell(x, x.join, 'c') + cell(x, x.lost) +
          (x.tracked ? '<td>' + (x.join ? man(x.sp / x.join) : '—') + '</td>' : '<td class="g">—</td>') + '</tr>';
      });
      h += '</tbody></table></div><div class="wa-cards">';
      top.forEach(function (x) {
        h += '<div class="wa-ac"><span class="an">' + esc(x.name) + tag(x) + '</span><span class="ap">' + meta(x) + '</span>' +
          '<div class="g3"><span><small>광고비</small>' + man(x.sp) + '</span><span><small>클릭</small>' + won(x.clicks) + '회</span><span><small>클릭당 비용</small>' + (x.clicks ? won(x.sp / x.clicks) + '원' : '—') + '</span></div>' +
          (x.tracked ? '<span class="ap">신청 ' + x.apps + ' · 가입 ' + x.join + ' · 연락 두절 ' + x.lost + '</span>' : '<span class="nx">신청 · 가입: utm 적용 이전 광고라 집계 없음</span>') + '</div>';
      });
      h += '</div>';
    }
    h += '<div class="wa-foot">클릭: 메타 광고 링크 클릭 수 · 신청 완료 · 가입 · 연락 두절: 신청서 희망 기수와 가입 · 상담 신청 관리 결과 기준<br>광고별 신청 · 가입: 11월 24일 utm 적용 이후 신청부터 집계 · 이전 광고는 —</div></div>';
    h += '</div>';
    root.innerHTML = h;
    bindTabs();
  }
  function bindTabs() {
    Array.prototype.forEach.call(root.querySelectorAll('.wa-tab[data-b]'), function (el) {
      el.addEventListener('click', function () { SEL = el.getAttribute('data-b'); render(); });
    });
  }

  /* 11-29 · 광고별 성과를 광고 세트로 묶어서 · 같은 이름의 광고도 세트마다 따로 */
  function setsCard(c) {
    var h = '<div class="wa-card"><div class="wa-ch"><h2>광고별 성과</h2><span>' +
      (c.sets.length ? '광고 세트 ' + c.sets.length + '개, 광고 ' + c.adCount + '개를 광고비가 많은 순서로 보여요.' : '집행한 광고가 없어요.') + '</span></div>';
    if (!c.sets.length) return h + '<div class="wa-empty">이 모집 기간에 집행한 광고가 없어요. 광고를 켜면 다음 날 06:10부터 반영돼요.</div></div>';
    var tag = function (x) { return '<span class="wa-tag' + (x.live ? ' on' : '') + '">' + (x.live ? '집행 중' : '꺼짐') + '</span>'; };
    var range = function (x) { return md(x.d0) + ' ~ ' + (x.live ? '' : md(x.d1)); };
    var cells = function (x) {
      return '<td>' + man(x.sp) + '</td><td>' + won(x.clicks) + '</td><td>' + (x.clicks ? won(x.sp / x.clicks) + '원' : '—') + '</td>' +
        '<td>' + x.apps + '</td><td>' + x.join + '</td><td>' + x.lost + '</td><td class="g">' + (x.join ? man(x.sp / x.join) : '—') + '</td>';
    };
    h += '<div class="wa-tw"><table><thead><tr><th>광고 세트 · 광고</th><th>광고비</th><th>클릭</th><th>클릭당 비용</th><th>신청 완료</th><th>가입</th><th>연락 두절</th><th>가입 1명당 광고비</th></tr></thead><tbody>';
    c.sets.forEach(function (S, i) {
      h += '<tr class="ws' + (i ? ' gap' : '') + '"><td><span class="an">' + esc(S.name) + tag(S) + '</span><span class="ap">광고 ' + S.list.length + '개 · ' + range(S) + '</span></td>' + cells(S) + '</tr>';
      S.list.forEach(function (x) { h += '<tr class="wd"><td><span class="an">' + esc(x.name) + '</span></td>' + cells(x) + '</tr>'; });
    });
    h += '</tbody></table></div><div class="wa-cards">';
    c.sets.forEach(function (S) {
      h += '<div class="wa-ac"><span class="an">' + esc(S.name) + tag(S) + '</span><span class="ap">광고 ' + S.list.length + '개 · ' + range(S) + '</span>' +
        '<div class="g3"><span><small>광고비</small>' + man(S.sp) + '</span><span><small>클릭</small>' + won(S.clicks) + '회</span><span><small>클릭당 비용</small>' + (S.clicks ? won(S.sp / S.clicks) + '원' : '—') + '</span></div>' +
        '<span class="ap">신청 ' + S.apps + ' · 가입 ' + S.join + ' · 연락 두절 ' + S.lost + '</span></div>';
      S.list.forEach(function (x) {
        h += '<div class="wa-ac sub"><span class="an">' + esc(x.name) + '</span><span class="ap">광고비 ' + man(x.sp) + ' · 클릭 ' + won(x.clicks) + '회 · 신청 ' + x.apps + ' · 가입 ' + x.join + '</span></div>';
      });
    });
    h += '</div><div class="wa-foot">같은 이름의 광고도 광고 세트마다 따로 보여요. 클릭은 메타 광고 링크 클릭 수예요.<br>신청 완료 · 가입 · 연락 두절은 신청에 기록된 광고 세트와 광고 이름이 둘 다 같은 것만 세요.</div></div>';
    return h;
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

    var s = document.createElement("script"); s.src = "https://dqvzowmhxorxhiqoibmk.supabase.co/functions/v1/ad-report-live"; s.onload = function () { done && done(true); }; s.onerror = function () { done && done(false); }; document.body.appendChild(s);
  };
})();
