// Kotha app logic. Plain JS, no build step.
{
const $ = s => document.querySelector(s);
const main = $('#main');
const KEY = 'kotha.v1';
const DEF = { name: '', target: 7, exam: '', lang: 'en', goal: 3, days: {}, known: {}, saved: {}, hl: {}, pos: {}, scores: [], essays: [], ai: { p: 'gemini', keys: {}, models: {} }, draft: '', mybooks: [] };
let S;
try { S = Object.assign({}, DEF, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { S = { ...DEF }; }
S.ai = Object.assign({ p: 'gemini', keys: {}, models: {} }, S.ai);
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('Could not save. Storage is full.'); } };

// ---------- small helpers ----------
const pad = n => String(n).padStart(2, '0');
const dkey = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const today = () => dkey(new Date());
const dayNo = () => Math.floor(new Date(today() + 'T00:00:00').getTime() / 864e5);
function log(type) { const k = today(); S.days[k] = S.days[k] || {}; S.days[k][type] = (S.days[k][type] || 0) + 1; save(); }
const active = k => S.days[k] && Object.keys(S.days[k]).length > 0;
function streak() { const d = new Date(); if (!active(dkey(d))) d.setDate(d.getDate() - 1); let n = 0; while (active(dkey(d))) { n++; d.setDate(d.getDate() - 1); } return n; }
const doneToday = () => ['words', 'read', 'speak', 'write'].filter(t => S.days[today()]?.[t]);
function toast(m) { const t = document.createElement('div'); t.className = 'toast'; t.textContent = m; document.body.appendChild(t); setTimeout(() => t.remove(), 2600); }
function say(text, rate = 0.95) { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = 'en-GB'; u.rate = rate; speechSynthesis.speak(u); } catch (e) { toast('Listening is not supported on this browser.'); } }
function modal(html) { const l = $('#layer'); l.innerHTML = `<div class="modal" role="dialog" aria-modal="true"><div>${html}</div></div>`; l.querySelector('.modal').addEventListener('click', e => { if (e.target.classList.contains('modal') || e.target.closest('[data-close]')) l.innerHTML = ''; }); return l; }
const closeModal = () => $('#layer').innerHTML = '';
const ieltsRound = x => { const f = x - Math.floor(x); return Math.floor(x) + (f < .25 ? 0 : f < .75 ? .5 : 1); };
const fmt = n => (Math.round(n * 2) / 2).toFixed(1);
const splitSentences = t => (t.replace(/\s+/g, ' ').match(/[^.!?]+[.!?]+["'”’)]*|[^.!?]+$/g) || []).map(s => s.trim()).filter(s => s.length > 1);

// ---------- language ----------
const BN = { Today: 'আজ', Words: 'শব্দ', Read: 'পড়া', Speak: 'বলা', Write: 'লেখা', Progress: 'অগ্রগতি', Settings: 'সেটিংস', 'day streak': 'দিনের ধারা', 'daily goal': 'দৈনিক লক্ষ্য', 'days to exam': 'পরীক্ষার বাকি দিন', "Today's plan": 'আজকের পরিকল্পনা', Library: 'লাইব্রেরি', 'Add book': 'বই যোগ করুন', 'Add a book': 'একটি বই যোগ করুন', 'Learn 10 words': '১০টি শব্দ শিখুন', 'Read a story': 'একটি গল্প পড়ুন', 'Speak for 1 minute': '১ মিনিট কথা বলুন', 'Write an essay': 'একটি রচনা লিখুন', 'Record 1-minute video': '১ মিনিটের ভিডিও রেকর্ড করুন', 'Good morning': 'সুপ্রভাত', 'Good afternoon': 'শুভ অপরাহ্ন', 'Good evening': 'শুভ সন্ধ্যা', 'I know this': 'আমি জানি', 'Save to My Words': 'আমার শব্দে রাখুন', 'Spelling quiz': 'বানান কুইজ', Listen: 'শুনুন', Highlight: 'হাইলাইট', 'Get AI feedback': 'AI মতামত নিন', 'Band scores': 'ব্যান্ড স্কোর', 'Your books': 'আপনার বই', 'Choose a level': 'লেভেল বাছুন', Save: 'সংরক্ষণ', 'My recordings': 'আমার রেকর্ডিং' };
const T = s => S.lang === 'bn' && BN[s] ? BN[s] : s;

// ---------- storage for big things (user books, recordings) ----------
let dbp;
function idb() { if (!dbp) dbp = new Promise((ok, no) => { const r = indexedDB.open('kotha', 1); r.onupgradeneeded = () => { r.result.createObjectStore('books', { keyPath: 'id' }); r.result.createObjectStore('media', { keyPath: 'id' }); }; r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }); return dbp; }
async function dbDo(store, mode, fn) { const db = await idb(); return new Promise((ok, no) => { const tx = db.transaction(store, mode); const st = tx.objectStore(store); const r = fn(st); tx.oncomplete = () => ok(r && r.result); tx.onerror = () => no(tx.error); }); }
const dbPut = (s, v) => dbDo(s, 'readwrite', st => st.put(v));
const dbGet = (s, k) => dbDo(s, 'readonly', st => st.get(k));
const dbAll = s => dbDo(s, 'readonly', st => st.getAll());
const dbDel = (s, k) => dbDo(s, 'readwrite', st => st.delete(k));

// ---------- AI (free keys first) ----------
const PROV = {
  gemini: { n: 'Gemini', d: 'Free key from Google AI Studio', free: true, m: 'gemini-2.5-flash', c: '#3f8fd8', l: 'G' },
  groq: { n: 'Groq', d: 'Free key, very fast', free: true, m: 'llama-3.3-70b-versatile', c: '#0f2620', l: 'Q' },
  openrouter: { n: 'OpenRouter', d: 'Free models available', free: true, m: 'meta-llama/llama-3.3-70b-instruct:free', c: '#5b48c2', l: 'R' },
  copy: { n: 'Copy and paste', d: 'Free: use ChatGPT, Gemini or Claude in your browser', free: true, m: '', c: '#2e9c6a', l: 'C' },
  openai: { n: 'ChatGPT (API)', d: 'Paid API key', free: false, m: 'gpt-4o-mini', c: '#10a37f', l: 'O' },
  claude: { n: 'Claude (API)', d: 'Paid API key', free: false, m: 'claude-haiku-5-5', c: '#d97757', l: 'A' }
};
const aiReady = () => S.ai.p === 'copy' || !!S.ai.keys[S.ai.p];
async function askAI(prompt) {
  const p = S.ai.p, key = S.ai.keys[p], model = S.ai.models[p] || PROV[p].m;
  if (p === 'copy') return copyFlow(prompt);
  if (!key) { go('settings'); throw new Error('Add a free AI key in Settings first.'); }
  let r, j;
  if (p === 'gemini') {
    r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }) });
    j = await r.json(); if (!r.ok) throw new Error(j.error?.message || 'Gemini error');
    return j.candidates?.[0]?.content?.parts?.map(x => x.text).join('') || '';
  }
  if (p === 'claude') {
    r = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST', headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' }, body: JSON.stringify({ model, max_tokens: 2000, messages: [{ role: 'user', content: prompt }] }) });
    j = await r.json(); if (!r.ok) throw new Error(j.error?.message || 'Claude error');
    return j.content?.map(x => x.text || '').join('') || '';
  }
  const url = { groq: 'https://api.groq.com/openai/v1/chat/completions', openrouter: 'https://openrouter.ai/api/v1/chat/completions', openai: 'https://api.openai.com/v1/chat/completions' }[p];
  r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + key }, body: JSON.stringify({ model, temperature: 0.3, messages: [{ role: 'user', content: prompt }] }) });
  j = await r.json(); if (!r.ok) throw new Error(j.error?.message || 'AI error');
  return j.choices?.[0]?.message?.content || '';
}
function copyFlow(prompt) {
  return new Promise((ok, no) => {
    const l = modal(`<h2>Ask any free AI</h2><p class="muted" style="margin:6px 0 12px">1. Copy the request. 2. Paste it into ChatGPT, Gemini or Claude. 3. Copy the whole answer and paste it below.</p>
    <div class="row" style="flex-wrap:wrap"><button class="btn pri" id="cp">Copy request</button><a class="btn ghost" href="https://chatgpt.com/" target="_blank" rel="noopener">ChatGPT</a><a class="btn ghost" href="https://gemini.google.com/" target="_blank" rel="noopener">Gemini</a><a class="btn ghost" href="https://claude.ai/" target="_blank" rel="noopener">Claude</a></div>
    <label class="l" for="pb" style="margin-top:14px">Paste the AI's answer here</label><textarea id="pb" rows="6"></textarea>
    <div class="row" style="margin-top:12px"><button class="btn dark" id="ok">Use this answer</button><button class="btn ghost" data-close>Cancel</button></div>`);
    l.querySelector('#cp').onclick = async () => { try { await navigator.clipboard.writeText(prompt); toast('Copied. Now paste it into the AI.'); } catch (e) { l.querySelector('#pb').value = prompt; toast('Copy the text in the box.'); } };
    l.querySelector('#ok').onclick = () => { const v = l.querySelector('#pb').value.trim(); closeModal(); v ? ok(v) : no(new Error('No answer pasted.')); };
    l.querySelector('[data-close]').addEventListener('click', () => no(new Error('Cancelled')));
  });
}
function parseJSON(t) { const m = t.match(/\{[\s\S]*\}/); if (!m) throw new Error('The AI answer was not in the expected format. Try again.'); return JSON.parse(m[0]); }

