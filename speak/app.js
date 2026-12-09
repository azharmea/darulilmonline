/* কথা বলি — শূন্য থেকে অনর্গল ইংরেজি ও আরবি · দারুল ইলম অনলাইন · v1
   ডেটা: /speak/data/{en,ar}.json
   অডিও: প্রথমে R2-তে মানুষের রেকর্ড খোঁজে — /m/speak/{en|ar}/index.json (আইডির তালিকা) ও /m/speak/{en|ar}/<আইডি>.mp3
         আইডি = বাক্যের লেখার হ্যাশ (hid)। রেকর্ড না থাকলে ব্রাউজারের ভয়েস (TTS) বাজে। তাই পরে ক্বারীর রেকর্ড এলে শুধু ফাইল আপলোড — কোড বদলাতে হবে না। */
"use strict";
(() => {
const $ = s => document.querySelector(s);
const app = $("#app");
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const BN = n => String(n).replace(/\d/g, d => "০১২৩৪৫৬৭৮৯"[d]);
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a.slice()).slice(0, n);
const uniq = a => [...new Set(a)];

const I = {
  ear: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8.5a4.5 4.5 0 0 1 0 7M18.5 6a8 8 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
  mic: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="2.5" width="6" height="11.5" rx="3" fill="currentColor"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>',
  check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  eye: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" stroke="currentColor" stroke-width="2" fill="none"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>',
  flame: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5c.8 3.6 5.5 5.7 5.5 11a5.5 5.5 0 0 1-11 0c0-3.2 1.8-4.6 2.3-7.3 1.6 1.1 2.7 3 2.7 3s1.6-2.9.5-6.7z" fill="currentColor"/></svg>',
  redo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.5-5.8M4 4v5h5" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  cards: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="13" height="14" rx="3" stroke="currentColor" stroke-width="2" fill="none"/><path d="M8 3h10a3 3 0 0 1 3 3v11" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
  stop: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2.5" fill="currentColor"/></svg>',
  lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="currentColor"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" stroke="currentColor" stroke-width="2" fill="none"/></svg>'
};

/* ---------- সংরক্ষণ (এই ফোন/ব্রাউজারে) ---------- */
const KEY = "dio-speak-v1";
const S = { done: {}, xp: {}, deck: {}, goal: 30, streak: { d: "", n: 0 }, pref: { pr: true, bn: true } };
try { const o = JSON.parse(localStorage.getItem(KEY) || "{}"); Object.assign(S, o); S.pref = Object.assign({ pr: true, bn: true }, o.pref || {}); } catch (_) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (_) {} };
const ymd = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const today = () => ymd(new Date());
const dayAdd = n => { const d = new Date(); d.setDate(d.getDate() + n); return ymd(d); };
const todayXP = () => S.xp[today()] || 0;
const streakNow = () => (S.streak.d === today() || S.streak.d === dayAdd(-1)) ? S.streak.n : 0;
function addXP(n) {
  if (!n) return;
  const t = today();
  S.xp[t] = (S.xp[t] || 0) + n;
  if (S.streak.d !== t) { S.streak.n = S.streak.d === dayAdd(-1) ? S.streak.n + 1 : 1; S.streak.d = t; }
  const keys = Object.keys(S.xp).sort(); while (keys.length > 120) delete S.xp[keys.shift()];
  save(); toast("+" + BN(n) + " XP");
}
let tt = 0;
function toast(m) { const el = $("#toast"); if (!el) return; el.textContent = m; el.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => el.classList.remove("on"), 1400); }

/* ---------- ডেটা ---------- */
const COURSES = {};
async function load(id) {
  if (!/^(en|ar)$/.test(id)) throw new Error("bad");
  if (!COURSES[id]) {
    const r = await fetch("/speak/data/" + id + ".json?v=1");
    if (!r.ok) throw new Error("load");
    const C = await r.json();
    C.lessons = C.levels[0].lessons;
    C.lessons.forEach((L, i) => { L.i = i; });
    COURSES[id] = C;
    manifest(id);
  }
  return COURSES[id];
}
const doneOf = C => (S.done[C.id] = S.done[C.id] || {});
const nextLesson = C => C.lessons.find(L => !doneOf(C)[L.id]) || null;

