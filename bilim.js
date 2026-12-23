/* bilim.js: kurs, lugat va shot testi. Matnlar botdagi extra.py va kb.py bilan bir xil. */
const COURSE = [
 [
  "Prop nima va nega kerak",
  "Prop firma sizga 100K, 200K kabi hisob beradi. Bu simulyatsiya (demo) boladi, lekin foydani real yechib olasiz.\n\nMisol: 100K shotda 10% prosatka bolsa, siz 10.000$ ni boshqarasiz. Qolgan 90.000$ oddiy raqamlar.\n\nReal depozitdan farqi: sliv qilsangiz real pul yoqotmaysiz, faqat shot narxini yoqotasiz. Real 10K bilan slivdan keyin esa 10K ketgan.\n\nProp sizni intizomli, riskni boshqara oladigan treyder qilib tarbiyalaydi. Bu uning asosiy foydasi.\n\nFutures va CFD riskli. Foyda kafolati yoq."
 ],
 [
  "Prosatka va limitlar",
  "Prop firmada 2 ta asosiy chegara bor: kunlik va umumiy minus chegarasi. Chegaraga urilsangiz shot kuyadi.\n\nIkki xil boladi:\n- Balance based: chegara boshlangich balansga qarab turadi\n- Trailing: chegara foyda bilan birga yuqoriga siljiydi, pastga qaytmaydi\n\nMisol (taxminiy): 100K shotda 5% chegara bolsa, 95K ga tushirmaslik kerak. Trailing bolsa va balans 105K ga chiqsa, chegara 100K ga kotariladi.\n\nAniq foizlar har firmada boshqacha. Imtihonni boshlashdan oldin qoidalarni oqing (botda 📚 Qoidalar bor)."
 ],
 [
  "Risk va lot hajmi",
  "Har sdelkada balansning kichik foizini risk qilasiz. Kopchilik 0.5% dan 1% gacha ishlatadi, lekin buni ozingiz hal qilasiz.\n\nNega? Ketma-ket 5 ta stop bolishi mumkin. Har biri 1% bolsa, 5% ketadi. Har biri 3% bolsa, shot kuygan.\n\nLot hajmi stop uzunligiga bogliq: stop uzun bolsa lot kichik, stop qisqa bolsa lot kattaroq. Riskni lotga botdagi 🧮 Kalkulyator aylantirib beradi.\n\nStop-loss ni sdelka ochilishi bilan qoying va surmang."
 ],
 [
  "Entry model",
  "Entry model bu marketdagi aniq bir strukturani tanlab, shunga qarab savdoga kirish.\n\nHar kuni boshqa narsa bilan kirsangiz, nima ishlayotganini hech qachon bilmaysiz. Bitta modelni tanlab, kamida bir necha oy shuni savdo qiling.\n\nQoida oddiy: modelingiz korinmasa, kirmaysiz. Yoq joydan entry qidirish overtradega olib keladi.\n\nModelingizni 3-5 ta gap bilan yozib qoying: qayerda kirasiz, stop qayerda, qachon chiqasiz."
 ],
 [
  "Trade jurnal",
  "Jurnal sizga haftalik va oylik statistikani va xatolarni aniq korsatib beradi. Jurnalsiz trading plan tuzib bomaydi.\n\nHar sdelkaga yozing: nega kirdingiz, qanday kayfiyatda edingiz, rejaga amal qildingizmi, natija.\n\nBotdagi 📒 Jurnal oldin va keyin yozishga imkon beradi, rasm yoki TradingView havolasi bilan.\n\nBir haftadan keyin statistikaga qarang: qaysi kayfiyatda minus kopayadi? Rejadan chiqqan sdelkalar qanday?"
 ],
 [
  "Trading plan va skip days",
  "Trading plan jurnaldagi statistikadan tuziladi. Unda bor boladi:\n- har sdelkaga risk\n- kunlik va haftalik yoqotish chegarasi\n- kuniga eng kopi nechta sdelka\n- skip days (savdo qilmaydigan kunlar)\n\nSkip day masalan yangilik kuni yoki limit tugagan kun. Nol minusdan yaxshi.\n\nBotda 📋 Rejam bolimida qoidalaringizni yozing, savdodan oldin ☑️ chek-list otasiz."
 ],
 [
  "Psixologiya va overtrade",
  "Kopchilik zararni strategiyada qidiradi, aslida sabab overtrade: haddan tashqari kop savdo.\n\nFoydani yana bozorga qaytarib berish, olgan qarzni qaytarib berishdek.\n\nTilt: zarardan keyin jahl bilan qoplab olishga urinish. Shunda risk va sdelka soni oshadi.\n\nYechim:\n1. Kunlik limit va sdelka sonini belgilang\n2. Zarardan keyin tanaffus qiling\n3. Har kuni 🌃 kechki xulosa yozing\n\nTrading bu marafon: tez borish emas, sekin bolsa ham yetib borish muhim."
 ]
];
const GL = [
 [
  "Prosatka",
  "Drawdown. Hisobdan qancha minus qilish mumkinligi chegarasi. Kunlik va umumiy boladi. Chegaradan oshsangiz shot kuyadi."
 ],
 [
  "Trailing",
  "Minus chegarasi foyda bilan birga yuqoriga siljiydi va pastga qaytmaydi. Masalan 100K shotda 5% bolsa, chegara 95K. Balans 105K bolsa chegara 100K ga kotariladi."
 ],
 [
  "Balance based",
  "Minus chegarasi boshlangich balansga qarab turadi va siljimaydi. Oddiy 2 etapli shotlarda kopincha shunday."
 ],
 [
  "Consistency rule",
  "Izchillik qoidasi. Eng katta kunlik foyda ÷ jami foyda × 100. Masalan 10 kunda $10,000 foyda, eng katta kun $2,100 bolsa, 21%. Qoidada chegara 20% bolsa, pul yecha olmaysiz. Aniq foizni firma qoidasidan tekshiring."
 ],
 [
  "Sliv",
  "Hisobni kuydirish, ya'ni minus chegarasiga urilib shotni yoqotish."
 ],
 [
  "Pul yechish",
  "Payout. Funded shotdan foydani yechib olish. Shartlar (minimal foyda, kunlar soni, ulush) har firmada boshqacha, qoidalardan tekshiring."
 ],
 [
  "Imtihon",
  "Challenge. Funded shot olish uchun otiladigan bosqich (1 yoki 2 etap). Foyda maqsadi va minus chegarasi bor."
 ],
 [
  "Funded shot",
  "Imtihondan otgandan keyin beriladigan hisob. Pul yechish shu shotdan boladi."
 ],
 [
  "Propshot",
  "Prop firmadan olingan hisob. Qisqacha shot. Bu simulyatsiya (demo) boladi, lekin foyda real yechiladi."
 ],
 [
  "Sdelka",
  "Bitta savdo. Ochilishidan yopilishigacha."
 ],
 [
  "Stop-loss (SL)",
  "Zararni cheklovchi buyruq. Narx shu darajaga kelsa, sdelka avtomatik yopiladi. SL ni qoyish kerak, surish kerak emas."
 ],
 [
  "Take-profit (TP)",
  "Foydani yopuvchi buyruq. Narx shu darajaga kelsa, sdelka foyda bilan yopiladi."
 ],
 [
  "Risk",
  "Bitta sdelkada qancha pul yoqotishga tayyorsiz. Odatda balansning foizi bilan olinadi."
 ],
 [
  "R (R:R)",
  "R bu bitta sdelkadagi risk. +2R degani risk qilgan pulingizdan 2 baravar foyda. R:R 1:2 degani 1 ga risk, 2 ga foyda."
 ],
 [
  "Winrate",
  "Foyda bilan yopilgan sdelkalar ulushi. Yolgiz ozi hech narsa bildirmaydi, R:R bilan birga qaraladi."
 ],
 [
  "Lot",
  "Savdo hajmi. Lot qancha katta bolsa, har pips shuncha qimmat."
 ],
 [
  "Pips",
  "Narxning eng kichik harakat birligi (valyuta juftliklarida). Lot bilan birga pul qiymatini beradi."
 ],
 [
  "Swap",
  "Sdelkani tundan keyin ushlab tursangiz olinadigan yoki beriladigan haq. Qiymati juftlikka, yonalishga va kunga qarab ozgaradi, platformada tekshiring."
 ],
 [
  "Komissiya",
  "Har sdelkaga olinadigan haq. Hisob turiga qarab boladi."
 ],
 [
  "Spred",
  "Sotib olish va sotish narxi orasidagi farq. Yangilik paytida kengayadi."
 ],
 [
  "Entry model",
  "Marketdagi aniq bir strukturani tanlab, shunga qarab savdoga kirish. Qoidasi aniq bolishi kerak."
 ],
 [
  "Trade jurnal",
  "Har sdelkani yozib borish. Oylik va haftalik statistika va xatolarni korsatadi. Jurnalsiz trading plan tuzib bomaydi."
 ],
 [
  "Trading plan",
  "Jurnaldagi statistikaga qarab tuzilgan qoidalar: risk, kunlik va haftalik limit, skip days."
 ],
 [
  "Skip day",
  "Savdo qilmaydigan kun. Masalan yangilik kuni yoki limit tugagan kun. Nol minusdan yaxshi."
 ],
 [
  "Overtrade",
  "Yoq joydan entry qidirib, haddan tashqari kop sdelka ochish. Propda shotni kuydirishning eng keng tarqalgan sababi."
 ],
 [
  "Tilt",
  "Zarardan keyin jahl bilan qoplab olishga urinish. Bunda risk va sdelka soni oshib ketadi."
 ]
];
const QUIZ = [
 [
  "Tajribangiz qanday?",
  [
   "Yangi boshlayman",
   "Imtihondan ota olmayapman",
   "Imtihondan otganman"
  ]
 ],
 [
  "Kuniga qancha vaqt ajrata olasiz?",
  [
   "1-2 soat",
   "3-5 soat",
   "Kun boyi"
  ]
 ],
 [
  "Birinchi shotga qancha ajratmoqchisiz?",
  [
   "Kichik summa",
   "Ortacha",
   "Yaxshi summa"
  ]
 ],
 [
  "Zarar bolganda nima qilasiz?",
  [
   "Tanaffus qilaman",
   "Qoplab olishga urinaman",
   "Bazan shunday, bazan boshqacha"
  ]
 ]
];