// ---------- icons ----------
const IC = {
  today: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4 12H2M22 12h-2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>',
  words: '<rect x="3" y="6" width="14" height="15" rx="3"/><path d="M7 3h11a3 3 0 0 1 3 3v12"/>',
  read: '<path d="M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1z"/><path d="M12 6v14"/>',
  speak: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  write: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/>',
  progress: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 0 0-2-1.2L14 3h-4l-.5 2.6a7 7 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6A7 7 0 0 0 5 12c0 .4 0 .8.1 1.2l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 2 1.2L10 21h4l.5-2.6a7 7 0 0 0 2-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', back: '<path d="M15 5l-7 7 7 7"/>', check: '<path d="M5 12l5 5 9-10"/>', sound: '<path d="M4 10v4h4l5 4V6L8 10z"/><path d="M16 9a4 4 0 0 1 0 6"/>'
};
const ic = (n, w = 22, sw = 2.1) => `<svg aria-hidden="true" width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${IC[n]}</svg>`;
const NAV = [['today', 'Today'], ['words', 'Words'], ['read', 'Read'], ['speak', 'Speak'], ['write', 'Write']];
function chrome(r) {
  const top = { book: 'read', add: 'read' }[r] || r;
  $('#nav').innerHTML = NAV.map(([k, n]) => `<a href="#${k}" ${top === k ? 'aria-current="page"' : ''}>${ic(k)}${T(n)}</a>`).join('');
  $('#side').innerHTML = `<div class="row" style="padding:0 6px 22px"><div class="logo">K</div><b style="font-size:20px">Kotha</b></div>` + [...NAV, ['progress', 'Progress'], ['settings', 'Settings']].map(([k, n]) => `<a href="#${k}" ${top === k ? 'aria-current="page"' : ''}>${ic(k, 20)}${T(n)}</a>`).join('');
}

