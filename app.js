{
const UNITS = window.UNITS || [];
const VERBS = window.VERBS || [];
const LV = {A1:'A1 · Beginner', A2:'A2 · Elementary', B1:'B1 · Intermediate', V:'Vocabulary'};
const LVN = {A1:'Everyday basics: being, having, present tense, the building blocks of a sentence.', A2:'Talking about the past and future, pronouns, comparing, linking ideas.', B1:'Hypotheses, the subjunctive, reported speech, nuance and argument.', V:'Themed word banks with practice. Do these alongside the grammar of the same level.'};
let gn = 0, vn = 0;
UNITS.forEach(u => { u.no = u.lv === 'V' ? 'V' + (++vn) : String(++gn); });
const byId = Object.fromEntries(UNITS.map(u => [u.id, u]));

const KEY = 'cahier-fr-v1';
let S = {v:{}, r:{}, t:{}};
try { const raw = JSON.parse(localStorage.getItem(KEY)); if (raw && raw.v && raw.r) S = {v: raw.v, r: raw.r, t: raw.t || {}}; } catch (e) {}
const touch = id => { S.t[id] = Date.now(); };
let saveT = 0;
const saveLocal = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const save = () => { clearTimeout(saveT); saveT = setTimeout(saveLocal, 250); schedulePush(); };
/* merge two progress states: newest entry wins, per answer */
const merge = (a, b) => {
  const out = {v:{}, r:{}, t:{}};
  const keys = new Set([...Object.keys(a.v || {}), ...Object.keys(a.r || {}), ...Object.keys(a.t || {}), ...Object.keys(b.v || {}), ...Object.keys(b.r || {}), ...Object.keys(b.t || {})]);
  keys.forEach(k => {
    const ta = (a.t || {})[k] || 0, tb = (b.t || {})[k] || 0;
    const src = tb > ta ? b : (ta > tb ? a : ((a.v || {})[k] != null || (a.r || {})[k] ? a : b));
    const v = (src.v || {})[k], r = (src.r || {})[k], t = Math.max(ta, tb);
    if (v != null && v !== '') out.v[k] = v;
    if (r) out.r[k] = r;
    if (t) out.t[k] = t;
  });
  return out;
};
window.__cahierMerge = merge;

/* ---- cross-device sync through a private GitHub Gist ---- */
const SK = 'cahier-fr-sync', FILE = 'cahier-progress.json';
let cfg = {};
try { cfg = JSON.parse(localStorage.getItem(SK)) || {}; } catch (e) {}
const saveCfg = () => { try { localStorage.setItem(SK, JSON.stringify(cfg)); } catch (e) {} };
let syncState = cfg.gist ? 'idle' : 'off', lastSync = cfg.last || 0, pushT = 0, dirty = false;
const gh = async (path, opts = {}) => {
  const res = await fetch('https://api.github.com' + path, Object.assign({}, opts, {headers: {Authorization: 'Bearer ' + cfg.token, Accept: 'application/vnd.github+json', 'Content-Type': 'application/json'}}));
  if (!res.ok) { const e = new Error('GitHub answered ' + res.status); e.status = res.status; throw e; }
  return res.json();
};
const payload = () => JSON.stringify({app: 'cahier-de-francais', v: S.v, r: S.r, t: S.t});
const syncBadge = () => {
  const a = document.getElementById('syl'); if (!a) return;
  a.classList.toggle('on', syncState === 'idle' || syncState === 'busy');
  a.textContent = syncState === 'off' ? 'Sync' : syncState === 'busy' ? 'Syncing…' : syncState === 'error' ? 'Sync ⚠' : 'Synced ✓';
  a.title = lastSync ? 'Last synced ' + new Date(lastSync).toLocaleString() : 'Sync your progress across devices';
};
async function pull(quiet) {
  if (!cfg.token || !cfg.gist) return;
  syncState = 'busy'; syncBadge();
  try {
    const g = await gh('/gists/' + cfg.gist);
    const f = g.files && g.files[FILE];
    let text = f ? f.content : '';
    if (f && f.truncated && f.raw_url) text = await (await fetch(f.raw_url)).text();
    if (text) {
      const remote = JSON.parse(text);
      S = merge(S, remote); saveLocal();
      if (JSON.stringify({v: remote.v, r: remote.r, t: remote.t}) !== JSON.stringify(S)) dirty = true;
    }
    syncState = 'idle'; lastSync = Date.now(); cfg.last = lastSync; saveCfg();
    if (!quiet) { const a = document.activeElement; if (!a || !a.matches || !a.matches('input, textarea')) route(); }
    if (dirty) await push();
  } catch (e) { syncState = 'error'; cfg.err = e.message; saveCfg(); }
  syncBadge();
}
async function push(keepalive) {
  if (!cfg.token || !cfg.gist) return;
  clearTimeout(pushT); syncState = 'busy'; syncBadge();
  try {
    const body = JSON.stringify({files: {[FILE]: {content: payload()}}});
    if (keepalive) { fetch('https://api.github.com/gists/' + cfg.gist, {method: 'PATCH', keepalive: true, body, headers: {Authorization: 'Bearer ' + cfg.token, Accept: 'application/vnd.github+json', 'Content-Type': 'application/json'}}); dirty = false; syncState = 'idle'; syncBadge(); return; }
    await gh('/gists/' + cfg.gist, {method: 'PATCH', body});
    dirty = false; syncState = 'idle'; lastSync = Date.now(); cfg.last = lastSync; saveCfg();
  } catch (e) { syncState = 'error'; cfg.err = e.message; saveCfg(); }
  syncBadge();
}
function schedulePush() { if (!cfg.gist) return; dirty = true; clearTimeout(pushT); pushT = setTimeout(() => push(), 4000); }
async function connect(token) {
  cfg = {token: token.trim()};
  const list = await gh('/gists?per_page=100');
  const found = list.find(g => g.files && g.files[FILE]);
  if (found) cfg.gist = found.id;
  else { const g = await gh('/gists', {method: 'POST', body: JSON.stringify({description: 'Cahier de français: progress (synced by the app)', public: false, files: {[FILE]: {content: payload()}}})}); cfg.gist = g.id; }
  saveCfg(); syncState = 'idle';
  await pull(true);
  await push();
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && dirty) push(true); else if (document.visibilityState === 'visible') pull(); });

