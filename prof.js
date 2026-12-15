/* prof.js: profil, nishonlar, ramka, avatar bezagi, effekt, ism uslubi, muharrir va Premium reyting.
   Holat (S, mine, streak, ld, sv, esc, TGU, tip) asosiy skriptdan olinadi. */

/* ---------- animatsiyali emoji (Google Noto, CC BY 4.0) ---------- */
const NOTO = { '🎯': '1f3af', '📈': '1f4c8', '🧠': '1f9e0', '⚡': '26a1', '🌙': '1f319', '⭐': '2b50', '🦅': '1f985', '🐺': '1f43a', '🐉': '1f409', '👑': '1f451', '💎': '1f48e', '🔥': '1f525', '🦁': '1f981', '🚀': '1f680', '🏆': '1f3c6', '💰': '1f4b0', '🐂': '1f402', '🦄': '1f984' };
function aem(ch, px, anim) {
  const c = NOTO[ch];
  if (!c || !anim) return `<span style="font-size:${Math.round(px * .82)}px;line-height:1">${ch}</span>`;
  return `<img class="aem" width="${px}" height="${px}" alt="${ch}" src="https://fonts.gstatic.com/s/e/notoemoji/latest/${c}/512.webp" onerror="this.replaceWith(document.createTextNode(this.alt))">`;
}

/* ---------- katalog ---------- */
const BG = [
  { id: 'g0', n: 'Yashil', t: 'free', cls: 'bg-green' }, { id: 'g1', n: 'Tun', t: 'free', cls: 'bg-night' }, { id: 'g2', n: 'Qum', t: 'free', cls: 'bg-sand' },
  { id: 'a1', n: 'Quyosh', t: 'streak', k: 7, cls: 'bg-sun' }, { id: 'a2', n: 'Okean', t: 'trades', k: 10, cls: 'bg-ocean' },
  { id: 'aurora', n: 'Aurora', t: 'prem', cls: 'bg-aurora' }, { id: 'galaxy', n: 'Galaxy', t: 'prem', cls: 'bg-galaxy', fx: 'galaxy' },
  { id: 'fire', n: 'Fire', t: 'prem', cls: 'bg-fire', fx: 'fire' }, { id: 'ice', n: 'Ice', t: 'prem', cls: 'bg-ice', fx: 'ice' },
  { id: 'neon', n: 'Neon', t: 'prem', cls: 'bg-neon' }, { id: 'gold', n: 'Oltin', t: 'prem', cls: 'bg-gold' }, { id: 'diamond', n: 'Olmos', t: 'prem', cls: 'bg-diamond' }
];
const FR = [
  { id: 'f0', n: "Yo'q", t: 'free', cls: '' }, { id: 'f1', n: 'Oddiy', t: 'free', cls: 'fr-thin' }, { id: 'f2', n: 'Shine', t: 'streak', k: 7, cls: 'fr-shine' },
  { id: 'f3', n: 'Beam', t: 'prem', cls: 'fr-beam' }, { id: 'f4', n: 'Neon', t: 'prem', cls: 'fr-neon' }, { id: 'f5', n: 'Oltin', t: 'prem', cls: 'fr-gold' }
];
const DC = [
  { id: 'd0', n: "Yo'q", t: 'free', cls: '' }, { id: 'd1', n: 'Halqa', t: 'free', cls: 'dc-ring' }, { id: 'd2', n: 'Aylanma', t: 'trades', k: 10, cls: 'dc-spin' },
  { id: 'd3', n: 'Orbita', t: 'prem', cls: 'dc-orbit' }, { id: 'd4', n: 'Olov halqa', t: 'prem', cls: 'dc-fire' }, { id: 'd5', n: 'Muz kristall', t: 'prem', cls: 'dc-ice' },
  { id: 'd6', n: 'Dafna', t: 'prem', cls: '' }, { id: 'd7', n: 'Galaktika', t: 'prem', cls: 'dc-galaxy' }
];
const EF = [
  { id: 'e0', n: "Yo'q", t: 'free', ic: '🚫' }, { id: 'e1', n: 'Konfetti', t: 'prem', ic: '🎉', kind: 'confetti' }, { id: 'e2', n: 'Uchqun', t: 'prem', ic: '✨', kind: 'sparks' },
  { id: 'e3', n: 'Qor', t: 'prem', ic: '❄️', kind: 'snow' }, { id: 'e4', n: 'Yulduz', t: 'prem', ic: '⭐', kind: 'stars' }
];
const NM = [
  { id: 'n0', n: 'Oddiy', t: 'free', cls: '' }, { id: 'n1', n: 'Rangli', t: 'free', cls: 'nm-color' }, { id: 'n2', n: 'Gradient', t: 'prem', cls: 'nm-grad' },
  { id: 'n3', n: 'Yaltiroq', t: 'prem', cls: 'nm-spark' }, { id: 'n4', n: 'Neon', t: 'prem', cls: 'nm-neon' }, { id: 'n5', n: 'Oltin', t: 'prem', cls: 'nm-gold' }
];
const SYF = ['🎯', '📈', '🧠', '⚡', '🌙', '⭐'], SYP = ['🦅', '🐺', '🐉', '👑', '💎', '🔥', '🦁', '🚀', '🏆', '💰', '🐂', '🦄'], TTF = ['Boshlovchi', 'Intizomli', 'Sabrli'];
const TABS = [['bg', 'Fon'], ['fr', 'Ramka'], ['dc', 'Avatar'], ['ef', 'Effekt'], ['nm', 'Ism'], ['bd', 'Nishon'], ['sy', 'Status']];
const LISTS = { bg: BG, fr: FR, dc: DC, ef: EF, nm: NM };
const KEYS = { bg: 'bg', fr: 'fr', dc: 'dc', ef: 'ef', nm: 'nm' };
const find = (L, id) => L.find(x => x.id == id) || L[0];