/* javoblar: [tajriba, vaqt, summa, zarar] raqamlari */
function pickText(a) {
  const L = ['Sizga firma nomini emas, shot turini aytaman, chunki bu muhimroq.'];
  L.push(a[0] < 2 ? '👉 <b>Oddiy 2 etapli shot.</b> Qiynalib otsangiz ham keyin bemalol ishlaysiz. Tayyor funded shotlardagi qoidalar (consistency, trailing) boshlovchiga qiyin.'
    : '👉 <b>Oddiy 2 etapli shot</b> yoki sinab korish uchun kichikroq shot. Qoidalarni oqing, ayniqsa pul yechish shartlarini.');
  if (a[2] == 0) L.push('Kichik shotdan boshlash maqul: xato qilsangiz kam yoqotasiz.');
  if (a[3] == 1) L.push('⚠️ Zarardan keyin qoplab olishga urinish shotni eng tez kuydiradi. Avval 📋 reja va ☑️ chek-list bilan boshlang.');
  if (a[1] == 0) L.push('Vaqtingiz kam bolsa, kuniga bitta sessiya va 1-2 ta sdelka yetadi.');
  return L.map(x => `<p>${x}</p>`).join('') + '<div class="small">Bu maslahat, kafolat emas. Prop va CFD riskli. Qaror ozingizniki.</div>';
}

