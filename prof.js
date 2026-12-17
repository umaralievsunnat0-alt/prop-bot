/* prof.js: profil, nishonlar, ramka, avatar bezagi, effekt, ism uslubi, muharrir va Premium reyting.
   Holat (S, mine, streak, ld, sv, esc, TGU, tip) asosiy skriptdan olinadi. */

/* ---------- animatsiyali emoji (Google Noto, CC BY 4.0) ---------- */
const NOTO = { '🎯': '1f3af', '📈': '1f4c8', '🧠': '1f9e0', '⚡': '26a1', '🌙': '1f319', '⭐': '2b50', '🦅': '1f985', '🐺': '1f43a', '🐉': '1f409', '👑': '1f451', '💎': '1f48e', '🔥': '1f525', '🦁': '1f981', '🚀': '1f680', '🏆': '1f3c6', '💰': '1f4b0', '🐂': '1f402', '🦄': '1f984' };
const AS = '';
const STK = 'bull bear wolf dragon lion eagle tiger rocket trophy crown diamond coin_pile treasure_chest shield sword candles money_bag hourglass target phoenix shark fox owl knight_helmet crystal_ball key gauntlet medal lightning skull'.split(' ');
const STFREE = ['st:bull', 'st:bear', 'st:rocket', 'st:trophy'];
const isSt = v => typeof v == 'string' && v.indexOf('st:') == 0;
function aem(ch, px, anim) {
  if (isSt(ch)) return `<img class="stk" width="${px}" height="${px}" alt="" loading="lazy" decoding="async" src="${AS}sticker_${ch.slice(3)}_256.webp">`;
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
  { id: 'neon', n: 'Neon', t: 'prem', cls: 'bg-neon' }, { id: 'gold', n: 'Oltin', t: 'prem', cls: 'bg-gold' }, { id: 'diamond', n: 'Olmos', t: 'prem', cls: 'bg-diamond' },
  { id: 'i1', n: 'Osmon qasri', t: 'prem', cls: 'bg-img', img: 'bg_castle_sky' }, { id: 'i2', n: 'Olovli ajdaho', t: 'prem', cls: 'bg-img', img: 'bg_dragon_fire' },
  { id: 'i3', n: 'Muz shohligi', t: 'prem', cls: 'bg-img', img: 'bg_ice_kingdom' }, { id: 'i4', n: 'Portal zali', t: 'prem', cls: 'bg-img', img: 'bg_portal_hall' },
  { id: 'i5', n: 'Sobor', t: 'prem', cls: 'bg-img', img: 'bg_cathedral' }, { id: 'i6', n: 'Vayronalar', t: 'prem', cls: 'bg-img', img: 'bg_ruins' },
  { id: 'i7', n: 'Arena', t: 'prem', cls: 'bg-img', img: 'bg_arena' }, { id: 'i8', n: 'Saturn', t: 'prem', cls: 'bg-img', img: 'bg_galaxy_saturn' },
  { id: 'i9', n: 'Shimol shu\'lasi', t: 'prem', cls: 'bg-img', img: 'bg_aurora_peaks' }, { id: 'i10', n: 'Kristall g\'or', t: 'prem', cls: 'bg-img', img: 'bg_crystal_cave' }
];
const bgStyle = (b, anim) => b.img ? ` style="background-image:url(${AS}${b.img}_${anim && !S.rm ? 'anim_360' : '600'}.webp)"` : '';
const FR = [
  { id: 'f0', n: "Yo'q", t: 'free', cls: '' }, { id: 'f1', n: 'Oddiy', t: 'free', cls: 'fr-thin' }, { id: 'f2', n: 'Shine', t: 'streak', k: 7, cls: 'fr-shine' },
  { id: 'f3', n: 'Qirol', t: 'prem', cls: 'fr-royal', orn: 1 }, { id: 'f4', n: 'Muz', t: 'prem', cls: 'fr-frost', orn: 1 }, { id: 'f5', n: 'Lava', t: 'prem', cls: 'fr-lava', orn: 1 },
  { id: 'f6', n: 'Chaqmoq', t: 'prem', cls: 'fr-storm', orn: 1 }, { id: 'f7', n: 'Aurora', t: 'prem', cls: 'fr-aur' }, { id: 'f8', n: 'Ajdaho', t: 'prem', cls: 'fr-drag', orn: 1 }
];
const frc = f => f.orn ? '<i class="frc"><b></b><b></b><b></b><b></b></i>' : (f.cls ? '<i class="frc"></i>' : '');
const DC = [
  { id: 'd0', n: "Yo'q", t: 'free', cls: '' }, { id: 'd1', n: 'Halqa', t: 'free', cls: 'dc-ring' }, { id: 'd2', n: 'Aylanma', t: 'trades', k: 10, cls: 'dc-spin' },
  { id: 'd3', n: 'Binafsha', t: 'prem', fi: 'frame_violet' }, { id: 'd4', n: 'Olov', t: 'prem', fi: 'frame_fire' }, { id: 'd5', n: 'Muz ajdaho', t: 'prem', fi: 'frame_ice_dragon' },
  { id: 'd6', n: 'Dafna', t: 'rank', k: 4, fi: 'frame_gold_laurel' }, { id: 'd7', n: 'Kristall', t: 'prem', fi: 'frame_crystal' },
  { id: 'd8', n: 'Chaqmoq', t: 'prem', fi: 'frame_lightning' }, { id: 'd9', n: 'Qanotlar', t: 'prem', fi: 'frame_wings' }, { id: 'd10', n: 'Ajdaho olovi', t: 'prem', fi: 'frame_dragon_fire' },
  { id: 'd11', n: 'Toj', t: 'rank', k: 7, fi: 'frame_crown' }, { id: 'd12', n: 'Obsidian', t: 'prem', fi: 'frame_obsidian' }
];
/* ramka rasmi: [markaz x, markaz y, teshik radiusi] (rasmning 0..1 qismi) */
const FRM = {"frame_ice_dragon": [0.4928, 0.492, 0.1842], "frame_gold_laurel": [0.499, 0.5028, 0.1924], "frame_fire": [0.4991, 0.4992, 0.1926], "frame_violet": [0.4995, 0.5007, 0.1916], "frame_crystal": [0.498, 0.4986, 0.1885], "frame_lightning": [0.4992, 0.4902, 0.2139], "frame_wings": [0.4991, 0.5109, 0.1836], "frame_dragon_fire": [0.5006, 0.4971, 0.2188], "frame_crown": [0.4999, 0.5102, 0.1895], "frame_obsidian": [0.4972, 0.4999, 0.2814]};
const EF = [
  { id: 'e0', n: "Yo'q", t: 'free', ic: '🚫' }, { id: 'e1', n: 'Konfetti', t: 'prem', ic: '🎉', kind: 'confetti' }, { id: 'e2', n: 'Uchqun', t: 'prem', ic: '✨', kind: 'sparks' },
  { id: 'e3', n: 'Qor', t: 'prem', ic: '❄️', kind: 'snow' }, { id: 'e4', n: 'Yulduz', t: 'prem', ic: '⭐', kind: 'stars' },
  { id: 'e5', n: 'Energiya', t: 'prem', kind: 'img', fx: 'fx_energy_swirl' }, { id: 'e6', n: 'Chaqmoq', t: 'prem', kind: 'img', fx: 'fx_lightning_bolt' },
  { id: 'e7', n: 'Olov girdobi', t: 'prem', kind: 'img', fx: 'fx_fire_swirl' }, { id: 'e8', n: 'Kristall', t: 'prem', kind: 'img', fx: 'fx_crystal_vortex' },
  { id: 'e9', n: 'Galaktika', t: 'prem', kind: 'img', fx: 'fx_galaxy_spiral' }, { id: 'e10', n: 'Kometa', t: 'prem', kind: 'img', fx: 'fx_gold_comet' },
  { id: 'e11', n: 'Muz zarbasi', t: 'prem', kind: 'img', fx: 'fx_ice_slash' }, { id: 'e12', n: 'Yulduz nuri', t: 'prem', kind: 'img', fx: 'fx_star_burst' },
  { id: 'e13', n: 'Binafsha', t: 'prem', kind: 'img', fx: 'fx_violet_swirl' }, { id: 'e14', n: 'Tangalar', t: 'prem', kind: 'img', fx: 'fx_gold_coin_rain' }, { id: 'c1', n: 'Ajdaho', t: 'prem', kind: 'crt', st: 'dragon' }, { id: 'c2', n: 'Feniks', t: 'prem', kind: 'crt', st: 'phoenix' }, { id: 'c3', n: 'Burgut', t: 'prem', kind: 'crt', st: 'eagle' }, { id: 'c4', n: 'Akula', t: 'prem', kind: 'crt', st: 'shark' }, { id: 'c5', n: "Bo'ri", t: 'prem', kind: 'crt', st: 'wolf' }, { id: 'c6', n: "Yo'lbars", t: 'prem', kind: 'crt', st: 'tiger' }, { id: 'c7', n: 'Sher', t: 'prem', kind: 'crt', st: 'lion' }, { id: 'c8', n: 'Boyqush', t: 'prem', kind: 'crt', st: 'owl' }, { id: 'c9', n: 'Tulki', t: 'prem', kind: 'crt', st: 'fox' }, { id: 'c10', n: 'Aralash', t: 'prem', kind: 'crt', st: 'rand' }
];
const NM = [
  { id: 'n0', n: 'Oddiy', t: 'free', cls: '' }, { id: 'n1', n: 'Rangli', t: 'free', cls: 'nm-color' },
  { id: 'n2', n: 'Oltin', t: 'prem', cls: 'n-gold' }, { id: 'n3', n: 'Muz', t: 'prem', cls: 'n-ice' }, { id: 'n4', n: 'Neon', t: 'prem', cls: 'n-neon' },
  { id: 'n5', n: 'Olov', t: 'prem', cls: 'n-fire' }, { id: 'n6', n: 'Energiya', t: 'prem', cls: 'n-volt' }, { id: 'n7', n: 'Kristal', t: 'prem', cls: 'n-crys' },
  { id: 'n8', n: 'Galaktika', t: 'prem', cls: 'n-gal' }, { id: 'n9', n: 'Qirol', t: 'prem', cls: 'n-king' }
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
  { id: 'founder', n: 'Birinchi 100', ic: 'lion', tier: 'legend', d: 'Birinchi 100 foydalanuvchi uchun noyob nishon. Tez orada.', f: () => false, soon: 1 },
  { id: 't500', n: '500 ta sdelka', ic: '', tier: 'platinum', d: '500 ta sdelka yozildi.', f: () => mine.length >= 500, p: () => [mine.length, 500] },
  { id: 't1000', n: '1000 ta sdelka', ic: '', tier: 'diamond', d: '1000 ta sdelka yozildi.', f: () => mine.length >= 1000, p: () => [mine.length, 1000] },
  { id: 'consist', n: 'Barqarorlik', ic: '', tier: 'gold', d: 'Ketma-ket 4 hafta, har haftada kamida 3 ta sdelka.', f: () => consistOK() },
  { id: 'payout', n: 'Pul yechish', ic: '', tier: 'platinum', d: 'Prop firmadan birinchi pul yechish. Tez orada (hisob ulanganda).', f: () => false, soon: 1 },
  { id: 'mentor', n: 'Ustoz', ic: '', tier: 'platinum', d: 'Boshqa treyderlarga yordam bergan faol a\'zo. Tez orada.', f: () => false, soon: 1 },
  { id: 'champion', n: 'Chempion', ic: '', tier: 'legend', d: 'Oylik reytingda 1-o\'rin. Tez orada (reyting ochilganda).', f: () => false, soon: 1 }
];
function consistOK() {
  const m = {}; mine.forEach(t => { const k = wkKey(t.ts); m[k] = (m[k] || 0) + 1 });
  const ks = Object.keys(m).map(Number).filter(k => m[k] >= 3).sort((a, b) => a - b); let run = 1;
  for (let i = 1; i < ks.length; i++) { run = Math.round((ks[i] - ks[i - 1]) / 6048e5) == 1 ? run + 1 : 1; if (run >= 4) return true }
  return false;
}
/* ---------- rank tizimi (XP: sdelka, nishon, seriya) ---------- */
const RKN = ['Yangi boshlovchi', "O'rganuvchi", 'Izlanuvchi', 'Intizomli', 'Barqaror', 'Tajribali', 'Usta', 'Ekspert', 'Grandmaster', 'Afsona'];
const RKF = ['rank01_bronz', 'rank02', 'rank03', 'rank04', 'rank05', 'rank06', 'rank07', 'rank08', 'rank09', 'rank10'];
const RKX = [0, 100, 300, 700, 1300, 2200, 3500, 5200, 7500, 10500];
const myXP = () => { try { return mine.length * 10 + BD.filter(bdOK).length * 40 + Math.min(streak(), 100) * 5 } catch (e) { return 0 } };
const rkOf = xp => { let l = 1; RKX.forEach((x, i) => { if (xp >= x) l = i + 1 }); return l };
const rankLvl = () => rkOf(myXP());
const rkImg = (l, px, s) => `<img class="rki" width="${px}" height="${px}" alt="" loading="lazy" decoding="async" src="${AS}${RKF[l - 1]}_${s || (px > 64 ? 512 : 256)}.webp">`;
const bdOK = b => { try { return !!b.f() } catch (e) { return false } };
function badge(b, o) {
  o = o || {}; const on = o.on !== undefined ? o.on : bdOK(b);
  const px = o.b || 64;
  return `<div class="bd t-${b.tier} ${on ? '' : 'off'}" style="--b:${px}px" ${o.tilt ? 'data-tilt="14"' : ''}><img class="bdi" src="${AS}badge_${b.id}_${px > 96 ? 512 : 256}.webp" alt="" loading="lazy" decoding="async" draggable="false">${on ? '' : '<em class="lk">🔒</em>'}</div>`;
}

