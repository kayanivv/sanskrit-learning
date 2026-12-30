/* node test.js — checks the engines, the data and every question. */
global.window = global;
const assert = require('assert');
const SK = require('./js/keyboard.js');
const GR = require('./js/grammar.js');
const basic = GR.STEMS.length;
require('./js/forms.js');
require('./js/lessons-a.js'); require('./js/lessons-b.js'); require('./js/lessons-c.js'); require('./js/visarga.js'); require('./js/samasa.js'); require('./js/drills.js');
let n = 0;
/* an unfinished stop is stored as JSON, so it may hold only plain data */
const plain = (x, inArr) => x === null || ['string', 'number', 'boolean'].includes(typeof x) || (x === undefined && !inArr) || (Array.isArray(x) ? x.every(y => plain(y, 1)) : typeof x === 'object' && Object.getPrototypeOf(x) === Object.prototype && Object.values(x).every(y => plain(y)));
const eq = (a, b) => { assert.deepStrictEqual(a, b); n++; };

for (const [latin, dev] of [['raamaH', 'रामः'], ['vaak', 'वाक्'], ['saMskRtam', 'संस्कृतम्'], ['aiH', 'ऐः'], ['kShetra', 'क्षेत्र'], ['bhavati', 'भवति'], ['shivaaya', 'शिवाय'], ["ko'pi", 'कोऽपि'], ['jJaana', 'ज्ञान'], ['gacchati', 'गच्छति'], ['gachchhati', 'गच्छति'], ['chhatra', 'छत्र'], ['chaatraH', 'छात्रः']]) eq(SK.translit(latin), dev);

eq(GR.findPratyahara('इ', 'क्'), ['इ', 'उ', 'ऋ', 'ऌ']);
eq(GR.findPratyahara('य', 'ण्'), ['य', 'व', 'र', 'ल']);
eq(GR.findPratyahara('अ', 'च्').length, 9);
eq(GR.findPratyahara('झ', 'ष्'), ['झ', 'भ', 'घ', 'ढ', 'ध']);
eq(GR.findPratyahara('ह', 'ल्').length, 33);

const s = (a, b, p) => GR.sandhi(a, b, p).result;
[[['इति', 'आदि'], 'इत्यादि'], [['सु', 'आगतम्'], 'स्वागतम्'], [['पितृ', 'आज्ञा'], 'पित्राज्ञा'], [['ने', 'अनम्', false], 'नयनम्'], [['पौ', 'अकः', false], 'पावकः'], [['गण', 'ईशः'], 'गणेशः'], [['सूर्य', 'उदयः'], 'सूर्योदयः'], [['महा', 'ऋषिः'], 'महर्षिः'], [['वसन्त', 'ऋतुः'], 'वसन्तर्तुः'], [['एक', 'एकम्'], 'एकैकम्'], [['महा', 'औषधिः'], 'महौषधिः'], [['विद्या', 'आलयः'], 'विद्यालयः'], [['कवि', 'इन्द्रः'], 'कवीन्द्रः'], [['हरे', 'अव'], 'हरेऽव'], [['को', 'अपि'], 'कोऽपि'], [['प्रति', 'एकम्'], 'प्रत्येकम्']].forEach(([a, out]) => eq(s(...a), out));

const path = GR.DHATU[0];
eq(GR.conjugate(path, 'lat')[2], ['पठामि', 'पठावः', 'पठामः']);
eq(GR.conjugate(path, 'lan')[0], ['अपठत्', 'अपठताम्', 'अपठन्']);
eq(GR.conjugate(path, 'vlin')[0], ['पठेत्', 'पठेताम्', 'पठेयुः']);
GR.STEMS.forEach(st => st.t.forEach(r => eq(r.length, 3)));
GR.KRT.forEach(r => eq(r.length, GR.KRT_COLS.length + 1));

