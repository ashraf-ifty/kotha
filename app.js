// Kotha app logic. Plain JS, no build step.
{
const $ = s => document.querySelector(s);
const main = $('#main');
const KEY = 'kotha.v1';
const APP_V = '3.0';
const DEF = { name: '', target: 7, exam: '', lang: 'en', goal: 3, days: {}, known: {}, saved: {}, hl: {}, pos: {}, scores: [], essays: [], ai: { p: 'gemini', keys: {}, models: {} }, draft: '', mybooks: [], testDay: 5, tests: [], run: null, wday: 6, wlevel: 'B1', rev: {}, daily: null, intro: {}, pknown: {}, pintro: {}, pdaily: null, rt: {}, rtb: {}, rgoal: 15, apps: [], lastBook: '', lt: {}, lgoal: 20, vids: [], lwords: [], lastVid: '', vnotes: {}, theme: 'dark', mist: [], chat: null, gdone: {}, mocks: [], mock: null };
let S;
try { S = Object.assign({}, DEF, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { S = { ...DEF }; }
S.ai = Object.assign({ p: 'gemini', keys: {}, models: {} }, S.ai);
{ const OLD = ['gemini-2.5-flash', 'llama-3.3-70b-versatile', 'meta-llama/llama-3.3-70b-instruct:free', 'gpt-4o-mini']; for (const k in S.ai.models) if (OLD.includes(S.ai.models[k])) delete S.ai.models[k]; }
if (!S.w6) { if (S.wday === 10) S.wday = 6; S.w6 = 1; }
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
  gemini: { n: 'Gemini', d: 'Free key from Google AI Studio', free: true, m: 'gemini-3.5-flash-lite', c: '#3f8fd8', l: 'G' },
  groq: { n: 'Groq', d: 'Free key, very fast', free: true, m: 'openai/gpt-oss-120b', c: '#0f2620', l: 'Q' },
  openrouter: { n: 'OpenRouter', d: 'Free models available', free: true, m: 'openrouter/free', c: '#5b48c2', l: 'R' },
  copy: { n: 'Copy and paste', d: 'Free: use ChatGPT, Gemini or Claude in your browser', free: true, m: '', c: '#2e9c6a', l: 'C' },
  openai: { n: 'ChatGPT (API)', d: 'Paid API key', free: false, m: 'gpt-4o-mini', c: '#10a37f', l: 'O' },
  claude: { n: 'Claude (API)', d: 'Paid API key', free: false, m: 'claude-haiku-5-5', c: '#d97757', l: 'A' }
};
const aiReady = () => S.ai.p === 'copy' || !!S.ai.keys[S.ai.p];
async function askAI(prompt) {
  const p = S.ai.p;
  if (p === 'copy') return copyFlow(prompt);
  if (!S.ai.keys[p]) { const k = await keyModal(p); if (k === 'copy') return copyFlow(prompt); }
  try { return await askAI1(prompt); }
  catch (e) {
    if (!/model|not found|no longer|decommission|deprecat|not available|not supported|404/i.test(e.message)) throw e;
    const m = await findModel(p).catch(() => null);
    if (!m || m === (S.ai.models[p] || PROV[p].m)) throw e;
    S.ai.models[p] = m; save(); toast('Switched to the newer model ' + m);
    return askAI1(prompt);
  }
}
async function findModel(p) {
  const key = S.ai.keys[p], rank = id => { let s = 0; if (/flash-lite/.test(id)) s += 30; else if (/flash/.test(id)) s += 20; if (/gpt-oss-120b|70b|120b/.test(id)) s += 25; if (/:free$|^openrouter\/free$/.test(id)) s += 10; if (/preview|exp|image|tts|audio|live|embed|vision|guard|whisper|thinking/.test(id)) s -= 50; const v = id.match(/(\d+(?:\.\d+)?)/); return s + (v ? parseFloat(v[1]) : 0); };
  if (p === 'gemini') { const j = await (await fetch(`https://generativelanguage.googleapis.com/v1beta/models?pageSize=200&key=${encodeURIComponent(key)}`)).json(); const ids = (j.models || []).filter(m => (m.supportedGenerationMethods || []).includes('generateContent')).map(m => m.name.replace('models/', '')).filter(id => /^gemini/.test(id)); return ids.sort((x, y) => rank(y) - rank(x))[0]; }
  const url = { groq: 'https://api.groq.com/openai/v1/models', openrouter: 'https://openrouter.ai/api/v1/models', openai: 'https://api.openai.com/v1/models' }[p]; if (!url) return null;
  const j = await (await fetch(url, { headers: { Authorization: 'Bearer ' + key } })).json(); let ids = (j.data || []).map(m => m.id);
  if (p === 'openrouter') ids = ids.filter(id => /:free$/.test(id)); if (p === 'openai') ids = ids.filter(id => /^gpt-[\d.]+(-mini)?$/.test(id));
  return ids.sort((x, y) => rank(y) - rank(x))[0];
}
async function askAI1(prompt) {
  const p = S.ai.p, key = S.ai.keys[p], model = S.ai.models[p] || PROV[p].m;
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
function keyModal(p) {
  return new Promise((ok, no) => {
    const l = modal(`<h2>Add a free AI key first</h2><p class="muted" style="margin:6px 0 10px">The AI needs a key to answer. It is free and takes about 2 minutes. Your message is kept.</p>
    <ol class="steps">${GUIDE[p].map(s => `<li>${esc(s)}</li>`).join('')}</ol>
    <a class="btn gold" href="${LINK[p]}" target="_blank" rel="noopener" style="margin-top:10px">Open ${esc(PROV[p].n)} in a new tab</a>
    <label class="l" for="qk" style="margin-top:14px">Paste your ${esc(PROV[p].n)} key here</label><input type="password" id="qk" placeholder="Paste your key" autocomplete="off">
    <div class="stack" style="margin-top:12px;gap:8px"><button class="btn pri" id="qkok">Save and continue</button><button class="btn ghost" id="qkcopy">Use copy and paste instead</button><button class="btn ghost" data-close>Cancel</button></div>`);
    l.querySelector('#qkok').onclick = () => { const v = l.querySelector('#qk').value.trim(); if (v.length < 10) return toast('Paste the whole key first.'); S.ai.keys[p] = v; save(); closeModal(); toast('Key saved. Sending…'); ok(v); };
    l.querySelector('#qkcopy').onclick = () => { closeModal(); ok('copy'); };
    l.querySelector('[data-close]').addEventListener('click', () => no(new Error('Add a free AI key to get answers.')));
    l.querySelector('.modal').addEventListener('click', e => { if (e.target.classList.contains('modal')) no(new Error('Add a free AI key to get answers.')); });
  });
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
  test: '<path d="M9 3h6v3H9z"/><path d="M8 4.5H6a2 2 0 0 0-2 2V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6.5a2 2 0 0 0-2-2h-2"/><path d="M8.5 13l2.5 2.5 4.5-5"/>',
  listen: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="5" height="7" rx="2"/><rect x="16" y="14" width="5" height="7" rx="2"/>',
  coach: '<path d="M4 5h16v10H9l-5 4z"/><path d="M8 9h8M8 12h5"/>', mistakes: '<path d="M4 4h16v16H4z"/><path d="M8 9l8 6M16 9l-8 6"/>',
  grammar: '<path d="M5 4h11l3 3v13H5z"/><path d="M8 10h8M8 14h8M8 18h5"/>', mock: '<path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z"/>', badges: '<circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 22l5-3 5 3-1.5-8"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', back: '<path d="M15 5l-7 7 7 7"/>', check: '<path d="M5 12l5 5 9-10"/>', sound: '<path d="M4 10v4h4l5 4V6L8 10z"/><path d="M16 9a4 4 0 0 1 0 6"/>'
};
const ic = (n, w = 22, sw = 2.1) => `<svg aria-hidden="true" width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${IC[n]}</svg>`;
const NAV = [['today', 'Today'], ['words', 'Words'], ['read', 'Read'], ['listen', 'Listen'], ['speak', 'Speak'], ['write', 'Write']];
function chrome(r) {
  const sec = secOf(r)[0]; document.body.dataset.sec = sec;
  $('#nav').innerHTML = SEC.map(([k, n, sy]) => `<a href="#${SECHOME[k]}" ${sec === k ? 'aria-current="page"' : ''}>${navIco(sy, sec === k)}${T(n)}</a>`).join('');
  $('#side').innerHTML = `<div class="row" style="padding:0 6px 22px"><div class="logo">K</div><b style="font-size:20px">Kotha</b></div>` + SEC.map(([k, n, sy]) => `<a href="#${SECHOME[k]}" ${sec === k ? 'aria-current="page"' : ''}>${navIco(sy, sec === k)}${T(n)}</a>`).join('') + `<button class="sidetheme" id="sidetheme">${S.theme === 'dark' ? '☀ ' + T('Day') : '☾ ' + T('Night')}</button>`;
  const st = document.getElementById('sidetheme'); if (st) st.onclick = toggleTheme;
}

// ---------- views ----------
const V = {};
V.today = () => {
  const h = new Date().getHours(), greet = T(h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening');
  const done = doneToday(), cue = CUES[dayNo() % CUES.length];
  const days = S.exam ? Math.max(0, Math.round((new Date(S.exam + 'T00:00:00') - new Date(today() + 'T00:00:00')) / 864e5)) : '–';
  const ps = planSteps(), pn = ps.filter(x => x[5]).length, pct = pn / ps.length, circ = 88;
  const cal = []; const d0 = new Date(); d0.setDate(d0.getDate() - 27);
  for (let i = 0; i < 28; i++) { const d = new Date(d0); d.setDate(d0.getDate() + i); const k = dkey(d); cal.push(`<i class="${active(k) ? 'on' : ''} ${k === today() ? 'today' : ''}" title="${k}"></i>`); }
  const plan = [['words', 'Learn 10 words', 'words'], ['read', 'Read a story', 'read'], ['speak', 'Speak for 1 minute', 'speak'], ['write', 'Write an essay', 'write']];
  const last = S.scores[S.scores.length - 1];
  return `<section class="hero">${orbArt()}
  <button class="themebtn" id="theme" aria-label="Switch light or dark">${S.theme === 'dark' ? '☀' : '☾'}</button>
  <a class="topbtn" href="#settings" aria-label="Settings">${ic('settings', 20)}</a>
  <div class="row"><div class="logo">K</div><b style="font-size:18px">Kotha</b></div>
  <p style="margin-top:20px;font-size:14px;opacity:.9">${new Date().toLocaleDateString(S.lang === 'bn' ? 'bn-BD' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
  <h1 style="max-width:260px;margin-top:4px">${greet}${S.name ? `, <i style="color:var(--gold2)">${esc(S.name)}.</i>` : ''}</h1>
  <div class="stats">
   <div class="glass stat"><svg aria-hidden="true" width="30" height="34" viewBox="-22 -28 44 52">${flame(0, 0, 1)}</svg><div><b>${streak()}</b><span>${T('day streak')}</span></div></div>
   <div class="glass stat"><svg aria-hidden="true" width="34" height="34" viewBox="0 0 36 36"><circle cx="18" cy="18" r="14" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="5"/><circle cx="18" cy="18" r="14" fill="none" stroke="#f2b84b" stroke-width="5" stroke-linecap="round" stroke-dasharray="${pct * circ} 88" transform="rotate(-90 18 18)"/></svg><div><b>${pn}/${ps.length}</b><span>${T('today\'s plan')}</span></div></div>
   <div class="glass stat"><svg aria-hidden="true" width="34" height="34" viewBox="0 0 40 40">${box(6, 16, 14, 14, 14, '#f7cd76')}</svg><div><b>${days}</b><span>${T('days to exam')}</span></div></div>
  </div></section>
  <div class="pad stack">${planIslands()}<div class="grid2">
   <div class="card row" style="gap:14px">
    <div style="width:84px;height:104px;flex:none;border-radius:20px;background:linear-gradient(160deg,var(--warm1),var(--warm2));display:grid;place-items:center"><svg aria-hidden="true" width="70" height="96" viewBox="0 0 70 96"><g class="fl3">${mic(35, 46, 1.15)}</g></svg></div>
    <div style="flex:1"><div class="small" style="font-weight:800;color:#8a5a00">Today's topic · Part 2</div><h3 style="margin-top:4px;line-height:1.3">${esc(cue[0])}</h3>
    <a class="btn dark" href="#speak" style="height:42px;margin-top:10px;width:100%">${T('Record 1-minute video')}</a></div></div>
  </div>
  </div>`;
};

// Words
const ALLW = (() => { const seen = new Set(), out = []; for (const w of [...Object.values(WORDS).flat(), ...VOCAB]) { const k = w[0].toLowerCase(); if (!seen.has(k)) { seen.add(k); out.push(w); } } return out; })();
const findW = word => ALLW.find(w => w[0] === word);
const LVS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
function setWords(n, l) { if (n === S.wday && l === S.wlevel) return; S.wday = n; S.wlevel = l; if (S.daily?.d === today()) { S.daily.list.forEach(w => { if (!S.known[w] && !S.rev[w]) delete S.intro[w]; }); S.daily = null; } save(); }
const TOPICS = Object.keys(VOCAB_SRC);
const addDays = (k, n) => { const d = new Date(k + 'T00:00:00'); d.setDate(d.getDate() + n); return dkey(d); };
const GAPS = [1, 3, 7, 14, 30, 60];
const dueWords = () => Object.entries(S.rev).filter(([, r]) => r.due <= today()).map(([w]) => findW(w)).filter(Boolean);
function dailyWords() {
  if (!S.daily || S.daily.d !== today()) {
    const li = LVS.indexOf(S.wlevel), dist = w => { const i = LVS.indexOf(w[4] || 'B2'); return i === li ? 0 : i === li + 1 ? 1 : i === li - 1 ? 2 : 3 + Math.abs(i - li); };
    const cand = VOCAB.filter(w => !S.known[w[0]] && !S.intro[w[0]] && !S.rev[w[0]]);
    const seed = dayNo(); cand.sort((x, y) => dist(x) - dist(y) || ((ALLW.indexOf(x) * 7 + seed) % 13) - ((ALLW.indexOf(y) * 7 + seed) % 13));
    const nw = cand.slice(0, S.wday).map(w => w[0]); nw.forEach(w => S.intro[w] = today());
    S.daily = { d: today(), list: nw }; save();
  }
  return S.daily.list.map(findW).filter(Boolean);
}
function wordList(set) {
  if (set === 'Today') return dailyWords();
  if (set === 'Review') return dueWords();
  if (set === 'My Words') return ALLW.filter(w => S.saved[w[0]]);
  if (WORDS[set]) return WORDS[set];
  return VOCAB.filter(w => w[5] === set && !(Object.values(WORDS).flat().some(x => x[0].toLowerCase() === w[0].toLowerCase())));
}
function markWord(w, ok) {
  const r = S.rev[w] || { n: 0 };
  if (ok) { S.known[w] = today(); r.n = Math.min(r.n + 1, GAPS.length); r.due = addDays(today(), GAPS[r.n - 1]); }
  else { r.n = 0; r.due = addDays(today(), 1); delete S.known[w]; }
  S.rev[w] = r; save();
}
let W = { set: 'Today', i: 0, show: false, quiz: false, q: null };
V.words = (arg) => {
  if (arg === 'phrases') { W.set = 'Phrases'; history.replaceState(null, '', '#words'); }
  const due = dueWords().length;
  const sets = ['Today', 'Phrases', ...(due ? ['Review'] : []), 'My Words', ...Object.keys(WORDS), ...TOPICS];
  if (!sets.includes(W.set)) W.set = 'Today';
  if (W.set === 'Phrases') return phrasesView(sets, due);
  const list = wordList(W.set);
  if (W.i >= list.length) W.i = 0;
  const w = list[W.i];
  const knownN = list.filter(x => S.known[x[0]]).length;
  const label = { Today: "Today's words", Review: 'Words to review', 'My Words': 'My Words' }[W.set] || W.set + ' set';
  let card;
  if (!w) card = W.set === 'My Words' ? `<div class="card"><h3>No saved words yet</h3><p class="muted">Tap "${T('Save to My Words')}" on any word to keep it here.</p></div>` : `<div class="card"><h3>All done here</h3><p class="muted">You have learned every word in this list. Try another topic.</p></div>`;
  else if (W.quiz) card = quizView(list);
  else card = `<div class="wcard"><svg aria-hidden="true" width="150" height="150" viewBox="0 0 150 150" style="position:absolute;right:-22px;top:70px"><g class="fl">${sphere(90, 70, 42, '#f4a08e')}</g><g class="fl2">${sphere(40, 120, 16, '#f7cd76')}</g></svg>
   <div class="row between" style="position:relative"><span class="pill">${esc(w[1])}${w[4] ? ' · ' + w[4] : ''} · ${W.i + 1} of ${list.length}</span><button class="iconbtn" id="say" aria-label="Listen" style="color:var(--coral2)">${ic('sound', 20, 2.4)}</button></div>
   <div class="w" style="position:relative">${esc(w[0])}</div>
   ${W.show ? `<div class="bn" lang="bn" style="position:relative">${esc(w[2])}</div><p class="ex" style="position:relative">${esc(w[3])}</p>` : `<button class="btn gold" id="reveal" style="margin-top:auto;position:relative">Show Bangla meaning</button>`}</div>
   <div class="grid2" style="grid-template-columns:repeat(3,minmax(0,1fr));gap:8px">
    <button class="btn ghost" id="sv" style="padding:0 8px">${S.saved[w[0]] ? 'Saved' : 'Save'}</button><button class="btn ghost" id="ny" style="padding:0 8px">Not yet</button><button class="btn dark" id="kn" style="padding:0 8px">${S.known[w[0]] ? 'Known' : 'I know it'}</button></div>
   <div class="row between"><button class="btn ghost" id="prev">Previous</button><span class="muted">${knownN} of ${list.length} known</span><button class="btn ghost" id="next">Next</button></div>`;
  return `<div class="pad stack"><div><p class="muted" style="font-weight:700">${esc(label)}</p><h1>${T('Words')}</h1></div>
  <div class="chips" role="group" aria-label="Word sets">${sets.map(s => `<button data-set="${esc(s)}" aria-pressed="${s === W.set}">${s === 'Review' ? `Review (${due})` : esc(s)}</button>`).join('')}</div>
  ${W.set === 'Today' ? `<div class="row" style="gap:10px;flex-wrap:wrap"><b class="small">Your level</b><div class="chips" role="group" aria-label="Word level" style="flex:1">${LVS.map(l => `<button data-wl="${l}" aria-pressed="${l === S.wlevel}">${l}</button>`).join('')}</div></div>
  <p class="small muted" style="margin:-4px 0 0">${S.wday} new words a day at level ${S.wlevel}. Words you mark "Not yet" come back tomorrow; words you know come back later for review. Change this in <a href="#settings">Settings</a>.</p>` : ''}
  ${card}
  ${!W.quiz && list.length ? `<button class="card row" id="quiz" style="text-align:left;width:100%"><span class="ball g">Aa</span><span style="flex:1"><b>${T('Spelling quiz')}</b><br><span class="muted">Hear the word, then type it</span></span><b style="color:var(--p2)">Start</b></button>` : ''}
  <details class="card"><summary style="font-weight:800;cursor:pointer">All words in this list (${list.length})</summary><div class="stack" style="gap:8px;margin-top:10px">${list.map((x, i) => `<button class="row" data-go="${i}" style="text-align:left"><b style="flex:1">${esc(x[0])}</b><span lang="bn" class="bn muted">${esc(x[2])}</span>${S.known[x[0]] ? `<span class="ball g" style="width:24px;height:24px;border-radius:8px">${ic('check', 14, 3)}</span>` : ''}</button>`).join('')}</div></details>
  <p class="small muted">${ALLW.length} words in Kotha · ${Object.keys(S.known).length} known · <a href="https://github.com/ashraf-ifty/kotha/issues/new?title=${encodeURIComponent('Mistake in a word or phrase')}&body=${encodeURIComponent('Word or phrase:\nWhat is wrong:\nBetter Bangla or English:')}" target="_blank" rel="noopener">Report a mistake</a></p></div>`;
};
function quizView(list) {
  if (!W.q) { const w = list[Math.floor(Math.random() * list.length)]; W.q = { w, r: null }; }
  const { w, r } = W.q;
  return `<div class="card stack"><div class="row between"><h3>Spelling quiz</h3><button class="btn ghost" id="qx" style="height:40px">Close</button></div>
  <p lang="bn" class="bn" style="font-size:22px;font-weight:700">${esc(w[2])}</p><p class="muted">${esc(w[3].replace(new RegExp(w[0].slice(0, -1) + '\\w*', 'i'), '_____'))}</p>
  <div class="row"><button class="btn gold" id="qs">${ic('sound', 18)}Hear it</button><input type="text" id="qa" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type the word"></div>
  ${r === null ? `<button class="btn pri" id="qc">Check</button>` : `<p style="font-weight:800;color:${r ? 'var(--p2)' : 'var(--coral2)'}">${r ? 'Correct!' : 'Not quite. It is spelled: ' + esc(w[0])}</p><button class="btn pri" id="qn">Next word</button>`}</div>`;
}
const PGROUPS = [...new Set(PHRASES.map(p => p[4]))];
let PH = { g: 'Today', i: 0, heard: null, rec: null };
function dailyPhrases() {
  if (!S.pdaily || S.pdaily.d !== today()) {
    const li = LVS.indexOf(S.wlevel), dist = p => { const i = LVS.indexOf(p[3]); return i <= li ? li - i : (i - li) * 2 + 1; };
    const cand = PHRASES.filter(p => !S.pknown[p[0]] && !S.pintro[p[0]]).sort((x, y) => dist(x) - dist(y));
    const list = cand.slice(0, 3).map(p => p[0]); list.forEach(p => S.pintro[p] = today());
    S.pdaily = { d: today(), list }; save();
  }
  return S.pdaily.list.map(t => PHRASES.find(p => p[0] === t)).filter(Boolean);
}
const phraseList = () => PH.g === 'Today' ? dailyPhrases() : PHRASES.filter(p => p[4] === PH.g);
const pwords = s => s.toLowerCase().replace(/[’']/g, "'").match(/[a-z0-9']+/g) || [];
function phrasesView(sets, due) {
  const list = phraseList(); if (PH.i >= list.length) PH.i = 0; const p = list[PH.i];
  const heard = PH.heard ? new Set(pwords(PH.heard)) : null;
  const shown = p ? (heard ? p[0].split(/(\s+)/).map(w => { const k = pwords(w)[0]; return k ? `<span style="color:${heard.has(k) ? '#bff2dc' : '#ffd0c4'};${heard.has(k) ? '' : 'text-decoration:underline wavy'}">${esc(w)}</span>` : esc(w); }).join('') : esc(p[0])) : '';
  const score = p && heard ? Math.round(pwords(p[0]).filter(w => heard.has(w)).length / pwords(p[0]).length * 100) : null;
  const card = !p ? `<div class="card"><h3>All done</h3><p class="muted">You know every phrase in this group. Try another group.</p></div>` : `<div class="wcard" style="min-height:0"><div class="row between" style="position:relative"><span class="pill">${esc(p[4])} · ${p[3]} · ${PH.i + 1} of ${list.length}</span><button class="iconbtn" id="psay" aria-label="Listen" style="color:var(--coral2)">${ic('sound', 20, 2.4)}</button></div>
    <div style="position:relative;font-size:26px;font-weight:800;line-height:1.3;margin:14px 0 8px">${shown}</div>
    <div class="bn" lang="bn" style="position:relative;font-size:19px">${esc(p[1])}</div>
    <p class="ex" style="position:relative;margin-top:8px">${esc(p[2])}</p>
    ${heard ? `<p style="position:relative;margin-top:8px;font-weight:700">${score >= 80 ? 'Great! ' : score >= 50 ? 'Nearly there. ' : 'Try again. '}${score}% of the words were heard.<br><span class="small" style="opacity:.85">Kotha heard: "${esc(PH.heard)}"</span></p>` : ''}</div>
   <div class="grid2" style="grid-template-columns:repeat(2,minmax(0,1fr));gap:8px"><button class="btn ${PH.rec ? 'dark' : 'red'}" id="pspeak">${PH.rec ? 'Listening… tap to stop' : 'Speak it'}</button><button class="btn dark" id="pknow">${S.pknown[p[0]] ? 'Known' : 'I can say it'}</button></div>
   <div class="row between"><button class="btn ghost" id="pprev">Previous</button><span class="muted">${list.filter(x => S.pknown[x[0]]).length} of ${list.length} known</span><button class="btn ghost" id="pnext">Next</button></div>`;
  return `<div class="pad stack"><div><p class="muted" style="font-weight:700">Everyday speaking phrases</p><h1>${T('Words')}</h1></div>
  <div class="chips" role="group" aria-label="Word sets">${sets.map(s => `<button data-set="${esc(s)}" aria-pressed="${s === W.set}">${s === 'Review' ? `Review (${due})` : esc(s)}</button>`).join('')}</div>
  <div class="chips" role="group" aria-label="Phrase groups">${['Today', ...PGROUPS].map(g => `<button data-pg="${esc(g)}" aria-pressed="${g === PH.g}">${g === 'Today' ? "Today's 3" : esc(g)}</button>`).join('')}</div>
  ${PH.g === 'Today' ? `<p class="small muted" style="margin:-4px 0 0">3 new phrases a day near level ${S.wlevel}. Press Listen, then Speak it: green words were heard, red words were missed (works best in Chrome).</p>` : ''}
  ${card}
  <details class="card"><summary style="font-weight:800;cursor:pointer">All phrases in this list (${list.length})</summary><div class="stack" style="gap:8px;margin-top:10px">${list.map((x, i) => `<button class="row" data-pi="${i}" style="text-align:left;align-items:flex-start"><span style="flex:1"><b>${esc(x[0])}</b><br><span lang="bn" class="bn small muted">${esc(x[1])}</span></span>${S.pknown[x[0]] ? `<span class="ball g" style="width:24px;height:24px;border-radius:8px">${ic('check', 14, 3)}</span>` : ''}</button>`).join('')}</div></details>
  <p class="small muted">${PHRASES.length} phrases in Kotha · ${Object.keys(S.pknown).length} known</p></div>`;
}
function stopPRec() { try { PH.rec?.stop(); } catch (e) { } PH.rec = null; }
function bindPhrases() {
  const list = phraseList(), p = list[PH.i];
  const on = (id, f) => { const e = main.querySelector('#' + id); if (e) e.onclick = f; };
  const move = d => { stopPRec(); PH.i = (PH.i + d + list.length) % list.length; PH.heard = null; render(); };
  main.querySelectorAll('[data-pg]').forEach(b => b.onclick = () => { stopPRec(); PH = { g: b.dataset.pg, i: 0, heard: null, rec: null }; render(); });
  main.querySelectorAll('[data-pi]').forEach(b => b.onclick = () => { stopPRec(); PH.i = +b.dataset.pi; PH.heard = null; render(); scrollTo(0, 0); });
  on('psay', () => say(p[0], .9));
  on('pprev', () => move(-1)); on('pnext', () => move(1));
  on('pknow', () => { S.pknown[p[0]] = today(); log('phrase'); save(); move(1); });
  on('pspeak', () => {
    if (PH.rec) { stopPRec(); return render(); }
    const Rc = window.SpeechRecognition || window.webkitSpeechRecognition; if (!Rc) return toast('Speech checking needs Chrome. You can still listen and repeat.');
    const r = new Rc(); r.lang = 'en-GB'; r.interimResults = false; r.maxAlternatives = 1;
    r.onresult = e => { PH.heard = e.results[0][0].transcript; };
    r.onerror = e => { if (e.error === 'not-allowed') toast('Please allow the microphone.'); };
    r.onend = () => { PH.rec = null; render(); };
    try { r.start(); PH.rec = r; PH.heard = null; render(); } catch (e) { toast('Could not start the microphone.'); }
  });
}
function bindWords() {
  if (W.set === 'Phrases') { main.querySelectorAll('[data-set]').forEach(b => b.onclick = () => { stopPRec(); W = { set: b.dataset.set, i: 0, show: false, quiz: false, q: null }; render(); }); return bindPhrases(); }
  const list = wordList(W.set);
  const w = list[W.i];
  main.querySelectorAll('[data-set]').forEach(b => b.onclick = () => { W = { set: b.dataset.set, i: 0, show: false, quiz: false, q: null }; render(); });
  main.querySelectorAll('[data-wl]').forEach(b => b.onclick = () => { setWords(S.wday, b.dataset.wl); W.i = 0; W.show = false; render(); toast('Level ' + b.dataset.wl + ': new words for today'); });
  main.querySelectorAll('[data-go]').forEach(b => b.onclick = () => { W.i = +b.dataset.go; W.show = false; W.quiz = false; render(); scrollTo(0, 0); });
  const on = (id, f) => { const e = main.querySelector('#' + id); if (e) e.onclick = f; };
  on('say', () => say(w[0]));
  on('reveal', () => { W.show = true; render(); });
  on('sv', () => { S.saved[w[0]] ? delete S.saved[w[0]] : S.saved[w[0]] = today(); save(); render(); });
  on('ny', () => { markWord(w[0], false); toast('It will come back tomorrow.'); W.i = (W.i + 1) % list.length; W.show = false; render(); });
  on('kn', () => { markWord(w[0], true); const k = Object.keys(S.known).length; if (k % 10 === 0 || !S.days[today()]?.words) log('words'); W.i = (W.i + 1) % list.length; W.show = false; render(); });
  on('prev', () => { W.i = (W.i - 1 + list.length) % list.length; W.show = false; render(); });
  on('next', () => { W.i = (W.i + 1) % list.length; W.show = false; render(); });
  on('quiz', () => { W.quiz = true; W.q = null; render(); });
  on('qx', () => { W.quiz = false; render(); });
  on('qs', () => say(W.q.w[0], .85));
  on('qc', () => { const a = main.querySelector('#qa').value.trim().toLowerCase(); W.q.r = a === W.q.w[0].toLowerCase(); if (W.q.r) { markWord(W.q.w[0], true); log('words'); } else markWord(W.q.w[0], false); render(); });
  on('qn', () => { W.q = null; render(); setTimeout(() => main.querySelector('#qa')?.focus(), 50); });
  const qa = main.querySelector('#qa'); if (qa) qa.onkeydown = e => { if (e.key === 'Enter') main.querySelector('#qc,#qn')?.click(); };
}

// Library
let LV = 'All';
const allBooks = () => [...S.mybooks.map(b => ({ ...b, mine: true })), ...BOOKS];
V.read = () => {
  const lv = LV === 'All' ? LEVELS.map(l => l[0]) : [LV];
  const mine = S.mybooks;
  const bk = b => { const p = S.pos[b.id]; const n = b.n || b.s?.length || 1; if (b.link) return `<a class="bk" href="${esc(b.src)}" target="_blank" rel="noopener">${coverSVG(b)}<div class="t">${esc(b.title)}</div><div class="a">↗ Opens website</div></a>`; return `<a class="bk" href="#book-${encodeURIComponent(b.id)}">${coverSVG(b)}<div class="t">${esc(b.title)}</div><div class="a">${esc(b.author || '')}${p ? ' · ' + Math.round(Math.min(1, (p + 1) / n) * 100) + '%' : ''}</div></a>`; };
  const ci = Math.max(0, LVS.indexOf(S.wlevel)), lvB = allBooks().filter(b => b.level === S.wlevel && !b.link), fin = lvB.filter(b => (S.pos[b.id] || 0) + 1 >= (b.n || b.s?.length || 1)).length;
  return `<div class="pad stack"><div class="row between"><div><p class="kicker">${S.wlevel} ISLAND · LIBRARY</p><h1>${T('Library')}</h1></div><a class="btn pri" href="#add">${ic('plus', 18, 2.8)}${T('Add book')}</a></div>
  <div class="chips" role="group" aria-label="Level">${['All', ...LEVELS.map(l => l[0])].map(l => `<button data-lv="${l}" aria-pressed="${l === LV}">${l}</button>`).join('')}</div>
  <div class="journey" style="padding:16px 18px"><div class="serif" style="font-size:22px">${ci < 5 ? `Read your way to <i style="color:#f7cd76">${LVS[ci + 1]} Island</i>` : 'Top of the journey'}</div><div class="row" style="gap:10px;margin-top:8px;font-size:13px;color:#9dbcb0">${fin} of ${lvB.length} ${S.wlevel} books finished<div style="flex:1;height:6px;border-radius:3px;background:rgba(255,255,255,.1)"><i style="display:block;height:100%;width:${lvB.length ? fin / lvB.length * 100 : 0}%;border-radius:3px;background:linear-gradient(90deg,#2bb88c,#f2b84b)"></i></div></div><p class="small" style="color:#9dbcb0;margin-top:6px">Every level is open. Pick any shelf below.</p></div>
  ${readingCards()}
  ${mine.length ? `<div class="card" style="background:linear-gradient(160deg,var(--t1),var(--t2))"><h3>${T('Your books')}</h3><div class="shelf" style="margin-top:8px">${mine.filter(b => lv.includes(b.level)).map(bk).join('') || '<p class="muted">None at this level yet.</p>'}</div></div>` : ''}
  ${lv.map(l => { const L = LEVELS.find(x => x[0] === l); const bs = allBooks().filter(b => b.level === l); return `<section><div class="row between"><h3>${l} · ${S.lang === 'bn' ? L[2] : L[1]}</h3><span class="small muted">${bs.length} ${bs.length === 1 ? 'book' : 'books'}</span></div>
   <div class="shelf" style="margin-top:8px">${bs.map(bk).join('')}<a class="addslot" href="#add-${l}">${ic('plus', 26, 2.6)}Add to ${l}</a></div><div class="plank"></div></section>`; }).join('')}
  ${RES.map(([g, d, items]) => `<div class="card"><h3>${g}</h3><p class="small muted" style="margin-top:2px">${d}</p><div class="stack" style="gap:6px;margin-top:10px">${items.map(([n, u, x]) => `<a class="row" href="${u}" target="_blank" rel="noopener" style="text-decoration:none;color:inherit;padding:8px 4px"><span class="ball g" style="width:34px;height:34px;border-radius:12px">↗</span><span style="flex:1"><b>${n}</b><br><span class="small muted">${x}</span></span></a>`).join('')}</div></div>`).join('')}
  <p class="small muted">Stories are retold or quoted from free public-domain classics. Each book links to the full original on Project Gutenberg. The free resources are other websites; Kotha only links to them.</p></div>`;
};
const RES = [
 ['Free resources for English learners', 'Lessons and stories written for learners, sorted by level.', [
  ['British Council LearnEnglish', 'https://learnenglish.britishcouncil.org/', 'Reading, listening, speaking and grammar by level (A1 to C1)'],
  ['British Council: free IELTS practice', 'https://takeielts.britishcouncil.org/', 'Official free IELTS practice tests and tips'],
  ['BBC Learning English', 'https://www.bbc.co.uk/learningenglish/', 'Short lessons, news English and pronunciation videos'],
  ['ESL Reading', 'https://www.eslreading.org/', 'Graded reading and listening passages'],
  ['Linguapress', 'https://linguapress.com/', 'Short stories and articles with audio, by level']]],
 ['Free classic books', 'Public-domain classics, free to read, download and listen to. Mostly B2 and above.', [
  ['Project Gutenberg', 'https://www.gutenberg.org/', 'Over 70,000 free e-books (EPUB, PDF and text)'],
  ['Standard Ebooks', 'https://standardebooks.org/', 'Classic books with a clean, modern layout'],
  ['LibriVox', 'https://librivox.org/', 'Free audiobooks of classics, great for listening practice']]]
];
function bindRead() { main.querySelectorAll('[data-lv]').forEach(b => b.onclick = () => { LV = b.dataset.lv; render(); }); bindAddApp(); }

// Add a book
let AB = { title: '', author: '', level: 'B1', color: '#23a37f', text: '', suggest: null, file: '', url: '' };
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
  <div class="card" style="padding:12px 14px"><label class="l" for="burl">Or add a link to a book on any website</label><input type="url" id="burl" value="${esc(AB.url)}" placeholder="https://www.gutenberg.org/ebooks/1342" inputmode="url" autocomplete="off"><p class="small muted" style="margin-top:6px">A link-only book opens on its own website, so tap-to-translate works only for uploaded or pasted text. You can add both a file and a link.</p></div>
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
  const keep = () => { AB.title = $('#bt').value; AB.author = $('#ba').value; AB.url = $('#burl').value.trim(); const p = $('#paste').value; if (p.trim()) { AB.text = p; AB.file = ''; } };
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
    let url = ''; if (AB.url) { try { const u = new URL(AB.url.includes('://') ? AB.url : 'https://' + AB.url); if (!/^https?:$/.test(u.protocol)) throw 0; url = u.href; } catch (e) { return toast('That link does not look right. It should start with https://'); } }
    if (ss.length < 2 && !url) return toast('Add a file, paste some text or add a link first.');
    if (!AB.title.trim()) return toast('Please type a title.');
    const id = 'my' + Date.now().toString(36);
    const meta = { id, title: AB.title.trim(), author: AB.author.trim(), level: AB.level, color: AB.color, art: 'book', n: ss.length, src: url, link: ss.length < 2 };
    if (!meta.link) try { await dbPut('books', { id, s: ss.map(x => [x, null]) }); } catch (e) { return toast('Could not save the book on this device.'); }
    S.mybooks.unshift(meta); save(); AB = { title: '', author: '', level: 'B1', color: '#23a37f', text: '', suggest: null, file: '', url: '' };
    toast('Added to your ' + meta.level + ' shelf'); if (meta.link) { LV = meta.level; go('read'); } else go('book-' + id);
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
  ${b.src ? `<a class="small" href="${esc(b.src)}" target="_blank" rel="noopener">${b.mine ? 'Open the original website' : 'Read the full original free on Project Gutenberg'}</a>` : ''}</div>
  ${s ? `<div class="sheet"><div class="row between"><span class="small" style="color:#b9d3c9;font-weight:600">Bangla meaning</span><button id="xs" aria-label="Close" style="color:#fff;width:44px;height:44px">✕</button></div>
   <p class="bn" lang="bn" id="bnout">${s[1] ? esc(s[1]) : '<span style="opacity:.7;font-size:16px">Not translated yet.</span>'}</p>
   <div class="row" style="margin-top:12px;flex-wrap:wrap"><button class="btn pri" id="ls">Listen</button><button class="btn gold" id="hlb">${hl.includes(RD.sel) ? 'Remove highlight' : 'Highlight'}</button>${s[1] ? '' : `<button class="btn line" id="tr">Translate</button>`}</div></div>` : ''}`;
};
function bindBook() {
  const b = RD.book; if (!b) return; if (b.s?.length) startReadTimer(b.id);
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
  <a class="card row" href="#coach" style="text-decoration:none;color:inherit;gap:14px"><span class="ball" style="width:50px;height:50px;background:radial-gradient(circle at 30% 25%,#ffe9a0,var(--gold) 50%,#c98a1a);color:#10201a">${ic('coach', 24)}</span><span style="flex:1"><b style="font-size:17px">Talk with the AI partner</b><br><span class="small muted">Job interview, IELTS examiner, shop, doctor and more</span></span><span class="btn pri" style="height:40px">Start</span></a>
  <a class="card row" href="#shadow" style="text-decoration:none;color:inherit;gap:14px"><span class="ball" style="width:50px;height:50px;background:radial-gradient(circle at 30% 25%,#9ff0d0,#2bb88c 50%,#13795b)">${ic('sound', 24)}</span><span style="flex:1"><b style="font-size:17px">Copy the speaker</b><br><span class="small muted">Hear a sentence, record yourself, compare</span></span><span class="btn ghost" style="height:40px">Start</span></a>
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
    try { SP.fb = parseJSON(await askAI(`You are an IELTS speaking examiner. The learner is from Bangladesh. Question: "${q}". Their spoken answer (transcribed, ignore punctuation): """${txt}""". Estimate IELTS speaking bands from the words only (you cannot hear pronunciation). Reply ONLY with JSON: {"overall":6.5,"criteria":{"Fluency and coherence":6.5,"Vocabulary":6,"Grammar":6.5},"fixes":[{"wrong":"...","right":"...","why":"short reason"}],"tips":["...","..."],"better":"a natural band-8 version of their answer, under 120 words","bn":"one short tip in Bangla"}. Give 2 to 4 fixes.`)); o.innerHTML = feedbackHTML(SP.fb, 'speak'); addMist(SP.fb.fixes, 'Speak'); log('speak'); }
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
  <div class="card" style="background:linear-gradient(165deg,var(--deep1),var(--deep2));color:#fff"><div class="row between"><span class="small" style="color:#b9d3c9;font-weight:700">Task 2 · ${esc(pr[0])}</span><select id="pick" aria-label="Choose a prompt" style="width:auto;min-height:40px;padding:6px 10px;background:#24443a;color:#fff;border-color:#3f5a51">${PROMPTS.map((x, i) => `<option value="${i}" ${i === WR.p ? 'selected' : ''}>Prompt ${i + 1}</option>`).join('')}</select></div>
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
      o.innerHTML = feedbackHTML(WR.fb, 'write'); addMist(WR.fb.fixes, 'Write'); S.essays.unshift({ d: today(), p: PROMPTS[WR.p][1], w: n, b: +WR.fb.overall || 0 }); S.essays = S.essays.slice(0, 30); log('write');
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
   <div class="grid2" style="grid-template-columns:repeat(2,minmax(0,1fr));gap:10px"><div><label class="l" for="gl" style="color:#e2f4ec">Daily goal (tasks per day)</label><select id="gl">${[1, 2, 3, 4].map(n => `<option ${n === S.goal ? 'selected' : ''}>${n}</option>`).join('')}</select></div><div><label class="l" for="wd" style="color:#e2f4ec">New words a day</label><select id="wd">${[5, 6, 10, 15, 20].map(n => `<option ${n === S.wday ? 'selected' : ''}>${n}</option>`).join('')}</select></div><div><label class="l" for="wl" style="color:#e2f4ec">Word level</label><select id="wl">${LVS.map(n => `<option ${n === S.wlevel ? 'selected' : ''}>${n}</option>`).join('')}</select></div><div><label class="l" for="rg" style="color:#e2f4ec">Reading goal (minutes a day)</label><select id="rg">${[5, 10, 15, 20, 30, 45, 60].map(n => `<option ${n === S.rgoal ? 'selected' : ''}>${n}</option>`).join('')}</select></div><div><label class="l" for="lg" style="color:#e2f4ec">Listening goal (minutes a day)</label><select id="lg">${[5, 10, 15, 20, 30, 45, 60].map(n => `<option ${n === S.lgoal ? 'selected' : ''}>${n}</option>`).join('')}</select></div><div><label class="l" for="td" style="color:#e2f4ec">Weekly test day</label><select id="td">${DAYS.map((n, i) => `<option value="${i}" ${i === S.testDay ? 'selected' : ''}>${n}</option>`).join('')}</select></div></div></div>
  <div><h3>Look</h3><div class="seg" style="margin-top:8px"><button data-th="dark" aria-pressed="${S.theme !== 'light'}">☾ Night</button><button data-th="light" aria-pressed="${S.theme === 'light'}">☀ Day</button></div></div>
  <div><h3>App language</h3><div class="seg" style="margin-top:8px"><button data-lang="en" aria-pressed="${S.lang === 'en'}">English</button><button data-lang="bn" aria-pressed="${S.lang === 'bn'}" class="bn">বাংলা</button></div></div>
  <div><h3>AI teacher for feedback</h3><p class="muted">The first four are free. Your key stays only on this device.</p>
   <div class="stack" style="gap:8px;margin-top:10px">${Object.entries(PROV).map(([k, v]) => `<button class="opt" data-p="${k}" aria-pressed="${k === p}"><span class="ball" style="background:radial-gradient(circle at 30% 25%,${shade(v.c, .45)},${v.c} 50%,${shade(v.c, -.35)})">${v.l}</span><span style="flex:1"><b>${v.n}</b> ${v.free ? '<span class="small" style="background:var(--t1);color:var(--p2);padding:2px 8px;border-radius:8px;font-weight:800">Free</span>' : ''}<br><span class="small muted">${v.d}</span></span></button>`).join('')}</div></div>
  ${p !== 'copy' ? `<div class="card stack"><div><label class="l" for="key">${PROV[p].n} key</label><input type="password" id="key" value="${esc(S.ai.keys[p] || '')}" placeholder="Paste your key here" autocomplete="off"></div>
   <div><label class="l" for="mdl">Model (leave as it is unless you know)</label><input type="text" id="mdl" value="${esc(S.ai.models[p] || PROV[p].m)}"></div>
   <div class="row" style="flex-wrap:wrap"><button class="btn pri" id="savekey">Save key</button><button class="btn ghost" id="test">Test it</button><button class="btn gold" id="guide">How to get a free key</button></div></div>` : `<div class="card"><p>With copy and paste, Kotha prepares the request for you. You paste it into the free ChatGPT, Gemini or Claude website, then paste the answer back. No key needed.</p></div>`}
  <div class="card stack"><h3>Save my progress</h3><p class="muted">Your progress lives in this browser on this device. Save a backup file to keep it safe or to move to a new phone or laptop. Your AI keys are not put in the file.</p>
   <div class="small muted">${Object.keys(S.known).length} words learned · ${S.tests.length} tests · ${S.mybooks.length} of your books · ${S.mist.length} mistakes saved<br>Last backup: ${S.lastBackup || 'never'}</div>
   <div class="row" style="flex-wrap:wrap"><button class="btn pri" id="bksave">⬇ Save backup file</button><button class="btn ghost" id="bkload">⬆ Load a backup</button><input type="file" id="bkfile" accept=".json,application/json" hidden></div>
   <p class="small muted" style="margin-top:4px">Or copy it as text:</p>
   <div class="row" style="flex-wrap:wrap"><button class="btn ghost" id="exp">Copy my data</button><button class="btn ghost" id="imp">Paste data</button><button class="btn ghost" id="install" hidden>Install app</button></div></div>
  <p class="small muted">Kotha version ${APP_V} · AI model: ${esc(S.ai.p === 'copy' ? 'copy and paste' : (S.ai.models[S.ai.p] || PROV[S.ai.p].m))}</p>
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
  const sv = () => { S.name = $('#nm').value.trim(); S.target = Math.min(9, Math.max(4, parseFloat($('#tg').value) || 7)); S.exam = $('#ex').value; S.goal = +$('#gl').value; S.testDay = +$('#td').value; S.rgoal = +$('#rg').value; S.lgoal = +$('#lg').value; setWords(+$('#wd').value, $('#wl').value); save(); };
  ['nm', 'tg', 'ex', 'gl', 'td', 'wd', 'wl', 'rg', 'lg'].forEach(i => $('#' + i).onchange = sv);
  $('#bksave').onclick = saveBackup; $('#bkload').onclick = () => $('#bkfile').click(); $('#bkfile').onchange = e => e.target.files[0] && loadBackup(e.target.files[0]);
  main.querySelectorAll('[data-th]').forEach(b => b.onclick = () => { S.theme = b.dataset.th; save(); applyTheme(); render(); });
  main.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => { S.lang = b.dataset.lang; save(); render(); });
  main.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { S.ai.p = b.dataset.p; save(); render(); });
  const on = (id, f) => { const e = document.getElementById(id); if (e) e.onclick = f; };
  on('savekey', () => { const p = S.ai.p; S.ai.keys[p] = $('#key').value.trim(); { const m = $('#mdl').value.trim(); if (m && m !== PROV[p].m) S.ai.models[p] = m; else delete S.ai.models[p]; } save(); toast('Key saved on this device.'); });
  on('test', async () => { const p = S.ai.p; S.ai.keys[p] = $('#key').value.trim(); { const m = $('#mdl').value.trim(); if (m && m !== PROV[p].m) S.ai.models[p] = m; else delete S.ai.models[p]; } save(); toast('Testing…'); try { const r = await askAI('Reply with just the word: ready'); toast(r ? 'It works! The AI replied.' : 'No reply. Check the key.'); } catch (e) { toast('Not working: ' + e.message.slice(0, 120)); } });
  on('guide', () => { const p = S.ai.p; modal(`<h2>Get a ${PROV[p].free ? 'free ' : ''}${PROV[p].n} key</h2><ol class="steps">${GUIDE[p].map(s => `<li>${esc(s)}</li>`).join('')}</ol><div class="row" style="margin-top:14px;flex-wrap:wrap"><a class="btn pri" href="${LINK[p]}" target="_blank" rel="noopener">Open the key page</a><button class="btn ghost" data-close>Done</button></div><p class="small muted" style="margin-top:10px">Keep your key private. Each friend should make their own free key.</p>`); });
  on('exp', async () => { const d = JSON.stringify({ ...S, ai: { ...S.ai, keys: {} } }); try { await navigator.clipboard.writeText(d); toast('Copied. Paste it on your other device.'); } catch (e) { modal(`<h3>Your data</h3><textarea rows="8" readonly>${esc(d)}</textarea><button class="btn ghost" data-close style="margin-top:10px">Close</button>`); } });
  on('imp', () => { const l = modal(`<h3>Paste your data</h3><textarea id="impt" rows="8"></textarea><div class="row" style="margin-top:10px"><button class="btn pri" id="impok">Load</button><button class="btn ghost" data-close>Cancel</button></div>`); l.querySelector('#impok').onclick = () => { try { const d = JSON.parse(l.querySelector('#impt').value); S = Object.assign({}, DEF, d, { ai: S.ai }); save(); closeModal(); toast('Data loaded.'); render(); } catch (e) { toast('That does not look like Kotha data.'); } }; });
  const ib = document.getElementById('install'); if (ib) { ib.hidden = !deferredInstall; ib.onclick = async () => { deferredInstall?.prompt(); deferredInstall = null; ib.hidden = true; }; }
}

// ---------- weekly test ----------
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
// a week runs from the day after test day up to test day
const dnum = dt => Math.floor(Date.UTC(dt.getFullYear(), dt.getMonth(), dt.getDate()) / 864e5);
const weekNo = (dt = new Date()) => Math.floor((dnum(dt) + 4 - ((S.testDay + 1) % 7) + 7) / 7);
const weekDays = () => { const w = weekNo(), out = []; for (let i = 0; i < 7; i++) { const x = new Date(); x.setDate(x.getDate() - i); if (weekNo(x) === w) out.push(dkey(x)); } return out; };
const normA = s => String(s).toLowerCase().replace(/[^a-z0-9]/g, '');
const bandOf = (ok, n) => ieltsRound(3 + 6 * ok / n);
function weekWords() {
  const days = new Set(weekDays()), all = ALLW;
  let list = all.filter(w => days.has(S.known[w[0]]) || days.has(S.saved[w[0]]) || days.has(S.intro[w[0]]));
  const rest = all.filter(w => !list.includes(w)); let i = weekNo() * 7;
  while (list.length < 8 && rest.length) list.push(rest.splice(i++ % rest.length, 1)[0]);
  return list.slice(0, 8);
}
function newRun(ti) {
  if (ti == null) ti = weekNo() % TESTS.length;
  const t = TESTS[ti];
  return { wk: weekNo(), ti, step: 0, words: weekWords().map(w => w[0]), wa: {}, ra: {}, la: {}, plays: 0, essay: '', p: (t.prompt + weekNo()) % PROMPTS.length, speech: '', res: null };
}
const curTest = () => TESTS[S.run.ti ?? (S.run.wk % 4)];
const nextTi = () => { S.tseen = S.tseen || []; if (S.run && !S.tseen.includes(S.run.ti)) S.tseen.push(S.run.ti); let c = TESTS.map((_, i) => i).filter(i => !S.tseen.includes(i)); if (!c.length) { S.tseen = [S.run?.ti]; c = TESTS.map((_, i) => i).filter(i => i !== S.run?.ti); } return c[0]; };
const testDone = () => S.tests.some(x => x.wk === weekNo());
const STEPS = ['Start', 'Words', 'Reading', 'Listening', 'Writing', 'Speaking', 'Result'];
let TT = { rec: null, t0: 0, iv: null };

V.test = () => {
  if (!S.run || (S.run.wk !== weekNo() && (S.run.step === 0 || S.run.step === 6))) { S.run = newRun(); save(); }
  const R = S.run, t = curTest(), st = R.step;
  if (st === 6 && R.preview) return `<div class="pad stack" style="max-width:820px;margin:0 auto"><h1>Weekly test</h1><div class="card"><h3>End of the preview</h3><p class="muted" style="margin-top:6px">You have seen every part. Nothing was scored or saved.</p></div><div class="row"><button class="btn pri" id="tstart" style="flex:1">Take this test now</button><button class="btn ghost" id="tnewq" style="flex:1">New test</button></div></div>`;
  const bar = `<div class="chips" aria-label="Test steps">${STEPS.map((s, i) => `<button disabled aria-pressed="${i === st}" style="opacity:${i <= st ? 1 : .5}">${i + 1}. ${s}</button>`).join('')}</div>`;
  const nav = (next = 'Next', back = true) => `<div class="row" style="margin-top:6px">${back && st > 1 && st < 6 ? `<button class="btn ghost" id="tback">Back</button>` : ''}<button class="btn pri" id="tnext" style="flex:1">${next}</button></div>`;
  let body = '';
  if (st === 0) {
    const days = weekDays(), cnt = k => days.filter(d => S.days[d]?.[k]).length;
    body = `<div class="card" style="background:linear-gradient(165deg,var(--p1),var(--p3));color:#fff"><div class="small" style="color:#cdeee0;font-weight:800">Week test · ${DAYS[S.testDay]}</div><h2 style="margin-top:6px">This week's test</h2>
     <p style="margin-top:8px;line-height:1.6;color:#e5f6ef">About 45 to 60 minutes. It checks this week's words, then reading, listening, writing and speaking. You can stop and come back; your answers are saved.</p></div>
     <div class="card"><h3>What you practised this week</h3><div class="grid2" style="grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-top:10px">${[['words', 'Words'], ['read', 'Reading'], ['speak', 'Speaking'], ['write', 'Writing']].map(([k, n]) => `<div style="text-align:center"><b style="font-size:26px;color:var(--p2)">${cnt(k)}</b><div class="small muted">${n} days</div></div>`).join('')}</div></div>
     ${S.tests.length ? `<div class="card"><h3>Past weekly tests</h3><div class="stack" style="gap:8px;margin-top:8px">${S.tests.slice(-6).reverse().map(x => `<div class="row"><span class="ball g" style="width:48px">${x.o != null ? fmt(x.o) : '–'}</span><span class="small" style="flex:1"><b>${esc(x.d)}</b><br>Words ${x.wq} · L ${fmt(x.L)} · R ${fmt(x.R)}${x.W != null ? ` · W ${fmt(x.W)} · S ${fmt(x.S)}` : ''}</span></div>`).join('')}</div></div>` : ''}
     ${testDone() ? `<p class="muted">You already took this week's test. You can take it again for practice.</p>` : ''}
     ${!aiReady() ? `<p class="small" style="background:var(--warm1);padding:10px 12px;border-radius:14px">Writing and speaking are marked by AI. Add your free Gemini key in <a href="#settings">Settings</a> first, or use copy and paste.</p>` : ''}
     <div class="small muted">Test ${R.ti + 1} of ${TESTS.length}</div>
     <button class="btn pri" id="tnext">${R.step0seen ? 'Continue the test' : 'Start the test'}</button>
     <div class="row" style="flex-wrap:wrap;gap:8px"><button class="btn ghost" id="tprev" style="flex:1">Preview</button><button class="btn ghost" id="tnewq" style="flex:1">New test</button></div>
     <p class="small muted">Preview lets you look through every part without answering. It is not scored.</p>`;
  } else if (st === 1) {
    const all = ALLW;
    body = `<div class="card"><h3>Part 1 · This week's words</h3><p class="muted small">Read the Bangla meaning and type the English word.</p></div>
     ${R.words.map((w, i) => { const x = all.find(a => a[0] === w); return `<div class="card"><div class="small muted">${i + 1}. ${esc(x[1])}</div><p class="bn" lang="bn" style="font-size:20px;font-weight:700;margin:4px 0 8px">${esc(x[2])}</p><input type="text" data-w="${i}" value="${esc(R.wa[i] || '')}" placeholder="English word" autocomplete="off" autocapitalize="off" spellcheck="false"></div>`; }).join('')}${nav()}`;
  } else if (st === 2) {
    body = `<div class="card"><div class="small muted" style="font-weight:800">Part 2 · Reading · about 15 minutes</div><h2 style="margin-top:4px">${esc(t.reading.title)}</h2>
     <div style="line-height:1.75;margin-top:10px">${t.reading.text.split('\n\n').map(p => `<p style="margin:0 0 12px">${esc(p)}</p>`).join('')}</div></div>
     <div class="card stack"><h3>Questions</h3><p class="small muted">For 1 to 4, choose True, False or Not given. For 5 and 6, choose the best answer.</p>${qsHTML(t.reading.qs, R.ra, 'r')}</div>${nav()}`;
  } else if (st === 3) {
    body = `<div class="card" style="background:linear-gradient(165deg,var(--deep1),var(--deep2));color:#fff"><div class="small" style="color:#b9d3c9;font-weight:800">Part 3 · Listening</div><h2 style="margin-top:4px">${esc(t.listening.title)}</h2>
     <p style="margin-top:6px;color:#cde3da">Read the questions first. Then press play. You can listen ${2 - R.plays > 0 ? `${2 - R.plays} more time${R.plays ? '' : 's'}` : 'no more times'}. Write numbers as digits.</p>
     <button class="btn gold" id="play" style="margin-top:10px" ${R.plays >= 2 ? 'disabled' : ''}>${ic('sound', 20)} Play recording</button></div>
     <div class="card stack"><h3>Questions</h3>${qsHTML(t.listening.qs, R.la, 'l')}</div>${nav()}`;
  } else if (st === 4) {
    const pr = PROMPTS[R.p], wc = (R.essay.match(/\b[\w'-]+\b/g) || []).length;
    body = `<div class="card" style="background:linear-gradient(165deg,var(--deep1),var(--deep2));color:#fff"><span class="small" style="color:#b9d3c9;font-weight:700">Part 4 · Writing Task 2 · 40 minutes</span><p style="font-size:18px;font-weight:700;line-height:1.45;margin-top:8px">${esc(pr[1])}</p><p class="small" style="color:#b9d3c9;margin-top:6px">Write at least 250 words.</p></div>
     <b id="twc" style="color:${wc >= 250 ? 'var(--p2)' : 'var(--mute)'}">${wc} words</b><textarea id="tess" rows="14" placeholder="Write your essay here…">${esc(R.essay)}</textarea>${nav()}`;
  } else if (st === 5) {
    const cue = CUES[t.cue], p1 = PART1[Object.keys(PART1)[R.wk % Object.keys(PART1).length]];
    body = `<div class="card"><div class="small muted" style="font-weight:800">Part 5 · Speaking · about 5 minutes</div>
     <p style="margin-top:8px"><b>Part 1.</b> Answer these questions, one after another:</p><ol style="margin:6px 0 10px;padding-left:20px;line-height:1.7">${p1.slice(0, 3).map(q => `<li>${esc(q)}</li>`).join('')}</ol>
     <p><b>Part 2.</b> Then talk for 1 to 2 minutes about this:</p><div style="background:var(--warm1);padding:12px 14px;border-radius:16px;margin-top:6px"><b>${esc(cue[0])}</b><ul style="margin:6px 0 0;padding-left:20px">${cue[1].map(c => `<li>${esc(c)}</li>`).join('')}</ul></div></div>
     <div class="card stack"><div class="row between"><b id="stime">${TT.rec ? 'Recording…' : 'Ready'}</b><button class="btn ${TT.rec ? 'dark' : 'red'}" id="srec">${TT.rec ? 'Stop' : 'Start speaking'}</button></div>
     <p class="small muted">Kotha writes down what you say (Chrome works best). If it misses words, fix them in the box, or type your answers.</p><textarea id="stxt" rows="7" placeholder="Your spoken answers appear here…">${esc(R.speech)}</textarea></div>${nav('Finish and see my result')}`;
  } else {
    body = resultHTML(R);
  }
  return `<div class="pad stack" style="max-width:820px;margin:0 auto"><div class="row between"><h1>Weekly test</h1>${st > 0 && st < 6 ? `<span class="small muted">Step ${st} of 5</span>` : ''}</div>${st > 0 && st < 6 ? `<div class="row" style="flex-wrap:wrap;gap:8px"><button class="btn ghost" id="texit" style="height:40px">Exit</button><button class="btn ghost" id="trestart" style="height:40px">Restart</button>${R.preview ? `<span class="small" style="background:var(--warm1);padding:6px 10px;border-radius:10px;font-weight:800">Preview: not scored</span>` : ''}</div>` : ''}${st > 0 ? bar : ''}${body}</div>`;
};
function qsHTML(qs, ans, pre) {
  return qs.map((q, i) => q.length === 2
    ? `<div><label class="l" for="${pre}${i}" style="font-size:15px;color:var(--ink)">${i + 1}. ${esc(q[0])}</label><input type="text" id="${pre}${i}" data-a="${i}" value="${esc(ans[i] ?? '')}" autocomplete="off"></div>`
    : `<div><p style="font-weight:700;margin:0 0 6px">${i + 1}. ${esc(q[0])}</p><div class="chips" role="group">${q[1].map((o, j) => `<button data-q="${i}" data-o="${j}" aria-pressed="${ans[i] === j}">${esc(o)}</button>`).join('')}</div></div>`).join('');
}
function markQs(qs, ans) { return qs.map((q, i) => q.length === 2 ? q[1].split('|').some(x => normA(ans[i] || '') === normA(x)) : ans[i] === q[2]); }
function scoreRun(R) {
  const t = curTest(), all = ALLW;
  const wOk = R.words.map((w, i) => normA(R.wa[i] || '') === normA(w));
  const rOk = markQs(t.reading.qs, R.ra), lOk = markQs(t.listening.qs, R.la);
  return { wOk, rOk, lOk, wq: `${wOk.filter(Boolean).length}/${wOk.length}`, R: bandOf(rOk.filter(Boolean).length, rOk.length), L: bandOf(lOk.filter(Boolean).length, lOk.length), all };
}
function resultHTML(R) {
  const t = curTest(), sc = scoreRun(R), ai = R.res, o = ai ? ieltsRound((sc.L + sc.R + ai.W + ai.S) / 4) : null;
  const ansKey = (qs, ans, ok) => qs.map((q, i) => `<div class="small" style="padding:4px 0">${ok[i] ? '✅' : '❌'} ${i + 1}. ${esc(q[0])}<br><span class="muted">Your answer: ${esc(q.length === 2 ? (ans[i] || '–') : (q[1][ans[i]] ?? '–'))} · Correct: <b>${esc(q.length === 2 ? q[1].split('|')[0] : q[1][q[2]])}</b></span></div>`).join('');
  return `<div class="card" style="background:linear-gradient(165deg,var(--p1),var(--p3));color:#fff"><div class="row" style="gap:16px"><div class="band"><b>${o != null ? fmt(o) : '…'}</b><span class="small" style="font-weight:700">est. band</span></div>
   <div class="stack" style="flex:1;gap:8px">${[['Listening', sc.L], ['Reading', sc.R], ['Writing', ai?.W], ['Speaking', ai?.S]].map(([n, v]) => `<div class="bar"><span style="color:#e5f6ef">${n}</span><div class="tr"><i style="width:${(v || 0) / 9 * 100}%"></i></div><b>${v != null ? fmt(v) : '–'}</b></div>`).join('')}</div></div>
   <p style="margin-top:10px;color:#e5f6ef">Words: ${sc.wq} correct</p></div>
   ${ai ? '' : `<div class="card stack"><p>Reading, listening and words are marked. Now let the AI mark your writing and speaking.</p><button class="btn pri" id="tai">Mark writing and speaking</button><div id="taio"></div></div>`}
   ${ai?.plan?.length ? `<div class="card"><h3>What to practise next week</h3><ul style="margin:8px 0 0;padding-left:20px;line-height:1.7">${ai.plan.map(x => `<li>${esc(x)}</li>`).join('')}</ul>${ai.bn ? `<p lang="bn" class="bn" style="background:var(--t1);padding:10px 12px;border-radius:14px;margin-top:10px">${esc(ai.bn)}</p>` : ''}</div>` : ''}
   ${ai?.wf ? `<details class="card"><summary style="font-weight:800;cursor:pointer">Writing feedback</summary>${feedbackHTML(ai.wf)}</details>` : ''}
   ${ai?.sf ? `<details class="card"><summary style="font-weight:800;cursor:pointer">Speaking feedback</summary>${feedbackHTML(ai.sf)}</details>` : ''}
   <details class="card"><summary style="font-weight:800;cursor:pointer">Words: answers</summary>${R.words.map((w, i) => `<div class="small" style="padding:4px 0">${sc.wOk[i] ? '✅' : '❌'} ${esc(w)} <span class="muted">(you wrote: ${esc(R.wa[i] || '–')})</span></div>`).join('')}</details>
   <details class="card"><summary style="font-weight:800;cursor:pointer">Reading: answers</summary>${ansKey(t.reading.qs, R.ra, sc.rOk)}</details>
   <details class="card"><summary style="font-weight:800;cursor:pointer">Listening: answers and script</summary>${ansKey(t.listening.qs, R.la, sc.lOk)}<p class="small" style="line-height:1.7;margin-top:8px">${esc(t.listening.script)}</p></details>
   <p class="small muted">Bands are estimates to guide your practice, not official IELTS scores.</p>
   <div class="row"><a class="btn ghost" href="#progress" style="flex:1">See my progress</a><button class="btn dark" id="tnew" style="flex:1">Take it again</button></div>`;
}
function saveTestResult(R) {
  const sc = scoreRun(R), ai = R.res, d = today();
  const rec = { wk: R.wk, d, wq: sc.wq, L: sc.L, R: sc.R, W: ai?.W ?? null, S: ai?.S ?? null };
  rec.o = ai ? ieltsRound((sc.L + sc.R + ai.W + ai.S) / 4) : null;
  S.tests = S.tests.filter(x => !(x.wk === R.wk && x.d === d)); S.tests.push(rec);
  S.scores = S.scores.filter(x => !(x.wk === R.wk && x.t === 'week'));
  if (ai) { S.scores.push({ d, L: sc.L, R: sc.R, W: ai.W, S: ai.S, o: rec.o, t: 'week', wk: R.wk }); S.scores.sort((a, b) => a.d < b.d ? -1 : 1); }
  log('test'); save();
}
function stopTestRec() { try { TT.rec?.stop(); } catch (e) { } TT.rec = null; clearInterval(TT.iv); }
function bindTest() {
  const R = S.run, t = curTest(), on = (id, f) => { const e = document.getElementById(id); if (e) e.onclick = f; };
  const step = n => { stopTestRec(); speechSynthesis.cancel?.(); R.step = n; save(); render(); scrollTo(0, 0); };
  on('tback', () => step(R.step - 1));
  on('tnext', () => {
    if (R.step === 0) R.step0seen = 1;
    if (R.preview) return step(R.step + 1);
    if (R.step === 4 && (R.essay.match(/\b[\w'-]+\b/g) || []).length < 80) return toast('Write at least 80 words.');
    if (R.step === 5) { if (R.speech.trim().split(/\s+/).length < 20) return toast('Speak or type at least a few sentences.'); saveTestResult(R); }
    step(R.step + 1);
  });
  main.querySelectorAll('[data-w]').forEach(i => i.oninput = () => { R.wa[i.dataset.w] = i.value; save(); });
  main.querySelectorAll('[data-a]').forEach(i => i.oninput = () => { (R.step === 2 ? R.ra : R.la)[i.dataset.a] = i.value; save(); });
  main.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { const a = R.step === 2 ? R.ra : R.la; a[b.dataset.q] = +b.dataset.o; save(); b.parentElement.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); });
  on('play', () => { if (R.plays >= 2) return; R.plays++; save(); say(t.listening.script, 0.92); render(); });
  const es = document.getElementById('tess'); if (es) es.oninput = () => { R.essay = es.value; save(); const n = (es.value.match(/\b[\w'-]+\b/g) || []).length, w = $('#twc'); w.textContent = n + ' words'; w.style.color = n >= 250 ? 'var(--p2)' : 'var(--mute)'; };
  const sx = document.getElementById('stxt'); if (sx) sx.oninput = () => { R.speech = sx.value; save(); };
  on('srec', () => {
    if (TT.rec) { stopTestRec(); return render(); }
    const Rc = window.SpeechRecognition || window.webkitSpeechRecognition; if (!Rc) return toast('Voice typing is not supported here. Please type your answers.');
    const r = new Rc(); r.lang = 'en-GB'; r.continuous = true; r.interimResults = false;
    r.onresult = e => { for (let i = e.resultIndex; i < e.results.length; i++) if (e.results[i].isFinal) R.speech += (R.speech && !R.speech.endsWith(' ') ? ' ' : '') + e.results[i][0].transcript.trim() + ' '; save(); const b = document.getElementById('stxt'); if (b) b.value = R.speech; };
    r.onend = () => { if (TT.rec === r) try { r.start(); } catch (e) { } };
    try { r.start(); } catch (e) { return toast('Could not start the microphone.'); }
    TT.rec = r; TT.t0 = Date.now(); render();
    TT.iv = setInterval(() => { const s = Math.floor((Date.now() - TT.t0) / 1000), el = document.getElementById('stime'); if (el) el.textContent = `Recording… ${Math.floor(s / 60)}:${pad(s % 60)}`; if (s >= 300) { stopTestRec(); render(); } }, 1000);
  });
  on('tnew', () => { S.run = newRun(R.ti); save(); render(); });
  on('tnewq', () => { const ti = nextTi(); S.run = newRun(ti); save(); render(); toast('Test ' + (ti + 1) + ' is ready.'); });
  on('tprev', () => { S.run = { ...newRun(R.ti), preview: true, step: 1 }; save(); render(); });
  on('tstart', () => { S.run = { ...newRun(R.ti), step: 1, step0seen: 1 }; save(); render(); });
  on('texit', () => { stopTestRec(); speechSynthesis.cancel?.(); if (R.preview) { S.run = newRun(R.ti); save(); } go('today'); });
  on('trestart', () => { const l = modal(`<h3>Start this test again?</h3><p class="muted" style="margin:6px 0 12px">Your answers in this test will be cleared.</p><div class="row"><button class="btn red" id="rsok">Yes, restart</button><button class="btn ghost" data-close>Cancel</button></div>`); l.querySelector('#rsok').onclick = () => { stopTestRec(); closeModal(); S.run = { ...newRun(R.ti), step: 1, step0seen: 1 }; save(); render(); scrollTo(0, 0); }; });
  on('tai', async () => {
    const o = $('#taio'); o.innerHTML = '<p class="muted">Marking your writing and speaking…</p>';
    const ess = R.essay.trim(), sp = R.speech.trim(), sc = scoreRun(R);
    const crit = '"criteria":{"name":band,...},"fixes":[{"wrong":"exact words","right":"better words","why":"short reason"}],"tips":["2 short tips"]';
    try {
      const j = parseJSON(await askAI(`You are a fair IELTS examiner marking a weekly practice test for a learner from Bangladesh.
WRITING Task 2 question: "${PROMPTS[R.p][1]}"
Essay: """${ess}"""
SPEAKING (Part 1 answers then a Part 2 talk on "${CUES[t.cue][0]}"; this is a speech-to-text transcript, so ignore missing punctuation):
"""${sp}"""
Other results this week: Reading band ${sc.R}, Listening band ${sc.L}, vocabulary quiz ${sc.wq}.
Reply ONLY with JSON: {"writing":{"overall":6,${crit}},"speaking":{"overall":6,${crit}},"plan":["4 short, concrete things to practise next week, covering their weakest skills"],"bn":"one short encouraging tip in Bangla"}. Writing criteria: Task response, Coherence and cohesion, Vocabulary, Grammar. Speaking criteria: Fluency and coherence, Vocabulary, Grammar, Pronunciation (estimate from the transcript). Give 2 to 4 fixes each.`));
      const W = ieltsRound(+j.writing?.overall || 0), Sp = ieltsRound(+j.speaking?.overall || 0);
      if (!W || !Sp) throw new Error('The AI answer was missing scores. Try again.');
      R.res = { W, S: Sp, wf: j.writing, sf: j.speaking, plan: j.plan || [], bn: j.bn || '' };
      saveTestResult(R); log('write'); log('speak'); render();
    } catch (e) { o.innerHTML = `<p style="color:var(--coral2)">${esc(e.message)}</p>`; }
  });
}

// ---------- reading timer and apps ----------
const RT = { iv: null, id: null, paused: false };
const rMin = k => Math.floor((S.rt[k] || 0) / 60);
const fmtMin = s => { const m = Math.round(s / 60); return m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m} min`; };
function readStreak() { const d = new Date(); if (!(S.rt[dkey(d)] >= 60)) d.setDate(d.getDate() - 1); let n = 0; while (S.rt[dkey(d)] >= 60) { n++; d.setDate(d.getDate() - 1); } return n; }
function pillHTML() { const s = S.rt[today()] || 0; return `<span style="width:10px;height:10px;border-radius:50%;background:${RT.paused ? '#9fb3ab' : '#f2b84b'};box-shadow:0 0 0 4px rgba(242,184,75,.3)"></span>⏱ ${Math.floor(s / 60)}:${pad(s % 60)} · goal ${S.rgoal} min <span style="opacity:.8">${RT.paused ? '▶' : '❚❚'}</span>`; }
function startReadTimer(id) {
  S.lastBook = id; save();
  let p = document.getElementById('rpill');
  if (!p) { p = document.createElement('button'); p.id = 'rpill'; p.setAttribute('aria-label', 'Reading timer: tap to pause or resume'); p.style.cssText = 'position:fixed;bottom:96px;left:50%;transform:translateX(-50%);z-index:40;display:flex;align-items:center;gap:8px;white-space:nowrap;background:linear-gradient(160deg,var(--deep1),var(--deep2));color:#fff;padding:9px 16px;border-radius:999px;box-shadow:0 10px 22px rgba(15,38,32,.35);font-weight:800;font-size:14px'; p.onclick = () => { RT.paused = !RT.paused; p.innerHTML = pillHTML(); }; document.body.appendChild(p); }
  p.innerHTML = pillHTML();
  if (RT.iv && RT.id === id) return;
  clearInterval(RT.iv); RT.id = id;
  RT.iv = setInterval(() => {
    if (RT.paused || document.hidden) return;
    const k = today(), before = S.rt[k] || 0; S.rt[k] = before + 1; S.rtb[id] = (S.rtb[id] || 0) + 1;
    if (before < S.rgoal * 60 && S.rt[k] >= S.rgoal * 60) { toast('Reading goal reached! 🎉'); log('read'); }
    if (S.rt[k] % 10 === 0) save();
    const el = document.getElementById('rpill'); if (el) el.innerHTML = pillHTML();
  }, 1000);
}
function stopReadTimer() { if (RT.iv) { clearInterval(RT.iv); RT.iv = null; RT.id = null; save(); } document.getElementById('rpill')?.remove(); }
const DEFAPPS = [['Google Play Books', 'https://play.google.com/books', '#3f8fd8', 'Your Play Books library'], ['Kindle', 'https://read.amazon.com/', '#243a4f', 'Kindle web reader'], ['Apple Books', 'https://www.apple.com/apple-books/', '#e8902a', 'On iPhone, iPad and Mac'], ['Libby', 'https://libbyapp.com/', '#5b48c2', 'Free library e-books']];
function readingCards() {
  const s = S.rt[today()] || 0, goal = S.rgoal * 60, f = Math.min(1, s / goal), c = 2 * Math.PI * 44;
  const days = []; for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); days.push([d.toLocaleDateString('en-GB', { weekday: 'narrow' }), S.rt[dkey(d)] || 0, i === 0]); }
  const wk = days.reduce((t, d) => t + d[1], 0), mx = Math.max(goal, ...days.map(d => d[1]));
  const last = allBooks().find(b => b.id === S.lastBook && !b.link);
  const per = Object.entries(S.rtb).filter(([, v]) => v >= 30).sort((x, y) => y[1] - x[1]).slice(0, 3).map(([id, v]) => [allBooks().find(b => b.id === id), v]).filter(x => x[0]);
  const left = Math.max(0, Math.ceil((goal - s) / 60)), ball = (col, l) => `<span class="ball" style="background:radial-gradient(circle at 30% 25%,${shade(col, .45)},${col} 50%,${shade(col, -.35)})">${l}</span>`;
  const apps = [...DEFAPPS, ...S.apps.map(x => [x.n, x.u, '#23a37f', 'Your app'])];
  return `<div class="grid2" style="align-items:start"><div class="card" style="background:linear-gradient(165deg,var(--p1),var(--p3));color:#fff">
  <div class="row" style="gap:16px;align-items:center"><svg width="108" height="108" viewBox="0 0 112 112" aria-hidden="true" style="flex:none"><circle cx="56" cy="56" r="44" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="11"/><circle cx="56" cy="56" r="44" fill="none" stroke="#f2b84b" stroke-width="11" stroke-linecap="round" stroke-dasharray="${f * c} ${c}" transform="rotate(-90 56 56)"/><text x="56" y="58" text-anchor="middle" font-size="26" font-weight="800" fill="#fff">${Math.floor(s / 60)}</text><text x="56" y="76" text-anchor="middle" font-size="11" fill="#cdeee0">of ${S.rgoal} min</text></svg>
  <div style="flex:1;min-width:0"><div class="small" style="color:#cdeee0;font-weight:800">Reading time today</div><div style="font-size:19px;font-weight:800;margin-top:2px">${left ? `${left} minute${left === 1 ? '' : 's'} to your goal` : 'Goal reached! 🎉'}</div><div class="small" style="color:#e5f6ef;margin-top:4px">🔥 ${readStreak()}-day reading streak</div>
  ${last ? `<a class="btn gold" href="#book-${encodeURIComponent(last.id)}" style="height:40px;margin-top:10px">▶ Continue reading</a>` : `<p class="small" style="color:#e5f6ef;margin-top:8px">Open any book below. A timer counts your reading time.</p>`}</div></div>
  <div style="margin-top:14px"><div class="small" style="color:#cdeee0;font-weight:800">Last 7 days · ${fmtMin(wk)}</div><div style="display:flex;gap:10px;align-items:flex-end;height:78px;margin-top:8px">${days.map(([d, v, t]) => `<div style="flex:1;text-align:center" title="${fmtMin(v)}"><div style="height:${Math.max(4, v / mx * 58)}px;border-radius:8px;background:${t ? 'linear-gradient(#ffe9a0,#f2b84b)' : 'rgba(255,255,255,.35)'}"></div><div class="small" style="margin-top:4px;color:#cdeee0">${d}</div></div>`).join('')}</div></div></div>
  <div class="stack" style="gap:14px">${per.length ? `<div class="card"><h3>Time per book</h3><div class="stack" style="gap:10px;margin-top:10px">${per.map(([b, v]) => `<a class="row" href="#book-${encodeURIComponent(b.id)}" style="text-decoration:none;color:inherit">${ball(b.color || '#23a37f', b.level)}<span style="flex:1;min-width:0"><b class="small">${esc(b.title)}</b><div style="height:8px;background:#e6eee9;border-radius:6px;margin-top:4px"><i style="display:block;height:100%;width:${v / per[0][1] * 100}%;border-radius:6px;background:linear-gradient(90deg,var(--p1),var(--p2))"></i></div></span><b class="small">${fmtMin(v)}</b></a>`).join('')}</div></div>` : ''}
  <div class="card" style="background:linear-gradient(160deg,var(--card),var(--t1))"><div class="row between"><h3>Your reading apps</h3><button class="small" id="addapp" style="color:var(--p2);font-weight:800">+ Add app</button></div><p class="small muted" style="margin-top:2px">Tap to open your other book apps. Your books stay in those apps.</p>
  <div style="display:flex;gap:14px;overflow:auto;margin-top:12px;padding-bottom:4px">${apps.map(([n, u, col, d]) => `<a href="${esc(u)}" target="_blank" rel="noopener" style="flex:none;width:92px;text-align:center;text-decoration:none;color:inherit"><span class="ball" style="width:54px;height:54px;border-radius:18px;font-size:22px;margin:0 auto;background:radial-gradient(circle at 30% 25%,${shade(col, .45)},${col} 50%,${shade(col, -.35)});box-shadow:0 8px 16px ${col}55">${esc(n[0].toUpperCase())}</span><div class="small" style="font-weight:800;margin-top:6px;line-height:1.2">${esc(n)}</div><div class="small muted" style="font-size:11px">${esc(d)}</div></a>`).join('')}</div>
  <div class="row" style="margin-top:10px;background:var(--warm1);padding:10px 12px;border-radius:14px;gap:10px"><span aria-hidden="true">💡</span><span class="small">Found a hard sentence in another app? Copy it, then paste it into <a href="#add">Add book</a> to get Bangla tap-to-translate.</span></div></div></div></div>`;
}
function bindAddApp() {
  const b = document.getElementById('addapp'); if (!b) return;
  b.onclick = () => {
    const l = modal(`<h3>Add a reading app</h3><p class="muted small" style="margin:4px 0 10px">Paste the app's website link. On a phone, many links open the app itself.</p><label class="l" for="apn">Name</label><input type="text" id="apn" placeholder="For example: Wattpad"><label class="l" for="apu" style="margin-top:8px">Link</label><input type="url" id="apu" placeholder="https://" inputmode="url">
    ${S.apps.length ? `<div class="stack" style="gap:6px;margin-top:12px"><b class="small">Your apps</b>${S.apps.map((x, i) => `<div class="row"><span style="flex:1" class="small">${esc(x.n)}</span><button class="btn ghost" data-rma="${i}" style="height:36px" aria-label="Remove ${esc(x.n)}">✕</button></div>`).join('')}</div>` : ''}
    <div class="row" style="margin-top:12px"><button class="btn pri" id="apok">Add</button><button class="btn ghost" data-close>Close</button></div>`);
    l.querySelector('#apok').onclick = () => { const n = l.querySelector('#apn').value.trim(); let u = l.querySelector('#apu').value.trim(); try { u = new URL(u.includes('://') ? u : 'https://' + u); if (!/^https?:$/.test(u.protocol)) throw 0; } catch (e) { return toast('That link does not look right.'); } if (!n) return toast('Please type a name.'); S.apps.push({ n, u: u.href }); save(); closeModal(); render(); };
    l.querySelectorAll('[data-rma]').forEach(x => x.onclick = () => { S.apps.splice(+x.dataset.rma, 1); save(); closeModal(); render(); });
  };
}

// ---------- listening ----------
// id: YouTube channel id where checked (its uploads play inside Kotha); otherwise the card opens YouTube.
const CHANNELS = [
 ['bbc', '6 Minute English', 'BBC Learning English', 'B1–B2', ['B1', 'B2'], '#c2452b', '6', 'UCHaHD477h-FeBbVh9Sh7syA', 'https://www.youtube.com/@bbclearningenglish'],
 ['voa', 'VOA Learning English', 'Slow, clear American English', 'A2–B1', ['A2', 'B1'], '#3f8fd8', 'V', '', 'https://www.youtube.com/results?search_query=VOA+Learning+English'],
 ['lucy', 'English with Lucy', 'British pronunciation and vocabulary', 'B1–B2', ['B1', 'B2'], '#e0607e', 'L', '', 'https://www.youtube.com/results?search_query=English+with+Lucy'],
 ['liz', 'IELTS Liz', 'IELTS tips and lessons', 'IELTS', ['IELTS'], '#0f7a5f', 'I', 'UCKPpfQUSfHhesyjbskDKSEg', 'https://www.youtube.com/results?search_query=IELTS+Liz'],
 ['teded', 'TED-Ed', 'Short animated talks', 'B2–C1', ['B2', 'C1'], '#e8902a', 'T', 'UCsooa4yRKGN_zEE8iknghZA', 'https://www.youtube.com/@TEDEd'],
 ['ted', 'TED', 'Real talks at natural speed', 'C1–C2', ['C1'], '#243a4f', 'T', 'UCAuUUnT6oDeKwE6v1NGQxug', 'https://www.youtube.com/@TED']
];
let LF = 'All';
const LT = { player: null, iv: null, key: null, playing: false };
function ytParse(u) {
  try { const x = new URL(u.includes('://') ? u : 'https://' + u); if (!/(^|\.)youtube\.com$|(^|\.)youtu\.be$|youtube-nocookie\.com$/.test(x.hostname)) return null;
    const list = x.searchParams.get('list'); let v = x.searchParams.get('v');
    if (!v && x.hostname.endsWith('youtu.be')) v = x.pathname.slice(1);
    if (!v) { const m = x.pathname.match(/\/(embed|shorts|live)\/([\w-]{6,})/); if (m) v = m[2]; }
    if (v && /^[\w-]{6,}$/.test(v)) return 'v.' + v; if (list && /^[\w-]+$/.test(list)) return 'p.' + list; } catch (e) { }
  return null;
}
const ballC = (col, l, s = 46) => `<span class="ball" style="width:${s}px;height:${s}px;border-radius:16px;font-size:${Math.round(s / 2.6)}px;background:radial-gradient(circle at 30% 25%,${shade(col, .45)},${col} 50%,${shade(col, -.35)});box-shadow:0 8px 16px ${col}55">${l}</span>`;
function vidInfo(k) {
  const c = CHANNELS.find(c => 'c.' + c[0] === k); if (c) return { t: c[1] + ': latest videos', sub: c[2] + ' · ' + c[3] };
  const m = S.vids.find(v => v.k === k); return { t: m?.t || 'My video', sub: (m?.l || 'My videos') };
}
V.listen = () => {
  const s = S.lt[today()] || 0, goal = S.lgoal * 60, f = Math.min(1, s / goal), c = 2 * Math.PI * 36, left = Math.max(0, Math.ceil((goal - s) / 60));
  let st = 0; { const d = new Date(); if (!(S.lt[dkey(d)] >= 60)) d.setDate(d.getDate() - 1); while (S.lt[dkey(d)] >= 60) { st++; d.setDate(d.getDate() - 1); } }
  const chs = CHANNELS.filter(x => LF === 'All' || x[4].includes(LF));
  const mine = S.vids.filter(v => LF === 'All' || LF === 'My videos' || v.l === LF);
  const tag = x => `<span class="small" style="background:var(--t1);color:var(--p2);font-weight:800;padding:4px 10px;border-radius:10px;white-space:nowrap">${x}</span>`;
  return `<div class="pad stack" style="max-width:900px;margin:0 auto"><div class="row between"><div><p class="muted" style="font-weight:700">Videos and talks</p><h1>Listen</h1></div><button class="btn pri" id="toadd">${ic('plus', 18, 2.8)}Add video</button></div>
  <div class="card" style="background:linear-gradient(165deg,var(--deep1),var(--deep2));color:#fff"><div class="row" style="gap:14px"><svg width="88" height="88" viewBox="0 0 88 88" aria-hidden="true" style="flex:none"><circle cx="44" cy="44" r="36" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="9"/><circle cx="44" cy="44" r="36" fill="none" stroke="#f2b84b" stroke-width="9" stroke-linecap="round" stroke-dasharray="${f * c} ${c}" transform="rotate(-90 44 44)"/><text x="44" y="47" text-anchor="middle" font-size="22" font-weight="800" fill="#fff">${Math.floor(s / 60)}</text><text x="44" y="62" text-anchor="middle" font-size="10" fill="#b9d3c9">of ${S.lgoal} min</text></svg>
  <div style="flex:1;min-width:0"><div class="small" style="color:#b9d3c9;font-weight:800">Listening today</div><div style="font-size:18px;font-weight:800">${left ? `${left} minute${left === 1 ? '' : 's'} to go` : 'Goal reached! 🎉'}</div><div class="small" style="color:#cde3da;margin-top:4px">🔥 ${st}-day listening streak</div>
  ${S.lastVid ? `<a class="btn gold" href="#video-${encodeURIComponent(S.lastVid)}" style="height:38px;margin-top:8px">▶ Continue listening</a>` : `<p class="small" style="color:#cde3da;margin-top:6px">The timer counts while a video plays.</p>`}</div></div></div>
  <a class="card row" href="#dictate" style="text-decoration:none;color:inherit;gap:14px"><span class="ball" style="width:50px;height:50px;background:radial-gradient(circle at 30% 25%,#ffe9a0,var(--gold) 50%,#c98a1a);color:#10201a">${ic('write', 24)}</span><span style="flex:1"><b style="font-size:17px">Listen and type</b><br><span class="small muted">Hear a sentence and write it. Good for spelling and IELTS Listening.</span></span><span class="btn pri" style="height:40px">Start</span></a>
  <div class="chips" role="group" aria-label="Level">${['All', 'A2', 'B1', 'B2', 'C1', 'IELTS', 'My videos'].map(l => `<button data-lf="${l}" aria-pressed="${l === LF}">${l}</button>`).join('')}</div>
  ${LF !== 'My videos' ? `<h3>Channels</h3><div class="grid2" style="gap:10px">${chs.map(x => x[7] ? `<a class="card row" href="#video-c.${x[0]}" style="padding:12px 14px;gap:12px;text-decoration:none;color:inherit">${ballC(x[5], x[6])}<span style="flex:1;min-width:0"><b>${x[1]}</b><br><span class="small muted">${x[2]}</span></span>${tag(x[3])}</a>`
    : `<a class="card row" href="${x[8]}" target="_blank" rel="noopener" style="padding:12px 14px;gap:12px;text-decoration:none;color:inherit">${ballC(x[5], x[6])}<span style="flex:1;min-width:0"><b>${x[1]}</b><br><span class="small muted">${x[2]} · opens YouTube ↗</span></span>${tag(x[3])}</a>`).join('') || '<p class="muted">No channels at this level yet. Add your own below.</p>'}</div>` : ''}
  ${mine.length ? `<h3>My videos</h3><div class="stack" style="gap:10px">${mine.map(v => `<div class="card row" style="padding:12px 14px;gap:12px"><a href="#video-${encodeURIComponent(v.k)}" class="row" style="flex:1;gap:12px;text-decoration:none;color:inherit;min-width:0">${ballC('#23a37f', v.k[0] === 'p' ? '≡' : '▶')}<span style="flex:1;min-width:0"><b>${esc(v.t)}</b><br><span class="small muted">${esc(v.l)} · ${v.k[0] === 'p' ? 'Playlist' : 'Video'}</span></span></a><button class="btn ghost" data-rmv="${esc(v.k)}" style="height:38px" aria-label="Remove">✕</button></div>`).join('')}</div>` : LF === 'My videos' ? '<p class="muted">No videos yet. Paste a YouTube link below.</p>' : ''}
  <div class="card stack" id="addbox" style="background:linear-gradient(160deg,var(--card),var(--t1))"><h3>Add your own</h3><input type="url" id="vurl" placeholder="Paste a YouTube video or playlist link" inputmode="url" autocomplete="off"><input type="text" id="vtitle" placeholder="Title (optional)"><select id="vlvl" aria-label="Level">${['A2', 'B1', 'B2', 'C1', 'IELTS'].map(l => `<option ${l === 'B1' ? 'selected' : ''}>${l}</option>`).join('')}</select><button class="btn pri" id="vadd">Add to My videos</button>
  <p class="small muted">Videos need internet. YouTube may show ads, and a few videos can only be watched on YouTube itself.</p></div></div>`;
};
function bindListen() {
  main.querySelectorAll('[data-lf]').forEach(b => b.onclick = () => { LF = b.dataset.lf; render(); });
  $('#toadd').onclick = () => { $('#addbox').scrollIntoView({ behavior: 'smooth' }); setTimeout(() => $('#vurl').focus(), 300); };
  main.querySelectorAll('[data-rmv]').forEach(b => b.onclick = () => { S.vids = S.vids.filter(v => v.k !== b.dataset.rmv); save(); render(); });
  $('#vadd').onclick = () => { const k = ytParse($('#vurl').value.trim()); if (!k) return toast('Please paste a YouTube video or playlist link.'); if (!S.vids.some(v => v.k === k)) S.vids.unshift({ k, t: $('#vtitle').value.trim() || (k[0] === 'p' ? 'My playlist' : 'My video'), l: $('#vlvl').value }); save(); go('video-' + encodeURIComponent(k)); };
}
function ytLoad() { return new Promise(ok => { if (window.YT?.Player) return ok(); const prev = window.onYouTubeIframeAPIReady; window.onYouTubeIframeAPIReady = () => { prev?.(); ok(); }; if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) { const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; document.head.appendChild(s); } }); }
function stopListen() { clearInterval(LT.iv); LT.iv = null; try { LT.player?.destroy(); } catch (e) { } LT.player = null; LT.key = null; LT.playing = false; save(); }
V.video = (k) => {
  const info = vidInfo(k), words = S.lwords.filter(w => w.v === k), note = S.vnotes[k] || {};
  return `<div class="pad stack" style="max-width:820px;margin:0 auto"><div class="row"><a class="iconbtn" href="#listen" aria-label="Back to Listen">${ic('back', 20, 2.4)}</a><div style="flex:1;min-width:0"><b>${esc(info.t)}</b><div class="small muted">${esc(info.sub)}</div></div><span class="small" id="ltime" style="font-weight:800;color:var(--p2)"></span></div>
  <div style="position:relative;aspect-ratio:16/9;border-radius:22px;overflow:hidden;background:#0f2620;box-shadow:var(--sh)"><div id="yt" style="width:100%;height:100%"></div></div>
  <div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn ghost" id="vback" style="height:40px">⏪ 10s</button><button class="btn ghost" id="vspeed" style="height:40px">Speed 1×</button><span class="small muted">Subtitles: tap CC in the video.</span></div>
  <div class="card"><h3>New words from this video</h3>
   <div class="row" style="gap:8px;margin-top:10px"><input type="text" id="nw" placeholder="Word" autocomplete="off" autocapitalize="off" style="flex:1;min-width:0"><input type="text" id="nbn" placeholder="Bangla (optional)" style="flex:1;min-width:0"><button class="btn pri" id="nwadd" style="height:48px">Save</button></div>
   <div class="stack" style="gap:8px;margin-top:10px">${words.map(w => `<div class="row"><b style="flex:1">${esc(w.w)}</b><span class="bn" lang="bn">${esc(w.bn || '')}</span><button class="iconbtn" data-sw="${esc(w.w)}" aria-label="Listen">${ic('sound', 18)}</button><button class="btn ghost" data-rw="${esc(w.w)}" style="height:34px;padding:0 10px" aria-label="Remove">✕</button></div>`).join('') || '<p class="small muted">Type any new word you hear and save it here. Words that are in Kotha also go to My Words.</p>'}</div></div>
  <div class="card stack"><h3>What did you hear?</h3><p class="small muted" style="margin:0">Write 2 or 3 sentences about the video. The AI can check your English.</p><textarea id="vsum" rows="4" placeholder="The video is about…">${esc(note.t || '')}</textarea><button class="btn pri" id="vcheck">Check my sentences</button><div id="vfb">${note.fb ? sumFB(note.fb) : ''}</div></div></div>`;
};
function sumFB(f) { return `<div class="stack" style="gap:8px">${(f.fixes || []).map(x => `<div class="fix"><div><s>${esc(x.wrong)}</s> <ins>${esc(x.right)}</ins></div><div class="small muted">${esc(x.why)}</div></div>`).join('')}${f.good ? `<p style="margin:0"><b>Good:</b> ${esc(f.good)}</p>` : ''}${f.better ? `<details><summary style="font-weight:800;cursor:pointer">See a better version</summary><p style="margin-top:8px;line-height:1.7">${esc(f.better)}</p></details>` : ''}${f.bn ? `<p lang="bn" class="bn" style="background:var(--t1);padding:10px 12px;border-radius:14px;margin:0">${esc(f.bn)}</p>` : ''}</div>`; }
function bindVideo(k) {
  const tl = () => { const s = S.lt[today()] || 0, e = document.getElementById('ltime'); if (e) e.textContent = `⏱ ${Math.floor(s / 60)}:${pad(s % 60)} today`; }; tl();
  if (LT.key !== k) {
    stopListen(); LT.key = k; S.lastVid = k; save();
    ytLoad().then(() => {
      if (LT.key !== k || !document.getElementById('yt')) return;
      const pv = { rel: 0, playsinline: 1, cc_lang_pref: 'en', hl: 'en' }, o = { host: 'https://www.youtube-nocookie.com', width: '100%', height: '100%', playerVars: pv, events: { onStateChange: e => { LT.playing = e.data === 1; } } };
      if (k.startsWith('v.')) o.videoId = k.slice(2);
      else { pv.listType = 'playlist'; pv.list = k.startsWith('p.') ? k.slice(2) : 'UU' + CHANNELS.find(c => 'c.' + c[0] === k)[7].slice(2); }
      LT.player = new YT.Player('yt', o);
    });
    LT.iv = setInterval(() => { if (!LT.playing || document.hidden) return; const d = today(), b = S.lt[d] || 0; S.lt[d] = b + 1; if (b < S.lgoal * 60 && S.lt[d] >= S.lgoal * 60) toast('Listening goal reached! 🎉'); if (S.lt[d] % 10 === 0) save(); if (S.lt[d] === 60) log('listen'); tl(); }, 1000);
  } else if (LT.player && !document.getElementById('yt')?.tagName.match(/IFRAME/)) { stopListen(); return bindVideo(k); }
  const on = (id, f) => { const e = document.getElementById(id); if (e) e.onclick = f; };
  on('vback', () => { try { LT.player.seekTo(Math.max(0, LT.player.getCurrentTime() - 10), true); } catch (e) { } });
  on('vspeed', () => { const rs = [1, .75, .5], r = rs[(rs.indexOf(+(LT.player?.getPlaybackRate?.() || 1)) + 1) % 3]; try { LT.player.setPlaybackRate(r); } catch (e) { } $('#vspeed').textContent = 'Speed ' + r + '×'; });
  const addW = () => { const w = $('#nw').value.trim(); if (!w) return toast('Type a word first.'); const f = findW(w.toLowerCase()) || findW(w); S.lwords.unshift({ w, bn: $('#nbn').value.trim() || (f ? f[2] : ''), v: k, d: today() }); if (f) S.saved[f[0]] = today(); save(); refreshWords(); };
  const refreshWords = () => { const box = $('#nw').closest('.card').querySelector('.stack'); box.innerHTML = S.lwords.filter(w => w.v === k).map(w => `<div class="row"><b style="flex:1">${esc(w.w)}</b><span class="bn" lang="bn">${esc(w.bn || '')}</span><button class="iconbtn" data-sw="${esc(w.w)}" aria-label="Listen">${ic('sound', 18)}</button><button class="btn ghost" data-rw="${esc(w.w)}" style="height:34px;padding:0 10px" aria-label="Remove">✕</button></div>`).join(''); $('#nw').value = ''; $('#nbn').value = ''; bindW(); };
  const bindW = () => { main.querySelectorAll('[data-sw]').forEach(b => b.onclick = () => say(b.dataset.sw)); main.querySelectorAll('[data-rw]').forEach(b => b.onclick = () => { S.lwords = S.lwords.filter(w => !(w.v === k && w.w === b.dataset.rw)); save(); refreshWords(); }); };
  on('nwadd', addW); bindW();
  const ta = $('#vsum'); ta.oninput = () => { S.vnotes[k] = { ...(S.vnotes[k] || {}), t: ta.value }; save(); };
  on('vcheck', async () => {
    const t = ta.value.trim(); if (t.split(/\s+/).length < 8) return toast('Write 2 or 3 sentences first.');
    const o = $('#vfb'); o.innerHTML = '<p class="muted">Checking…</p>';
    try { const fb = parseJSON(await askAI(`You are a kind English teacher for a learner from Bangladesh. They watched a video called "${vidInfo(k).t}" and wrote this summary: """${t}""". Check only their English. Reply ONLY with JSON: {"fixes":[{"wrong":"exact words","right":"corrected","why":"short reason"}],"good":"one thing they did well","better":"a natural, corrected version of their summary","bn":"one short tip in Bangla"}. Give 0 to 4 fixes.`));
      S.vnotes[k] = { t, fb }; addMist(fb.fixes, 'Listen'); save(); o.innerHTML = sumFB(fb); log('write'); } catch (e) { o.innerHTML = `<p style="color:var(--coral2)">${esc(e.message)}</p>`; }
  });
}

// ---------- journey and theme ----------
function applyTheme() { document.documentElement.dataset.theme = S.theme === 'light' ? 'light' : 'dark'; const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = S.theme === 'light' ? '#0f7a5f' : '#07130f'; }
function toggleTheme() { S.theme = S.theme === 'light' ? 'dark' : 'light'; save(); applyTheme(); render(); }
function orbArt() { return `<svg aria-hidden="true" viewBox="0 0 200 200" class="hero-art" style="width:150px;height:150px;right:6px;top:44px"><defs><radialGradient id="orbg" cx=".35" cy=".3"><stop offset="0" stop-color="#fff7d6"/><stop offset=".35" stop-color="#f7cd76"/><stop offset="1" stop-color="#b37a12"/></radialGradient></defs><circle cx="110" cy="90" r="80" fill="#2bb88c" opacity=".25" class="glow"/><g class="fl-a"><circle cx="110" cy="90" r="46" fill="url(#orbg)"/><ellipse cx="110" cy="90" rx="78" ry="16" fill="none" stroke="#f2b84b" stroke-opacity=".55" stroke-width="2" transform="rotate(-18 110 90)"/><ellipse cx="96" cy="70" rx="16" ry="9" fill="#fff" opacity=".35"/></g><circle cx="30" cy="150" r="3" fill="#f7cd76" class="tw"/><circle cx="180" cy="170" r="2.5" fill="#bff2dc" class="tw2"/><circle cx="40" cy="40" r="2" fill="#fff" class="tw2"/></svg>`; }
const ISL = [['A1', 'Starter'], ['A2', 'Elementary'], ['B1', 'Intermediate'], ['B2', 'Upper-int.'], ['C1', 'Advanced'], ['C2', 'Mastery']];
function journeyCard(done) {
  const cur = Math.max(0, LVS.indexOf(S.wlevel)), dark = S.theme !== 'light';
  const pos = [[70, 520], [210, 450], [95, 365], [230, 285], [110, 200], [235, 120]];
  const top = (i, st) => st === 'now' ? `<circle cx="0" cy="-30" r="34" fill="#f2b84b" opacity=".25" class="glow"/><circle cx="0" cy="-30" r="17" fill="url(#jorb)"/><ellipse cx="0" cy="-30" rx="30" ry="7" fill="none" stroke="#f7cd76" stroke-width="1.5" transform="rotate(-18 0 -30)"/>`
    : i === 0 ? `<path d="M-30 -4 l8 -22 l8 22z M10 -8 l8 -22 l8 22z" fill="#2bb88c"/>` : i === 1 ? `<path d="M-16 -8 h32 v-20 l-16 -12 l-16 12z" fill="#e9e0c8"/><rect x="-4" y="-20" width="8" height="12" fill="#f2b84b"/>`
    : i === 2 ? `<rect x="-20" y="-26" width="12" height="20" rx="2" fill="#e0607e"/><rect x="-6" y="-32" width="12" height="26" rx="2" fill="#3f8fd8"/><rect x="8" y="-24" width="12" height="18" rx="2" fill="#f7cd76"/>` : i === 3 ? `<path d="M-14 -6 v-26 h28 v26" fill="none" stroke="#e9e0c8" stroke-width="4"/><path d="M-18 -32 h36" stroke="#f2b84b" stroke-width="4"/>`
    : i === 4 ? `<path d="M0 -44 l14 38 h-28z" fill="#e9e0c8"/><circle cx="0" cy="-44" r="4" fill="#f2b84b"/>` : `<path d="M-18 -8 l6 -26 l12 14 l12 -14 l6 26z" fill="#f2b84b"/>`;
  const isl = (i) => { const [x, y] = pos[i], st = i < cur ? 'done' : i === cur ? 'now' : 'lock', s = i === cur ? 1.05 : .82, c = st === 'lock' ? (dark ? '#1a3d33' : '#3d7a66') : i === cur ? '#23a37f' : '#1f7a60';
    return `<g class="isl" data-isl="${ISL[i][0]}" role="link" tabindex="0" aria-label="${ISL[i][0]} ${ISL[i][1]} books"><g class="${['fl-a', 'fl-b', 'fl-c'][i % 3]}"><g transform="translate(${x},${y}) scale(${s})">${st === 'now' ? `<ellipse cx="0" cy="6" rx="82" ry="30" fill="#f2b84b" opacity=".35" class="glow"/>` : ''}<ellipse cx="0" cy="36" rx="62" ry="14" fill="#000" opacity=".35"/><path d="M-60 0 l60 -26 l60 26 l-60 26z" fill="${c}"/><path d="M-60 0 v14 l60 26 v-14z" fill="#0c2a22"/><path d="M60 0 v14 l-60 26 v-14z" fill="#0a1f19"/>${st === 'lock' ? '' : top(i, st)}
    <g transform="translate(0,-74)"><rect x="-34" y="-15" width="68" height="28" rx="12" fill="${st === 'now' ? '#f2b84b' : st === 'done' ? '#16382f' : 'rgba(255,255,255,.1)'}" stroke="${st === 'done' ? '#2bb88c' : 'none'}"/><text x="0" y="5" text-anchor="middle" font-size="15" font-weight="800" fill="${st === 'now' ? '#10201a' : st === 'done' ? '#bff2dc' : '#a9c4b9'}" font-family="Plus Jakarta Sans,sans-serif">${st === 'done' ? '✓ ' : ''}${ISL[i][0]}</text></g></g></g></g>`; };
  const path = 'M70 540 C 160 520, 240 500, 210 450 S 60 410, 95 365 S 260 330, 230 285 S 70 250, 110 200 S 270 170, 235 120';
  const plan = [['words', 'Learn 10 words'], ['read', 'Read a story'], ['speak', 'Speak for 1 minute'], ['write', 'Write an essay']], next = plan.find(p => !done.includes(p[0])) || plan[0];
  const pct = Math.min(1, done.length / S.goal);
  return `<section class="journey"><div class="row between"><span class="kicker">YOUR JOURNEY</span><span class="small" style="color:#9dbcb0">Tap an island to see its books</span></div>
  <div class="serif" style="font-size:22px;margin-top:4px">You are on <i style="color:#f7cd76">${ISL[cur][0]} Island</i></div>
  <div class="small" style="color:#9dbcb0">${cur < 5 ? `Next: ${ISL[cur + 1][0]} ${ISL[cur + 1][1]}. Change your level on the Words page.` : 'You reached the top level. Amazing!'}</div>
  <svg class="map" viewBox="0 0 320 590" aria-hidden="false"><defs><radialGradient id="jorb" cx=".35" cy=".3"><stop offset="0" stop-color="#fff7d6"/><stop offset=".35" stop-color="#f7cd76"/><stop offset="1" stop-color="#b37a12"/></radialGradient></defs>
   <circle cx="40" cy="120" r="2" fill="#f7cd76" class="tw"/><circle cx="290" cy="330" r="2" fill="#bff2dc" class="tw2"/><circle cx="160" cy="60" r="1.6" fill="#fff" class="tw"/><circle cx="300" cy="520" r="1.6" fill="#fff" class="tw2"/>
   <path d="${path}" stroke="#f2b84b" stroke-width="4" stroke-dasharray="2 12" stroke-linecap="round" fill="none" opacity=".9"/>
   ${[5, 4, 3, 2, 1, 0].map(isl).join('')}</svg>
  <a class="quest" href="#${next[0]}"><span style="width:48px;height:48px;border-radius:15px;flex:none;background:linear-gradient(160deg,#f7cd76,#f2b84b);display:grid;place-items:center;color:#10201a">${ic(next[0], 22)}</span><span style="flex:1;min-width:0"><span class="kicker">TODAY'S QUEST · ${Math.min(done.length, S.goal)} OF ${S.goal}</span><span class="serif" style="display:block;font-size:17px">${done.length >= S.goal ? 'Quest complete! 🎉' : T(next[1])}</span><span style="display:block;height:6px;border-radius:3px;background:rgba(255,255,255,.1);margin-top:6px"><i style="display:block;height:100%;width:${pct * 100}%;border-radius:3px;background:linear-gradient(90deg,#2bb88c,#f2b84b)"></i></span></span></a></section>`;
}
function bindToday() {
  const t = document.getElementById('theme'); if (t) t.onclick = toggleTheme;
  const pr = document.getElementById('planrun'); if (pr) pr.onclick = () => { S.planRun = today(); save(); const nx = planSteps().find(x => !x[5]); if (nx) location.hash = nx[4].slice(1); };
  main.querySelectorAll('[data-isl]').forEach(g => { const f = () => { LV = g.dataset.isl; go('read'); }; g.onclick = f; g.onkeydown = e => { if (e.key === 'Enter') f(); }; });
}

// ---------- AI conversation partner ----------
const SCN = [
  ['interview', 'Job interview', 'a friendly interviewer at a company in Dhaka hiring for an office job', 'Good morning, and thanks for coming in. Could you tell me a little about yourself?'],
  ['p1', 'IELTS Part 1', 'an IELTS speaking examiner asking short Part 1 questions about home, work, study and hobbies, one question at a time', "Good afternoon. My name is Sarah. Can you tell me your full name, please? And what do you do: do you work or are you a student?"],
  ['p3', 'IELTS Part 3', 'an IELTS speaking examiner asking deeper Part 3 discussion questions about society, technology and education, one at a time', "Let's talk about technology. Do you think young people today spend too much time on their phones?"],
  ['shop', 'At the shop', 'a shop assistant in a clothes shop', 'Hi there! Are you looking for anything in particular today?'],
  ['doctor', 'At the doctor', 'a kind doctor at a clinic', "Hello, please have a seat. What seems to be the problem today?"],
  ['airport', 'At the airport', 'a check-in agent at an international airport', 'Good evening. Where are you flying to today? May I see your passport, please?'],
  ['friend', 'Chat with a friend', 'a friendly English-speaking friend chatting about weekend plans, films and food', "Hey! It's been ages. What have you been up to lately?"],
  ['uni', 'University interview', 'an admissions officer at a university in the UK', 'Welcome. Why would you like to study at our university?']
];
let CH = { busy: false, recog: null, voice: true };
const chatNow = () => { if (!S.chat || !SCN.find(s => s[0] === S.chat.sc)) S.chat = { sc: 'interview', msgs: [{ r: 'ai', t: SCN[0][3] }] }; return S.chat; };
function addMist(fixes, src) {
  (fixes || []).forEach(x => { if (!x || !x.wrong || !x.right || normA(x.wrong) === normA(x.right)) return; if (S.mist.some(m => normA(m.r) === normA(x.right))) return; S.mist.unshift({ id: 'm' + Date.now() + Math.random().toString(36).slice(2, 6), w: String(x.wrong), r: String(x.right), why: String(x.why || ''), src, d: today(), n: 0, due: today() }); });
  S.mist = S.mist.slice(0, 300); save();
}
V.coach = () => {
  const c = chatNow(), sc = SCN.find(s => s[0] === c.sc);
  return `<div class="pad stack" style="max-width:760px;margin:0 auto"><div><p class="kicker">Speak · AI partner</p><h1>${esc(sc[1])}</h1><p class="muted small">Talk in English. The AI answers, then shows how to say it better.${aiReady() ? '' : ' <a href="#settings">Add a free AI key first.</a>'}</p></div>
  <div class="chips">${SCN.map(s => `<button data-sc="${s[0]}" aria-pressed="${s[0] === c.sc}">${s[1]}</button>`).join('')}</div>
  <div class="card stack" id="chatbox" style="gap:10px">${c.msgs.map(m => m.r === 'ai' ? `<div class="bub ai"><button class="iconbtn" data-say="${esc(m.t)}" aria-label="Listen" style="float:right;margin:-4px -4px 0 8px;width:34px;height:34px">${ic('sound', 16)}</button>${esc(m.t)}</div>` : `<div class="bub me">${esc(m.t)}</div>${m.fix ? `<div class="bub fixb">✎ <b>Better:</b> ${esc(m.fix)}${m.why ? `<div class="small" style="opacity:.8;margin-top:4px">${esc(m.why)}</div>` : ''}</div>` : m.ok ? '<div class="small" style="text-align:right;color:var(--p2);font-weight:700">✓ Good English</div>' : ''}`).join('')}${CH.busy ? '<div class="bub ai muted">…</div>' : ''}</div>
  <div class="card stack" style="gap:10px"><textarea id="cmsg" rows="2" placeholder="Type, or tap the mic and speak">${esc(CH.draft || '')}</textarea>
   <div class="row" style="gap:8px">${'webkitSpeechRecognition' in window || 'SpeechRecognition' in window ? `<button class="btn ${CH.recog ? 'red' : 'ghost'}" id="cmic" style="flex:none">${CH.recog ? '■ Stop' : '🎙 Speak'}</button>` : ''}<button class="btn pri" id="csend" style="flex:1" ${CH.busy ? 'disabled' : ''}>Send</button></div>
   <div class="row between"><label class="small muted row" style="gap:6px"><input type="checkbox" id="cvoice" ${CH.voice ? 'checked' : ''}> Read answers aloud</label><button class="btn ghost" id="cnew" style="height:38px">New talk</button></div></div>
  <p class="small muted">Your corrections are saved in <a href="#mistakes">My mistakes</a>.</p></div>`;
};
function stopCRec() { try { CH.recog?.stop(); } catch (e) { } CH.recog = null; }
function bindCoach() {
  const c = chatNow(), sc = SCN.find(s => s[0] === c.sc), box = $('#chatbox'); box.scrollTop = box.scrollHeight;
  main.querySelectorAll('[data-say]').forEach(b => b.onclick = () => say(b.dataset.say));
  main.querySelectorAll('[data-sc]').forEach(b => b.onclick = () => { const s = SCN.find(x => x[0] === b.dataset.sc); S.chat = { sc: s[0], msgs: [{ r: 'ai', t: s[3] }] }; save(); render(); });
  $('#cnew').onclick = () => { S.chat = { sc: sc[0], msgs: [{ r: 'ai', t: sc[3] }] }; save(); render(); };
  $('#cvoice').onchange = e => CH.voice = e.target.checked;
  const mic = document.getElementById('cmic');
  if (mic) mic.onclick = () => { if (CH.recog) { stopCRec(); render(); return; } const R = window.SpeechRecognition || window.webkitSpeechRecognition; try { const r = new R(); r.lang = 'en-GB'; r.interimResults = false; r.onresult = e => { const t = $('#cmsg'); if (t) t.value = (t.value + ' ' + e.results[0][0].transcript).trim(); }; r.onend = () => { CH.recog = null; const b = document.getElementById('cmic'); if (b) { b.textContent = '🎙 Speak'; b.className = 'btn ghost'; } }; r.start(); CH.recog = r; mic.textContent = '■ Stop'; mic.className = 'btn red'; } catch (e) { toast('Speech input is not available here.'); } };
  $('#csend').onclick = async () => {
    const t = $('#cmsg').value.trim(); if (!t || CH.busy) return; stopCRec();
    CH.draft = ''; c.msgs.push({ r: 'me', t }); CH.busy = true; save(); render();
    const hist = c.msgs.slice(-12).map(m => (m.r === 'ai' ? 'You: ' : 'Learner: ') + m.t).join('\n');
    try {
      const j = parseJSON(await askAI(`You are ${sc[2]}. You are helping an English learner from Bangladesh practise speaking. Keep your replies short and natural (1 to 3 sentences) and always end with a question to keep the talk going. Conversation so far:\n${hist}\n\nReply ONLY with JSON: {"reply":"your next line in the conversation","ok":true or false (is the learner's last message correct, natural English?),"better":"a corrected, natural version of the learner's last message, or empty if ok","fixes":[{"wrong":"exact wrong words","right":"corrected words","why":"very short reason"}]}`));
      const me = c.msgs[c.msgs.length - 1]; if (j.ok || !j.better) me.ok = true; else { me.fix = j.better; me.why = (j.fixes || []).map(x => x.why).filter(Boolean).join(' · '); }
      addMist(j.fixes, 'Chat'); c.msgs.push({ r: 'ai', t: String(j.reply || '') }); c.msgs = c.msgs.slice(-40);
      if (c.msgs.filter(m => m.r === 'me').length % 3 === 0) log('speak');
      if (CH.voice && j.reply) say(j.reply);
    } catch (e) { c.msgs.pop(); toast(e.message); CH.draft = t; }
    CH.busy = false; save(); if (location.hash === '#coach') render();
  };
}

// ---------- My mistakes ----------
let MS = { f: 'All', run: null };
const MGAP = [1, 3, 7];
const dueMist = () => S.mist.filter(m => m.n < 3 && m.due <= today());
V.mistakes = () => {
  if (MS.run) return mistPractice();
  const srcs = ['All', ...new Set(S.mist.map(m => m.src))], list = S.mist.filter(m => MS.f === 'All' || m.src === MS.f), fixed = S.mist.filter(m => m.n >= 3).length, due = dueMist();
  return `<div class="pad stack" style="max-width:760px;margin:0 auto"><div><p class="kicker">Review</p><h1>My mistakes</h1><p class="muted small">${S.mist.length} saved · ${fixed} fixed. Mistakes from writing, speaking, the AI partner and tests come here. Get one right 3 times and it is fixed.</p></div>
  <button class="btn pri" id="mgo" ${due.length ? '' : 'disabled'}>${due.length ? `Practise ${Math.min(5, due.length)} mistakes · about ${Math.max(1, Math.min(5, due.length))} min` : S.mist.length ? 'Nothing due today. Well done!' : 'No mistakes yet'}</button>
  ${S.mist.length ? `<div class="chips">${srcs.map(s => `<button data-mf="${esc(s)}" aria-pressed="${s === MS.f}">${esc(s)}</button>`).join('')}</div>` : `<div class="card"><p class="muted">Get AI feedback on your <a href="#write">writing</a> or <a href="#speak">speaking</a>, or talk with the <a href="#coach">AI partner</a>. Your corrections will be saved here.</p></div>`}
  ${list.slice(0, 60).map(m => `<div class="fix"><div class="row between"><span class="tag">${esc(m.src)}</span><span class="small muted">${m.n >= 3 ? '✓ fixed' : m.n + ' of 3'}</span></div><div style="margin-top:6px"><s>${esc(m.w)}</s> <ins>${esc(m.r)}</ins></div>${m.why ? `<div class="small muted">${esc(m.why)}</div>` : ''}<button class="small muted" data-mdel="${m.id}" style="background:none;border:0;padding:4px 0 0;cursor:pointer;text-decoration:underline">Remove</button></div>`).join('')}</div>`;
};
function mistPractice() {
  const R = MS.run, m = R.items[R.i];
  if (!m) return `<div class="pad stack" style="max-width:640px;margin:0 auto;text-align:center"><p class="kicker">Done</p><h1>${R.ok} of ${R.items.length} right</h1><p class="muted">Right answers come back later so they stick. Wrong ones come back tomorrow.</p><button class="btn pri" id="mend">Back to My mistakes</button></div>`;
  return `<div class="pad stack" style="max-width:640px;margin:0 auto"><p class="kicker">Practise · ${R.i + 1} of ${R.items.length}</p><h1>Fix this</h1>
  <div class="card"><p class="small muted">This had a mistake (${esc(m.src)}):</p><p style="font-size:19px;margin-top:6px;line-height:1.5">${esc(m.w)}</p></div>
  <label class="l" for="mans">Write the correct version</label><textarea id="mans" rows="2" ${R.shown ? 'disabled' : ''}>${esc(R.a || '')}</textarea>
  ${R.shown ? `<div class="fix"><div style="font-weight:800;color:${R.right ? 'var(--p2)' : 'var(--coral2)'}">${R.right ? '✓ Correct!' : 'Not quite. The answer:'}</div><div style="margin-top:4px"><ins>${esc(m.r)}</ins></div>${m.why ? `<div class="small muted">${esc(m.why)}</div>` : ''}</div><button class="btn pri" id="mnext">Next</button>` : `<div class="row" style="gap:8px"><button class="btn ghost" id="mshow" style="flex:1">Show answer</button><button class="btn pri" id="mcheck" style="flex:1">Check</button></div>`}
  <button class="btn ghost" id="mend">Stop</button></div>`;
}
const looseEq = (a, b) => { const x = normA(a), y = normA(b); if (x === y) return true; if (!x || !y) return false; const A = a.toLowerCase().match(/[a-z0-9']+/g) || [], B = b.toLowerCase().match(/[a-z0-9']+/g) || []; return A.join(' ') === B.join(' '); };
function bindMistakes() {
  const on = (id, f) => { const e = document.getElementById(id); if (e) e.onclick = f; };
  main.querySelectorAll('[data-mf]').forEach(b => b.onclick = () => { MS.f = b.dataset.mf; render(); });
  main.querySelectorAll('[data-mdel]').forEach(b => b.onclick = () => { S.mist = S.mist.filter(m => m.id !== b.dataset.mdel); save(); render(); });
  on('mgo', () => { MS.run = { items: dueMist().slice(0, 5), i: 0, ok: 0 }; render(); });
  on('mend', () => { MS.run = null; render(); });
  const grade = right => { const R = MS.run, m = R.items[R.i]; R.a = $('#mans')?.value || ''; R.shown = true; R.right = right; if (right) { R.ok++; m.n++; m.due = addDays(today(), MGAP[Math.min(m.n, 3) - 1] || 30); } else { m.n = 0; m.due = addDays(today(), 1); } save(); render(); };
  on('mcheck', () => { const a = $('#mans').value.trim(); if (!a) return toast('Write your answer first.'); grade(looseEq(a, MS.run.items[MS.run.i].r)); });
  on('mshow', () => grade(false));
  on('mnext', () => { const R = MS.run; R.i++; R.shown = false; R.a = ''; if (R.i >= R.items.length) log('mist'); render(); });
}

// ---------- One daily plan ----------
function planSteps() {
  const d = S.days[today()] || {};
  const s = [['words', '🃏', 'New words', '3 min', '#words', !!d.words], ['phrase', '💬', '1 speaking phrase', '1 min', '#words-phrases', !!d.phrase], ['listen', '🎧', 'Listen to English', '5 min', '#listen', (S.lt[today()] || 0) >= 300 || !!d.listen], ['speak', '🎙', 'Speak 1 minute', '2 min', '#coach', !!d.speak]];
  s.push(S.mist.length ? ['mist', '✍', 'Fix your mistakes', '3 min', '#mistakes', !!d.mist || !dueMist().length] : ['read', '📖', 'Read for 5 minutes', '5 min', '#read', (S.rt[today()] || 0) >= 300 || !!d.read]);
  return s;
}
function planCard() {
  const st = planSteps(), n = st.filter(x => x[5]).length, nx = st.find(x => !x[5]), c = 2 * Math.PI * 30;
  return `<div class="card"><div class="row" style="gap:14px"><svg width="76" height="76" viewBox="0 0 76 76" aria-hidden="true"><circle cx="38" cy="38" r="30" fill="none" stroke="var(--t2)" stroke-width="8"/><circle cx="38" cy="38" r="30" fill="none" stroke="#f2b84b" stroke-width="8" stroke-linecap="round" stroke-dasharray="${n / st.length * c} ${c}" transform="rotate(-90 38 38)"/><text x="38" y="44" text-anchor="middle" font-size="17" font-weight="800" fill="currentColor">${n}/${st.length}</text></svg>
   <div style="flex:1"><p class="kicker">Today · 15 minutes</p><h3 class="serif" style="font-size:22px;margin-top:2px">Your daily plan</h3><p class="small muted">${nx ? `About ${st.filter(x => !x[5]).reduce((a, x) => a + parseInt(x[3]), 0)} minutes left` : 'All done today. Great work!'}${streak() ? ` · ${streak()}-day streak 🔥` : ''}</p></div></div>
   <div class="stack" style="gap:6px;margin-top:12px">${st.map(x => `<a href="${x[4]}" class="row planrow${x[5] ? ' done' : ''}"><span class="ball ${x[5] ? 'g' : 'n'}" style="font-size:17px">${x[5] ? ic('check', 18, 3) : x[1]}</span><b style="flex:1">${x[2]}</b><span class="small muted">${x[3]}</span></a>`).join('')}</div>
   ${nx ? `<a class="btn pri" href="${nx[4]}" style="margin-top:12px;width:100%;height:52px;font-size:16px">▶ ${n ? 'Continue' : 'Start'} · ${nx[2]}</a>` : ''}</div>`;
}

// ---------- sentences for shadowing and dictation ----------
const lcsMask = (A, B) => { const n = A.length, m = B.length, d = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0)); for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) d[i][j] = A[i] === B[j] ? d[i + 1][j + 1] + 1 : Math.max(d[i + 1][j], d[i][j + 1]); const ok = new Array(n).fill(false); let i = 0, j = 0; while (i < n && j < m) { if (A[i] === B[j]) { ok[i] = true; i++; j++; } else if (d[i + 1][j] >= d[i][j + 1]) i++; else j++; } return ok; };
const wds = s => (String(s).toLowerCase().replace(/[’']/g, "'").match(/[a-z0-9']+/g) || []);
function sentPool(lv) {
  const out = [];
  VOCAB.forEach(v => { if (v[3] && v[3].split(' ').length >= 5 && v[3].split(' ').length <= 16) out.push({ t: v[3], l: v[4], k: v[0], bn: v[2] }); });
  PHRASES.forEach(p => { if (p[0].split(' ').length >= 4) out.push({ t: p[0], l: p[3], k: '', bn: p[1] }); });
  const i = Math.max(0, LVS.indexOf(lv)); return out.filter(x => Math.abs(LVS.indexOf(x.l) - i) <= 1);
}
function pickSet(seedKey, n) { const pool = sentPool(S.wlevel); const start = (dayNo() * 7 + seedKey) % Math.max(1, pool.length); const out = []; for (let k = 0; k < n && k < pool.length; k++) out.push(pool[(start + k * 13) % pool.length]); return out; }

// ---------- Copy the speaker ----------
let SH = { set: null, i: 0, rec: null, recog: null, url: null, heard: '', res: null, chunks: [] };
V.shadow = () => {
  if (!SH.set) SH.set = pickSet(1, 10);
  const s = SH.set[SH.i]; if (!s) { const sc = SH.set.filter(x => x.sc != null), avg = sc.length ? Math.round(sc.reduce((a, x) => a + x.sc, 0) / sc.length) : 0; return `<div class="pad stack" style="max-width:640px;margin:0 auto;text-align:center"><p class="kicker">Copy the speaker</p><h1>Done! Average ${avg}%</h1><p class="muted">Copying a speaker every day makes your English sound more natural.</p><button class="btn pri" id="shnew">10 new sentences</button><a class="btn ghost" href="#speak">Back to Speak</a></div>`; }
  const r = SH.res, A = wds(s.t);
  return `<div class="pad stack" style="max-width:640px;margin:0 auto"><div><p class="kicker">Speak · Copy the speaker</p><h1>Copy the <i class="serif" style="color:var(--gold)">speaker</i></h1><p class="small muted">Sentence ${SH.i + 1} of ${SH.set.length} · ${s.l}. Listen, then say it the same way.</p></div>
  <div class="card" style="text-align:center;padding:22px 16px"><p class="serif" style="font-size:23px;line-height:1.4">${r ? A.map((w, i) => `<span style="color:${r.ok[i] ? 'var(--p2)' : 'var(--coral2)'}">${esc(w)}</span>`).join(' ') : '“' + esc(s.t) + '”'}</p>${s.k ? `<p class="small muted" style="margin-top:8px">Key word: <b>${esc(s.k)}</b> · <span class="bn">${esc(s.bn)}</span></p>` : `<p class="bn muted" style="margin-top:8px">${esc(s.bn)}</p>`}</div>
  <div class="row" style="gap:8px"><button class="btn ghost" id="shplay" style="flex:1">🔊 Listen</button><button class="btn ghost" id="shslow" style="flex:1">🐢 Slow</button></div>
  <button class="btn ${SH.rec ? 'red' : 'gold'}" id="shrec" style="height:56px">${SH.rec ? '■ Stop recording' : '🎙 Record yourself'}</button>
  ${r ? `<div class="card row between"><div><b style="font-size:30px;color:${r.sc >= 80 ? 'var(--p2)' : 'var(--gold)'}">${r.sc}%</b><p class="small muted">words matched</p></div><p class="small muted" style="text-align:right;max-width:60%">${r.sc >= 90 ? 'Excellent! Very close to the speaker.' : r.miss.length ? 'Missed: <b>' + r.miss.slice(0, 4).map(esc).join(', ') + '</b>. Listen again and copy the rhythm.' : 'Good. Try to match the speed.'}</p></div>` : ''}
  ${SH.url ? `<div class="row" style="gap:8px"><button class="btn ghost" id="shboth" style="flex:1">▶ Play both</button><button class="btn ghost" id="shme" style="flex:1">▶ Only me</button></div>` : ''}${r || SH.url ? '' : `<p class="small muted" style="text-align:center">${'webkitSpeechRecognition' in window || 'SpeechRecognition' in window ? 'The app listens and shows which words matched.' : 'Your browser cannot check words, but you can still record and compare. Chrome works best.'}</p>`}
  <div class="row" style="gap:8px"><button class="btn ghost" id="shprev" style="flex:1" ${SH.i ? '' : 'disabled'}>Previous</button><button class="btn pri" id="shnext" style="flex:1">Next →</button></div></div>`;
};
function shStop() { try { SH.recog?.stop(); } catch (e) { } try { SH.rec?.state === 'recording' && SH.rec.stop(); } catch (e) { } }
function shReset() { if (SH.url) URL.revokeObjectURL(SH.url); SH.url = null; SH.res = null; SH.heard = ''; }
function bindShadow() {
  const on = (id, f) => { const e = document.getElementById(id); if (e) e.onclick = f; };
  const s = SH.set?.[SH.i];
  on('shnew', () => { SH.set = null; SH.i = 0; shReset(); render(); });
  if (!s) return;
  on('shplay', () => say(s.t)); on('shslow', () => say(s.t, 0.65));
  on('shme', () => new Audio(SH.url).play());
  on('shboth', () => { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(s.t); u.lang = 'en-GB'; u.rate = .95; u.onend = () => new Audio(SH.url).play(); speechSynthesis.speak(u); } catch (e) { new Audio(SH.url).play(); } });
  on('shprev', () => { shStop(); shReset(); SH.i--; render(); });
  on('shnext', () => { shStop(); shReset(); SH.i++; if (SH.i >= SH.set.length) log('speak'); render(); });
  on('shrec', async () => {
    if (SH.rec) { shStop(); return; }
    shReset(); let stream;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { return toast('Please allow the microphone.'); }
    SH.chunks = []; const mr = new MediaRecorder(stream); SH.rec = mr;
    mr.ondataavailable = e => e.data.size && SH.chunks.push(e.data);
    mr.onstop = () => { stream.getTracks().forEach(t => t.stop()); SH.url = URL.createObjectURL(new Blob(SH.chunks, { type: mr.mimeType })); SH.rec = null; setTimeout(finish, 600); };
    const R = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (R) { try { const r = new R(); r.lang = 'en-GB'; r.continuous = true; r.onresult = e => { SH.heard = [...e.results].map(x => x[0].transcript).join(' '); }; r.start(); SH.recog = r; } catch (e) { } }
    mr.start(); render(); setTimeout(() => { if (SH.rec === mr) shStop(); }, 15000);
  });
  function finish() { const A = wds(s.t), ok = lcsMask(A, wds(SH.heard)), sc = SH.heard ? Math.round(ok.filter(Boolean).length / A.length * 100) : null; SH.res = sc == null ? { ok: A.map(() => true), sc: 0, miss: [] } : { ok, sc, miss: A.filter((w, i) => !ok[i]) }; if (sc == null) SH.res = null; s.sc = sc; SH.recog = null; render(); }
}

// ---------- Listen and type ----------
let DC = { set: null, i: 0, done: false, a: '', ok: 0, tot: 0 };
V.dictate = () => {
  if (!DC.set) DC.set = pickSet(5, 8);
  const s = DC.set[DC.i];
  if (!s) return `<div class="pad stack" style="max-width:640px;margin:0 auto;text-align:center"><p class="kicker">Listen and type</p><h1>${DC.ok} of ${DC.tot} words right</h1><p class="muted">Sentences with mistakes were saved in <a href="#mistakes">My mistakes</a>.</p><button class="btn pri" id="dcnew">8 new sentences</button><a class="btn ghost" href="#listen">Back to Listen</a></div>`;
  const A = wds(s.t), B = wds(DC.a), ok = DC.done ? lcsMask(A, B) : null;
  return `<div class="pad stack" style="max-width:640px;margin:0 auto"><div><p class="kicker">Listen · Dictation</p><h1>Listen and <i class="serif" style="color:var(--gold)">type</i></h1><p class="small muted">Sentence ${DC.i + 1} of ${DC.set.length} · ${s.l}. Listen as many times as you like, then type what you hear.</p></div>
  <div style="display:grid;place-items:center;margin:8px 0"><button id="dcplay" aria-label="Play the sentence" style="width:116px;height:116px;border-radius:50%;border:0;cursor:pointer;background:radial-gradient(circle at 35% 30%,#fff7d6,#f7cd76 35%,#b37a12);font-size:42px;box-shadow:0 0 50px rgba(242,184,75,.35)">🔊</button></div>
  <div class="row" style="justify-content:center;gap:8px"><button class="btn ghost" id="dcslow" style="height:40px">🐢 Slow</button></div>
  <textarea id="dcin" rows="3" placeholder="Type the sentence here" ${DC.done ? 'disabled' : ''} autocomplete="off" autocapitalize="off" spellcheck="false">${esc(DC.a)}</textarea>
  ${DC.done ? `<div class="card" style="font-size:18px;line-height:1.6">${A.map((w, i) => ok[i] ? `<span style="color:var(--p2)">${esc(w)}</span>` : `<b style="color:var(--coral2);text-decoration:underline">${esc(w)}</b>`).join(' ')}<p class="small muted" style="margin-top:8px">${ok.filter(Boolean).length} of ${A.length} words right. Red words were missed or misspelled.</p></div><button class="btn pri" id="dcnext">Next sentence →</button>` : `<button class="btn pri" id="dccheck">Check</button>`}</div>`;
};
function bindDictate() {
  const on = (id, f) => { const e = document.getElementById(id); if (e) e.onclick = f; };
  on('dcnew', () => { DC = { set: null, i: 0, done: false, a: '', ok: 0, tot: 0 }; render(); });
  const s = DC.set?.[DC.i]; if (!s) return;
  on('dcplay', () => say(s.t)); on('dcslow', () => say(s.t, 0.65));
  if (!DC.done && !DC.played) { DC.played = true; setTimeout(() => say(s.t), 400); }
  on('dccheck', () => { const a = $('#dcin').value.trim(); if (!a) return toast('Type what you heard first.'); DC.a = a; DC.done = true; const A = wds(s.t), ok = lcsMask(A, wds(a)), n = ok.filter(Boolean).length; DC.ok += n; DC.tot += A.length; if (n < A.length) addMist([{ wrong: a, right: s.t, why: 'Listen and type: ' + A.filter((w, i) => !ok[i]).join(', ') }], 'Listen'); save(); render(); });
  on('dcnext', () => { DC.i++; DC.done = false; DC.a = ''; DC.played = false; if (DC.i >= DC.set.length) log('listen'); render(); });
}

// ---------- Backup file ----------
async function saveBackup() {
  let books = []; try { books = await dbAll('books'); } catch (e) { }
  const data = JSON.stringify({ app: 'kotha', v: 1, at: new Date().toISOString(), state: { ...S, ai: { ...S.ai, keys: {} } }, books });
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type: 'application/json' })); a.download = `kotha-backup-${today()}.json`; document.body.appendChild(a); a.click(); a.remove();
  S.lastBackup = today(); save(); toast('Backup file saved. Keep it somewhere safe.'); render();
}
function loadBackup(file) {
  const fr = new FileReader();
  fr.onload = async () => {
    let j; try { j = JSON.parse(fr.result); } catch (e) { return toast('This is not a Kotha backup file.'); }
    if (j.app !== 'kotha' || !j.state) return toast('This is not a Kotha backup file.');
    if (!confirm(`Load the backup from ${String(j.at).slice(0, 10)}? It replaces the progress on this device.`)) return;
    const keys = S.ai.keys; S = Object.assign({}, DEF, j.state); S.ai = Object.assign({ p: 'gemini', keys: {}, models: {} }, S.ai); S.ai.keys = Object.assign({}, j.state.ai?.keys, keys);
    try { for (const b of j.books || []) await dbPut('books', b); } catch (e) { }
    save(); applyTheme(); toast('Backup loaded.'); go('today');
  };
  fr.readAsText(file);
}

