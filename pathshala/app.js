/* পাঠশালা — দারুল ইলম অনলাইন
   শূন্য থেকে শেখা: আরবি (চালু), বাংলা ও ইংরেজি (আসছে)
   গঠন: হ্যাশ-রাউটার → home / course / lesson। অগ্রগতি থাকে ব্রাউজারে (লগইন লাগে না)। */
(() => {
"use strict";
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = $("#app");
const BN = "০১২৩৪৫৬৭৮৯";
const bn = n => String(n).replace(/\d/g, d => BN[d]);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n, not = []) => shuffle(a.filter(x => !not.includes(x))).slice(0, n);
const p3 = n => String(n).padStart(3, "0");

/* ---------- আইকন ---------- */
const I = {
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>',
  ear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
  print: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 14h12v7H6z"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>',
  chev: '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  mouth: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  bulb: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1V17h6v-.2c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2z"/></svg>',
  erase: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 20H8l-5-5 10-10 8 8-6 6"/><path d="m7.5 9.5 7 7"/></svg>',
  child: '<svg viewBox="0 0 24 24" fill="none" stroke="#A8862A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h16M6 20V10l6-5 6 5v10"/><path d="M10 20v-5h4v5"/></svg>',
  adult: '<svg viewBox="0 0 24 24" fill="none" stroke="#A8862A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H2zM22 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8z"/></svg>',
  hand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',
  game: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><path d="m15 17.5 2 2 4-4"/></svg>',
  offline: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>',
};

/* ---------- অগ্রগতি (ব্রাউজারে) ---------- */
const KEY = "pathshala.v1";
let P = { track: null, done: {}, last: {} };
try { P = Object.assign(P, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (_) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (_) {} };
const isDone = (c, id) => !!(P.done[c] && P.done[c][id]);
const dayKey = (t = new Date()) => `${t.getFullYear()}-${t.getMonth() + 1}-${t.getDate()}`;
const markDone = (c, id) => {
  (P.done[c] = P.done[c] || {})[id] = Date.now();
  P.days = P.days || []; const k = dayKey(); if (!P.days.includes(k)) P.days = P.days.concat(k).slice(-60);
  P.today = P.today && P.today.d === k ? { d: k, n: P.today.n + 1 } : { d: k, n: 1 };
  save();
};
function streak() {
  const set = new Set(P.days || []); let n = 0; const t = new Date();
  if (!set.has(dayKey(t))) t.setDate(t.getDate() - 1);
  while (set.has(dayKey(t))) { n++; t.setDate(t.getDate() - 1); }
  return n;
}

/* ---------- কোর্স ---------- */
const COURSES = [
  { id: "ar", t: "আরবি", g: "ب", ar: 1, d: "হরফ চেনা থেকে শুরু করে শব্দে শব্দে কুরআন পড়া — নূরানী ধাঁচে, কুরআনের আসল তিলাওয়াত শুনে শুনে।", live: 1 },
  { id: "bn", t: "বাংলা", g: "অ", d: "স্বরবর্ণ, ব্যঞ্জনবর্ণ, কার-ফলা থেকে শব্দ আর বাক্য পড়া — প্রতিটি বর্ণের সাথে চেনা জিনিসের ছবি।", live: 1 },
  { id: "math", t: "গণিত", g: "১২৩", d: "ছবি গুনে গুনে শুরু — সংখ্যা, ১০০ পর্যন্ত গোনা, যোগ, বিয়োগ, গুণ ও নামতা। বাংলা, ইংরেজি ও আরবি অঙ্ক পাশাপাশি।", live: 1 },
  { id: "en", t: "ইংরেজি", g: "Aa", d: "ABC আর ফোনিক্স থেকে শব্দ ও বাক্য — প্রতিটি শব্দে ছবি আর বাংলা অর্থ।", live: 1 },
];
const DATA = {};
async function load(id) {
  if (DATA[id]) return DATA[id];
  const r = await fetch(`/pathshala/data/${id}.json?v=6`);
  if (!r.ok) throw new Error("load");
  const d = await r.json();
  d.all = []; d.levels.forEach(l => (l.lessons || []).forEach(x => { x.lv = l.id; d.all.push(x); }));
  return (DATA[id] = d);
}
const pct = d => { const n = d.all.length, k = d.all.filter(x => isDone(d.id, x.id)).length; return { n, k, p: n ? Math.round(k * 100 / n) : 0 }; };

/* ---------- অডিও ---------- */
const player = new Audio();
player.preload = "auto";
let playBtn = null, playEnd = null;
function stopAudio() {
  player.pause();
  if (playBtn) playBtn.classList.remove("playing");
  playBtn = null; playEnd = null;
}
function play(urls, btn, onEnd) {
  urls = [].concat(urls);
  const same = btn && btn === playBtn && !player.paused;
  stopAudio();
  if (same) return;
  let i = 0;
  const tryNext = () => {
    if (i >= urls.length) { if (btn) btn.classList.remove("playing"); toast("অডিও চালানো যাচ্ছে না — ইন্টারনেট সংযোগ দেখুন।"); return; }
    player.src = urls[i++];
    player.play().catch(() => {});
  };
  player.onerror = tryNext;
  player.onended = () => { if (playBtn) playBtn.classList.remove("playing"); const f = playEnd; playBtn = null; playEnd = null; if (f) f(); };
  playBtn = btn || null; playEnd = onEnd || null;
  if (btn) btn.classList.add("playing");
  tryNext();
}
const wbw = (s, a, p) => `https://audio.qurancdn.com/wbw/${p3(s)}_${p3(a)}_${p3(p)}.mp3`;
const ayahUrls = (s, a) => [`https://everyayah.com/data/Husary_Muallim_128kbps/${p3(s)}${p3(a)}.mp3`, `https://everyayah.com/data/Husary_128kbps/${p3(s)}${p3(a)}.mp3`];
const letterUrl = (d, f) => (d.recorded || []).includes(f) ? `/pathshala/audio/ar/${f}.mp3` : null;

let toastT;
function toast(msg) {
  let t = $("#toast");
  if (!t) { t = document.createElement("div"); t.id = "toast"; t.setAttribute("role", "status"); t.style.cssText = "position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#0B3D4A;color:#fff;padding:12px 20px;border-radius:999px;font-weight:600;z-index:50;box-shadow:0 10px 30px rgba(0,0,0,.2);max-width:90vw;text-align:center;font-size:15px"; document.body.appendChild(t); }
  t.textContent = msg; t.style.display = "block";
  clearTimeout(toastT); toastT = setTimeout(() => (t.style.display = "none"), 3200);
}

/* ---------- আরবি হরফের সাহায্যকারী ---------- */
const HEAVY = "خصضطظغق";
const CONS = { "ب": "ব", "ت": "ত", "ث": "ছ", "ج": "জ", "ح": "হ", "خ": "খ", "د": "দ", "ذ": "য", "ر": "র", "ز": "য", "س": "স", "ش": "শ", "ص": "স", "ض": "দ", "ط": "ত", "ظ": "য", "غ": "গ", "ف": "ফ", "ق": "ক", "ك": "ক", "ل": "ল", "م": "ম", "ن": "ন", "ه": "হ" };
// v: 0 যবর, 1 যের, 2 পেশ
function syl(ch, v) {
  if (ch === "ا" || ch === "ع" || ch === "ء") return ["আ", "ই", "উ"][v];
  if (ch === "و") return ["ওয়া", "উই", "উ"][v];
  if (ch === "ي") return ["ইয়া", "ই", "ইউ"][v];
  const c = CONS[ch];
  const heavy = HEAVY.includes(ch) || (ch === "ر" && v !== 1);
  return c + (v === 0 ? (heavy ? "ো" : "া") : v === 1 ? "ি" : "ু");
}
const MARK = ["َ", "ِ", "ُ"];
const TAN = ["ً", "ٍ", "ٌ"];
const SUK = "ْ", SHD = "ّ";
const ZWJ = "‍";
const forms = l => l.join ? [l.ch, l.ch + ZWJ, ZWJ + l.ch + ZWJ, ZWJ + l.ch] : [l.ch, l.ch, ZWJ + l.ch, ZWJ + l.ch];
const SIMILAR = ["بتثني", "جحخ", "دذ", "رز", "سش", "صض", "طظ", "عغ", "فق", "كل", "هو"];
function similar(ch, pool) {
  const g = SIMILAR.find(s => s.includes(ch)) || "";
  const near = pool.filter(x => g.includes(x) && x !== ch);
  return shuffle(near).concat(shuffle(pool.filter(x => !g.includes(x) && x !== ch)));
}
const EXNOTE = {
  alif: "শব্দের শেষে আলিফ আছে — তাই মীমকে টেনে “মা—” পড়া হয়।",
  hamza: "শব্দের শুরুতে আলিফের উপর হামযা (أ) আছে।",
  waw: "শব্দের শুরুতেই ওয়াও (وَ) আছে।",
};

/* ---------- কে শিখছে ---------- */
const TRACK = { child: "শিশু শিখছে", adult: "আমি নিজে শিখছি" };
function setTrack(t) { P.track = t; save(); updateTrackBtn(); }
function updateTrackBtn() { const b = $("#trkBtn"); b.textContent = P.track ? (P.track === "child" ? "শিশু" : "বড়দের") : "কে শিখছে?"; }
$("#trkBtn").addEventListener("click", () => { location.hash = "#/"; setTimeout(() => { const w = $("#who"); if (w) w.scrollIntoView({ behavior: "smooth", block: "center" }); }, 80); });

/* ---------- রাউটার ---------- */
function setNav(k) { $$(".tnav a").forEach(a => a.classList.toggle("on", a.dataset.nav === k)); }
async function route() {
  stopAudio();
  const h = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  try {
    if (!h.length) { setNav("home"); home(); }
    else if (h[0] === "c" && h[1]) { setNav(h[1]); await course(h[1]); }
    else if (h[0] === "l" && h[1] && h[2]) { setNav(h[1]); await lesson(h[1], h[2], h[3]); }
    else { location.hash = "#/"; return; }
  } catch (e) {
    console.error(e);
    app.innerHTML = `<div class="empty"><p>পেজ খোলা যাচ্ছে না। ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।</p><p style="margin-top:14px"><a class="btn btn-g" href="#/">পাঠশালায় ফিরুন</a></p></div>`;
  }
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);

/* ---------- আজকের ৫ মিনিট ---------- */
async function dailyCard() {
  const cid = P.lastC; if (!cid) return "";
  let d; try { d = await load(cid); } catch (_) { return ""; }
  const next = d.all.find(x => !isDone(cid, x.id));
  const done = d.all.filter(x => isDone(cid, x.id));
  const rev = done.length ? done[Math.random() * done.length | 0] : null;
  const st = streak(), td = P.today && P.today.d === dayKey() ? P.today.n : 0;
  const c = COURSES.find(x => x.id === cid);
  return `<section class="daily">
    <div class="dhead"><div><small>আজকের ৫ মিনিট · ${c ? c.t : ""}</small><b>${td ? `আজ ${bn(td)}টি পাঠ শেষ — আলহামদুলিল্লাহ!` : "আজকের পাঠ শুরু করুন"}</b></div>
      <span class="strk" title="টানা শেখার দিন"><b>${bn(st)}</b><small>দিন টানা</small></span></div>
    <div class="dbtns">
      ${next ? `<a class="btn btn-p" href="#/l/${cid}/${next.id}">${I.play} নতুন পাঠ: ${esc(next.t)}</a>` : `<span class="tag live">এই কোর্সের সব চালু পাঠ শেষ!</span>`}
      ${rev ? `<a class="btn btn-g" href="#/l/${cid}/${rev.id}/quiz">ঝালাই: ${esc(rev.t)}</a>` : ""}
    </div>
  </section>`;
}

/* ---------- হোম ---------- */
async function home() {
  document.title = "পাঠশালা — শূন্য থেকে শেখা | দারুল ইলম অনলাইন";
  const PR = {}; let ar = null;
  for (const c of COURSES.filter(x => x.live)) { try { const dd = await load(c.id); if (c.id === "ar") ar = dd; PR[c.id] = pct(dd); } catch (_) { PR[c.id] = { n: 0, k: 0, p: 0 }; } }
  const total = Object.values(PR).reduce((a, x) => a + x.n, 0);
  const cards = COURSES.map(c => { const pa = PR[c.id]; return c.live ? `
    <a class="cc" href="#/c/${c.id}">
      <span class="gl${c.ar ? " arg" : c.id === "en" ? " eng" : ""}">${c.g}</span>
      <h3>${c.t}</h3><p>${c.d}</p>
      ${pa.k ? `<div class="pbar"><i style="width:${pa.p}%"></i></div>` : ""}
      <div class="meta"><span class="tag live">${pa.k ? `${bn(pa.k)}/${bn(pa.n)} পাঠ সম্পন্ন` : `${bn(pa.n)}টি পাঠ — চালু`}</span><span class="go">${pa.k ? "চালিয়ে যান" : "শুরু করুন"} ${I.arrow.replace("<svg", '<svg width="18" height="18"')}</span></div>
    </a>` : `
    <div class="cc soon"><span class="gl">${c.g}</span><h3>${c.t}</h3><p>${c.d}</p>
      <div class="meta"><span class="tag">শীঘ্রই আসছে ইনশাআল্লাহ</span></div></div>`; }).join("");
  app.innerHTML = `
  <section class="hero">
    <div>
      <span class="kick">${I.heart.replace("<svg", '<svg width="16" height="16"')} সম্পূর্ণ ফ্রি · সাদাকায়ে জারিয়া</span>
      <h1>পড়তে না জানলেও <em>শুরু হোক আজই</em></h1>
      <p>২–৩ বছরের শিশু থেকে শুরু করে যে বড়রা কখনো পড়ালেখার সুযোগ পাননি — সবার জন্য একদম শূন্য থেকে আরবি, বাংলা ও ইংরেজি। দেখে, শুনে, আঙুলে লিখে আর খেলে খেলে।</p>
      <div class="stats"><div><b>${bn(total || 131)}</b>পাঠ</div><div><b>৩</b>ভাষা</div><div><b>০ ৳</b>খরচ</div></div>
    </div>
    <div class="cal" lang="ar">${esc(ar ? ar.hero : "ٱقۡرَأۡ")}<small>“পড়ো” — কুরআনের প্রথম নাযিল হওয়া শব্দ</small></div>
  </section>

  ${await dailyCard()}
  <h2 class="h2" id="whoh">কে শিখছে?</h2>
  <p class="sub">বেছে নিলে পাঠের টিপসগুলো সেই অনুযায়ী দেখাবে। পরে বদলাতে পারবেন।</p>
  <div class="who" id="who" role="group" aria-labelledby="whoh">
    <button class="whoc" data-t="child" aria-pressed="${P.track === "child"}"><span class="ic">${I.child}</span><span><b>${TRACK.child}</b><span>অভিভাবক পাশে বসে শেখাবেন — ছোট ছোট খেলা আর প্রশংসা দিয়ে।</span></span></button>
    <button class="whoc" data-t="adult" aria-pressed="${P.track === "adult"}"><span class="ic">${I.adult}</span><span><b>${TRACK.adult}</b><span>বড় বয়সে শেখা লজ্জার নয় — নিজের গতিতে, কেউ দেখবে না।</span></span></button>
  </div>

  <h2 class="h2">ভাষা বেছে নিন</h2>
  <p class="sub">প্রতিটি ভাষা আলাদা ক্লাস — লেভেল ০ থেকে ধাপে ধাপে উপরে।</p>
  <div class="courses">${cards}</div>

  <h2 class="h2">যেভাবে শেখা হয়</h2>
  <p class="sub">প্রতিটি পাঠ দিনে ৫–১০ মিনিটের — অল্প অল্প কিন্তু প্রতিদিন।</p>
  <div class="feat">
    <div>${I.ear}<b>শুনে শিখি</b><span>কুরআনের শব্দ আর আয়াত আসল তিলাওয়াতে শোনা যায়।</span></div>
    <div>${I.hand}<b>আঙুলে লিখি</b><span>স্ক্রিনে হরফের উপর দাগ টেনে লেখার অনুশীলন।</span></div>
    <div>${I.game}<b>খেলে যাচাই</b><span>প্রতিটি পাঠের শেষে ছোট খেলা — ভুল হলে আবার শেখায়।</span></div>
    <div>${I.print}<b>প্রিন্ট ওয়ার্কশিট</b><span>খাতায় লেখার জন্য প্রতিটি পাঠের ছাপার পাতা।</span></div>
    <div>${I.offline}<b>লগইন লাগে না</b><span>অগ্রগতি আপনার ফোনেই মনে থাকে।</span></div>
    <div>${I.heart}<b>মিউজিক নেই, ছবি নেই</b><span>শরীয়তসম্মত পরিবেশ — প্রাণী বা মানুষের ছবি নেই।</span></div>
  </div>`;
  $$(".whoc").forEach(b => b.addEventListener("click", () => {
    setTrack(b.dataset.t);
    $$(".whoc").forEach(x => x.setAttribute("aria-pressed", x === b));
    toast(b.dataset.t === "child" ? "ঠিক আছে — অভিভাবকের জন্য টিপস দেখাবে।" : "ঠিক আছে — নিজে শেখার টিপস দেখাবে।");
  }));
}

/* ---------- কোর্স পেজ ---------- */
async function course(id) {
  const c = COURSES.find(x => x.id === id);
  if (!c) { location.hash = "#/"; return; }
  if (!c.live) { app.innerHTML = `<div class="empty"><p>${c.t} কোর্স শীঘ্রই আসছে ইনশাআল্লাহ।</p><p style="margin-top:14px"><a class="btn btn-g" href="#/">পাঠশালায় ফিরুন</a></p></div>`; return; }
  const d = await load(id);
  document.title = `${d.t} — পাঠশালা | দারুল ইলম অনলাইন`;
  const pr = pct(d);
  const next = d.all.find(x => !isDone(id, x.id)) || d.all[0];
  const lastId = P.last[id];
  const openLv = (d.all.find(x => x.id === lastId) || next).lv;
  const tile = x => {
    const dn = isDone(id, x.id) ? " done" : "";
    const sc = SC(d);
    if (x.type === "digit" || x.type === "compare") return `<a class="lt${dn}" href="#/l/${id}/${x.id}"><span class="g bnx">${x.type === "digit" ? bn(x.n) : "&lt; &gt;"}</span><span class="n">${x.type === "digit" ? `${x.n} · ${arD(x.n)}` : "বড়-ছোট"}</span></a>`;
    if (x.type === "eletter") return `<a class="lt${dn}" href="#/l/${id}/${x.id}"><span class="g ${sc}">${x.ch}${x.lo}</span><span class="n">${esc(x.nm)}</span></a>`;
    if (x.type === "letter" || x.type === "bletter") return `<a class="lt${dn}" href="#/l/${id}/${x.id}"><span class="g ${sc}">${x.ch}</span><span class="n">${esc(x.nm)}</span></a>`;
    return `<a class="lt wl${dn}" href="#/l/${id}/${x.id}"><span class="g ${sc}">${glyphOf(d, x, 3)}</span><span class="n">${esc(x.t)}</span></a>`;
  };
  app.innerHTML = `
  <div class="crumb"><a href="#/">পাঠশালা</a> › <span>${d.t}</span></div>
  <div class="chead"><h1>${d.t}${d.tAr ? ` <span class="ar" style="color:var(--gold-deep);font-size:.8em">${d.tAr}</span>` : ""}</h1><span class="pct">${bn(pr.k)}/${bn(pr.n)} পাঠ · ${bn(pr.p)}%</span></div>
  <div class="pbar" style="margin-top:0"><i style="width:${pr.p}%"></i></div>
  <a class="cont" href="#/l/${id}/${next.id}">
    <span class="ch ${d.script === "ar" ? "" : SC(d)}">${glyphOf(d, next, 1)}</span>
    <span><small>${pr.k ? "পরের পাঠ" : "প্রথম পাঠ দিয়ে শুরু করুন"}</small><b>${esc(next.t)}</b></span>
    <span class="arw">${I.arrow.replace("<svg", '<svg width="22" height="22"')}</span>
  </a>
  ${d.levels.map(l => {
    const ls = l.lessons || [], k = ls.filter(x => isDone(id, x.id)).length;
    const cls = ["lvl", l.soon ? "soon" : "", ls.length && k === ls.length ? "done" : "", l.id === openLv ? "open" : ""].join(" ");
    return `<section class="${cls}">
      <button class="lvh" aria-expanded="${l.id === openLv}"><span class="lvn">${l.n}</span><span><b>লেভেল ${l.n} · ${esc(l.t)}</b><span>${l.soon ? "শীঘ্রই আসছে ইনশাআল্লাহ" : esc(l.for || "")}</span></span>
      <span class="cnt">${ls.length ? `${bn(k)}/${bn(ls.length)}` : ""}</span>${I.chev}</button>
      <div class="lvb"><p>${esc(l.d)}</p>${ls.length ? `<div class="lgrid${["letter", "bletter", "eletter", "digit"].includes(ls[0].type) ? "" : " wide"}">${ls.map(tile).join("")}</div>` : ""}
        ${ls.length ? `<div class="lvact">${bookGlyphs(d, ls).length ? `<button class="btn btn-g" data-book="${l.id}">${I.print} পুরো লেভেলের ওয়ার্কশিট বই</button>` : ""}
          ${k === ls.length ? `<button class="btn btn-p" data-cert="${l.id}">${I.check} সনদ নিন</button>` : `<span class="note">সব পাঠ শেষ হলে এখানে সনদ পাবেন ইনশাআল্লাহ।</span>`}</div>` : ""}</div>
    </section>`;
  }).join("")}`;
  $$(".lvh").forEach(b => b.addEventListener("click", () => { const s = b.parentElement; s.classList.toggle("open"); b.setAttribute("aria-expanded", s.classList.contains("open")); }));
  $$("[data-book]").forEach(b => b.addEventListener("click", () => { const l = d.levels.find(x => x.id === b.dataset.book); printBook(d, l); }));
  $$("[data-cert]").forEach(b => b.addEventListener("click", () => { const l = d.levels.find(x => x.id === b.dataset.cert); certificate(d, l); }));
}

/* ---------- ওয়ার্কশিট বই ---------- */
function bookGlyphs(d, ls) {
  return ls.flatMap(x => x.type === "letter" || x.type === "bletter" ? [x.ch] : x.type === "eletter" ? [x.ch, x.lo]
    : x.type === "digit" ? [bn(x.n), String(x.n)] : x.type === "garden" ? gardenLetters(d, x).map(y => y.ch) : []);
}
function printBook(d, l) {
  const sc = d.script === "math" ? "bn" : d.script;
  let gs = bookGlyphs(d, l.lessons);
  if (l.id === "L0") gs = [...new Set(gs)];
  const rows = gs.map(g => `<div class="ws-row${sc !== "ar" ? " ltr" : ""}">${Array(5).fill(0).map(() => outline(g, 100, sc)).join("")}</div>`);
  const pages = []; for (let i = 0; i < rows.length; i += 6) pages.push(rows.slice(i, i + 6).join(""));
  $("#print").innerHTML = pages.map((pg, i) => `<div class="ws-page">
    <div class="ws-head"><b>পাঠশালা · ${esc(d.t)} · লেভেল ${l.n} — ${esc(l.t)}</b><span>পৃষ্ঠা ${bn(i + 1)}/${bn(pages.length)} · darulilmonline.com/pathshala</span></div>
    ${i === 0 ? '<div class="ws-name">নাম: ______________________ &nbsp;&nbsp; শুরুর তারিখ: ____________</div>' : ""}${pg}
    <div class="ws-foot">সাদাকায়ে জারিয়া — ফ্রি প্রিন্ট ও বিতরণ করুন। দারুল ইলম অনলাইন</div></div>`).join("");
  setTimeout(() => window.print(), 200);
}

/* ---------- সনদ ---------- */
async function certificate(d, l) {
  let name = P.name || "";
  name = (window.prompt("সনদে কার নাম লেখা হবে?", name) || "").trim();
  if (!name) return;
  P.name = name; save();
  try { await Promise.all([document.fonts.load('700 60px "Hind Siliguri"'), document.fonts.load('48px "Amiri Quran"')]); } catch (_) {}
  const W = 1600, H = 1130, cv = document.createElement("canvas"); cv.width = W; cv.height = H;
  const g = cv.getContext("2d");
  g.fillStyle = "#FBF7EE"; g.fillRect(0, 0, W, H);
  g.strokeStyle = "#0B3D4A"; g.lineWidth = 28; g.strokeRect(14, 14, W - 28, H - 28);
  g.strokeStyle = "#D4AF37"; g.lineWidth = 4; g.strokeRect(54, 54, W - 108, H - 108);
  g.lineWidth = 1.5; g.strokeRect(66, 66, W - 132, H - 132);
  g.textAlign = "center"; g.fillStyle = "#A8862A";
  g.font = '52px "Amiri Quran", "Amiri", serif'; g.fillText("بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ", W / 2, 170);
  g.fillStyle = "#0B3D4A"; g.font = '700 40px "Hind Siliguri", sans-serif'; g.fillText("দারুল ইলম অনলাইন · পাঠশালা", W / 2, 250);
  g.fillStyle = "#D4AF37"; g.fillRect(W / 2 - 90, 280, 180, 4);
  g.fillStyle = "#1B2A2F"; g.font = '700 96px "Hind Siliguri", sans-serif'; g.fillText("সনদপত্র", W / 2, 400);
  g.font = '34px "Hind Siliguri", sans-serif'; g.fillStyle = "#56666B"; g.fillText("এই মর্মে প্রত্যয়ন করা হচ্ছে যে", W / 2, 480);
  g.font = '700 84px "Hind Siliguri", sans-serif'; g.fillStyle = "#0B3D4A"; g.fillText(name.slice(0, 40), W / 2, 590);
  g.fillStyle = "#D4AF37"; g.fillRect(W / 2 - 320, 615, 640, 3);
  g.font = '36px "Hind Siliguri", sans-serif'; g.fillStyle = "#1B2A2F";
  g.fillText(`পাঠশালার “${d.t}” কোর্সের লেভেল ${l.n} — “${l.t}”`, W / 2, 700);
  g.fillText(`এর সবগুলো পাঠ সফলভাবে সম্পন্ন করেছে। আলহামদুলিল্লাহ!`, W / 2, 755);
  g.font = '30px "Hind Siliguri", sans-serif'; g.fillStyle = "#56666B";
  g.fillText("আল্লাহ তাআলা তার ইলমে বরকত দিন।", W / 2, 830);
  const dt = new Date(); g.textAlign = "left"; g.font = '28px "Hind Siliguri", sans-serif'; g.fillStyle = "#1B2A2F";
  g.fillText(`তারিখ: ${bn(dt.getDate())}/${bn(dt.getMonth() + 1)}/${bn(dt.getFullYear())}`, 140, 990);
  g.textAlign = "right"; g.fillText("darulilmonline.com/pathshala", W - 140, 990);
  g.textAlign = "center"; g.beginPath(); g.arc(W / 2, 975, 52, 0, Math.PI * 2); g.fillStyle = "#0B3D4A"; g.fill();
  g.strokeStyle = "#D4AF37"; g.lineWidth = 4; g.stroke(); g.fillStyle = "#D4AF37"; g.font = '700 26px "Hind Siliguri", sans-serif'; g.fillText("দারুল", W / 2, 968); g.fillText("ইলম", W / 2, 998);
  const url = cv.toDataURL("image/png");
  const ov = document.createElement("div"); ov.className = "cert-ov";
  ov.innerHTML = `<div class="cert-box"><img src="${url}" alt="সনদপত্র"><div class="btns" style="justify-content:center">
    <button class="btn btn-p" id="csh">শেয়ার করুন</button><a class="btn btn-t" id="cdl" href="${url}" download="pathshala-sanad.png">ডাউনলোড</a><button class="btn btn-g" id="ccl">বন্ধ করুন</button></div></div>`;
  document.body.appendChild(ov);
  $("#ccl").addEventListener("click", () => ov.remove());
  ov.addEventListener("click", e => { if (e.target === ov) ov.remove(); });
  $("#csh").addEventListener("click", () => cv.toBlob(async b => {
    const f = new File([b], "pathshala-sanad.png", { type: "image/png" });
    try { if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], text: "আলহামদুলিল্লাহ! পাঠশালায় একটি লেভেল শেষ হলো — darulilmonline.com/pathshala" }); return; } } catch (_) { return; }
    $("#cdl").click();
  }));
}
const SC = d => d.script === "bn" || d.script === "math" ? "bnx" : d.script === "en" ? "enx" : "ar";
function gardenLetters(d, x) { return x.letters || d.levels[1].lessons.slice(x.from, x.to); }
function glyphOf(d, x, n) {
  switch (x.type) {
    case "letter": case "bletter": return x.ch;
    case "eletter": return x.ch + x.lo;
    case "count": return n === 1 ? bn(x.from) : `${bn(x.from)} ${bn(x.from + 1)} ${bn(x.from + 2)}`;
    case "digit": return bn(x.n);
    case "compare": return "&lt; &gt;";
    case "chart": return x.q === "np" ? "৪৭ → ৪৮" : `১…${bn(x.max)}`;
    case "tens": return "১০ + ৩";
    case "arith": return x.op === "x" ? "২ × ৩" : `২ ${x.op === "+" ? "+" : "−"} ১`;
    case "table": return `${bn(x.tables[0])} × ৩`;
    case "garden": return gardenLetters(d, x).slice(0, n).map(l => l.ch).join(" ");
    case "harakah": return n === 1 ? harakahGlyph(x.k).split(" ")[0] : harakahGlyph(x.k);
    case "surah": return n === 1 ? "▶" : x.ay[0][0];
    case "kar": return n === 1 ? "ক" + x.k : ["ক", "ম", "ল"].map(c => c + x.k).join(" ");
    case "fola": return x.items[0].r;
    case "words": return n === 1 ? x.items[0].w : x.items.slice(0, 2).map(i => i.w).join(" ");
    case "sent": return n === 1 ? "বাক্য" : (x.items[0].s || x.items[0]).split(" ")[0];
  }
  return "▶";
}
function harakahGlyph(k) {
  return { fatha: "بَ تَ", kasra: "بِ تِ", damma: "بُ تُ", mix: "بَ بِ بُ", tanfath: "بً تً", tankasr: "بٍ تٍ", tandamm: "بٌ تٌ", sukun: "اَبْ", shadda: "اَبَّ", madd: "بَا بِيْ" }[k];
}