/* ---------- nishonlar ---------- */
const TIERN = { bronze: 'Bronza', silver: 'Kumush', gold: 'Oltin', platinum: 'Platina', diamond: 'Olmos', legend: 'Afsona' };
const grp = (kf) => { const m = {}; mine.forEach(t => { const k = kf(new Date(t.ts)); (m[k] = m[k] || []).push(t) }); return Object.values(m) };
const sumR = a => a.reduce((x, t) => x + t.r, 0);
const wkKey = d => { const x = new Date(d); x.setHours(0, 0, 0, 0); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x.getTime() };
const BD = [
  { id: 'first', n: 'Birinchi sdelka', ic: 'seedling', tier: 'bronze', d: 'Jurnalga birinchi sdelkangizni yozdingiz.', f: () => mine.length >= 1, p: () => [Math.min(mine.length, 1), 1] },
  { id: 't10', n: '10 ta sdelka', ic: 'bullseye', tier: 'bronze', d: "Jurnalda 10 ta sdelka.", f: () => mine.length >= 10, p: () => [mine.length, 10] },
  { id: 'streak7', n: '7 kun intizom', ic: 'fire', tier: 'bronze', d: '7 kun ketma-ket jurnal yuritdingiz.', f: () => streak() >= 7, p: () => [streak(), 7] },
  { id: 't50', n: '50 ta sdelka', ic: 'chart_increasing', tier: 'silver', d: '50 ta sdelka yozildi.', f: () => mine.length >= 50, p: () => [mine.length, 50] },
  { id: 'streak30', n: '30 kun intizom', ic: 'comet', tier: 'silver', d: '30 kun ketma-ket jurnal.', f: () => streak() >= 30, p: () => [streak(), 30] },
  { id: 'plan10', n: 'Reja egasi', ic: 'shield', tier: 'silver', d: 'Rejaga amal qilgan 10 ta sdelka.', f: () => mine.filter(t => t.plan).length >= 10, p: () => [mine.filter(t => t.plan).length, 10] },
  { id: 'risk20', n: 'Risk nazoratchisi', ic: 'balance_scale', tier: 'silver', d: 'Risk 1% dan oshmagan 20 ta sdelka.', f: () => mine.filter(t => (t.risk || 1) <= 1).length >= 20, p: () => [mine.filter(t => (t.risk || 1) <= 1).length, 20] },
  { id: 'gweek', n: 'Yashil hafta', ic: 'star', tier: 'gold', d: 'Kamida 3 ta sdelkali, plyusda yopilgan hafta.', f: () => grp(d => wkKey(d)).some(a => a.length >= 3 && sumR(a) > 0) },
  { id: 'bestday', n: "Zo'r kun", ic: 'high_voltage', tier: 'gold', d: 'Bir kunda +3R va undan ko\'p.', f: () => grp(d => d.getFullYear() * 400 + d.getMonth() * 32 + d.getDate()).some(a => sumR(a) >= 3) },
  { id: 't200', n: '200 ta sdelka', ic: 'trophy', tier: 'gold', d: '200 ta sdelka yozildi.', f: () => mine.length >= 200, p: () => [mine.length, 200] },
  { id: 'streak100', n: '100 kun intizom', ic: 'crown', tier: 'platinum', d: '100 kun ketma-ket jurnal.', f: () => streak() >= 100, p: () => [streak(), 100] },
  { id: 'gmonth', n: 'Yashil oy', ic: 'gem_stone', tier: 'platinum', d: 'Kamida 10 ta sdelkali, plyusda yopilgan oy.', f: () => grp(d => d.getFullYear() * 12 + d.getMonth()).some(a => a.length >= 10 && sumR(a) > 0) },
  { id: 'premium', n: "Premium a'zo", ic: 'glowing_star', tier: 'diamond', d: 'Premium obunasi faol.', f: () => S.premium },
  { id: 'verified', n: 'Tasdiqlangan hisob', ic: 'check_mark_button', tier: 'diamond', d: 'Jonli ulangan FundedNext hisobi bor. Tez orada (server bilan).', f: () => false, soon: 1 },
  { id: 'founder', n: 'Birinchi 100', ic: 'lion', tier: 'legend', d: 'Birinchi 100 foydalanuvchi uchun noyob nishon. Tez orada.', f: () => false, soon: 1 }
];
const bdOK = b => { try { return !!b.f() } catch (e) { return false } };
function badge(b, o) {
  o = o || {}; const on = o.on !== undefined ? o.on : bdOK(b);
  return `<div class="bd t-${b.tier} ${on ? '' : 'off'}" style="--b:${o.b || 64}px" ${o.tilt ? 'data-tilt="14"' : ''}><i class="brg"></i><i class="core"><img src="badges/${b.ic}.png" alt="" loading="lazy" draggable="false"></i><i class="glare"></i>${on ? '' : '<em class="lk">🔒</em>'}</div>`;
}