// ---------- Grammar lessons ----------
let GQ = { ans: {}, checked: false };
V.grammar = (arg) => {
  const i = arg === '' || arg == null ? -1 : +arg, g = GRAMMAR[i];
  if (!g) { const done = Object.keys(S.gdone).length; return `<div class="pad stack" style="max-width:760px;margin:0 auto"><div><p class="kicker">Grammar · ${done} of ${GRAMMAR.length} done</p><h1>Short grammar lessons</h1><p class="muted small">5 minutes each, explained in Bangla, with a small quiz. Do one or two a week.</p></div>
   <div class="bar2"><b style="width:${done / GRAMMAR.length * 100}%"></b></div>
   ${LVS.filter(l => GRAMMAR.some(x => x[1] === l)).map(l => `<h3 style="margin-top:8px">${l}</h3>${GRAMMAR.map((x, k) => x[1] !== l ? '' : `<a class="card row" href="#grammar-${k}" style="text-decoration:none;color:inherit;gap:12px;padding:12px 14px"><span class="ball ${S.gdone[k] != null ? 'g' : 'n'}">${S.gdone[k] != null ? ic('check', 18, 3) : k + 1}</span><b style="flex:1">${esc(x[0])}</b><span class="small muted">${S.gdone[k] != null ? S.gdone[k] + '/' + x[4].length : '5 min'}</span></a>`).join('')}`).join('')}</div>`; }
  return `<div class="pad stack" style="max-width:700px;margin:0 auto"><div><p class="kicker">Grammar · Lesson ${i + 1} of ${GRAMMAR.length} · ${g[1]}</p><h1>${esc(g[0])}</h1></div>
  <div class="card"><p class="bn" lang="bn" style="font-size:17px;line-height:1.75">${esc(g[2])}</p></div>
  <div class="card stack" style="gap:8px">${g[3].map(e => `<div class="row"><button class="iconbtn" data-say="${esc(e)}" aria-label="Listen">${ic('sound', 16)}</button><span style="flex:1;font-size:16px">${esc(e)}</span></div>`).join('')}</div>
  <div class="card stack"><p class="kicker" style="color:var(--p2)">Quick quiz</p>${g[4].map((q, k) => `<div><p style="font-weight:700;margin-bottom:6px">${k + 1}. ${esc(q[0])}</p><div class="chips" style="flex-wrap:wrap">${q[1].map((o, m) => { const sel = GQ.ans[k] === m, right = GQ.checked && m === q[2], wrong = GQ.checked && sel && m !== q[2]; return `<button data-q="${k}" data-o="${m}" aria-pressed="${sel}" ${GQ.checked ? 'disabled' : ''} style="${right ? 'background:var(--p2);color:#fff' : wrong ? 'background:var(--coral2);color:#fff' : ''}">${esc(o)}</button>`; }).join('')}</div></div>`).join('')}
   ${GQ.checked ? `<p style="font-weight:800">${g[4].filter((q, k) => GQ.ans[k] === q[2]).length} of ${g[4].length} right</p><div class="row" style="gap:8px"><button class="btn ghost" id="gagain" style="flex:1">Try again</button>${GRAMMAR[i + 1] ? `<a class="btn pri" href="#grammar-${i + 1}" style="flex:1">Next lesson →</a>` : `<a class="btn pri" href="#grammar" style="flex:1">All lessons</a>`}</div>` : `<button class="btn pri" id="gcheck">Check answers</button>`}</div>
  <a class="btn ghost" href="#grammar">All lessons</a></div>`;
};
function bindGrammar(arg) {
  const i = +arg, g = GRAMMAR[i]; main.querySelectorAll('[data-say]').forEach(b => b.onclick = () => say(b.dataset.say));
  if (!g) return;
  if (GQ.i !== i) GQ = { i, ans: {}, checked: false };
  main.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { GQ.ans[+b.dataset.q] = +b.dataset.o; render(); });
  const c = document.getElementById('gcheck'); if (c) c.onclick = () => { if (Object.keys(GQ.ans).length < g[4].length) return toast('Answer every question first.'); GQ.checked = true; const sc = g[4].filter((q, k) => GQ.ans[k] === q[2]).length; S.gdone[i] = Math.max(S.gdone[i] || 0, sc); addMist(g[4].filter((q, k) => GQ.ans[k] !== q[2]).map(q => ({ wrong: q[0].replace('____', q[1][GQ.ans[g[4].indexOf(q)]]), right: q[0].replace('____', q[1][q[2]]), why: g[0] })), 'Grammar'); log('write'); save(); render(); };
  const a = document.getElementById('gagain'); if (a) a.onclick = () => { GQ = { i, ans: {}, checked: false }; render(); };
}