/* ---------- লেসন পেজ ---------- */
async function lesson(cid, lid, step) {
  const d = await load(cid);
  const L = d.all.find(x => x.id === lid);
  if (!L) { location.hash = `#/c/${cid}`; return; }
  P.last[cid] = lid; P.lastC = cid; save();
  CUR = d.script === "en" ? "en" : "bn";
  document.title = `${L.t} — পাঠশালা`;
  const i = d.all.indexOf(L), prev = d.all[i - 1], next = d.all[i + 1];
  const lv = d.levels.find(l => l.id === L.lv);
  const steps = L.type === "surah" ? [["learn", "শুনে পড়ি"], ["quiz", "খেলি"]]
    : ["letter", "bletter", "eletter", "digit"].includes(L.type) ? [["learn", "শিখি"], ["write", "লিখি"], ["quiz", "খেলি"]]
    : [["learn", "শিখি"], ["quiz", "খেলি"]];
  app.innerHTML = `
  <div class="crumb"><a href="#/">পাঠশালা</a> › <a href="#/c/${cid}">${d.t}</a> › <span>লেভেল ${lv.n}</span></div>
  <div class="lhead"><h1>${esc(L.t)}</h1>${isDone(cid, L.id) ? `<span class="tag live">${I.check.replace("<svg", '<svg width="14" height="14" style="vertical-align:-2px"')} সম্পন্ন</span>` : ""}</div>
  <div class="steps" role="tablist">${steps.map(([k, t], n) => `<button role="tab" data-s="${k}">${bn(n + 1)}. ${t}</button>`).join("")}</div>
  <div class="panel" id="pn"></div>
  <div class="navl">
    ${prev ? `<a class="btn btn-g" href="#/l/${cid}/${prev.id}">${I.back} আগের পাঠ</a>` : "<span></span>"}
    ${next ? `<a class="btn btn-g" href="#/l/${cid}/${next.id}">পরের পাঠ ${I.arrow}</a>` : ""}
  </div>`;
  const pn = $("#pn");
  const ctx = { d, L, cid, next, go };
  function go(s) {
    stopAudio();
    $$(".steps button").forEach(b => { b.classList.toggle("on", b.dataset.s === s); b.setAttribute("aria-selected", b.dataset.s === s); });
    const f = { letter: { learn: letterLearn, write: letterWrite, quiz: letterQuiz },
                garden: { learn: gardenLearn, quiz: gardenQuiz },
                harakah: { learn: harakahLearn, quiz: harakahQuiz },
                surah: { learn: surahLearn, quiz: surahQuiz },
                bletter: { learn: bLetterLearn, write: bLetterWrite, quiz: bLetterQuiz },
                eletter: { learn: eLetterLearn, write: eLetterWrite, quiz: eLetterQuiz },
                count: { learn: countLearn, quiz: countQuiz }, digit: { learn: digitLearn, write: digitWrite, quiz: digitQuiz },
                compare: { learn: compareLearn, quiz: compareQuiz }, chart: { learn: chartLearn, quiz: chartQuiz },
                tens: { learn: tensLearn, quiz: tensQuiz }, arith: { learn: arithLearn, quiz: arithQuiz }, table: { learn: tableLearn, quiz: tableQuiz },
                kar: { learn: karLearn, quiz: karQuiz }, fola: { learn: folaLearn, quiz: folaQuiz },
                words: { learn: wordsLearn, quiz: wordsQuiz }, sent: { learn: sentLearn, quiz: sentQuiz } }[L.type][s];
    f(pn, ctx);
    const st = $(".steps"); if (st.getBoundingClientRect().top < 70) window.scrollTo({ top: st.offsetTop - 90, behavior: "smooth" });
  }
  $$(".steps button").forEach(b => b.addEventListener("click", () => go(b.dataset.s)));
  go(step && steps.some(x => x[0] === step) ? step : "learn");
}

