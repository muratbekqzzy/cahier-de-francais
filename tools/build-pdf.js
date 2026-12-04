// Builds print.html (the PDF source) from the same unit data as the website.
const fs = require('fs'), vm = require('vm'), path = require('path');
const SRC = '/home/claude/cahier';
global.window = {};
for (const f of ['units-a1.js', 'units-a2.js', 'units-b1.js', 'units-vocab.js', 'verbs.js']) vm.runInThisContext(fs.readFileSync(path.join(SRC, f), 'utf8'), {filename: f});
const UNITS = window.UNITS, VERBS = window.VERBS;
let gn = 0, vn = 0;
UNITS.forEach(u => { u.no = u.lv === 'V' ? 'V' + (++vn) : String(++gn); });
const LV = {A1: 'A1 · Beginner', A2: 'A2 · Elementary', B1: 'B1 · Intermediate', V: 'Vocabulary'};
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const hash = s => { let h = 2166136261; for (const c of s) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const shuffled = (opts, seed) => opts.map((o, i) => [hash(seed + o), o, i]).sort((a, b) => a[0] - b[0]);
const L = 'abcdefgh';
const alt = a => { const p = String(a).split('|'); return esc(p[0]) + (p.length > 1 ? ` <span class="also">(also ${p.slice(1).map(esc).join(', ')})</span>` : ''); };
const fontDir = '/home/claude/build/node_modules/@fontsource';

function task(u, t, ti) {
  const no = `${u.no}.${ti + 1}`;
  const head = `<h4><span class="nr">${no}</span> ${t.q}</h4>`;
  let body = '', key = '';
  if (t.k === 'free') {
    body = `<div class="lines">${'<i></i>'.repeat(7)}</div>`;
    key = t.m ? `<p><b>${no}</b> <span class="model">Model: ${t.m}</span></p>` : '';
    return {html: `<section class="task free">${head}${body}</section>`, key};
  }
  const keys = [];
  body = '<ol class="items">' + t.i.map((it, ii) => {
    if (t.k === 'gap') {
      const parts = it[0].split('___');
      let h = esc(parts[0]);
      for (let j = 1; j < parts.length; j++) {
        const a = it[j] || '', w = Math.max(...a.split('|').map(x => x.length), 3);
        h += `<span class="blank" style="width:${Math.min(w * 0.62 + 1.6, 14)}em"></span>` + esc(parts[j]);
      }
      keys.push(it.slice(1).map(alt).join(' / '));
      return `<li>${h}</li>`;
    }
    if (t.k === 'mc') {
      const sh = shuffled(it[1], it[0]);
      const ci = sh.findIndex(x => x[2] === 0);
      keys.push(`${L[ci]}) ${esc(it[1][0])}`);
      return `<li>${esc(it[0]).split('___').join('<span class="blank sm"></span>')}<span class="opts">${sh.map(([, o], k) => `<span>${L[k]}) ${esc(o)}</span>`).join('')}</span></li>`;
    }
    keys.push(alt(it[1]));
    return `<li><span class="p">${esc(it[0])}</span><span class="wl"></span></li>`;
  }).join('') + '</ol>';
  key = `<p><b>${no}</b> ${keys.map((k, i) => `<span class="k"><em>${i + 1}</em> ${k}</span>`).join('')}</p>`;
  return {html: `<section class="task">${head}${t.bank ? `<div class="bank">${t.bank}</div>` : ''}${body}</section>`, key};
}

const unitsHtml = UNITS.map(u => {
  const ts = u.x.map((t, ti) => task(u, t, ti));
  return `<article class="unit" id="${u.id}"><header class="uh"><span class="un">${u.lv === 'V' ? 'Vocabulary' : 'Unit'} ${esc(u.no)}</span><span class="ul">${LV[u.lv]}</span></header>
  <h2>${esc(u.t)}</h2><p class="sub">${esc(u.s)}</p>
  <div class="rule">${u.e}</div>
  <h3 class="pr">Practice</h3>${ts.map(x => x.html).join('')}
  <aside class="key"><h5>Answer key · ${esc(u.no)}</h5>${ts.map(x => x.key).join('')}</aside></article>`;
}).join('\n');

const toc = ['A1', 'A2', 'B1', 'V'].map(l => `<div class="tocl"><h3>${LV[l]}</h3><ol>${UNITS.filter(u => u.lv === l).map(u => `<li><a href="#${u.id}"><span class="tn">${esc(u.no)}</span>${esc(u.t)}</a></li>`).join('')}</ol></div>`).join('');