/* ---------- ochish shartlari ---------- */
const reason = it => it.t == 'prem' ? 'Premium' : it.t == 'streak' ? it.k + ' kun seriya' : it.t == 'trades' ? it.k + ' ta sdelka' : '';
const itOK = it => it.t == 'free' || (it.t == 'prem' && S.premium) || (it.t == 'streak' && streak() >= it.k) || (it.t == 'trades' && mine.length >= it.k);

/* ---------- holat ---------- */
function profInit() {
  const p = ld('prof', {}), MAP = { p1: 'gold', p2: 'neon', p3: 'aurora', p4: 'fire', p5: 'ice', p6: 'diamond' };
  S.prof = Object.assign({ bg: 'g0', fr: 'f0', dc: 'd1', ef: 'e0', nm: 'n0', bd: [], sym: '🎯', title: 'Boshlovchi' }, p);
  if (MAP[S.prof.bg]) S.prof.bg = MAP[S.prof.bg];
  if (!Array.isArray(S.prof.bd)) S.prof.bd = [];
  S.ptab = 'bg'; S.pv = {}; S.keep = 0;
  S.rm = ld('rm', !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches));
  document.body.classList.toggle('rm', !!S.rm);
}
const saveProf = () => sv('prof', S.prof);
const readProf = () => { const e = document.getElementById('pt'); if (e && S.premium) S.prof.title = e.value.slice(0, 16) };
/* qulflangan narsalar o'rniga standart ko'rsatiladi (masalan obuna tugasa) */
function eff(p) {
  const q = Object.assign({}, p);
  [['bg', BG], ['fr', FR], ['dc', DC], ['ef', EF], ['nm', NM]].forEach(([k, L]) => { if (!itOK(find(L, q[k]))) q[k] = L[0].id });
  if (!itOK(find(BG, q.bg))) q.bg = 'g0';
  q.bd = (q.bd || []).filter(id => { const b = find(BD, id); return b && bdOK(b) }).slice(0, 3);
  if (!S.premium && !SYF.includes(q.sym)) q.sym = SYF[0];
  return q;
}