assert(GR.STEMS.length > basic);
GR.DHATU.forEach(d => Object.keys(GR.LAKARA).forEach(l => { const t = GR.conjugate(d, l); if (d.forms || !d.atm) { eq(t.flat().length, 9); assert(t.flat().every(Boolean), d.sa + l); } }));
assert.strictEqual(new Set(GR.STEMS.map(s => s.id)).size, GR.STEMS.length); assert.strictEqual(new Set(GR.DHATU.map(s => s.id)).size, GR.DHATU.length);
require('./js/data-play.js'); const PLAY = require('./js/play.js');
/* built verb derivations must end in the same forms as the reference tables */
PLAY.VERBS.forEach(v => { const t = GR.conjugate(GR.DHATU.find(d => d.id === v.id), 'lat').flat(); v.forms.forEach((f, i) => eq(f.f, t[i].split('/')[0])); });
/* every sūtra cited in a derivation has an explanation */
[...PLAY.VERBS, ...PLAY.NOUNS].forEach(w => w.forms.forEach(f => f.steps.forEach(s => s[1].forEach(x => assert(window.PD.sutras[x], 'no sutra ' + x)))));
Object.values(PLAY.SUTRA_NUM).forEach(x => assert(window.PD.sutras[x], x));
PLAY.PAIRS.forEach(r => assert(r.result && PLAY.SUTRA_NUM[r.sutra], r.a + r.b));
Object.values(PLAY.LADDERS).forEach(L => (L.words || [null]).forEach(w => L.levels.forEach(l => { if (l.watch) return; for (let k = 0; k < 30; k++) { const q = l.make(w); assert(q.length >= 3 && q.every(x => typeof x === 'function'), l.name + (w && w.w)); } n++; })));
for (let k = 0; k < 2000; k++) { const s = PLAY.sentence(1 + k % 5); assert(s.right.every(Boolean) && s.extra.every(x => x && !s.right.includes(x)) && !/undefined/.test(s.en), JSON.stringify(s)); }
n++;
/* journey: every stop builds, is well formed, and cites real sūtras */
global.localStorage = { getItem: () => null, setItem() {} };
require('./js/data-quest.js'); require('./js/data-hal.js'); require('./js/data-visarga.js'); require('./js/data-samasa.js'); const ACTS = require('./js/acts.js'); require('./js/fate.js'); require('./js/trail.js'); const J = require('./js/journey.js'), ARC = require('./js/arcade.js');
let stops = 0, actsN = 0;
/* consonant sandhi: check each change against the प्रत्याहार and rows, not only my typing */
{ const row = c => GR.VARGA.findIndex(r => r.includes(c)), col = c => GR.VARGA[row(c)] ? GR.VARGA[row(c)].indexOf(c) : -1, P = (a, b, k) => GR.findPratyahara(a, b, k || 1), M = { 'श': 1, 'ष': 2 };
  const flat = s => s.replace(/्/g, '');
  for (const h of window.HAL) { const x = h.x[0], t = h.to[0], next = h.r[0], prev = h.side ? h.l.replace(/[ािीुूृेैोौ]$/, '').replace(/्$/, '').slice(-1) : '', w = h.a + '+' + h.b;
    if (h.n === '8.4.40' || h.n === '8.4.41') { const R = h.n === '8.4.40' ? 1 : 2, nb = h.side ? prev : next; assert(row(nb) === R || M[nb] === R, w); if (x === 'स') assert.strictEqual(M[t], R, w); else { assert.strictEqual(row(x), 3, w); assert.strictEqual(row(t), R, w); if (col(x) !== col(t)) assert.fail(w); } }
    if (h.n === '8.2.39' || h.n === '8.4.53') { assert(row(x) === row(t) && col(t) === 2, w); if (h.n === '8.4.53') assert([2, 3].includes(col(next)), w); }
    if (h.n === '8.4.55') assert(row(x) === row(t) && col(t) === 0 && (col(next) === 0 || col(next) === 1 || 'शषस'.includes(next)), w);
    if (h.n === '8.2.30') assert(row(x) === 1 && row(t) === 0 && col(x) === col(t), w);
    if (h.n === '8.4.45') assert(row(x) === row(t) && col(t) === 4 && col(next) === 4, w);
    if (h.n === '8.4.58' || h.n === '8.4.59') assert(col(t) === 4 && row(t) === row(next), w);
    if (h.n === '8.4.60') assert(row(x) === 3 && next === 'ल' && t === 'ल', w);
    if (h.n === '8.4.62') assert(x === 'ह' && col(t) === 3 && row(t) === row(prev), w);
    assert(ACTK.GIST[h.n] && window.PD.sutras[h.n], w); n++; }
  const later = (a, b) => { a = a.split('.').map(Number); b = b.split('.').map(Number); return a[1] - b[1] || a[2] - b[2]; };
  DUELS.forEach(([f, a, b, r]) => { assert(tripadi(a) && tripadi(b) && later(a, b) < 0, f); assert(Object.values(CHAINS).some(c => c.steps.some((s, i) => i && c.steps[i - 1][0] === f && s[0] === r && s[1][0] === a)), f); n++; });
  /* inside the त्रिपादी every chain runs in rule order, unless a later step is newly made possible */
  Object.values(CHAINS).forEach(c => { const t = c.steps.flatMap(s => s[1]).filter(tripadi); t.slice(1).forEach((x, i) => assert(later(t[i], x) < 0, c.f)); c.steps.forEach(s => { s[1].forEach(x => assert(ACTK.GIST[x] && PD.sutras[x], x)); Object.keys(s[2] || {}).forEach(x => assert(ACTK.GIST[x] && PD.sutras[x] && x !== s[1][0], x)); }); const L = c.steps.length; if (!c.steps[L - 1][1].length) assert.strictEqual(flat(c.steps[L - 2][0].replace('् + ई', 'ी').replace('न् + ई', 'नी').replace(' + ', '')), flat(c.steps[L - 1][0].replace(' ', '')), c.f); n++; }); }