function tipBox(child, adult) {
  const t = P.track === "adult" ? adult : child;
  return t ? `<div class="tip">${I.bulb}<div><b>${P.track === "adult" ? "আপনার জন্য" : "অভিভাবকের জন্য"}</b>${t}</div></div>` : "";
}
function nextBtn(label, s) { return `<div class="btns" style="justify-content:center;margin-top:26px"><button class="btn btn-p" data-go="${s}">${label} ${I.arrow}</button></div>`; }
function wireNext(pn, ctx) { $$("[data-go]", pn).forEach(b => b.addEventListener("click", () => ctx.go(b.dataset.go))); }

/* ===== হরফের পাঠ ===== */
function letterLearn(pn, ctx) {
  const { L, d } = ctx;
  const au = letterUrl(d, L.f);
  const fm = forms(L);
  const fl = ["একা", "শুরুতে", "মাঝে", "শেষে"];
  const ex = L.ex;
  pn.innerHTML = `
  <div class="big">
    <div class="glyph">${L.heavy ? '<span class="hv">মোটা</span>' : ""}<span lang="ar">${L.ch}</span></div>
    <div class="info">
      <h2>${esc(L.nm)} <span class="ar" lang="ar">${L.ar}</span></h2>
      <p class="snd">আওয়াজ: <b>${esc(L.snd)}</b>${L.heavy ? " — মোটা (পুর) করে" : ""}</p>
      <div class="mk">${I.mouth}<div><b>কোথা থেকে উচ্চারণ হয়</b>${esc(L.mk)}</div></div>
      <div class="btns">
        ${au ? `<button class="btn btn-t" id="la">${I.ear} নাম শুনুন</button>` : ""}
        <button class="btn btn-g" id="wsb">${I.print} ওয়ার্কশিট</button>
      </div>
      ${au ? "" : `<p class="note">হরফের নামের অডিও আমাদের কারী সাহেবের কণ্ঠে শীঘ্রই যোগ হবে ইনশাআল্লাহ। ততক্ষণ নিচে কুরআনের শব্দটি শুনুন।</p>`}
    </div>
  </div>
  <div class="sect"><h3>চার রূপ <small>— শব্দের কোথায় বসেছে, তাতে চেহারা বদলায়</small></h3>
    <div class="forms">${fm.map((g, n) => `<div class="form"><span class="g" lang="ar">${g}</span><small>${fl[n]}</small></div>`).join("")}</div>
    ${L.join ? "" : `<p class="note">${esc(L.nm)} পরের হরফের সাথে জোড়া লাগে না — তাই শুরু আর মাঝের রূপ আলাদা হয় না।</p>`}
  </div>
  <div class="sect"><h3>কুরআনে খুঁজি <small>— সূরা ${bn(ex.s)}, আয়াত ${bn(ex.a)}</small></h3>
    <button class="qw" id="qw"><span><small>ট্যাপ করে শুনুন</small><span class="w" lang="ar">${ex.w}</span></span><span class="pl">${I.play}</span></button>
    <p class="note">${esc(EXNOTE[L.f] || `এই শব্দের শুরুতেই ${L.nm} (${L.ch}) আছে।`)}</p>
  </div>
  ${tipBox(`শিশুকে হরফটা দেখিয়ে নামটা তিনবার বলুন, তারপর তাকে বলতে দিন। সঠিক হলে প্রশংসা করুন — “মাশাআল্লাহ!” আজ এটুকুই যথেষ্ট।`,
           `হরফটা দেখে নামটা জোরে তিনবার বলুন। উচ্চারণের জায়গাটা আয়নায় দেখে মিলিয়ে নিন। তাড়াহুড়া নেই — প্রতিদিন একটা হরফই যথেষ্ট।`)}
  ${nextBtn("এবার লিখি", "write")}`;
  if (au) $("#la").addEventListener("click", e => play(au, e.currentTarget));
  $("#qw").addEventListener("click", e => play(wbw(ex.s, ex.a, ex.p), e.currentTarget));
  $("#wsb").addEventListener("click", () => printSheet(L.t, [L.ch], fm));
  wireNext(pn, ctx);
}

function letterWrite(pn, ctx) {
  const { L } = ctx;
  pn.innerHTML = `
  <p style="text-align:center;font-weight:600;margin-bottom:12px">ধূসর হরফের উপর আঙুল দিয়ে দাগ টানুন</p>
  <div class="trace" id="tr"><div class="lines"></div><canvas id="cv"></canvas></div>
  <div class="tmsg" id="tm" aria-live="polite"></div>
  <div class="colors" role="group" aria-label="রং">${["#0B3D4A", "#0A7A55", "#A8862A", "#B4442F"].map((c, n) => `<button style="background:${c}" data-c="${c}" aria-pressed="${n === 0}" aria-label="রং ${bn(n + 1)}"></button>`).join("")}</div>
  <div class="btns" style="justify-content:center"><button class="btn btn-g" id="clr">${I.erase} মুছে আবার</button>
    <button class="btn btn-g" id="nf">অন্য রূপ লিখি</button></div>
  ${tipBox("শিশুর হাত ধরে প্রথমবার একসাথে লিখুন, তারপর সে নিজে লিখুক। হরফের উপর থেকে শুরু করে ডান দিক থেকে বামে লেখা হয়।", "আরবি ডান দিক থেকে বামে লেখা হয়। ধীরে ধীরে, পুরো হরফটা ঢেকে দাগ টানুন।")}
  ${nextBtn("এবার খেলি", "quiz")}`;
  const fm = forms(L), fl = ["একা", "শুরুতে", "মাঝে", "শেষে"];
  let fi = 0;
  const tr = tracer($("#tr"), $("#cv"), () => fm[fi], ok => { $("#tm").textContent = ok ? "মাশাআল্লাহ! খুব সুন্দর হয়েছে ✓" : ""; });
  $("#clr").addEventListener("click", () => { tr.clear(); $("#tm").textContent = ""; });
  $("#nf").addEventListener("click", () => { fi = (fi + 1) % 4; tr.reset(); $("#tm").textContent = `এখন লিখছেন: ${fl[fi]} রূপ`; });
  $$(".colors button").forEach(b => b.addEventListener("click", () => { tr.color = b.dataset.c; $$(".colors button").forEach(x => x.setAttribute("aria-pressed", x === b)); }));
  wireNext(pn, ctx);
}