// ---------- views ----------
const V = {};
V.today = () => {
  const h = new Date().getHours(), greet = T(h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening');
  const done = doneToday(), cue = CUES[dayNo() % CUES.length];
  const days = S.exam ? Math.max(0, Math.round((new Date(S.exam + 'T00:00:00') - new Date(today() + 'T00:00:00')) / 864e5)) : '–';
  const pct = Math.min(1, done.length / S.goal), circ = 88;
  const cal = []; const d0 = new Date(); d0.setDate(d0.getDate() - 27);
  for (let i = 0; i < 28; i++) { const d = new Date(d0); d.setDate(d0.getDate() + i); const k = dkey(d); cal.push(`<i class="${active(k) ? 'on' : ''} ${k === today() ? 'today' : ''}" title="${k}"></i>`); }
  const plan = [['words', 'Learn 10 words', 'words'], ['read', 'Read a story', 'read'], ['speak', 'Speak for 1 minute', 'speak'], ['write', 'Write an essay', 'write']];
  const last = S.scores[S.scores.length - 1];
  return `<section class="hero">${heroArt()}
  <a class="topbtn" href="#settings" aria-label="Settings">${ic('settings', 20)}</a>
  <div class="row"><div class="logo">K</div><b style="font-size:18px">Kotha</b></div>
  <p style="margin-top:20px;font-size:14px;opacity:.9">${new Date().toLocaleDateString(S.lang === 'bn' ? 'bn-BD' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
  <h1 style="max-width:220px;margin-top:4px">${greet}${S.name ? ', ' + esc(S.name) : ''}</h1>
  <div class="stats">
   <div class="glass stat"><svg aria-hidden="true" width="30" height="34" viewBox="-22 -28 44 52">${flame(0, 0, 1)}</svg><div><b>${streak()}</b><span>${T('day streak')}</span></div></div>
   <div class="glass stat"><svg aria-hidden="true" width="34" height="34" viewBox="0 0 36 36"><circle cx="18" cy="18" r="14" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="5"/><circle cx="18" cy="18" r="14" fill="none" stroke="#f2b84b" stroke-width="5" stroke-linecap="round" stroke-dasharray="${pct * circ} 88" transform="rotate(-90 18 18)"/></svg><div><b>${Math.min(done.length, S.goal)}/${S.goal}</b><span>${T('daily goal')}</span></div></div>
   <div class="glass stat"><svg aria-hidden="true" width="34" height="34" viewBox="0 0 40 40">${box(6, 16, 14, 14, 14, '#f7cd76')}</svg><div><b>${days}</b><span>${T('days to exam')}</span></div></div>
  </div></section>
  <div class="pad stack"><div class="grid2">
   <div class="card row" style="gap:14px">
    <div style="width:84px;height:104px;flex:none;border-radius:20px;background:linear-gradient(160deg,var(--warm1),var(--warm2));display:grid;place-items:center"><svg aria-hidden="true" width="70" height="96" viewBox="0 0 70 96"><g class="fl3">${mic(35, 46, 1.15)}</g></svg></div>
    <div style="flex:1"><div class="small" style="font-weight:800;color:#8a5a00">Today's topic · Part 2</div><h3 style="margin-top:4px;line-height:1.3">${esc(cue[0])}</h3>
    <a class="btn dark" href="#speak" style="height:42px;margin-top:10px;width:100%">${T('Record 1-minute video')}</a></div></div>
   <div class="card"><div class="row between"><h3>${T("Today's plan")}</h3><span class="small" style="color:var(--p2);font-weight:800">${done.length} of ${S.goal} done</span></div>
    <div class="stack" style="gap:8px;margin-top:10px">${plan.map(([k, n, href]) => { const ok = done.includes(k); return `<a href="#${href}" class="row" style="text-decoration:none;color:inherit;padding:6px 4px">${ok ? `<span class="ball g">${ic('check', 18, 3)}</span>` : `<span class="ball n" style="color:var(--mute)">${ic(k, 18)}</span>`}<span style="flex:1;font-weight:700">${T(n)}</span><span class="small muted">${ok ? 'Done' : 'Start'}</span></a>`; }).join('')}</div></div>
  </div>
  <div class="grid2">
   <div class="card"><div class="row between"><h3>Last 4 weeks</h3><span class="small muted">${Object.keys(S.days).filter(active).length} active days</span></div><div class="cal" style="margin-top:12px">${cal.join('')}</div></div>
   <a class="card" href="#progress" style="text-decoration:none;color:inherit"><div class="row between"><h3>${T('Band scores')}</h3><span class="small" style="color:var(--coral2);font-weight:800">Target ${fmt(S.target)}</span></div>
   ${last ? `<div style="font-size:40px;font-weight:800;line-height:1;margin-top:8px">${fmt(last.o)}</div><div class="stack" style="gap:8px;margin-top:12px">${[['Listening', 'L'], ['Reading', 'R'], ['Writing', 'W'], ['Speaking', 'S']].map(([n, k]) => `<div class="bar"><span>${n}</span><div class="tr"><i style="width:${last[k] / 9 * 100}%"></i></div><b>${fmt(last[k])}</b></div>`).join('')}</div>` : `<p class="muted" style="margin-top:10px">Add your first mock test score to see your progress chart.</p><span class="btn ghost" style="margin-top:12px">Add a score</span>`}</a>
  </div></div>`;
};

// Words
let W = { set: 'Writing', i: 0, show: false, quiz: false, q: null };
V.words = () => {
  const sets = [...Object.keys(WORDS), 'My Words'];
  const list = W.set === 'My Words' ? Object.values(WORDS).flat().filter(w => S.saved[w[0]]) : WORDS[W.set];
  if (W.i >= list.length) W.i = 0;
  const w = list[W.i];
  const knownN = list.filter(x => S.known[x[0]]).length;
  let card;
  if (!w) card = `<div class="card"><h3>No saved words yet</h3><p class="muted">Tap "${T('Save to My Words')}" on any word to keep it here.</p></div>`;
  else if (W.quiz) card = quizView(list);
  else card = `<div class="wcard"><svg aria-hidden="true" width="150" height="150" viewBox="0 0 150 150" style="position:absolute;right:-22px;top:70px"><g class="fl">${sphere(90, 70, 42, '#f4a08e')}</g><g class="fl2">${sphere(40, 120, 16, '#f7cd76')}</g></svg>
   <div class="row between" style="position:relative"><span class="pill">${esc(w[1])} · ${W.i + 1} of ${list.length}</span><button class="iconbtn" id="say" aria-label="Listen" style="color:var(--coral2)">${ic('sound', 20, 2.4)}</button></div>
   <div class="w" style="position:relative">${esc(w[0])}</div>
   ${W.show ? `<div class="bn" lang="bn" style="position:relative">${esc(w[2])}</div><p class="ex" style="position:relative">${esc(w[3])}</p>` : `<button class="btn gold" id="reveal" style="margin-top:auto;position:relative">Show Bangla meaning</button>`}</div>
   <div class="grid2" style="grid-template-columns:repeat(2,minmax(0,1fr));gap:10px">
    <button class="btn ghost" id="sv">${S.saved[w[0]] ? 'Saved' : T('Save to My Words')}</button><button class="btn dark" id="kn">${S.known[w[0]] ? 'Known' : T('I know this')}</button></div>
   <div class="row between"><button class="btn ghost" id="prev">Previous</button><span class="muted">${knownN} of ${list.length} known</span><button class="btn ghost" id="next">Next</button></div>`;
  return `<div class="pad stack"><div><p class="muted" style="font-weight:700">${W.set} set</p><h1>${T('Words')}</h1></div>
  <div class="chips" role="group" aria-label="Word sets">${sets.map(s => `<button data-set="${s}" aria-pressed="${s === W.set}">${s}</button>`).join('')}</div>
  ${card}
  ${!W.quiz && list.length ? `<button class="card row" id="quiz" style="text-align:left;width:100%"><span class="ball g">Aa</span><span style="flex:1"><b>${T('Spelling quiz')}</b><br><span class="muted">Hear the word, then type it</span></span><b style="color:var(--p2)">Start</b></button>` : ''}
  <details class="card"><summary style="font-weight:800;cursor:pointer">All words in this set</summary><div class="stack" style="gap:8px;margin-top:10px">${list.map((x, i) => `<button class="row" data-go="${i}" style="text-align:left"><b style="flex:1">${esc(x[0])}</b><span lang="bn" class="bn muted">${esc(x[2])}</span>${S.known[x[0]] ? `<span class="ball g" style="width:24px;height:24px;border-radius:8px">${ic('check', 14, 3)}</span>` : ''}</button>`).join('')}</div></details></div>`;
};
function quizView(list) {
  if (!W.q) { const w = list[Math.floor(Math.random() * list.length)]; W.q = { w, r: null }; }
  const { w, r } = W.q;
  return `<div class="card stack"><div class="row between"><h3>Spelling quiz</h3><button class="btn ghost" id="qx" style="height:40px">Close</button></div>
  <p lang="bn" class="bn" style="font-size:22px;font-weight:700">${esc(w[2])}</p><p class="muted">${esc(w[3].replace(new RegExp(w[0].slice(0, -1) + '\\w*', 'i'), '_____'))}</p>
  <div class="row"><button class="btn gold" id="qs">${ic('sound', 18)}Hear it</button><input type="text" id="qa" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type the word"></div>
  ${r === null ? `<button class="btn pri" id="qc">Check</button>` : `<p style="font-weight:800;color:${r ? 'var(--p2)' : 'var(--coral2)'}">${r ? 'Correct!' : 'Not quite. It is spelled: ' + esc(w[0])}</p><button class="btn pri" id="qn">Next word</button>`}</div>`;
}
function bindWords() {
  const list = W.set === 'My Words' ? Object.values(WORDS).flat().filter(w => S.saved[w[0]]) : WORDS[W.set];
  const w = list[W.i];
  main.querySelectorAll('[data-set]').forEach(b => b.onclick = () => { W = { set: b.dataset.set, i: 0, show: false, quiz: false, q: null }; render(); });
  main.querySelectorAll('[data-go]').forEach(b => b.onclick = () => { W.i = +b.dataset.go; W.show = false; W.quiz = false; render(); scrollTo(0, 0); });
  const on = (id, f) => { const e = main.querySelector('#' + id); if (e) e.onclick = f; };
  on('say', () => say(w[0]));
  on('reveal', () => { W.show = true; render(); });
  on('sv', () => { S.saved[w[0]] ? delete S.saved[w[0]] : S.saved[w[0]] = 1; save(); render(); });
  on('kn', () => { S.known[w[0]] = 1; save(); const k = Object.keys(S.known).length; if (k % 10 === 0 || !S.days[today()]?.words) log('words'); W.i = (W.i + 1) % list.length; W.show = false; render(); });
  on('prev', () => { W.i = (W.i - 1 + list.length) % list.length; W.show = false; render(); });
  on('next', () => { W.i = (W.i + 1) % list.length; W.show = false; render(); });
  on('quiz', () => { W.quiz = true; W.q = null; render(); });
  on('qx', () => { W.quiz = false; render(); });
  on('qs', () => say(W.q.w[0], .85));
  on('qc', () => { const a = main.querySelector('#qa').value.trim().toLowerCase(); W.q.r = a === W.q.w[0].toLowerCase(); if (W.q.r) { S.known[W.q.w[0]] = 1; log('words'); } else save(); render(); });
  on('qn', () => { W.q = null; render(); setTimeout(() => main.querySelector('#qa')?.focus(), 50); });
  const qa = main.querySelector('#qa'); if (qa) qa.onkeydown = e => { if (e.key === 'Enter') main.querySelector('#qc,#qn')?.click(); };
}

// Library
let LV = 'All';
const allBooks = () => [...S.mybooks.map(b => ({ ...b, mine: true })), ...BOOKS];
V.read = () => {
  const lv = LV === 'All' ? LEVELS.map(l => l[0]) : [LV];
  const mine = S.mybooks;
  const bk = b => { const p = S.pos[b.id]; const n = b.n || b.s?.length || 1; return `<a class="bk" href="#book-${encodeURIComponent(b.id)}">${coverSVG(b)}<div class="t">${esc(b.title)}</div><div class="a">${esc(b.author || '')}${p ? ' · ' + Math.round(Math.min(1, (p + 1) / n) * 100) + '%' : ''}</div></a>`; };
  return `<div class="pad stack"><div class="row between"><div><p class="muted" style="font-weight:700">Free classics and your own books</p><h1>${T('Library')}</h1></div><a class="btn pri" href="#add">${ic('plus', 18, 2.8)}${T('Add book')}</a></div>
  <div class="chips" role="group" aria-label="Level">${['All', ...LEVELS.map(l => l[0])].map(l => `<button data-lv="${l}" aria-pressed="${l === LV}">${l}</button>`).join('')}</div>
  ${mine.length ? `<div class="card" style="background:linear-gradient(160deg,var(--t1),var(--t2))"><h3>${T('Your books')}</h3><div class="shelf" style="margin-top:8px">${mine.filter(b => lv.includes(b.level)).map(bk).join('') || '<p class="muted">None at this level yet.</p>'}</div></div>` : ''}
  ${lv.map(l => { const L = LEVELS.find(x => x[0] === l); const bs = allBooks().filter(b => b.level === l); return `<section><div class="row between"><h3>${l} · ${S.lang === 'bn' ? L[2] : L[1]}</h3><span class="small muted">${bs.length} ${bs.length === 1 ? 'book' : 'books'}</span></div>
   <div class="shelf" style="margin-top:8px">${bs.map(bk).join('')}<a class="addslot" href="#add-${l}">${ic('plus', 26, 2.6)}Add to ${l}</a></div><div class="plank"></div></section>`; }).join('')}
  <p class="small muted">Stories are retold or quoted from free public-domain classics. Each book links to the full original on Project Gutenberg.</p></div>`;
};
function bindRead() { main.querySelectorAll('[data-lv]').forEach(b => b.onclick = () => { LV = b.dataset.lv; render(); }); }

// Add a book
let AB = { title: '', author: '', level: 'B1', color: '#23a37f', text: '', suggest: null, file: '' };
const COLORS = ['#23a37f', '#3f8fd8', '#e8902a', '#e0607e', '#5b48c2', '#243a4f'];
function guessLevel(text) {
  const ss = splitSentences(text).slice(0, 200); if (!ss.length) return null;
  const words = ss.join(' ').match(/[A-Za-z']+/g) || []; if (!words.length) return null;
  const ws = words.length / ss.length, lw = words.reduce((a, w) => a + w.length, 0) / words.length;
  const sc = ws * 0.5 + (lw - 3.6) * 6;
  return sc < 5 ? 'A1' : sc < 7.5 ? 'A2' : sc < 10 ? 'B1' : sc < 12.5 ? 'B2' : sc < 15 ? 'C1' : 'C2';
}
V.add = (lv) => {
  if (lv && !AB.text) AB.level = lv;
  const prev = { title: AB.title || 'Your book', author: AB.author, level: AB.level, color: AB.color, art: 'book' };
  return `<div class="pad stack" style="max-width:640px"><div class="row"><a class="iconbtn" href="#read" aria-label="Back to library">${ic('back', 20, 2.4)}</a><h1 style="font-size:28px">${T('Add a book')}</h1></div>
  <label class="drop" for="file"><svg aria-hidden="true" width="72" height="76" viewBox="0 0 78 80">${shadow(38, 74, 28, 5)}<g class="fl"><path d="M14 6 h30 l14 14 v42 a4 4 0 0 1 -4 4 h-40 a4 4 0 0 1 -4 -4 v-52 a4 4 0 0 1 4 -4z" fill="#fff" stroke="#cdeee0"/><path d="M44 6 v14 h14z" fill="#a5dcc6"/><rect x="20" y="30" width="28" height="4" rx="2" fill="#cdeee0"/><rect x="20" y="40" width="20" height="4" rx="2" fill="#cdeee0"/>${sphere(56, 58, 13, '#0f7a5f')}<path d="M56 64 v-12 M51 57 l5 -5 5 5" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round"/></g></svg>
   <span><b>${AB.file ? esc(AB.file) : 'Upload a book or story'}</b><br><span class="muted">${AB.text ? splitSentences(AB.text).length + ' sentences found' : 'PDF, EPUB or text file'}</span></span></label>
  <input type="file" id="file" accept=".txt,.pdf,.epub,text/plain,application/pdf,application/epub+zip" hidden>
  <details ${AB.text && !AB.file ? 'open' : ''}><summary class="muted" style="cursor:pointer;font-weight:700">Or paste the text</summary><textarea id="paste" rows="6" style="margin-top:8px" placeholder="Paste a story, article or chapter here">${AB.file ? '' : esc(AB.text)}</textarea></details>
  <div><label class="l" for="bt">Title</label><input type="text" id="bt" value="${esc(AB.title)}" placeholder="For example: The Secret Garden"></div>
  <div><label class="l" for="ba">Author</label><input type="text" id="ba" value="${esc(AB.author)}" placeholder="Optional"></div>
  <div><div class="row between"><span class="l">${T('Choose a level')}</span>${AB.suggest ? `<span class="small" style="font-weight:800;color:var(--p2)">Suggested: ${AB.suggest}</span>` : ''}</div>
   <div class="lvl" role="group" aria-label="Level">${LEVELS.map(l => `<button data-l="${l[0]}" aria-pressed="${l[0] === AB.level}"><b>${l[0]}</b><span>${S.lang === 'bn' ? l[2] : l[1]}</span></button>`).join('')}</div></div>
  <div class="row"><div style="width:70px;flex:none">${coverSVG(prev, 50, 66)}</div><div><span class="l">Cover colour</span><div class="row" style="gap:8px">${COLORS.map(c => `<button data-c="${c}" aria-label="Colour ${c}" style="width:34px;height:34px;border-radius:11px;background:radial-gradient(circle at 30% 25%,${shade(c, .45)},${c});${c === AB.color ? 'outline:3px solid var(--ink);outline-offset:2px' : ''}"></button>`).join('')}</div></div></div>
  <button class="btn pri" id="savebook" style="height:56px">Add to ${AB.level} shelf</button></div>`;
};
async function loadScript(src) { return new Promise((ok, no) => { if (document.querySelector(`script[src="${src}"]`)) return ok(); const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => no(new Error('Could not load a helper. Check your internet.')); document.head.appendChild(s); }); }
async function readFile(f) {
  const n = f.name.toLowerCase();
  if (n.endsWith('.pdf')) {
    await loadScript('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js');
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
    const pdf = await pdfjsLib.getDocument({ data: await f.arrayBuffer() }).promise; let t = '';
    for (let i = 1; i <= Math.min(pdf.numPages, 400); i++) { const c = await (await pdf.getPage(i)).getTextContent(); t += c.items.map(x => x.str).join(' ') + '\n'; }
    return t;
  }
  if (n.endsWith('.epub')) {
    await loadScript('https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js');
    const z = await JSZip.loadAsync(await f.arrayBuffer());
    const cont = await z.file('META-INF/container.xml').async('string');
    const opfPath = cont.match(/full-path="([^"]+)"/)[1]; const base = opfPath.includes('/') ? opfPath.replace(/[^/]+$/, '') : '';
    const opf = new DOMParser().parseFromString(await z.file(opfPath).async('string'), 'application/xml');
    const man = {}; opf.querySelectorAll('manifest item').forEach(i => man[i.getAttribute('id')] = i.getAttribute('href'));
    let t = ''; for (const r of opf.querySelectorAll('spine itemref')) { const p = base + decodeURIComponent(man[r.getAttribute('idref')] || ''); const zf = z.file(p); if (!zf) continue; const doc = new DOMParser().parseFromString(await zf.async('string'), 'text/html'); t += (doc.body?.textContent || '') + '\n'; }
    const ttl = opf.querySelector('metadata title')?.textContent, au = opf.querySelector('metadata creator')?.textContent;
    if (ttl && !AB.title) AB.title = ttl; if (au && !AB.author) AB.author = au;
    return t;
  }
  return f.text();
}
function bindAdd() {
  const keep = () => { AB.title = $('#bt').value; AB.author = $('#ba').value; const p = $('#paste').value; if (p.trim()) { AB.text = p; AB.file = ''; } };
  main.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { keep(); AB.level = b.dataset.l; render(); });
  main.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { keep(); AB.color = b.dataset.c; render(); });
  $('#paste').onchange = () => { keep(); AB.suggest = guessLevel(AB.text); if (AB.suggest) AB.level = AB.suggest; render(); };
  $('#file').onchange = async e => {
    const f = e.target.files[0]; if (!f) return; keep(); toast('Reading your file…');
    try { AB.text = await readFile(f); AB.file = f.name; if (!AB.title) AB.title = f.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' '); AB.suggest = guessLevel(AB.text); if (AB.suggest) AB.level = AB.suggest; render(); }
    catch (err) { toast(err.message || 'Could not read this file.'); }
  };
  $('#savebook').onclick = async () => {
    keep(); const ss = splitSentences(AB.text);
    if (ss.length < 2) return toast('Add a file or paste some text first.');
    if (!AB.title.trim()) return toast('Please type a title.');
    const id = 'my' + Date.now().toString(36);
    const meta = { id, title: AB.title.trim(), author: AB.author.trim(), level: AB.level, color: AB.color, art: 'book', n: ss.length };
    try { await dbPut('books', { id, s: ss.map(x => [x, null]) }); } catch (e) { return toast('Could not save the book on this device.'); }
    S.mybooks.unshift(meta); save(); AB = { title: '', author: '', level: 'B1', color: '#23a37f', text: '', suggest: null, file: '' };
    toast('Added to your ' + meta.level + ' shelf'); go('book-' + id);
  };
}