/* ---------- kurs ---------- */
const readDays = () => ld('kurs', []);
function courseSheet() {
  const R = readDays();
  return `<h2>🎓 7 kunlik kurs</h2><div class="small" style="margin-bottom:6px">Har kuni bitta dars oqing, 2 daqiqa. Oqilgan: <b>${R.length} / ${COURSE.length}</b></div>
  <div class="menu">${COURSE.map((c, i) => `<a data-a="kun" data-v="${i}"><span>${R.includes(i) ? '✅' : '📘'} ${i + 1}-kun · ${esc(c[0])}</span><span class="small">›</span></a>`).join('')}</div>
  <div class="small" style="margin-top:10px">Bilim berish uchun, moliyaviy maslahat emas.</div><button class="sec" data-a="close" style="margin-top:12px;width:100%">Yopish</button>`;
}
function daySheetK(i) {
  const c = COURSE[i], R = readDays(), last = i == COURSE.length - 1;
  if (!R.includes(i)) sv('kurs', R.concat(i));
  return `<div class="small">${i + 1}-kun / ${COURSE.length}</div><h2>${esc(c[0])}</h2><div class="dars">${esc(c[1])}</div>${last ? '<div class="b" style="margin-top:12px">🎉 Kurs tugadi. Endi rejangizni tuzing: Profil, Rejam.</div>' : ''}
  <div class="grid2" style="margin-top:14px"><button class="sec" data-a="open" data-v="course">‹ Kurs</button>${last ? '<button data-a="close">Yopish</button>' : `<button data-a="kun" data-v="${i + 1}">Keyingi dars ›</button>`}</div>`;
}

/* ---------- shot testi ---------- */
function quizSheet() {
  const a = S.qz || (S.qz = []), i = a.length, H = '<h2>🧭 Qaysi shot menga mos?</h2>';
  if (i < QUIZ.length) return `${H}<div class="small">${i + 1}-savol / ${QUIZ.length}</div><div class="b" style="margin:8px 0 12px;font-size:16px">${QUIZ[i][0]}</div>
  ${QUIZ[i][1].map((o, j) => `<button class="sec" data-a="qz" data-v="${j}" style="width:100%;margin-bottom:8px;text-align:left">${o}</button>`).join('')}<button class="sec" data-a="${i ? 'qzb' : 'close'}" style="width:100%;margin-top:6px;opacity:.7">${i ? '‹ Orqaga' : 'Yopish'}</button>`;
  return `${H}<div class="dars natija">${pickText(a)}</div><div class="grid2" style="margin-top:14px"><button class="sec" data-a="qz0">🔁 Qaytadan</button><button data-a="close">Yopish</button></div>`;
}

