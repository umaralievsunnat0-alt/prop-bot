/* prof.js: profil, nishonlar, ramka, avatar bezagi, effekt, ism uslubi, muharrir va Premium reyting.
   Holat (S, mine, streak, ld, sv, esc, TGU, tip) asosiy skriptdan olinadi. */

/* ---------- animatsiyali emoji (Google Noto, CC BY 4.0) ---------- */
const NOTO = { '🎯': '1f3af', '📈': '1f4c8', '🧠': '1f9e0', '⚡': '26a1', '🌙': '1f319', '⭐': '2b50', '🦅': '1f985', '🐺': '1f43a', '🐉': '1f409', '👑': '1f451', '💎': '1f48e', '🔥': '1f525', '🦁': '1f981', '🚀': '1f680', '🏆': '1f3c6', '💰': '1f4b0', '🐂': '1f402', '🦄': '1f984' };
const AS = '';
const STK = 'bull bear wolf dragon lion eagle tiger rocket trophy crown diamond coin_pile treasure_chest shield sword candles money_bag hourglass target phoenix shark fox owl knight_helmet crystal_ball key gauntlet medal lightning skull'.split(' ');
const STFREE = ['st:bull', 'st:bear', 'st:rocket', 'st:trophy'];
const isSt = v => typeof v == 'string' && v.indexOf('st:') == 0;
const SANIM = { dragon: 'br fire', wolf: 'sw frost', eagle: 'fl gold', phoenix: 'fl fire', lion: 'br gold', tiger: 'br fire', bear: 'br', bull: 'br fire', shark: 'sw frost', fox: 'sw fire', owl: 'fl', skull: 'sw', rocket: 'fy fire', crown: 'fy gold', diamond: 'sp frost', crystal_ball: 'sp frost', lightning: 'sp gold', trophy: 'fy gold', coin_pile: 'fy gold', treasure_chest: 'fy gold', money_bag: 'fy', shield: 'br', sword: 'sw', candles: 'fy', hourglass: 'sw', target: 'sp', knight_helmet: 'br', key: 'sw', gauntlet: 'br', medal: 'fy gold' };
function aem(ch, px, anim) {
  if (isSt(ch)) { const k = (SANIM[ch.slice(3)] || 'br').split(' '); return `<img class="stk a-${k[0]}${k[1] ? ' g-' + k[1] : ''}" width="${px}" height="${px}" alt="" loading="lazy" decoding="async" src="${AS}sticker_${ch.slice(3)}_256.webp">` }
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
  const bl = (p.bd || []), more = bl.length > 3 ? `<span class="bmore">+${bl.length - 3}</span>` : '';
  const bds = bl.slice(0, 3).map(id => `<span class="bdw" data-a="pbd" data-v="${id}">${badge(find(BD, id), { b: o.sm ? 32 : 34, on: true })}</span>`).join('') + more;
  const sa = o.sa !== undefined ? o.sa : S.premium;
  const rk = o.raw ? (p.rk || 1) : rankLvl(), anim = !o.sm && !o.raw;
  const rkChip = o.sm ? '' : `<span class="pill rkp" data-a="prk">${rkImg(rk, 18, 256)}<span>${RKN[rk - 1]}</span></span>`;
  return `<div class="pc ${fr.cls} ${o.sm ? 'sm' : ''} ${o.cls || ''}" ${o.tilt === false ? '' : 'data-tilt="7"'}><div class="bgl ${bg.cls}"${bgStyle(bg, anim)}></div><div class="scr"></div>${canv}${frc(fr)}
  <div class="pc-in">${o.lead || ''}${avatar(p, o.size || (o.sm ? 40 : 66), who)}<div class="pc-t"><div class="nm ${nm.cls}"><span>${esc(who.name)}</span>${aem(p.sym, o.sm ? 28 : 34, sa)}</div>${o.sm ? `<div class="sub">${rkImg(rk, 24, 256)}${o.title ? `<span class="pill">${esc(o.title)}</span>` : ''}${bds ? `<div class="bds cap">${bds}</div>` : ''}</div>` : `<div class="tt"><span class="pill">${esc(o.title || p.title || 'Treyder')}</span> ${rkChip}</div>${bds ? `<div class="bds ${o.raw ? 'cap' : ''}">${bds}</div>` : ''}`}</div>${o.trail || ''}</div></div>`;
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
  const on = BD.filter(bdOK), off = BD.filter(b => !bdOK(b)), n = on.length;
  const strip = on.concat(off).map(b => `<span class="bdw ${bdOK(b) ? 'got' : ''}" data-a="pbd" data-v="${b.id}">${badge(b, { b: 50, tilt: false })}</span>`).join('');
  return `<div class="card"><div class="row" style="margin-bottom:8px"><h2 style="margin:0">🏅 Nishonlar</h2><span class="small"><b style="color:var(--gold)">${n}</b> / ${BD.length} ochilgan</span></div>
  <div class="bstrip">${strip}</div>
  <button class="sec" data-a="bdall" style="width:100%;margin-top:8px">Hammasini ko'rish (${BD.length})</button></div>`;
}
function bdAllSheet() {
  const n = BD.filter(bdOK).length;
  return `<div class="row" style="margin-bottom:10px"><h2 style="margin:0">🏅 Barcha nishonlar</h2><span class="small">${n} / ${BD.length}</span></div><div class="small" style="margin-bottom:10px">Ochilmaganlari xira turadi. Bosib shartini ko'ring.</div>
  <div class="bgrid">${BD.map(b => `<div class="bd-tile ${bdOK(b) ? 'on' : ''}" data-a="pbd" data-v="${b.id}">${badge(b, { b: 56, tilt: true })}<b>${b.n}</b><span class="tier">${TIERN[b.tier]}</span></div>`).join('')}</div>
  <button class="sec" data-a="close" style="width:100%;margin-top:12px">Yopish</button>`;
}