/* ট্রেসিং ক্যানভাস — ধূসর হরফ আঁকে, আঙুলের দাগ কতটা ঢেকেছে মাপে */
function tracer(box, cv, getGlyph, onCheck, bnFont) {
  const ctx = cv.getContext("2d");
  const guide = document.createElement("canvas"), ink = document.createElement("canvas");
  let W = 0, dpr = 1, drawing = false, last = null, checked = false;
  const api = { color: "#0B3D4A", clear, reset };
  function size() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = box.clientWidth;
    [cv, guide, ink].forEach(c => { c.width = W * dpr; c.height = W * dpr; });
    drawGuide(); clear();
  }
  function drawGuide() {
    const g = guide.getContext("2d");
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, W);
    g.fillStyle = "#D9DEE0"; g.textAlign = "center"; g.textBaseline = "middle"; g.direction = bnFont ? "ltr" : "rtl";
    if (bnFont === "ard") { g.font = `${W * .5}px "Amiri Quran", "Amiri", serif`; g.fillText(getGlyph(), W / 2, W * .66); }
    else if (bnFont === "en") { g.font = `${W * .5}px "Andika", sans-serif`; g.fillText(getGlyph(), W / 2, W * .52); }
    else if (bnFont) { g.font = `600 ${W * .5}px "Hind Siliguri", sans-serif`; g.fillText(getGlyph(), W / 2, W * .58); }
    else { g.font = `${W * .62}px "Amiri Quran", "Amiri", serif`; g.fillText(getGlyph(), W / 2, W * .40); }
  }
  function render() {
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.drawImage(guide, 0, 0); ctx.drawImage(ink, 0, 0);
  }
  function clear() { ink.getContext("2d").clearRect(0, 0, ink.width, ink.height); checked = false; render(); }
  function reset() { drawGuide(); clear(); }
  const pos = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left), (e.clientY - r.top)]; };
  cv.addEventListener("pointerdown", e => { drawing = true; last = pos(e); cv.setPointerCapture(e.pointerId); stroke(last, last); });
  cv.addEventListener("pointermove", e => { if (!drawing) return; const p = pos(e); stroke(last, p); last = p; });
  const up = () => { if (!drawing) return; drawing = false; check(); };
  cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
  function stroke(a, b) {
    const k = ink.getContext("2d");
    k.setTransform(dpr, 0, 0, dpr, 0, 0);
    k.strokeStyle = api.color; k.lineWidth = Math.max(10, W * .045); k.lineCap = "round"; k.lineJoin = "round";
    k.beginPath(); k.moveTo(a[0], a[1]); k.lineTo(b[0], b[1]); k.stroke();
    render();
  }
  function check() {
    const gd = guide.getContext("2d").getImageData(0, 0, guide.width, guide.height).data;
    const id = ink.getContext("2d").getImageData(0, 0, ink.width, ink.height).data;
    let g = 0, hit = 0, stray = 0;
    const step = 4 * Math.max(2, Math.round(dpr * 3));
    for (let i = 3; i < gd.length; i += step) {
      const gg = gd[i] > 40, ii = id[i] > 40;
      if (gg) { g++; if (ii) hit++; } else if (ii) stray++;
    }
    const ok = g > 0 && hit / g > .6 && stray < g * 1.6;
    if (ok && !checked) { checked = true; onCheck(true); }
  }
  size();
  if (document.fonts && document.fonts.load) document.fonts.load(bnFont === "ard" ? `80px "Amiri Quran"` : bnFont === "en" ? `80px "Andika"` : bnFont ? `600 80px "Hind Siliguri"` : `80px "Amiri Quran"`, getGlyph()).then(() => { drawGuide(); render(); });
  let rt; window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { if (box.isConnected && box.clientWidth !== W) size(); }, 150); });
  return api;
}

/* সাধারণ কুইজ */
function quiz(pn, ctx, qs, intro) {
  let n = 0, score = 0;
  const res = [];
  function show() {
    if (n >= qs.length) return finish();
    const q = qs[n];
    pn.innerHTML = `<div class="qz">
      <div class="dots">${qs.map((_, k) => `<i class="${k < n ? (res[k] ? "ok" : "no") : k === n ? "on" : ""}"></i>`).join("")}</div>
      ${n === 0 && intro ? `<p class="qn">${intro}</p>` : `<p class="qn">প্রশ্ন ${bn(n + 1)} / ${bn(qs.length)}</p>`}
      <div class="qp">${q.p}</div>
      ${q.art ? `<div class="qart">${q.art}</div>` : ""}
      ${q.audio || (q.speak && TTS()) ? `<div class="btns" style="justify-content:center;margin:-6px 0 18px"><button class="btn btn-t" id="qa">${I.ear} ${q.audio ? "আবার শুনুন" : "শুনুন"}</button></div>` : ""}
      <div class="opts">${q.o.map((o, k) => `<button class="opt${q.ar ? " arx" : ""}${q.bnx ? " bnb" : ""}${q.enx ? " enb" : ""}${q.small ? " sm" : ""}${q.num ? " numo" : ""}" data-k="${k}" ${q.ar ? 'lang="ar"' : ""}>${o}</button>`).join("")}</div>
      <div class="fb" id="fb" aria-live="assertive"></div></div>`;
    if (q.audio) { const b = $("#qa"); b.addEventListener("click", () => play(q.audio, b)); setTimeout(() => play(q.audio, b), 250); }
    else if (q.speak && TTS()) { const b = $("#qa"); b.addEventListener("click", () => say(q.speak)); setTimeout(() => say(q.speak), 250); }
    let tried = false;
    $$(".opt", pn).forEach(b => b.addEventListener("click", () => {
      const k = +b.dataset.k, fb = $("#fb");
      if (k === q.a) {
        b.classList.add("right");
        if (!tried) score++;
        res[n] = !tried;
        fb.className = "fb ok"; fb.textContent = ["মাশাআল্লাহ! সঠিক ✓", "আলহামদুলিল্লাহ! ঠিক হয়েছে ✓", "বারাকাল্লাহু ফীক! ✓"][n % 3];
        $$(".opt", pn).forEach(x => (x.disabled = true));
        setTimeout(() => { n++; show(); }, 1000);
      } else {
        tried = true; b.classList.add("wrong"); b.disabled = true;
        fb.className = "fb no"; fb.textContent = q.hint || "আবার চেষ্টা করুন — আপনি পারবেন!";
      }
    }));
  }
  function finish() {
    stopAudio();
    markDone(ctx.cid, ctx.L.id);
    const full = score === qs.length;
    pn.innerHTML = `<div class="done-card">
      <div class="seal">${I.check}</div>
      <h2>আলহামদুলিল্লাহ! পাঠ সম্পন্ন</h2>
      <p>${bn(qs.length)}টির মধ্যে প্রথম চেষ্টায় সঠিক: <b>${bn(score)}</b>${full ? " — অসাধারণ!" : " — আবার খেলে আরও পাকা করতে পারেন।"}</p>
      <div class="btns" style="justify-content:center;margin-top:20px">
        ${ctx.next ? `<a class="btn btn-p" href="#/l/${ctx.cid}/${ctx.next.id}">পরের পাঠ: ${esc(ctx.next.t)} ${I.arrow}</a>` : `<a class="btn btn-p" href="#/c/${ctx.cid}">কোর্সে ফিরুন</a>`}
        <button class="btn btn-g" id="again">আবার খেলি</button>
      </div>
      ${P.track === "child" ? `<p class="note" style="margin-top:16px">শিশুকে আজকের পাঠের জন্য প্রশংসা করুন। আগামীকাল আগের পাঠটা একবার ঝালাই করে নতুন পাঠ শুরু করুন।</p>` : ""}
    </div>`;
    $("#again").addEventListener("click", () => ctx.go("quiz"));
    const t = $(".lhead .tag"); if (!t) $(".lhead").insertAdjacentHTML("beforeend", `<span class="tag live">সম্পন্ন</span>`);
  }
  show();
}

function letterQuiz(pn, ctx) {
  const { L, d } = ctx;
  const letters = d.levels[1].lessons;
  const pool = letters.map(x => x.ch);
  const by = ch => letters.find(x => x.ch === ch);
  const opts = (ans, list) => { const o = shuffle([ans, ...list.slice(0, 3)]); return { o, a: o.indexOf(ans) }; };
  const qs = [];
  let q = opts(L.ch, similar(L.ch, pool));
  qs.push({ p: `‘${esc(L.nm)}’ কোনটি?`, ar: 1, ...q });
  const names = similar(L.ch, pool).map(c => by(c).nm).filter(n => n !== L.nm);
  q = opts(L.nm, [...new Set(names)]);
  qs.push({ p: `এই হরফের নাম কী?<span class="ar" lang="ar">${L.ch}</span>`, ...q });
  if (L.join) {
    const others = similar(L.ch, pool).filter(c => by(c).join);
    const right = L.ch + ZWJ;
    q = opts(right, others.map(c => c + ZWJ));
    qs.push({ p: `কোনটি ‘${esc(L.nm)}’-এর শুরুর রূপ?`, ar: 1, ...q });
  } else {
    q = opts(L.ch, pick(pool, 6, [L.ch]));
    qs.push({ p: `আবার খুঁজুন — ‘${esc(L.nm)}’ কোনটি?`, ar: 1, ...q });
  }
  const ex = L.ex;
  const firsts = letters.filter(x => x.ch !== L.ch && !["alif", "hamza"].includes(x.f)).map(x => x.ex);
  const exs = pick(firsts, 3);
  const o = shuffle([ex, ...exs]);
  qs.push({ p: "শুনুন — কোন শব্দটি পড়া হলো?", ar: 1, audio: wbw(ex.s, ex.a, ex.p), o: o.map(x => x.w), a: o.indexOf(ex) });
  quiz(pn, ctx, qs);
}

/* ===== হরফের বাগান (লেভেল ০) ===== */
function gardenLearn(pn, ctx) {
  const { L, d } = ctx;
  const ls = gardenLetters(d, L), isBn = d.script !== "ar", sc = SC(d);
  pn.innerHTML = `
  <p style="text-align:center;font-weight:600;margin-bottom:16px">যে কোনো হরফে ছুঁয়ে দিন — নাম দেখাবে</p>
  <div class="garden${isBn ? " ltr" : ""}">${ls.map((x, n) => `<button class="gt" data-n="${n}"><span class="g${isBn ? " " + sc : ""}" lang="${isBn ? d.script : "ar"}">${x.ch}</span><span class="n"></span></button>`).join("")}</div>
  <div class="btns" style="justify-content:center"><button class="btn btn-g" id="wsb">${I.print} ওয়ার্কশিট</button></div>
  ${tipBox(isBn ? "শিশুকে কোলে নিয়ে বসুন। একটা বর্ণ ছুঁয়ে নামটা বলুন, শিশুকে বলতে দিন। ৫ মিনিটের বেশি নয় — খেলা যেন আনন্দের থাকে।" : "শিশুকে কোলে নিয়ে বসুন। একটা হরফ ছুঁয়ে নামটা সুর করে বলুন, শিশুকে বলতে দিন। ৫ মিনিটের বেশি নয় — খেলা যেন আনন্দের থাকে।", "প্রতিটি হরফ ছুঁয়ে নামটা জোরে বলুন। চেহারাগুলো মনে রাখার চেষ্টা করুন — পরের লেভেলে প্রতিটি আলাদা করে শিখবেন।")}
  ${nextBtn("এবার খেলি", "quiz")}`;
  $$(".gt", pn).forEach(b => b.addEventListener("click", () => {
    const x = ls[+b.dataset.n];
    $$(".gt", pn).forEach(t => t.classList.toggle("on", t === b));
    b.querySelector(".n").textContent = x.nm;
    if (isBn) say(x.nm); else { const au = letterUrl(d, x.f); if (au) play(au, b); }
  }));
  $("#wsb").addEventListener("click", () => printSheet(L.t, ls.map(x => x.ch), null, d.script));
  wireNext(pn, ctx);
}
function gardenQuiz(pn, ctx) {
  const { L, d } = ctx;
  const ls = gardenLetters(d, L), isBn = d.script !== "ar";
  const qs = shuffle(ls).map(x => {
    const o = shuffle([x.ch, ...pick(ls.map(l => l.ch), 3, [x.ch])]);
    return { p: `‘${esc(x.nm)}’ ছুঁয়ে দিন`, ar: isBn ? 0 : 1, bnx: d.script === "bn", enx: d.script === "en", speak: isBn ? x.nm : null, o, a: o.indexOf(x.ch) };
  });
  quiz(pn, ctx, qs, P.track === "child" ? "অভিভাবক প্রশ্নটা জোরে পড়ে শোনাবেন" : "");
}