/* समास: join the stems again with the sandhi engine and compare with the compound typed by hand */
{ const S = window.SAMASA, sign = { 'अ': '', 'आ': 'ा', 'इ': 'ि', 'ई': 'ी', 'उ': 'ु', 'ऊ': 'ू', 'ऋ': 'ृ' }, cnt = {};
  assert.strictEqual(new Set(S.SAM.map(x => x.w)).size, S.SAM.length); assert.strictEqual(new Set(S.SAM.map(x => x.v)).size, S.SAM.length);
  S.SAM.forEach(x => { cnt[x.k] = (cnt[x.k] || 0) + 1; const [a, b] = x.p, v = sign[b[0]], got = a.endsWith('र्') ? a + b : a.endsWith('्') ? (assert(v !== undefined, x.w), a.slice(0, -1) + v + b.slice(1)) : v !== undefined ? GR.sandhi(a, b, false).result : a + b;
    assert(x.w.startsWith(got.replace(/[ािीुूृ]$/, '')), x.w + ' engine ' + got); assert(x.en && x.kind && PD.sutras[x.n] && ACTK.GIST[x.n], x.w + x.n); if (x.fam === 3) assert(/ य(म्|ं|ेन|स्य|स्मिन्) सः$/.test(x.v), x.w); if (x.fam === 2) assert.strictEqual(x.v.match(/ च/g).length, 2, x.w); n++; });
  Object.keys(S.KIND).forEach(k => assert(cnt[k] >= 3, k));
  S.NIC.forEach(x => assert(x.c.endsWith('यति') && PD.sutras[x.n], x.r)); S.CAUSE.forEach(x => assert(!x.c.split(' ').includes(x.x) && x.c.split(' ').length > 2, x.a)); S.TWO.forEach(x => [x.main, x.extra].forEach(w => assert(x.t.split(' ').some(y => ACTK.norm(y) === ACTK.norm(w)), x.t + w)));
  S.IT.forEach(x => { assert.strictEqual(x.f.length, x.t === 'V' ? 2 : 1, x.r); const i = f => /ि(तुम्)$/.test(f); assert.strictEqual(x.f.filter(i).length, x.t === 'A' ? 0 : 1, x.r); n++; }); }