/* ---------- অডিও: মানুষের রেকর্ড → না থাকলে TTS ---------- */
function hid(t) { const s = String(t).normalize("NFC").trim(); let h = 5381; for (let i = 0; i < s.length; i++) h = (((h << 5) + h) + s.charCodeAt(i)) >>> 0; return h.toString(36); }
const MAN = {};
async function manifest(id) {
  if (id in MAN) return; MAN[id] = null;
  try { const r = await fetch("/m/speak/" + id + "/index.json", { cache: "no-cache" }); if (r.ok) { const a = await r.json(); if (Array.isArray(a)) MAN[id] = new Set(a); } } catch (_) {}
}
const hasTTS = "speechSynthesis" in window;
let VOICES = [];
function loadVoices() { try { VOICES = speechSynthesis.getVoices() || []; } catch (_) { VOICES = []; } }
if (hasTTS) { loadVoices(); try { speechSynthesis.onvoiceschanged = () => { loadVoices(); const n = document.querySelector("[data-voice-note]"); if (n) voiceNote(n); }; } catch (_) {} }
const lg = v => String(v.lang || "").replace("_", "-").toLowerCase();
function voiceFor(tag) {
  const m = VOICES.filter(v => lg(v).startsWith(tag));
  if (!m.length) return null;
  const main = tag === "en" ? "en-us" : "ar-sa";
  return m.find(v => lg(v) === main && /natural|neural|google|online|premium|enhanced/i.test(v.name))
    || m.find(v => lg(v) === main) || m.find(v => /natural|neural|google|online/i.test(v.name)) || m[0];
}
let curAudio = null;
function stopAudio() { try { if (hasTTS) speechSynthesis.cancel(); } catch (_) {} if (curAudio) { try { curAudio.pause(); } catch (_) {} curAudio = null; } document.querySelectorAll(".playing").forEach(e => e.classList.remove("playing")); }
function play(text, C, slow) {
  return new Promise(res => {
    stopAudio();
    let done = false; const fin = () => { if (!done) { done = true; res(); } };
    const id = hid(text), m = MAN[C.id];
    if (m && m.has(id)) {
      const a = new Audio("/m/speak/" + C.id + "/" + id + ".mp3");
      a.playbackRate = slow ? .72 : 1; try { a.preservesPitch = true; } catch (_) {}
      curAudio = a; a.onended = fin; a.onerror = fin; a.play().catch(fin);
      return;
    }
    if (!hasTTS) return fin();
    try {
      const u = new SpeechSynthesisUtterance(text.replace(/[«»"]/g, ""));
      const v = voiceFor(C.tts); if (v) { u.voice = v; u.lang = v.lang; } else u.lang = C.lang;
      u.rate = slow ? .6 : (C.id === "ar" ? .82 : .9);
      u.onend = fin; u.onerror = fin;
      speechSynthesis.speak(u);
      setTimeout(fin, 2500 + text.length * (slow ? 260 : 150));
    } catch (_) { fin(); }
  });
}

/* ---------- মাইক: কথা শুনে মিলিয়ে দেখা ---------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition || null;
let LIS = null;
function stopListen() { if (LIS) { try { LIS.abort(); } catch (_) {} LIS = null; } }
function listen(C) {
  return new Promise((res, rej) => {
    stopAudio(); stopListen();
    let r; try { r = new SR(); } catch (e) { return rej("start"); }
    r.lang = C.lang; r.interimResults = false; r.maxAlternatives = 5; r.continuous = false;
    let got = [], err = null;
    r.onresult = e => { try { got = Array.from(e.results[0]).map(a => a.transcript); } catch (_) {} };
    r.onerror = e => { err = e.error || "x"; };
    r.onend = () => { LIS = null; (err && !got.length) ? rej(err) : res(got); };
    LIS = r;
    try { r.start(); } catch (e) { LIS = null; rej("start"); }
  });
}
const ONES = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
function enNum(n) {
  if (n < 20) return ONES[n];
  if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? " " + ONES[n % 10] : "");
  if (n < 1000) return ONES[Math.floor(n / 100)] + " hundred" + (n % 100 ? " " + enNum(n % 100) : "");
  return String(n).split("").map(d => ONES[+d]).join(" ");
}
const AR_D = ["صفر", "واحد", "اثنان", "ثلاثه", "اربعه", "خمسه", "سته", "سبعه", "ثمانيه", "تسعه", "عشره"];
const EN_CON = [[/\bi'm\b/g, "i am"], [/\b(it|what|that|here|he|she|there|where)'s\b/g, "$1 is"], [/\b(they|we|you)'re\b/g, "$1 are"], [/\b(i|you|he|she|we|they)'ll\b/g, "$1 will"],
  [/\b(i|you|he|she|we|they)'d\b/g, "$1 would"], [/\bdon't\b/g, "do not"], [/\bisn't\b/g, "is not"], [/\bcan't\b/g, "cannot"], [/\bo'clock\b/g, "oclock"], [/\bo clock\b/g, "oclock"],
  [/\bok\b/g, "okay"], [/\bin shaa? allah\b|\binshallah\b|\binsha allah\b/g, "inshaallah"], [/\bmasha allah\b|\bmashallah\b/g, "mashaallah"], [/\bal ?hamdu ?lill?ah\b/g, "alhamdulillah"]];
function norm(s, id) {
  s = String(s).toLowerCase().normalize("NFC");
  if (id === "ar") {
    s = s.replace(/[ً-ٰٟـ]/g, "").replace(/[أإآٱ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/ؤ/g, "و").replace(/ئ/g, "ي");
    s = s.replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d));
    s = s.replace(/\d+/g, m => (m.length > 2 || m[0] === "0") ? m.split("").map(d => AR_D[+d]).join(" ") : (AR_D[+m] || m));
    s = s.replace(/[^\p{L}\p{N} ]+/gu, " ");
  } else {
    s = s.replace(/[’‘`]/g, "'").replace(/-/g, " ");
    s = s.replace(/(\d+):(\d+)/g, "$1 $2");
    s = s.replace(/\d+/g, m => (m.length > 3 || m[0] === "0") ? m.split("").map(d => ONES[+d]).join(" ") : enNum(+m));
    s = s.replace(/[^\p{L}\p{N}' ]+/gu, " ").replace(/\s+/g, " ").trim();
    for (const [a, b] of EN_CON) s = s.replace(a, b);
    s = s.replace(/'/g, "");
  }
  return s.replace(/\s+/g, " ").trim();
}
function lev(a, b) {
  if (a === b) return 0; if (!a.length) return b.length; if (!b.length) return a.length;
  let p = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; }
  return p[b.length];
}
const sim = (a, b) => { const m = Math.max(a.length, b.length); return m ? 1 - lev(a, b) / m : 1; };
function grade(target, heard, id) {
  const toks = target.split(/\s+/).filter(Boolean);
  const H = norm(heard, id).split(" ").filter(Boolean);
  let p = 0, hit = 0, n = 0;
  const marks = toks.map(tk => {
    const tw = norm(tk, id).split(" ").filter(Boolean);
    if (!tw.length) return null;
    n++;
    const k = tw.length, want = tw.join("");
    for (let j = p; j < Math.min(H.length, p + 4); j++) {
      if (want.length >= 4 && H[j].length > want.length && H[j].includes(want)) { p = j; hit++; return true; }
      for (const kk of uniq([k, Math.max(1, k - 1), k + 1])) {
        const cand = H.slice(j, j + kk).join("");
        if (cand && sim(want, cand) >= (want.length <= 3 ? .66 : want.length <= 5 ? .72 : .78)) { p = j + kk; hit++; return true; }
      }
    }
    return false;
  });
  const ws = n ? hit / n : 0;
  const cs = sim(norm(target, id).replace(/ /g, ""), H.join(""));
  return { score: Math.max(ws, cs * .98), marks, toks };
}
function bestGrade(target, alts, id) {
  let best = null, said = "";
  for (const a of alts) { const g = grade(target, a, id); if (!best || g.score > best.score) { best = g; said = a; } }
  return best ? Object.assign(best, { said }) : null;
}
const MIC_ERR = {
  "not-allowed": "মাইকের অনুমতি দেওয়া নেই। ঠিকানার পাশের তালা/সেটিংস আইকনে চাপ দিয়ে মাইক্রোফোন \"Allow\" করুন।",
  "service-not-allowed": "এই ব্রাউজারে মাইক-যাচাই বন্ধ আছে। Android-এ Google Chrome দিয়ে খুলুন।",
  "no-speech": "কিছু শোনা যায়নি। মাইক বোতাম চেপে স্পষ্ট করে বলুন।",
  "audio-capture": "মাইক্রোফোন পাওয়া যায়নি।",
  "network": "মাইক-যাচাইয়ের জন্য ইন্টারনেট সংযোগ লাগে।",
  "language-not-supported": "এই ফোনে এই ভাষার কথা-যাচাই নেই। Google অ্যাপ আপডেট করে দেখুন।"
};

/* ---------- ছোট সাহায্যকারী ---------- */
const T = (C, t, cls = "") => `<span class="tg tg-${C.id} ${cls}" lang="${C.id}" dir="${C.dir}">${esc(t)}</span>`;
const sayB = (t, label = "শুনুন", cls = "") => `<button class="btn btn-s ${cls}" type="button" data-act="say" data-t="${esc(t)}">${I.ear}<span>${label}</span></button>`;
const slowB = t => `<button class="btn btn-s btn-ghost" type="button" data-act="slow" data-t="${esc(t)}">ধীরে</button>`;
const pct = x => BN(Math.round(x * 100)) + "%";
const lessonPct = (C, L) => { const d = doneOf(C)[L.id]; return d ? d.s : null; };
function dueOf(id) { const t = today(); return Object.values(S.deck).filter(c => c.c === id && c.due <= t); }
function deckOf(id) { return Object.values(S.deck).filter(c => c.c === id); }
function voiceNote(el) {
  const id = el.dataset.voiceNote;
  if (!hasTTS) { el.innerHTML = `<b>শোনার সুবিধা নেই:</b> এই ব্রাউজার কথা বলতে পারে না। Google Chrome দিয়ে খুলুন।`; el.hidden = false; return; }
  if (VOICES.length && !voiceFor(id === "ar" ? "ar" : "en")) {
    el.innerHTML = id === "ar"
      ? `<b>আরবি ভয়েস পাওয়া যায়নি।</b> ফোনের Settings → "Text-to-speech" → Google → ভাষা: <b>Arabic</b> ডাউনলোড করুন, তারপর পাতাটি আবার খুলুন।`
      : `<b>ইংরেজি ভয়েস পাওয়া যায়নি।</b> ফোনের Settings → "Text-to-speech" থেকে English (US) ভয়েস চালু করুন।`;
    el.hidden = false;
  } else el.hidden = true;
}
const micNote = () => SR ? "" : `<div class="note warn"><b>মাইকে বলে যাচাই এই ব্রাউজারে নেই।</b> Android ফোনে Google Chrome দিয়ে খুললে উচ্চারণ যাচাই হবে। এখানে শুনে নিজে জোরে বলে অনুশীলন করুন।</div>`;
let RUN = 0;

/* ---------- রাউটার ---------- */
function setNav(k) { document.querySelectorAll(".tnav a").forEach(a => a.classList.toggle("on", a.dataset.nav === k)); }
async function route() {
  RUN++; stopAudio(); stopListen();
  const p = (location.hash.slice(1) || "/").split("/").filter(Boolean);
  try {
    if (!p.length) { setNav("home"); await home(); }
    else if (p[0] === "c") { setNav(p[1]); await courseView(p[1]); }
    else if (p[0] === "l") { setNav(p[1]); await lessonView(p[1], p[2]); }
    else if (p[0] === "r") { setNav(p[1]); await reviewView(p[1]); }
    else { location.hash = "#/"; return; }
  } catch (e) {
    app.innerHTML = `<div class="empty"><h2>পাতাটি খোলা গেল না</h2><p>ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।</p><a class="btn btn-gold" href="#/">কথা বলি — শুরুর পাতা</a></div>`;
  }
  window.scrollTo(0, 0);
}
addEventListener("hashchange", route);

/* ---------- শুরুর পাতা ---------- */
function ring(v, max) {
  const r = 26, c = 2 * Math.PI * r, f = Math.min(1, v / max);
  return `<svg class="ring" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="${r}" class="r0"/><circle cx="32" cy="32" r="${r}" class="r1" stroke-dasharray="${(c * f).toFixed(1)} ${c.toFixed(1)}"/></svg>`;
}
async function home() {
  const [en, ar] = await Promise.all([load("en"), load("ar")]);
  const card = (C, g) => {
    const tot = C.lessons.length, dn = C.lessons.filter(L => doneOf(C)[L.id]).length, nx = nextLesson(C), due = dueOf(C.id).length;
    return `<article class="ccard cc-${C.id}">
      <a class="cc-main" href="#/c/${C.id}">
        <div class="cc-glyph" lang="${C.id}" dir="${C.dir}">${g}</div>
        <div class="cc-txt"><h3>${esc(C.t)}</h3><p>${esc(C.sub)}</p></div>
      </a>
      <div class="cc-prog"><div class="pbar"><i style="width:${Math.round(dn / tot * 100)}%"></i></div><small>A1 · ${BN(tot)}টি পাঠের মধ্যে ${BN(dn)}টি শেষ</small></div>
      <div class="cc-act">
        <a class="btn btn-gold" href="${nx ? `#/l/${C.id}/${nx.id}` : `#/c/${C.id}`}">${dn ? (nx ? "চালিয়ে যান" : "কোর্স দেখুন") : "শুরু করুন"} ${I.arrow}</a>
        ${due ? `<a class="btn btn-ghost" href="#/r/${C.id}">${I.cards} রিভিউ <b class="pill">${BN(due)}</b></a>` : ""}
      </div>
    </article>`;
  };
  const tx = todayXP(), st = streakNow(), goals = [10, 20, 30, 50];
  app.innerHTML = `
  <section class="hero">
    <div class="hero-t">
      <span class="eyebrow">ফ্রি · বাংলা মাধ্যমে · সাদাকায়ে জারিয়া</span>
      <h1>শূন্য থেকে <em>অনর্গল</em> কথা বলা</h1>
      <p>ইংরেজি ও আরবি — বাস্তব জীবনের সংলাপে ধাপে ধাপে। প্রতিটি বাক্য শুনুন, মাইকে বলুন, সাথে সাথে দেখুন কোন শব্দ ঠিক হলো।</p>
    </div>
    <div class="wave" aria-hidden="true">${Array.from({ length: 28 }, (_, i) => `<i style="--d:${(i * 0.09).toFixed(2)}s;--h:${[30, 55, 80, 45, 95, 60, 35, 70][i % 8]}%"></i>`).join("")}</div>
  </section>
  <section class="stats" aria-label="আজকের অগ্রগতি">
    <div class="st"><span class="st-i fl">${I.flame}</span><div><b>${BN(st)} দিন</b><small>টানা শেখা</small></div></div>
    <div class="st">${ring(tx, S.goal)}<div><b>${BN(tx)} / ${BN(S.goal)} XP</b><small>আজকের লক্ষ্য ${tx >= S.goal ? "পূর্ণ — আলহামদুলিল্লাহ" : ""}</small></div></div>
    <div class="st goal"><small>দৈনিক লক্ষ্য</small><div class="seg">${goals.map(g => `<button type="button" data-act="goal" data-g="${g}" class="${S.goal === g ? "on" : ""}">${BN(g)}</button>`).join("")}</div></div>
  </section>
  <section class="courses">${card(en, "Aa")}${card(ar, "ع")}</section>
  <section class="how">
    <h2>প্রতিটি পাঠে যা যা থাকবে</h2>
    <ol class="steps">
      <li><b>শব্দ</b><span>নতুন শব্দ — বাংলা উচ্চারণ ও অর্থসহ, শুনে শিখুন।</span></li>
      <li><b>সংলাপ</b><span>বাস্তব পরিস্থিতির কথোপকথন — বাজার, অফিস, এয়ারপোর্ট, ডাক্তার।</span></li>
      <li><b>বলুন</b><span>মাইকে বলুন — কোন শব্দ ঠিক, কোনটা আবার বলতে হবে, সাথে সাথে দেখুন।</span></li>
      <li><b>অনুশীলন</b><span>অর্থ মেলানো, শুনে চেনা, শব্দ সাজিয়ে বাক্য বানানো।</span></li>
      <li><b>রোল-প্লে</b><span>সংলাপে আপনি একজন চরিত্র — নিজে বলে আলাপ চালিয়ে যান।</span></li>
      <li><b>রিভিউ</b><span>শেখা বাক্য ভুলে যাওয়ার ঠিক আগে আবার সামনে আসবে।</span></li>
    </ol>
  </section>
  <section class="road">
    <h2>শূন্য থেকে অনর্গল — চার ধাপ</h2>
    <div class="lv4"><div><b>A1</b><span>শুরু থেকে</span><em>চালু</em></div><div><b>A2</b><span>প্রাথমিক কথোপকথন</span></div><div><b>B1</b><span>আত্মবিশ্বাসী কথা</span></div><div><b>B2</b><span>অনর্গল</span></div></div>
    <p class="muted">আন্তর্জাতিক মান (CEFR) অনুযায়ী সাজানো। আরবিতে পরে যোগ হবে "প্রবাসী আরবি" — সৌদি কথ্য আরবি।</p>
  </section>
  ${micNote()}
  <p class="muted small">আপনার অগ্রগতি এই ফোন/ব্রাউজারেই সংরক্ষিত থাকে — কোনো অ্যাকাউন্ট লাগে না।</p>`;
}

/* ---------- কোর্সের পাতা ---------- */
async function courseView(id) {
  const C = await load(id);
  const lv = C.levels[0], D = doneOf(C), nx = nextLesson(C), dn = C.lessons.filter(L => D[L.id]).length, due = dueOf(id).length, dk = deckOf(id).length;
  const lcard = L => {
    const s = lessonPct(C, L), isNext = nx && nx.id === L.id;
    return `<a class="lcard ${s != null ? "done" : ""} ${isNext ? "next" : ""}" href="#/l/${id}/${L.id}">
      <span class="ln">${s != null ? I.check : BN(L.i + 1)}</span>
      <span class="lt"><b>${esc(L.t)}</b><small>${esc(L.g)}</small></span>
      <span class="ls">${s != null ? pct(s) : (isNext ? "এখন" : "")}</span></a>`;
  };
  app.innerHTML = `
  <a class="back" href="#/">${I.back} কথা বলি</a>
  <section class="chead cc-${id}">
    <div class="cc-glyph" lang="${id}" dir="${C.dir}">${id === "ar" ? "ع" : "Aa"}</div>
    <div class="ch-t"><h1>${esc(C.t)}</h1><p>${esc(C.sub)}</p>
      <div class="cc-prog"><div class="pbar"><i style="width:${Math.round(dn / C.lessons.length * 100)}%"></i></div><small>${BN(dn)} / ${BN(C.lessons.length)} পাঠ · রিভিউতে ${BN(dk)}টি বাক্য</small></div>
    </div>
    <div class="ch-a">
      ${nx ? `<a class="btn btn-gold" href="#/l/${id}/${nx.id}">${dn ? "চালিয়ে যান" : "প্রথম পাঠ শুরু"} ${I.arrow}</a>` : `<span class="badge ok">${I.check} A1 সম্পূর্ণ — আলহামদুলিল্লাহ</span>`}
      <a class="btn ${due ? "btn-teal" : "btn-ghost"}" href="#/r/${id}">${I.cards} রিভিউ ${due ? `<b class="pill">${BN(due)}</b>` : ""}</a>
    </div>
  </section>
  <div class="note" data-voice-note="${id}" hidden></div>
  ${micNote()}
  <section class="lvl">
    <header class="lvl-h"><span class="lvl-id">${lv.id}</span><div><h2>${esc(lv.t)}</h2><p>${esc(lv.d)}</p></div></header>
    ${lv.units.map(u => `<div class="unit"><h3><span>ইউনিট ${BN(u.n)}</span> ${esc(u.t)}</h3><p>${esc(u.d)}</p>
      <div class="lgrid">${C.lessons.filter(L => L.u === u.n).map(lcard).join("")}</div></div>`).join("")}
  </section>
  ${C.levels.slice(1).map(l => `<section class="lvl soon">
    <header class="lvl-h"><span class="lvl-id">${esc(l.id === "SA" ? "SA" : l.id)}</span><div><h2>${esc(l.t)} <span class="badge">${I.lock} শীঘ্রই</span></h2><p>${esc(l.d)}</p></div></header>
    <div class="chips">${l.plan.map(x => `<span>${esc(x)}</span>`).join("")}</div></section>`).join("")}`;
  const vn = app.querySelector("[data-voice-note]"); if (vn) voiceNote(vn);
}

/* ---------- পাঠ ---------- */
const STEPS = ["শব্দ", "সংলাপ", "বলুন", "অনুশীলন", "রোল-প্লে"];
let LS = null;
async function lessonView(id, lid) {
  const C = await load(id);
  const L = C.lessons.find(x => x.id === lid);
  if (!L) { location.hash = "#/c/" + id; return; }
  RV = null;
  LS = { C, L, step: 0, sp: {}, ki: 0, quiz: null, role: null, finished: false, xp0: 0 };
  app.innerHTML = `
  <a class="back" href="#/c/${id}">${I.back} ${esc(C.t)} · সব পাঠ</a>
  <header class="lhead">
    <small>A1 · ইউনিট ${BN(L.u)} · পাঠ ${BN(L.i + 1)}</small>
    <h1>${esc(L.t)}</h1>
    <p><b>লক্ষ্য:</b> ${esc(L.g)}</p>
  </header>
  <nav class="stepper" aria-label="পাঠের ধাপ">${STEPS.map((s, i) => `<button type="button" data-act="step" data-s="${i}"><i>${BN(i + 1)}</i><span>${s}</span></button>`).join("")}</nav>
  <div class="note" data-voice-note="${id}" hidden></div>
  <section id="stage" class="stage"></section>`;
  voiceNote(app.querySelector("[data-voice-note]"));
  renderStage();
}
function goStep(n) { RUN++; stopAudio(); stopListen(); LS.step = n; renderStage(); const s = $(".stepper"); if (s) window.scrollTo({ top: Math.max(0, s.offsetTop - 80), behavior: "smooth" }); }
function renderStage() {
  const st = $("#stage"); if (!st || !LS) return;
  document.querySelectorAll(".stepper button").forEach((b, i) => { b.classList.toggle("on", i === LS.step); b.classList.toggle("past", i < LS.step || (LS.finished && i <= 4)); });
  if (LS.finished) return st.innerHTML = finishHTML();
  st.innerHTML = [wordsHTML, dialogHTML, speakHTML, practiceHTML, roleHTML][LS.step]();
  if (LS.step === 4 && LS.role && LS.role.on) roleRun();
}
const nextBtn = (label, act = "next") => `<div class="snext"><button class="btn btn-gold btn-l" type="button" data-act="${act}">${label} ${I.arrow}</button></div>`;

/* ধাপ ১ — শব্দ */
function wordsHTML() {
  const { C, L } = LS;
  return `<div class="scene"><b>পরিস্থিতি:</b> ${esc(L.sc)}</div>
  <h2 class="sh">নতুন শব্দ <small>কার্ডে চাপ দিলে শুনবেন</small></h2>
  <div class="wgrid">${L.w.map(w => `<button class="wcard" type="button" data-act="say" data-t="${esc(w[0])}">
      ${T(C, w[0], "big")}<span class="pr">${esc(w[1])}</span><span class="mn">${esc(w[2])}</span><span class="wi">${I.ear}</span></button>`).join("")}</div>
  ${nextBtn("পরের ধাপ: সংলাপ")}`;
}

/* ধাপ ২ — সংলাপ + নিয়ম */
function bubble(C, L, l, i, extra = "") {
  const me = l[0] === L.me;
  return `<div class="bub ${me ? "me" : "you"} ${extra}" data-i="${i}">
    <span class="who">${esc(L.nm[l[0]])}${me && L.nm[l[0]] !== "আপনি" ? " · আপনি" : ""}</span>
    <button class="bt" type="button" data-act="line" data-i="${i}">${T(C, l[1])}</button>
    ${S.pref.pr ? `<span class="pr">${esc(l[2])}</span>` : ""}${S.pref.bn ? `<span class="mn">${esc(l[3])}</span>` : ""}
    <span class="bb">${sayB(l[1], "শুনুন", "btn-xs")}${slowB(l[1])}</span></div>`;
}
function dialogHTML() {
  const { C, L } = LS;
  return `<div class="scene"><b>পরিস্থিতি:</b> ${esc(L.sc)}</div>
  <div class="dtools">
    <button class="btn btn-teal" type="button" data-act="playall">${I.play}<span>পুরো সংলাপ শুনুন</span></button>
    <label class="tg2"><input type="checkbox" data-act="pref" data-k="pr" ${S.pref.pr ? "checked" : ""}> উচ্চারণ</label>
    <label class="tg2"><input type="checkbox" data-act="pref" data-k="bn" ${S.pref.bn ? "checked" : ""}> অর্থ</label>
  </div>
  <div class="chat">${L.d.map((l, i) => bubble(C, L, l, i)).join("")}</div>
  <aside class="tip"><h3>নিয়ম শিখি: ${esc(L.tip.t)}</h3><p>${esc(L.tip.b)}</p>
    <ul>${L.tip.ex.map(e => `<li><button class="bt" type="button" data-act="say" data-t="${esc(e[0])}">${T(C, e[0])}</button><span>${esc(e[1])}</span></li>`).join("")}</ul></aside>
  ${nextBtn("পরের ধাপ: মাইকে বলুন")}`;
}
async function playAll() {
  const { C, L } = LS, my = ++RUN, btn = app.querySelector('[data-act="playall"]');
  if (btn) { btn.dataset.act = "stopall"; btn.innerHTML = `${I.stop}<span>থামান</span>`; }
  for (let i = 0; i < L.d.length; i++) {
    if (my !== RUN) return;
    const b = app.querySelector(`.chat .bub[data-i="${i}"]`);
    document.querySelectorAll(".chat .bub").forEach(x => x.classList.remove("act"));
    if (b) { b.classList.add("act"); b.scrollIntoView({ block: "nearest", behavior: "smooth" }); }
    await play(L.d[i][1], C);
    await new Promise(r => setTimeout(r, 350));
  }
  if (my !== RUN) return;
  document.querySelectorAll(".chat .bub").forEach(x => x.classList.remove("act"));
  if (btn) { btn.dataset.act = "playall"; btn.innerHTML = `${I.play}<span>আবার শুনুন</span>`; }
}

/* ধাপ ৩ — মাইকে বলা */
function speakHTML() {
  const { C, L } = LS, i = LS.ki, k = L.k[i], best = LS.sp[i];
  return `<div class="spk">
    <div class="spk-top"><span>বাক্য ${BN(i + 1)} / ${BN(L.k.length)}</span><div class="dots">${L.k.map((_, j) => `<i class="${LS.sp[j] != null ? (LS.sp[j] >= .7 ? "ok" : "mid") : ""} ${j === i ? "cur" : ""}"></i>`).join("")}</div></div>
    <p class="spk-bn">${esc(k[2])}</p>
    <div class="spk-tg">${T(C, k[0], "huge")}</div>
    <p class="spk-pr">${esc(k[1])}</p>
    <div class="spk-b">${sayB(k[0], "শুনুন")}${slowB(k[0])}</div>
    ${micBlock(k[0])}
    <div class="res" id="res">${best != null ? `<p class="muted">এই বাক্যে আপনার সেরা: <b>${pct(best)}</b></p>` : ""}</div>
    <div class="spk-nav">
      <button class="btn btn-ghost" type="button" data-act="kprev" ${i ? "" : "disabled"}>${I.back} আগেরটা</button>
      ${i < L.k.length - 1 ? `<button class="btn btn-teal" type="button" data-act="knext">পরের বাক্য ${I.arrow}</button>` : `<button class="btn btn-gold" type="button" data-act="next">পরের ধাপ: অনুশীলন ${I.arrow}</button>`}
    </div></div>`;
}
function micBlock(t) {
  if (SR) return `<div class="micw"><button class="mic" type="button" data-act="mic" data-t="${esc(t)}" aria-label="মাইকে বলুন">${I.mic}</button><span class="mic-l">চাপ দিয়ে বলুন</span></div>`;
  return `<div class="self"><p>শুনে নিজে জোরে বলুন, তারপর আবার শুনে মিলিয়ে নিন।</p>
    <div><button class="btn btn-teal" type="button" data-act="selfok" data-t="${esc(t)}">${I.check} মিলেছে</button> ${sayB(t, "আবার শুনি", "btn-ghost")}</div></div>`;
}
function resultHTML(g, C) {
  const s = g.score, cls = s >= .7 ? "ok" : s >= .45 ? "mid" : "bad";
  const msg = s >= .9 ? "আলহামদুলিল্লাহ! একদম ঠিক।" : s >= .7 ? "আলহামদুলিল্লাহ, ভালো হয়েছে!" : s >= .45 ? "কাছাকাছি! লাল শব্দগুলো আবার বলুন।" : "আবার চেষ্টা করুন — আগে শুনে নিন, তারপর ধীরে বলুন।";
  return `<div class="rbox ${cls}">
    <div class="rs"><b>${pct(s)}</b><span>${msg}</span></div>
    <p class="rw" dir="${C.dir}" lang="${C.id}">${g.toks.map((t, i) => g.marks[i] === null ? esc(t) : `<span class="${g.marks[i] ? "w-ok" : "w-no"}">${esc(t)}</span>`).join(" ")}</p>
    <p class="said">যা শোনা গেছে: <span lang="${C.id}" dir="${C.dir}">${esc(g.said || "—")}</span></p></div>`;
}
async function doMic(btn, target, resEl, onDone) {
  if (btn.classList.contains("on")) { stopListen(); return; }
  btn.classList.add("on"); const lab = btn.parentElement.querySelector(".mic-l"); if (lab) lab.textContent = "শুনছি… এখন বলুন";
  try {
    const C = LS ? LS.C : CUR_RC;
    const alts = await listen(C);
    const g = bestGrade(target, alts.length ? alts : [""], C.id);
    resEl.innerHTML = resultHTML(g, C);
    onDone && onDone(g.score);
  } catch (e) {
    resEl.innerHTML = e === "aborted" ? "" : `<div class="rbox bad"><p>${esc(MIC_ERR[e] || "মাইক চালু করা গেল না। আবার চেষ্টা করুন।")}</p></div>`;
  } finally { btn.classList.remove("on"); if (lab) lab.textContent = "চাপ দিয়ে বলুন"; }
}
function recordSpeak(i, s) {
  const prev = LS.sp[i]; LS.sp[i] = Math.max(prev || 0, s);
  if (s >= .7 && !(prev >= .7)) addXP(2);
  const dots = app.querySelectorAll(".spk .dots i"); if (dots[i]) dots[i].className = (LS.sp[i] >= .7 ? "ok" : "mid") + " cur";
}

/* ধাপ ৪ — অনুশীলন */
const toks = t => t.split(/\s+/).filter(Boolean);
function makeQuiz() {
  const { L } = LS, W = shuffle(L.w.slice()), K = shuffle(L.k.slice()), q = [];
  W.slice(0, 3).forEach(w => q.push({ k: "mean", w, a: w[2], o: shuffle([w[2], ...pick(L.w.filter(x => x !== w).map(x => x[2]), 3)]) }));
  W.slice(3, 5).forEach(w => q.push({ k: "rev", w, a: w[0], o: shuffle([w[0], ...pick(L.w.filter(x => x !== w).map(x => x[0]), 3)]) }));
  K.slice(0, 2).forEach(k => q.push({ k: "listen", w: k, a: k[0], o: shuffle([k[0], ...pick(L.k.filter(x => x !== k).map(x => x[0]), 2)]) }));
  shuffle(L.k.filter(k => toks(k[0]).length >= 3)).slice(0, 2).forEach(k => q.push({ k: "build", w: k, a: k[0], pool: shuffle(toks(k[0]).map((t, i) => ({ t, i }))), ans: [] }));
  const order = []; const g = { mean: [], rev: [], listen: [], build: [] }; q.forEach(x => g[x.k].push(x));
  while (q.length && order.length < q.length) for (const k of ["mean", "listen", "rev", "build"]) if (g[k].length) order.push(g[k].shift());
  return { q: order, i: 0, ok: 0, total: order.length, answered: false, retried: 0 };
}
function practiceHTML() {
  const { C } = LS;
  if (!LS.quiz) LS.quiz = makeQuiz();
  const Q = LS.quiz;
  if (Q.i >= Q.q.length) {
    return `<div class="qdone"><div class="big-ok">${I.check}</div><h2>অনুশীলন শেষ</h2><p>${BN(Q.total)}টি প্রশ্নে প্রথম চেষ্টায় সঠিক: <b>${BN(Q.ok)}টি</b></p>
      <button class="btn btn-ghost" type="button" data-act="qagain">${I.redo} আবার অনুশীলন</button></div>${nextBtn("পরের ধাপ: রোল-প্লে")}`;
  }
  const x = Q.q[Q.i], prog = `<div class="qbar"><i style="width:${Math.round(Q.i / Q.q.length * 100)}%"></i></div>`;
  let body = "";
  if (x.k === "mean") body = `<p class="qh">এই শব্দের অর্থ কী?</p><div class="qq">${T(C, x.w[0], "huge")} ${sayB(x.w[0], "শুনুন", "btn-xs")}</div>
    <div class="opts">${x.o.map(o => `<button class="opt" type="button" data-act="ans" data-v="${esc(o)}">${esc(o)}</button>`).join("")}</div>`;
  else if (x.k === "rev") body = `<p class="qh">"${esc(x.w[2])}" — ${C.id === "ar" ? "আরবিতে" : "ইংরেজিতে"} কোনটি?</p>
    <div class="opts">${x.o.map(o => `<button class="opt" type="button" data-act="ans" data-v="${esc(o)}">${T(C, o)}</button>`).join("")}</div>`;
  else if (x.k === "listen") body = `<p class="qh">শুনুন, তারপর যা শুনলেন তা বেছে নিন</p>
    <div class="qq"><button class="btn btn-teal btn-l" type="button" data-act="say" data-t="${esc(x.w[0])}">${I.ear}<span>শুনুন</span></button> ${slowB(x.w[0])}</div>
    <div class="opts">${x.o.map(o => `<button class="opt" type="button" data-act="ans" data-v="${esc(o)}">${T(C, o)}</button>`).join("")}</div>`;
  else body = `<p class="qh">শব্দ সাজিয়ে বাক্য বানান: "${esc(x.w[2])}"</p>
    <div class="build ans" dir="${C.dir}">${x.ans.map((p, j) => `<button class="tile" type="button" data-act="tback" data-j="${j}" lang="${C.id}">${esc(p.t)}</button>`).join("") || `<span class="ph">নিচের শব্দে চাপ দিন</span>`}</div>
    <div class="build pool" dir="${C.dir}">${x.pool.map((p, j) => `<button class="tile" type="button" data-act="tput" data-j="${j}" lang="${C.id}">${esc(p.t)}</button>`).join("")}</div>
    <div class="snext"><button class="btn btn-teal" type="button" data-act="bcheck" ${x.pool.length ? "disabled" : ""}>যাচাই করুন</button></div>`;
  return `<div class="quiz">${prog}<div class="qn">প্রশ্ন ${BN(Q.i + 1)} / ${BN(Q.q.length)}</div>${body}<div id="qfb"></div></div>`;
}
function answer(v) {
  const Q = LS.quiz, x = Q.q[Q.i]; if (Q.answered) return; Q.answered = true;
  const ok = v === x.a;
  app.querySelectorAll(".opt").forEach(b => { const bv = b.dataset.v; b.disabled = true; if (bv === x.a) b.classList.add("right"); else if (bv === v) b.classList.add("wrong"); });
  if (ok) { if (!x.retry) { Q.ok++; } addXP(1); } else if (!x.retry) { Q.q.push(Object.assign({}, x, { retry: 1, pool: x.pool ? shuffle(toks(x.a).map((t, i) => ({ t, i }))) : undefined, ans: [] })); }
  play(x.k === "mean" ? x.w[0] : x.a, LS.C);
  $("#qfb").innerHTML = `<div class="fb ${ok ? "ok" : "bad"}"><b>${ok ? "আলহামদুলিল্লাহ, সঠিক!" : "সঠিক উত্তর:"}</b>
    ${ok ? "" : (x.k === "mean" ? esc(x.a) : T(LS.C, x.a))}${x.k !== "mean" ? `<small>${esc(x.w[2])}</small>` : ""}
    ${ok ? "" : `<small>এটি একটু পরে আবার আসবে।</small>`}
    <button class="btn btn-gold" type="button" data-act="qnext">পরেরটা ${I.arrow}</button></div>`;
}

/* ধাপ ৫ — রোল-প্লে */
function roleHTML() {
  const { C, L } = LS;
  if (!LS.role) LS.role = { on: false, i: 0, wait: false };
  const R = LS.role;
  if (!R.on) return `<div class="rintro"><h2>এবার আপনার পালা</h2>
      <p>${esc(L.sc)}</p>
      <p>এই আলাপে আপনি <b>${esc(L.nm[L.me])}</b>। অন্যজন নিজে থেকে বলবে; আপনার লাইন এলে বাংলা অর্থ দেখে ${C.id === "ar" ? "আরবিতে" : "ইংরেজিতে"} বলুন। আটকে গেলে "সাহায্য" চাপুন।</p>
      <button class="btn btn-gold btn-l" type="button" data-act="rstart">${I.play} রোল-প্লে শুরু করুন</button></div>`;
  const shown = L.d.slice(0, R.i).map((l, i) => bubble(C, L, l, i)).join("");
  let cur = "";
  if (R.i >= L.d.length) cur = `<div class="rend"><div class="big-ok">${I.check}</div><h2>আলহামদুলিল্লাহ! পুরো আলাপ আপনি চালিয়ে নিলেন।</h2>
      <button class="btn btn-ghost" type="button" data-act="rredo">${I.redo} আবার রোল-প্লে</button></div>${nextBtn("পাঠ শেষ করুন", "finish")}`;
  else if (L.d[R.i][0] === L.me) {
    const l = L.d[R.i];
    cur = `<div class="turn"><span class="who">আপনার পালা — বলুন:</span><p class="tbn">${esc(l[3])}</p>
      <div class="hint" id="hint" hidden>${T(C, l[1])}<span class="pr">${esc(l[2])}</span></div>
      ${SR ? `<div class="micw"><button class="mic" type="button" data-act="rmic" data-t="${esc(l[1])}" aria-label="মাইকে বলুন">${I.mic}</button><span class="mic-l">চাপ দিয়ে বলুন</span></div>` : ""}
      <div class="res" id="res"></div>
      <div class="tb"><button class="btn btn-ghost btn-s" type="button" data-act="hint">${I.eye} সাহায্য</button>${sayB(l[1], "শুনে নিন", "btn-ghost")}
        <button class="btn ${SR ? "btn-ghost" : "btn-teal"} btn-s" type="button" data-act="rok">${SR ? "পরেরটা" : `${I.check} বলেছি`}</button></div></div>`;
  } else cur = `<div class="typing"><i></i><i></i><i></i></div>`;
  return `<div class="chat role">${shown}${cur}</div>`;
}
async function roleRun() {
  const { C, L } = LS, R = LS.role, my = RUN;
  while (R.i < L.d.length && L.d[R.i][0] !== L.me) {
    await new Promise(r => setTimeout(r, 450));
    if (my !== RUN) return;
    const l = L.d[R.i]; R.i++;
    $("#stage").innerHTML = roleHTML();
    const b = app.querySelector(`.chat .bub[data-i="${R.i - 1}"]`); if (b) { b.classList.add("act"); b.scrollIntoView({ block: "center", behavior: "smooth" }); }
    await play(l[1], C);
    if (my !== RUN) return;
  }
  $("#stage").innerHTML = roleHTML();
  const t = app.querySelector(".turn, .rend"); if (t) t.scrollIntoView({ block: "center", behavior: "smooth" });
}
function roleAdvance() { RUN++; LS.role.i++; renderStage(); }

/* শেষ */
function finishLesson() {
  const { C, L } = LS;
  const vals = Object.values(LS.sp), sp = vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : null;
  const qz = LS.quiz && LS.quiz.total ? LS.quiz.ok / LS.quiz.total : null;
  const parts = [sp, qz].filter(x => x != null), score = parts.length ? parts.reduce((a, b) => a + b, 0) / parts.length : 1;
  const D = doneOf(C), first = !D[L.id];
  D[L.id] = { s: Math.max(score, D[L.id] ? D[L.id].s : 0), t: today() };
  let added = 0;
  for (const k of L.k) { const key = C.id + ":" + hid(k[0]); if (!S.deck[key]) { S.deck[key] = { c: C.id, t: k[0], p: k[1], b: k[2], l: L.id, box: 0, due: dayAdd(1) }; added++; } }
  save();
  addXP(first ? 20 : 5);
  LS.finished = { score, sp, qz, added, first };
  RUN++; stopAudio(); renderStage();
}
function finishHTML() {
  const { C, L } = LS, F = LS.finished, nx = C.lessons[L.i + 1];
  return `<div class="fin"><div class="big-ok">${I.check}</div><h2>আলহামদুলিল্লাহ! "${esc(L.t)}" পাঠ সম্পন্ন</h2>
    <div class="fstats">
      <div><b>${F.sp != null ? pct(F.sp) : "—"}</b><small>উচ্চারণ</small></div>
      <div><b>${F.qz != null ? pct(F.qz) : "—"}</b><small>অনুশীলন</small></div>
      <div><b>+${BN(F.first ? 20 : 5)}</b><small>XP</small></div>
    </div>
    <p>${F.added ? `${BN(F.added)}টি মূল বাক্য রিভিউতে যোগ হলো — কাল থেকে মনে করিয়ে দেওয়া হবে, ইনশাআল্লাহ।` : "এই পাঠের বাক্যগুলো আগেই রিভিউতে আছে।"}</p>
    <div class="fbtn">${nx ? `<a class="btn btn-gold btn-l" href="#/l/${C.id}/${nx.id}">পরের পাঠ: ${esc(nx.t)} ${I.arrow}</a>` : `<a class="btn btn-gold btn-l" href="#/c/${C.id}">A1 সম্পূর্ণ — কোর্সে ফিরুন</a>`}
    <a class="btn btn-ghost" href="#/c/${C.id}">সব পাঠ</a></div></div>`;
}

/* ---------- রিভিউ (ভুলে যাওয়ার আগে মনে করা) ---------- */
const BOX = [1, 2, 4, 7, 15, 30, 60];
let RV = null, CUR_RC = null;
async function reviewView(id) {
  const C = await load(id); CUR_RC = C; LS = null;
  RV = { C, list: shuffle(dueOf(id)), i: 0, shown: false, ok: 0 };
  renderReview();
}
function renderReview() {
  const { C, list, i } = RV;
  const head = `<a class="back" href="#/c/${C.id}">${I.back} ${esc(C.t)}</a><header class="lhead"><small>রিভিউ</small><h1>মনে আছে কি?</h1><p>বাংলা দেখে ${C.id === "ar" ? "আরবিতে" : "ইংরেজিতে"} বলুন, তারপর উত্তর মিলিয়ে নিন।</p></header>`;
  if (!list.length || i >= list.length) {
    const all = deckOf(C.id), nextDue = all.map(c => c.due).sort()[0];
    app.innerHTML = head + `<div class="empty">${list.length ? `<div class="big-ok">${I.check}</div><h2>আজকের রিভিউ শেষ — আলহামদুলিল্লাহ</h2><p>${BN(list.length)}টির মধ্যে মনে ছিল ${BN(RV.ok)}টি।</p>`
      : `<h2>এখন রিভিউ করার মতো কিছু নেই</h2><p>${all.length ? `পরের রিভিউ: ${esc(BN(nextDue))}` : "পাঠ শেষ করলে মূল বাক্যগুলো এখানে আসবে।"}</p>`}
      <a class="btn btn-gold" href="#/c/${C.id}">${nextLesson(C) ? "নতুন পাঠে যান" : "কোর্সে ফিরুন"} ${I.arrow}</a></div>`;
    return;
  }
  const c = list[i];
  app.innerHTML = head + `<div class="rv">
    <div class="qbar"><i style="width:${Math.round(i / list.length * 100)}%"></i></div>
    <div class="qn">${BN(i + 1)} / ${BN(list.length)}</div>
    <p class="spk-bn">${esc(c.b)}</p>
    ${SR ? `<div class="micw"><button class="mic" type="button" data-act="rvmic" data-t="${esc(c.t)}" aria-label="মাইকে বলুন">${I.mic}</button><span class="mic-l">চাপ দিয়ে বলুন</span></div>` : ""}
    <div class="res" id="res"></div>
    ${RV.shown ? `<div class="rvans">${T(C, c.t, "huge")}<span class="pr">${esc(c.p)}</span><div class="spk-b">${sayB(c.t)}${slowB(c.t)}</div></div>
      <div class="rvb"><button class="btn btn-bad" type="button" data-act="rvno">${I.x} ভুলে গেছি</button><button class="btn btn-teal" type="button" data-act="rvyes">${I.check} মনে ছিল</button></div>`
    : `<div class="snext"><button class="btn btn-gold btn-l" type="button" data-act="rvshow">${I.eye} উত্তর দেখুন</button></div>`}
  </div>`;
}
function rvMark(ok) {
  const c = RV.list[RV.i], card = Object.values(S.deck).includes(c) ? c : S.deck[c.c + ":" + hid(c.t)];
  if (card) { card.box = ok ? Math.min(BOX.length - 1, card.box + 1) : 0; card.due = dayAdd(ok ? BOX[card.box] : 1); save(); }
  if (ok) { RV.ok++; addXP(2); }
  RV.i++; RV.shown = false; stopAudio(); renderReview();
}

/* ---------- সব বোতাম ---------- */
app.addEventListener("change", e => {
  const el = e.target;
  if (el.dataset.act === "pref") { S.pref[el.dataset.k] = el.checked; save(); RUN++; stopAudio(); renderStage(); }
});
app.addEventListener("click", e => {
  const b = e.target.closest("[data-act]"); if (!b || b.disabled || b.tagName === "INPUT") return;
  const a = b.dataset.act, C = LS ? LS.C : (RV ? RV.C : null);
  switch (a) {
    case "goal": S.goal = +b.dataset.g; save(); home(); break;
    case "say": case "slow": {
      if (!C) break;
      b.classList.add("playing"); play(b.dataset.t, C, a === "slow").then(() => b.classList.remove("playing")); break;
    }
    case "step": goStep(+b.dataset.s); break;
    case "next": goStep(Math.min(4, LS.step + 1)); break;
    case "line": { const l = LS.L.d[+b.dataset.i]; play(l[1], LS.C); break; }
    case "playall": playAll(); break;
    case "stopall": RUN++; stopAudio(); renderStage(); break;
    case "kprev": LS.ki = Math.max(0, LS.ki - 1); RUN++; stopAudio(); stopListen(); renderStage(); break;
    case "knext": LS.ki = Math.min(LS.L.k.length - 1, LS.ki + 1); RUN++; stopAudio(); stopListen(); renderStage(); break;
    case "mic": { const i = LS.ki; doMic(b, b.dataset.t, $("#res"), s => recordSpeak(i, s)); break; }
    case "selfok": recordSpeak(LS.ki, .8); $("#res").innerHTML = `<div class="rbox ok"><div class="rs"><b>${I.check}</b><span>আলহামদুলিল্লাহ! পরের বাক্যে যান।</span></div></div>`; break;
    case "ans": answer(b.dataset.v); break;
    case "qnext": LS.quiz.i++; LS.quiz.answered = false; stopAudio(); renderStage(); break;
    case "qagain": LS.quiz = null; renderStage(); break;
    case "tput": { const x = LS.quiz.q[LS.quiz.i]; x.ans.push(x.pool.splice(+b.dataset.j, 1)[0]); renderStage(); break; }
    case "tback": { const x = LS.quiz.q[LS.quiz.i]; if (LS.quiz.answered) break; x.pool.push(x.ans.splice(+b.dataset.j, 1)[0]); renderStage(); break; }
    case "bcheck": {
      const Q = LS.quiz, x = Q.q[Q.i]; if (Q.answered) break;
      const said = x.ans.map(p => p.t).join(" ");
      app.querySelectorAll(".tile").forEach(t => t.disabled = true); b.disabled = true;
      answerBuild(said === x.a); break;
    }
    case "rstart": LS.role = { on: true, i: 0 }; RUN++; renderStage(); break;
    case "rredo": LS.role = { on: true, i: 0 }; RUN++; renderStage(); break;
    case "hint": { const h = $("#hint"); if (h) { h.hidden = false; } break; }
    case "rmic": {
      const t = b.dataset.t, res = $("#res");
      doMic(b, t, res, s => {
        if (s >= .6) { addXP(2); res.insertAdjacentHTML("beforeend", `<div class="snext"><button class="btn btn-gold" type="button" data-act="rok">চালিয়ে যান ${I.arrow}</button></div>`); setTimeout(() => { if (LS && LS.role && $("#res") === res) roleAdvance(); }, 1600); }
      });
      break;
    }
    case "rok": roleAdvance(); break;
    case "finish": finishLesson(); break;
    case "rvshow": RV.shown = true; renderReview(); play(RV.list[RV.i].t, RV.C); break;
    case "rvmic": { const res = $("#res"); doMic(b, b.dataset.t, res, s => { if (s >= .7) { RV.shown = true; const keep = res.innerHTML; renderReview(); $("#res").innerHTML = keep; } }); break; }
    case "rvyes": rvMark(true); break;
    case "rvno": rvMark(false); break;
  }
});
function answerBuild(ok) {
  const Q = LS.quiz, x = Q.q[Q.i];
  // শব্দ সাজানোর উত্তর — বাকি নিয়ম answer()-এর মতো
  Q.answered = true;
  if (ok) { if (!x.retry) Q.ok++; addXP(1); } else if (!x.retry) Q.q.push(Object.assign({}, x, { retry: 1, pool: shuffle(toks(x.a).map((t, i) => ({ t, i }))), ans: [] }));
  app.querySelector(".build.ans").classList.add(ok ? "right" : "wrong");
  play(x.a, LS.C);
  $("#qfb").innerHTML = `<div class="fb ${ok ? "ok" : "bad"}"><b>${ok ? "আলহামদুলিল্লাহ, সঠিক!" : "সঠিক বাক্য:"}</b>${ok ? "" : T(LS.C, x.a)}<small>${esc(x.w[2])}</small>
    ${ok ? "" : `<small>এটি একটু পরে আবার আসবে।</small>`}<button class="btn btn-gold" type="button" data-act="qnext">পরেরটা ${I.arrow}</button></div>`;
}

route();
})();