const tenses = ['Présent', 'Passé composé', 'Imparfait', 'Futur simple', 'Conditionnel', 'Subjonctif'];
const verbs = VERBS.map(v => `<div class="verb"><h4>${esc(v.v)} <span>${esc(v.en)}</span></h4><table class="vt"><tr>${tenses.map(t => `<th>${t}</th>`).join('')}</tr>${[0, 1, 2, 3, 4, 5].map(pi => `<tr>${v.f.map(c => `<td>${esc(c[pi])}</td>`).join('')}</tr>`).join('')}</table></div>`).join('');

const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Cahier de français</title><style>
@font-face{font-family:Fraunces;font-weight:600;src:url(${fontDir}/fraunces/files/fraunces-latin-600-normal.woff2)}
@font-face{font-family:Fraunces;font-weight:700;src:url(${fontDir}/fraunces/files/fraunces-latin-700-normal.woff2)}
@font-face{font-family:Fraunces;font-weight:600;font-style:italic;src:url(${fontDir}/fraunces/files/fraunces-latin-600-italic.woff2)}
@font-face{font-family:Inter;font-weight:400;src:url(${fontDir}/inter/files/inter-latin-400-normal.woff2)}
@font-face{font-family:Inter;font-weight:400;font-style:italic;src:url(${fontDir}/inter/files/inter-latin-400-italic.woff2)}
@font-face{font-family:Inter;font-weight:500;src:url(${fontDir}/inter/files/inter-latin-500-normal.woff2)}
@font-face{font-family:Inter;font-weight:600;src:url(${fontDir}/inter/files/inter-latin-600-normal.woff2)}
@page{size:A4;margin:16mm 16mm 18mm 22mm}
:root{--ink:#2e241d;--mute:#86715f;--rule:#efe3d6;--rule2:#f7efe7;--margin:#e6ab92;--pen:#99502c;--soft:#fcf7f2;--dot:#e7d9cb}
*{box-sizing:border-box}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{margin:0;color:var(--ink);font:10.5pt/1.5 Inter,sans-serif}
h1,h2,h3,h4,h5{font-family:Fraunces,serif;font-weight:700;letter-spacing:-.01em;line-height:1.15;margin:0}
a{color:inherit;text-decoration:none}
.cover{height:257mm;display:flex;flex-direction:column;justify-content:space-between;page-break-after:always;padding:6mm 0 0 10mm;border-left:1.2pt solid var(--margin);background:radial-gradient(circle,var(--dot) .6pt,transparent .9pt) 0 0/7mm 7mm}
.cover h1{font-size:46pt;line-height:1.02;max-width:12ch;background:#fff;display:inline;box-decoration-break:clone;-webkit-box-decoration-break:clone;padding:0 2mm}
.cover .s{font-size:14pt;color:var(--mute);margin-top:8mm;background:#fff;display:inline-block;padding:1mm 2mm}
.cover .f{font-size:10pt;color:var(--mute);background:#fff;display:inline-block;padding:1mm 2mm}
.front{page-break-after:always}
.front h2{font-size:24pt;margin-bottom:4mm}
.front p,.front li{max-width:150mm}
.toc{columns:2;column-gap:10mm;margin-top:6mm}
.tocl{break-inside:avoid-column;margin-bottom:5mm}
.tocl h3{font-size:12pt;color:var(--pen);margin-bottom:2mm}
.tocl ol{list-style:none;margin:0;padding:0}
.tocl li{font-size:9.5pt;padding:.6mm 0;border-bottom:.4pt solid var(--rule2)}
.tn{display:inline-block;width:9mm;color:var(--pen);font-weight:600;font-variant-numeric:tabular-nums}
.unit{page-break-before:always;position:relative;padding-left:7mm;border-left:.9pt solid var(--margin)}
.uh{display:flex;justify-content:space-between;font-size:8.5pt;color:var(--mute);border-bottom:.5pt solid var(--rule);padding-bottom:1.5mm;margin-bottom:4mm}
.un{color:var(--pen);font-weight:600}
.unit h2{font-size:24pt}
.sub{color:var(--mute);margin:1.5mm 0 4mm}
.rule h3{font-size:12.5pt;margin:4mm 0 1.5mm}
.rule p{margin:1.5mm 0}
.rule ul{margin:1.5mm 0;padding-left:5mm}
.ex{list-style:none;padding:0!important}
.ex i,.tr{color:var(--mute);font-style:normal;font-size:9pt}
.ex i::before{content:"  ";white-space:pre}
.hl{color:var(--pen);font-weight:600}
table.t{border-collapse:collapse;width:100%;font-size:9.5pt;margin:2mm 0;break-inside:avoid}
table.t th,table.t td{text-align:left;padding:1.2mm 2.5mm;border-bottom:.5pt solid var(--rule);vertical-align:top}
table.t th{font-size:8.5pt;color:var(--mute);font-weight:600}
table.t td b{color:var(--pen)}
.warn,.tip{padding:2mm 4mm;margin:3mm 0;background:var(--soft);border-left:1.6pt solid var(--margin);break-inside:avoid}
.tip{border-left-color:var(--pen)}
.warn b:first-child{color:var(--pen)}
.pr{font-size:15pt;margin:7mm 0 2mm;padding-top:4mm;border-top:.6pt dashed var(--margin);break-after:avoid}
.task{margin:3mm 0 4mm}
.task h4{font-family:Inter,sans-serif;font-weight:600;font-size:10.5pt;letter-spacing:0;margin-bottom:1.5mm;break-after:avoid}
.nr{color:var(--pen);margin-right:1mm}
.items{margin:0;padding-left:7mm}
.items li{padding:1.4mm 0;line-height:1.9;break-inside:avoid}
.items li::marker{color:var(--mute);font-size:9pt}
.blank{display:inline-block;border-bottom:.8pt solid #cdb6a3;height:1.1em;vertical-align:-2pt;margin:0 1mm}
.blank.sm{width:9mm}
.opts{display:block;line-height:1.5}
.opts span{display:inline-block;margin-right:6mm;color:#4a3c32}
.p{display:block;line-height:1.4}
.wl{display:block;height:8mm;border-bottom:.8pt solid #cdb6a3}
.lines i{display:block;height:8mm;border-bottom:.6pt solid var(--rule)}
.free{break-inside:avoid}
.key{margin-top:6mm;padding:3mm 4mm;border-top:.6pt dotted #d9c7b8;opacity:.42;font-size:8pt;line-height:1.55;color:#6b5a4c;break-inside:avoid-page}
.key h5{font-family:Inter,sans-serif;font-weight:600;font-size:8pt;letter-spacing:0;margin-bottom:1mm}
.key p{margin:0 0 1.2mm}
.key b{margin-right:1.5mm}
.k{margin-right:2.5mm;white-space:normal}
.k em{font-style:normal;opacity:.7;margin-right:.6mm}
.also{opacity:.8}
.model{font-style:italic}
.apx{page-break-before:always}
.apx h2{font-size:24pt;margin-bottom:2mm}
.verb{break-inside:avoid;margin:4mm 0}
.verb h4{font-size:13pt;margin-bottom:1mm}
.verb h4 span{font-family:Inter,sans-serif;font-weight:400;font-size:9pt;color:var(--mute)}
.vt{border-collapse:collapse;width:100%;font-size:7.6pt}
.vt th{text-align:left;color:var(--mute);font-weight:600;padding:.8mm 1.2mm;border-bottom:.6pt solid var(--rule)}
.vt td{padding:.8mm 1.2mm;border-bottom:.4pt solid var(--rule2)}
</style></head><body>
<section class="cover"><div><h1>Cahier de français</h1><br><div class="s">French grammar and vocabulary practice, A1 to B1</div></div><div class="f">${gn} grammar units · ${vn} vocabulary units · verb tables<br>Answer keys are printed faintly at the end of each unit: cover them, or just don't look.</div></section>
<section class="front"><h2>How to use this notebook</h2>
<ol><li>Read the rule. Say the examples out loud.</li><li>Do the exercises in pencil without looking back at the rule.</li><li>Check yourself with the faint answer key at the end of the unit. Where the key gives "also", either answer is correct.</li><li>Finish with the writing task and compare it with the model.</li><li>Come back a few days later and redo the unit: that is what fixes it in memory.</li></ol>
<p>The interactive version (with automatic checking and progress synced across devices) is online at <b>muratbekqzzy.github.io/cahier-de-francais</b>.</p>
<h2 style="margin-top:8mm">Contents</h2><div class="toc">${toc}<div class="tocl"><h3>Appendix</h3><ol><li><a href="#verbs"><span class="tn">·</span>Verb tables</a></li></ol></div></div></section>
${unitsHtml}
<section class="apx" id="verbs"><h2>Verb tables</h2><p class="sub">The most useful verbs in the six forms this notebook teaches.</p>${verbs}</section>
</body></html>`;
fs.writeFileSync('/home/claude/build/print.html', html);
console.log('print.html written', (html.length / 1024).toFixed(0) + ' KB');