/* ===== হরকত (লেভেল ২) ===== */
const HL = "ابتثجحخدذرزسشصضطظعغفقكلمنوهي".split("");
function harakahItems(k) {
  const S = (g, t) => ({ g, t });
  const base = HL;
  switch (k) {
    case "fatha": return base.map(c => S(c + MARK[0], syl(c, 0)));
    case "kasra": return base.map(c => S(c + MARK[1], syl(c, 1)));
    case "damma": return base.map(c => S(c + MARK[2], syl(c, 2)));
    case "mix": return base.flatMap(c => [0, 1, 2].map(v => S(c + MARK[v], syl(c, v))));
    case "tanfath": return base.map(c => S(c + TAN[0], syl(c, 0) + "ন"));
    case "tankasr": return base.map(c => S(c + TAN[1], syl(c, 1) + "ন"));
    case "tandamm": return base.map(c => S(c + TAN[2], syl(c, 2) + "ন"));
    case "sukun": return base.filter(c => !"اعوي".includes(c)).map(c => S("ا" + MARK[0] + c + SUK, "আ" + CONS[c] + "্"));
    case "shadda": return base.filter(c => !"اعوي".includes(c)).map(c => S("ا" + MARK[0] + c + SHD + MARK[0], "আ" + CONS[c] + "্" + syl(c, 0)));
    case "madd": return base.filter(c => !"اوي".includes(c)).flatMap(c => [
      S(c + MARK[0] + "ا", syl(c, 0) + "—"), S(c + MARK[1] + "ي" + SUK, syl(c, 1).replace(/ি$/, "ী").replace(/^ই$/, "ঈ") + "—"), S(c + MARK[2] + "و" + SUK, syl(c, 2).replace(/ু$/, "ূ").replace(/^উ$/, "ঊ") + "—")]);
  }
  return [];
}
function harakahLearn(pn, ctx) {
  const { L } = ctx;
  const it = harakahItems(L.k);
  const demo = harakahGlyph(L.k).split(" ")[0];
  pn.innerHTML = `
  <div class="mark-demo"><div class="glyph"><span lang="ar">${demo}</span></div>
    <div class="info" style="flex:1;min-width:240px"><h2>${esc(L.t)}</h2><p class="snd">${esc(L.d)}</p>
      <p class="note">বাংলা উচ্চারণ শুধু কাছাকাছি একটা সাহায্য — সঠিক উচ্চারণ শিক্ষক বা অডিও থেকে মিলিয়ে নিন।</p></div></div>
  <div class="sect"><h3>পড়ে দেখি <small>— ছুঁয়ে উচ্চারণ দেখুন</small></h3>
    <div class="btns" style="margin:0 0 12px"><button class="btn btn-g" id="hide" aria-pressed="false">উচ্চারণ লুকিয়ে নিজে পড়ি</button><button class="btn btn-g" id="wsb">${I.print} ওয়ার্কশিট</button></div>
    <div class="syl" id="sy">${it.map((x, n) => `<button class="sy" data-n="${n}"><span class="g" lang="ar">${x.g}</span><span class="t">${x.t}</span></button>`).join("")}</div>
  </div>
  ${tipBox("প্রতিদিন এক সারি পড়ান। আগে আপনি পড়ুন, তারপর শিশু। ভুল হলে বকা নয় — আবার একসাথে পড়ুন।", "প্রথমে উচ্চারণ দেখে পড়ুন, তারপর “লুকিয়ে নিজে পড়ি” চেপে নিজে নিজে পড়ুন। আটকে গেলে হরফটা ছুঁয়ে দেখে নিন।")}
  ${nextBtn("এবার খেলি", "quiz")}`;
  const box = $("#sy"), hb = $("#hide");
  hb.addEventListener("click", () => { const on = hb.getAttribute("aria-pressed") !== "true"; hb.setAttribute("aria-pressed", on); hb.textContent = on ? "উচ্চারণ দেখাও" : "উচ্চারণ লুকিয়ে নিজে পড়ি"; $$(".sy", box).forEach(s => { s.classList.toggle("hide", on); s.classList.remove("on"); }); });
  $$(".sy", box).forEach(s => s.addEventListener("click", () => s.classList.toggle("on")));
  $("#wsb").addEventListener("click", () => printSheet(L.t, it.slice(0, 15).map(x => x.g)));
  wireNext(pn, ctx);
}
function harakahQuiz(pn, ctx) {
  const it = harakahItems(ctx.L.k);
  const uniq = []; const seen = new Set();
  it.forEach(x => { if (!seen.has(x.t)) { seen.add(x.t); uniq.push(x); } });
  const qs = pick(uniq, 5).map(x => {
    const o = shuffle([x, ...pick(uniq, 3, [x])]);
    return { p: `‘${x.t.replace("—", " — টেনে")}’ কোনটি?`, ar: 1, o: o.map(y => y.g), a: o.indexOf(x) };
  });
  quiz(pn, ctx, qs);
}

/* ===== শব্দে শব্দে কুরআন (লেভেল ৩) ===== */
function surahLearn(pn, ctx) {
  const { L } = ctx;
  pn.innerHTML = `
  <p class="legend">যে কোনো শব্দে ছুঁয়ে দিন — আলাদা করে শোনা যাবে। আয়াত নম্বরে ছুঁলে পুরো আয়াত শুনবেন।</p>
  <div class="btns" style="margin:0 0 8px">
    <button class="btn btn-t" id="all">${I.play} শব্দে শব্দে চালাও</button>
    <button class="btn btn-g" id="full">${I.ear} পুরো সূরা শুনি</button>
  </div>
  ${L.s !== 1 && L.s !== 9 ? `<p class="ar" lang="ar" style="text-align:center;font-size:30px;color:var(--gold-deep);margin:8px 0 0">بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ</p>` : ""}
  <div>${L.ay.map((ws, a) => `<div class="ayah" data-a="${a + 1}"><button class="num" aria-label="আয়াত ${bn(a + 1)} শুনুন">${bn(a + 1)}</button>
    <div class="ws">${ws.map((w, p) => `<button class="wd" lang="ar" data-a="${a + 1}" data-p="${p + 1}">${w}</button>`).join("")}</div></div>`).join("")}</div>
  ${tipBox("প্রতিটি শব্দ শুনে শিশুকে পিছে পিছে বলতে দিন। এক দিনে এক-দুই আয়াত যথেষ্ট — মুখস্থ হলে পুরো সূরা একসাথে।", "প্রতিটি শব্দ শুনুন, তারপর নিজে পড়ুন, আবার শুনে মিলিয়ে নিন। এভাবে পুরো সূরা পড়ার পর “পুরো সূরা শুনি” দিয়ে শেষ করুন।")}
  ${nextBtn("এবার খেলি", "quiz")}`;
  const hl = el => $$(".wd,.ayah", pn).forEach(x => x.classList.toggle(x.classList.contains("ayah") ? "playing" : "on", x === el));
  $$(".wd", pn).forEach(b => b.addEventListener("click", () => { hl(b); play(wbw(L.s, +b.dataset.a, +b.dataset.p), null, () => b.classList.remove("on")); }));
  $$(".ayah .num", pn).forEach(b => b.addEventListener("click", () => { const ay = b.parentElement; hl(ay); play(ayahUrls(L.s, +ay.dataset.a), null, () => ay.classList.remove("playing")); }));
  const seq = (list, urlOf, btn) => {
    let k = 0;
    const step = () => { if (k >= list.length) { hl(null); btn.classList.remove("playing"); return; } const el = list[k++]; hl(el); el.scrollIntoView({ block: "nearest", behavior: "smooth" }); play(urlOf(el), null, step); btn.classList.add("playing"); };
    if (btn.classList.contains("playing")) { stopAudio(); hl(null); btn.classList.remove("playing"); return; }
    step();
  };
  $("#all").addEventListener("click", e => seq($$(".wd", pn), el => wbw(L.s, +el.dataset.a, +el.dataset.p), e.currentTarget));
  $("#full").addEventListener("click", e => seq($$(".ayah", pn), el => ayahUrls(L.s, +el.dataset.a), e.currentTarget));
  wireNext(pn, ctx);
}
function surahQuiz(pn, ctx) {
  const { L } = ctx;
  const all = []; L.ay.forEach((ws, a) => ws.forEach((w, p) => all.push({ w, a: a + 1, p: p + 1 })));
  const uniq = []; const seen = new Set(); all.forEach(x => { if (!seen.has(x.w)) { seen.add(x.w); uniq.push(x); } });
  const qs = pick(uniq, Math.min(5, uniq.length)).map(x => {
    const o = shuffle([x, ...pick(uniq, 3, [x])]);
    return { p: "শুনুন — কোন শব্দটি পড়া হলো?", ar: 1, audio: wbw(L.s, x.a, x.p), o: o.map(y => y.w), a: o.indexOf(x) };
  });
  quiz(pn, ctx, qs);
}

/* ===== বাংলা: ফোনের কণ্ঠ ===== */
let CUR = "bn";
function voiceFor(l) { try { const vs = speechSynthesis.getVoices(); return (l === "en" ? vs.find(v => /^en[-_](US|GB)/i.test(v.lang)) || vs.find(v => /^en/i.test(v.lang)) : vs.find(v => /^bn/i.test(v.lang))) || null; } catch (_) { return null; } }
if ("speechSynthesis" in window) try { speechSynthesis.getVoices(); } catch (_) {}
const TTS = (l = CUR) => !!voiceFor(l);
function say(t, l = CUR) {
  const v = voiceFor(l); if (!v) return;
  try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.voice = v; u.lang = v.lang; u.rate = l === "en" ? .75 : .8; speechSynthesis.speak(u); } catch (_) {}
}
const artOf = (d, k) => (k && d.art && d.art[k]) ? `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${d.art[k]}</svg>` : "";
const sayBtn = (t, label = "শুনুন") => TTS() ? `<button class="btn btn-t" data-say="${esc(t)}">${I.ear} ${label}</button>` : "";
function wireSay(root) { $$("[data-say]", root).forEach(b => b.addEventListener("click", e => { e.stopPropagation(); say(b.dataset.say); })); }
const noVoice = () => TTS() ? "" : `<p class="note">এই ফোনে ${CUR === "en" ? "ইংরেজি" : "বাংলা"} কণ্ঠ নেই, তাই “শুনুন” বাটন দেখা যাচ্ছে না। ফোনের Settings → Text-to-speech-এ ${CUR === "en" ? "ইংরেজি" : "বাংলা"} ভাষা যোগ করলে চালু হবে।</p>`;

/* ===== বাংলা বর্ণ ===== */
function bLetterLearn(pn, ctx) {
  const { L, d } = ctx;
  const mt = { full: "এই বর্ণে পুরো মাত্রা (উপরের রেখা) আছে।", half: "এই বর্ণে অর্ধেক মাত্রা আছে।", none: "এই বর্ণে মাত্রা নেই।" }[L.matra];
  pn.innerHTML = `
  <div class="big">
    <div class="glyph"><span class="bnx" lang="bn">${L.ch}</span></div>
    <div class="info">
      <h2>${esc(L.nm)}</h2>
      <p class="snd">${mt}</p>
      <div class="btns">${sayBtn(L.nm, "নাম শুনুন")}<button class="btn btn-g" id="wsb">${I.print} ওয়ার্কশিট</button></div>
      ${noVoice()}
    </div>
  </div>
  <div class="sect"><h3>ছবিতে চিনি</h3>
    <button class="picw" data-say="${esc(L.w)}"><span class="pic">${artOf(d, L.art)}</span><span><small>${L.w.startsWith(L.ch) ? `‘${esc(L.ch)}’ দিয়ে শুরু` : `এই শব্দে ‘${esc(L.ch)}’ আছে`}</small><b>${esc(L.w)}</b></span>${TTS() ? `<span class="pl">${I.play}</span>` : ""}</button>
  </div>
  ${tipBox(`বর্ণটা দেখিয়ে নামটা বলুন, তারপর ছবিটা দেখিয়ে “${esc(L.w)}” বলুন। শিশুকে আঙুল দিয়ে বর্ণটা ছুঁয়ে বলতে দিন।`, `বর্ণটা দেখে নামটা জোরে বলুন, তারপর “${esc(L.w)}” শব্দটা পড়ুন। প্রতিদিন দুই-তিনটা বর্ণই যথেষ্ট।`)}
  ${nextBtn("এবার লিখি", "write")}`;
  wireSay(pn);
  $("#wsb").addEventListener("click", () => printSheet(L.t, [L.ch], null, "bn"));
  wireNext(pn, ctx);
}
function bLetterWrite(pn, ctx) {
  const { L } = ctx;
  pn.innerHTML = `
  <p style="text-align:center;font-weight:600;margin-bottom:12px">ধূসর বর্ণের উপর আঙুল দিয়ে দাগ টানুন</p>
  <div class="trace" id="tr"><div class="lines"></div><canvas id="cv"></canvas></div>
  <div class="tmsg" id="tm" aria-live="polite"></div>
  <div class="colors" role="group" aria-label="রং">${["#0B3D4A", "#0A7A55", "#A8862A", "#B4442F"].map((c, n) => `<button style="background:${c}" data-c="${c}" aria-pressed="${n === 0}" aria-label="রং ${bn(n + 1)}"></button>`).join("")}</div>
  <div class="btns" style="justify-content:center"><button class="btn btn-g" id="clr">${I.erase} মুছে আবার</button></div>
  ${tipBox("শিশুর হাত ধরে প্রথমবার একসাথে লিখুন। বাংলা বাম দিক থেকে লেখা হয় — বর্ণটা আগে, মাত্রা সবশেষে।", "বাম দিক থেকে শুরু করুন। বর্ণটা পুরো লিখে তারপর উপরের মাত্রা টানুন।")}
  ${nextBtn("এবার খেলি", "quiz")}`;
  const tr = tracer($("#tr"), $("#cv"), () => L.ch, ok => { $("#tm").textContent = ok ? "মাশাআল্লাহ! খুব সুন্দর হয়েছে ✓" : ""; }, true);
  $("#clr").addEventListener("click", () => { tr.clear(); $("#tm").textContent = ""; });
  $$(".colors button").forEach(b => b.addEventListener("click", () => { tr.color = b.dataset.c; $$(".colors button").forEach(x => x.setAttribute("aria-pressed", x === b)); }));
  wireNext(pn, ctx);
}
function bLetterQuiz(pn, ctx) {
  const { L, d } = ctx;
  const lv = d.levels.find(l => l.id === L.lv).lessons;
  const all = d.levels.filter(l => ["L1", "L2"].includes(l.id)).flatMap(l => l.lessons);
  const qs = [];
  let o = shuffle([L.ch, ...pick(lv.map(x => x.ch), 3, [L.ch])]);
  qs.push({ p: `‘${esc(L.nm)}’ কোনটি?`, bnx: 1, speak: L.nm, o, a: o.indexOf(L.ch) });
  const notIn = all.filter(x => !L.w.includes(x.ch)).map(x => x.ch);
  o = shuffle([L.ch, ...pick(notIn, 3)]);
  qs.push({ p: L.w.startsWith(L.ch) ? `ছবিটা “${esc(L.w)}” — কোন বর্ণ দিয়ে শুরু?` : `“${esc(L.w)}” শব্দে কোন বর্ণ আছে?`, art: artOf(d, L.art), bnx: 1, o, a: o.indexOf(L.ch) });
  const others = pick(all.filter(x => x.art !== L.art && x.w !== L.w), 3);
  const wo = shuffle([L, ...others]);
  qs.push({ p: "ছবির সাথে কোন শব্দ মেলে?", art: artOf(d, L.art), small: 1, o: wo.map(x => x.w), a: wo.indexOf(L) });
  quiz(pn, ctx, qs, P.track === "child" ? "অভিভাবক প্রশ্নটা জোরে পড়ে শোনাবেন" : "");
}