/* ---------- lot kalkulyatori (hisob botdagi bilan bir xil) ---------- */
const INS = { fx: ['EURUSD, GBPUSD', 'Stop (pips)', 10, 20], xau: ['XAUUSD', 'Stop (narx farqi, $)', 100, 5], cus: ['Boshqa', 'Stop (pips yoki punkt)', 0, 20] };
function lotSheet() {
  const k = S.ins || (S.ins = 'fx'), I = INS[k], v = S.lot || (S.lot = { b: 50000, r: 1, p: '' });
  return `<h2>🎯 Lot kalkulyatori</h2><div class="chips" style="margin-bottom:8px">${Object.keys(INS).map(x => `<span class="chip ${x == k ? 'on' : ''}" data-a="ins" data-v="${x}">${INS[x][0]}</span>`).join('')}</div>
  <div class="grid2"><div><label>Balans ($)</label><input id="lb" type="number" inputmode="decimal" value="${v.b}" oninput="lc()"></div><div><label>Risk (%)</label><input id="lr" type="number" inputmode="decimal" value="${v.r}" step="0.1" oninput="lc()"></div></div>
  ${k == 'cus' ? `<label>1 lotda 1 pips necha $ turadi?</label><input id="lp" type="number" inputmode="decimal" value="${v.p}" placeholder="Platformadagi kontrakt malumotidan" oninput="lc()">` : ''}
  <label>${I[1]}</label><input id="ls" type="number" inputmode="decimal" value="${I[3]}" oninput="lc()">
  <div class="card" style="margin-top:12px;text-align:center"><div class="small">Lot hajmi</div><div class="big g" id="lo">-</div><div class="small" id="lx"></div></div>
  <div class="small">Taxminiy hisob. Kontrakt qiymatini platformada tekshiring, u firmaga qarab farq qiladi.</div><button class="sec" data-a="close" style="margin-top:12px;width:100%">Yopish</button>`;
}
window.lc = () => {
  const n = id => { const e = document.getElementById(id); return e ? parseFloat(String(e.value).replace(',', '.')) || 0 : 0 }, k = S.ins || 'fx';
  S.lot = { b: n('lb'), r: n('lr'), p: n('lp') || (S.lot || {}).p || '' };
  const usd = n('lb') * n('lr') / 100, per = k == 'cus' ? n('lp') : INS[k][2], s = n('ls'), ok = usd > 0 && per > 0 && s > 0, lot = ok ? Math.floor(usd / (s * per) * 100 + 1e-9) / 100 : 0;
  $('#lo').textContent = !ok ? '-' : lot < .01 ? '0.01 dan kichik' : lot.toFixed(2) + ' lot';
  $('#lx').textContent = ok ? 'Risk: $' + usd.toLocaleString('en-US', { maximumFractionDigits: 2 }) + (lot < .01 ? '. Stop uzun yoki balans kichik.' : '') : 'Hamma katakni toldiring.';
};

/* ---------- nafas mashqi: 90 soniya ---------- */
function breathRun() {
  clearInterval(S.brT); const b = document.getElementById('br'), l = document.getElementById('brs'); if (!b) return; const t0 = Date.now();
  const step = () => {
    if (!b.isConnected) return clearInterval(S.brT);
    const s = Math.floor((Date.now() - t0) / 1000);
    if (s >= 90) { clearInterval(S.brT); b.style.transform = 'scale(1)'; b.textContent = '✅ Tayyor'; l.textContent = 'Endi rejangizga qarang, keyin qaror qiling.'; return }
    const on = Math.floor(s / 4) % 2 == 0; b.style.transform = on ? 'scale(1.35)' : 'scale(1)'; b.textContent = on ? 'Ichkariga…' : 'Tashqariga…'; l.textContent = `Qoldi: ${90 - s} soniya`;
  };
  setTimeout(step, 60); S.brT = setInterval(step, 500);
}

function bilimClick(a, d) {
  if (a == 'kun') S.sheet = daySheetK(+d.v);
  else if (a == 'qz') { S.qz = (S.qz || []).concat(+d.v); S.sheet = quizSheet() }
  else if (a == 'qzb') { S.qz.pop(); S.sheet = quizSheet() }
  else if (a == 'qz0') { S.qz = []; S.sheet = quizSheet() }
  else if (a == 'ins') { S.ins = d.v; S.sheet = lotSheet() }
  else return 0;
  return 1;
}