// ---------- Rewards ----------
const daysWith = k => Object.values(S.days).filter(d => d[k]).length;
const BADGES = [
  ['st3', '🔥', '3-day streak', () => streak() >= 3], ['st7', '🔥', '7-day streak', () => streak() >= 7], ['st30', '🔥', '30-day streak', () => streak() >= 30], ['st100', '🔥', '100-day streak', () => streak() >= 100],
  ['w50', '🃏', '50 words', () => Object.keys(S.known).length >= 50], ['w200', '🃏', '200 words', () => Object.keys(S.known).length >= 200], ['w500', '🃏', '500 words', () => Object.keys(S.known).length >= 500], ['w1000', '🃏', '1,000 words', () => Object.keys(S.known).length >= 1000],
  ['r5', '📚', 'Read on 5 days', () => daysWith('read') >= 5], ['r30', '📚', 'Read on 30 days', () => daysWith('read') >= 30],
  ['s10', '🎙', 'Spoke on 10 days', () => daysWith('speak') >= 10], ['l10', '🎧', 'Listened on 10 days', () => Object.values(S.lt).filter(x => x >= 300).length >= 10],
  ['t1', '📝', 'First weekly test', () => S.tests.length >= 1], ['t12', '📝', '12 weekly tests', () => S.tests.length >= 12], ['m1', '🏆', 'First mock test', () => (S.mocks || []).length >= 1],
  ['g5', '📐', '5 grammar lessons', () => Object.keys(S.gdone).length >= 5], ['g30', '📐', 'All grammar lessons', () => Object.keys(S.gdone).length >= GRAMMAR.length],
  ['f10', '✍', 'Fixed 10 mistakes', () => S.mist.filter(m => m.n >= 3).length >= 10],
  ...LVS.slice(1).map((l, k) => ['i' + l, '🏝', l + ' Island', () => LVS.indexOf(S.wlevel) >= k + 1])
];
function checkBadges() {
  const fresh = !S.badges; S.badges = S.badges || {}; const nw = [];
  BADGES.forEach(b => { if (!S.badges[b[0]] && b[3]()) { S.badges[b[0]] = today(); nw.push(b); } });
  if (nw.length) save(); if (!fresh && nw.length) celebrate(nw);
}
function confetti() { return Array.from({ length: 26 }, (_, i) => `<i class="cf" style="left:${(i * 37) % 100}%;background:${['#f2b84b', '#2bb88c', '#e8664a', '#fff'][i % 4]};animation-delay:${(i % 7) * .12}s;transform:rotate(${i * 41}deg)"></i>`).join(''); }
function celebrate(list) {
  const isl = list.filter(b => b[0][0] === 'i').pop(), top = isl || list[0];
  modal(`<div style="position:relative;text-align:center;overflow:hidden;padding:8px 0">${confetti()}<div class="medal">${top[1]}</div><p class="kicker" style="margin-top:10px">${isl ? 'New island reached' : 'New badge'}</p><h2 class="serif" style="font-size:30px;margin-top:4px">${isl ? `Welcome to <i style="color:var(--gold)">${esc(top[2])}</i>` : esc(top[2])}</h2>${list.length > 1 ? `<p class="muted" style="margin-top:6px">Also: ${list.filter(b => b !== top).map(b => b[1] + ' ' + esc(b[2])).join(', ')}</p>` : ''}<button class="btn pri" data-close style="margin-top:16px;width:100%">Keep going</button></div>`);
}
V.badges = () => { const got = BADGES.filter(b => S.badges?.[b[0]]).length; return `<div class="pad stack" style="max-width:760px;margin:0 auto"><div><p class="kicker">Rewards · ${got} of ${BADGES.length}</p><h1>My badges</h1></div>
  <div class="badges">${BADGES.map(b => { const d = S.badges?.[b[0]]; return `<div class="bdg ${d ? '' : 'off'}"><div class="medal sm">${d ? b[1] : '🔒'}</div><b>${esc(b[2])}</b><span class="small muted">${d ? d : 'Not yet'}</span></div>`; }).join('')}</div></div>`; };