/* ---------- avatar ---------- */
function laurel() {
  let l = '';
  for (let s = 0; s < 2; s++) for (let i = 0; i < 9; i++) {
    const a = (150 + i * 11) * Math.PI / 180, x = 50 + Math.cos(a) * 46 * (s ? -1 : 1), y = 50 + Math.sin(a) * 46, rot = (s ? -1 : 1) * (i * 11 + 70);
    l += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="3.2" ry="7" transform="rotate(${rot} ${x.toFixed(1)} ${y.toFixed(1)})" fill="url(#lg)"/>`;
  }
  return `<svg class="laurel" viewBox="0 0 100 100"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset="1" stop-color="#b8860b"/></linearGradient></defs>${l}</svg>`;
}
function avatar(p, size, who) {
  const d = find(DC, p.dc);
  const inner = who.photo ? `<img src="${esc(who.photo)}" alt="">` : who.letter ? `<b>${esc(who.letter)}</b>` : aem(p.sym, Math.round(size * .55), S.premium);
  const extra = { d3: '<i class="orb"><u></u><u></u><u></u></i>', d7: '<i class="orb g"><u></u><u></u></i>', d4: '<i class="fl"><u></u><u></u><u></u></i>', d5: '<i class="sn"><u>✦</u><u>✧</u><u>✦</u><u>✧</u></i>', d6: laurel() }[d.id] || '';
  return `<div class="av ${d.cls}" style="--s:${size}px"><div class="av-in">${inner}</div>${extra}</div>`;
}
const myWho = () => ({ name: S.public ? (TGU.first_name || 'Treyder') : S.nick, photo: S.public ? (TGU.photo_url || '') : '', letter: S.public && !TGU.photo_url ? (TGU.first_name || 'T')[0] : '' });

/* ---------- profil kartasi ---------- */
function pcard(o) {
  o = o || {};
  const raw = o.raw ? o.p : Object.assign({}, o.pv ? Object.assign({}, S.prof, o.pv) : S.prof);
  const p = o.raw ? raw : (o.pv ? raw : eff(raw));
  const bg = find(BG, p.bg), fr = find(FR, p.fr), nm = find(NM, p.nm), who = o.who || myWho();
  const canv = o.canvas !== false && bg.fx ? `<canvas class="fxc" data-fx="${bg.fx}"></canvas>` : '';
  const bds = (p.bd || []).slice(0, 3).map(id => badge(find(BD, id), { b: o.sm ? 22 : 30, on: true })).join('');
  const sa = o.sa !== undefined ? o.sa : S.premium;
  return `<div class="pc ${fr.cls} ${o.sm ? 'sm' : ''} ${o.cls || ''}" ${o.tilt === false ? '' : 'data-tilt="7"'}><div class="bgl ${bg.cls}"></div>${canv}
  <div class="pc-in">${o.lead || ''}${avatar(p, o.size || (o.sm ? 40 : 66), who)}<div class="pc-t"><div class="nm ${nm.cls}"><span>${esc(who.name)}</span>${aem(p.sym, o.sm ? 16 : 20, sa)}</div>${o.sm ? '' : `<div class="tt"><span class="pill">${esc(p.title || 'Treyder')}</span></div>`}${bds ? `<div class="bds">${bds}</div>` : ''}</div>${o.trail || ''}</div></div>`;
}
function miniBg(b) { return `<div class="pc mini"><div class="bgl ${b.cls}"></div></div>` }

/* ---------- muharrir (tahrirlash oynasi) ---------- */
function tile(k, it, sel) {
  const ok = itOK(it), why = ok ? '' : reason(it);
  let vis = '';
  if (k == 'bg') vis = miniBg(it);
  else if (k == 'fr') vis = `<div class="pc mini ${it.cls}"><div class="bgl bg-night"></div></div>`;
  else if (k == 'dc') vis = avatar(Object.assign({}, S.prof, { dc: it.id }), 40, { photo: '', letter: '', name: '' });
  else if (k == 'ef') vis = `<div style="font-size:26px">${it.ic}</div>`;
  else if (k == 'nm') vis = `<div class="nm ${it.cls}" style="font-weight:700;font-size:16px">Treyder</div>`;
  return `<div class="tile ${sel ? 'on' : ''}" data-a="pset" data-k="${k}" data-v="${it.id}">${vis}<span class="nmx">${it.n}</span>${why ? `<span class="why">${why}</span>` : ''}${ok ? '' : '<span class="lock">🔒</span>'}</div>`;
}
function profSheet() {
  const pv = S.pv || {}, hasPv = Object.keys(pv).some(k => { const it = k == 'bd' ? null : find(LISTS[k] || [], pv[k]); return it && !itOK(it) });
  const cur = Object.assign({}, S.prof, pv), tab = S.ptab;
  let body = '';
  if (LISTS[tab]) body = `<div class="sgrid">${LISTS[tab].map(it => tile(tab, it, cur[KEYS[tab]] == it.id)).join('')}</div>${tab == 'ef' ? '<div class="small" style="margin-top:8px">Effekt profilingiz ochilganda bir marta o\'ynaydi.</div>' : ''}`;
  if (tab == 'nm') body += `<label>Unvon ${S.premium ? "(o'zingiz yozing)" : ''}</label>${S.premium ? `<input id="pt" maxlength="16" value="${esc(S.prof.title)}" placeholder="Masalan: Sniper">` : `<div class="chips">${TTF.map(x => `<span class="chip ${S.prof.title == x ? 'on' : ''}" data-a="ptt" data-v="${x}">${x}</span>`).join('')}<span class="chip" data-a="buy">✍️ O'zingiz yozing 🔒</span></div>`}`;
  if (tab == 'bd') body = `<div class="small" style="margin-bottom:8px">Profilingizda 3 tagacha nishon ko'rsatiladi (${(S.prof.bd || []).length}/3). Ochilgan nishonni bosib tanlang.</div><div class="bgrid">${BD.map(b => { const on = bdOK(b), sel = (S.prof.bd || []).includes(b.id); return `<div class="bd-tile ${sel ? 'on' : ''}" data-a="pbadge" data-v="${b.id}">${badge(b, { b: 56 })}<b>${b.n}</b><span class="small">${on ? (sel ? '✅ tanlangan' : 'ochilgan') : b.soon ? 'tez orada' : '🔒 ' + TIERN[b.tier]}</span></div>` }).join('')}</div>`;
  if (tab == 'sy') body = `<div class="small" style="margin-bottom:8px">Emoji status ismingiz yonida turadi. Premium da harakatlanadi.</div><div class="chips">${SYF.concat(SYP).map((x, i) => { const pr = i >= SYF.length, lk = pr && !S.premium; return `<span class="symc ${S.prof.sym == x ? 'on' : ''}" data-a="psym" data-v="${x}">${aem(x, 30, pr || S.premium)}${lk ? '<b class="lk">🔒</b>' : ''}</span>` }).join('')}</div>`;
  return `<div class="pe-prev"><h2 style="margin-bottom:8px">🎨 Profilni sozlash</h2>${pcard({ pv: Object.keys(pv).length ? pv : null, tilt: false, cls: 'pe-card' })}${hasPv ? `<div class="pvbar">👀 Ko'rib turibsiz. Bu Premium da saqlanadi. <b data-a="buy" style="color:var(--gold);cursor:pointer">Premium olish</b></div>` : ''}</div>
  <div class="ptabs">${TABS.map(t => `<span class="chip ${tab == t[0] ? 'on' : ''}" data-a="ptab" data-v="${t[0]}">${t[1]}</span>`).join('')}</div>${body}
  <div class="grid2" style="margin-top:14px"><button data-a="psave">Tayyor</button><button class="sec" data-a="pcancel">Bekor</button></div>`;
}
function badgeSheet(id) {
  const b = find(BD, id), on = bdOK(b), pr = b.p ? b.p() : null, sel = (S.prof.bd || []).includes(b.id);
  return `<div style="display:flex;flex-direction:column;align-items:center;gap:10px;padding:8px 0">${badge(b, { b: 150, tilt: true, on })}<h2 style="margin:6px 0 0">${b.n}</h2><span class="tier">${TIERN[b.tier]} daraja</span><div class="small" style="text-align:center;line-height:1.6">${b.d}</div>
  ${pr ? `<div style="width:100%"><div class="row small"><span>Jarayon</span><span>${Math.min(pr[0], pr[1])} / ${pr[1]}</span></div><div class="prog"><i style="width:${Math.min(100, pr[0] / pr[1] * 100)}%"></i></div></div>` : ''}
  ${on ? `<button data-a="pbadge2" data-v="${b.id}" style="width:100%">${sel ? 'Profildan olib tashlash' : 'Profilga qo\'yish'}</button>` : `<button class="sec" style="width:100%" data-a="close">${b.soon ? 'Tez orada' : 'Hali ochilmagan'}</button>`}
  <button class="sec" data-a="close" style="width:100%">Yopish</button></div>`;
}
function badgeCollection() {
  const n = BD.filter(bdOK).length;
  return `<div class="card"><div class="row" style="margin-bottom:10px"><h2 style="margin:0">🏅 Nishonlar</h2><span class="small">${n} / ${BD.length} ochilgan</span></div><div class="bgrid">${BD.map(b => `<div class="bd-tile" data-a="pbd" data-v="${b.id}">${badge(b, { b: 56, tilt: true })}<b>${b.n}</b><span class="tier">${TIERN[b.tier]}</span></div>`).join('')}</div></div>`;
}

/* ---------- Premium reyting (hozir NAMUNA) ---------- */
const SAMPLE = [
  { n: 'Qoplon-52', sym: '🐉', title: 'Sniper', bg: 'aurora', fr: 'f3', dc: 'd6', nm: 'n2', bd: ['streak30', 'gmonth', 'premium'], m: 6.4, w: 1.9, d: 96 },
  { n: 'Sher-31', sym: '👑', title: 'Intizomli', bg: 'galaxy', fr: 'f4', dc: 'd7', nm: 'n3', bd: ['t200', 'bestday'], m: 5.1, w: 1.2, d: 93 },
  { n: 'Mergan-23', sym: '🔥', title: 'Sabrli', bg: 'fire', fr: 'f5', dc: 'd4', nm: 'n4', bd: ['streak7', 'plan10'], m: 3.8, w: 0.9, d: 90 },
  { n: 'Lochin-44', sym: '🦅', title: 'Reja egasi', bg: 'ice', fr: 'f1', dc: 'd5', nm: 'n5', bd: ['gweek'], m: 2.9, w: 0.7, d: 88 },
  { n: 'Bars-12', sym: '⚡', title: 'Tezkor', bg: 'neon', fr: 'f2', dc: 'd3', nm: 'n1', bd: ['first'], m: 2.2, w: 0.5, d: 84 },
  { n: 'Burgut-08', sym: '💎', title: 'Barqaror', bg: 'gold', fr: 'f1', dc: 'd2', nm: 'n0', bd: ['t50'], m: 1.7, w: 0.4, d: 81 }
];
const LBM = { m: ['Oy', '+{v}%', 'm'], w: ['Hafta', '+{v}%', 'w'], d: ['Intizom', '{v}', 'd'] };
function vTeam() {
  const mode = S.lbm || 'm', f = LBM[mode], L = SAMPLE.slice().sort((a, b) => b[f[2]] - a[f[2]]);
  const who = e => ({ name: e.n, photo: '', letter: '' });
  const sc = (e, big) => `<span class="sc" data-tick="${e[f[2]]}" data-dec="${mode == 'd' ? 0 : 1}" data-fmt="${f[1]}">0</span>`;
  const pod = (e, i) => pcard({ raw: 1, p: e, who: who(e), cls: i == 0 ? 'first' : '', tilt: true, sa: true, size: i == 0 ? 72 : 58,
    lead: '', trail: '' }).replace('<div class="pc-t">', `<div class="pc-t">${i == 0 ? '<img class="crown" src="badges/crown.png" alt="">' : `<img class="medal" src="badges/${i == 1 ? '2nd' : '3rd'}_place_medal.png" alt="">`}`).replace(/<\/div><\/div>$/, `${sc(e)}</div></div>`);
  const podH = `<div class="pod">${[1, 0, 2].map(i => pod(L[i], i)).join('')}</div>`;
  const rows = L.slice(3).map((e, i) => `<div class="lr" style="--i:${i}">${pcard({ raw: 1, p: e, who: who(e), sm: 1, canvas: false, sa: false, tilt: false, lead: `<span class="rk">${i + 4}</span>`, trail: sc(e) })}</div>`).join('');
  const me = `<div class="lr me-row" style="--i:${L.length}">${pcard({ sm: 1, canvas: false, sa: false, tilt: false, lead: '<span class="rk">—</span>', trail: '<span class="small" style="color:#fffc">sizning o\'rningiz</span>' })}</div>`;
  return `<h1>Jamoa</h1><div class="sub">Premium reyting</div><div style="height:10px"></div>
  <div class="card soon"><span style="font-size:22px">🚧</span><span>Haqiqiy reyting boshqa treyderlar yig'ilganda ochiladi (serverdan keyin). Quyida shunday <b>ko'rinadi</b>, ma'lumotlar <b>namuna</b>.</span></div>
  <div class="seg2">${Object.keys(LBM).map(k => `<span class="${mode == k ? 'on' : ''}" data-a="lbm" data-v="${k}">${LBM[k][0]}</span>`).join('')}</div>
  <div class="cr">NAMUNA, HAQIQIY EMAS · ${mode == 'd' ? 'INTIZOM BALI' : 'HISOB FOIZI'}</div>${podH}${rows}${me}`;
}

/* ---------- Profil sahifasi ---------- */
function profHead() {
  return `${pcard({ size: 68 })}<div class="grid2" style="margin:2px 0 12px"><button data-a="pedit">🎨 Sozlash</button><button class="sec" data-a="prm">${S.rm ? '▶️ Animatsiyani yoqish' : '⏸ Animatsiyani kamaytirish'}</button></div>`;
}
const CREDITS = `<div class="credit">Dizayn g'oyalari: Aceternity UI va Magic UI (MIT) · 3D ikonkalar: Microsoft Fluent Emoji (MIT)<br>Animatsiyali emoji: Google Noto (CC BY 4.0) · Emoji: Twemoji (CC BY 4.0)</div>`;

/* ---------- render dan keyin ---------- */
function fxAfter() {
  emo();
  try {
    FX.scan(document); FX.tick(document);
    if (S.tab == 'me' && S._lt != 'me' && !S.sheet) {
      const p = eff(S.prof), e = find(EF, p.ef);
      if (e.kind) setTimeout(() => FX.burst(document.querySelector('#app .pc'), e.kind), 250);
    }
    S._lt = S.tab;
  } catch (e) { }
}
function profClick(a, t) {
  const d = t.dataset;
  if (a == 'pedit') { S.pv = {}; S.ptab = 'bg'; S.sheet = profSheet(); return 1 }
  if (a == 'ptab') { S.ptab = d.v; S.keep = 0; S.sheet = profSheet(); return 1 }
  if (a == 'pset') {
    const L = LISTS[d.k], it = find(L, d.v);
    if (itOK(it)) { S.prof[d.k] = it.id; delete S.pv[d.k]; saveProf(); FX.H('ok'); S._burst = d.k == 'ef' ? it.kind : null }
    else { S.pv[d.k] = it.id; FX.H('warn') }
    S.keep = 1; S.sheet = profSheet(); return 1;
  }
  if (a == 'psym') { const v = d.v; if (SYF.includes(v) || S.premium) { S.prof.sym = v; saveProf(); FX.H('ok') } else { tip('Bu emoji Premium da harakatlanadi.'); FX.H('warn') } S.keep = 1; S.sheet = profSheet(); return 1 }
  if (a == 'ptt') { S.prof.title = d.v; saveProf(); S.keep = 1; S.sheet = profSheet(); return 1 }
  if (a == 'pbadge' || a == 'pbadge2') {
    const b = find(BD, d.v);
    if (!bdOK(b)) { tip(b.soon ? 'Bu nishon tez orada.' : 'Nishon hali ochilmagan: ' + b.d); FX.H('warn') }
    else { const L = S.prof.bd || (S.prof.bd = []), i = L.indexOf(b.id); if (i >= 0) L.splice(i, 1); else if (L.length < 3) L.push(b.id); else tip('Eng ko\'pi bilan 3 ta nishon.'); saveProf(); FX.H('ok') }
    if (a == 'pbadge2') S.sheet = null; else { S.keep = 1; S.sheet = profSheet() }
    return 1;
  }
  if (a == 'pbd') { S.sheet = badgeSheet(d.v); return 1 }
  if (a == 'psave') { saveProf(); S.pv = {}; S.sheet = null; return 1 }
  if (a == 'pcancel') { S.pv = {}; S.sheet = null; return 1 }
  if (a == 'prm') { S.rm = !S.rm; sv('rm', S.rm); FX.setRM(S.rm); return 1 }
  if (a == 'lbm') { S.lbm = d.v; return 1 }
  return 0;
}