/* विसर्ग-सन्धि: every example typed by hand must equal what the rule engine derives */
{ const cnt = {}; VIS.forEach(v => { assert.deepStrictEqual(v.e.out, v.out, v.a + '+' + v.b + ' engine ' + v.e.out); cnt[v.fate] = (cnt[v.fate] || 0) + 1; assert(VISARGA.why(v) && !/undefined/.test(VISARGA.why(v)), v.a + v.b); v.n.forEach(x => assert(ACTK.GIST[x] && PD.sutras[x], x)); n++; });
  Object.keys(VISARGA.FATES).forEach(f => assert(cnt[f] >= 3, f));
  /* the class exercises */
  [['मन्त्रस्', 'इति', 'मन्त्र इति'], ['नरास्', 'ददति', 'नरा ददति'], ['अग्निस्', 'इन्द्रः', 'अग्निरिन्द्रः'], ['शूरस्', 'अयम्', 'शूरोऽयम्'], ['अग्निस्', 'अत्र', 'अग्निरत्र'], ['सूर्यस्', 'धारयति', 'सूर्यो धारयति'], ['भीमस्', 'गायति', 'भीमो गायति'], ['हरिस्', 'त्रायते', 'हरिस्त्रायते'], ['शिवस्', 'वन्द्यः', 'शिवो वन्द्यः'], ['दुर्', 'रक्तम्', 'दूरक्तम्', 1], ['अग्निस्', 'रथः', 'अग्नी रथः'], ['प्रातर्', 'राजकार्यः', 'प्राता राजकार्यः'], ['रामस्', 'त्रायते', 'रामस्त्रायते'], ['मनस्', 'चञ्चलम्', 'मनश्चञ्चलम्'], ['प्रातर्', 'तनोति', 'प्रातस्तनोति'], ['कस्', 'त्सरुः', 'कः त्सरुः'], ['अद्भिस्', 'प्साताम्', 'अद्भिः प्साताम्'], ['प्रातर्', 'सन्ध्या', 'प्रातः सन्ध्या'], ['मनस्', 'पलायते', 'मनः पलायते'], ['सीतायास्', 'आनन्दः', 'सीताया आनन्दः'], ['नद्यास्', 'मध्यम्', 'नद्या मध्यम्'], ['हरेस्', 'रथः', 'हरे रथः']].forEach(([a, b, o, j]) => { eq(VISARGA.join(a, b, { join: j }).out[0], o); n++; }); }
J.forEach(c => c.stops.forEach(st => { stops++; for (let k = 0; k < 25; k++) { const list = st.acts(), where = c.id + '.' + st.id;
  assert(list.filter(a => a.k !== 'say').length >= 3, 'too short ' + where);
  assert(plain(list), where + ' cannot be saved');
  list.forEach(a => { actsN++; assert(ACTS[a.k], where + ' kind ' + a.k); assert(!/undefined/.test(JSON.stringify(a)), where + JSON.stringify(a)); if (a.s) assert(window.PD.sutras[a.s], where + ' sutra ' + a.s);
    if (a.k === 'pick') assert.strictEqual(new Set(a.o).size, a.o.length, where + a.o);
    if (a.k === 'type') assert([].concat(a.a).every(Boolean), where);
    if (a.k === 'build') assert(a.right.every(Boolean) && a.extra.every(x => x && !a.right.includes(x)) && new Set(a.right).size === a.right.length, where + a.en);
    if (a.k === 'match') [0, 1].forEach(i => assert.strictEqual(new Set(a.pairs.map(p => p[i])).size, a.pairs.length, where + ' match'));
    if (a.k === 'sort') a.items.forEach(x => assert(x[0] && a.bins[x[1]], where + ' sort ' + x));
    if (a.k === 'tag') { assert(a.parts.filter(p => p[1]).every(p => ACTK.GIST[p[1]]), where); }
    if (a.k === 'paint') assert(GR.findPratyahara(a.start, a.it, a.nth || 1).length, where);
    if (a.k === 'forge') { const f = ACTK.formOf(a); assert(f && f.steps.length > 1, where); f.steps.slice(1).forEach((x, i) => assert(x[0] === f.steps[i][0] || !x[1].length || x[1].some(n => ACTK.GIST[n]), where + ' no gist ' + x)); if (a.q && /<b>/.test(a.q)) assert(a.q.includes(f.f), where + a.q + f.f); }
    if (a.k === 'collide') assert(GR.sandhi(a.a, a.b, a.pada), where);
    if (a.k === 'stage') { assert(a.goal.length === a.nouns.length && a.start.length === a.nouns.length && a.goal.every(g => a.endings.includes(g)) && a.nouns.every(x => window.QD.lex[x] && ACTK.EMO[x]), where); eq(ACTK.describe(a.nouns, a.goal, a.verb, a.passive).ok, true); } }); } }));