// Reader
let RD = { sel: null, allBn: false, page: 0, book: null };
const PER = 20;
V.book = async (id) => {
  let b = BOOKS.find(x => x.id === id);
  if (!b) { const m = S.mybooks.find(x => x.id === id); if (!m) return `<div class="pad"><p>Book not found.</p><a href="#read">Back to library</a></div>`; const full = await dbGet('books', id); b = { ...m, s: full?.s || [], mine: true }; }
  if (RD.book?.id !== b.id) { RD = { sel: null, allBn: false, page: Math.floor((S.pos[b.id] || 0) / PER), book: b }; } else RD.book = b;
  const n = b.s.length, pages = Math.ceil(n / PER), st = RD.page * PER, hl = S.hl[b.id] || [];
  const rows = b.s.slice(st, st + PER).map((x, k) => { const i = st + k; return `<span data-i="${i}" class="${hl.includes(i) ? 'hl' : ''} ${RD.sel === i ? 'sel' : ''}">${esc(x[0])}</span>${RD.allBn && x[1] ? `<span lang="bn" class="bn" style="display:block;font-size:17px;color:var(--p2);margin:2px 0 10px;cursor:default">${esc(x[1])}</span>` : ' '}`; }).join('');
  const s = RD.sel != null ? b.s[RD.sel] : null;
  return `<div class="pad stack" style="max-width:760px;margin:0 auto;padding-bottom:${s ? 230 : 0}px">
  <div class="row"><a class="iconbtn" href="#read" aria-label="Back to library">${ic('back', 20, 2.4)}</a><div style="flex:1"><b>${esc(b.title)}</b><div class="small muted">${esc(b.author || '')} · Level ${esc(b.level)} · page ${RD.page + 1} of ${pages}</div></div>
   <button class="btn ghost bn" id="allbn" style="height:44px;padding:0 12px" aria-pressed="${RD.allBn}">${RD.allBn ? 'Hide বাংলা' : 'বাংলা'}</button></div>
  <div class="prog"><i style="width:${(RD.page + 1) / pages * 100}%"></i></div>
  <div class="card row" style="background:linear-gradient(160deg,var(--warm1),var(--warm2));gap:14px;padding:12px"><div style="width:84px;flex:none">${coverSVG(b, 64, 88)}</div><p class="small" style="color:#5c3d00">Tap any sentence to see its Bangla meaning, hear it, or highlight it.</p></div>
  <div class="text">${rows}</div>
  <div class="row between"><button class="btn ghost" id="pp" ${RD.page ? '' : 'disabled'}>Previous</button>${RD.page === pages - 1 ? `<button class="btn pri" id="fin">Finish story</button>` : `<button class="btn pri" id="np">Next page</button>`}</div>
  ${b.src ? `<a class="small" href="${b.src}" target="_blank" rel="noopener">Read the full original free on Project Gutenberg</a>` : ''}</div>
  ${s ? `<div class="sheet"><div class="row between"><span class="small" style="color:#b9d3c9;font-weight:600">Bangla meaning</span><button id="xs" aria-label="Close" style="color:#fff;width:44px;height:44px">✕</button></div>
   <p class="bn" lang="bn" id="bnout">${s[1] ? esc(s[1]) : '<span style="opacity:.7;font-size:16px">Not translated yet.</span>'}</p>
   <div class="row" style="margin-top:12px;flex-wrap:wrap"><button class="btn pri" id="ls">Listen</button><button class="btn gold" id="hlb">${hl.includes(RD.sel) ? 'Remove highlight' : 'Highlight'}</button>${s[1] ? '' : `<button class="btn line" id="tr">Translate</button>`}</div></div>` : ''}`;
};
function bindBook() {
  const b = RD.book; if (!b) return;
  main.querySelectorAll('.text [data-i]').forEach(e => e.onclick = () => { RD.sel = +e.dataset.i; S.pos[b.id] = Math.max(S.pos[b.id] || 0, RD.sel); save(); render(); });
  const on = (id, f) => { const e = document.getElementById(id); if (e) e.onclick = f; };
  on('allbn', () => { RD.allBn = !RD.allBn; render(); if (RD.allBn && b.mine) toast('Bangla shows for sentences you have translated.'); });
  on('xs', () => { RD.sel = null; render(); });
  on('ls', () => say(b.s[RD.sel][0]));
  on('hlb', () => { const h = S.hl[b.id] = S.hl[b.id] || []; const k = h.indexOf(RD.sel); k < 0 ? h.push(RD.sel) : h.splice(k, 1); save(); render(); });
  on('pp', () => { RD.page--; RD.sel = null; render(); scrollTo(0, 0); });
  on('np', () => { RD.page++; RD.sel = null; S.pos[b.id] = RD.page * PER; save(); render(); scrollTo(0, 0); });
  on('fin', () => { S.pos[b.id] = b.s.length - 1; log('read'); toast('Story finished. Well done!'); go('read'); });
  on('tr', async () => {
    const en = b.s[RD.sel][0];
    if (S.ai.p === 'copy' || !aiReady()) { window.open('https://translate.google.com/?sl=en&tl=bn&op=translate&text=' + encodeURIComponent(en), '_blank', 'noopener'); return; }
    $('#bnout').textContent = 'Translating…';
    try { const t = (await askAI('Translate this English sentence into natural, simple Bangla. Reply with only the Bangla sentence.\n\n' + en)).trim(); b.s[RD.sel][1] = t; await dbPut('books', { id: b.id, s: b.s }); render(); }
    catch (e) { $('#bnout').textContent = e.message; }
  });
}