/* ===== ইংরেজি অক্ষর ===== */
function eLetterLearn(pn, ctx) {
  const { L, d } = ctx;
  pn.innerHTML = `
  <div class="big">
    <div class="glyph"><span class="enx" lang="en">${L.ch}${L.lo}</span></div>
    <div class="info">
      <h2>${L.ch} <span style="color:var(--gold-deep)">(${esc(L.nm)})</span></h2>
      <p class="snd">বড় হাতের <b class="enx">${L.ch}</b>, ছোট হাতের <b class="enx">${L.lo}</b> · আওয়াজ: <b>/${esc(L.snd)}/</b></p>
      <div class="btns">${sayBtn(L.ch, "নাম শুনুন")}<button class="btn btn-g" id="wsb">${I.print} ওয়ার্কশিট</button></div>
      ${noVoice()}
    </div>
  </div>
  <div class="sect"><h3>ছবিতে চিনি</h3>
    <button class="picw" data-say="${esc(L.w)}"><span class="pic">${artOf(d, L.art)}</span><span><small>${L.w.toUpperCase().startsWith(L.ch) ? `${L.ch} দিয়ে শুরু` : `শেষে ${L.ch} আছে`} · অর্থ: ${esc(L.m)}</small><b class="enx">${esc(L.w)}</b></span>${TTS() ? `<span class="pl">${I.play}</span>` : ""}</button>
  </div>
  ${tipBox(`অক্ষরটা দেখিয়ে নাম বলুন (“${esc(L.nm)}”), তারপর আওয়াজ (“${esc(L.snd)}”), তারপর ছবির শব্দ “${esc(L.w)}”। নাম আর আওয়াজ আলাদা — এটা শিশুকে বুঝিয়ে দিন।`, `প্রতিটি অক্ষরের একটা নাম আর একটা আওয়াজ আছে — “${esc(L.nm)}” নাম, “${esc(L.snd)}” আওয়াজ। পড়ার সময় আওয়াজটাই কাজে লাগে।`)}
  ${nextBtn("এবার লিখি", "write")}`;
  wireSay(pn);
  $("#wsb").addEventListener("click", () => printSheet(L.t, [L.ch, L.lo, L.ch, L.lo, L.ch], null, "en"));
  wireNext(pn, ctx);
}
function eLetterWrite(pn, ctx) {
  const { L } = ctx;
  pn.innerHTML = `
  <p style="text-align:center;font-weight:600;margin-bottom:12px">ধূসর অক্ষরের উপর আঙুল দিয়ে দাগ টানুন</p>
  <div class="trace" id="tr"><div class="lines"></div><canvas id="cv"></canvas></div>
  <div class="tmsg" id="tm" aria-live="polite"></div>
  <div class="colors" role="group" aria-label="রং">${["#0B3D4A", "#0A7A55", "#A8862A", "#B4442F"].map((c, n) => `<button style="background:${c}" data-c="${c}" aria-pressed="${n === 0}" aria-label="রং ${bn(n + 1)}"></button>`).join("")}</div>
  <div class="btns" style="justify-content:center"><button class="btn btn-g" id="clr">${I.erase} মুছে আবার</button><button class="btn btn-g" id="nf">ছোট হাতের লিখি</button></div>
  ${tipBox("ইংরেজি বাম দিক থেকে লেখা হয়, উপর থেকে নিচে। শিশুর হাত ধরে প্রথমবার একসাথে লিখুন।", "উপর থেকে শুরু করে নিচে টানুন। বড় হাতের পরে ছোট হাতেরটাও লিখুন।")}
  ${nextBtn("এবার খেলি", "quiz")}`;
  let lo = false;
  const tr = tracer($("#tr"), $("#cv"), () => lo ? L.lo : L.ch, ok => { $("#tm").textContent = ok ? "মাশাআল্লাহ! খুব সুন্দর হয়েছে ✓" : ""; }, "en");
  $("#clr").addEventListener("click", () => { tr.clear(); $("#tm").textContent = ""; });
  $("#nf").addEventListener("click", e => { lo = !lo; tr.reset(); e.currentTarget.textContent = lo ? "বড় হাতের লিখি" : "ছোট হাতের লিখি"; $("#tm").textContent = ""; });
  $$(".colors button").forEach(b => b.addEventListener("click", () => { tr.color = b.dataset.c; $$(".colors button").forEach(x => x.setAttribute("aria-pressed", x === b)); }));
  wireNext(pn, ctx);
}
const ESIM = ["bdpq", "mnhu", "vwy", "ceo", "ijl", "ftk", "sz", "gq"];
function eLetterQuiz(pn, ctx) {
  const { L, d } = ctx;
  const all = d.levels.find(l => l.id === "L1").lessons;
  const U = all.map(x => x.ch);
  const grp = (ESIM.find(g => g.includes(L.lo)) || "").split("").filter(c => c !== L.lo);
  const lows = shuffle(grp).concat(shuffle(all.map(x => x.lo).filter(c => c !== L.lo && !grp.includes(c)))).slice(0, 3);
  const qs = [];
  let o = shuffle([L.ch, ...pick(U, 3, [L.ch])]);
  qs.push({ p: `‘${L.ch}’ (${esc(L.nm)}) কোনটি?`, enx: 1, speak: L.ch, o, a: o.indexOf(L.ch) });
  o = shuffle([L.lo, ...lows]);
  qs.push({ p: `<span class="enx">${L.ch}</span>-এর ছোট হাতের রূপ কোনটি?`, enx: 1, o, a: o.indexOf(L.lo) });
  const first = L.w.toUpperCase().startsWith(L.ch);
  o = shuffle([L.ch, ...pick(U.filter(c => !L.w.toUpperCase().includes(c)), 3)]);
  qs.push({ p: first ? `ছবির শব্দ “${esc(L.w)}” — কোন অক্ষর দিয়ে শুরু?` : `“${esc(L.w)}” শব্দে কোন অক্ষর আছে?`, art: artOf(d, L.art), enx: 1, o, a: o.indexOf(L.ch) });
  const wo = shuffle([L, ...pick(all.filter(x => x !== L), 3)]);
  qs.push({ p: `“${esc(L.m)}” — ইংরেজিতে কোনটি?`, art: artOf(d, L.art), enx: 1, small: 1, speak: L.w, o: wo.map(x => x.w), a: wo.indexOf(L) });
  quiz(pn, ctx, qs, P.track === "child" ? "অভিভাবক প্রশ্নটা জোরে পড়ে শোনাবেন" : "");
}

/* ===== কার ===== */
const KC = [..."কখগঘচছজঝটঠডঢতথদধনপফবভমরলশসহ"];
function karLearn(pn, ctx) {
  const { L, d } = ctx;
  pn.innerHTML = `
  <div class="mark-demo"><div class="glyph"><span class="bnx" lang="bn">ক${L.k}</span></div>
    <div class="info" style="flex:1;min-width:240px"><h2>${esc(L.nm)} <span class="bnx" style="color:var(--gold-deep)">${L.k}</span></h2><p class="snd">${esc(L.d)}</p></div></div>
  <div class="sect"><h3>ছবিতে চিনি</h3>
    <button class="picw" data-say="${esc(L.w)}"><span class="pic">${artOf(d, L.art)}</span><span><small>এই শব্দে ${esc(L.nm)} আছে</small><b>${esc(L.w)}</b></span>${TTS() ? `<span class="pl">${I.play}</span>` : ""}</button></div>
  <div class="sect"><h3>পড়ে দেখি <small>${TTS() ? "— ছুঁয়ে শুনুন" : ""}</small></h3>
    <div class="syl ltr">${KC.map(c => `<button class="sy" data-say="${c + L.k}"><span class="g bnx">${c + L.k}</span></button>`).join("")}</div>
    ${noVoice()}</div>
  ${tipBox("প্রতিদিন এক সারি পড়ান। আগে বর্ণটা বলুন, তারপর কার লাগিয়ে পড়ুন — “ক, আ-কার, কা”।", "প্রতিটি বর্ণে কার লাগিয়ে জোরে পড়ুন। আটকে গেলে বর্ণ আর কার আলাদা করে ভাবুন।")}
  ${nextBtn("এবার খেলি", "quiz")}`;
  wireSay(pn); wireNext(pn, ctx);
}
function karQuiz(pn, ctx) {
  const K = ["া", "ি", "ী", "ু", "ূ", "ৃ", "ে", "ৈ", "ো", "ৌ"];
  const qs = pick(KC, 5).map(c => {
    const ks = shuffle([ctx.L.k, ...pick(K, 3, [ctx.L.k])]);
    const o = ks.map(k => c + k);
    return { p: `${c} + ${ctx.L.k} = ?`, bnx: 1, o, a: ks.indexOf(ctx.L.k) };
  });
  quiz(pn, ctx, qs);
}

/* ===== ফলা ও যুক্তবর্ণ ===== */
function folaLearn(pn, ctx) {
  const { L } = ctx;
  pn.innerHTML = `
  <p class="snd" style="margin-bottom:14px">দুটি বর্ণ জোড়া লাগলে নতুন চেহারা হয়। নিচের প্রতিটি কার্ডে দেখুন কীভাবে জোড়া লাগে${TTS() ? " — ছুঁলে শব্দটা শুনবেন" : ""}।</p>
  <div class="folas">${L.items.map(x => `<button class="fl" data-say="${esc(x.w)}"><span class="eq bnx">${x.a} + ${x.b} = <b>${x.r}</b></span><small>${esc(x.nm)}</small><span class="fw">${esc(x.w)}</span></button>`).join("")}</div>
  ${noVoice()}
  ${tipBox("প্রতিদিন দুটি কার্ড শেখান। আঙুল দিয়ে দেখান কোন দুটি বর্ণ জোড়া লেগেছে।", "যুক্তবর্ণ ভেঙে দেখলে সহজ হয় — কোন দুটি বর্ণ মিলেছে, আগে সেটা খুঁজুন।")}
  ${nextBtn("এবার খেলি", "quiz")}`;
  wireSay(pn); wireNext(pn, ctx);
}
function folaQuiz(pn, ctx) {
  const it = ctx.L.items;
  const qs = pick(it, 5).map(x => {
    const o = shuffle([x, ...pick(it, 3, [x])]);
    return { p: `${x.a} + ${x.b} = ?`, bnx: 1, o: o.map(y => y.r), a: o.indexOf(x) };
  });
  quiz(pn, ctx, qs);
}

/* ===== শব্দ ===== */
function wordsLearn(pn, ctx) {
  const { L, d } = ctx;
  pn.innerHTML = `
  <p class="snd" style="margin-bottom:14px">${esc(L.d)} ${TTS() ? "শব্দে ছুঁলে শুনতে পাবেন।" : ""}</p>
  <div class="wgrid">${L.items.map(x => `<button class="wc" data-say="${esc(x.w)}">${x.art ? `<span class="pic">${artOf(d, x.art)}</span>` : `<span class="pic nopic">${esc(x.w[0])}</span>`}<b class="${SC(d)}">${esc(x.w)}</b>${x.m ? `<small class="mn">${esc(x.m)}</small>` : ""}</button>`).join("")}</div>
  ${noVoice()}
  ${tipBox("শব্দটা আঙুল দিয়ে বর্ণে বর্ণে দেখিয়ে ধীরে পড়ুন, তারপর একসাথে। শিশু নিজে পড়তে পারলে খুব প্রশংসা করুন।", "প্রথমে বর্ণে বর্ণে ভেঙে পড়ুন, তারপর পুরো শব্দ একবারে। ছবি দেখে মিলিয়ে নিন।")}
  ${nextBtn("এবার খেলি", "quiz")}`;
  wireSay(pn); wireNext(pn, ctx);
}
function wordsQuiz(pn, ctx) {
  const { L, d } = ctx;
  const it = L.items;
  const qs = pick(it, 5).map(x => {
    const o = shuffle([x, ...pick(it, 3, [x])]);
    const en = d.script === "en" ? { enx: 1 } : {};
    return x.art ? { p: "ছবির সাথে কোন শব্দ মেলে?", art: artOf(d, x.art), small: 1, ...en, o: o.map(y => y.w), a: o.indexOf(x) }
         : x.m && d.script === "en" ? { p: `“${esc(x.m)}” — ইংরেজিতে কোনটি?`, speak: x.w, small: 1, ...en, o: o.map(y => y.w), a: o.indexOf(x) }
         : { p: `‘${esc(x.w)}’ কোনটি?`, speak: x.w, small: 1, ...en, o: o.map(y => y.w), a: o.indexOf(x) };
  });
  quiz(pn, ctx, qs);
}

