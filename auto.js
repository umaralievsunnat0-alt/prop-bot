/* Jurnalni jonli rejimdan to'ldirish. Bitimlarni server beradi (miniapp_api "auto"), sabab, kayfiyat va rejani odam o'zi yozadi.
   Qoida: odam yozgan qayd hech qachon o'zgartirilmaydi va ikkilanmaydi. t.fn = serverdagi yozuv belgisi. */
const AUTO = { at: ld('auat', 0), src: ld('ausrc', ''), wait: null, busy: 0, last: 0 };
const needFill = t => !!t.fn && t.plan == null;
const isMine = (t, a) => t.pair == a.pair && t.side == a.side && Math.sign(t.r) == Math.sign(a.r);
function autoMerge(L) {
  const have = new Set(mine.map(t => t.fn).filter(Boolean)), drop = new Set(ld('fnx', [])); let ch = 0;
  L.slice().sort((a, b) => a.ts - b.ts).forEach(a => {
    if (have.has(a.id) || drop.has(a.id)) return;
    /* odam shu bitimni qo'lda yozgan bo'lsa (yopilgandan keyin 12 soat ichida), faqat belgi qo'yamiz */
    const m = mine.filter(t => !t.fn && isMine(t, a) && t.ts > a.ts - 6e5 && t.ts < a.ts + 432e5).sort((x, y) => Math.abs(x.ts - a.ts) - Math.abs(y.ts - a.ts))[0];
    if (m) m.fn = a.id;
    else mine.push({ ts: a.ts, pair: a.pair, side: a.side, r: a.r, out: a.out, risk: a.risk, plan: null, mood: '', why: '', link: '', fn: a.id, ap: a.ap });
    ch = 1;
  });
  if (ch) { mine.sort((x, y) => x.ts - y.ts); saveMine(); rebuild() }
  return ch;
}
/* oyna ochiq paytda jurnal tartibi o'zgarmasin: yopilguncha kutamiz */
function autoFlush() { if (!AUTO.wait || S.sheet || document.querySelector('.sheet')) return 0; const L = AUTO.wait; AUTO.wait = null; return autoMerge(L) }
async function autoLoad(force) {
  if (AUTO.busy || !initD() || (!force && Date.now() - AUTO.last < 60000)) return;
  AUTO.busy = 1; AUTO.last = Date.now();
  try {
    const j = await apiRaw('auto'); AUTO.at = j.at; AUTO.src = j.src; sv('auat', j.at); sv('ausrc', j.src); AUTO.wait = j.auto;
    if (autoFlush()) loadFeed(1);
    if (['journal', 'today'].includes(S.tab) && !S.sheet && !document.querySelector('.sheet') && !/INPUT|TEXTAREA/.test((document.activeElement || {}).tagName)) render();
  } catch (e) { }
  AUTO.busy = 0;
}
function autoCard() {
  if (!AUTO.at) return '';
  const d = new Date(AUTO.at * 1000), p = x => String(x).padStart(2, '0'), old = Date.now() - d > 36e5, L = mine.filter(needFill).sort((a, b) => b.ts - a.ts);
  const day = d.toDateString() == new Date().toDateString() ? '' : p(d.getDate()) + '.' + p(d.getMonth() + 1) + ' ';
  return `<div class="card"><div class="b">🔌 Jonli rejim ulangan</div><div class="small" style="margin-top:4px;line-height:1.55">${AUTO.src ? "Yopilgan sdelkalar o'zi yoziladi." : "Sdelkalar hozircha o'qilmadi. Botga /jurnaltest yozib tekshiring."} Oxirgi tekshiruv: ${day}${p(d.getHours())}:${p(d.getMinutes())}${old ? '. Aloqa uzilgan, botda Challenge ni oching' : ''}.</div>
  ${L.length ? `<div class="b" style="margin:12px 0 2px">✍️ To'ldirilmagan: ${L.length} ta</div>${L.slice(0, 5).map(t => `<div class="row" style="padding:7px 0"><span>${esc(t.pair)} ${esc(t.side)} <span class="small">${new Date(t.ts).getDate()}-${MON[new Date(t.ts).getMonth()].toLowerCase()}</span> <b class="${t.r >= 0 ? 'g' : 'r'}">${t.ap ? '≈' : ''}${fmt(t.r)}</b></span><button class="sm sec" data-a="ffill" data-k="${esc(t.fn)}">To'ldirish</button></div>`).join('')}` : ''}</div>`;
}
const autoNote = t => t.fn ? `<div class="small">🔌 Jonli rejimdan${t.ap ? '. R taxminiy, kerak bo\'lsa tuzating' : ''}</div>` : '';
function autoForm(t) {
  const n = x => String(+x);
  return { key: t.fn, pair: t.pair, side: t.side, risk: n(t.risk), out: t.out, rr: n(Math.abs(t.r)), why: t.why || '', link: t.link || '', mood: MOODS.indexOf(t.mood), plan: t.plan == null ? true : t.plan };
}
/* saqlash: 1 = shu yerda hal bo'ldi */
function autoSave(n) {
  const f = S.f, put = (t, all) => { ['plan', 'mood', 'why', 'link'].forEach(k => t[k] = n[k]); if (all || n.r != t.r || n.risk != t.risk || n.out != t.out) { t.r = n.r; t.risk = n.risk; t.out = n.out; t.ap = 0 } t.pair = n.pair; t.side = n.side; saveMine(); rebuild() };
  if (f.key) { const t = mine.find(x => x.fn == f.key); if (t) put(t); S.sheet = null; render(); return 1 }
  const a = mine.filter(t => needFill(t) && isMine(t, n) && n.ts - t.ts < 432e5).pop();
  if (!a) return 0;
  const end = y => { if (y) put(a, 1); else { mine.push(n); saveMine(); rebuild() } S.sheet = null; render(); warn() }, m = `${a.pair} ${a.side} sdelkasi jonli rejimdan yozilgan. Siz yozayotgan ham shumi?`;
  try { Telegram.WebApp.showPopup({ message: m, buttons: [{ id: 'y', type: 'default', text: 'Ha, shu' }, { id: 'n', type: 'default', text: "Yo'q, boshqasi" }] }, id => { if (id) end(id == 'y'); else { S.sheet = addSheet(); render() } }) } catch (e) { end(confirm(m)) }
  return 1;
}
const autoDrop = t => { if (t && t.fn) sv('fnx', ld('fnx', []).concat(t.fn).slice(-500)) };
addEventListener('load', () => autoLoad(1));
document.addEventListener('visibilitychange', () => { if (!document.hidden) autoLoad() });
setInterval(() => { if (!document.hidden) autoLoad() }, 120000);