// Speak
let SP = { part: 2, stream: null, rec: null, chunks: [], t0: 0, timer: null, url: null, blob: null, mode: 'video', txt: '', recog: null, prep: 0, p1: Object.keys(PART1)[0], fb: null };
V.speak = async () => {
  const cue = CUES[dayNo() % CUES.length];
  let body;
  if (SP.part === 1) body = `<div class="chips">${Object.keys(PART1).map(k => `<button data-p1="${k}" aria-pressed="${k === SP.p1}">${k}</button>`).join('')}</div>
   <div class="card stack" style="gap:10px">${PART1[SP.p1].map(q => `<div class="row"><button class="iconbtn" data-say="${esc(q)}" aria-label="Listen">${ic('sound', 18)}</button><b style="flex:1">${esc(q)}</b></div>`).join('')}<p class="small muted">Answer each question in 2 to 3 sentences. Give a reason and an example.</p></div>`;
  else if (SP.part === 3) body = `<div class="card stack" style="gap:10px"><p class="small muted">Linked to today's topic: ${esc(cue[0])}</p>${cue[2].map(q => `<div class="row"><button class="iconbtn" data-say="${esc(q)}" aria-label="Listen">${ic('sound', 18)}</button><b style="flex:1">${esc(q)}</b></div>`).join('')}<p class="small muted">Give longer answers: your opinion, a reason, an example, and the other side.</p></div>`;
  else body = `<div class="cuecard"><div class="small" style="font-weight:800;color:#8a5a00">Today's cue card</div><h2 style="margin-top:4px">${esc(cue[0])}</h2><p class="small" style="margin-top:6px;color:#5c3d00">You should say:</p><ul>${cue[1].map(x => `<li>${esc(x)}</li>`).join('')}</ul>
   <button class="btn ghost" id="prep" style="margin-top:10px;height:44px">${SP.prep ? `Planning time: ${SP.prep} s` : 'Start 1-minute planning timer'}</button></div>`;
  const recs = (await dbAll('media').catch(() => [])).sort((a, b) => b.t - a.t);
  const rec = !!SP.rec;
  return `<div class="pad stack" style="max-width:760px;margin:0 auto"><h1>${T('Speak')}</h1>
  <div class="seg" role="group" aria-label="Part">${[1, 2, 3].map(p => `<button data-part="${p}" aria-pressed="${SP.part === p}">Part ${p}${p === 2 ? ' · Today' : ''}</button>`).join('')}</div>
  ${body}
  <div class="cam" id="cam">${SP.url && !rec ? (SP.mode === 'video' ? `<video src="${SP.url}" controls playsinline></video>` : `<div class="ring"><audio src="${SP.url}" controls style="pointer-events:auto"></audio></div>`) : `<video id="live" muted playsinline autoplay></video>`}
   <div class="ring" id="ring">${SP.url && !rec ? '' : ringSVG(0)}</div>
   ${rec ? `<span class="badge">Recording ${SP.mode}</span>` : ''}
   ${!SP.stream && !SP.url ? `<div class="ring" style="pointer-events:auto"><button class="btn gold" id="cam-on">${SP.mode === 'video' ? 'Turn on camera' : 'Turn on microphone'}</button></div>` : ''}</div>
  <div class="row between"><div class="seg" style="width:170px"><button data-mode="video" aria-pressed="${SP.mode === 'video'}">Video</button><button data-mode="audio" aria-pressed="${SP.mode === 'audio'}">Audio</button></div>
   <button class="rec ${rec ? 'on' : ''}" id="recb" aria-label="${rec ? 'Stop recording' : 'Start recording'}"><i></i></button>
   <button class="btn ghost" id="again" ${SP.url ? '' : 'disabled'}>Try again</button></div>
  ${SP.url && !rec ? `<button class="btn pri" id="keep">${T('Save')} to ${T('My recordings')}</button>` : ''}
  <div class="card stack"><div class="row between"><h3>What you said</h3>${'webkitSpeechRecognition' in window || 'SpeechRecognition' in window ? '<span class="small muted">Filled in while you record</span>' : '<span class="small muted">Type or paste your answer</span>'}</div>
   <textarea id="txt" rows="4" placeholder="Your words appear here. You can also type them.">${esc(SP.txt)}</textarea>
   <button class="btn dark" id="sfb">${T('Get AI feedback')}</button><div id="sfbo">${SP.fb ? feedbackHTML(SP.fb, 'speak') : ''}</div></div>
  <div class="card"><h3>${T('My recordings')}</h3>${recs.length ? `<div class="stack" style="gap:8px;margin-top:10px">${recs.map(r => `<div class="row"><span class="ball ${r.kind === 'video' ? 'c' : 'g'}">${ic(r.kind === 'video' ? 'speak' : 'sound', 18)}</span><span style="flex:1"><b>${esc(r.topic)}</b><br><span class="small muted">${new Date(r.t).toLocaleString()} · ${Math.round(r.sec)} s</span></span><button class="btn ghost" data-play="${r.id}" style="height:40px">Play</button><button class="btn ghost" data-del="${r.id}" style="height:40px" aria-label="Delete">✕</button></div>`).join('')}</div>` : '<p class="muted" style="margin-top:6px">Your saved videos and audio stay on this device.</p>'}</div></div>`;
};
function ringSVG(sec) { const c = 2 * Math.PI * 64, f = Math.min(1, sec / 60); return `<svg viewBox="0 0 160 160" width="200" height="200" aria-hidden="true"><circle cx="80" cy="80" r="64" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="12"/><circle cx="80" cy="80" r="64" fill="none" stroke="#f2b84b" stroke-width="12" stroke-linecap="round" stroke-dasharray="${f * c} ${c}" transform="rotate(-90 80 80)"/><text x="80" y="88" text-anchor="middle" font-size="30" font-weight="800" fill="#fff">${Math.floor(sec / 60)}:${pad(Math.floor(sec % 60))}</text><text x="80" y="110" text-anchor="middle" font-size="11" fill="#cde3da">of 1:00</text></svg>`; }
async function camOn() {
  try { SP.stream = await navigator.mediaDevices.getUserMedia(SP.mode === 'video' ? { video: { facingMode: 'user' }, audio: true } : { audio: true }); }
  catch (e) { toast('Please allow the ' + (SP.mode === 'video' ? 'camera and microphone' : 'microphone') + ' in your browser.'); return false; }
  render(); return true;
}
function camOff() { SP.stream?.getTracks().forEach(t => t.stop()); SP.stream = null; }
function startRec() {
  SP.chunks = []; SP.fb = null;
  const types = SP.mode === 'video' ? ['video/webm;codecs=vp8,opus', 'video/webm', 'video/mp4'] : ['audio/webm', 'audio/mp4'];
  const type = types.find(t => window.MediaRecorder && MediaRecorder.isTypeSupported(t)) || '';
  try { SP.rec = new MediaRecorder(SP.stream, type ? { mimeType: type } : undefined); } catch (e) { return toast('Recording is not supported on this browser.'); }
  SP.rec.ondataavailable = e => e.data.size && SP.chunks.push(e.data);
  SP.rec.onstop = () => { SP.blob = new Blob(SP.chunks, { type: SP.rec.mimeType }); SP.sec = (Date.now() - SP.t0) / 1000; if (SP.url) URL.revokeObjectURL(SP.url); SP.url = URL.createObjectURL(SP.blob); SP.rec = null; clearInterval(SP.timer); stopRecog(); camOff(); render(); };
  SP.rec.start(); SP.t0 = Date.now(); startRecog();
  SP.timer = setInterval(() => { const s = (Date.now() - SP.t0) / 1000; const r = document.getElementById('ring'); if (r) r.innerHTML = ringSVG(s); if (s >= 60) SP.rec?.stop(); }, 250);
  render();
}
function startRecog() { const R = window.SpeechRecognition || window.webkitSpeechRecognition; if (!R) return; try { const r = new R(); r.lang = 'en-GB'; r.continuous = true; r.interimResults = false; SP.txt = ''; r.onresult = e => { for (let i = e.resultIndex; i < e.results.length; i++) if (e.results[i].isFinal) SP.txt += e.results[i][0].transcript + ' '; const t = document.getElementById('txt'); if (t) t.value = SP.txt; }; r.start(); SP.recog = r; } catch (e) { } }
function stopRecog() { try { SP.recog?.stop(); } catch (e) { } SP.recog = null; }
function bindSpeak() {
  const on = (id, f) => { const e = document.getElementById(id); if (e) e.onclick = f; };
  const live = document.getElementById('live'); if (live && SP.stream && SP.mode === 'video') { live.srcObject = SP.stream; }
  main.querySelectorAll('[data-part]').forEach(b => b.onclick = () => { SP.part = +b.dataset.part; render(); });
  main.querySelectorAll('[data-p1]').forEach(b => b.onclick = () => { SP.p1 = b.dataset.p1; render(); });
  main.querySelectorAll('[data-say]').forEach(b => b.onclick = () => say(b.dataset.say));
  main.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => { if (SP.rec) return; camOff(); SP.mode = b.dataset.mode; render(); });
  on('cam-on', camOn);
  on('recb', async () => { if (SP.rec) return SP.rec.stop(); if (!SP.stream && !(await camOn())) return; if (SP.url) { URL.revokeObjectURL(SP.url); SP.url = null; } startRec(); });
  on('again', async () => { if (SP.url) URL.revokeObjectURL(SP.url); SP.url = null; SP.blob = null; await camOn(); });
  on('prep', () => { if (SP.prep) return; SP.prep = 60; const iv = setInterval(() => { SP.prep--; const e = document.getElementById('prep'); if (e) e.textContent = SP.prep ? `Planning time: ${SP.prep} s` : 'Time to speak!'; if (!SP.prep) { clearInterval(iv); say('Please start speaking now.'); } }, 1000); });
  on('keep', async () => { const cue = CUES[dayNo() % CUES.length]; const topic = SP.part === 2 ? cue[0] : SP.part === 1 ? 'Part 1: ' + SP.p1 : 'Part 3 discussion'; try { await dbPut('media', { id: 'r' + Date.now(), t: Date.now(), kind: SP.mode, blob: SP.blob, sec: SP.sec || 0, topic }); const all = (await dbAll('media')).sort((a, b) => b.t - a.t); for (const x of all.slice(12)) await dbDel('media', x.id); } catch (e) { return toast('Could not save on this device.'); } log('speak'); toast('Saved. Great practice!'); render(); });
  main.querySelectorAll('[data-play]').forEach(b => b.onclick = async () => { const r = await dbGet('media', b.dataset.play); if (!r) return; const u = URL.createObjectURL(r.blob); modal(`<h3>${esc(r.topic)}</h3>${r.kind === 'video' ? `<video src="${u}" controls autoplay playsinline style="width:100%;border-radius:16px;margin-top:10px"></video>` : `<audio src="${u}" controls autoplay style="width:100%;margin-top:10px"></audio>`}<button class="btn ghost" data-close style="margin-top:12px">Close</button>`); });
  main.querySelectorAll('[data-del]').forEach(b => b.onclick = async () => { await dbDel('media', b.dataset.del); render(); });
  const t = document.getElementById('txt'); if (t) t.oninput = () => SP.txt = t.value;
  on('sfb', async () => {
    const txt = (document.getElementById('txt').value || '').trim(); if (txt.split(/\s+/).length < 15) return toast('Say or type at least 15 words first.');
    const cue = CUES[dayNo() % CUES.length], q = SP.part === 2 ? cue[0] : SP.part === 1 ? PART1[SP.p1].join(' / ') : cue[2].join(' / ');
    const o = document.getElementById('sfbo'); o.innerHTML = '<p class="muted">Checking your answer…</p>';
    try { SP.fb = parseJSON(await askAI(`You are an IELTS speaking examiner. The learner is from Bangladesh. Question: "${q}". Their spoken answer (transcribed, ignore punctuation): """${txt}""". Estimate IELTS speaking bands from the words only (you cannot hear pronunciation). Reply ONLY with JSON: {"overall":6.5,"criteria":{"Fluency and coherence":6.5,"Vocabulary":6,"Grammar":6.5},"fixes":[{"wrong":"...","right":"...","why":"short reason"}],"tips":["...","..."],"better":"a natural band-8 version of their answer, under 120 words","bn":"one short tip in Bangla"}. Give 2 to 4 fixes.`)); o.innerHTML = feedbackHTML(SP.fb, 'speak'); log('speak'); }
    catch (e) { o.innerHTML = `<p style="color:var(--coral2)">${esc(e.message)}</p>`; }
  });
}
function feedbackHTML(f, kind) {
  const cr = Object.entries(f.criteria || {});
  return `<div class="stack" style="margin-top:6px"><div class="row" style="gap:16px"><div class="band"><b>${fmt(+f.overall || 0)}</b><span class="small" style="font-weight:700">est. band</span></div><div class="stack" style="flex:1;gap:8px">${cr.map(([n, v]) => `<div class="bar"><span>${esc(n)}</span><div class="tr"><i style="width:${(+v || 0) / 9 * 100}%"></i></div><b>${fmt(+v || 0)}</b></div>`).join('')}</div></div>
  ${(f.fixes || []).map(x => `<div class="fix"><div><s>${esc(x.wrong)}</s> <ins>${esc(x.right)}</ins></div><div class="small muted">${esc(x.why)}</div></div>`).join('')}
  ${(f.tips || []).length ? `<ul style="margin:0;padding-left:20px;line-height:1.7">${f.tips.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
  ${f.bn ? `<p lang="bn" class="bn" style="background:var(--t1);padding:10px 12px;border-radius:14px">${esc(f.bn)}</p>` : ''}
  ${f.better ? `<details><summary style="font-weight:800;cursor:pointer">See a better version</summary><p style="margin-top:8px;line-height:1.7">${esc(f.better)}</p></details>` : ''}
  <p class="small muted">An AI estimate to guide practice, not an official IELTS score.</p></div>`;
}

// Write
let WR = { p: dayNo() % PROMPTS.length, t: 0, iv: null, fb: null };
V.write = () => {
  const pr = PROMPTS[WR.p], wc = (S.draft.match(/\b[\w'-]+\b/g) || []).length;
  return `<div class="pad stack" style="max-width:820px;margin:0 auto"><h1>${T('Write')}</h1>
  <div class="card" style="background:linear-gradient(165deg,var(--ink2),var(--ink));color:#fff"><div class="row between"><span class="small" style="color:#b9d3c9;font-weight:700">Task 2 · ${esc(pr[0])}</span><select id="pick" aria-label="Choose a prompt" style="width:auto;min-height:40px;padding:6px 10px;background:#24443a;color:#fff;border-color:#3f5a51">${PROMPTS.map((x, i) => `<option value="${i}" ${i === WR.p ? 'selected' : ''}>Prompt ${i + 1}</option>`).join('')}</select></div>
   <p style="font-size:18px;font-weight:700;line-height:1.45;margin-top:8px">${esc(pr[1])}</p><p class="small" style="color:#b9d3c9;margin-top:6px">Write at least 250 words. You have 40 minutes.</p></div>
  <div class="row between"><b style="color:${wc >= 250 ? 'var(--p2)' : 'var(--mute)'}" id="wc">${wc} words</b><button class="btn ghost" id="tm" style="height:42px">${WR.iv ? fmtT(WR.t) : 'Start 40-minute timer'}</button></div>
  <textarea id="essay" rows="14" placeholder="Start writing your essay here…">${esc(S.draft)}</textarea>
  <button class="btn pri" id="wfb">${T('Get AI feedback')}</button><div id="wfbo">${WR.fb ? feedbackHTML(WR.fb, 'write') : ''}</div>
  ${S.essays.length ? `<div class="card"><h3>Past essays</h3><div class="stack" style="gap:6px;margin-top:8px">${S.essays.slice(0, 8).map(e => `<div class="row"><span class="ball g" style="width:44px">${fmt(e.b)}</span><span style="flex:1" class="small">${esc(e.p.slice(0, 80))}…<br><span class="muted">${esc(e.d)} · ${e.w} words</span></span></div>`).join('')}</div></div>` : ''}</div>`;
};
const fmtT = s => `${Math.floor(s / 60)}:${pad(s % 60)} left`;
function bindWrite() {
  const ta = $('#essay'); ta.oninput = () => { S.draft = ta.value; save(); const n = (ta.value.match(/\b[\w'-]+\b/g) || []).length; const w = $('#wc'); w.textContent = n + ' words'; w.style.color = n >= 250 ? 'var(--p2)' : 'var(--mute)'; };
  $('#pick').onchange = e => { WR.p = +e.target.value; WR.fb = null; render(); };
  $('#tm').onclick = () => { if (WR.iv) { clearInterval(WR.iv); WR.iv = null; render(); return; } WR.t = 2400; WR.iv = setInterval(() => { WR.t--; const b = document.getElementById('tm'); if (b) b.textContent = fmtT(WR.t); if (WR.t <= 0) { clearInterval(WR.iv); WR.iv = null; toast('Time is up!'); } }, 1000); render(); };
  $('#wfb').onclick = async () => {
    const txt = S.draft.trim(), n = (txt.match(/\b[\w'-]+\b/g) || []).length; if (n < 80) return toast('Write at least 80 words first.');
    const o = $('#wfbo'); o.innerHTML = '<p class="muted">Checking your essay…</p>';
    try {
      WR.fb = parseJSON(await askAI(`You are a strict but kind IELTS Writing Task 2 examiner. The learner is from Bangladesh. Task: "${PROMPTS[WR.p][1]}". Essay (${n} words): """${txt}""". Reply ONLY with JSON: {"overall":6.5,"criteria":{"Task response":6,"Coherence and cohesion":6.5,"Vocabulary":6.5,"Grammar":6},"fixes":[{"wrong":"exact words from the essay","right":"corrected words","why":"short reason"}],"tips":["3 short tips to reach the next band"],"better":"a band-8 rewrite of their introduction paragraph","bn":"one short tip in Bangla"}. Give 3 to 6 fixes.`));
      o.innerHTML = feedbackHTML(WR.fb, 'write'); S.essays.unshift({ d: today(), p: PROMPTS[WR.p][1], w: n, b: +WR.fb.overall || 0 }); S.essays = S.essays.slice(0, 30); log('write');
    } catch (e) { o.innerHTML = `<p style="color:var(--coral2)">${esc(e.message)}</p>`; }
  };
}

// Progress
V.progress = () => {
  const sc = S.scores;
  return `<div class="pad stack" style="max-width:900px;margin:0 auto"><h1>${T('Progress')}</h1>
  <div class="card stack"><div class="row between"><h3>${T('Band scores')}</h3><span class="small" style="color:var(--coral2);font-weight:800">Target ${fmt(S.target)}</span></div>
   ${sc.length ? `<svg id="chart" width="100%" height="220" role="img" aria-label="Overall band over time"></svg>` : `<p class="muted">Add a mock test score below to start your chart.</p>`}</div>
  <div class="card stack"><h3>Add a mock test score</h3>
   <div class="grid2" style="grid-template-columns:repeat(2,minmax(0,1fr));gap:10px">${[['L', 'Listening'], ['R', 'Reading'], ['W', 'Writing'], ['S', 'Speaking']].map(([k, n]) => `<div><label class="l" for="s${k}">${n}</label><input type="number" id="s${k}" min="0" max="9" step="0.5" inputmode="decimal" placeholder="6.5"></div>`).join('')}</div>
   <div><label class="l" for="sd">Date</label><input type="date" id="sd" value="${today()}"></div><button class="btn pri" id="addsc">Add score</button></div>
  ${sc.length ? `<div class="card"><h3>All scores</h3><div class="stack" style="gap:8px;margin-top:8px">${sc.slice().reverse().map((x, i) => `<div class="row"><span class="ball g" style="width:48px">${fmt(x.o)}</span><span style="flex:1" class="small"><b>${esc(x.d)}</b><br>L ${fmt(x.L)} · R ${fmt(x.R)} · W ${fmt(x.W)} · S ${fmt(x.S)}</span><button class="btn ghost" data-rm="${sc.length - 1 - i}" style="height:40px" aria-label="Delete">✕</button></div>`).join('')}</div></div>` : ''}
  <div class="grid2" style="grid-template-columns:repeat(2,minmax(0,1fr))">${[[streak(), 'day streak'], [Object.keys(S.known).length, 'words known'], [Object.keys(S.pos).length, 'books started'], [S.essays.length, 'essays checked']].map(([v, n]) => `<div class="card"><div style="font-size:34px;font-weight:800;color:var(--p2)">${v}</div><div class="muted">${n}</div></div>`).join('')}</div></div>`;
};
function drawChart() {
  const svg = document.getElementById('chart'); if (!svg) return; const sc = S.scores, w = svg.clientWidth || 600, h = 220, l = 34, r = 12, t = 14, b = 30;
  const y = v => t + (h - t - b) * (1 - (v - 3) / 6), x = i => l + (sc.length < 2 ? (w - l - r) / 2 : i * (w - l - r) / (sc.length - 1));
  let s = ''; for (let v = 3; v <= 9; v++) s += `<line x1="${l}" x2="${w - r}" y1="${y(v)}" y2="${y(v)}" stroke="#e6eee9"/><text x="${l - 8}" y="${y(v) + 4}" text-anchor="end" font-size="12" fill="#56685f">${v}</text>`;
  s += `<line x1="${l}" x2="${w - r}" y1="${y(S.target)}" y2="${y(S.target)}" stroke="#c2452b" stroke-dasharray="6 5" stroke-width="2"/><text x="${w - r}" y="${y(S.target) - 6}" text-anchor="end" font-size="12" font-weight="700" fill="#c2452b">Target ${fmt(S.target)}</text>`;
  s += `<path d="${sc.map((p, i) => (i ? 'L' : 'M') + x(i) + ' ' + y(p.o)).join(' ')}" fill="none" stroke="#0f7a5f" stroke-width="3.5" stroke-linejoin="round"/>`;
  s += sc.map((p, i) => `<circle cx="${x(i)}" cy="${y(p.o)}" r="6" fill="#fff" stroke="#0f7a5f" stroke-width="3"/><text x="${x(i)}" y="${h - 8}" text-anchor="middle" font-size="11" fill="#56685f">${esc(p.d.slice(5))}</text>`).join('');
  svg.innerHTML = s;
}
function bindProgress() {
  drawChart(); const svg = document.getElementById('chart'); if (svg) { const ro = new ResizeObserver(drawChart); ro.observe(svg); }
  $('#addsc').onclick = () => { const g = k => parseFloat($('#s' + k).value); const v = { L: g('L'), R: g('R'), W: g('W'), S: g('S') }; if (Object.values(v).some(n => isNaN(n) || n < 0 || n > 9)) return toast('Enter all four scores from 0 to 9.'); const o = ieltsRound((v.L + v.R + v.W + v.S) / 4); S.scores.push({ d: $('#sd').value || today(), ...v, o }); S.scores.sort((a, b) => a.d < b.d ? -1 : 1); save(); toast('Score added: overall ' + fmt(o)); render(); };
  main.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { S.scores.splice(+b.dataset.rm, 1); save(); render(); });
}

// Settings
V.settings = () => {
  const p = S.ai.p;
  return `<div class="pad stack" style="max-width:700px;margin:0 auto"><h1>${T('Settings')}</h1>
  <div class="card stack" style="background:linear-gradient(165deg,var(--p1),var(--p2));color:#fff">
   <div><label class="l" for="nm" style="color:#e2f4ec">Your name</label><input type="text" id="nm" value="${esc(S.name)}" placeholder="Your name"></div>
   <div class="grid2" style="grid-template-columns:repeat(2,minmax(0,1fr));gap:10px"><div><label class="l" for="tg" style="color:#e2f4ec">Target band</label><input type="number" id="tg" min="4" max="9" step="0.5" value="${S.target}"></div><div><label class="l" for="ex" style="color:#e2f4ec">Exam date</label><input type="date" id="ex" value="${esc(S.exam)}"></div></div>
   <div><label class="l" for="gl" style="color:#e2f4ec">Daily goal (tasks per day)</label><select id="gl">${[1, 2, 3, 4].map(n => `<option ${n === S.goal ? 'selected' : ''}>${n}</option>`).join('')}</select></div></div>
  <div><h3>App language</h3><div class="seg" style="margin-top:8px"><button data-lang="en" aria-pressed="${S.lang === 'en'}">English</button><button data-lang="bn" aria-pressed="${S.lang === 'bn'}" class="bn">বাংলা</button></div></div>
  <div><h3>AI teacher for feedback</h3><p class="muted">The first four are free. Your key stays only on this device.</p>
   <div class="stack" style="gap:8px;margin-top:10px">${Object.entries(PROV).map(([k, v]) => `<button class="opt" data-p="${k}" aria-pressed="${k === p}"><span class="ball" style="background:radial-gradient(circle at 30% 25%,${shade(v.c, .45)},${v.c} 50%,${shade(v.c, -.35)})">${v.l}</span><span style="flex:1"><b>${v.n}</b> ${v.free ? '<span class="small" style="background:var(--t1);color:var(--p2);padding:2px 8px;border-radius:8px;font-weight:800">Free</span>' : ''}<br><span class="small muted">${v.d}</span></span></button>`).join('')}</div></div>
  ${p !== 'copy' ? `<div class="card stack"><div><label class="l" for="key">${PROV[p].n} key</label><input type="password" id="key" value="${esc(S.ai.keys[p] || '')}" placeholder="Paste your key here" autocomplete="off"></div>
   <div><label class="l" for="mdl">Model (leave as it is unless you know)</label><input type="text" id="mdl" value="${esc(S.ai.models[p] || PROV[p].m)}"></div>
   <div class="row" style="flex-wrap:wrap"><button class="btn pri" id="savekey">Save key</button><button class="btn ghost" id="test">Test it</button><button class="btn gold" id="guide">How to get a free key</button></div></div>` : `<div class="card"><p>With copy and paste, Kotha prepares the request for you. You paste it into the free ChatGPT, Gemini or Claude website, then paste the answer back. No key needed.</p></div>`}
  <div class="card stack"><h3>Your data</h3><p class="muted">Your progress is saved in this browser on this device. Copy it to move to another device.</p>
   <div class="row" style="flex-wrap:wrap"><button class="btn ghost" id="exp">Copy my data</button><button class="btn ghost" id="imp">Paste data</button><button class="btn ghost" id="install" hidden>Install app</button></div></div>
  <p class="small muted">Kotha is free. Stories come from public-domain classics. AI scores are estimates, not official IELTS results.</p></div>`;
};
const GUIDE = {
  gemini: ['On your phone or computer, open aistudio.google.com', 'Sign in with your Google (Gmail) account. It is free.', 'Tap "Get API key", then "Create API key".', 'Copy the long key that appears (it starts with "AIza").', 'Come back to Kotha, paste it in the key box and tap Save key.'],
  groq: ['Open console.groq.com', 'Sign up free with Google or email.', 'Open "API Keys" and tap "Create API Key".', 'Copy the key (it starts with "gsk_").', 'Paste it here in Kotha and tap Save key.'],
  openrouter: ['Open openrouter.ai', 'Sign up free.', 'Open "Keys" and create a key.', 'Copy the key (it starts with "sk-or-").', 'Paste it here and tap Save key. Free models end with ":free".'],
  openai: ['Open platform.openai.com', 'Sign in and add billing (this one costs money).', 'Create an API key and copy it.', 'Paste it here and tap Save key.'],
  claude: ['Open console.anthropic.com', 'Sign in and add credit (this one costs money).', 'Create an API key and copy it.', 'Paste it here and tap Save key.']
};
const LINK = { gemini: 'https://aistudio.google.com/app/apikey', groq: 'https://console.groq.com/keys', openrouter: 'https://openrouter.ai/keys', openai: 'https://platform.openai.com/api-keys', claude: 'https://console.anthropic.com/' };
let deferredInstall = null; addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredInstall = e; const b = document.getElementById('install'); if (b) b.hidden = false; });
function bindSettings() {
  const sv = () => { S.name = $('#nm').value.trim(); S.target = Math.min(9, Math.max(4, parseFloat($('#tg').value) || 7)); S.exam = $('#ex').value; S.goal = +$('#gl').value; save(); };
  ['nm', 'tg', 'ex', 'gl'].forEach(i => $('#' + i).onchange = sv);
  main.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => { S.lang = b.dataset.lang; save(); render(); });
  main.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { S.ai.p = b.dataset.p; save(); render(); });
  const on = (id, f) => { const e = document.getElementById(id); if (e) e.onclick = f; };
  on('savekey', () => { const p = S.ai.p; S.ai.keys[p] = $('#key').value.trim(); S.ai.models[p] = $('#mdl').value.trim() || PROV[p].m; save(); toast('Key saved on this device.'); });
  on('test', async () => { const p = S.ai.p; S.ai.keys[p] = $('#key').value.trim(); S.ai.models[p] = $('#mdl').value.trim() || PROV[p].m; save(); toast('Testing…'); try { const r = await askAI('Reply with just the word: ready'); toast(r ? 'It works! The AI replied.' : 'No reply. Check the key.'); } catch (e) { toast('Not working: ' + e.message.slice(0, 120)); } });
  on('guide', () => { const p = S.ai.p; modal(`<h2>Get a ${PROV[p].free ? 'free ' : ''}${PROV[p].n} key</h2><ol class="steps">${GUIDE[p].map(s => `<li>${esc(s)}</li>`).join('')}</ol><div class="row" style="margin-top:14px;flex-wrap:wrap"><a class="btn pri" href="${LINK[p]}" target="_blank" rel="noopener">Open the key page</a><button class="btn ghost" data-close>Done</button></div><p class="small muted" style="margin-top:10px">Keep your key private. Each friend should make their own free key.</p>`); });
  on('exp', async () => { const d = JSON.stringify({ ...S, ai: { ...S.ai, keys: {} } }); try { await navigator.clipboard.writeText(d); toast('Copied. Paste it on your other device.'); } catch (e) { modal(`<h3>Your data</h3><textarea rows="8" readonly>${esc(d)}</textarea><button class="btn ghost" data-close style="margin-top:10px">Close</button>`); } });
  on('imp', () => { const l = modal(`<h3>Paste your data</h3><textarea id="impt" rows="8"></textarea><div class="row" style="margin-top:10px"><button class="btn pri" id="impok">Load</button><button class="btn ghost" data-close>Cancel</button></div>`); l.querySelector('#impok').onclick = () => { try { const d = JSON.parse(l.querySelector('#impt').value); S = Object.assign({}, DEF, d, { ai: S.ai }); save(); closeModal(); toast('Data loaded.'); render(); } catch (e) { toast('That does not look like Kotha data.'); } }; });
  const ib = document.getElementById('install'); if (ib) { ib.hidden = !deferredInstall; ib.onclick = async () => { deferredInstall?.prompt(); deferredInstall = null; ib.hidden = true; }; }
}

// ---------- router ----------
const BIND = { words: bindWords, read: bindRead, add: bindAdd, book: bindBook, speak: bindSpeak, write: bindWrite, progress: bindProgress, settings: bindSettings };
let seq = 0;
async function render() {
  const h = decodeURIComponent(location.hash.slice(1)) || 'today';
  let [r, ...rest] = h.split('-'); const arg = rest.join('-');
  if (!V[r]) r = 'today';
  if (r !== 'speak' && (SP.stream || SP.rec)) { try { SP.rec?.stop(); } catch (e) { } camOff(); }
  chrome(r); document.documentElement.lang = S.lang === 'bn' ? 'bn' : 'en';
  const my = ++seq; const html = await V[r](arg);
  if (my !== seq) return;
  main.innerHTML = html; BIND[r]?.();
}
function go(h) { if (location.hash === '#' + h) render(); else location.hash = h; }
addEventListener('hashchange', () => { render(); scrollTo(0, 0); });
render();
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => { });
}