assert(window.VERSE.every(w => J.some(c => c.id === w[3])));
{ const D = require('./js/daily.js');
  eq(D.varnas('सिंहः'), ['स्', 'इ', 'ं', 'ह्', 'अ', 'ः']); eq(D.varnas('ज्ञानम्'), ['ज्', 'ञ्', 'आ', 'न्', 'अ', 'म्']); eq(D.varnas('अस्ति'), ['अ', 'स्', 'त्', 'इ']);
  eq(D.judge(['क्', 'आ', 'त्', 'अ'], ['ग्', 'आ', 'म्', 'अ']), ['near', 'hit', 'no', 'hit']); eq(D.judge(['त्', 'अ', 'त्', 'अ'], ['त्', 'अ', 'न्', 'आ']), ['hit', 'hit', 'near', 'near']); eq(D.judge(['म्', 'अ', 'न्'], ['न्', 'अ', 'म्']), ['else', 'hit', 'else']);
  assert(D.T.length > 700); D.T.forEach(t => { assert(t.en && t.hint && !/undefined/.test(t.hint + t.label) && D.varnas(t.f).join('') && D.judge(D.varnas(t.f), D.varnas(t.f)).every(x => x === 'hit'), t.f); D.varnas(t.f).forEach(v => assert(D.home(v), t.f + v)); n++; });
  assert.strictEqual(new Set(SAYINGS.map(s => s.id)).size, SAYINGS.length);
  SAYINGS.forEach(s => { s.q.forEach(q => { assert(new Set(q.o).size === q.o.length); if (q.s) assert(PD.sutras[q.s], s.id + q.s); }); for (let i = 0; i < 20; i++) D.sayActs(s).forEach(a => { assert(ACTS[a.k]); if (a.k === 'build') assert(a.extra.every(x => !a.right.includes(x)) && new Set(a.right).size === a.right.length, s.id); }); n++; });
  console.log('puzzle: ' + D.T.length + ' forms, ' + SAYINGS.length + ' sayings'); }
{ global.QUEST = {}; const W = require('./js/reading.js'); let c = 0;
  const chk = (list, where) => { assert(list.filter(a => a.k !== 'say').length >= 3, where); assert(plain(list), where + ' cannot be saved'); list.forEach(a => { c++; assert(ACTS[a.k], where + a.k); assert(!/undefined/.test(JSON.stringify(a)), where);
    if (a.k === 'pick') assert(a.o.length >= 2 && new Set(a.o).size === a.o.length && a.why, where + a.q); if (a.k === 'match') [0, 1].forEach(i => assert.strictEqual(new Set(a.pairs.map(p => p[i])).size, a.pairs.length, where));
    if (a.k === 'sort') { assert(a.items.every(x => x[0] && a.bins[x[1]]), where); assert.strictEqual(new Set(a.items.map(x => x[0])).size, a.items.length, where); a.bins.forEach((_, i) => assert(a.items.some(x => x[1] === i), where)); }
    if (a.k === 'build') assert(new Set(a.right).size === a.right.length && a.extra.every(x => !a.right.includes(x)), where + a.right); if (a.k === 'type') assert([].concat(a.a).every(x => /^[\u0900-\u097f ]+$/.test(x)), where); }); n++; };
  READS.forEach(r => { chk(readActs(r), r.id); W.plain(r).forEach(x => assert(!/[{}=]/.test(x), r.id + x)); r.lines.forEach(l => { assert(l[1], r.id); W.plain({ lines: [l] })[0].replace(/[।.?]/g, '').trim().split(/\s+/).forEach(w => assert(l[0].includes('{' + w + '=') , r.id + ' no gloss: ' + w)); }); });
  console.log('reading: ' + READS.length + ' pieces, ' + c + ' activities'); }
{ require('./js/ram-data.js'); const L = require('./js/ramlive.js');
  /* the metre: 8 syllables a quarter, 11 in the last verse; nothing lost when a line is cut into syllables */
  RAM_TEXT.forEach((v, i) => v.forEach(l => { const a = L.aks(l); assert.strictEqual(a.map(x => x.t).join(''), l, 'syllables ' + (i + 1)); assert.strictEqual(a.length, i === 96 ? 22 : 16, `metre: verse ${i + 1} has ${a.length}: ${l}`); n++; }));
  assert.strictEqual(L.PLACES.reduce((e, p) => { assert.strictEqual(p[0], e + 1); return p[1]; }, 0), 97); }
{ const R = require('./js/ram-data.js'), M = require('./js/ram.js'); let c = 0;
  assert.strictEqual(Object.keys(R.DATA).length, 97); assert.strictEqual(RAM_TEXT.length, 97); assert.strictEqual(R.SECTIONS.reduce((e, s) => { assert.strictEqual(s[0], e + 1); return s[1]; }, 0), 97);
  const ok = (L, w) => { assert(plain(L), w); L.forEach(a => { c++; assert(ACTS[a.k], w + a.k); assert(!/undefined|null/.test(JSON.stringify(a)), w + JSON.stringify(a)); if (a.k === 'pick') assert(a.o.length >= 3 && new Set(a.o).size === a.o.length && a.why, w + a.q); if (a.k === 'match') [0, 1].forEach(i => assert.strictEqual(new Set(a.pairs.map(p => p[i])).size, a.pairs.length, w)); }); };
  Object.values(R.DATA).forEach(v => { assert(v.title && v.anvaya && v.en && v.note && v.lines.length === RAM_TEXT[v.n - 1].length, v.n); v.tap.w.forEach(w => assert(v.words.some(x => x.w === w), v.n + w)); v.words.forEach(w => { assert(w.m && /^[\u0900-\u097f]+$/.test(w.w), v.n + w.w); assert(!/undefined/.test(M.gram(w)), w.w); if (w.kind) assert(M.KIND[w.kind], w.w); }); for (let i = 0; i < 25; i++) ok(M.acts(v.n), 'verse ' + v.n); n++; });
  R.SECTIONS.forEach((_, i) => { for (let j = 0; j < 40; j++) ok(M.testActs(i), 'part ' + i); });
  console.log('rāmāyaṇa: 97 verses, ' + Object.values(R.DATA).reduce((s, v) => s + v.words.length, 0) + ' words, ' + c + ' activities'); }
{ require('./js/data-words.js'); global.QUEST = { state: {} }; const W = require('./js/words.js'); let c = 0;
  assert.strictEqual(W.SETS.length, 50); assert.strictEqual(new Set(W.ALL.map(w => w.w)).size, 1000); assert(W.ALL.every(w => /^[\u0900-\u097f]+$/.test(w.w + w.n) && w.m));
  W.SETS.forEach(s => { assert(s.w.length === 20 && s.s.length === 2, s.id); [0, 1, 2, 3].forEach(p => { for (let i = 0; i < 8; i++) { const list = W.roundActs(s, p); assert(plain(list) && list.length >= 7 && list[0].ws.length === 5, s.id);
    list.forEach(a => { c++; assert(ACTS[a.k]); assert(!/undefined/.test(JSON.stringify(a)), s.id); if (a.k === 'pick') assert(a.o.length >= 3 && new Set(a.o).size === a.o.length, s.id + a.q); if (a.k === 'match') { assert.strictEqual(a.pairs.length, 5, s.id); [0, 1].forEach(j => assert.strictEqual(new Set(a.pairs.map(x => x[j])).size, 5)); } }); } n++; }); });
  W.ALL.forEach(w => { [W.mean(w), W.find(w)].forEach(a => assert(a.o.length === 4 && new Set(a.o).size === 4, w.w)); assert(W.search(w.w)[0] && W.search(w.w).includes(w), w.w); n++; });
  assert(W.search('elephant')[0].w === 'गज' && W.search('gaja').some(w => w.w === 'गज'));
  console.log('words: ' + W.ALL.length + ' in ' + W.SETS.length + ' sets, ' + c + ' activities'); }