/* ---------- ochish shartlari ---------- */
const reason = it => it.t == 'prem' ? 'Premium' : it.t == 'rank' ? 'Rank ' + it.k + ': ' + RKN[it.k - 1] : it.t == 'streak' ? it.k + ' kun seriya' : it.t == 'trades' ? it.k + ' ta sdelka' : '';
const itOK = it => it.t == 'free' || (it.t == 'prem' && S.premium) || (it.t == 'streak' && streak() >= it.k) || (it.t == 'trades' && mine.length >= it.k) || (it.t == 'rank' && rankLvl() >= it.k);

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
  if (!S.premium && !SYF.includes(q.sym) && !STFREE.includes(q.sym)) q.sym = SYF[0];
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
function inner0(p, size, who, box) {
  return who.photo ? `<img src="${esc(who.photo)}" alt="">` : who.letter ? `<b style="font-size:${Math.round(box * .42)}px">${esc(who.letter)}</b>` : aem(p.sym, Math.round(box * .62), S.premium);
}
function avatar(p, size, who) {
  const d = find(DC, p.dc);
  const inner = who.photo ? `<img src="${esc(who.photo)}" alt="">` : who.letter ? `<b>${esc(who.letter)}</b>` : aem(p.sym, Math.round(size * .55), S.premium);
  if (d.fi) {
    const c = FRM[d.fi] || [.5, .5, .19], F = 1.85, w = F * size, inner = Math.round(c[2] * 2 * w);
    return `<div class="av fri" style="--s:${size}px"><div class="av-in" style="inset:auto;width:${inner}px;height:${inner}px;left:${((c[0] - .5) * w + size / 2 - inner / 2).toFixed(1)}px;top:${((c[1] - .5) * w + size / 2 - inner / 2).toFixed(1)}px">${inner0(p, size, who, inner)}</div><img class="frm" alt="" loading="lazy" decoding="async" src="${AS}${d.fi}_512.webp" style="width:${w.toFixed(1)}px;height:${w.toFixed(1)}px;left:${((size - w) / 2).toFixed(1)}px;top:${((size - w) / 2).toFixed(1)}px"></div>`;
  }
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
  const bds = (p.bd || []).slice(0, 3).map(id => `<span class="bdw" data-a="pbd" data-v="${id}">${badge(find(BD, id), { b: o.sm ? 24 : 34, on: true })}</span>`).join('');
  const sa = o.sa !== undefined ? o.sa : S.premium;
  const rk = o.raw ? (p.rk || 1) : rankLvl(), anim = !o.sm && !o.raw;
  const rkChip = o.sm ? '' : `<span class="pill rkp" data-a="prk">${rkImg(rk, 18, 256)}<span>${RKN[rk - 1]}</span></span>`;
  return `<div class="pc ${fr.cls} ${o.sm ? 'sm' : ''} ${o.cls || ''}" ${o.tilt === false ? '' : 'data-tilt="7"'}><div class="bgl ${bg.cls}"${bgStyle(bg, anim)}></div>${canv}${frc(fr)}
  <div class="pc-in">${o.lead || ''}${avatar(p, o.size || (o.sm ? 40 : 66), who)}<div class="pc-t"><div class="nm ${nm.cls}"><span>${esc(who.name)}</span>${aem(p.sym, o.sm ? 16 : 20, sa)}${o.sm ? rkImg(rk, 18, 256) : ''}</div>${o.sm ? '' : `<div class="tt"><span class="pill">${esc(p.title || 'Treyder')}</span> ${rkChip}</div>`}${bds ? `<div class="bds">${bds}</div>` : ''}</div>${o.trail || ''}</div></div>`;
}
function miniBg(b) { return `<div class="pc mini"><div class="bgl ${b.cls}"${bgStyle(b, false)}></div></div>` }