/* ===== বাক্য ===== */
function sentLearn(pn, ctx) {
  const { L } = ctx;
  pn.innerHTML = `
  <p class="snd" style="margin-bottom:10px">প্রতিটি বাক্য ধীরে ধীরে পড়ুন${TTS() ? " — ছুঁলে শুনতে পাবেন" : ""}।</p>
  <div class="sents">${L.items.map((x, n) => { const s = x.s || x; return `<button class="sn" data-say="${esc(s)}"><span class="num">${bn(n + 1)}</span><span><span class="${x.m ? "enx" : ""}">${esc(s)}</span>${x.m ? `<small class="mn">${esc(x.m)}</small>` : ""}</span></button>`; }).join("")}</div>
  ${noVoice()}
  ${tipBox("একটা বাক্য আপনি পড়ুন, তারপর শিশু আপনার পিছে পিছে পড়ুক। বাক্যের ভালো কথাগুলো নিয়ে একটু গল্প করুন।", "প্রথমে শব্দে শব্দে, তারপর পুরো বাক্য একবারে পড়ুন। পড়া সহজ হলে খাতায় লিখে ফেলুন।")}
  ${nextBtn("এবার খেলি", "quiz")}`;
  wireSay(pn); wireNext(pn, ctx);
}
function sentQuiz(pn, ctx) {
  const S = ctx.L.items.map(x => x.s || x);
  const pool = [...new Set(S.flatMap(s => s.replace(/[।.]/g, "").split(/\s+/)))];
  const qs = pick(S, 5).map(s => {
    const ws = s.split(/\s+/);
    const i = Math.random() * ws.length | 0;
    const ans = ws[i].replace(/[।.]/g, "");
    const shown = ws.map((w, k) => k === i ? "_____" + (/[।.]$/.test(w) ? w.slice(-1) : "") : w).join(" ");
    const o = shuffle([ans, ...pick(pool, 3, [ans])]);
    const en = ctx.d.script === "en";
    return { p: `খালি জায়গায় কোন শব্দ বসবে?<span class="qs${en ? " enx" : ""}">${esc(shown)}</span>`, small: 1, enx: en, o, a: o.indexOf(ans) };
  });
  quiz(pn, ctx, qs);
}

/* ===== গণিত ===== */
const AD = "٠١٢٣٤٥٦٧٨٩";
const arD = n => String(n).replace(/\d/g, x => AD[x]);
const N3 = n => `<span class="n3"><b>${bn(n)}</b><i>${n}</i><i class="arn">${arD(n)}</i></span>`;
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const icons = (d, art, k, cls = "") => `<span class="icons ${cls}">${Array.from({ length: k }, () => `<span class="ic">${artOf(d, art)}</span>`).join("")}</span>`;
const numOpts = (ans, lo = 0, hi = 200) => {
  const set = new Set([ans]); const near = [1, -1, 2, -2, 10, -10, 3, -3, 5];
  for (const k of shuffle(near)) { const v = ans + k; if (v >= lo && v <= hi) set.add(v); if (set.size === 4) break; }
  while (set.size < 4) set.add(rnd(lo, Math.max(lo + 4, hi)));
  return shuffle([...set]);
};
const numQ = (p, ans, extra = {}) => { const o = numOpts(ans, extra.lo ?? 0, extra.hi ?? 200); return { p, num: 1, o: o.map(N3), a: o.indexOf(ans), ...extra }; };

function countLearn(pn, ctx) {
  const { L, d } = ctx;
  const rows = []; for (let n = L.from; n <= L.to; n++) rows.push(n);
  pn.innerHTML = `
  <p class="snd" style="margin-bottom:14px">প্রতিটি ছবি আঙুল দিয়ে ছুঁয়ে ছুঁয়ে গুনুন${TTS("bn") ? " — কার্ডে ছুঁলে শুনতে পাবেন" : ""}।</p>
  <div class="cnts">${rows.map((n, k) => `<button class="cn" data-say="${bn(n)}">${icons(d, d.pics[(k + L.from) % d.pics.length], n)}<span class="cw">${N3(n)}<small>${d.wbn[n]} · ${d.wen[n]}</small></span></button>`).join("")}</div>
  ${tipBox("শিশুর আঙুল ধরে প্রতিটি ছবি ছুঁয়ে “এক, দুই, তিন…” বলুন। ঘরের জিনিস — চামচ, খেজুর — দিয়েও এভাবে গুনুন।", "প্রতিটি ছবি ছুঁয়ে জোরে গুনুন। শেষ সংখ্যাটাই মোট কয়টা।")}
  ${nextBtn("এবার খেলি", "quiz")}`;
  wireSay(pn); wireNext(pn, ctx);
}
function countQuiz(pn, ctx) {
  const { L, d } = ctx;
  const qs = Array.from({ length: 5 }, (_, i) => { const n = rnd(1, L.to); return numQ(`কয়টা আছে? গুনে দেখুন${icons(d, d.pics[i % d.pics.length], n, "qicons")}`, n, { lo: 1, hi: 10 }); });
  quiz(pn, ctx, qs, P.track === "child" ? "অভিভাবক প্রশ্নটা জোরে পড়ে শোনাবেন" : "");
}

function digitLearn(pn, ctx) {
  const { L, d } = ctx;
  pn.innerHTML = `
  <div class="big">
    <div class="glyph"><span class="bnx" lang="bn">${bn(L.n)}</span></div>
    <div class="info">
      <h2>${esc(L.wb)} <span style="color:var(--gold-deep)">· ${L.we} · <span class="ar" lang="ar">${L.wa}</span></span></h2>
      <div class="d3"><div><b class="bnx">${bn(L.n)}</b><small>বাংলা</small></div><div><b class="enx">${L.n}</b><small>ইংরেজি</small></div><div><b class="ar" lang="ar">${arD(L.n)}</b><small>আরবি</small></div></div>
      <div class="btns">${sayBtn(L.wb, "শুনুন")}<button class="btn btn-g" id="wsb">${I.print} ওয়ার্কশিট</button></div>
    </div>
  </div>
  <div class="sect"><h3>${L.n ? `গুনে দেখি — ${esc(L.wb)}টি` : "শূন্য মানে কিছুই নেই"}</h3>
    <div class="cbox">${L.n ? icons(d, L.art, L.n) : `<span class="empty0">খালি ঝুড়ি — একটাও নেই</span>`}</div></div>
  ${tipBox(`অঙ্কটা দেখিয়ে “${esc(L.wb)}” বলুন, তারপর ছবিগুলো একসাথে গুনুন। আঙুলে ${esc(L.wb)} দেখাতে বলুন।`, `তিন লিপিতেই চিনে রাখুন — বাংলা বই, ইংরেজি দোকানের দাম, আর আরবি কুরআনের আয়াত নম্বরে কাজে লাগবে।`)}
  ${nextBtn("এবার লিখি", "write")}`;
  wireSay(pn);
  $("#wsb").addEventListener("click", () => printSheet(L.t, [bn(L.n), String(L.n), bn(L.n), String(L.n), bn(L.n)], null, "bn"));
  wireNext(pn, ctx);
}
function digitWrite(pn, ctx) {
  const { L } = ctx;
  const S = [["bn", bn(L.n), "বাংলা"], ["en", String(L.n), "ইংরেজি"], ["ard", arD(L.n), "আরবি"]];
  let k = 0;
  pn.innerHTML = `
  <p style="text-align:center;font-weight:600;margin-bottom:12px">ধূসর অঙ্কের উপর আঙুল দিয়ে দাগ টানুন — <span id="sl">বাংলা</span></p>
  <div class="trace" id="tr"><div class="lines"></div><canvas id="cv"></canvas></div>
  <div class="tmsg" id="tm" aria-live="polite"></div>
  <div class="btns" style="justify-content:center"><button class="btn btn-g" id="clr">${I.erase} মুছে আবার</button><button class="btn btn-g" id="nf">পরের লিপি</button></div>
  ${tipBox("শিশুর হাত ধরে প্রথমবার একসাথে লিখুন, উপর থেকে শুরু করে।", "উপর থেকে শুরু করে ধীরে দাগ টানুন। তিন লিপিতেই একবার করে লিখুন।")}
  ${nextBtn("এবার খেলি", "quiz")}`;
  let tr = mk();
  function mk() { const box = $("#tr"); const c = document.createElement("canvas"); c.id = "cv"; box.querySelector("canvas").replaceWith(c); return tracer(box, c, () => S[k][1], ok => { $("#tm").textContent = ok ? "মাশাআল্লাহ! খুব সুন্দর হয়েছে ✓" : ""; }, S[k][0]); }
  $("#clr").addEventListener("click", () => { tr.clear(); $("#tm").textContent = ""; });
  $("#nf").addEventListener("click", () => { k = (k + 1) % 3; $("#sl").textContent = S[k][2]; $("#tm").textContent = ""; tr = mk(); });
  wireNext(pn, ctx);
}
function digitQuiz(pn, ctx) {
  const { L, d } = ctx;
  const others = pick([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], 3, [L.n]);
  const all = shuffle([L.n, ...others]);
  const qs = [
    { p: `‘${esc(L.wb)}’ কোনটি?`, num: 1, speak: L.wb, o: all.map(n => `<b class="bnx big1">${bn(n)}</b>`), a: all.indexOf(L.n) },
    (() => { const o = shuffle([L.n, ...pick([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], 3, [L.n])]); return { p: `বাংলা <b class="bnx">${bn(L.n)}</b> — ইংরেজিতে কোনটি?`, num: 1, o: o.map(n => `<b class="enx big1">${n}</b>`), a: o.indexOf(L.n) }; })(),
    (() => { const o = shuffle([L.n, ...pick([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], 3, [L.n])]); return { p: `বাংলা <b class="bnx">${bn(L.n)}</b> — আরবিতে কোনটি?`, num: 1, o: o.map(n => `<b class="ar big1" lang="ar">${arD(n)}</b>`), a: o.indexOf(L.n) }; })(),
  ];
  if (L.n) qs.push(numQ(`কয়টা আছে?${icons(d, L.art, L.n, "qicons")}`, L.n, { lo: 0, hi: 10 }));
  quiz(pn, ctx, qs);
}

function compareLearn(pn, ctx) {
  const { d } = ctx;
  pn.innerHTML = `
  <p class="snd">যে দিকে বেশি জিনিস, সেই সংখ্যা <b>বড়</b>। চিহ্নের খোলা মুখ সবসময় বড় সংখ্যার দিকে থাকে।</p>
  <div class="cmp">
    <div class="cmpr"><div>${icons(d, "mango", 5)}${N3(5)}</div><b class="sign">&gt;</b><div>${icons(d, "mango", 2)}${N3(2)}</div></div>
    <p class="note" style="text-align:center">৫ &gt; ২ — “পাঁচ, দুইয়ের চেয়ে বড়”</p>
    <div class="cmpr"><div>${icons(d, "apple", 3)}${N3(3)}</div><b class="sign">&lt;</b><div>${icons(d, "apple", 7)}${N3(7)}</div></div>
    <p class="note" style="text-align:center">৩ &lt; ৭ — “তিন, সাতের চেয়ে ছোট”</p>
    <div class="cmpr"><div>${icons(d, "flower", 4)}${N3(4)}</div><b class="sign">=</b><div>${icons(d, "flower", 4)}${N3(4)}</div></div>
    <p class="note" style="text-align:center">৪ = ৪ — “দুটো সমান”</p>
  </div>
  ${tipBox("দুই হাতে আলাদা সংখ্যার খেজুর নিয়ে জিজ্ঞেস করুন — কোন হাতে বেশি?", "চিহ্ন মনে রাখার সহজ উপায়: খোলা মুখ বড়টার দিকে।")}
  ${nextBtn("এবার খেলি", "quiz")}`;
  wireNext(pn, ctx);
}
function compareQuiz(pn, ctx) {
  const qs = [];
  for (let i = 0; i < 3; i++) { const o = pick([1, 2, 3, 4, 5, 6, 7, 8, 9], 4); const mx = Math.max(...o); qs.push({ p: "সবচেয়ে বড় কোনটি?", num: 1, o: o.map(N3), a: o.indexOf(mx) }); }
  for (let i = 0; i < 2; i++) { const o = pick([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], 4); const mn = Math.min(...o); qs.push({ p: "সবচেয়ে ছোট কোনটি?", num: 1, o: o.map(N3), a: o.indexOf(mn) }); }
  quiz(pn, ctx, qs);
}