Object.entries(ARC.DECKS).forEach(([k, d]) => { for (let i = 0; i < 300; i++) { const x = d.item(); assert(x.t && d.bins[x.b], k); } n++; });
console.log(`journey: ${J.length} chapters, ${stops} stops, ${actsN / 25 | 0} activities per walk`);
const ids = new Set();
const all = [];
TOPICS.forEach(t => { t.cards.forEach(c => c.q && all.push([t.id + c.h, c.q])); (POOLS[t.id] || []).forEach(q => all.push([q.id, q])); });
Object.keys(POOLS).forEach(k => assert(TOPICS.some(t => t.id === k), 'pool without topic ' + k));
for (const [id, q] of all) {
  assert(!ids.has(id), 'duplicate id ' + id); ids.add(id);
  if (q.t === 'mc') { assert(q.o.length >= 2, id); assert.strictEqual(new Set(q.o).size, q.o.length, 'repeated option in ' + id + ' ' + q.o); }
  else assert(q.a.length && q.a.every(a => a && !/undefined|[a-zA-Z]/.test(a)), 'bad answer ' + id);
  assert(!/undefined/.test(q.q + q.why), 'undefined in ' + id);
  n++;
}
{ const h = require('fs').readFileSync(__dirname + '/index.html', 'utf8'); assert.strictEqual(require('./stamp.js')(h), h, 'index.html has old versions: run node stamp.js'); n++; }
console.log(`ok: ${n} checks, ${TOPICS.length} topics, ${all.length} questions, ${window.SUTRAS.length} sutras`);
