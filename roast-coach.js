/* ═══════════════════════════════════════════════════════════
   WeCoffee · 로스팅 코칭 (테스트 페이지 /test13 · 12-10)
   · 교육 매니저가 멤버 로스팅 프로파일을 보고 다음 로스팅 목표(목표 지점 5개)와 구간별 조작을 정해 저장
   · 목표 곡선 = 이번 곡선을 목표 지점(투입·터닝·옐로·1차 크랙·배출)에 맞게 시간축을 당기고 늘린 것
   · 데이터: member_roasts(수집된 기록 · 예약 시간·기수&이름·생두가 모두 맞는 것만) · roast_coaching(코칭)
   · 관리자 로그인(관리자 페이지와 같은 세션)이 있어야 열림. 멤버 화면에는 아직 연결 안 함 (미리보기만)
   ═══════════════════════════════════════════════════════════ */
(function () {
  "use strict";
  if (window.__wcCoach) return; window.__wcCoach = 1;
  var SB_URL = "https://dqvzowmhxorxhiqoibmk.supabase.co", SB_KEY = "sb_publishable_DSi3rGnuQhy6OtML_3ukEA_7ptfaoK-";
  var sb = null;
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
    return (d.getMonth() + 1) + "월 " + d.getDate() + "일 (" + DOW[d.getDay()] + ")" + (withTime ? " " + p2(d.getHours()) + ":" + p2(d.getMinutes()) : "");
  }
  function shortDate(iso) { var d = new Date(iso); return isNaN(d) ? "" : (d.getMonth() + 1) + "월 " + d.getDate() + "일"; }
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
      "#topAdBanner{display:none!important}",
      "body{background:#f2f4f6!important;margin:0}",
      "#wcCoach{--p:#3376FB;--pl:#EEF6FF;--t1:#191f28;--t2:#4e5968;--t3:#8b95a1;--t4:#b0b8c1;--bd:#e5e8eb;--bd2:#f2f4f6;font-family:'Pretendard Variable',Pretendard,-apple-system,sans-serif;color:var(--t1);padding:28px;-webkit-font-smoothing:antialiased}",
      "#wcCoach *{box-sizing:border-box}",
      "#wcCoach .co-pc{max-width:1680px;margin:0 auto;background:#fff;border:1px solid var(--bd);border-radius:20px;overflow:hidden}",
      "#wcCoach .co-top{display:flex;align-items:center;gap:10px;padding:22px 28px;border-bottom:1px solid var(--bd2)}",
      "#wcCoach .co-top h1{font-size:20px;font-weight:700;margin:0;letter-spacing:-.4px}",
      "#wcCoach .co-tag{font-size:12px;font-weight:700;color:var(--p);border:1px solid #D1E7FF;border-radius:6px;padding:3px 7px}",
      "#wcCoach .co-wrap{display:flex;align-items:stretch}",
      "#wcCoach .co-side{width:300px;flex-shrink:0;border-right:1px solid var(--bd2);padding:20px 16px;min-height:calc(100vh - 140px)}",
      "#wcCoach .co-chips{display:flex;gap:6px;margin-bottom:16px}",
      "#wcCoach .co-chip{border:1.5px solid var(--bd);border-radius:99px;padding:8px 12px;font-size:13px;font-weight:700;color:var(--t2);background:#fff;cursor:pointer;font-family:inherit}",
      "#wcCoach .co-chip.on{border-color:var(--p);color:var(--p);background:var(--pl)}",
      "#wcCoach .co-it{border:1px solid var(--bd);border-radius:12px;padding:14px;margin-bottom:8px;cursor:pointer;background:#fff}",
      "#wcCoach .co-it.on{border-color:var(--p);box-shadow:0 0 0 3px rgba(51,118,251,.10)}",
      "#wcCoach .co-it .n{display:flex;justify-content:space-between;align-items:center;font-size:14px;font-weight:700}",
      "#wcCoach .co-it .b{font-size:13px;color:var(--t2);font-weight:600;margin-top:4px;word-break:keep-all}",
      "#wcCoach .co-it .s{font-size:12px;color:var(--t3);margin-top:3px}",
      "#wcCoach .co-st{font-size:11.5px;font-weight:700;border-radius:6px;padding:2px 6px;white-space:nowrap}",
      "#wcCoach .co-st.w{color:#e8590c;border:1px solid #ffd8a8}#wcCoach .co-st.d{color:var(--t3);border:1px solid var(--bd)}#wcCoach .co-st.s{color:var(--p);border:1px solid #D1E7FF}",
      "#wcCoach .co-empty{font-size:13.5px;color:var(--t3);text-align:center;padding:40px 0;line-height:1.6}",
      "#wcCoach .co-main{flex:1;min-width:0;padding:24px 28px 28px}",
      "#wcCoach .co-h2{font-size:19px;font-weight:700;letter-spacing:-.4px}",
      "#wcCoach .co-meta{font-size:13px;color:var(--t3);margin-top:6px;font-weight:500;line-height:1.5}",
      "#wcCoach .co-warn{font-size:12.5px;color:#e8590c;margin-top:6px;font-weight:600}",
      "#wcCoach .co-lg{display:flex;gap:14px;font-size:12.5px;font-weight:600;color:var(--t2);justify-content:flex-end;margin-top:18px;flex-wrap:wrap}",
      "#wcCoach .co-lg i{display:inline-block;width:16px;height:0;border-top:2.5px solid;vertical-align:middle;margin-right:5px}",
      "#wcCoach .co-chart svg{display:block;user-select:none;-webkit-user-select:none}",
      "#wcCoach .co-sh{display:flex;justify-content:space-between;align-items:center;margin:26px 0 10px;gap:12px}",
      "#wcCoach .co-sh b{font-size:16px;font-weight:700}",
      "#wcCoach .co-sh span{font-size:12.5px;color:var(--t3);font-weight:600}",
      "#wcCoach .co-sel{border:1px solid var(--bd);border-radius:10px;padding:8px 10px;font-size:13px;font-weight:600;color:var(--t1);font-family:inherit;background:#fff;max-width:420px}",
      "#wcCoach .co-tp{display:grid;grid-template-columns:repeat(5,1fr);gap:10px}",
      "#wcCoach .co-f .l{font-size:12.5px;color:var(--t3);font-weight:600;margin-bottom:6px}",
      "#wcCoach .co-in{width:100%;border:1px solid var(--bd);border-radius:12px;height:46px;padding:0 14px;font-size:16px;font-weight:700;color:var(--t1);font-family:inherit;outline:none;background:#fff}",
      "#wcCoach .co-in:focus{border-color:var(--p);box-shadow:0 0 0 3px rgba(51,118,251,.12)}",
      "#wcCoach .co-in.bad{border-color:#f04452}",
      "#wcCoach .co-f .now{font-size:12px;color:var(--t3);margin-top:6px;font-weight:600}",
      "#wcCoach .co-err{font-size:12.5px;color:#f04452;font-weight:600;margin-top:8px}",
      "#wcCoach .co-c{display:flex;gap:12px;border:1px solid var(--bd);border-radius:12px;padding:14px;margin-bottom:8px;background:#fff}",
      "#wcCoach .co-pin{width:24px;height:24px;border-radius:50%;background:var(--p);color:#fff;font-size:12.5px;font-weight:700;display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:2px}",
      "#wcCoach .co-c .bd{flex:1;min-width:0}",
      "#wcCoach .co-c .rg{display:flex;align-items:center;gap:6px;font-size:12.5px;font-weight:700;color:var(--p)}",
      "#wcCoach .co-c .rg input{width:64px;height:30px;border:1px solid var(--bd);border-radius:8px;padding:0 8px;font-size:13px;font-weight:700;color:var(--p);font-family:inherit;outline:none}",
      "#wcCoach .co-c .rg input:focus{border-color:var(--p)}",
      "#wcCoach .co-c .ph{color:var(--t3);font-weight:600}",
      "#wcCoach .co-c .tx{width:100%;margin-top:8px;border:1px solid var(--bd);border-radius:10px;height:40px;padding:0 12px;font-size:14px;font-weight:600;color:var(--t1);font-family:inherit;outline:none}",
      "#wcCoach .co-c .why{width:100%;margin-top:6px;border:1px solid var(--bd);border-radius:10px;height:36px;padding:0 12px;font-size:13px;font-weight:500;color:var(--t2);font-family:inherit;outline:none}",
      "#wcCoach .co-c .tx:focus,#wcCoach .co-c .why:focus{border-color:var(--p)}",
      "#wcCoach .co-c .del{border:none;background:none;font-size:13px;font-weight:600;color:var(--t3);cursor:pointer;font-family:inherit;padding:4px 6px;align-self:flex-start}",
      "#wcCoach .co-adds{display:flex;gap:8px}",
      "#wcCoach .co-add{flex:1;border:1.5px dashed var(--bd);border-radius:12px;padding:13px;text-align:center;font-size:13.5px;font-weight:700;color:var(--t3);cursor:pointer;background:#fff;font-family:inherit}",
      "#wcCoach .co-note{width:100%;border:1px solid var(--bd);border-radius:12px;padding:12px 14px;font-size:14px;font-weight:500;color:var(--t1);font-family:inherit;outline:none;min-height:70px;resize:vertical;margin-top:4px}",
      "#wcCoach .co-note:focus{border-color:var(--p)}",
      "#wcCoach .co-foot{display:flex;justify-content:space-between;align-items:center;margin-top:18px;gap:12px}",
      "#wcCoach .co-foot .n{font-size:12.5px;color:var(--t3);font-weight:600}",
      "#wcCoach .co-btns{display:flex;gap:8px}",
      "#wcCoach .co-btn{height:46px;padding:0 20px;border-radius:12px;font-size:15px;font-weight:700;display:flex;align-items:center;cursor:pointer;font-family:inherit;border:none}",
      "#wcCoach .co-btn.p{background:var(--p);color:#fff}#wcCoach .co-btn.g{background:#fff;border:1px solid var(--bd);color:var(--t2)}",
      "#wcCoach .co-btn:disabled{opacity:.4;cursor:default}",
      "#wcCoach .co-pv{width:400px;flex-shrink:0;border-left:1px solid var(--bd2);padding:24px 24px 28px}",
      "#wcCoach .co-pv .cap{font-size:13px;font-weight:700;color:var(--p);margin-bottom:12px}",
      "#wcCoach .co-pv .cap2{font-size:12.5px;color:var(--t3);font-weight:600;margin:-6px 0 12px;line-height:1.5}",
      "#wcCoach .mo-card{border:1px solid var(--bd);border-radius:16px;padding:20px;background:#fff}",
      "#wcCoach .mo-badge{display:inline-block;padding:4px 8px;border-radius:6px;font-size:12px;font-weight:700;background:var(--p);color:#fff}",
      "#wcCoach .mo-t{font-size:16px;font-weight:700;margin-top:8px}",
      "#wcCoach .mo-s{font-size:14px;color:var(--t3);font-weight:500;margin-top:4px}",
      "#wcCoach .mo-d{font-size:14px;color:#666;font-weight:500;margin-top:4px}",
      "#wcCoach .mo-goal{margin-top:18px;padding-top:18px;border-top:1px solid var(--bd2)}",
      "#wcCoach .mo-gt{font-size:16px;font-weight:700;letter-spacing:-.3px}",
      "#wcCoach .mo-gd{font-size:13px;color:#6b7684;margin-top:4px;line-height:1.5}",
      "#wcCoach .mo-gp{margin-top:12px}",
      "#wcCoach .mo-gp div{display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--bd2);font-size:14px;font-weight:600;color:var(--t2)}",
      "#wcCoach .mo-gp b{color:var(--t1);font-weight:700}",
      "#wcCoach .mo-gp em{font-style:normal;font-size:12px;color:var(--t4);font-weight:600;margin-left:6px}",
      "#wcCoach .mo-sp{display:flex;gap:10px;padding:10px 0}",
      "#wcCoach .mo-sp .tm{width:86px;flex-shrink:0;font-size:13px;font-weight:700;color:var(--p)}",
      "#wcCoach .mo-sp .tx{font-size:14px;line-height:1.5;font-weight:500;word-break:keep-all}",
      "#wcCoach .mo-nt{font-size:13.5px;color:var(--t2);line-height:1.6;margin-top:10px;word-break:keep-all;white-space:pre-wrap}",
      "#wcCoach .co-gate{max-width:420px;margin:120px auto;background:#fff;border:1px solid var(--bd);border-radius:20px;padding:32px;text-align:center}",
      "#wcCoach .co-gate b{display:block;font-size:18px;font-weight:700}",
      "#wcCoach .co-gate p{font-size:14px;color:var(--t2);line-height:1.6;margin:10px 0 20px}",
      "#wcCoach .co-gate a{display:inline-flex;height:46px;padding:0 20px;border-radius:12px;background:var(--p);color:#fff;font-weight:700;font-size:15px;align-items:center;text-decoration:none}",
      "#wcCoToast{position:fixed;left:50%;bottom:32px;transform:translate(-50%,20px);background:#191f28;color:#fff;font-size:14px;font-weight:600;padding:12px 18px;border-radius:12px;opacity:0;transition:.2s;z-index:99999;pointer-events:none;font-family:'Pretendard Variable',Pretendard,sans-serif}",
      "#wcCoToast.on{opacity:1;transform:translate(-50%,0)}",
      "@media (max-width:1400px){#wcCoach .co-wrap{flex-wrap:wrap}#wcCoach .co-pv{width:100%;border-left:0;border-top:1px solid var(--bd2)}#wcCoach .co-pv .mo-card{max-width:390px}}"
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
    var tgt = F ? targetCurve(r, P0, F.targets) : null;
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
  function memLabel(r) { var m = S.mem[r.member_id]; return m ? m.name + " · " + (m.batch || "") : "멤버"; }
  function equipLabel(r) { return String(r.center || "").replace(" 센터", "") + " " + (r.equip || ""); }
  function statusOf(r) { var c = S.coach[r.id]; return c ? c.status : "todo"; }

  /* ── 화면: 목록 ── */
  function renderSide() {
    var cnt = { todo: 0, draft: 0, sent: 0 }; S.roasts.forEach(function (r) { cnt[statusOf(r)]++; });
    var list = S.roasts.filter(function (r) { var s = statusOf(r); return S.filter === "all" || (S.sel && S.sel.id === r.id) || (S.filter === "todo" ? s !== "sent" : s === "sent"); });   // 고른 기록은 보낸 뒤에도 목록에 남김
    var h = '<div class="co-chips">' +
      '<button class="co-chip' + (S.filter === "todo" ? " on" : "") + '" data-flt="todo">코칭 전 ' + (cnt.todo + cnt.draft) + "</button>" +
      '<button class="co-chip' + (S.filter === "sent" ? " on" : "") + '" data-flt="sent">코칭 완료 ' + cnt.sent + "</button>" +
      '<button class="co-chip' + (S.filter === "all" ? " on" : "") + '" data-flt="all">전체</button></div>';
    if (!list.length) h += '<div class="co-empty">' + (S.filter === "sent" ? "보낸 코칭이 없어요" : "코칭할 로스팅 프로파일이 없어요") + "</div>";
    h += list.map(function (r) {
      var s = statusOf(r), P = points(r);
      var badge = s === "sent" ? '<span class="co-st s">코칭 완료</span>' : s === "draft" ? '<span class="co-st d">임시 저장</span>' : '<span class="co-st w">코칭 전</span>';
      return '<div class="co-it' + (S.sel && S.sel.id === r.id ? " on" : "") + '" data-rid="' + esc(r.id) + '"><div class="n">' + esc(memLabel(r)) + " " + badge + '</div><div class="b">' + esc(r.bean || r.title || "생두 정보 없음") + '</div><div class="s">' + esc(shortDate(r.roasted_at) + " · " + equipLabel(r) + " · " + mmss(P.drop_s)) + "</div></div>";
    }).join("");
    $("coSide").innerHTML = h;
  }

  /* ── 화면: 상세 ── */
  function blankForm(r) {
    var c = S.coach[r.id], P = points(r);
    if (c) return { targets: Object.assign({}, c.targets || {}), steps: JSON.parse(JSON.stringify(c.steps || [])), note: c.note || "", ref: c.ref_roast_id || "", status: c.status };
    return { targets: { charge_temp: P.charge_temp != null ? Math.round(P.charge_temp * 10) / 10 : null, yellow_s: P.yellow_s != null ? Math.round(P.yellow_s) : null, fc_s: P.fc_s != null ? Math.round(P.fc_s) : null, drop_s: P.drop_s != null ? Math.round(P.drop_s) : null, drop_temp: P.drop_temp != null ? Math.round(P.drop_temp * 10) / 10 : null }, steps: [], note: "", ref: "", status: "todo" };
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
    return S.roasts.filter(function (x) { return x.id !== r.id; }).map(function (x) { return { x: x, s: score(x) }; })
      .sort(function (a, b) { return b.s - a.s || new Date(b.x.roasted_at) - new Date(a.x.roasted_at); }).slice(0, 40).map(function (o) { return o.x; });
  }
  function renderMain() {
    var r = S.sel, box = $("coMain");
    if (!r) { box.innerHTML = '<div class="co-empty" style="padding:120px 0">왼쪽에서 로스팅 프로파일을 골라 주세요</div>'; $("coPv").innerHTML = ""; return; }
    var P = points(r), F = S.f, T = F.targets, bad = validate(T);
    var h = '<div class="co-h2">' + esc(r.bean || r.title || "생두 정보 없음") + "</div>" +
      '<div class="co-meta">' + esc([memLabel(r), kDate(r.roasted_at, true), (r.center || "") + " " + (r.equip || ""), r.charge_g ? "투입 " + Math.round(r.charge_g).toLocaleString() + "g" + (r.drop_g ? " → 배출 " + Math.round(r.drop_g).toLocaleString() + "g (감량 " + ((1 - r.drop_g / r.charge_g) * 100).toFixed(1) + "%)" : "") : ""].filter(Boolean).join(" · ")) + "</div>" +
      (r.source === "boost" ? '<div class="co-warn">S7X의 원두 온도는 표면(IR) 온도라 이지스터 기록과 숫자를 그대로 비교하면 안 돼요</div>' : "") +
      '<div class="co-lg"><span><i style="border-color:#3376FB"></i>이번 원두 온도</span><span><i style="border-color:#4e5968"></i>드럼 온도</span><span><i style="border-color:#32B06A"></i>RoR</span><span><i style="border-color:#F59F00;border-top-style:dashed"></i>목표 원두 온도</span></div>' +
      '<div class="co-chart" id="coChart"></div>' +
      '<div class="co-sh"><b>1. 목표 지점</b><select class="co-sel" id="coRef"><option value="">레퍼런스에서 불러오기</option>' + refOptions(r).map(function (x) { return '<option value="' + esc(x.id) + '"' + (F.ref === x.id ? " selected" : "") + ">" + esc((x.bean || "생두 정보 없음") + " · " + shortDate(x.roasted_at) + " · " + equipLabel(x) + " · " + memLabel(x)) + "</option>"; }).join("") + "</select></div>" +
      '<div class="co-tp">' +
      fld("charge_temp", "투입 온도", t1(T.charge_temp), "이번 " + t1(P.charge_temp) + "℃", "℃") +
      fld("yellow_s", "옐로", mmss(T.yellow_s), "이번 " + mmss(P.yellow_s)) +
      fld("fc_s", "1차 크랙", mmss(T.fc_s), "이번 " + mmss(P.fc_s)) +
      fld("drop_s", "배출 시간", mmss(T.drop_s), "이번 " + mmss(P.drop_s) + (T.fc_s != null && T.drop_s > T.fc_s ? " · 발달 " + mmss(T.drop_s - T.fc_s) + " (" + ((T.drop_s - T.fc_s) / T.drop_s * 100).toFixed(1) + "%)" : "")) +
      fld("drop_temp", "배출 온도", t1(T.drop_temp), "이번 " + t1(P.drop_temp) + "℃", "℃") +
      "</div>" +
      (bad.indexOf("order") >= 0 ? '<div class="co-err">옐로 → 1차 크랙 → 배출 순서로 시간이 늘어나야 해요</div>' : bad.length ? '<div class="co-err">다섯 칸을 모두 채워 주세요. 시간은 4:40처럼 적어요</div>' : "") +
      '<div class="co-sh"><b>2. 구간별 조작</b><span>그래프에서 구간을 드래그해서 추가해요</span></div>' +
      F.steps.map(function (st, i) {
        return '<div class="co-c" data-i="' + i + '"><span class="co-pin">' + (i + 1) + '</span><div class="bd">' +
          (st.pre ? '<div class="rg"><span>투입 전</span></div>' : '<div class="rg"><input data-k="from_s" value="' + esc(mmss(st.from_s)) + '"><span class="ph">~</span><input data-k="to_s" value="' + esc(mmss(st.to_s)) + '"><span class="ph">' + esc(phase(st)) + "</span></div>") +
          '<input class="tx" data-k="text" placeholder="조작 (예: 화력 85 · 풍량 52 유지)" maxlength="80" value="' + esc(st.text) + '">' +
          '<input class="why" data-k="why" placeholder="이유 (선택)" maxlength="120" value="' + esc(st.why) + '">' +
          '</div><button class="del" data-del="' + i + '">삭제</button></div>';
      }).join("") +
      '<div class="co-adds"><button class="co-add" id="coAddPre">투입 전 항목 추가</button><button class="co-add" id="coAdd">구간 추가</button></div>' +
      '<div class="co-sh"><b>3. 전체 코멘트</b><span>선택</span></div><textarea class="co-note" id="coNote" maxlength="600" placeholder="멤버에게 전할 말이 있으면 적어 주세요">' + esc(F.note) + "</textarea>" +
      '<div class="co-foot"><span class="n">' + (F.status === "sent" ? "보낸 코칭이에요. 고친 뒤 다시 보낼 수 있어요" : "테스트 중이라 멤버 화면에는 아직 보이지 않아요") + '</span><div class="co-btns"><button class="co-btn g" id="coSave">임시 저장</button><button class="co-btn p" id="coSend"' + (bad.length ? " disabled" : "") + ">" + (F.status === "sent" ? "다시 보내기" : "멤버에게 코칭 보내기") + "</button></div></div>";
    box.innerHTML = h;
    drawChart(); renderPv();
  }
  function fld(k, l, v, now, unit) { return '<div class="co-f"><div class="l">' + l + '</div><input class="co-in' + (S.f.targets[k] == null ? " bad" : "") + '" data-t="' + k + '" value="' + esc(v === "-" ? "" : v + (unit || "")) + '" placeholder="' + (unit ? "℃" : "0:00") + '"><div class="now">' + esc(now) + "</div></div>"; }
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
      (steps.length ? '<div style="margin-top:14px">' + steps.map(function (s) { return '<div class="mo-sp"><span class="tm">' + (s.pre ? "투입 전" : esc(mmss(s.from_s) + " ~ " + mmss(s.to_s))) + '</span><span class="tx">' + esc(s.text) + "</span></div>"; }).join("") + "</div>" : "") +
      (F.note ? '<div class="mo-nt">' + esc(F.note) + "</div>" : "") +
      "</div></div>";
    box.innerHTML = h;
    var m = $("coMini"); if (m) chart(m, 308, 180, r, F, true);
  }

  /* ── 저장 ── */
  async function save(send) {
    if (S.saving || !S.sel) return;
    var r = S.sel, F = S.f;
    if (send && validate(F.targets).length) { toast("목표 지점 다섯 칸을 먼저 확인해 주세요"); return; }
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
    S.sel = r; S.f = blankForm(r); S.drag = null;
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
  async function boot() {
    style();
    var root = $("wcCoach"); if (!root) { root = document.createElement("div"); root.id = "wcCoach"; document.body.appendChild(root); }
    if (!window.supabase || !window.supabase.createClient) { root.innerHTML = '<div class="co-gate"><b>불러오지 못했어요</b><p>새로고침해 주세요.</p></div>'; return; }
    sb = window.supabase.createClient(SB_URL, SB_KEY);
    var s = await sb.auth.getSession();
    if (!s.data || !s.data.session) { root.innerHTML = '<div class="co-gate"><b>관리자 로그인이 필요해요</b><p>관리자 페이지에서 로그인한 뒤 이 페이지를 다시 열어 주세요.</p><a href="/operation">관리자 페이지로 가기</a></div>'; return; }
    root.innerHTML = '<div class="co-pc"><div class="co-top"><h1>로스팅 코칭</h1><span class="co-tag">내부 테스트</span></div><div class="co-wrap"><div class="co-side" id="coSide"></div><div class="co-main" id="coMain"></div><div class="co-pv" id="coPv"></div></div></div>';
    bind();
    try { await load(); } catch (e) { console.error("[로스팅 코칭] 불러오기 실패", e); $("coMain").innerHTML = '<div class="co-empty" style="padding:120px 0">로스팅 기록을 불러오지 못했어요. 잠시 후 새로고침해 주세요</div>'; return; }
    renderSide();
    var want = (location.hash || "").slice(1), first = S.roasts.filter(function (r) { return r.id === want; })[0] || S.roasts.filter(function (r) { return statusOf(r) !== "sent"; })[0];
    if (first) select(first.id); else renderMain();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