/* ---------- v7: Jamoa (Reyting, Goyalar, Devor, Sertifikat) ---------- */
const SAMPLE = [
  { n: 'Qoplon-52', sym: 'st:dragon', bg: 'i9', fr: 'f3', dc: 'd6', nm: 'n2', rk: 9, bd: ['streak30', 'gmonth', 'premium'], m: 6.4 },
  { n: 'Sher-31', sym: 'st:lion', bg: 'i8', fr: 'f4', dc: 'd7', nm: 'n3', rk: 10, bd: ['t200', 'bestday'], m: 5.1 },
  { n: 'Mergan-23', sym: 'st:wolf', bg: 'i2', fr: 'f5', dc: 'd4', nm: 'n4', rk: 7, bd: ['streak7', 'plan10'], m: 3.8 },
  { n: 'Lochin-44', sym: 'st:eagle', bg: 'i3', fr: 'f1', dc: 'd5', nm: 'n5', rk: 6, bd: ['gweek'], m: 2.9 },
  { n: 'Bars-12', sym: 'st:phoenix', bg: 'i4', fr: 'f2', dc: 'd3', nm: 'n1', rk: 4, bd: ['first'], m: 2.2 },
  { n: 'Burgut-08', sym: 'st:tiger', bg: 'i10', fr: 'f1', dc: 'd2', nm: 'n0', rk: 3, bd: ['t50'], m: 1.7 },
  { n: 'Kamon-19', sym: 'st:fox', bg: 'i5', fr: 'f6', dc: 'd8', nm: 'n6', rk: 5, bd: ['first', 't10'], m: 1.5 },
  { n: 'Zulfiqor-07', sym: 'st:shark', bg: 'i6', fr: 'f7', dc: 'd9', nm: 'n7', rk: 4, bd: [], m: 1.2 },
  { n: 'Dono-61', sym: 'st:owl', bg: 'i7', fr: 'f8', dc: 'd10', nm: 'n8', rk: 3, bd: ['t10'], m: 0.9 },
  { n: 'Pahlavon-90', sym: 'st:bear', bg: 'i1', fr: 'f0', dc: 'd12', nm: 'n1', rk: 2, bd: [], m: 0.6 }
];
const POST_T = ['Discipline King', 'Sniper Elite', 'Trade Commander', 'Execution Master', 'Risk Master', 'Precision Trader', 'Strategy Master', 'Consistent Trader', 'Trade Specialist', 'Rising Trader'];
const CMS = [['rank', '🏆 Reyting'], ['ideas', '💡 Goyalar'], ['wall', '🧱 Devor'], ['cert', '🎓 Sertifikat']];
const WT = ['SL ni surdim', 'Overtrade qildim', 'Riskni oshirdim', 'Yangilikda kirdim', 'Qoplab olmoqchi boldim', 'Rejasiz kirdim', 'Boshqa'];
const IT = ['Tahlil jarayoni', 'Tajriba', 'Savol'];
const IDEAS = [
  { n: 'Sher-31', tag: 'Tahlil jarayoni', ti: 'Savdodan oldin 3 savol', tx: 'Kirishdan oldin uchta savolga javob beraman: 1) Katta taymfreymda narx qayerda turibdi? 2) Bugun muhim yangilik bormi? 3) Entry modelim shakllandimi? Uchtasiga ham ha bolmasa kirmayman. Narx emas, jarayon muhim.', f: 57, anon: 0 },
  { n: 'Qoplon-52', tag: 'Tajriba', ti: 'Prosatkadan keyin qanday tiklandim', tx: 'Hisob prosatkaga yaqinlashgach 3 kun savdo qilmadim va jurnalni boshidan korib chiqdim. Xatolarning yarmi bitta ekan: yangilikda kirish. Endi kalendarga qarab keyin kiraman.', f: 43, anon: 0 },
  { n: '', tag: 'Savol', ti: 'Consistency qoidasi bilan qanday ishlaysiz?', tx: 'Eng katta kunim foydaning katta qismini berib qoydi. Qolgan kunlarda lotni oshirmasdan davom etsam togrimi? Tajribangizni yozing.', f: 29, anon: 1 }
];
const WALL2 = [
  { n: 'Qoplon-52', t: 'SL ni surdim', w: 'Narx SL ga yaqinlashganda "yana bir oz kutay" deb uzoqqa surdim. Baribir tegdi, zarar ikki baravar boldi.', nx: 'SL ni faqat yaqinlashtiraman, uzoqlashtirmayman.', h: 48, m: 23, anon: 0 },
  { n: '', t: 'Yangilikda kirdim', w: 'CPI ga 5 daqiqa qolganda kirdim, spred ochilib SL ga tegdi.', nx: 'Muhim yangilikdan 30 daqiqa oldin savdo qilmayman.', h: 31, m: 40, anon: 1 },
  { n: 'Mergan-23', t: 'Qoplab olmoqchi boldim', w: 'Ikkita stopdan keyin lotni ikki baravar qildim. Kun limiti yarmi ketdi.', nx: 'Zarardan keyin 20 daqiqa tanaffus.', h: 62, m: 51, anon: 0 },
  { n: '', t: 'Rejasiz kirdim', w: 'Soat kech edi, zerikib kirib qoldim. Reja boyicha bu vaqtda savdo yoq edi.', nx: 'Soat 20:00 dan keyin terminalni yopaman.', h: 22, m: 37, anon: 1 }
];
const tInit = () => { if (S._t7) return; S._t7 = 1; S.cm = S.cm || 'rank'; S.pd = { w: '', nx: '', it: '', ix: '', cn: ld('certname', '') }; S.myW = ld('myW', []); S.myI = ld('myI', []); S.rx = ld('rx', {}); S.anon = ld('anon', true); S.itag = IT[0] };
const tgName = () => TGU.first_name || 'Treyder';
const fmtP = v => (v >= 0 ? '+' : '') + v.toFixed(1) + '%';
const myPct = () => { try { const n = new Date(); return mine.filter(t => { const d = new Date(t.ts); return d.getFullYear() == n.getFullYear() && d.getMonth() == n.getMonth() }).reduce((s, t) => s + (t.r || 0) * (t.risk || 1), 0) } catch (e) { return 0 } };
function readPost() { const g = id => document.querySelector('.sheet #' + id) || document.getElementById(id), M = { wt: 'w', wn: 'nx', it: 'it', ix: 'ix', cn: 'cn' }; tInit(); Object.keys(M).forEach(id => { if (g(id)) S.pd[M[id]] = g(id).value }) }
function chkPost(s) {
  if (/(https?:|www\.|t\.me|@\w|\.com\b|\.uz\b)/i.test(s)) return "Havola va @username yozib bo'lmaydi.";
  if (/\b(buy|sell|long|short|tp|sl|entry|kirish)\b\s*[:=@]?\s*\d/i.test(s) || /\b\d\.\d{3,5}\b/.test(s)) return "Kirish, SL, TP narxlarini yozmang. Bu yerda signal berilmaydi, faqat tajriba va tahlil jarayoni.";
  return '';
}
const au = (n, anon) => anon || !n ? `<span class="au"><span class="ava2 an">🕶</span><b>Anonim treyder</b></span>` : `<span class="au"><span class="ava2">${esc(n[0])}</span><b>${esc(n)}</b></span>`;
const rxb = (k, r, ic, tx, base) => { const key = k + ':' + r, on = !!S.rx[key]; return `<span class="${on ? 'on' : ''}" data-a="rx" data-k="${key}">${ic} ${tx}${base != null ? ' · ' + (base + (on ? 1 : 0)) : ''}</span>` };
const segCm = () => `<div class="seg2 cm">${CMS.map(c => `<span class="${S.cm == c[0] ? 'on' : ''}" data-a="cm" data-v="${c[0]}">${c[1]}</span>`).join('')}</div>`;