// ---------- Monthly mock test ----------
const LETTERS = [
  'You recently stayed at a hotel and left a bag in your room. Write a letter to the hotel manager. Say when you stayed, describe the bag and what was in it, and say how you would like to get it back.',
  'A friend is coming to visit your city for the first time. Write a letter to your friend. Suggest the best time to visit, say what you can do together, and give advice about what to bring.',
  'You bought a phone online, but it does not work properly. Write a letter to the company. Give details of the purchase, explain the problem, and say what you want them to do.',
  'Your neighbours have been making a lot of noise late at night. Write a letter to them. Describe the problem, explain how it affects you, and suggest a solution.',
  'You want to take a short course at a local college. Write a letter to the college. Say which course you are interested in, ask about times and fees, and explain why you want to take it.',
  'Your manager has asked for ideas to make the office a better place to work. Write a letter to your manager. Describe one problem, suggest an improvement, and explain how it would help.',
  'A friend has invited you to their wedding, but you cannot go. Write a letter to your friend. Thank them, explain why you cannot go, and suggest another time to meet.',
  'You saw an advertisement for a part-time job at a library. Write a letter to apply. Say which job you want, describe your experience, and say when you can work.',
  'The bus service in your area has become worse. Write a letter to the local transport office. Describe the problems, explain how they affect people, and suggest what should be done.',
  'You borrowed a book from a friend and damaged it. Write a letter to your friend. Explain what happened, say how you feel, and offer to solve the problem.',
  'You recently attended a training day at work. Write a letter to the organiser. Say what you found useful, mention one problem, and suggest a topic for the next training day.',
  'You are planning a family trip and want to rent a house for a week. Write a letter to the owner. Say when you want to stay, ask about the house, and ask about the price.'
];
const MSTEP = ['Start', 'Listening', 'Reading', 'Writing', 'Speaking', 'Result'], MTIME = [0, 30, 60, 60, 14];
const monthKey = () => today().slice(0, 7), monthNo = () => { const [y, m] = monthKey().split('-'); return (+y) * 12 + (+m); };
function mockSet(mn) { const n = TESTS.length; return { L: [0, 1, 2, 3].map(k => (mn * 4 + k) % n), R: [0, 1, 2].map(k => (mn * 3 + k + 5) % n), letter: mn % LETTERS.length, essay: (mn * 5) % PROMPTS.length, cue: (mn * 7) % CUES.length, p1: Object.keys(PART1)[mn % Object.keys(PART1).length] }; }
function newMock() { return { mk: monthKey(), set: mockSet(monthNo()), step: 0, la: {}, ra: {}, plays: {}, t1: '', t2: '', speech: '', ts: {}, res: null }; }
const mockLeft = M => { const t0 = M.ts[M.step]; if (!t0 || !MTIME[M.step]) return null; return Math.max(0, MTIME[M.step] * 60 - Math.floor((Date.now() - t0) / 1000)); };
let MK = { iv: null, rec: null };
V.mock = () => {
  if (!S.mock) { S.mock = newMock(); save(); }
  const M = S.mock, st = M.step, set = M.set; let body = '';
  const qh = (qs, ans, pre) => qsHTML(qs, ans, pre);
  if (st === 0) { const last = (S.mocks || []).slice(-1)[0]; body = `<div class="card journey"><p class="kicker">Monthly · ${new Date().toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</p><h2 class="serif" style="font-size:30px;margin-top:4px">Full <i style="color:#f7cd76">mock test</i></h2><p style="color:#9dbcb0;margin-top:6px">About 2 hours 45 minutes, timed like the real exam. You can stop and come back; your answers are saved.</p></div>
   ${[['🎧', 'Listening', '30 min', '4 parts'], ['📖', 'Reading', '60 min', '3 passages'], ['✍', 'Writing', '60 min', 'Task 1 letter and Task 2 essay'], ['🎙', 'Speaking', '11–14 min', 'Parts 1, 2 and 3']].map(x => `<div class="card row" style="padding:12px 14px;gap:12px"><span class="ball n" style="font-size:18px">${x[0]}</span><span style="flex:1"><b>${x[1]}</b><br><span class="small muted">${x[3]}</span></span><span class="tag">${x[2]}</span></div>`).join('')}
   ${last ? `<div class="card row between"><div><p class="small muted">Last mock (${esc(last.d)})</p><b class="serif" style="font-size:34px;color:var(--gold)">${last.o != null ? fmt(last.o) : '–'}</b></div><div style="text-align:right"><p class="small muted">Target</p><b class="serif" style="font-size:34px">${fmt(S.target)}</b></div></div>` : ''}
   ${!aiReady() ? `<p class="small" style="background:var(--warm1);padding:10px 12px;border-radius:14px">Writing and speaking are marked by AI. Add your free key in <a href="#settings">Settings</a> first.</p>` : ''}
   <button class="btn pri" id="mknext">${Object.keys(M.ts).length ? 'Continue the test' : 'Start full test'}</button>`; }
  else if (st === 1) body = set.L.map((ti, k) => { const L = TESTS[ti].listening, p = M.plays[k] || 0; return `<div class="card"><p class="kicker">Part ${k + 1} of 4</p><h3 style="margin-top:4px">${esc(L.title)}</h3><button class="btn gold" data-mplay="${k}" style="margin-top:10px;height:44px" ${p >= 2 ? 'disabled' : ''}>${ic('sound', 18)} Play (${2 - p} left)</button></div><div class="card stack" data-sec="l${k}">${qh(L.qs, M.la[k] || {}, 'l' + k + '_')}</div>`; }).join('');
  else if (st === 2) body = set.R.map((ti, k) => { const R = TESTS[ti].reading; return `<div class="card"><p class="kicker">Passage ${k + 1} of 3</p><h2 style="margin-top:4px">${esc(R.title)}</h2><div style="line-height:1.75;margin-top:10px">${R.text.split('\n\n').map(p => `<p style="margin:0 0 12px">${esc(p)}</p>`).join('')}</div></div><div class="card stack" data-sec="r${k}"><p class="small muted">For True / False / Not given questions, choose one. For the others, choose the best answer.</p>${qh(R.qs, M.ra[k] || {}, 'r' + k + '_')}</div>`; }).join('');
  else if (st === 3) { const wc = s => (s.match(/\b[\w'-]+\b/g) || []).length; body = `<div class="card"><p class="kicker">Task 1 · about 20 minutes · at least 150 words</p><p style="font-size:17px;line-height:1.5;margin-top:6px">${esc(LETTERS[set.letter])}</p><p class="small muted" style="margin-top:6px">Begin your letter: Dear …</p></div><b class="small" id="mw1">${wc(M.t1)} words</b><textarea id="mt1" rows="10">${esc(M.t1)}</textarea>
   <div class="card"><p class="kicker">Task 2 · about 40 minutes · at least 250 words</p><p style="font-size:17px;line-height:1.5;margin-top:6px">${esc(PROMPTS[set.essay][1])}</p></div><b class="small" id="mw2">${wc(M.t2)} words</b><textarea id="mt2" rows="14">${esc(M.t2)}</textarea>`; }
  else if (st === 4) { const cue = CUES[set.cue]; body = `<div class="card"><p class="kicker">Part 1 · 4–5 minutes</p><ol style="margin:6px 0 0;padding-left:20px;line-height:1.8">${PART1[set.p1].map(q => `<li>${esc(q)}</li>`).join('')}</ol></div>
   <div class="card" style="background:var(--warm1)"><p class="kicker">Part 2 · 1 minute to plan, 2 minutes to talk</p><b style="font-size:18px;display:block;margin-top:4px">${esc(cue[0])}</b><ul style="margin:6px 0 0;padding-left:20px">${cue[1].map(c => `<li>${esc(c)}</li>`).join('')}</ul></div>
   <div class="card"><p class="kicker">Part 3 · 4–5 minutes</p><ol style="margin:6px 0 0;padding-left:20px;line-height:1.8">${cue[2].map(q => `<li>${esc(q)}</li>`).join('')}</ol></div>
   <div class="card stack"><div class="row between"><b>${MK.rec ? 'Recording… answer every part' : 'Answer all three parts out loud'}</b><button class="btn ${MK.rec ? 'dark' : 'red'}" id="mkrec">${MK.rec ? 'Stop' : 'Start speaking'}</button></div><p class="small muted">Kotha writes down what you say (Chrome works best). Fix missed words in the box, or type.</p><textarea id="mkspeech" rows="8">${esc(M.speech)}</textarea></div>`; }
  else body = mockResult(M);
  const left = mockLeft(M);
  return `<div class="pad stack" style="max-width:820px;margin:0 auto"><div class="row between"><h1>Mock test</h1>${st > 0 && st < 5 ? `<span class="tag" id="mkclock" style="font-size:14px">${left == null ? '' : left ? '⏱ ' + Math.floor(left / 60) + ':' + pad(left % 60) : 'Time is up'}</span>` : ''}</div>
  ${st > 0 && st < 5 ? `<div class="chips">${MSTEP.slice(1, 5).map((s, i) => `<button disabled aria-pressed="${i + 1 === st}" style="opacity:${i + 1 <= st ? 1 : .5}">${i + 1}. ${s}</button>`).join('')}</div>` : ''}
  ${body}
  ${st > 0 && st < 5 ? `<div class="row" style="gap:8px"><button class="btn ghost" id="mkexit">Save and exit</button><button class="btn pri" id="mknext" style="flex:1">${st === 4 ? 'Finish and see my result' : 'Next section →'}</button></div>` : ''}</div>`;
};
function mockScores(M) {
  const tot = (keys, part, ansAll) => { let ok = 0, n = 0; keys.forEach((ti, k) => { const qs = TESTS[ti][part].qs, a = ansAll[k] || {}; const m = markQs(qs, a); ok += m.filter(Boolean).length; n += qs.length; }); return { ok, n }; };
  const L = tot(M.set.L, 'listening', M.la), R = tot(M.set.R, 'reading', M.ra);
  return { L: bandOf(L.ok, L.n), R: bandOf(R.ok, R.n), Lr: L, Rr: R };
}
function mockResult(M) {
  const sc = mockScores(M), ai = M.res;
  const o = ai ? ieltsRound((sc.L + sc.R + ai.W + ai.S) / 4) : null;
  return `<div class="card journey" style="text-align:center"><p class="kicker">Mock test result</p><div class="serif" style="font-size:64px;color:#f7cd76;line-height:1.1">${o != null ? fmt(o) : '–'}</div><p style="color:#9dbcb0">estimated overall band · target ${fmt(S.target)}</p></div>
  <div class="card stack" style="gap:8px">${[['Listening', sc.L, `${sc.Lr.ok} of ${sc.Lr.n} right`], ['Reading', sc.R, `${sc.Rr.ok} of ${sc.Rr.n} right`], ['Writing', ai?.W, 'AI estimate'], ['Speaking', ai?.S, 'AI estimate']].map(([n, v, d]) => `<div class="bar"><span>${n}</span><div class="tr"><i style="width:${(v || 0) / 9 * 100}%"></i></div><b>${v != null ? fmt(v) : '–'}</b></div><p class="small muted" style="margin:-4px 0 4px">${d}</p>`).join('')}</div>
  ${ai ? `${(ai.fixes || []).length ? `<div class="card stack" style="gap:8px"><h3>Mistakes to fix</h3>${ai.fixes.map(x => `<div class="fix"><div><s>${esc(x.wrong)}</s> <ins>${esc(x.right)}</ins></div><div class="small muted">${esc(x.why)}</div></div>`).join('')}</div>` : ''}${(ai.next || []).length ? `<div class="card"><h3>Next month, focus on</h3><ul style="margin:8px 0 0;padding-left:20px;line-height:1.7">${ai.next.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>` : ''}${ai.bn ? `<p class="bn card" lang="bn">${esc(ai.bn)}</p>` : ''}` : `<div id="mkai"><button class="btn pri" id="mkmark" style="width:100%">Mark writing and speaking with AI</button></div>`}
  <p class="small muted">An estimate to guide practice, not an official IELTS score.</p>
  <button class="btn ghost" id="mkreset">Start a new mock test</button>`;
}
function saveMockAnswers() {
  const M = S.mock; if (!M) return;
  main.querySelectorAll('[data-a]').forEach(e => { const m = (e.id || e.name || '').match(/^([lr])(\d+)_/); if (!m) return; const store = m[1] === 'l' ? M.la : M.ra; const k = +m[2]; store[k] = store[k] || {}; store[k][+e.dataset.a] = e.value; });
  const t1 = $('#mt1'), t2 = $('#mt2'), sp = $('#mkspeech'); if (t1) M.t1 = t1.value; if (t2) M.t2 = t2.value; if (sp) M.speech = sp.value; save();
}
function mkStopRec() { try { MK.rec?.stop(); } catch (e) { } MK.rec = null; }
function bindMock() {
  const M = S.mock, on = (id, f) => { const e = document.getElementById(id); if (e) e.onclick = f; };
  clearInterval(MK.iv); if (M.step > 0 && M.step < 5) MK.iv = setInterval(() => { const e = document.getElementById('mkclock'); if (!e) return clearInterval(MK.iv); const l = mockLeft(M); if (l == null) return; e.textContent = l ? '⏱ ' + Math.floor(l / 60) + ':' + pad(l % 60) : 'Time is up'; if (!l && !M.warned?.[M.step]) { M.warned = M.warned || {}; M.warned[M.step] = 1; toast('Time is up for this section.'); save(); } }, 1000);
  main.querySelectorAll('input,textarea,select').forEach(e => e.addEventListener('change', saveMockAnswers));
  main.querySelectorAll('[data-sec] [data-q]').forEach(b => b.onclick = () => { const s = b.closest('[data-sec]').dataset.sec, store = s[0] === 'l' ? M.la : M.ra, k = +s.slice(1); store[k] = store[k] || {}; store[k][+b.dataset.q] = +b.dataset.o; save(); b.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); });
  ['mt1', 'mt2'].forEach((id, k) => { const t = document.getElementById(id); if (t) t.oninput = () => { const w = $('#mw' + (k + 1)); w.textContent = (t.value.match(/\b[\w'-]+\b/g) || []).length + ' words'; }; });
  main.querySelectorAll('[data-mplay]').forEach(b => b.onclick = () => { const k = +b.dataset.mplay; M.plays[k] = (M.plays[k] || 0) + 1; save(); say(TESTS[M.set.L[k]].listening.script, .92); b.disabled = M.plays[k] >= 2; b.innerHTML = `${ic('sound', 18)} Play (${2 - M.plays[k]} left)`; });
  on('mknext', () => { saveMockAnswers(); speechSynthesis?.cancel?.(); mkStopRec(); if (M.step === 4 && (M.t1.length < 50 || M.t2.length < 100 || M.speech.length < 50) && !confirm('Some answers are short or empty. Finish anyway?')) return; M.step++; if (M.step < 5 && !M.ts[M.step]) M.ts[M.step] = Date.now(); if (M.step === 5) finishMock(); save(); render(); scrollTo(0, 0); });
  on('mkexit', () => { saveMockAnswers(); mkStopRec(); speechSynthesis?.cancel?.(); go('today'); });
  on('mkreset', () => { if (!confirm('Start a new mock test? This result stays in your history.')) return; S.mock = newMock(); save(); render(); });
  on('mkmark', markMock);
  on('mkrec', () => { if (MK.rec) { mkStopRec(); render(); return; } const R = window.SpeechRecognition || window.webkitSpeechRecognition; if (!R) return toast('Speech-to-text is not available here. Please type your answers.'); try { const r = new R(); r.lang = 'en-GB'; r.continuous = true; r.onresult = e => { for (let i = e.resultIndex; i < e.results.length; i++) if (e.results[i].isFinal) { M.speech += e.results[i][0].transcript + '. '; const t = $('#mkspeech'); if (t) t.value = M.speech; } save(); }; r.onend = () => { if (MK.rec === r) try { r.start(); } catch (e) { } }; r.start(); MK.rec = r; render(); } catch (e) { toast('Could not start the microphone.'); } });
}
function finishMock() { const M = S.mock, sc = mockScores(M); S.mocks = (S.mocks || []).filter(x => x.mk !== M.mk || x.d !== today()); S.mocks.push({ mk: M.mk, d: today(), L: sc.L, R: sc.R, W: null, S: null, o: null }); log('test'); if (aiReady()) setTimeout(markMock, 300); }
async function markMock() {
  const M = S.mock, o = document.getElementById('mkai'); if (o) o.innerHTML = '<p class="muted">Marking your writing and speaking… this can take a minute.</p>';
  const cue = CUES[M.set.cue];
  try {
    const j = parseJSON(await askAI(`You are an experienced IELTS examiner. The learner is from Bangladesh. Mark this full mock test's Writing and Speaking.\nWriting Task 1 (letter): "${LETTERS[M.set.letter]}"\nAnswer: """${M.t1}"""\nWriting Task 2: "${PROMPTS[M.set.essay][1]}"\nAnswer: """${M.t2}"""\nSpeaking (transcript; you cannot hear pronunciation). Part 1 topic: ${M.set.p1}. Part 2: ${cue[0]}. Part 3: ${cue[2].join(' / ')}.\nTranscript: """${M.speech}"""\nTask 2 counts twice as much as Task 1. Very short or empty answers get low bands. Reply ONLY with JSON: {"W":6.0,"S":6.0,"fixes":[{"wrong":"exact words","right":"correction","why":"short reason"}],"next":["3 short things to practise next month"],"bn":"one short tip in Bangla"}. Give 3 to 6 fixes.`));
    M.res = { W: ieltsRound(+j.W || 0), S: ieltsRound(+j.S || 0), fixes: j.fixes || [], next: j.next || [], bn: j.bn || '' };
    addMist(M.res.fixes, 'Mock'); const sc = mockScores(M), rec = (S.mocks || []).slice(-1)[0];
    if (rec) { rec.W = M.res.W; rec.S = M.res.S; rec.o = ieltsRound((sc.L + sc.R + rec.W + rec.S) / 4); S.scores = S.scores.filter(x => !(x.t === 'mock' && x.mk === M.mk)); S.scores.push({ d: rec.d, L: sc.L, R: sc.R, W: rec.W, S: rec.S, o: rec.o, t: 'mock', mk: M.mk }); S.scores.sort((a, b) => a.d < b.d ? -1 : 1); }
    save(); if (location.hash === '#mock') render();
  } catch (e) { const x = document.getElementById('mkai'); if (x) x.innerHTML = `<p style="color:var(--coral2)">${esc(e.message)}</p><button class="btn pri" id="mkmark">Try again</button>`; const b = document.getElementById('mkmark'); if (b) b.onclick = markMock; }
}

// ---------- More practice tiles (Today) ----------
function moreTiles() {
  const t = [['coach', 'coach', 'AI partner'], ['shadow', 'sound', 'Copy the speaker'], ['dictate', 'write', 'Listen and type'], ['grammar', 'read', 'Grammar'], ['mistakes', 'mistakes', 'My mistakes' + (dueMist().length ? ` · ${dueMist().length}` : '')], ['mock', 'test', 'Monthly mock'], ['test', 'test', 'Weekly test'], ['badges', 'progress', 'Badges']];
  return `<div class="card"><h3>More practice</h3><div class="tiles">${t.map(x => `<a href="#${x[0]}" class="tile">${ic(x[1], 22)}<span>${x[2]}</span></a>`).join('')}</div></div>`;
}

// ---------- 3D look: glossy icons, 5 sections, tabs ----------
const G3DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
${[['gG', '#8ff0c8', '#23a37f', '#06402f'], ['gY', '#fff0c0', '#f2b84b', '#9a5f12'], ['gR', '#ffc4b2', '#e8664a', '#7d2412'], ['gB', '#c2e8ff', '#4aa3d6', '#123c5a'], ['gP', '#e5ccff', '#9b6bd6', '#3a1d5e'], ['gS', '#ffffff', '#cfd8dc', '#5d6b73']].map(([i, a, b, c]) => `<radialGradient id="${i}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="${a}"/><stop offset=".45" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`).join('')}
<linearGradient id="lG3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5fd3a5"/><stop offset="1" stop-color="#0a4f3f"/></linearGradient>
<linearGradient id="lY3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe09a"/><stop offset="1" stop-color="#c7821f"/></linearGradient>
<linearGradient id="sand3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6e2a8"/><stop offset="1" stop-color="#b98a45"/></linearGradient>
<linearGradient id="soil3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5a2b"/><stop offset="1" stop-color="#3b2410"/></linearGradient>
<radialGradient id="shd3"><stop offset="0" stop-color="#000" stop-opacity=".45"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs></svg>`;
document.body.insertAdjacentHTML('afterbegin', G3DEFS);
const SYM = {
  book: '<path d="M-14 -10 q14 -6 14 2 q0 -8 14 -2 v22 q-14 -6 -14 2 q0 -8 -14 -2z" fill="#fff"/><path d="M0 -8 v22" stroke="rgba(0,0,0,.25)" stroke-width="1.5"/>',
  mic: '<rect x="-6" y="-16" width="12" height="21" rx="6" fill="#fff"/><path d="M-11 -2 a11 11 0 0 0 22 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M0 9 v7 M-6 16 h12" stroke="#fff" stroke-width="3" stroke-linecap="round"/>',
  check: '<path d="M-10 0 l7 7 l13 -14" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
  head: '<path d="M-13 6 v-4 a13 13 0 0 1 26 0 v4" fill="none" stroke="#fff" stroke-width="3.5"/><rect x="-16" y="2" width="8" height="13" rx="3" fill="#fff"/><rect x="8" y="2" width="8" height="13" rx="3" fill="#fff"/>',
  pen: '<path d="M-12 12 l3 -10 l15 -15 l7 7 l-15 15z" fill="#fff"/><path d="M-12 12 l3 -10 l7 7z" fill="rgba(0,0,0,.25)"/>',
  star: '<path d="M0 -15 l4.6 9.4 l10.4 1.5 l-7.5 7.3 l1.8 10.3 l-9.3 -4.9 l-9.3 4.9 l1.8 -10.3 l-7.5 -7.3 l10.4 -1.5z" fill="#fff"/>',
  chat: '<path d="M-15 -11 h30 a4 4 0 0 1 4 4 v13 a4 4 0 0 1 -4 4 h-16 l-8 7 v-7 h-6 a4 4 0 0 1 -4 -4 v-13 a4 4 0 0 1 4 -4z" fill="#fff"/><circle cx="-7" cy="-1" r="2.3" fill="rgba(0,0,0,.3)"/><circle cx="0" cy="-1" r="2.3" fill="rgba(0,0,0,.3)"/><circle cx="7" cy="-1" r="2.3" fill="rgba(0,0,0,.3)"/>',
  cal: '<rect x="-14" y="-11" width="28" height="25" rx="5" fill="#fff"/><rect x="-14" y="-11" width="28" height="8" rx="4" fill="rgba(0,0,0,.25)"/><path d="M-8 -15 v6 M8 -15 v6" stroke="#fff" stroke-width="3" stroke-linecap="round"/>',
  save: '<path d="M-13 -13 h21 l5 5 v21 h-26z" fill="#fff"/><rect x="-7" y="-13" width="12" height="8" fill="rgba(0,0,0,.25)"/><rect x="-8" y="2" width="16" height="9" rx="2" fill="rgba(0,0,0,.2)"/>',
  gear: '<circle r="9" fill="none" stroke="#fff" stroke-width="5"/><g stroke="#fff" stroke-width="5" stroke-linecap="round"><path d="M0 -15v3M0 12v3M-15 0h3M12 0h3M-10.6 -10.6l2 2M8.6 8.6l2 2M-10.6 10.6l2 -2M8.6 -8.6l2 -2"/></g>',
  band: '<rect x="-15" y="-6" width="30" height="12" rx="6" fill="#fff" transform="rotate(-35)"/><g fill="rgba(0,0,0,.25)" transform="rotate(-35)"><circle cx="-2" cy="-2" r="1.3"/><circle cx="2" cy="2" r="1.3"/><circle cx="2" cy="-2" r="1.3"/><circle cx="-2" cy="2" r="1.3"/></g>',
  cards: '<rect x="-13" y="-12" width="20" height="26" rx="4" fill="rgba(255,255,255,.55)" transform="rotate(-12)"/><rect x="-7" y="-13" width="20" height="26" rx="4" fill="#fff" transform="rotate(8)"/>',
  repeat: '<path d="M-12 -2 a12 12 0 0 1 21 -7 M12 2 a12 12 0 0 1 -21 7" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/><path d="M9 -15 v7 h-7 M-9 15 v-7 h7" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>',
  type: '<rect x="-16" y="-9" width="32" height="20" rx="4" fill="#fff"/><g fill="rgba(0,0,0,.28)"><rect x="-12" y="-5" width="4" height="4" rx="1"/><rect x="-6" y="-5" width="4" height="4" rx="1"/><rect x="0" y="-5" width="4" height="4" rx="1"/><rect x="6" y="-5" width="4" height="4" rx="1"/><rect x="-9" y="4" width="18" height="3" rx="1.5"/></g>',
  robot: '<rect x="-13" y="-9" width="26" height="20" rx="7" fill="#fff"/><circle cx="-5" cy="1" r="3" fill="#23a37f"/><circle cx="5" cy="1" r="3" fill="#23a37f"/><path d="M0 -9 v-5" stroke="#fff" stroke-width="2.5"/><circle cy="-15" r="2.6" fill="#fff"/>',
  home: '<path d="M-14 0 l14 -13 l14 13 v13 h-28z" fill="#fff"/><rect x="-4" y="4" width="8" height="9" fill="rgba(0,0,0,.25)"/>',
  video: '<rect x="-16" y="-10" width="22" height="20" rx="5" fill="#fff"/><path d="M8 -4 l9 -5 v18 l-9 -5z" fill="#fff"/>',
  trophy: '<path d="M-11 -14 h22 v6 a11 11 0 0 1 -22 0z" fill="#fff"/><path d="M-11 -11 h-5 a5 5 0 0 0 5 8 M11 -11 h5 a5 5 0 0 1 -5 8" fill="none" stroke="#fff" stroke-width="2.5"/><rect x="-3" y="2" width="6" height="7" fill="#fff"/><rect x="-9" y="9" width="18" height="5" rx="2" fill="#fff"/>',
  fire: '<path d="M0 -16 c8 9 13 14 13 21 a13 13 0 0 1 -26 0 c0 -5 3 -9 6 -11 c0 5 2 8 5 8 c-2 -7 0 -13 2 -18z" fill="#fff"/>',
  link: '<path d="M-4 4 l8 -8" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/><rect x="-16" y="-2" width="16" height="10" rx="5" fill="none" stroke="#fff" stroke-width="3.5" transform="rotate(-45 -8 3)"/><rect x="0" y="-8" width="16" height="10" rx="5" fill="none" stroke="#fff" stroke-width="3.5" transform="rotate(-45 8 -3)"/>'
};
const GR3 = { g: ['gG', '#0a4f3f'], y: ['gY', '#8a5410'], r: ['gR', '#6e1f10'], b: ['gB', '#0f3550'], p: ['gP', '#2e1650'], s: ['gS', '#4a565c'] };
function ico3(sym, c = 'g', s = 44, cls = '') { const [g, dk] = GR3[c]; return `<svg class="ico3 ${cls}" aria-hidden="true" width="${s}" height="${Math.round(s * 1.12)}" viewBox="-30 -30 60 67" style="overflow:visible;flex:none"><ellipse cx="0" cy="33" rx="22" ry="4" fill="url(#shd3)"/><rect x="-26" y="-22" width="52" height="52" rx="16" fill="${dk}"/><rect x="-26" y="-27" width="52" height="52" rx="16" fill="url(#${g})"/><path d="M-20 -18 q0 -6 8 -6 h24 q8 0 8 6 q-20 -4 -40 0z" fill="#fff" opacity=".5"/><g transform="translate(0 -1)">${SYM[sym] || ''}</g></svg>`; }
function orb3(sym, c = 'g', s = 44, cls = '') { const [g] = GR3[c]; return `<svg class="ico3 ${cls}" aria-hidden="true" width="${s}" height="${Math.round(s * 1.15)}" viewBox="-30 -30 60 69" style="overflow:visible;flex:none"><ellipse cx="0" cy="35" rx="20" ry="4" fill="url(#shd3)"/><circle r="28" fill="url(#${g})"/><ellipse cx="-9" cy="-14" rx="11" ry="6" fill="#fff" opacity=".55" transform="rotate(-30 -9 -14)"/><g transform="scale(.85)">${SYM[sym] || ''}</g></svg>`; }
function coin3(emoji, on, s = 56) { return `<svg aria-hidden="true" width="${s}" height="${Math.round(s * 1.15)}" viewBox="-30 -30 60 69" style="overflow:visible"><ellipse cx="0" cy="35" rx="20" ry="4" fill="url(#shd3)"/><circle r="28" fill="url(#${on ? 'gY' : 'gS'})"/><circle r="21" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="2"/><ellipse cx="-9" cy="-14" rx="11" ry="6" fill="#fff" opacity=".55" transform="rotate(-30 -9 -14)"/><text y="8" text-anchor="middle" font-size="22">${emoji}</text></svg>`; }
const ring3 = (f, s = 54, txt = '') => `<svg aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 110 110" style="flex:none"><circle cx="55" cy="55" r="46" fill="none" stroke="rgba(127,127,127,.18)" stroke-width="13"/><circle cx="55" cy="55" r="46" fill="none" stroke="url(#lY3)" stroke-width="13" stroke-linecap="round" stroke-dasharray="289" stroke-dashoffset="${289 * (1 - Math.max(0, Math.min(1, f)))}" transform="rotate(-90 55 55)" class="ring3"/>${txt !== '' ? `<text x="55" y="66" text-anchor="middle" font-size="30" font-weight="800" fill="currentColor" font-family="Plus Jakarta Sans">${txt}</text>` : ''}</svg>`;
const SEC = [['today', 'Today', 'home', ['today']], ['learn', 'Learn', 'book', ['words', 'grammar', 'mistakes', 'read', 'book', 'add']], ['speak', 'Speak', 'mic', ['coach', 'speak', 'shadow', 'listen', 'video', 'dictate']], ['tests', 'Tests', 'pen', ['tests', 'test', 'mock', 'write']], ['me', 'Me', 'star', ['me', 'badges', 'progress', 'settings']]];
const SECHOME = { today: 'today', learn: 'words', speak: 'coach', tests: 'tests', me: 'me' };
const TABS = { learn: [['words', 'Words'], ['words-phrases', 'Phrases'], ['grammar', 'Grammar'], ['read', 'Read'], ['mistakes', 'My mistakes']], speak: [['coach', 'AI partner'], ['speak', '1-min video'], ['shadow', 'Copy'], ['listen', 'Listen'], ['dictate', 'Type']], tests: [['tests', 'Overview'], ['test', 'Weekly test'], ['mock', 'Mock test'], ['write', 'Writing']], me: [['me', 'Me'], ['badges', 'Badges'], ['progress', 'Progress'], ['settings', 'Settings']] };
const secOf = r => SEC.find(s => s[3].includes(r)) || SEC[0];
const navIco = (sym, on) => `<svg aria-hidden="true" width="26" height="26" viewBox="-20 -20 40 40">${on ? '<circle r="19" fill="url(#gY)"/><ellipse cx="-6" cy="-10" rx="7" ry="3.5" fill="#fff" opacity=".5"/>' : ''}<g transform="scale(.8)" style="${on ? '' : 'filter:brightness(0) invert(.55)'}">${SYM[sym]}</g></svg>`;
function tabsBar(r, h) {
  const sec = secOf(r)[0], t = TABS[sec]; if (!t) return '';
  const cur = t.find(x => x[0] === h) ? h : (h === 'words' || r !== 'words' ? ({ book: 'read', add: 'read', video: 'listen' }[r] || r) : r);
  return `<div class="tabs3" role="tablist">${t.map(([k, n]) => `<a role="tab" href="#${k}" ${k === cur ? 'aria-current="page"' : ''}>${T(n)}${k === 'mistakes' && dueMist().length ? ` <b class="dot3">${dueMist().length}</b>` : ''}</a>`).join('')}</div>`;
}
// Start my plan: guided one-task-at-a-time run
function planBar(r) {
  if (S.planRun !== today() || r === 'today') return '';
  const st = planSteps(), n = st.filter(x => x[5]).length, nx = st.find(x => !x[5]);
  if (!nx) { S.planRun = ''; save(); return `<a class="planbar3 done" href="#today">🎉 ${T('Plan done for today!')} <b>${T('Back to Today')} ›</b></a>`; }
  return `<a class="planbar3" href="${nx[4]}"><span>${T('Step')} ${n + 1} ${T('of')} ${st.length}</span><b>${nx[2]} ›</b></a>`;
}
// Today: floating island journey of today's plan
function island3(x, y, w, sym, lbl, state, href) {
  const h = w * .42;
  return `<a href="${href}" aria-label="${esc(lbl)}"><g transform="translate(${x} ${y})" class="isl3"><g class="${state === 'now' ? 'fl' : 'fl2'}">
  <path d="M${-w / 2} 0 q${w / 2} ${h * 1.6} ${w} 0 z" fill="url(#soil3)"/><ellipse rx="${w / 2}" ry="${h / 2.4}" fill="url(#sand3)"/><ellipse cy="-3" rx="${w / 2 - 6}" ry="${h / 2.4 - 5}" fill="url(#lG3)"/>
  <circle cx="${w * .3}" cy="${-h * .18}" r="${w * .08}" fill="url(#gG)"/><circle cx="${w * .36}" cy="${-h * .08}" r="${w * .06}" fill="url(#gG)"/><circle cx="${-w * .32}" cy="${-h * .1}" r="${w * .06}" fill="url(#gG)"/>
  ${state === 'now' ? `<circle cy="-34" r="26" fill="none" stroke="#5fd3a5" stroke-width="3" class="pulse3"/>` : ''}
  <g transform="translate(0 -34)">${state === 'done' ? `<circle r="17" fill="url(#gY)"/><ellipse cx="-5" cy="-8" rx="6" ry="3" fill="#fff" opacity=".55"/><g transform="scale(.75)">${SYM.check}</g>`
    : `<circle r="${state === 'now' ? 22 : 16}" fill="url(#${state === 'now' ? 'gG' : 'gS'})"/><ellipse cx="-6" cy="-9" rx="7" ry="3.5" fill="#fff" opacity=".55"/><g transform="scale(${state === 'now' ? .8 : .6})">${SYM[sym]}</g>`}</g></g>
  <g font-family="Plus Jakarta Sans" font-size="11" font-weight="800" text-anchor="middle"><rect x="-44" y="${h / 2 + 4}" width="88" height="20" rx="10" fill="${state === 'now' ? '#e8664a' : 'rgba(0,0,0,.55)'}"/><text y="${h / 2 + 18}" fill="#fff">${esc(lbl)}</text></g></g></a>`;
}
function planIslands() {
  const st = planSteps(), n = st.filter(x => x[5]).length, nx = st.findIndex(x => !x[5]);
  const SY = { words: 'cards', phrase: 'chat', listen: 'head', speak: 'mic', mist: 'band', read: 'book' };
  const pos = [[70, 285], [262, 220], [98, 150], [268, 62], [72, 18]];
  const isl = st.map((x, i) => island3(pos[i][0], pos[i][1], i === nx ? 104 : 90, SY[x[0]] || 'star', x[2], x[5] ? 'done' : i === nx ? 'now' : 'later', x[4]));
  return `<section class="journey3"><div class="row between"><div><p class="kicker">${T('Today')} · ${n} ${T('of')} ${st.length} ${T('done')}</p><div class="serif" style="font-size:22px;margin-top:2px">${nx < 0 ? T('All done. Great work!') : T('Your journey today')}</div></div>${ring3(n / st.length, 50, n + '/' + st.length)}</div>
  <svg class="map3" viewBox="0 -50 350 380" role="group" aria-label="Today's plan">
   <g fill="#bfe9d7"><circle cx="30" cy="40" r="1.5" class="tw"/><circle cx="320" cy="200" r="1.3" class="tw2"/><circle cx="200" cy="20" r="1.2" class="tw"/></g>
   <path d="M70 262 C 170 262, 250 240, 262 196 S 120 165, 98 126 S 230 90, 268 40 S 140 0, 72 -4" fill="none" stroke="rgba(242,184,75,.75)" stroke-width="4" stroke-linecap="round" class="dash3"/>
   ${isl.reverse().join('')}</svg>
  ${nx >= 0 ? `<button class="btn3" id="planrun">▶ ${n ? T('Continue my plan') : T('Start my plan')} · ${T('step')} ${n + 1} ${T('of')} ${st.length}</button>` : `<a class="btn3" href="#coach">✨ ${T('Extra practice: talk to the AI partner')}</a>`}
  <div class="row" style="gap:10px;margin-top:12px"><div style="flex:1"><div class="bar3"><i style="width:${n / st.length * 100}%"></i></div></div><b style="color:var(--gold2)">${n}/${st.length}</b></div>
  <div class="steps3">${st.map((x, i) => `<a href="${x[4]}" class="${x[5] ? 'done' : i === nx ? 'now' : ''}">${x[5] ? orb3('check', 'y', 30) : orb3(SY[x[0]] || 'star', i === nx ? 'g' : 's', 30)}<b>${x[2]}</b><span>${x[3]}</span></a>`).join('')}</div></section>`;
}
// Learn strip (under Words)
function learnStrip() {
  const gd = Object.keys(S.gdone || {}).length, rt = Object.values(S.rt || {}).reduce((a, b) => a + b, 0), hm = `${Math.floor(rt / 3600)}h ${Math.round(rt % 3600 / 60)}m`;
  return `<div class="pad"><div class="strip3">
  <a class="glass3" href="#mistakes">${ico3('band', 'r', 44, 'fl2')}<b>${dueMist().length || S.mist.length} ${T((dueMist().length || S.mist.length) === 1 ? 'mistake' : 'mistakes')}</b><span>${dueMist().length ? T('ready to fix') : T('saved')}</span></a>
  <a class="glass3" href="#grammar">${ring3(gd / GRAMMAR.length, 46, gd)}<b>${T('Grammar')}</b><span>${gd} ${T('of')} ${GRAMMAR.length} ${T('lessons')}</span></a>
  <a class="glass3" href="#read">${ico3('book', 'b', 44, 'fl3')}<b>${hm}</b><span>${T('reading')}</span></a></div></div>`;
}
// Listen: big 6 Minute English player card
function sixHero() {
  const s = S.lt[today()] || 0, goal = S.lgoal * 60;
  return `<div class="pad"><a class="six3 fl" href="#video-c.bbc"><div class="six3a"><div class="six3t">6<br><span>MINUTE ENGLISH</span></div><span class="six3p">▶</span></div><div class="six3b"><b>${T('Play the latest episode')}</b><span>BBC Learning English · B1–B2 · ${Math.floor(s / 60)} ${T('of')} ${S.lgoal} ${T('min today')}</span><i style="width:${Math.min(100, s / goal * 100)}%"></i></div></a></div>`;
}
// Tests overview
V.tests = () => {
  const last = [...S.scores].reverse().find(x => x.o != null), first = S.scores.find(x => x.o != null);
  const nd = new Date(); while (nd.getDay() !== S.testDay) nd.setDate(nd.getDate() + 1);
  const isToday = new Date().getDay() === S.testDay, td = testDone();
  const mk = (S.mocks || []).find(x => x.mk === monthKey()), eom = new Date(); eom.setMonth(eom.getMonth() + 1, 0);
  const lt = S.tests[S.tests.length - 1];
  const cal3 = (d, c) => `<span class="cal3 ${c}"><i>${d.toLocaleDateString('en-GB', { weekday: 'short' }).toUpperCase()}</i><b>${d.getDate()}</b></span>`;
  const cols = { L: ['#4aa3d6', '#1d4f6b'], R: ['#2bb58c', '#0a4f3f'], W: ['#ff8a6e', '#9e3520'], S: ['#b48be6', '#4a2a72'] };
  return `<div class="pad stack" style="max-width:900px;margin:0 auto"><div><p class="kicker">${T('Tests')}</p><h1>${T('Your')} <i class="serif" style="color:var(--gold2)">${T('exam path')}</i></h1></div>
  <div class="glass3 big"><div class="row" style="gap:16px;align-items:center"><div class="gauge3">${ring3(last ? (last.o - 3) / 6 : 0, 124)}<div><b class="serif">${last ? fmt(last.o) : '–'}</b><span>${T('estimated band')}</span></div></div>
   <div style="flex:1"><p class="muted small">${T('Goal')}: ${T('band')} ${fmt(S.target)}</p><p style="margin-top:4px;line-height:1.5">${last ? (first && last !== first ? `${last.o >= first.o ? T('Up') : T('Down')} <b style="color:#5fd3a5">${fmt(Math.abs(last.o - first.o))}</b> ${T('since your first score.')}` : T('Your first band estimate. Keep going!')) : T('Take the weekly test to see your band here.')}</p></div></div>
   ${last ? `<div class="bars3">${['L', 'R', 'W', 'S'].map((k, i) => `<div><b>${fmt(last[k])}</b><i class="grow3" style="height:${Math.max(8, (last[k] - 3) * 18)}px;animation-delay:${i * .12}s;background:linear-gradient(90deg,${cols[k][0]},${cols[k][1]})"></i><span>${k}</span></div>`).join('')}</div>` : ''}</div>
  <div class="strip3 two">
   <a class="glass3 fl2" href="#test">${cal3(isToday && !td ? new Date() : nd, 'r')}<b>${T('Weekly test')}</b><span>${td ? T('Done this week. See result') : isToday ? T('Today · about 45 min') : DAYS[S.testDay] + ' · 5 ' + T('skills')}</span></a>
   <a class="glass3 fl3" href="#mock">${cal3(eom, 'p')}<b>${new Date().toLocaleDateString('en-GB', { month: 'long' })} ${T('mock')}</b><span>${mk ? T('Done. See result') : T('Open till') + ' ' + eom.getDate() + ' · 2h 45m'}</span></a></div>
  ${lt ? `<a class="glass3 row" href="#test" style="gap:12px">${orb3('check', 'g', 40)}<span style="flex:1"><p class="kicker" style="font-size:10px">${T('Last result')}</p><b>${T('Weekly test')}${lt.o != null ? ` · ${T('band')} ${fmt(lt.o)}` : ''}</b><span class="small muted" style="display:block">${new Date(lt.d + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })} · ${T('Listening')} ${fmt(lt.L)} · ${T('Reading')} ${fmt(lt.R)}</span></span><b style="color:var(--gold2)">${T('Review')} ›</b></a>` : ''}
  <a class="glass3 row" href="#write" style="gap:12px">${ico3('pen', 'r', 40)}<span style="flex:1"><b>${T('Writing practice')}</b><span class="small muted" style="display:block">${S.essays.length} ${T('essays checked')}</span></span><b style="color:var(--gold2)">›</b></a>
  <a class="glass3 row" href="#progress" style="gap:12px">${ico3('star', 'y', 40)}<span style="flex:1"><b>${T('Band history')}</b><span class="small muted" style="display:block">${S.scores.length} ${T('scores saved')}</span></span><b style="color:var(--gold2)">›</b></a></div>`;
};
// Me: trophy room
V.me = () => {
  const got = BADGES.filter(b => S.badges?.[b[0]]), st = streak(), ms = [3, 7, 30, 100, 365].find(x => x > st) || 365;
  const wk = []; for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); const v = S.days[dkey(d)] || {}; wk.push([d.toLocaleDateString('en-GB', { weekday: 'short' }), Object.values(v).reduce((a, b) => a + b, 0)]); }
  const mx = Math.max(1, ...wk.map(x => x[1]));
  const rt = Object.values(S.rt || {}).reduce((a, b) => a + b, 0);
  return `<div class="pad stack" style="max-width:900px;margin:0 auto"><div class="row between"><div><p class="kicker">${T('Me')}${S.name ? ' · ' + esc(S.name) : ''}</p><h1>${T('Your')} <i class="serif" style="color:var(--gold2)">${T('trophy room')}</i></h1></div><button class="iconbtn" id="theme" aria-label="Switch light or dark">${S.theme === 'dark' ? '☀' : '☾'}</button></div>
  <div class="trophy3"><div class="ped"></div><svg class="fl" width="120" height="140" viewBox="-40 -48 80 94" aria-hidden="true"><path d="M-26 -40 h52 v12 a26 26 0 0 1 -52 0z" fill="url(#gY)"/><path d="M-26 -34 h-9 a9 9 0 0 0 9 14 M26 -34 h9 a9 9 0 0 1 -9 14" fill="none" stroke="#e0a23a" stroke-width="4"/><rect x="-5" y="-2" width="10" height="16" fill="#c7821f"/><rect x="-18" y="14" width="36" height="10" rx="3" fill="url(#gY)"/><rect x="-22" y="24" width="44" height="10" rx="3" fill="#6b4410"/><ellipse cx="-12" cy="-30" rx="6" ry="10" fill="#fff" opacity=".45"/><path d="M0 -36 l3 6 l7 1 l-5 5 l1 7 l-6 -3 l-6 3 l1 -7 l-5 -5 l7 -1z" fill="#fff6d8"/></svg>
   ${['#f2b84b', '#5fd3a5', '#e8664a', '#b48be6', '#8fd0f5'].map((c, i) => `<i class="cf3" style="left:${12 + i * 19}%;background:${c};animation-delay:-${i * .7}s"></i>`).join('')}</div>
  <div class="strip3">${[[st, 'day streak'], [Object.keys(S.known).length, 'words known'], [`${got.length}/${BADGES.length}`, 'badges'], [`${Math.floor(rt / 3600)}h`, 'reading']].map(([a, b]) => `<div class="glass3"><b style="font-size:20px">${a}</b><span>${T(b)}</span></div>`).join('')}</div>
  <a class="glass3" href="#badges" style="display:block"><div class="row between"><p class="kicker">${T('Badges')} · ${got.length} ${T('of')} ${BADGES.length}</p><b style="color:var(--gold2)">${T('See all')} ›</b></div>
   <div class="medals3">${BADGES.slice(0, 10).map((b, i) => `<span class="${S.badges?.[b[0]] ? 'spin3' : 'off3'}" style="animation-delay:-${i * 1.1}s" title="${esc(b[2])}">${coin3(b[1], !!S.badges?.[b[0]], 52)}</span>`).join('')}</div></a>
  <div class="glass3"><div class="row" style="gap:12px"><div style="flex:1"><p class="kicker" style="font-size:10px">${T('Next badge')} · ${ms}-${T('day streak')}</p><div class="bar3" style="margin-top:8px"><i style="width:${st / ms * 100}%"></i></div></div><b style="color:var(--gold2)">${st}/${ms}</b></div>
   <div class="week3">${wk.map(([d, v], i) => `<div><i class="grow3" style="height:${6 + v / mx * 50}px;animation-delay:${i * .08}s"></i><span>${d}</span></div>`).join('')}</div></div>
  <div class="glass3 row" style="gap:12px">${ico3('save', 'b', 40)}<span style="flex:1"><b>${T('Save my progress')}</b><span class="small muted" style="display:block">${S.lastBackup ? T('Last saved') + ' ' + S.lastBackup : T('Not saved yet')}</span></span><button class="btn ghost" id="mebk" style="height:40px">${T('Save')}</button></div>
  <div class="strip3 two"><a class="glass3 row" href="#progress" style="gap:10px">${ico3('star', 'y', 36)}<b>${T('Progress')}</b></a><a class="glass3 row" href="#settings" style="gap:10px">${ico3('gear', 's', 36)}<b>${T('Settings and AI key')}</b></a></div></div>`;
};
function bindMe() { const t = document.getElementById('theme'); if (t) t.onclick = toggleTheme; const b = document.getElementById('mebk'); if (b) b.onclick = () => saveBackup(); }
function bindTests() { }

// ---------- router ----------
const BIND = { tests: bindTests, me: bindMe, grammar: bindGrammar, mock: bindMock, shadow: bindShadow, dictate: bindDictate, coach: bindCoach, mistakes: bindMistakes, today: bindToday, listen: bindListen, video: bindVideo, test: bindTest, words: bindWords, read: bindRead, add: bindAdd, book: bindBook, speak: bindSpeak, write: bindWrite, progress: bindProgress, settings: bindSettings };
let seq = 0;
async function render() {
  const h = decodeURIComponent(location.hash.slice(1)) || 'today';
  let [r, ...rest] = h.split('-'); const arg = rest.join('-');
  if (!V[r]) r = 'today';
  if (r !== 'book') stopReadTimer();
  if (r !== 'video' && LT.key) stopListen();
  if (r !== 'coach') stopCRec();
  if (r !== 'shadow') shStop();
  if (r !== 'mock') { mkStopRec(); clearInterval(MK.iv); }
  if (r !== 'speak' && (SP.stream || SP.rec)) { try { SP.rec?.stop(); } catch (e) { } camOff(); }
  chrome(r); document.documentElement.lang = S.lang === 'bn' ? 'bn' : 'en';
  checkBadges();
  const my = ++seq; let html = await V[r](arg); if (r === 'listen') html = sixHero() + html;
  if (my !== seq) return;
  main.innerHTML = tabsBar(r, h) + html + (r === 'words' && !arg ? learnStrip() : '') + planBar(r); BIND[r]?.(arg);
}
function go(h) { if (location.hash === '#' + h) render(); else location.hash = h; }
addEventListener('hashchange', () => { render(); scrollTo(0, 0); });
applyTheme(); render();
if ('serviceWorker' in navigator && location.protocol === 'https:') { const had = !!navigator.serviceWorker.controller; navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(r => r.update()).catch(() => { }); let done = false; navigator.serviceWorker.addEventListener('controllerchange', () => { if (had && !done) { done = true; location.reload(); } }); }
}