/* ---------- muharrir (tahrirlash oynasi) ---------- */
function tile(k, it, sel) {
  const ok = itOK(it), why = ok ? '' : reason(it);
  let vis = '';
  if (k == 'bg') vis = miniBg(it);
  else if (k == 'fr') vis = `<div class="pc mini ${it.cls}"><div class="bgl bg-night"></div>${frc(it)}</div>`;
  else if (k == 'dc') vis = avatar(Object.assign({}, S.prof, { dc: it.id }), 40, { photo: '', letter: '', name: '' });
  else if (k == 'ef') vis = it.st ? `<img class="fxt" alt="" loading="lazy" src="${AS}sticker_${it.st == 'rand' ? 'phoenix' : it.st}_256.webp">` : it.fx ? `<img class="fxt" alt="" loading="lazy" src="${AS}${it.fx}_t.webp">` : `<div style="font-size:26px">${it.ic}</div>`;
  else if (k == 'nm') vis = `<div class="nm ${it.cls}" style="font-weight:800;font-size:17px"><span>Treyder</span></div>`;
  return `<div class="tile ${sel ? 'on' : ''}" data-a="pset" data-k="${k}" data-v="${it.id}">${vis}<span class="nmx">${it.n}</span>${why ? `<span class="why">${why}</span>` : ''}${ok ? '' : '<span class="lock">🔒</span>'}</div>`;
}
function profSheet() {
  const pv = S.pv || {}, hasPv = Object.keys(pv).some(k => { const it = k == 'bd' ? null : find(LISTS[k] || [], pv[k]); return it && !itOK(it) });
  const cur = Object.assign({}, S.prof, pv), tab = S.ptab;
  let body = '';
  if (LISTS[tab]) body = `<div class="sgrid">${LISTS[tab].map(it => tile(tab, it, cur[KEYS[tab]] == it.id)).join('')}</div>${tab == 'ef' ? '<div class="small" style="margin-top:8px">Effekt profilingiz ochilganda bir marta o\'ynaydi.</div>' : ''}`;
  if (tab == 'nm') body += `<label>Unvon ${S.premium ? "(o'zingiz yozing)" : ''}</label>${S.premium ? `<input id="pt" maxlength="16" value="${esc(S.prof.title)}" placeholder="Masalan: Sniper">` : `<div class="chips">${TTF.map(x => `<span class="chip ${S.prof.title == x ? 'on' : ''}" data-a="ptt" data-v="${x}">${x}</span>`).join('')}<span class="chip" data-a="buy">✍️ O'zingiz yozing 🔒</span></div>`}`;
  if (tab == 'bd') body = `<div class="small" style="margin-bottom:8px">Profilingizda 3 tagacha nishon ko'rsatiladi (${(S.prof.bd || []).length}/3). Ochilgan nishonni bosib tanlang.</div><div class="bgrid">${BD.map(b => { const on = bdOK(b), sel = (S.prof.bd || []).includes(b.id); return `<div class="bd-tile ${sel ? 'on' : ''}" data-a="pbadge" data-v="${b.id}">${badge(b, { b: 56 })}<b>${b.n}</b><span class="small">${on ? (sel ? '✅ tanlangan' : 'ochilgan') : b.soon ? 'tez orada' : '🔒 ' + TIERN[b.tier]}</span></div>` }).join('')}</div>`;
  if (tab == 'sy') body = `<div class="small" style="margin-bottom:8px">Emoji status ismingiz yonida turadi. Premium da harakatlanadi.</div><div class="chips">${SYF.concat(SYP).map((x, i) => { const pr = i >= SYF.length, lk = pr && !S.premium; return `<span class="symc ${S.prof.sym == x ? 'on' : ''}" data-a="psym" data-v="${x}">${aem(x, 30, pr || S.premium)}${lk ? '<b class="lk">🔒</b>' : ''}</span>` }).join('')}</div>
  <div class="small" style="margin:14px 0 8px">Stikerlar (Bull, Bear, Rocket, Trophy bepul)</div><div class="chips">${STK.map(x => { const v = 'st:' + x, lk = !S.premium && !STFREE.includes(v); return `<span class="symc ${S.prof.sym == v ? 'on' : ''}" data-a="psym" data-v="${v}">${aem(v, 34)}${lk ? '<b class="lk">🔒</b>' : ''}</span>` }).join('')}</div>`;
  return `<div class="pe-prev"><h2 style="margin-bottom:8px">🎨 Profilni sozlash</h2>${pcard({ pv: Object.keys(pv).length ? pv : null, tilt: false, cls: 'pe-card' })}${hasPv ? `<div class="pvbar">👀 Ko'rib turibsiz. Bu Premium da saqlanadi. <b data-a="buy" style="color:var(--gold);cursor:pointer">Premium olish</b></div>` : ''}</div>
  <div class="ptabs">${TABS.map(t => `<span class="chip ${tab == t[0] ? 'on' : ''}" data-a="ptab" data-v="${t[0]}">${t[1]}</span>`).join('')}</div>${body}
  <div class="grid2" style="margin-top:14px"><button data-a="psave">Tayyor</button><button class="sec" data-a="pcancel">Bekor</button></div>`;
}
function badgeSheet(id) {
  const b = find(BD, id), on = bdOK(b), pr = b.p ? b.p() : null, sel = (S.prof.bd || []).includes(b.id);
  return `<div data-pop="1" class="bpop t-${b.tier}"><div class="bpg"></div><div class="bpb">${badge(b, { b: 200, tilt: true, on: true })}</div>
  <h2 style="margin:10px 0 2px;text-align:center">${b.n}</h2><div style="text-align:center"><span class="tier">${TIERN[b.tier]} daraja</span></div>
  <div class="bst ${on ? 'ok' : ''}">${on ? '✅ Ochilgan' : b.soon ? '⏳ Tez orada ochiladi' : '🔒 Hali ochilmagan'}</div>
  <div class="small" style="text-align:center;line-height:1.6;margin:6px 0 8px">${b.d}</div>
  ${pr && !on ? `<div style="width:100%"><div class="row small"><span>Jarayon</span><span>${Math.min(pr[0], pr[1])} / ${pr[1]}</span></div><div class="prog"><i style="width:${Math.min(100, pr[0] / pr[1] * 100)}%"></i></div></div>` : ''}
  ${on ? `<button data-a="pbadge2" data-v="${b.id}" style="width:100%;margin-top:10px">${sel ? 'Profildan olib tashlash' : "Profilga qo'yish"}</button>` : `<div class="small" style="text-align:center;margin-top:8px;opacity:.8">Bu faqat ko'rinish: ochilgach profilingizda shunday turadi.</div>`}
  <button class="sec" data-a="close" style="width:100%;margin-top:8px">Yopish</button></div>`;
}
function badgeCollection() {
  const n = BD.filter(bdOK).length;
  return `<div class="card"><div class="row" style="margin-bottom:10px"><h2 style="margin:0">🏅 Nishonlar</h2><span class="small">${n} / ${BD.length} ochilgan</span></div><div class="bgrid">${BD.map(b => `<div class="bd-tile" data-a="pbd" data-v="${b.id}">${badge(b, { b: 56, tilt: true })}<b>${b.n}</b><span class="tier">${TIERN[b.tier]}</span></div>`).join('')}</div></div>`;
}

/* ---------- Premium reyting (hozir NAMUNA) ---------- */
const SAMPLE = [
  { n: 'Qoplon-52', sym: 'st:dragon', title: 'Sniper', bg: 'i9', fr: 'f3', dc: 'd6', nm: 'n2', rk: 9, bd: ['streak30', 'gmonth', 'premium'], m: 6.4, w: 1.9, d: 96 },
  { n: 'Sher-31', sym: 'st:lion', title: 'Intizomli', bg: 'i8', fr: 'f4', dc: 'd7', nm: 'n3', rk: 10, bd: ['t200', 'bestday'], m: 5.1, w: 1.2, d: 93 },
  { n: 'Mergan-23', sym: '🔥', title: 'Sabrli', bg: 'i2', fr: 'f5', dc: 'd4', nm: 'n4', rk: 7, bd: ['streak7', 'plan10'], m: 3.8, w: 0.9, d: 90 },
  { n: 'Lochin-44', sym: 'st:eagle', title: 'Reja egasi', bg: 'i3', fr: 'f1', dc: 'd5', nm: 'n5', rk: 6, bd: ['gweek'], m: 2.9, w: 0.7, d: 88 },
  { n: 'Bars-12', sym: '⚡', title: 'Tezkor', bg: 'i4', fr: 'f2', dc: 'd3', nm: 'n1', rk: 4, bd: ['first'], m: 2.2, w: 0.5, d: 84 },
  { n: 'Burgut-08', sym: '💎', title: 'Barqaror', bg: 'i10', fr: 'f1', dc: 'd2', nm: 'n0', rk: 3, bd: ['t50'], m: 1.7, w: 0.4, d: 81 }
];
const LBM = { m: ['Oy', '+{v}%', 'm'], w: ['Hafta', '+{v}%', 'w'], d: ['Intizom', '{v}', 'd'] };
function vTeam() {
  const mode = S.lbm || 'm', f = LBM[mode], L = SAMPLE.slice().sort((a, b) => b[f[2]] - a[f[2]]);
  const who = e => ({ name: e.n, photo: '', letter: '' });
  const sc = (e, big) => `<span class="sc" data-tick="${e[f[2]]}" data-dec="${mode == 'd' ? 0 : 1}" data-fmt="${f[1]}">0</span>`;
  const pod = (e, i) => pcard({ raw: 1, p: e, who: who(e), cls: i == 0 ? 'first' : '', tilt: true, sa: true, size: i == 0 ? 72 : 58,
    lead: '', trail: '' }).replace('<div class="pc-t">', `<div class="pc-t">${i == 0 ? '<img class="crown" src="crown.png" alt="">' : `<img class="medal" src="${i == 1 ? '2nd' : '3rd'}_place_medal.png" alt="">`}`).replace(/<\/div><\/div>$/, `${sc(e)}</div></div>`);
  const podH = `<div class="pod">${[1, 0, 2].map(i => pod(L[i], i)).join('')}</div>`;
  const rows = L.slice(3).map((e, i) => `<div class="lr" style="--i:${i}">${pcard({ raw: 1, p: e, who: who(e), sm: 1, canvas: false, sa: false, tilt: false, lead: `<span class="rk">${i + 4}</span>`, trail: sc(e) })}</div>`).join('');
  const me = `<div class="lr me-row" style="--i:${L.length}">${pcard({ sm: 1, canvas: false, sa: false, tilt: false, lead: '<span class="rk">—</span>', trail: '<span class="small" style="color:#fffc">sizning o\'rningiz</span>' })}</div>`;
  return `<h1>Jamoa</h1><div class="sub">Premium reyting</div><div style="height:10px"></div>
  <div class="card soon"><span style="font-size:22px">🚧</span><span>Haqiqiy reyting boshqa treyderlar yig'ilganda ochiladi (serverdan keyin). Quyida shunday <b>ko'rinadi</b>, ma'lumotlar <b>namuna</b>.</span></div>
  <div class="seg2">${Object.keys(LBM).map(k => `<span class="${mode == k ? 'on' : ''}" data-a="lbm" data-v="${k}">${LBM[k][0]}</span>`).join('')}</div>
  <div class="cr">NAMUNA, HAQIQIY EMAS · ${mode == 'd' ? 'INTIZOM BALI' : 'HISOB FOIZI'}</div>${podH}${rows}${me}`;
}

/* ---------- rank kartasi va oynasi ---------- */
function rankCard() {
  const xp = myXP(), l = rkOf(xp), nx = RKX[l], base = RKX[l - 1], pct = nx ? Math.min(100, (xp - base) / (nx - base) * 100) : 100;
  return `<div class="card rkc" data-a="prk"><div class="row"><div style="display:flex;gap:12px;align-items:center">${rkImg(l, 72, 256)}<div><div class="small">Sizning darajangiz</div><div class="b" style="font-size:18px">${RKN[l - 1]}</div><div class="small">${l} / 10 daraja</div></div></div><span class="small">Barchasi ›</span></div>
  <div class="prog" style="margin-top:10px"><i style="width:${pct}%"></i></div><div class="row small" style="margin-top:4px"><span>${xp} XP</span><span>${nx ? 'Keyingi: ' + nx + ' XP' : 'Eng yuqori daraja'}</span></div></div>`;
}
function rankSheet() {
  const xp = myXP(), l = rkOf(xp);
  return `<h2>🏅 Darajalar</h2><div class="small" style="margin-bottom:10px;line-height:1.6">XP: har sdelka 10, har ochilgan nishon 40, har kunlik seriya 5 (100 kungacha). Daraja oshgan sari yangi ramkalar ochiladi.</div>
  <div class="rkl">${RKN.map((n, i) => `<div class="rkr ${i + 1 == l ? 'cur' : ''} ${i + 1 > l ? 'off' : ''}">${rkImg(i + 1, 56, 256)}<div style="flex:1"><b>${i + 1}. ${n}</b><div class="small">${RKX[i]} XP</div></div>${i + 1 == l ? '<span class="pill">siz shu yerda</span>' : i + 1 < l ? '✅' : '🔒'}</div>`).join('')}</div>
  <button class="sec" data-a="close" style="width:100%;margin-top:12px">Yopish</button>`;
}

/* ---------- Profil sahifasi ---------- */
function profHead() {
  return `${pcard({ size: 68 })}<div class="grid2" style="margin:2px 0 12px"><button data-a="pedit">🎨 Sozlash</button><button class="sec" data-a="prm">${S.rm ? '▶️ Animatsiyani yoqish' : '⏸ Animatsiyani kamaytirish'}</button></div>`;
}
const CREDITS = `<div class="credit">Dizayn g'oyalari: Aceternity UI va Magic UI (MIT) · 3D ikonkalar: Microsoft Fluent Emoji (MIT)<br>Animatsiyali emoji: Google Noto (CC BY 4.0) · Emoji: Twemoji (CC BY 4.0)</div>`;

/* ---------- render dan keyin ---------- */
const CRT = ['dragon', 'phoenix', 'eagle', 'shark', 'wolf', 'tiger', 'lion', 'owl', 'fox'];
function swim(host, e, again) {
  if (!host || !host.isConnected || S.rm || document.hidden) return;
  const r = host.getBoundingClientRect(), W = r.width, H = r.height, id = e.st == 'rand' ? CRT[Math.floor(Math.random() * CRT.length)] : e.st;
  const sz = Math.max(52, Math.min(86, H * .42)), dir = Math.random() < .5 ? 1 : -1, y0 = H * (.12 + Math.random() * .4), amp = H * (.06 + Math.random() * .08), cyc = 1 + Math.random() * 1.2, N = 24, kf = [];
  const im = document.createElement('img'); im.className = 'crt'; im.alt = ''; im.src = AS + 'sticker_' + id + '_256.webp'; im.style.width = im.style.height = sz + 'px';
  for (let i = 0; i <= N; i++) {
    const t = i / N, x = dir > 0 ? -sz + (W + 2 * sz) * t : W + sz - (W + 2 * sz) * t, y = y0 + amp * Math.sin(t * Math.PI * 2 * cyc), rot = Math.cos(t * Math.PI * 2 * cyc) * 7 * dir;
    kf.push({ transform: `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${rot.toFixed(1)}deg) scaleX(${dir > 0 ? 1 : -1})`, opacity: t < .06 ? t / .06 : t > .94 ? (1 - t) / .06 : 1, offset: t });
  }
  host.appendChild(im);
  const a = im.animate(kf, { duration: 6800, easing: 'linear' });
  a.onfinish = () => { im.remove(); if (again) setTimeout(() => swim(host, e, again - 1), 4500 + Math.random() * 3000) };
}
function playFx(host, e) {
  if (!host || !e || S.rm) return;
  if (e.kind == 'crt') return swim(host, e, 3);
  if (e.kind != 'img') return FX.burst(host, e.kind);
  const im = document.createElement('img'); im.className = 'fximg'; im.alt = ''; im.src = AS + e.fx + '_anim_200.webp?' + Date.now();
  host.appendChild(im); setTimeout(() => im.remove(), 2800);
}
function fxAfter() {
  emo();
  try {
    FX.scan(document); FX.tick(document);
    if (S.tab == 'me' && S._lt != 'me' && !S.sheet) {
      const p = eff(S.prof), e = find(EF, p.ef);
      if (e.kind) setTimeout(() => playFx(document.querySelector('#app .pc'), e), 250);
    }
    if (S._burst) { const b = S._burst; S._burst = null; setTimeout(() => playFx(document.querySelector('.pe-card'), b), 200) }
    S._lt = S.tab;
  } catch (e) { }
}
function profClick(a, t) {
  const d = t.dataset;
  if (a == 'pedit') { S.pv = {}; S.ptab = 'bg'; S.sheet = profSheet(); return 1 }
  if (a == 'ptab') { S.ptab = d.v; S.keep = 0; S.sheet = profSheet(); return 1 }
  if (a == 'pset') {
    const L = LISTS[d.k], it = find(L, d.v);
    if (itOK(it)) { S.prof[d.k] = it.id; delete S.pv[d.k]; saveProf(); FX.H('ok'); S._burst = d.k == 'ef' && it.kind ? it : null }
    else { S.pv[d.k] = it.id; FX.H('warn') }
    S.keep = 1; S.sheet = profSheet(); return 1;
  }
  if (a == 'psym') { const v = d.v; if (SYF.includes(v) || STFREE.includes(v) || S.premium) { S.prof.sym = v; saveProf(); FX.H('ok') } else { tip('Bu Premium da ochiladi.'); FX.H('warn') } S.keep = 1; S.sheet = profSheet(); return 1 }
  if (a == 'ptt') { S.prof.title = d.v; saveProf(); S.keep = 1; S.sheet = profSheet(); return 1 }
  if (a == 'pbadge' || a == 'pbadge2') {
    const b = find(BD, d.v);
    if (!bdOK(b)) { S.sheet = badgeSheet(b.id); FX.H('warn'); return 1 }
    else { const L = S.prof.bd || (S.prof.bd = []), i = L.indexOf(b.id); if (i >= 0) L.splice(i, 1); else if (L.length < 3) L.push(b.id); else tip('Eng ko\'pi bilan 3 ta nishon.'); saveProf(); FX.H('ok') }
    if (a == 'pbadge2') S.sheet = null; else { S.keep = 1; S.sheet = profSheet() }
    return 1;
  }
  if (a == 'prk') { S.sheet = rankSheet(); return 1 }
  if (a == 'pbd') { S.sheet = badgeSheet(d.v); return 1 }
  if (a == 'psave') { saveProf(); S.pv = {}; S.sheet = null; return 1 }
  if (a == 'pcancel') { S.pv = {}; S.sheet = null; return 1 }
  if (a == 'prm') { S.rm = !S.rm; sv('rm', S.rm); FX.setRM(S.rm); return 1 }
  if (a == 'lbm') { S.lbm = d.v; return 1 }
  return 0;
}