const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm = s => String(s).toLowerCase().replace(/[’‘`´]/g, "'").replace(/[  ]/g, ' ').replace(/\s+/g, ' ').replace(/\s*'\s*/g, "'").replace(/\s*-\s*/g, '-').replace(/\s+([?!:;,.»])/g, '$1').replace(/«\s+/g, '«').trim().replace(/[.!?]+$/, '').trim();
const bare = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/œ/g, 'oe').replace(/æ/g, 'ae');
const judge = (val, ans) => {
  const v = norm(val); if (!v) return '';
  const alts = String(ans).split('|').map(norm);
  if (alts.includes(v)) return 'ok';
  if (alts.map(bare).includes(bare(v))) return 'near';
  return 'no';
};
const hash = s => { let h = 2166136261; for (const c of s) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };

/* count checkable items in a unit */
const ids = u => {
  const out = [];
  u.x.forEach((t, ti) => {
    if (t.k === 'free') return;
    t.i.forEach((it, ii) => {
      if (t.k === 'gap') { for (let j = 1; j < it.length; j++) out.push(`${u.id}-${ti}-${ii}-${j}`); }
      else out.push(`${u.id}-${ti}-${ii}`);
    });
  });
  return out;
};
const score = u => { const all = ids(u); const ok = all.filter(i => S.r[i] === 'ok').length; const done = all.filter(i => S.r[i]).length; return {ok, done, n: all.length}; };

const main = document.getElementById('main');
const hero = document.getElementById('hero');
const cover = document.getElementById('cover');

function renderHero() {
  let ok = 0, n = 0, started = 0;
  UNITS.forEach(u => { const s = score(u); ok += s.ok; n += s.n; if (s.done) started++; });
  const rows = ['A1','A2','B1','V'].map(l => `<div class="row"><div class="lv">${l === 'V' ? 'Voc' : l}</div><div class="cells">${UNITS.filter(u => u.lv === l).map(u => { const s = score(u); const f = s.n ? s.ok / s.n : 0; return `<a class="cell ${f > .55 ? 'f' : f > 0 ? 'p' : ''}" href="#${u.id}" title="${esc(u.no + '. ' + u.t)}"><i style="height:${Math.round(f * 100)}%"></i><span>${esc(u.no)}</span></a>`; }).join('')}</div></div>`).join('');
  hero.innerHTML = `<div class="hero"><div><h1>French grammar and vocabulary, A1 to B1</h1><p class="lede">${gn} grammar units and ${vn} vocabulary units. Each unit has a rule on one page and practice on the other: fill the gaps, choose, rewrite, then write freely. Your answers are saved as you go; turn on <a href="#sync">Sync</a> to carry them across your devices.</p><div class="stat"><div><b>${started}</b><span>units started</span></div><div><b>${ok}</b><span>of ${n} answers correct</span></div><div><b>${n ? Math.round(ok / n * 100) : 0}%</b><span>of the notebook</span></div></div></div><div class="map" aria-label="Unit map">${rows}</div></div>`;
}

function renderContents() {
  cover.hidden = false; renderHero();
  main.innerHTML = ['A1','A2','B1','V'].map(l => `<section class="sec wrap" id="lvl-${l}"><h2>${LV[l]}</h2><p class="note">${LVN[l]}</p><div class="grid">${UNITS.filter(u => u.lv === l).map(u => { const s = score(u); const f = s.n ? Math.round(s.ok / s.n * 100) : 0; return `<a class="card" href="#${u.id}"><span class="n">${esc(u.no)}</span><span><b>${esc(u.t)}</b><small>${esc(u.s)}</small></span><span class="meter"><i style="width:${f}%"></i></span><span class="pc">${s.done ? `${s.ok}/${s.n} correct` : `${s.n} questions`}</span></a>`; }).join('')}</div></section>`).join('') + `<footer class="wrap">Levels follow the Common European Framework (CEFR). Rules are written for learners; where French allows more than one answer, the checker accepts the common alternatives.</footer>`;
}

function shuffled(opts, seed) { return opts.map((o, i) => [hash(seed + o), o, i]).sort((a, b) => a[0] - b[0]); }

function renderTask(u, t, ti) {
  const no = `${u.no}.${ti + 1}`;
  const head = `<h3><span class="nr">${no}</span>${t.q}</h3>${t.bank ? `<div class="bank">${t.bank}</div>` : ''}`;
  if (t.k === 'free') {
    const id = `${u.id}-${ti}-free`;
    return `<div class="task" data-t="${ti}">${head}<textarea class="free" id="${id}" data-id="${id}" aria-label="Your writing" spellcheck="false">${esc(S.v[id] || '')}</textarea>${t.m ? `<details class="model"><summary>See a model answer</summary><p>${t.m}</p></details>` : ''}</div>`;
  }
  const items = t.i.map((it, ii) => {
    const base = `${u.id}-${ti}-${ii}`;
    if (t.k === 'gap') {
      const parts = it[0].split('___');
      let h = esc(parts[0]);
      for (let j = 1; j < parts.length; j++) {
        const id = `${base}-${j}`, a = it[j] || '', w = Math.max(...a.split('|').map(x => x.length), 3) + 2;
        h += `<input class="g ${S.r[id] || ''}" id="${id}" data-id="${id}" data-a="${esc(a)}" style="width:${Math.min(w, 26)}ch" value="${esc(S.v[id] || '')}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Gap ${j}"><span class="hint">accents?</span><span class="key">${esc(a.split('|')[0])}</span>` + esc(parts[j]);
      }
      return `<li>${h}</li>`;
    }
    if (t.k === 'mc') {
      const id = base, chosen = S.v[id], res = S.r[id];
      const q = esc(it[0]).split('___').join('<span class="gapline"></span>');
      const opts = shuffled(it[1], it[0]).map(([, o, i]) => `<button type="button" class="opt ${chosen === o ? 'sel ' + (res || '') : ''}" data-id="${id}" data-o="${esc(o)}" data-c="${i === 0 ? 1 : 0}">${esc(o)}</button>`).join('');
      return `<li>${q}<div class="opts">${opts}</div><span class="key">${esc(it[1][0])}</span></li>`;
    }
    /* tr: rewrite / translate / correct */
    const id = base;
    return `<li><span class="p">${esc(it[0])}</span><input class="g w ${S.r[id] || ''}" id="${id}" data-id="${id}" data-a="${esc(it[1])}" value="${esc(S.v[id] || '')}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Your answer"><span class="hint">Nearly: check the accents.</span><span class="key">${esc(it[1].split('|')[0])}</span></li>`;
  }).join('');
  return `<div class="task" data-t="${ti}">${head}<ol class="items">${items}</ol><div class="acts">${t.k === 'mc' ? '' : '<button type="button" class="btn pri chk">Check</button>'}<button type="button" class="btn show">Show answers</button><button type="button" class="btn clr">Clear</button><span class="sc"></span></div></div>`;
}

function renderUnit(u) {
  cover.hidden = true;
  const i = UNITS.indexOf(u), prev = UNITS[i - 1], next = UNITS[i + 1];
  main.innerHTML = `<div class="bar"><div class="wrap"><a class="btn" href="#lvl-${u.lv}">← Contents</a><span class="where"><span class="lvn">${LV[u.lv]} · </span><b>Unit ${esc(u.no)}</b></span>${prev ? `<a class="btn" href="#${prev.id}" aria-label="Previous unit">‹ ${esc(prev.no)}</a>` : ''}${next ? `<a class="btn" href="#${next.id}" aria-label="Next unit">${esc(next.no)} ›</a>` : ''}</div></div>
  <div class="wrap spread"><article class="page expl"><h1>${esc(u.t)}</h1><p class="sub">${esc(u.s)}</p>${u.e}</article>
  <section class="page work" aria-label="Exercises"><h2 style="font-size:26px;margin-bottom:6px">Practice</h2><p class="sub" style="margin-top:0">Type in the gaps, then press Check. Green is right, amber means only the accents are off, red means try again.</p>${u.x.map((t, ti) => renderTask(u, t, ti)).join('')}</section></div>
  <div class="wrap pn">${prev ? `<a class="btn" href="#${prev.id}">‹ ${esc(prev.no)}. ${esc(prev.t)}</a>` : '<span></span>'}${next ? `<a class="btn pri" href="#${next.id}">${esc(next.no)}. ${esc(next.t)} ›</a>` : `<a class="btn pri" href="#contents">Back to contents</a>`}</div>`;
  main.querySelectorAll('.task').forEach(el => tally(el));
  window.scrollTo(0, 0);
}

function renderVerbs() {
  cover.hidden = true;
  const tenses = ['Présent','Passé composé','Imparfait','Futur simple','Conditionnel','Subjonctif'];
  const pr = ['je','tu','il/elle/on','nous','vous','ils/elles'];
  main.innerHTML = `<div class="bar"><div class="wrap"><a class="btn" href="#contents">← Contents</a><span class="where"><b>Verb tables</b></span></div></div><div class="wrap" style="padding-top:24px"><div class="page"><h1>Verb tables</h1><p class="sub">The verbs you will use most, in the six forms this notebook teaches. Subjunctive forms are shown after <i>que</i>. Scroll sideways on a phone.</p>${VERBS.map(v => `<div class="verb"><h3>${esc(v.v)}</h3><span class="tr">${esc(v.en)}</span><div class="tw"><table class="t"><thead><tr>${tenses.map(t => `<th>${t}</th>`).join('')}</tr></thead><tbody>${pr.map((p, pi) => `<tr>${v.f.map(col => `<td>${esc(col[pi])}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>`).join('')}</div></div><div class="wrap pn" style="padding-top:20px"><a class="btn pri" href="#contents">Back to contents</a></div>`;
  window.scrollTo(0, 0);
}

function renderGuide() {
  cover.hidden = true;
  main.innerHTML = `<div class="bar"><div class="wrap"><a class="btn" href="#contents">← Contents</a><span class="where"><b>How to use this notebook</b></span></div></div><div class="wrap" style="padding-top:24px"><div class="page guide"><h1>How to use this notebook</h1><p class="sub">Like a grammar-in-use book: you don't have to go in order. Pick the unit you need.</p>
  <h3>A good routine (20–30 minutes)</h3><ol><li>Read the rule page. Say the examples out loud.</li><li>Do the exercises without looking back. Press <b>Check</b>.</li><li>Red answers: reread the rule, fix them, check again. Amber means the word is right but an accent is wrong.</li><li>Finish with the free-writing task. Compare with the model, then read your text aloud.</li><li>Come back to the unit a few days later and press <b>Clear</b>: redoing it is the real consolidation.</li></ol>
  <h3>Typing accents</h3><p>When you are in a gap, a row of accent keys appears at the bottom of the screen. ⇧ gives capitals (É, À, Ç). On a phone you can also hold a letter down on your keyboard.</p>
  <h3>Where to start</h3><ul><li>Already confident with <i>être, avoir</i> and the present tense? Start with A2, Unit ${UNITS.find(u => u.lv === 'A2')?.no || ''}.</li><li>Comfortable with the passé composé and imparfait? Do the A2 pronoun units, then B1.</li><li>Every unit's map square fills with ink as your correct answers add up, so gaps in your knowledge are easy to see.</li></ul>
  <h3>Sync and print</h3><p>Use <a href="#sync">Sync</a> to keep the same progress on your phone and laptop. The <a href="https://muratbekqzzy.github.io/cahier-de-francais/cahier-de-francais.pdf" target="_blank" rel="noopener">PDF version</a> has every unit with a faint answer key at the end of each one, for working on paper.</p>
  <h3>Marking</h3><p>The checker ignores capital letters, extra spaces and final punctuation, and accepts common alternatives. In writing tasks there is no single answer: use the model answer as a guide.</p></div></div><div class="wrap pn" style="padding-top:20px"><a class="btn pri" href="#contents">Go to contents</a></div>`;
  window.scrollTo(0, 0);
}

function renderSync() {
  cover.hidden = true;
  const on = !!cfg.gist;
  main.innerHTML = `<div class="bar"><div class="wrap"><a class="btn" href="#contents">← Contents</a><span class="where"><b>Sync across devices</b></span></div></div><div class="wrap" style="padding-top:24px"><div class="page sync"><h1>Sync across devices</h1><p class="sub">Your answers are kept in a private GitHub Gist on your own account. Connect once on each device (laptop, phone, tablet) with the same token and they stay in step.</p>
  ${on ? `<p class="msg ok">Connected. ${lastSync ? 'Last synced ' + esc(new Date(lastSync).toLocaleString()) + '.' : ''}</p><div class="row"><button type="button" class="btn pri" id="snow">Sync now</button><button type="button" class="btn" id="soff">Disconnect this device</button></div>${syncState === 'error' ? `<p class="msg no">Last attempt failed (${esc(cfg.err || '')}). If the token expired, disconnect and connect again with a new one.</p>` : ''}`
  : `<h3>1. Create a token</h3><p>Open <a href="https://github.com/settings/tokens/new?scopes=gist&description=Cahier%20de%20fran%C3%A7ais%20sync" target="_blank" rel="noopener">GitHub → new token (gist only)</a>. Tick only <b>gist</b>, choose an expiry (e.g. 1 year), press <b>Generate token</b> and copy it. Keep it somewhere safe (a password manager) so you can paste it on your other devices.</p>
  <h3>2. Paste it here</h3><input class="tk" id="tk" type="password" autocomplete="off" placeholder="ghp_…" aria-label="GitHub token"><div class="row"><button type="button" class="btn pri" id="son">Connect</button></div>`}
  <p class="msg" id="smsg"></p>
  <p class="tr">The token only allows access to gists, is stored only in this browser, and is sent only to GitHub. Progress syncs a few seconds after each answer and whenever you come back to the page.</p>
  <h3>Backup code (works without GitHub)</h3><p>Copy this code to keep a backup, or paste a code from another device and press Restore. Restoring merges: the newest answer wins.</p>
  <textarea id="bk" aria-label="Backup code" spellcheck="false"></textarea><div class="row"><button type="button" class="btn" id="bcopy">Copy my code</button><button type="button" class="btn" id="brest">Restore from pasted code</button></div><p class="msg" id="bmsg"></p></div></div>`;
  const bk = document.getElementById('bk'), msg = (id, t, c) => { const m = document.getElementById(id); m.textContent = t; m.className = 'msg ' + (c || ''); };
  const code = () => btoa(unescape(encodeURIComponent(payload())));
  bk.value = code();
  document.getElementById('bcopy').onclick = async () => { bk.value = code(); bk.select(); try { await navigator.clipboard.writeText(bk.value); msg('bmsg', 'Copied.', 'ok'); } catch (e) { msg('bmsg', 'Selected: copy it with your keyboard or long-press.'); } };
  document.getElementById('brest').onclick = () => { try { const d = JSON.parse(decodeURIComponent(escape(atob(bk.value.trim())))); if (!d.v) throw 0; S = merge(S, d); saveLocal(); schedulePush(); msg('bmsg', 'Restored and merged.', 'ok'); } catch (e) { msg('bmsg', 'That code could not be read. Paste the whole code.', 'no'); } };
  const son = document.getElementById('son');
  if (son) son.onclick = async () => { const t = document.getElementById('tk').value; if (!t.trim()) return msg('smsg', 'Paste your token first.', 'no'); msg('smsg', 'Connecting…'); try { await connect(t); renderSync(); msg('smsg', 'Connected and synced.', 'ok'); } catch (e) { cfg = {}; saveCfg(); syncState = 'off'; syncBadge(); msg('smsg', e.status === 401 ? 'GitHub rejected the token. Check you copied all of it.' : 'Could not reach GitHub (' + e.message + '). Sync works on the GitHub Pages version of this notebook; in other previews, use the backup code below.', 'no'); } };
  const snow = document.getElementById('snow');
  if (snow) snow.onclick = async () => { msg('smsg', 'Syncing…'); await pull(true); await push(); renderSync(); };
  const soff = document.getElementById('soff');
  if (soff) soff.onclick = () => { cfg = {}; saveCfg(); syncState = 'off'; syncBadge(); renderSync(); msg('smsg', 'Disconnected. Your answers stay on this device.'); };
  window.scrollTo(0, 0);
}

function tally(el) {
  const res = [...el.querySelectorAll('[data-id]')].filter(x => !x.classList.contains('free')).map(x => x.dataset.id);
  const uniq = [...new Set(res)];
  const n = uniq.length; if (!n) return;
  const ok = uniq.filter(i => S.r[i] === 'ok').length, done = uniq.filter(i => S.r[i]).length;
  el.querySelector('.sc').innerHTML = done ? `<b>${ok}/${n}</b> correct` : '';
}

function check(task) {
  task.querySelectorAll('input.g').forEach(inp => {
    const r = judge(inp.value, inp.dataset.a);
    inp.classList.remove('ok', 'no', 'near');
    if (r) inp.classList.add(r);
    if (r) S.r[inp.dataset.id] = r; else delete S.r[inp.dataset.id];
    touch(inp.dataset.id);
  });
  save(); tally(task);
}

function route() {
  const h = decodeURIComponent(location.hash.slice(1));
  document.querySelectorAll('#nav a').forEach(a => a.removeAttribute('aria-current'));
  if (byId[h]) return renderUnit(byId[h]);
  if (h === 'verbs') { document.querySelector('#nav a[href="#verbs"]').setAttribute('aria-current', 'page'); return renderVerbs(); }
  if (h === 'sync') { document.getElementById('syl').setAttribute('aria-current', 'page'); return renderSync(); }
  if (h === 'guide') { document.querySelector('#nav a[href="#guide"]').setAttribute('aria-current', 'page'); return renderGuide(); }
  document.querySelector('#nav a[href="#contents"]').setAttribute('aria-current', 'page');
  renderContents();
  if (h.startsWith('lvl-')) { const el = document.getElementById(h); if (el) el.scrollIntoView(); }
}

document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const task = b.closest('.task');
  if (b.classList.contains('opt')) {
    const id = b.dataset.id, li = b.closest('li');
    li.querySelectorAll('.opt').forEach(o => o.classList.remove('sel', 'ok', 'no'));
    const r = b.dataset.c === '1' ? 'ok' : 'no';
    b.classList.add('sel', r);
    S.v[id] = b.dataset.o; S.r[id] = r; touch(id); save(); tally(task); return;
  }
  if (b.classList.contains('chk')) return check(task);
  if (b.classList.contains('show')) { task.classList.toggle('reveal'); b.textContent = task.classList.contains('reveal') ? 'Hide answers' : 'Show answers'; return; }
  if (b.classList.contains('clr')) {
    task.querySelectorAll('[data-id]').forEach(x => { delete S.v[x.dataset.id]; delete S.r[x.dataset.id]; touch(x.dataset.id); if (x.tagName === 'INPUT') { x.value = ''; x.classList.remove('ok', 'no', 'near'); } else x.classList.remove('sel', 'ok', 'no'); });
    task.classList.remove('reveal'); const sb = task.querySelector('.show'); if (sb) sb.textContent = 'Show answers';
    save(); tally(task);
  }
});

document.addEventListener('input', e => {
  const x = e.target; if (!x.dataset || !x.dataset.id) return;
  S.v[x.dataset.id] = x.value; touch(x.dataset.id);
  if (x.tagName === 'INPUT' && S.r[x.dataset.id]) { delete S.r[x.dataset.id]; x.classList.remove('ok', 'no', 'near'); }
  save();
});

document.addEventListener('keydown', e => {
  const x = e.target; if (e.key !== 'Enter' || !x.matches || !x.matches('input.g')) return;
  e.preventDefault();
  const task = x.closest('.task'), all = [...task.querySelectorAll('input.g')], i = all.indexOf(x);
  if (i < all.length - 1) all[i + 1].focus(); else check(task);
});

/* accent keyboard */
const acc = document.getElementById('acc');
const LOW = ['à','â','ç','é','è','ê','ë','î','ï','ô','û','ù','œ'];
let caps = false;
const drawAcc = () => { acc.innerHTML = `<button type="button" data-k="caps" aria-pressed="${caps}" aria-label="Capitals">⇧</button>` + LOW.map(c => { const k = caps ? c.toUpperCase() : c; return `<button type="button" data-k="${k}">${k}</button>`; }).join(''); };
drawAcc();
acc.addEventListener('pointerdown', e => e.preventDefault());
acc.addEventListener('mousedown', e => e.preventDefault());
acc.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.k === 'caps') { caps = !caps; drawAcc(); return; }
  const el = document.activeElement; if (!el || !(el.tagName === 'INPUT' || el.tagName === 'TEXTAREA')) return;
  const s = el.selectionStart ?? el.value.length, en = el.selectionEnd ?? el.value.length;
  el.setRangeText(b.dataset.k, s, en, 'end');
  el.dispatchEvent(new Event('input', {bubbles: true}));
  if (caps) { caps = false; drawAcc(); }
});
let hideT = 0;
document.addEventListener('focusin', e => { if (e.target.matches && e.target.matches('input.g, textarea.free')) { clearTimeout(hideT); acc.classList.add('on'); } });
document.addEventListener('focusout', () => { hideT = setTimeout(() => { const a = document.activeElement; if (!a || !a.matches || !a.matches('input.g, textarea.free')) acc.classList.remove('on'); }, 120); });

window.addEventListener('hashchange', route);
route();
syncBadge();
if (cfg.gist) pull();
}