function vTeam() {
  tInit();
  const body = { rank: vRank, ideas: vIdeas, wall: vWall, cert: vCert }[S.cm] || vRank;
  return `<h1>Jamoa</h1><div class="sub">Reyting, g'oyalar, devor</div><div style="height:8px"></div>${segCm()}${body()}`;
}
function vRank() {
  const L = SAMPLE.slice().sort((a, b) => b.m - a.m), who = e => ({ name: e.n, photo: '', letter: '' });
  const sc = e => `<span class="sc" data-tick="${e.m}" data-dec="1" data-fmt="+{v}%">0</span>`;
  const pod = (e, i) => pcard({ raw: 1, p: e, who: who(e), title: POST_T[i], cls: i == 0 ? 'first' : '', tilt: true, sa: true, size: i == 0 ? 72 : 58, lead: '', trail: '' }).replace('<div class="pc-t">', `<div class="pc-t">${i == 0 ? '<img class="crown" src="crown.png" alt="">' : `<img class="medal" src="${i == 1 ? '2nd' : '3rd'}_place_medal.png" alt="">`}`).replace(/<\/div><\/div>$/, `${sc(e)}</div></div>`);
  const podH = `<div class="pod">${[1, 0, 2].map(i => pod(L[i], i)).join('')}</div>`;
  const rows = L.slice(3).map((e, i) => `<div class="lr" style="--i:${i}">${pcard({ raw: 1, p: e, who: who(e), title: POST_T[i + 3], sm: 1, canvas: false, sa: true, tilt: false, lead: `<span class="rk">${i + 4}</span>`, trail: sc(e) })}</div>`).join('');
  const mp = myPct(), gap = Math.max(0, L[9].m - mp);
  const me = `<div class="lr me-row" style="--i:${L.length}">${pcard({ sm: 1, canvas: false, sa: false, tilt: false, title: RKN[rankLvl() - 1], lead: '<span class="rk">—</span>', trail: `<span class="sc ${mp > 0 ? '' : 'sc-neg'}">${fmtP(mp)}</span>` })}</div>`;
  const pos = `<div class="card mypos"><div class="row"><div><div class="small">Bu oydagi hisob foizingiz</div><div class="b" style="font-size:24px;color:${mp >= 0 ? 'var(--ac)' : 'var(--bad)'}">${fmtP(mp)}</div></div><div style="text-align:right"><div class="small">Top 10 ga chiqish uchun</div><div class="b" style="color:var(--gold);font-size:15px">${gap > 0 ? "yana +" + gap.toFixed(1) + "% kerak" : 'Siz Top 10 dasiz'}</div></div></div><div class="prog" style="margin-top:10px"><i style="width:${Math.min(100, Math.max(0, mp / L[9].m * 100))}%"></i></div></div>`;
  return `<div class="card soon"><span style="font-size:22px">🚧</span><span>Haqiqiy reyting boshqa treyderlar yig'ilganda ochiladi (serverdan keyin). Quyida shunday <b>ko'rinadi</b>, ma'lumotlar <b>namuna</b>.</span></div>
  ${pos}<div class="cr">NAMUNA, HAQIQIY EMAS · BU OYDAGI HISOB FOIZI</div>${podH}${rows}${me}`;
}
function vIdeas() {
  const own = S.myI.map((x, i) => ({ n: tgName(), tag: x.tag, ti: x.ti, tx: x.tx, f: 0, anon: x.anon, mine: 1, k: 'im' + i }));
  const all = own.concat(IDEAS.map((x, i) => Object.assign({ k: 'i' + i }, x)));
  return `<div class="card soon"><span style="font-size:22px">💡</span><span>Tahlil jarayoni, tajriba va savollaringizni yozing. <b>Signal yo'q</b>: kirish, SL, TP narxlari yozilmaydi. Hozir namuna, yozganingiz faqat sizda ko'rinadi.</span></div>
  <button data-a="inew" style="width:100%;margin-bottom:12px">✍️ G'oya yozish</button>
  ${all.map(x => `<div class="post"><div class="row">${au(x.n, x.anon)}<span class="pill2">${x.tag}</span></div><div class="b" style="margin:9px 0 4px">${esc(x.ti)}</div><div class="ptx">${esc(x.tx)}</div>${x.mine ? '<div class="small" style="margin-top:8px">⏳ Admin tekshiradi</div>' : ''}<div class="rx">${rxb(x.k, 'f', '🔥', 'Foydali', x.f)}${rxb(x.k, 's', '🔖', 'Saqlash')}</div></div>`).join('')}`;
}
function vWall() {
  const own = S.myW.map((x, i) => ({ n: tgName(), t: x.t, w: x.w, nx: x.nx, h: 0, m: 0, anon: x.anon, mine: 1, k: 'wm' + i }));
  const all = own.concat(WALL2.map((x, i) => Object.assign({ k: 'w' + i }, x)));
  return `<div class="card soon"><span style="font-size:22px">🧱</span><span><b>Saboq devori.</b> Stop yegan sdelkangizdan saboq yozing, boshqalar ham xato qilmasin. Qolganlar <b>«Men ham»</b> yoki <b>«Foydali bo'ldi»</b> deb bosadi. Anonim yoki ismingiz bilan yozasiz. Hozir <b>namuna</b>, yozganingiz faqat sizda ko'rinadi.</span></div>
  <button data-a="wnew" style="width:100%;margin-bottom:12px">✍️ Saboq yozish</button>
  ${all.map(x => `<div class="post"><div class="row">${au(x.n, x.anon)}<span class="pill2">${x.t}</span></div><div class="lbl">Nima bo'ldi</div><div class="ptx">${esc(x.w)}</div><div class="lbl">Keyingi safar</div><div class="ptx">✅ ${esc(x.nx)}</div>${x.mine ? '<div class="small" style="margin-top:8px">⏳ Admin tekshiradi</div>' : ''}<div class="rx">${rxb(x.k, 'h', '👍', "Foydali bo'ldi", x.h)}${rxb(x.k, 'm', '🤝', 'Men ham', x.m)}</div></div>`).join('')}`;
}
const anonRow = () => `<label>Qanday ko'rinasiz?</label><div class="chips"><span class="chip ${S.anon ? 'on' : ''}" data-a="anon" data-v="1">🕶 Anonim</span><span class="chip ${!S.anon ? 'on' : ''}" data-a="anon" data-v="0">👤 ${esc(tgName())}</span></div>`;
function wallSheet2() {
  return `<h2>✍️ Saboq yozish</h2><label>Xato turi</label><div class="chips">${WT.map(t => `<span class="chip ${S.post.typ == t ? 'on' : ''}" data-a="wtype" data-v="${t}">${t}</span>`).join('')}</div>
  <label>Nima bo'ldi?</label><textarea id="wt" placeholder="Bir-ikki gap">${esc(S.pd.w)}</textarea><label>Keyingi safar nima qilasiz?</label><input id="wn" value="${esc(S.pd.nx)}" placeholder="Bitta qoida">${anonRow()}
  <div class="small" style="margin-top:8px">Havola, @username va narx (kirish, SL, TP) yozib bo'lmaydi. Avval admin tekshiradi.</div><div class="grid2" style="margin-top:12px"><button data-a="wsend">Yuborish</button><button class="sec" data-a="close">Bekor</button></div>`;
}
function ideaSheet() {
  return `<h2>💡 G'oya yozish</h2><label>Turi</label><div class="chips">${IT.map(t => `<span class="chip ${S.itag == t ? 'on' : ''}" data-a="itag" data-v="${t}">${t}</span>`).join('')}</div>
  <label>Sarlavha</label><input id="it" value="${esc(S.pd.it)}" placeholder="Qisqa nom"><label>Matn</label><textarea id="ix" placeholder="Tahlil jarayoni, tajriba yoki savol">${esc(S.pd.ix)}</textarea>${anonRow()}
  <div class="small" style="margin-top:8px">Signal yo'q: kirish, SL, TP narxlari, havola va @username yozib bo'lmaydi. Avval admin tekshiradi.</div><div class="grid2" style="margin-top:12px"><button data-a="isend">Yuborish</button><button class="sec" data-a="close">Bekor</button></div>`;
}
/* ---------- sertifikatlar (PROPWAY) ---------- */
const CT = [['Bronza', 'BRONZE', '#b8793a', 10], ['Kumush', 'SILVER', '#8d99a8', 30], ['Oltin', 'GOLD', '#d4a72c', 50]];
const CCAT = { risk: ['RISK MANAGEMENT ACHIEVEMENT', '#0f6b4f'], disc: ['TRADING DISCIPLINE ACHIEVEMENT', '#2457a6'], jrnl: ['TRADING JOURNAL ACHIEVEMENT', '#6b3fa0'] };
const TH = [.7, .8, .9], pc = x => Math.round(x * 100) + '%';
const okWhy = t => (t.why || '').trim().length >= 5, okPlan = t => !!t.plan, okMood = t => !!t.mood;
const shareOf = (a, f) => a.length ? a.filter(f).length / a.length : 0;
const CERTS = [
  { id: 'capital_protector', k: 'CP', cat: 'risk', t: 'CAPITAL PROTECTOR', d: "Kapitalini past risk va izchil yondashuv bilan himoya qilgan treyder.",
    ach: ti => "O'rtacha risk: " + [1, .8, .6][ti].toFixed(2) + '% yoki past',
    ev: (w, ti) => { const a = w.reduce((s, t) => s + t.risk, 0) / (w.length || 1); return { ok: a <= [1, .8, .6][ti], val: a.toFixed(2) + '%' } } },
  { id: 'risk_consistency', k: 'RC', cat: 'risk', t: 'RISK CONSISTENCY', d: "Savdolar davomida risk miqdorini barqaror saqlagan treyder.",
    ach: ti => "Risk o'zgaruvchanligi: belgilangan me'yorda (" + pc(TH[ti] + .0) + ')',
    ev: (w, ti) => { const r = w.map(t => t.risk).sort((a, b) => a - b), m = r[Math.floor(r.length / 2)] || 0, s = shareOf(w, t => Math.abs(t.risk - m) <= .25); return { ok: s >= [.7, .85, .95][ti], val: pc(s) } } },
  { id: 'post_loss_risk', k: 'PL', cat: 'risk', t: 'POST-LOSS RISK CONTROL', d: "Stop Loss'dan keyingi savdolarda ham risk nazoratini saqlagan treyder.", min: [2, 3, 5],
    ach: ti => "SL'dan keyingi risk nazorati: " + pc(TH[ti]) + '+',
    ev: (w, ti) => { const e = []; for (let i = 1; i < w.length; i++) if (w[i - 1].out == 'SL') e.push(w[i].risk <= w[i - 1].risk); const s = e.length ? e.filter(Boolean).length / e.length : 0; return { ok: e.length >= [2, 3, 5][ti] && s >= TH[ti], val: pc(s), ne: e.length, need: [2, 3, 5][ti], nm: 'SL dan keyingi sdelka' } } },
  { id: 'discipline_master', k: 'DM', cat: 'disc', t: 'DISCIPLINE MASTER', d: "Savdolarida trading rejasiga muntazam amal qilgan treyder.",
    ach: ti => 'Rejaga amal qilish: ' + pc(TH[ti]) + '+',
    ev: (w, ti) => { const s = shareOf(w, okPlan); return { ok: s >= TH[ti], val: pc(s) } } },
  { id: 'perfect_execution', k: 'PE', cat: 'disc', t: 'PERFECT EXECUTION', d: "Ketma-ket savdolarda belgilangan rejasini buzmasdan bajargan treyder.", N: [5, 10, 20],
    ach: ti => 'Ketma-ket ' + [5, 10, 20][ti] + ' ta savdo: HA',
    ev: (w, ti, all) => { let run = 0, best = 0; all.forEach(t => { run = okPlan(t) ? run + 1 : 0; best = Math.max(best, run) }); return { ok: best >= [5, 10, 20][ti], val: best + ' ta' } } },
  { id: 'journal_master', k: 'JM', cat: 'jrnl', t: 'JOURNAL MASTER', d: "Savdo jurnalini to'liq va muntazam yuritgan treyder.",
    ach: ti => 'Savdolarning ' + pc(TH[ti]) + '+ qismi to\'liq qayd etilgan',
    ev: (w, ti) => { const s = shareOf(w, t => okWhy(t) && okMood(t)); return { ok: s >= TH[ti], val: pc(s) } } },
  { id: 'analytical_trader', k: 'AT', cat: 'jrnl', t: 'ANALYTICAL TRADER', d: "Har bir savdosining sababini qayd etib, tahlilga e'tibor bergan treyder.",
    ach: ti => 'Savdo sabablarining ' + pc([.8, .9, 1][ti]) + ' qayd etilgan',
    ev: (w, ti) => { const s = shareOf(w, okWhy); return { ok: s >= [.8, .9, 1][ti], val: pc(s) } } },
  { id: 'emotional_awareness', k: 'EA', cat: 'jrnl', t: 'EMOTIONAL AWARENESS', d: "Savdo jarayonida o'z kayfiyatini kuzatib, jurnalga qayd etgan treyder.",
    ach: ti => 'Kayfiyat qaydlari: ' + pc([.8, .9, 1][ti]),
    ev: (w, ti) => { const s = shareOf(w, okMood); return { ok: s >= [.8, .9, 1][ti], val: pc(s) } } },
  { id: 'outcome_independent', k: 'OI', cat: 'disc', t: 'OUTCOME INDEPENDENT', d: "TP, SL va BE natijalarida ham reja intizomini bir xil saqlagan treyder.",
    ach: ti => 'TP / SL / BE bo\'yicha intizom: ' + pc(TH[ti]) + '+',
    ev: (w, ti) => { const g = ['TP', 'SL', 'BE'].map(o => w.filter(t => t.out == o)), need = [2, 2, 3][ti], okc = g.every(a => a.length >= need), ss = g.map(a => shareOf(a, okPlan)); return { ok: okc && ss.every(s => s >= TH[ti]), val: ss.map(pc).join(' / '), ne: Math.min.apply(null, g.map(a => a.length)), need, nm: 'har natijadan' } } },
  { id: 'loss_discipline', k: 'LD', cat: 'disc', t: 'LOSS DISCIPLINE', d: "Zarar bilan yakunlangan savdolarda ham trading rejasiga amal qilgan treyder.",
    ach: ti => 'SL savdolarda reja intizomi: ' + pc(TH[ti]) + '+',
    ev: (w, ti) => { const a = w.filter(t => t.out == 'SL'), need = [3, 5, 8][ti], s = shareOf(a, okPlan); return { ok: a.length >= need && s >= TH[ti], val: pc(s), ne: a.length, need, nm: 'SL sdelka' } } },
  { id: 'break_even_discipline', k: 'BD', cat: 'disc', t: 'BREAK-EVEN DISCIPLINE', d: "BE bilan yakunlangan savdolarda ham belgilangan rejaga amal qilgan treyder.",
    ach: ti => 'BE savdolarda reja intizomi: ' + pc(TH[ti]) + '+',
    ev: (w, ti) => { const a = w.filter(t => t.out == 'BE'), need = [2, 3, 5][ti], s = shareOf(a, okPlan); return { ok: a.length >= need && s >= TH[ti], val: pc(s), ne: a.length, need, nm: 'BE sdelka' } } }
];
const trSorted = () => mine.slice().sort((a, b) => a.ts - b.ts);
function certTier(c, ti, all) {
  const N = (c.N || [10, 30, 50])[ti], n = all.length, w = all.slice(-N), r = c.ev(w, ti, all);
  return Object.assign({ N, n, enough: n >= N }, r, { ok: n >= N && !!r.ok });
}
function certState(c) {
  const all = trSorted(), st = [0, 1, 2].map(ti => certTier(c, ti, all)); let best = -1; st.forEach((s, i) => { if (s.ok) best = i });
  return { st, best, n: all.length };
}
function certRec() { tInit(); if (!S.certs) S.certs = ld('certs', {}); return S.certs }
const certId = (c, ti, ts) => { let h = 5381; (c.id + ti + ts + Math.random()).split('').forEach(ch => h = ((h << 5) + h + ch.charCodeAt(0)) >>> 0); return 'PW-' + c.k + '-' + new Date(ts).getFullYear() + '-' + h.toString(36).toUpperCase().padStart(6, '0').slice(-6) };
function certCheck() {
  const R = certRec(); let ch = false;
  CERTS.forEach(c => {
    const s = certState(c), r = R[c.id] || (R[c.id] = { t: -1, ids: {}, ts: {} });
    if (s.best > r.t) {
      for (let L = r.t + 1; L <= s.best; L++) { r.ids[L] = certId(c, L, Date.now()); r.ts[L] = Date.now() }
      r.t = s.best; ch = true; (S._cq = S._cq || []).push({ id: c.id, t: s.best });
    }
  });
  if (ch) sv('certs', R);
}
const certName = () => (S.pd.cn || '').trim() || (S.public ? tgName() : '');
const fmtD = ts => { const d = new Date(ts); return String(d.getDate()).padStart(2, '0') + '.' + String(d.getMonth() + 1).padStart(2, '0') + '.' + d.getFullYear() };
function certCanvas(c, ti, name, id, ts, story, sample) {
  const W = story ? 1080 : 1920, H = story ? 1920 : 1080, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const x = cv.getContext('2d');
  const F = 'bold {s}px "Segoe UI","DejaVu Sans",Roboto,Arial,sans-serif', f = (s, b) => (b ? F : F.replace('bold ', '')).replace('{s}', s), cat = CCAT[c.cat], col = cat[1], tier = CT[ti];
  const wrap = (txt, maxW, size, bold) => { x.font = f(size, bold); const ws = txt.split(' '), L = []; let cur = ''; ws.forEach(w => { const t = cur ? cur + ' ' + w : w; if (x.measureText(t).width > maxW && cur) { L.push(cur); cur = w } else cur = t }); L.push(cur); return L };
  const fit = (txt, maxW, size, bold) => { while (size > 30) { x.font = f(size, bold); if (x.measureText(txt).width <= maxW) break; size -= 4 } return size };
  x.fillStyle = '#fff'; x.fillRect(0, 0, W, H); x.strokeStyle = '#dfe2e8'; x.lineWidth = 3; x.strokeRect(14, 14, W - 28, H - 28);
  x.fillStyle = '#111b30'; x.beginPath();
  if (story) { x.moveTo(0, 1500); x.lineTo(W, 1370); x.lineTo(W, H); x.lineTo(0, H) } else { x.moveTo(1500, 0); x.lineTo(W, 0); x.lineTo(W, H); x.lineTo(1350, H) } x.closePath(); x.fill();
  const medal = (cx, cy, r) => {
    const g = x.createRadialGradient(cx - r * .3, cy - r * .35, r * .1, cx, cy, r); g.addColorStop(0, '#fff6'); g.addColorStop(.35, tier[2]); g.addColorStop(1, '#0006');
    x.fillStyle = tier[2]; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
    x.strokeStyle = '#ffffffcc'; x.lineWidth = r * .06; x.beginPath(); x.arc(cx, cy, r * .82, 0, 7); x.stroke();
    x.fillStyle = '#fffd'; x.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .22 : r * .5; x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr) } x.closePath(); x.fill();
  };
  const logo = (lx, ly, k) => { x.fillStyle = '#111'; x.font = f(90 * k, 1); x.textAlign = 'left'; x.fillText('P', lx, ly + 70 * k); x.fillRect(lx + 105 * k, ly, 4 * k, 100 * k); x.font = f(54 * k, 1); x.fillText('PROPWAY', lx + 140 * k, ly + 68 * k) };
  x.textAlign = 'left';
  if (!story) {
    logo(100, 60, 1);
    x.fillStyle = '#111b30'; x.font = f(28); x.fillText(cat[0], 110, 262); x.fillStyle = col; x.fillRect(110, 285, 120, 8);
    const ts1 = fit(c.t, 1230, 112, 1); x.fillStyle = '#111b30'; x.font = f(ts1, 1); x.fillText(c.t, 110, 425);
    x.fillStyle = col; x.font = f(54, 1); x.fillText(tier[1] + ' LEVEL', 110, 505);
    x.fillStyle = '#6b7385'; x.font = f(28); x.fillText('THIS CERTIFICATE IS PROUDLY PRESENTED TO', 110, 598);
    const ns = fit(name, 1220, 100, 1); x.fillStyle = '#111b30'; x.font = f(ns, 1); x.fillText(name, 110, 700);
    x.fillStyle = col; x.fillRect(110, 748, 1226, 3);
    x.fillStyle = '#111b30'; wrap(c.d, 1226, 30).forEach((l, i) => { x.font = f(30); x.fillText(l, 110, 805 + i * 42) });
    x.fillStyle = '#6b7385'; x.font = f(22); x.fillText('ACHIEVEMENT', 110, 938); x.fillStyle = '#111b30'; x.font = f(28, 1); x.fillText(c.ach(ti), 110, 980);
    x.fillStyle = '#8a91a1'; x.font = f(18); x.fillText("Jurnal qaydlari asosida intizomni baholaydi. Haqiqiy savdoni mustaqil tasdiqlamaydi.", 110, 1038);
    medal(1650, 330, 130); x.fillStyle = '#fff'; x.textAlign = 'center'; x.font = f(34, 1); x.fillText(tier[1], 1650, 520); x.textAlign = 'left';
    x.fillStyle = '#fff'; x.font = f(44, 1); x.fillText('PROPWAY', 1515, 800); x.fillStyle = '#c8cedb'; x.font = f(20); x.fillText('TRADING JOURNAL', 1515, 840); x.fillText('& ACHIEVEMENTS', 1515, 868);
    x.fillStyle = '#9aa3b5'; x.font = f(20); x.fillText('ISSUED', 1515, 925); x.fillStyle = '#fff'; x.font = f(28, 1); x.fillText(fmtD(ts), 1515, 958);
    x.fillStyle = '#9aa3b5'; x.font = f(20); x.fillText('CERTIFICATE ID', 1515, 1005); x.fillStyle = '#fff'; x.font = f(28, 1); x.fillText(id, 1515, 1040);
  } else {
    logo(80, 90, 1);
    x.fillStyle = '#111b30'; x.font = f(30); x.fillText(cat[0], 80, 330); x.fillStyle = col; x.fillRect(80, 352, 130, 9);
    const L = wrap(c.t, 920, 104, 1); x.fillStyle = '#111b30'; x.font = f(104, 1); L.forEach((l, i) => x.fillText(l, 80, 470 + i * 116));
    const y2 = 470 + L.length * 116 + 10; x.fillStyle = col; x.font = f(56, 1); x.fillText(tier[1] + ' LEVEL', 80, y2);
    medal(540, y2 + 210, 120);
    x.fillStyle = '#6b7385'; x.font = f(28); x.fillText('THIS CERTIFICATE IS PROUDLY PRESENTED TO', 80, 1122);
    const ns = fit(name, 920, 92, 1); x.fillStyle = '#111b30'; x.font = f(ns, 1); x.fillText(name, 80, 1215);
    x.fillStyle = col; x.fillRect(80, 1243, 920, 3); x.fillStyle = '#111b30'; wrap(c.d, 920, 32).slice(0, 2).forEach((l, i) => { x.font = f(32); x.fillText(l, 80, 1295 + i * 44) });
    x.fillStyle = '#9aa3b5'; x.font = f(24); x.fillText('ACHIEVEMENT', 80, 1590); x.fillStyle = '#fff'; wrap(c.ach(ti), 920, 34, 1).slice(0, 2).forEach((l, i) => { x.font = f(34, 1); x.fillText(l, 80, 1634 + i * 44) });
    x.fillStyle = '#fff'; x.font = f(60, 1); x.fillText('PROPWAY', 80, 1746); x.fillStyle = '#c8cedb'; x.font = f(24); x.fillText('TRADING JOURNAL & ACHIEVEMENTS', 80, 1782);
    x.fillStyle = '#6b7385'; x.font = f(22); x.fillText("Jurnal qaydlari asosida intizomni baholaydi. Haqiqiy savdoni mustaqil tasdiqlamaydi.", 80, 1392 - 22);
    x.fillStyle = '#9aa3b5'; x.font = f(22); x.fillText('CERTIFICATE ID', 80, 1836); x.fillStyle = '#fff'; x.font = f(30, 1); x.fillText(id, 80, 1872);
    x.textAlign = 'right'; x.fillStyle = '#9aa3b5'; x.font = f(22); x.fillText('ISSUED', 1000, 1836); x.fillStyle = '#fff'; x.font = f(30, 1); x.fillText(fmtD(ts), 1000, 1872); x.textAlign = 'left';
  }
  if (sample) { x.save(); x.translate(W / 2, H / 2); x.rotate(-.5); x.fillStyle = '#11182714'; x.textAlign = 'center'; x.font = f(story ? 230 : 280, 1); x.fillText('NAMUNA', 0, 80); x.restore() }
  return cv.toDataURL('image/png');
}
const mdl = (ti, on) => `<i class="mdl ${on ? 'on' : ''}" style="--mc:${CT[ti][2]}"></i>`;
function certProg(c, s) {
  const nx = s.best + 1; if (nx > 2) return '<span class="cg">✅ Eng yuqori daraja olingan</span>';
  const t = s.st[nx], extra = t.need ? ` · ${t.nm}: ${Math.min(t.ne || 0, t.need)} / ${t.need}` : '';
  return `${CT[nx][0]} uchun: ${Math.min(t.n, t.N)} / ${t.N} sdelka${extra}${t.n ? ' · hozir ' + t.val : ''}`;
}
function vCert() {
  certCheck(); const R = certRec(), got = CERTS.filter(c => R[c.id].t >= 0).length;
  const grp = [['risk', 'Risk nazorati'], ['disc', 'Intizom'], ['jrnl', 'Jurnal']].map(g => `<div class="small" style="margin:14px 2px 6px;letter-spacing:.5px;text-transform:uppercase">${g[1]}</div>` + CERTS.filter(c => c.cat == g[0]).map(c => {
    const s = certState(c), r = R[c.id]; return `<div class="card ccard ${r.t >= 0 ? 'got' : ''}" data-a="cd" data-v="${c.id}" style="--cc:${CCAT[c.cat][1]}"><div class="row"><div><div class="b" style="font-size:15px">${c.t}</div><div class="small" style="margin-top:3px">${r.t >= 0 ? '🏅 ' + CT[r.t][0] + ' daraja olingan' : '🔒 Hali ochilmagan'}</div></div><div class="mdls">${[0, 1, 2].map(i => mdl(i, r.t >= i)).join('')}</div></div><div class="small" style="margin-top:6px">${certProg(c, s)}</div></div>`
  }).join('')).join('');
  return `<div class="card soon"><span style="font-size:22px">🎓</span><span><b>PROPWAY sertifikatlari.</b> Jurnalingizdagi qaydlar asosida intizomingizni baholaydi: Bronza, Kumush, Oltin. Hozir <b>${got} / ${CERTS.length}</b> ochilgan.</span></div>
  <div class="card"><label style="margin-top:0">Sertifikatdagi ism</label><input id="cn" value="${esc(S.pd.cn || (S.public ? tgName() : ''))}" placeholder="Ismingiz yoki taxallus"><div class="small" style="margin-top:6px">Ismingizni kiriting, so'ng sertifikatni bosing.</div></div>${grp}
  <div class="small" style="margin:14px 2px;line-height:1.55">Sertifikatlar jurnal qaydlariga asoslangan intizomni baholaydi, haqiqiy savdolarni mustaqil tasdiqlamaydi. Ma'lumot yetishmasa, sertifikat berilmaydi (bu "bajarmadi" degani emas).</div>`;
}
function certDetail(id) {
  const c = CERTS.find(x => x.id == id), s = certState(c), r = certRec()[id], cat = CCAT[c.cat];
  const rows = [0, 1, 2].map(i => `<div class="trow ${r.t >= i ? 'ok' : ''}">${mdl(i, r.t >= i)}<div><div class="b" style="font-size:14px">${CT[i][0]} · ${(c.N || [10, 30, 50])[i]} ${c.N ? 'ketma-ket' : 'sdelka'}</div><div class="small">${c.ach(i)}</div></div><span>${r.t >= i ? '✅' : '⬜'}</span></div>`).join('');
  const has = r.t >= 0;
  return `<div class="row"><h2 style="margin:0;font-size:18px">${c.t}</h2><span class="pill2" style="color:${cat[1]};border-color:${cat[1]}66;background:${cat[1]}18">${cat[0].split(' ')[0]} ${cat[0].split(' ')[1]}</span></div>
  <div class="small" style="margin:8px 0 12px;line-height:1.55">${c.d}</div>${rows}<div class="small" style="margin:10px 0">${certProg(c, s)}</div>
  ${has ? `<div class="small" style="margin-bottom:8px">ID: <b>${r.ids[r.t]}</b></div>` : ''}
  <label>Sertifikatdagi ism</label><input id="cn" value="${esc(S.pd.cn || (S.public ? tgName() : ''))}" placeholder="Ismingiz yoki taxallus">
  <div class="grid2" style="margin-top:12px"><button data-a="cimg" data-v="${id}" data-f="land">🖼 Gorizontal</button><button data-a="cimg" data-v="${id}" data-f="story">📱 Story</button></div>
  <div class="small" style="margin-top:8px">${has ? 'Eng yuqori olgan darajangiz uchun rasm tayyorlanadi.' : 'Hali ochilmagan: rasm "NAMUNA" belgisi bilan chiqadi.'}</div><button class="sec" data-a="close" style="width:100%;margin-top:10px">Yopish</button>`;
}
function certSheet(id) {
  return `<h2>🎓 Sertifikat</h2>${S.certUrl ? `<img class="certimg" src="${S.certUrl}" alt="">` : '<div class="small">Tayyorlanmoqda…</div>'}<div class="small" style="margin:8px 0;line-height:1.6">Rasmni bosib turing va «Saqlash» ni tanlang. Chiqmasa, ekran suratini oling.</div><div class="grid2"><button class="sec" data-a="cd" data-v="${id}">‹ Orqaga</button><button class="sec" data-a="close">Yopish</button></div>`;
}
function unlockSheet(id, ti, ex) {
  const c = CERTS.find(x => x.id == id), r = certRec()[id], t = CT[ti], N = (c.N || [10, 30, 50])[ti];
  return `<div data-pop="1" class="unl" style="--mc:${t[2]}"><div class="unl-h">🏆 ACHIEVEMENT UNLOCKED <span>NEW</span></div><div class="bigm"><i></i></div>
  <h2 style="margin:12px 0 2px;text-align:center">${c.t}</h2><div class="unl-l" style="color:${t[2]}">${t[1]} LEVEL</div><div class="small" style="text-align:center;letter-spacing:.8px">PROPWAY CERTIFIED ACHIEVEMENT</div>
  <div class="unl-p">${N} / ${N}</div><div class="small" style="text-align:center">${c.ach(ti)}</div><div class="small" style="text-align:center;margin-top:8px">CERTIFICATE ID: <b>${r.ids[ti]}</b></div>
  <div style="text-align:center;margin:12px 0;line-height:1.5">Tabriklaymiz! Siz <b>${t[0]}</b> darajadagi <b>${c.t}</b> sertifikatini qo'lga kiritdingiz.</div>
  ${ex ? `<div class="small" style="text-align:center;margin-bottom:10px">Yana <b>${ex} ta</b> sertifikat ochildi. Hammasi «Jamoa → Sertifikat» bo'limida.</div>` : ''}<div class="grid2"><button data-a="cimg" data-v="${id}" data-f="story">📱 Story</button><button class="sec" data-a="close">Yopish</button></div></div>`;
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
    certCheck();
    if (!S.sheet && S._cq && S._cq.length && !S._cqb) { S._cqb = 1; const q = S._cq.shift(), ex = S._cq.length; S._cq.length = 0; setTimeout(() => { S._cqb = 0; if (!S.sheet && !document.querySelector('.sheet')) { S.sheet = unlockSheet(q.id, q.t, ex); render() } else S._cq.unshift(q) }, 700) }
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
  if (a == 'bdall') { S.sheet = bdAllSheet(); return 1 }
  if (a == 'pbd') { S.sheet = badgeSheet(d.v); return 1 }
  if (a == 'psave') { saveProf(); S.pv = {}; S.sheet = null; return 1 }
  if (a == 'pcancel') { S.pv = {}; S.sheet = null; return 1 }
  if (a == 'prm') { S.rm = !S.rm; sv('rm', S.rm); FX.setRM(S.rm); return 1 }
  if (a == 'lbm') { S.lbm = d.v; return 1 }
  tInit();
  if (a == 'cm') { S.cm = d.v; return 1 }
  if (a == 'anon') { S.anon = d.v == '1'; sv('anon', S.anon); S.sheet = S._asht == 'i' ? ideaSheet() : wallSheet2(); return 1 }
  if (a == 'rx') { S.rx[d.k] = !S.rx[d.k]; sv('rx', S.rx); FX.H('ok'); return 1 }
  if (a == 'wnew') { S._asht = 'w'; S.sheet = wallSheet2(); return 1 }
  if (a == 'wtype') { S.post.typ = d.v; S._asht = 'w'; S.sheet = wallSheet2(); return 1 }
  if (a == 'inew') { S._asht = 'i'; S.sheet = ideaSheet(); return 1 }
  if (a == 'itag') { S.itag = d.v; S._asht = 'i'; S.sheet = ideaSheet(); return 1 }
  if (a == 'wsend') {
    const w = S.pd.w.trim(), nx = S.pd.nx.trim(), bad = chkPost(w + ' ' + nx);
    if (w.length < 15 || nx.length < 5) { tip("Nima bo'lganini va keyingi safar nima qilishingizni yozing."); S.sheet = wallSheet2(); return 1 }
    if (bad) { tip(bad); S.sheet = wallSheet2(); return 1 }
    S.myW.unshift({ t: S.post.typ, w, nx, anon: S.anon }); sv('myW', S.myW); S.pd.w = S.pd.nx = ''; S.sheet = null; S.cm = 'wall'; FX.H('ok');
    tip("Yuborildi. Admin tekshirgach hammaga ko'rinadi. Hozircha namuna rejim: faqat sizda ko'rinadi."); return 1;
  }
  if (a == 'isend') {
    const ti = S.pd.it.trim(), tx = S.pd.ix.trim(), bad = chkPost(ti + ' ' + tx);
    if (ti.length < 4 || tx.length < 25) { tip('Sarlavha va kamida bir-ikki gap matn yozing.'); S.sheet = ideaSheet(); return 1 }
    if (bad) { tip(bad); S.sheet = ideaSheet(); return 1 }
    S.myI.unshift({ tag: S.itag, ti, tx, anon: S.anon }); sv('myI', S.myI); S.pd.it = S.pd.ix = ''; S.sheet = null; S.cm = 'ideas'; FX.H('ok');
    tip("Yuborildi. Admin tekshirgach hammaga ko'rinadi. Hozircha namuna rejim: faqat sizda ko'rinadi."); return 1;
  }
  if (a == 'cd') { S.sheet = certDetail(d.v); return 1 }
  if (a == 'cimg') {
    const c = CERTS.find(x => x.id == d.v), r = certRec()[c.id], has = r.t >= 0, ti = has ? r.t : 2, nm = certName() || (has ? '' : 'Ismingiz');
    sv('certname', S.pd.cn);
    if (!nm) { tip('Avval sertifikatdagi ismingizni yozing.'); S.sheet = certDetail(c.id); return 1 }
    S.certUrl = ''; S.sheet = certSheet(c.id);
    setTimeout(() => { S.certUrl = certCanvas(c, ti, nm, has ? r.ids[ti] : 'PW-' + c.k + '-2026-XXXXXX', has ? r.ts[ti] : Date.now(), d.f == 'story', !has); document.querySelectorAll('.sheet').forEach(x => x.remove()); S.sheet = certSheet(c.id); render() }, 30);
    return 1;
  }
  return 0;
}