function chartLearn(pn, ctx) {
  const { L } = ctx;
  const ns = Array.from({ length: L.max }, (_, i) => i + 1);
  pn.innerHTML = `
  <p class="snd">${L.q === "np" ? "কোনো সংখ্যার <b>আগেরটা</b> এক কম, <b>পরেরটা</b> এক বেশি। ৪৭-এর আগে ৪৬, পরে ৪৮।" : "প্রতিটি সারিতে দশটি সংখ্যা। ডানে গেলে এক বাড়ে, নিচে গেলে দশ বাড়ে।"}</p>
  <div class="btns" style="margin:10px 0"><button class="btn btn-g" data-sc="bn" aria-pressed="true">বাংলা</button><button class="btn btn-g" data-sc="en">ইংরেজি</button><button class="btn btn-g" data-sc="ar">আরবি</button></div>
  <div class="chart" id="ch">${ns.map(n => `<button class="cc1${n % 10 === 0 ? " ten" : ""}" data-n="${n}" data-say="${bn(n)}">${bn(n)}</button>`).join("")}</div>
  ${tipBox("প্রতিদিন একটা সারি জোরে গুনুন। দশ, বিশ, ত্রিশ… সোনালি ঘরগুলো আলাদা করে দেখান।", "প্রথমে দশ দশ করে গুনুন (১০, ২০, ৩০…), তারপর প্রতিটি সারি। কোন সংখ্যার পরে কী আসে, সেটা নিজেকে প্রশ্ন করুন।")}
  ${nextBtn("এবার খেলি", "quiz")}`;
  $$("[data-sc]", pn).forEach(b => b.addEventListener("click", () => {
    $$("[data-sc]", pn).forEach(x => x.setAttribute("aria-pressed", x === b));
    const f = { bn, en: n => n, ar: arD }[b.dataset.sc];
    $$(".cc1", pn).forEach(c => { c.textContent = f(+c.dataset.n); c.classList.toggle("arx1", b.dataset.sc === "ar"); });
  }));
  wireSay(pn); wireNext(pn, ctx);
}
function chartQuiz(pn, ctx) {
  const { L } = ctx;
  const qs = Array.from({ length: 5 }, (_, i) => {
    if (L.q === "np") { const n = rnd(2, 98); return i % 2 ? numQ(`${N3(n)}-এর <b>আগে</b> কোনটি?`, n - 1, { lo: 0, hi: 100 }) : numQ(`${N3(n)}-এর <b>পরে</b> কোনটি?`, n + 1, { lo: 0, hi: 101 }); }
    const n = rnd(1, L.max); return numQ(`‘${bn(n)}’ লেখা কোনটি? <small style="display:block;font-weight:500;color:var(--muted)">বাংলা, ইংরেজি আর আরবি — তিনভাবেই লেখা</small>`, n, { lo: 1, hi: L.max, speak: bn(n) });
  });
  quiz(pn, ctx, qs);
}

const tensPic = (t, o) => `<span class="tp">${Array.from({ length: t }, () => `<span class="bar">${"<i></i>".repeat(10)}</span>`).join("")}${Array.from({ length: o }, () => '<span class="one"></span>').join("")}</span>`;
function tensLearn(pn, ctx) {
  pn.innerHTML = `
  <p class="snd">দশটা একক এক জায়গায় করলে হয় <b>এক দশক</b>। লম্বা দাগ = দশ, ছোট গোল = এক।</p>
  ${[[1, 3], [2, 5], [4, 0], [3, 7]].map(([t, o]) => `<div class="tensrow">${tensPic(t, o)}<span class="teq">${bn(t)} দশক + ${bn(o)} একক = ${N3(t * 10 + o)}</span></div>`).join("")}
  ${tipBox("দশটা করে কাঠি বা খেজুর রাবার দিয়ে বেঁধে “দশক” বানান। বাঁধা গুচ্ছ আর খোলা জিনিস দিয়ে সংখ্যা বানাতে দিন।", "যেকোনো দুই অঙ্কের সংখ্যায় বামের অঙ্ক দশক, ডানের অঙ্ক একক। ৩৭ = ৩ দশক + ৭ একক।")}
  ${nextBtn("এবার খেলি", "quiz")}`;
  wireNext(pn, ctx);
}
function tensQuiz(pn, ctx) {
  const qs = Array.from({ length: 5 }, () => { const t = rnd(1, 5), o = rnd(0, 9); return numQ(`কত হলো?<span class="qicons">${tensPic(t, o)}</span>`, t * 10 + o, { lo: 1, hi: 99 }); });
  quiz(pn, ctx, qs);
}

function genProb(op, mode) {
  let a, b;
  if (op === "x") { a = rnd(2, 4); b = rnd(2, 5); return { a, b, r: a * b }; }
  if (op === "+") {
    if (mode === "p5") { a = rnd(1, 3); b = rnd(1, 5 - a); }
    else if (mode === "p10") { a = rnd(1, 7); b = rnd(1, 10 - a); }
    else if (mode === "n20") { a = rnd(3, 15); b = rnd(2, 20 - a); }
    else if (mode === "d2") { do { a = rnd(10, 69); b = rnd(10, 29); } while ((a % 10) + (b % 10) > 9); }
    else { do { a = rnd(15, 69); b = rnd(6, 29); } while ((a % 10) + (b % 10) < 10 || a + b > 99); }
    return { a, b, r: a + b };
  }
  if (mode === "p5") { a = rnd(2, 5); b = rnd(1, a - 1); }
  else if (mode === "p10") { a = rnd(4, 10); b = rnd(1, a - 1); }
  else if (mode === "n20") { a = rnd(10, 20); b = rnd(2, a - 2); }
  else if (mode === "d2") { do { a = rnd(25, 99); b = rnd(10, a - 10); } while ((a % 10) < (b % 10)); }
  else { do { a = rnd(30, 99); b = rnd(11, a - 5); } while ((a % 10) >= (b % 10)); }
  return { a, b, r: a - b };
}
const SYM = { "+": "+", "-": "−", "x": "×" };
function probPic(d, op, { a, b }, k = 0) {
  const art = d.pics[k % d.pics.length];
  if (op === "+") return `<span class="pp">${icons(d, art, a)}<b>+</b>${icons(d, art, b, "alt")}</span>`;
  if (op === "-") return `<span class="pp">${Array.from({ length: a }, (_, i) => `<span class="ic${i >= a - b ? " gone" : ""}">${artOf(d, art)}</span>`).join("")}</span>`;
  return `<span class="pp grp">${Array.from({ length: a }, () => `<span class="gbox">${icons(d, art, b)}</span>`).join("")}</span>`;
}
const colForm = (a, b, op) => `<span class="col"><span>${bn(a)}</span><span>${SYM[op]} ${bn(b)}</span><span class="ln"></span></span>`;
const ARITH_TXT = {
  "+": { p5: "যোগ মানে একসাথে করা। দুই দলের জিনিস মিলিয়ে গুনলেই উত্তর।", p10: "এবার একটু বড় দল। প্রথম দলের পর থেকে গোনা শুরু করলে তাড়াতাড়ি হয়।", n20: "ছবি ছাড়া যোগ। বড় সংখ্যাটা মাথায় রেখে ছোটটা আঙুলে গুনে যোগ করুন।", d2: "দুই অঙ্কের যোগ: আগে একক + একক, তারপর দশক + দশক।", c2: "একক যোগ করে ১০ বা বেশি হলে, ১ দশক “হাতে রেখে” দশকের ঘরে যোগ করুন।" },
  "-": { p5: "বিয়োগ মানে সরিয়ে নেওয়া। কেটে দেওয়া ছবি বাদ দিয়ে বাকিগুলো গুনুন।", p10: "একটু বড় সংখ্যা — কেটে দেওয়াগুলো বাদ দিয়ে গুনুন।", n20: "ছবি ছাড়া বিয়োগ। ছোট সংখ্যা থেকে বড় সংখ্যা পর্যন্ত গুনে উঠলেও উত্তর পাওয়া যায়।", d2: "দুই অঙ্কের বিয়োগ: আগে একক − একক, তারপর দশক − দশক।", c2: "এককে উপরের অঙ্ক ছোট হলে দশকের ঘর থেকে ১ দশক (১০) ধার নিন।" },
  "x": { g: "গুণ মানে সমান দল বারবার যোগ। ৩টা দলে ২টা করে = ২ + ২ + ২ = ৬, মানে ৩ × ২ = ৬।" },
};
function arithLearn(pn, ctx) {
  const { L, d } = ctx;
  const pic = /^p|^g/.test(L.mode);
  const ex = Array.from({ length: 3 }, () => genProb(L.op, L.mode));
  pn.innerHTML = `
  <p class="snd">${ARITH_TXT[L.op][L.mode]}</p>
  <div class="exs">${ex.map((p, k) => `<button class="exc">${pic ? probPic(d, L.op, p, k) : /2$/.test(L.mode) ? colForm(p.a, p.b, L.op) : ""}<span class="eq2">${bn(p.a)} ${SYM[L.op]} ${bn(p.b)} = <b class="ans">?</b></span><small>ছুঁয়ে উত্তর দেখুন</small></button>`).join("")}</div>
  ${tipBox("আগে শিশু নিজে চেষ্টা করুক, তারপর কার্ড ছুঁয়ে উত্তর মিলিয়ে নিন। ভুল হলে ছবি গুনে আবার করুন।", "প্রতিটি উদাহরণ আগে খাতায় নিজে করুন, তারপর কার্ড ছুঁয়ে মিলিয়ে নিন।")}
  ${nextBtn("এবার খেলি", "quiz")}`;
  $$(".exc", pn).forEach((b, k) => b.addEventListener("click", () => { b.querySelector(".ans").innerHTML = bn(ex[k].r); b.classList.add("shown"); }));
  wireNext(pn, ctx);
}
function arithQuiz(pn, ctx) {
  const { L, d } = ctx;
  const pic = /^p|^g/.test(L.mode);
  const qs = Array.from({ length: 6 }, (_, k) => { const p = genProb(L.op, L.mode); return numQ(`${pic ? probPic(d, L.op, p, k) : ""}<span class="eq2 qeq">${bn(p.a)} ${SYM[L.op]} ${bn(p.b)} = ?</span>`, p.r, { lo: 0, hi: 200 }); });
  quiz(pn, ctx, qs);
}

function tableLearn(pn, ctx) {
  const { L } = ctx;
  pn.innerHTML = `
  <p class="snd">প্রতিদিন একটা নামতা জোরে পড়ুন${TTS("bn") ? " — লাইনে ছুঁলে শুনতে পাবেন" : ""}। মুখস্থ হলে খেলায় যাচাই করুন।</p>
  <div class="tables">${L.tables.map(t => `<div class="tbl"><h4>${bn(t)}-এর নামতা</h4>${Array.from({ length: 10 }, (_, i) => `<button class="tr1" data-say="${bn(t)} গুণ ${bn(i + 1)} সমান ${bn(t * (i + 1))}"><span>${bn(t)} × ${bn(i + 1)}</span><b>${bn(t * (i + 1))}</b></button>`).join("")}</div>`).join("")}</div>
  ${tipBox("ছন্দ করে নামতা বলুন — শিশুরা সুরে তাড়াতাড়ি মনে রাখে। প্রতিদিন আগের নামতাও একবার ঝালাই করুন।", "উত্তরগুলো ঢেকে নিজে বলুন, তারপর মিলিয়ে নিন। একটা নামতা পাকা হলে পরেরটা।")}
  ${nextBtn("এবার খেলি", "quiz")}`;
  wireSay(pn); wireNext(pn, ctx);
}
function tableQuiz(pn, ctx) {
  const { L } = ctx;
  const qs = Array.from({ length: 6 }, () => { const t = L.tables[rnd(0, L.tables.length - 1)], i = rnd(2, 10); return numQ(`<span class="eq2 qeq">${bn(t)} × ${bn(i)} = ?</span>`, t * i, { lo: 0, hi: 100 }); });
  quiz(pn, ctx, qs);
}

/* ---------- ওয়ার্কশিট প্রিন্ট ---------- */
function outline(g, size = 100, sc = "ar") {
  if (sc === "en") return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><text x="50" y="70" text-anchor="middle" font-family="Andika, sans-serif" font-size="${size * .6}" fill="none" stroke="#9AA5A8" stroke-width="1.1" stroke-dasharray="2.4 2.2">${esc(g)}</text></svg>`;
  const bnF = sc === "bn";
  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><text x="50" y="${bnF ? 72 : 62}" text-anchor="middle" ${bnF ? "" : 'dominant-baseline="middle" direction="rtl"'} font-family="${bnF ? "Hind Siliguri, sans-serif" : "Amiri Quran, Amiri, serif"}" font-weight="${bnF ? 600 : 400}" font-size="${size * (bnF ? .62 : .72)}" fill="none" stroke="#9AA5A8" stroke-width="1.1" stroke-dasharray="2.4 2.2">${esc(g)}</text></svg>`;
}
function printSheet(title, glyphs, extra, sc = "ar") {
  const rows = [];
  const set = glyphs.length === 1 ? Array(5).fill(glyphs[0]) : glyphs;
  for (let i = 0; i < set.length; i += 5) rows.push(set.slice(i, i + 5));
  if (glyphs.length === 1) { rows.push(rows[0]); rows.push(rows[0]); }
  $("#print").innerHTML = `
    <div class="ws-head"><b>পাঠশালা · ${esc(title)}</b><span>দারুল ইলম অনলাইন — darulilmonline.com/pathshala</span></div>
    <div class="ws-name">নাম: ______________________ &nbsp;&nbsp; তারিখ: ____________</div>
    ${rows.map(r => `<div class="ws-row${sc !== "ar" ? " ltr" : ""}">${r.map(g => outline(g, 100, sc)).join("")}</div>`).join("")}
    ${extra ? `<div class="ws-row">${extra.map(g => outline(g, 80, sc)).join("")}</div>` : ""}
    <div class="ws-line"></div><div class="ws-line"></div>
    <div class="ws-foot">${sc === "en" ? "বাম দিক থেকে, দাগের উপর দিয়ে লিখুন।" : sc === "bn" ? "দাগের উপর দিয়ে লিখুন — মাত্রা সবশেষে।" : "ডান দিক থেকে বামে, দাগের উপর দিয়ে লিখুন।"} সাদাকায়ে জারিয়া — ফ্রি প্রিন্ট ও বিতরণ করুন।</div>`;
  setTimeout(() => window.print(), 150);
}

updateTrackBtn();
route();
})();
