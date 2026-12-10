/* mutfak-oyun16.js — Babaannemin Mutfağı (Bölüm 16): üç gerçek tezgâh (köfte, pişi, sofra) ve yazısız mutfak oyuncakları.
   Sahibi: b16-mutfak. Sözleşme: src/BOLUM16.md §6 (tezgâhlar), §10.4; BOLUM15.md §C5 (eğlence maddeleri).
   - Yerler yalnız MUTFAK16.X'ten okunur. Tezgâh adımları UZAMAZ; eğlence şaka, oyun ve tepkiyle gelir.
   - Hiçbir şey düşmez, yanmaz; Bilbo insan yemeği yemez (ona köpek bisküvisi). Yazı yok, yalnız resim.
   - Babaanne ile Bilbo'nun tezgâhtaki yeri, yürüyüşü ve "Babaanne bitirir" yürüyüşü mutfak-aile16.js'tedir (ESLER16.devral 'tezgah').
     Bu dosya yalnız kısa tepkileri (ESLER16.tepki) ve Bilbo'nun masa altı saklambacını (devral 'saklambac', kendi çizer) yönetir.
   - Dokunma: tezgâh işi (kâse, yumurta, un, oklava, kalıp, tava, tepsi, tabak, katık kâsesi) dokunuşu yutar (true);
     buhar, çay takımı, örtü, Bilbo ve bitmiş yemekler tepki verir ama yutmaz (false), Feza yürümeye devam eder.
   Dışa: MutfakOyun16 = { kur adim ciz cizOn dokun surukle birak tus hedef tamam durum calisma yasakKutu tamamla
                          etkin yer tabureX vardi biMesgul tepsiTasi }
   SES16: p_mt_yumurta_kir = "Yumurtaya dokun, kâseye kıralım!"
   SES16: p_mt_yogur = "Hamuru parmağınla yoğur!"
   SES16: p_mt_bir = "Bir!" · p_mt_iki = "İki!" · p_mt_uc = "Üç köfte!"
   SES16: p_mt_kocaman = "Vay, kocaman bir köfte!"
   SES16: p_mt_bilbo_kofte = "Bilbo, köfte senin için değil!"
   SES16: p_mt_un = "Un torbasına dokun!"
   SES16: p_mt_ac = "Oklavayla hamuru aç!"
   SES16: p_mt_kalip_sec = "Bir kalıp seç, hamura bas!"
   SES16: p_mt_cevir = "Pişi kabardı! Dokun, ters çevir!"
   SES16: p_mt_ucti = "Hoppala, pişi uçtu!"
   SES16: p_mt_buhar = "Buhara dokun, bak ne oluyor!"
   SES16: p_mt_sofra = "Tabakları dolduralım! Herkesin tabağı resimli."
   SES16: p_mt_yuz = "Tabaklara komik yüzler yapalım!"
   SES16: p_mt_katik_sec = "Son tabağa ne koyalım? Birini seç!"
   SES16: p_mt_saklambac = "Bilbo masanın altına saklandı!"
   SES16: p_mt_cay = "Çaydanlığa dokun, çay dolsun!"
   SES16: p_mt_kahvalti = "Kahvaltı hazır! Haydi terasa, sofraya!"
   SES16 (yeni): p_mt_yakaladi = "Babaanne pişiyi spatulayla yakaladı!"
   SES16 (yeni): p_mt_buldum = "Buldum seni, Bilbo!"
   SES16 (yeni): p_mt_tabak_gul = "Tabaklar bize gülümsüyor!" */
'use strict';
(() => {
  if (typeof BOLUM_NO === 'undefined' || BOLUM_NO !== 16 || !window.MUTFAK16) return;
  const M = MUTFAK16, X = M.X, TAU = Math.PI * 2;

  // ══════════════ sabitler (yerler MUTFAK16.X'ten; aşağıdakiler tezgâha göre yerel çizim ölçüleri) ══════════════
  const ZEMIN = 720;
  const ISLER = ['kofte', 'pisi', 'sofra'];
  const YER = [X.kofte, X.pisi, X.sofra];
  const TABURE_OFS = [40, 40, 0];            // §6.1: tabure tezgâhın 40 sağında, sofrada ortada
  const GECIP_GIT = 400;                     // bitmemiş tezgâhı bu kadar geçince Babaanne bitirir
  const OTO_SN = 3;                          // Babaanne'nin tatlı bitirme gösterisi
  const HEDEF_YAKIN = 300, BALON_UZAK = 325, YAKIN = 200, GORUNUR = 520;
  const EL_ILK = 1.5, EL_ARA = 4, EL_SURE = 2.2;
  const KOFTE_YOL = 140, ACMA_YOL = 160, ACMA_ASAMA = 3, VICIK_ARA = .18;
  const YAY_K = 220, YAY_D = 14, HAMUR_KAYMA = 9;
  const PISI_G = 1500, PISI_ZIPLA = 480, TAKLA_EK = 150, OTO_CEVIR = 2.5, KABAR_SN = 1.4;
  const PARCA_MAX = 48, UCAN_MAX = 12, BUHAR_MAX = 5;
  const KATIK = ['recel', 'zeytin', 'peynir', 'bal'];
  const KONTUR = '#5a3d34', KREM = '#fff3d6', AHSAP = '#bb795e', CINI = '#397786';
  // köfte tezgâhı
  const KF = { kase: {x: -62, y: -118}, maydanoz: {x: -118, y: -106}, yumurta: {x: -8, y: -106}, tabak: {x: 96, y: -95},
    yer: [[80, -108], [110, -108], [95, -124]], r: [22, 22, 30], burun: 132 };
  // pişi tezgâhı: tava sol uçta (Babaanne'nin yanında), hamur tahtası Feza'nın sağında
  const PS = { tava: {x: -92, y: -100}, tavaYer: [-108, -78], un: {x: -34, y: -110}, tahta: {x: 98, y: -96}, kalipY: -176,
    raf: {x: -40, y: -152}, buharY: -150 };
  // sofra: tabaklar (Babaanne, Feza, Pırıl), tepsi ayağı, asılı raf, çay takımı, Bilbo'nun kabı yerde
  const SF = { tabak: [{x: -86, r: 30, kart: 'yumak'}, {x: 44, r: 30, kart: 'kalp'}, {x: 96, r: 18, kart: 'yildiz'}], tabakY: -92,
    tepsi: {x: -34, y: -152}, rafY: -170, cay: {x: 128, y: -106}, bardak: [-56, -42, -28], bardakY: -102, seker: {x: -116, y: -104},
    kap: 168, ortu: 146 };
  const YUZ_PARCA = {zeytin: 'goz', domates: 'gulus', peynir: 'sac', bal: 'sac', recel: 'yanak'};

  // ══════════════ çizim yardımcıları (C: geçerli bağlam; önbellek tuvali çizilirken geçici olarak değişir) ══════════════
  let C = g;
  const PATH = new Map();
  function yol(d, renk, kenar, kal = 2) {
    let p = PATH.get(d); if (!p) { p = new Path2D(d); PATH.set(d, p); }
    if (renk) { C.fillStyle = renk; C.fill(p); } if (kenar) { C.strokeStyle = kenar; C.lineWidth = kal; C.stroke(p); }
  }
  function oval(x, y, rx, ry, renk, kenar, kal = 2) {
    C.beginPath(); C.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), 0, 0, TAU);
    if (renk) { C.fillStyle = renk; C.fill(); } if (kenar) { C.strokeStyle = kenar; C.lineWidth = kal; C.stroke(); }
  }
  function cizgi(x1, y1, x2, y2, renk, kal) { C.beginPath(); C.moveTo(x1, y1); C.lineTo(x2, y2); C.strokeStyle = renk; C.lineWidth = kal; C.stroke(); }
  function yildiz(x, y, r, renk) { C.save(); C.translate(x, y); C.scale(r, r); yol('M0 -1 Q.12 -.15 .86 0 Q.16 .08 0 1 Q-.14 .12 -.86 0 Q-.12 -.14 0 -1Z', renk); C.restore(); }
  const KALP_D = 'M0 .9 C-1.3 -.1 -.75 -1.15 0 -.45 C.75 -1.15 1.3 -.1 0 .9Z';
  function kalp(x, y, r, renk) { C.save(); C.translate(x, y); C.scale(r, r); yol(KALP_D, renk); C.restore(); }
  function cicekYol(x, y, r) {
    C.beginPath();
    for (let j = 0; j <= 40; j++) { const a = j / 40 * TAU, rr = r * (.8 + .2 * Math.cos(5 * a)); if (j === 0) C.moveTo(x + rr, y); else C.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr * .8); }
    C.closePath();
  }
  const sinir = (n, a, b) => Math.max(a, Math.min(b, n));
  const yumus = u => { u = sinir(u, 0, 1); return u * u * (3 - 2 * u); };
  const zipU = (t, sure) => t >= 0 && t < sure ? Math.sin(Math.PI * t / sure) : 0;   // tek hoplama eğrisi 0..1..0
  function hata(ad, e) { if (typeof omHataBildir === 'function') omHataBildir('mutfak16.oyun.' + ad, e); else console.error(e); }

  // ── önbellek tuvalleri (2×; karede gradyan ve yeni Path yok) ──
  const RESIM = new Map(), OLCEK = 2;
  function resim(ad, w, h, fn) {
    let r = RESIM.get(ad); if (r) return r;
    const t = document.createElement('canvas'); t.width = Math.ceil(w * OLCEK); t.height = Math.ceil(h * OLCEK);
    const c = t.getContext('2d'); c.scale(OLCEK, OLCEK); c.translate(w / 2, h / 2); c.lineCap = 'round'; c.lineJoin = 'round';
    const eski = C; C = c;
    try { fn(); } catch (e) { hata('resim.' + ad, e); } finally { C = eski; }
    r = {t, w, h}; RESIM.set(ad, r); return r;
  }
  function koy(r, x, y, sx = 1, sy = 1, aci = 0) {
    if (sx === 1 && sy === 1 && !aci) { C.drawImage(r.t, x - r.w / 2, y - r.h / 2, r.w, r.h); return; }
    C.save(); C.translate(x, y); if (aci) C.rotate(aci); C.scale(sx, sy); C.drawImage(r.t, -r.w / 2, -r.h / 2, r.w, r.h); C.restore();
  }
  // köfte: iri, ızgara izli, maydanoz benekli (patatese benzemez)
  const R_KOFTE = 24;
  function kofteCizim(pismis) {
    const r = R_KOFTE;
    oval(0, 3, r, r * .76, pismis ? '#8e4a33' : '#d68a7a', KONTUR, 2.8);
    oval(-r * .1, -r * .1, r * .8, r * .5, pismis ? '#b8693f' : '#eaa898');
    if (pismis) for (let j = -1; j <= 1; j++) cizgi(j * r * .4 - r * .2, -r * .34, j * r * .4 + r * .14, r * .22, '#62301f', 3);
    for (const [a, b] of [[-.5, -.1], [.32, -.36], [.52, .2], [-.16, .34], [.06, -.06], [-.3, .5]]) oval(a * r, b * r, r * .09, r * .07, '#4f8a35');
    C.strokeStyle = pismis ? '#e0a271' : '#f8cdbd'; C.lineWidth = 2.4; C.beginPath(); C.ellipse(-r * .12, -r * .14, r * .62, r * .36, 0, 3.7, 5.5); C.stroke();
  }
  const kofteR = p => resim(p ? 'kofte1' : 'kofte0', 60, 50, () => kofteCizim(p));
  // pişi: kabarık, kabarcıklı, altın kenarlı (halka / çiçek / kalp)
  const R_PISI = 24;
  function pisiCizim(tur, pismis) {
    const r = R_PISI, ic = pismis ? '#f2b65c' : '#f9ddaa', kenar = pismis ? '#b4652c' : '#c9a172', isik = pismis ? '#ffe2a0' : '#fff4d6';
    if (tur === 'cicek') { cicekYol(0, 0, r); C.fillStyle = ic; C.fill(); C.strokeStyle = kenar; C.lineWidth = 3; C.stroke(); oval(0, 0, r * .26, r * .2, pismis ? '#e0953f' : '#efd091'); }
    else if (tur === 'kalp') { C.save(); C.scale(r * 1.05, r * .95); yol(KALP_D, ic); C.restore(); C.save(); C.scale(r * 1.05, r * .95); C.strokeStyle = kenar; C.lineWidth = 3 / r; C.stroke(PATH.get(KALP_D)); C.restore(); }
    else { C.save(); C.scale(1, .8); C.beginPath(); C.arc(0, 0, r, 0, TAU); C.moveTo(r * .36, 0); C.arc(0, 0, r * .36, 0, TAU, true);
      C.fillStyle = ic; C.fill('evenodd'); C.strokeStyle = kenar; C.lineWidth = 3; C.stroke(); C.restore(); }
    for (let j = 0; j < 6; j++) { const a = j / 6 * TAU + .3; oval(Math.cos(a) * r * .62, Math.sin(a) * r * .46, 2.2, 1.4, isik); }
    C.strokeStyle = isik; C.lineWidth = 2; C.beginPath(); C.ellipse(-r * .1, -r * .2, r * .6, r * .32, 0, 3.6, 5.4); C.stroke();
  }
  const pisiR = (tur, p) => resim('pisi' + (tur || 'halka') + (p ? 1 : 0), 64, 56, () => pisiCizim(tur || 'halka', p));
  function tabakCizim(rx) {
    oval(0, 3, rx, rx * .34, '#afc3bf', '#6f7478', 1.6);
    oval(0, 0, rx, rx * .33, '#fbf0d5', CINI, 2.4); oval(0, 0, rx * .76, rx * .22, null, '#72b3ae', 1.4);
    for (let j = 0; j < 9; j++) { const a = Math.PI * (.08 + j * .105); oval(Math.cos(a) * rx * .88, Math.sin(a) * rx * .26, 2, 1.2, '#558eaa'); }
  }
  const tabakR = () => resim('tabak', 104, 40, () => tabakCizim(48));
  function kaseCizim() {
    yol('M-38 0 Q-34 26 -19 30 Q0 36 19 29 Q34 23 38 0Z', '#6dadb3', '#416775', 2.6);
    oval(0, 0, 38, 9.5, '#d3dad0', '#427787', 2.2); oval(0, 0, 32, 6, '#896057');
    for (let j = -2; j <= 2; j++) yildiz(j * 12, 14 + 2 * Math.cos(j), 3.4, '#f6e3b4');
  }
  const kaseR = () => resim('kase', 84, 44, kaseCizim);
  function tavaCizim() {
    yol('M-26 -2 Q-40 -8 -58 -14 Q-64 -16 -66 -12 Q-66 -8 -60 -6 L-28 6Z', '#765956', KONTUR, 2.2);
    oval(0, 2, 34, 10, '#5e4c53', KONTUR, 2.6); oval(0, 0, 30, 7, '#8f7b74'); oval(-6, -2, 18, 3, '#a8968c');
    C.strokeStyle = '#d9b48c'; C.lineWidth = 1.6; C.beginPath(); C.ellipse(0, 1, 33, 9, 0, 3.4, 5.9); C.stroke();
  }
  const tavaR = () => resim('tava', 140, 36, tavaCizim);
  function tabureCizim() {   // dört iç içe basamaklı ahşap tabure (alt orta (0,0) → tuvalde (0, +29))
    const katlar = [[176, 14.5], [136, 29], [100, 43.5], [64, 58]];
    C.save(); C.translate(0, 29);
    oval(0, 0, 92, 5, 'rgba(83,55,43,.16)');
    for (let i = 0; i < 4; i++) {
      const [w, h] = katlar[i], ust = -h, alt = i ? -katlar[i - 1][1] : 0;
      C.fillStyle = ['#c98f5c', '#bd8453', '#b0784a', '#a56f44'][i]; C.strokeStyle = KONTUR; C.lineWidth = 2.6;
      C.beginPath(); C.roundRect(-w / 2, ust, w, alt - ust + 2, 4); C.fill(); C.stroke();
      C.fillStyle = KREM; C.fillRect(-w / 2 + 3, ust + 1.5, w - 6, 3.5);
      C.strokeStyle = '#8f5f3c'; C.lineWidth = 1.2; cizgi(-w / 2 + 8, ust + 9, w / 2 - 8, ust + 9, '#9a6a45', 1.2);
    }
    for (const yon of [-1, 1]) { C.save(); C.translate(yon * 10, -58.5); oval(0, 0, 4.6, 1.7, '#e0b780'); oval(yon * 5, -.4, 1.8, 1.2, '#e0b780'); C.restore(); }
    C.restore();
  }
  const tabureR = () => resim('tabure', 184, 64, tabureCizim);
  // tezgâh / sofra (yerel: x ±146, üst yüzü −101..−83; sofrada örtü yere kadar iner ki Bilbo altına saklanabilsin)
  function tezgahCizim(sofra) {
    C.save(); C.translate(0, 54);
    oval(0, -3, 150, 10, 'rgba(84,54,68,.16)');
    yol('M-118 -73 L-104 -73 -107 -3 Q-110 1 -118 -2Z', AHSAP, KONTUR, 2.4);
    yol('M103 -73 L117 -73 120 -3 Q115 1 107 -3Z', AHSAP, KONTUR, 2.4);
    yol('M-138 -83 Q-139 -89 -125 -91 L123 -91 Q138 -90 140 -83 L138 -66 Q0 -59 -138 -67Z', sofra ? '#df9094' : '#c98a68', KONTUR, 2.8);
    yol('M-138 -83 Q-135 -99 -111 -101 L113 -101 Q135 -99 140 -83 Q3 -74 -138 -83Z', sofra ? '#f8d4bd' : '#f0c49b', sofra ? '#c98d88' : '#ad785a', 2);
    if (sofra) {
      yol('M-146 -84 Q0 -75 146 -84 L146 -10 Q130 -4 116 -10 Q100 -2 86 -9 Q70 -1 56 -8 Q40 0 26 -8 Q10 0 -4 -8 Q-20 0 -34 -8 Q-50 0 -64 -8 Q-80 -1 -94 -9 Q-110 -2 -124 -10 Q-136 -5 -146 -10Z', '#d8848d', '#9e5a66', 2.4);
      for (let j = -5; j <= 5; j++) cizgi(j * 26, -76, j * 26 + 2, -14, '#cb7480', 1.6);   // örtü kıvrımları
      C.strokeStyle = '#f2b7bb'; C.lineWidth = 2; C.beginPath(); C.moveTo(-142, -80); C.quadraticCurveTo(0, -71, 142, -80); C.stroke();
      for (let j = -6; j <= 6; j++) yildiz(j * 20, -62 + Math.cos(j * .45) * 2, 3.8, '#f6cfa8');   // sönük yıldızlar (dalga yakar)
    } else {
      cizgi(-108, -64, 105, -64, '#a77257', 2.2);
      for (const x of [-111, 112]) oval(x, -72, 2.2, 2.2, '#83564d');
      C.strokeStyle = KREM; C.lineWidth = 3.4; C.beginPath(); C.moveTo(-128, -97); C.quadraticCurveTo(0, -103, 128, -97); C.stroke();
    }
    C.restore();
  }
  const tezgahR = i => resim('tezgah' + (i === 2 ? 1 : 0), 300, 124, () => tezgahCizim(i === 2));
  function tepsiCizim() {
    oval(0, 3, 30, 7, '#8e5d3e', KONTUR, 2.2); oval(0, 0, 28, 6, '#d9a36a');
    for (const yon of [-1, 1]) { C.strokeStyle = KONTUR; C.lineWidth = 2.4; C.beginPath(); C.arc(yon * 31, 0, 4, yon < 0 ? Math.PI * .5 : -Math.PI * .5, yon < 0 ? Math.PI * 1.5 : Math.PI * .5); C.stroke(); }
  }
  const tepsiR = () => resim('tepsi', 76, 22, tepsiCizim);
  function caydanlikCizim() {   // iri gözlü, pembe yanaklı çaydanlık
    yol('M12 -2 Q24 -6 26 -16 Q28 -20 31 -17 Q30 -4 15 6Z', '#e98a7c', KONTUR, 2.2);
    yol('M-12 -6 Q-22 -6 -21 4 Q-20 12 -12 10', null, KONTUR, 2.6);
    oval(0, 2, 15, 13, '#f2a093', KONTUR, 2.6); oval(0, -12, 9, 3, '#e98a7c', KONTUR, 2); oval(0, -16, 2.6, 2.4, '#fff3d6', KONTUR, 1.6);
    yol('M-6 0 Q-4 -3 -2 0', null, KONTUR, 1.6); yol('M2 0 Q4 -3 6 0', null, KONTUR, 1.6);
    oval(-8, 4, 2.6, 1.6, '#ffc2c8'); oval(8, 4, 2.6, 1.6, '#ffc2c8');
    C.strokeStyle = KREM; C.lineWidth = 2; C.beginPath(); C.ellipse(-3, -2, 9, 7, 0, 3.5, 4.9); C.stroke();
  }
  const caydanlikR = () => resim('caydanlik', 72, 40, caydanlikCizim);
  function bardakCizim(dolu) {   // ince belli çay bardağı
    const d = 'M-5 -8 Q-3 -1 -4 3 Q-5 7 -3 8 L3 8 Q5 7 4 3 Q3 -1 5 -8Z';
    if (dolu) { C.save(); C.beginPath(); C.rect(-6, -4, 12, 13); C.clip(); yol(d, '#c1532f'); C.restore(); }
    yol(d, dolu ? null : 'rgba(255,255,255,.45)', KONTUR, 1.8);
    cizgi(-3.4, -5, -2.4, 4, 'rgba(255,255,255,.8)', 1.2);
  }
  const bardakR = d => resim('bardak' + (d ? 1 : 0), 16, 20, () => bardakCizim(d));
  function biskuviCizim() {
    C.fillStyle = '#ce8e50'; C.strokeStyle = '#7d4d2f'; C.lineWidth = 1.6;
    C.beginPath(); C.moveTo(-7, -2); C.bezierCurveTo(-14, -10, -18, -2, -13, 1); C.bezierCurveTo(-17, 7, -10, 10, -6, 3);
    C.lineTo(6, 3); C.bezierCurveTo(12, 10, 18, 5, 13, 0); C.bezierCurveTo(17, -7, 10, -10, 6, -2); C.closePath(); C.fill(); C.stroke();
    oval(-3, -.5, 1, 1, '#f6c581'); oval(3, 1, 1, 1, '#f6c581');
  }
  const biskuviR = () => resim('biskuvi', 40, 24, biskuviCizim);
  // katık kâsesi (yüz yapma rafında)
  function katikKaseCizim(tur) {
    yol('M-14 0 Q-12 11 0 12 Q12 11 14 0Z', '#a0c8ba', '#567d76', 1.8); oval(0, 0, 14, 4.4, '#f8eed5', '#567d76', 1.6);
    if (tur === 'domates') { for (const x of [-5, 4]) { oval(x, -2, 5.5, 3.4, '#e2533f', '#9b3a2c', 1.2); oval(x, -2.4, 3, 1.4, '#f6b3a0'); } }
    else if (tur === 'zeytin') { for (const [x, y] of [[-5, -1], [5, -2], [0, -4]]) { oval(x, y, 4.2, 3.4, '#4f4655', '#2f2a33', 1.2); oval(x - 1.4, y - 1, 1.3, .8, '#aaa0a1'); } }
    else if (tur === 'peynir') { yol('M-10 -1 L-6 -7 8 -8 10 -1 -1 3Z', '#fff4c9', '#c39266', 1.4); oval(3, -3, 1.4, 1, '#e6c98e'); }
    else if (tur === 'recel') { oval(0, -1, 10, 3.6, '#c43c52'); oval(-3, -2, 4, 1.6, '#ec7480'); }
    else { oval(0, -1, 10, 3.6, '#f0b33a'); oval(-3, -2, 4, 1.6, '#ffe08a'); yol('M7 -10 Q10 -4 7 -2', null, '#c98b22', 1.6); }
  }
  const katikR = tur => resim('katik' + tur, 34, 30, () => katikKaseCizim(tur));

  // ══════════════ durum ══════════════
  let s, zaman = 0, parmak = null, ipucuBekle = 0, sonEylem = -99, vicikT = 0;
  const ZAMANLA = [];
  function zamanla(sn, fn) { ZAMANLA.push({t: zaman + sn, fn}); }
  const tavaPisi = () => ({durum: 'yok', t: 0, x: 0, y: 0, vy: 0, aci: 0, aciV: 0, takla: 0, jole: 0, kabar: 0, kabarcik: 0, hazirT: 0});
  const yuzYeni = () => ({goz: false, gulus: false, sac: null, yanak: false, ifade: 0, ifadeT: -9, kirpT: 0});
  const calisma = {tur: '', oran: 0, aktif: false, faz: 0};
  const yasak = {x0: 0, y0: 0, x1: 0, y1: 0};
  const hedefNokta = {tip: '', x: 0, y: ZEMIN};
  function kur() {
    s = {
      bitti: [false, false, false], vardi: [false, false, false], yakinT: [0, 0, 0], oto: null,
      maydanoz: 0, yumurta: 0, yumurtaT: -9, kofte: 0, yogurma: 0, hamur: {x: 0, y: 0, vx: 0, vy: 0, ez: 0}, kofteHop: -9,
      dansT: -9, saka: null, tabakSalla: 0, tabakSallaV: 0, kofteDokun: [-9, -9, -9], havadaKofte: [false, false, false],
      un: 0, unT: -9, unDokun: 0, acma: 0, acAsama: 0, uzama: 0, uzamaV: 0, kalip: null, kalipT: -9, pisiAsama: 0, pisi: 0,
      tava: [tavaPisi(), tavaPisi()], miniKalp: false, tabakPisi: false, buharSoz: false, cevirSoz: false,
      tabaklar: [false, false, false], sofra: 0, tabakT: [-9, -9, -9], bilboKap: false, yuzBasla: -9, yuz: [yuzYeni(), yuzYeni(), yuzYeni()],
      yuzSay: 0, imza: null, imzaT: -9, sonTabak: -1, dalgaT: -9, kaseHop: {}, tabakSira: [], cay: {dolu: false, dolT: -9, bardakT: [-9, -9, -9], sira: [], seker: 0, sekerT: -9},
      sak: null, cayDokundu: false, tamam: false, bosalt: [false, false, false], vardiT2: -9, katikSoz: false, caySoz: false,
      tepsiHopT: 0, kalipX: 0, ucuncu: false
    };
    s.raf = [];   // yüz yapma rafındaki kâseler
    zaman = 0; parmak = null; ipucuBekle = 0; sonEylem = -99; ZAMANLA.length = 0;
    for (const p of PARCA) p.aktif = false; for (const u of UCAN) u.aktif = false; for (const b of BUHAR) b.aktif = false;
  }
  const etkin = () => { for (let i = 0; i < 3; i++) if (!s.bitti[i] && !(s.oto && s.oto.i === i)) return i; return -1; };
  const tabureX = i => YER[i] + TABURE_OFS[i];
  const yakinda = (i, m = YAKIN) => Math.abs(P.x - tabureX(i)) <= m && P.y > ZEMIN - 130;
  function haber(i, adim, bitti) {
    const olay = {tur: ISLER[i], adim, bitti: !!bitti};
    if (i === 2 && bitti) Object.assign(olay, {imza: s.imza, kalip: s.kalip, sonTabak: s.sonTabak});
    OLAY.emit('mutfakIs16', olay);
  }
  function eylem() { ipucuBekle = 0; sonEylem = zaman; }
  // ── ses ve tepki (yoksa sessizce geçer) ──
  function sfx(ad, o) { const m = window.MZ16; if (m && typeof m.sfx === 'function') { try { m.sfx(ad, o); } catch (e) { hata('sfx', e); } } }
  function nota(i) { const m = window.MZ16; if (m && typeof m.nota === 'function') { try { m.nota(i); } catch (e) { hata('nota', e); } } else sfx('ting', {n: i}); }
  function tepki(kim, ne, sn) { const E = window.ESLER16; if (E && typeof E.tepki === 'function') { try { E.tepki(kim, ne, sn); } catch (e) { hata('tepki', e); } } }
  function sus(kim, ad, d) { const E = window.ESLER16; if (E && typeof E.sus === 'function') { try { E.sus(kim, ad, d); } catch (e) { hata('sus', e); } } }
  const soyle = k => M.soyle(k);
  function pirilSevin(x, y) { if (typeof drFree === 'function' && typeof drMode === 'function' && drFree()) { drMode('sevin'); D.sx0 = x; D.sy0 = y; D.sevDur = .9; } }
  function sepetNoktasi() { const E = window.ESLER16; const p = E && typeof E.sepetNoktasi === 'function' ? E.sepetNoktasi() : null; return p && Number.isFinite(p.x) ? p : {x: P.x - 100, y: ZEMIN - 70}; }
  function bilboAgiz() { const E = window.ESLER16; const n = E && typeof E.bilboNokta === 'function' ? E.bilboNokta() : null; return n && Number.isFinite(n.agizX) ? n : {agizX: P.x + 120, agizY: ZEMIN - 40, basX: P.x + 115, basY: ZEMIN - 55}; }
  function baEl() { const e = window.mutfakBabaanne16Eller, E = window.ESLER16; return e && Number.isFinite(e.onX) && E && Math.abs(e.onX - E.ba.x) < 80 ? e : null; }
  function spatulaEl() { const E = window.ESLER16; return E && Math.abs(E.ba.x - (YER[1] - 110)) < 120 ? baEl() : null; }   // Babaanne tavanın yanında mı

  // ── parçacıklar (sabit havuz, en çok 48) ──
  const PARCA = Array.from({length: PARCA_MAX}, () => ({aktif: false, x: 0, y: 0, vx: 0, vy: 0, t: 0, omur: 1, tur: 0, renk: '', r: 2, ag: 0}));
  const P_NOKTA = 0, P_YILDIZ = 1, P_KALP = 2, P_BULUT = 3;
  function parca(x, y, n, tur, renkler, hiz, yukari, r, ag) {
    for (let k = 0; k < n; k++) {
      const p = PARCA.find(q => !q.aktif); if (!p) return;
      const a = -Math.PI / 2 + (Math.random() - .5) * (yukari ? 2.2 : TAU);
      const v = hiz * (.45 + Math.random() * .7);
      Object.assign(p, {aktif: true, x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0, omur: .6 + Math.random() * .5, tur,
        renk: renkler[k % renkler.length], r: (r || 3) * (.7 + Math.random() * .6), ag: ag == null ? 520 : ag});
    }
  }
  function bulut(x, y, vx, n, renk) {   // un bulutu: yavaşça büyüyüp sürüklenen yumuşak top
    for (let k = 0; k < n; k++) {
      const p = PARCA.find(q => !q.aktif); if (!p) return;
      Object.assign(p, {aktif: true, x: x + (Math.random() - .5) * 20, y: y + (Math.random() - .5) * 12, vx: vx * (.7 + Math.random() * .6), vy: -14 - Math.random() * 18,
        t: 0, omur: 1.2 + Math.random() * .5, tur: P_BULUT, renk: renk || '#ffffff', r: 9 + Math.random() * 7, ag: 0});
    }
  }
  const R_UN = ['#ffffff', '#fff7e8', '#f3e6cf'], R_YILDIZ = ['#fff3b4', '#ffe48b', '#ffffff'], R_KALP = ['#ff8fa8', '#ffc2d0'],
    R_KIRINTI = ['#d99a5a', '#f2c27a', '#b8693f'], R_KABARCIK = ['#fff6dc', '#ffe8b0'], R_YESIL = ['#6fb352', '#8bd06a'];
  function parcalariAdimla(dt) {
    for (const p of PARCA) if (p.aktif) {
      p.t += dt; if (p.t >= p.omur) { p.aktif = false; continue; }
      p.vy += p.ag * dt; p.x += p.vx * dt; p.y += p.vy * dt;
      if (p.tur === P_BULUT) { p.vx *= 1 - dt * 1.2; p.r += dt * 9; }
    }
  }
  function parcalariCiz() {
    for (const p of PARCA) if (p.aktif) {
      const u = p.t / p.omur; C.globalAlpha = p.tur === P_BULUT ? .8 * (1 - u) : Math.min(1, (1 - u) * 1.6);
      if (p.tur === P_YILDIZ) yildiz(p.x, p.y, p.r * 1.4, p.renk);
      else if (p.tur === P_KALP) kalp(p.x, p.y, p.r * 1.3, p.renk);
      else oval(p.x, p.y, p.r, p.tur === P_BULUT ? p.r * .8 : p.r, p.renk);
    }
    C.globalAlpha = 1;
  }
  // ── uçan nesneler (yay çizerek; karakterlerin ÜSTÜNDEN geçer, ön katmanda çizilir) ──
  const UCAN = Array.from({length: UCAN_MAX}, () => ({aktif: false, tur: '', x0: 0, y0: 0, x1: 0, y1: 0, x: 0, y: 0, t: 0, sure: .6, kavis: 60, don: 0, olcek: 1, hedef: null, bitince: null}));
  function uc(tur, x0, y0, x1, y1, sure, kavis, bitince, o) {
    const u = UCAN.find(q => !q.aktif); if (!u) { if (bitince) bitince(); return null; }
    Object.assign(u, {aktif: true, tur, x0, y0, x1, y1, x: x0, y: y0, t: 0, sure, kavis, don: (o && o.don) || 0, olcek: (o && o.olcek) || 1, hedef: (o && o.hedef) || null, bitince: bitince || null});
    return u;
  }
  function ucanlariAdimla(dt) {
    for (const u of UCAN) if (u.aktif) {
      u.t += dt; const k = Math.min(1, u.t / u.sure), e = yumus(k);
      if (u.hedef) { const h = u.hedef(); if (h) { u.x1 = h.x; u.y1 = h.y; } }
      u.x = u.x0 + (u.x1 - u.x0) * e; u.y = u.y0 + (u.y1 - u.y0) * e - Math.sin(Math.PI * k) * u.kavis;
      if (k >= 1) { u.aktif = false; const f = u.bitince; u.bitince = null; if (f) { try { f(u.x, u.y); } catch (e2) { hata('uc.bitince', e2); } } }
    }
  }
  function ucanCiz(u, tm) {
    const a = u.don * u.t * TAU;
    if (u.tur === 'kofte') koy(kofteR(true), u.x, u.y, u.olcek, u.olcek, a * .2);
    else if (u.tur === 'pisi' || u.tur === 'pisiCig') koy(pisiR(s.kalip, u.tur === 'pisi'), u.x, u.y, u.olcek * .7, u.olcek * .7 * Math.max(.25, Math.abs(Math.cos(a))), 0);
    else if (u.tur === 'biskuvi') koy(biskuviR(), u.x, u.y, .8, .8, a);
    else if (u.tur === 'miniKalp') koy(pisiR('kalp', false), u.x, u.y, .3, .3, Math.sin(tm * 9) * .3);
    else if (u.tur === 'yemek') { koy(pisiR(s.kalip, true), u.x - 6, u.y, .5, .5); koy(kofteR(true), u.x + 10, u.y + 2, .4, .4); }
    else if (KATIK.includes(u.tur) || u.tur === 'domates') { if (u.olcek > .9) koy(katikR(u.tur), u.x, u.y); else yuzParcaCiz(u.tur, u.x, u.y, a); }
    else if (u.tur === 'maydanozKivir') yuzParcaCiz('maydanoz', u.x, u.y, a);
    else { C.globalAlpha = .5; oval(u.x, u.y, 13, 13, '#fff3b4'); C.globalAlpha = 1; M.ikon(u.tur, u.x, u.y, 1.25 * u.olcek); }
  }
  // ── buhar şekilleri (5 önbellekli Path2D: kalp, yıldız, bulut, minik kemik, Pırıl'ın ibiği) ──
  const BUHAR_SEKIL = ['M0 9 C-14 -1 -8 -11 0 -4 C8 -11 14 -1 0 9Z', 'M0 -11 L3 -3 11 -3 5 2 7 10 0 5 -7 10 -5 2 -11 -3 -3 -3Z',
    'M-12 4 Q-14 -4 -6 -4 Q-4 -11 3 -9 Q9 -12 11 -4 Q16 -2 13 4Z', 'M-9 -2 Q-14 -7 -10 -9 Q-7 -10 -6 -6 L6 -6 Q7 -10 10 -9 Q14 -7 9 -2 Q14 3 10 5 Q7 6 6 2 L-6 2 Q-7 6 -10 5 Q-14 3 -9 -2Z',
    'M-10 6 Q-9 -4 -4 -2 Q-3 -11 2 -6 Q4 -13 8 -6 Q13 -6 10 6Z'];
  const BUHAR = Array.from({length: BUHAR_MAX}, () => ({aktif: false, x: 0, y: 0, t: 0, sekil: 0}));
  let buharSira = 0;

  // ══════════════ köfte ══════════════
  function kofteDokun(lx, ly, aktif) {
    const vardi = s.vardi[0];
    if (aktif && vardi && s.maydanoz === 0 && Math.abs(lx - KF.maydanoz.x) < 22 && Math.abs(ly - KF.maydanoz.y) < 22) { maydanozAt(); return true; }
    if (aktif && vardi && s.yumurta < 2 && Math.abs(lx - KF.yumurta.x) < 20 && Math.abs(ly - KF.yumurta.y + 6) < 22) { yumurtaVur(); return true; }
    if (aktif && Math.abs(lx - KF.kase.x) < 56 && ly > -170 && ly < -86) return 'hamur';
    for (let j = 0; j < s.kofte; j++) {   // tabaktaki köfteye dokununca hoplar (yutmaz)
      if (s.havadaKofte[j]) continue;
      const [x, y] = KF.yer[j]; if (Math.hypot(lx - x, ly - y) < KF.r[j]) { s.kofteDokun[j] = zaman; sfx('tok'); M.fx.nota(YER[0] + x, ZEMIN + y - 30); return false; }
    }
    return null;
  }
  function maydanozAt() {
    s.maydanoz = 1; eylem(); sfx('hisir');
    const d = YER[0];
    uc('maydanoz', d + KF.maydanoz.x, ZEMIN + KF.maydanoz.y, d + KF.kase.x, ZEMIN + KF.kase.y - 8, .5, 50, () => {
      s.maydanoz = 2; s.kaseHop.kofte = zaman; parca(d + KF.kase.x, ZEMIN + KF.kase.y - 10, 6, P_NOKTA, R_YESIL, 90, true, 2.5); kofteHazirMi(); }, {don: 1.4});
    haber(0, 0, false);
  }
  function yumurtaVur() {
    eylem(); s.yumurtaT = zaman;
    if (s.yumurta === 0) { s.yumurta = 1; sfx('tik'); return; }   // kâse kenarına "tık": çatlar
    s.yumurta = 2; sfx('cit'); sfx('kikir');
    const d = YER[0];
    parca(d + KF.kase.x + 10, ZEMIN + KF.kase.y - 14, 5, P_NOKTA, ['#fff4dc', '#ffffff'], 70, true, 2.4);
    zamanla(.35, () => { s.kaseHop.kofte = zaman; parca(d + KF.kase.x, ZEMIN + KF.kase.y - 10, 5, P_YILDIZ, R_YILDIZ, 80, true, 3); kofteHazirMi(); });
    haber(0, 0, false);
  }
  function kofteHazirMi() { if (s.maydanoz === 2 && s.yumurta === 2 && s.kofte === 0) soyle('p_mt_yogur'); }
  const yogurulur = () => s.maydanoz === 2 && s.yumurta === 2 && s.kofte < 3 && !s.bitti[0];
  function yogur(miktar) {
    if (!yogurulur()) return;
    s.yogurma = Math.min(1, s.yogurma + miktar); eylem();
    if (zaman - vicikT > VICIK_ARA) { vicikT = zaman; sfx('vicik', {perde: s.yogurma}); }
    if (s.yogurma >= .999) kofteCikar();
  }
  function kofteCikar() {
    s.yogurma = 0; const j = s.kofte, d = YER[0];
    s.kofte++;
    const [x, y] = KF.yer[j], kocaman = j === 2;
    s.havadaKofte[j] = true;
    uc('kofte', d + KF.kase.x, ZEMIN + KF.kase.y - 10, d + x, ZEMIN + y, kocaman ? .7 : .55, 95, () => kofteKondu(j), {don: .6, olcek: KF.r[j] / R_KOFTE});
    haber(0, s.kofte, false);
  }
  function kofteKondu(j) {
    s.havadaKofte[j] = false; s.kofteHop = zaman; const d = YER[0];
    const [x, y] = KF.yer[j];
    soyle(['p_mt_bir', 'p_mt_iki', 'p_mt_uc'][j]);
    if (j === 2) {   // kocaman köfte: "pat", tabak sallanır, Babaanne şaşırır sonra kahkaha atar
      sfx('pof'); sfx('boing'); s.tabakSallaV = 5; parca(d + x, ZEMIN + y + 6, 8, P_NOKTA, R_KIRINTI, 120, true, 3);
      tepki('ba', 'sasir', .7); zamanla(.7, () => { tepki('ba', 'kahkaha', 1.6); soyle('p_mt_kocaman'); M.gul(); });
      zamanla(1.0, () => { s.dansT = zaman; nota(0); }); zamanla(1.4, () => nota(2)); zamanla(1.8, () => nota(4));
      zamanla(2.5, () => { s.bitti[0] = true; haber(0, 3, true); });
      zamanla(3.0, () => tepki('ba', 'tat', 1.3));
      zamanla(4.3, () => { tepki('ba', 'opucuk', 1.4); const e = baEl(); M.fx.kalp(e ? e.onX : P.x - 140, (e ? e.onY : ZEMIN - 90) - 20); M.ovgu(); });
    } else {
      sfx('tok'); parca(d + x, ZEMIN + y, 5, P_YILDIZ, R_YILDIZ, 80, true, 3);
      if (j === 1) bilboSakasi();
    }
  }
  // 2. köftede şaka: köfte Bilbo'nun burnuna kayar; Babaanne parmak sallar, geri koyar, Bilbo'ya bisküvi atar
  function bilboSakasi() {
    s.saka = {t0: zaman};
    zamanla(.2, () => { tepki('bi', 'kokla', 1.8); sfx('kikir'); });
    zamanla(.6, () => tepki('ba', 'sasir', .6));
    zamanla(1.2, () => { tepki('ba', 'isaret', 1.1); soyle('p_mt_bilbo_kofte'); });
    zamanla(2.4, () => {
      tepki('ba', 'mutfak_sun', .7); const e = sepetNoktasi();
      uc('biskuvi', e.x, e.y - 10, 0, 0, .8, 110, () => { tepki('bi', 'havla', .9); parca(bilboAgiz().agizX, bilboAgiz().agizY, 6, P_YILDIZ, R_YILDIZ, 90, true, 3); sfx('tada'); },
        {don: 1.5, hedef: () => { const n = bilboAgiz(); return {x: n.agizX, y: n.agizY}; }});
    });
    zamanla(2.95, () => tepki('bi', 'yakala', .9));
    zamanla(4.2, () => { s.saka = null; });
  }
  function sakaKayma() {   // 2. köftenin kayma payı (yerel x)
    if (!s.saka) return 0;
    const t = zaman - s.saka.t0;
    return t < .3 ? 0 : t < 1.0 ? 26 * yumus((t - .3) / .7) : t < 1.6 ? 26 + Math.sin((t - 1) * 30) * 1.5 : t < 2.1 ? 26 * (1 - yumus((t - 1.6) / .5)) : 0;
  }
  function kofteCiz(tm) {
    const d = YER[0], vardi = s.vardi[0] || s.bitti[0];
    const sira = siradaki();
    if (vardi && s.maydanoz === 0) {
      const dv = davet(sira === 'maydanoz');
      C.save(); C.translate(KF.maydanoz.x, KF.maydanoz.y - dv); C.rotate(Math.sin(tm * 2.3) * .06); M.ikon('maydanoz', 0, 0, 2.2); C.restore();
    }
    if (vardi && s.yumurta < 2) {
      const dv = davet(sira === 'yumurta'), titre = zaman - s.yumurtaT < .35 ? Math.sin((zaman - s.yumurtaT) * 60) * 2 : 0;
      oval(KF.yumurta.x, KF.yumurta.y + 2, 9, 4, '#e0b780', KONTUR, 1.8);   // yumurtalık
      oval(KF.yumurta.x + titre, KF.yumurta.y - 10 - dv, 9, 12, '#fff4dc', KONTUR, 2.2);
      oval(KF.yumurta.x - 3 + titre, KF.yumurta.y - 15 - dv, 3, 4, '#ffffff');
      if (s.yumurta === 1) { C.save(); C.translate(KF.yumurta.x + titre, KF.yumurta.y - 10 - dv); yol('M-8 -1 L-5 -4 -2 0 1 -4 4 0 7 -3', null, KONTUR, 1.6); C.restore(); }   // çatlak
    }
    if (s.yumurta === 2 && zaman - s.yumurtaT < .55) {   // iki kabuk açılır, sarı güneş gibi kâseye düşer
      const u = (zaman - s.yumurtaT) / .55;
      oval(KF.yumurta.x - 8 - 10 * u, KF.yumurta.y - 12 + 6 * u, 7, 5, '#fff4dc', KONTUR, 1.6);
      oval(KF.yumurta.x + 8 + 6 * u, KF.yumurta.y - 12 + 8 * u, 7, 5, '#fff4dc', KONTUR, 1.6);
      gunesSarisi(KF.yumurta.x + (KF.kase.x - KF.yumurta.x) * u, KF.yumurta.y - 14 + (KF.kase.y - 12 - KF.yumurta.y + 14) * u - Math.sin(Math.PI * u) * 30, 1);
    }
    const kh = zipU(zaman - (s.kaseHop.kofte || -9), .3) * 5;
    koy(kaseR(), KF.kase.x, KF.kase.y + 8 - kh);
    if (s.kofte < 3 && !s.bitti[0]) {   // canlı hamur: parmağı izler, yayla ezilip uzar; 3.'de kocaman olur
      const u = Math.min(1, s.yogurma + (parmak && parmak.tur === 'hamur' && parmak.i === 0 ? parmak.birikim : 0));
      const r = s.kofte === 2 ? 21 + 13 * u : 17 + 5 * u, ez = s.hamur.ez, dv = davet(sira === 'hamur');
      koy(kofteR(false), KF.kase.x + s.hamur.x, KF.kase.y - 4 - r * .35 + s.hamur.y - dv - kh, r / R_KOFTE * (1 + ez), r / R_KOFTE * (1 - ez));
      if (s.yumurta === 2 && s.kofte === 0 && u < .35 && zaman - s.yumurtaT >= .55) gunesSarisi(KF.kase.x + s.hamur.x * .6, KF.kase.y - 14 - kh - dv, 1 - u * 2.5);
    }
    // tabak ve köfteler (sırayla hoplar, üçüncüde dans eder)
    koy(tabakR(), KF.tabak.x, KF.tabak.y, .92, .92, s.tabakSalla * .05);
    const dans = zaman - s.dansT < 1.2 ? zaman - s.dansT : -1;
    for (let j = 0; j < s.kofte; j++) {
      if (s.havadaKofte[j]) continue;
      const [x, y] = KF.yer[j];
      let hx = 0, hy = -zipU(zaman - s.kofteHop - j * .08, .26) * 7 - zipU(zaman - s.kofteDokun[j], .3) * 9;
      if (dans >= 0) { hx = Math.sin(dans * TAU * 2 + j * 1.2) * 5; hy -= Math.abs(Math.sin(dans * TAU * 2 + j)) * 6; }
      if (j === 1) hx += sakaKayma();
      const r = KF.r[j] / R_KOFTE;
      koy(kofteR(true), x + hx, y + hy, r, r, s.tabakSalla * .05 + (dans >= 0 ? Math.sin(dans * 12 + j) * .12 : 0));
      if (j === 1 && s.saka && zaman - s.saka.t0 < 2.2) {   // koklama çizgileri: Bilbo'nun burnundan köfteye
        const n = bilboAgiz(), al = Math.sin(Math.PI * sinir((zaman - s.saka.t0 - .2) / 2, 0, 1));
        C.globalAlpha = al * .8; C.strokeStyle = '#fff3d6'; C.lineWidth = 2;
        for (let k = 0; k < 2; k++) { const yy = n.agizY - ZEMIN - 4 - k * 7, xx = n.agizX - d - 8; C.beginPath(); C.moveTo(xx, yy); C.quadraticCurveTo(xx - 8, yy - 5 - Math.sin(tm * 10 + k) * 3, xx - 16, yy); C.stroke(); }
        C.globalAlpha = 1;
      }
    }
  }
  function gunesSarisi(x, y, al) {   // gülen güneş gibi yumurta sarısı
    if (al <= 0) return;
    C.globalAlpha = Math.min(1, al);
    for (let k = 0; k < 8; k++) { const a = k / 8 * TAU; cizgi(x + Math.cos(a) * 9, y + Math.sin(a) * 7, x + Math.cos(a) * 12, y + Math.sin(a) * 9, '#ffd24a', 2); }
    oval(x, y, 8, 7, '#ffc531', '#d9901a', 1.6);
    oval(x - 2.6, y - 1.5, .9, 1.2, KONTUR); oval(x + 2.6, y - 1.5, .9, 1.2, KONTUR);
    C.strokeStyle = KONTUR; C.lineWidth = 1.2; C.beginPath(); C.arc(x, y + .5, 3, .3, Math.PI - .3); C.stroke();
    C.globalAlpha = 1;
  }

  // ══════════════ pişi ══════════════
  function pisiDokun(lx, ly, aktif) {
    const st = s;
    // havadaki pişi: tava sütununda her dokunuş +1 takla
    if (st.tava.some(p => p.durum === 'havada' || p.durum === 'yuksek') && Math.abs(lx - PS.tava.x) < 70 && ly < PS.tava.y + 20) { pisiCevir(false); return true; }
    // buhar: şekil alır, yutmaz
    if (st.pisiAsama >= 3 && Math.abs(lx - PS.tava.x) < 46 && ly < PS.tava.y - 18 && ly > PS.buharY - 70) {
      const tavadaHazir = st.tava.some(p => p.durum === 'hazir' || p.durum === 'havada');
      if (!tavadaHazir || ly < PS.tava.y - 40) { buharYap(); return false; }
    }
    if (st.miniKalp && Math.hypot(lx - PS.raf.x, ly - PS.raf.y + 8) < 16) { st.kaseHop.miniKalp = zaman; sfx('ting', {n: 4}); return false; }
    if (!aktif) return null;
    if (st.pisiAsama === 0 && st.vardi[1] && Math.abs(lx - PS.un.x) < 24 && Math.abs(ly - PS.un.y) < 28) { unDok(); return true; }
    if (st.pisiAsama > 0 && st.un && Math.abs(lx - PS.un.x) < 24 && Math.abs(ly - PS.un.y) < 28) { unDok(); return true; }
    if (st.pisiAsama === 1 && Math.abs(lx - PS.tahta.x) < 62 && ly > -150 && ly < -80) return 'oklava';
    if (st.pisiAsama === 2) { const j = kalipBul(lx, ly); if (j >= 0) return 'kalip' + j; }
    if (st.pisiAsama === 4 && Math.abs(lx - PS.tava.x) < 56 && ly > PS.tava.y - 120 && ly < PS.tava.y + 20) { pisiCevir(false); return true; }
    return null;
  }
  function unDok() {
    const d = YER[1], ilk = !s.un; s.unDokun++; s.unT = zaman; eylem();
    sfx('pof'); const bx = d + PS.un.x, by = ZEMIN + PS.un.y - 16;
    if (s.unDokun >= 3 && !ilk) { for (let k = 0; k < 6; k++) parca(bx + 30, by - 30, 1, P_KALP, ['#ffffff'], 30, true, 6, -20); sfx('kikir'); return; }   // 3. dokunuşta kalp bulut
    bulut(bx, by, 150, 6); parca(bx, by, 5, P_NOKTA, R_UN, 90, true, 3);
    zamanla(.7, () => { tepki('bi', 'hapsir', 1); sfx('hapsu'); });
    if (ilk) {
      s.un = 1; sus('ba', 'un', 3); sus('fe', 'un', 3);
      zamanla(1.1, () => { tepki('ba', 'kahkaha', 1.4); M.gul(); });
      zamanla(.5, () => { s.pisiAsama = 1; haber(1, 0, false); soyle('p_mt_ac'); });
    }
  }
  function ac(miktar) {
    if (s.pisiAsama !== 1) return;
    s.acma = Math.min(1, s.acma + miktar); eylem();
    const asama = Math.min(ACMA_ASAMA, Math.floor(s.acma * ACMA_ASAMA + 1e-6));
    if (asama > s.acAsama) { s.acAsama = asama; sfx('oklava'); s.kaseHop.tahta = zaman; parca(YER[1] + PS.tahta.x, ZEMIN + PS.tahta.y - 10, 4, P_NOKTA, R_UN, 70, true, 2.5); }
    if (s.acma >= .999) { s.acma = 1; s.pisiAsama = 2; haber(1, 1, false); soyle('p_mt_kalip_sec'); }
  }
  const kaliplar = () => (typeof V16 !== 'undefined' && V16.kalipKalp) ? ['halka', 'cicek', 'kalp'] : ['halka', 'cicek'];
  function kalipX(j, n) { return n === 3 ? PS.tahta.x - 52 + j * 52 : PS.tahta.x - 30 + j * 60; }
  function kalipBul(lx, ly) { const k = kaliplar(); for (let j = 0; j < k.length; j++) if (Math.hypot(lx - kalipX(j, k.length), ly - PS.kalipY) < 28) return j; return -1; }
  function kalipSec(j) {
    if (s.pisiAsama !== 2) return;
    const k = kaliplar(); s.kalip = k[j % k.length]; s.kalipX = kalipX(j % k.length, k.length); s.kalipT = zaman; s.pisiAsama = 3; eylem();
    if (typeof V16 !== 'undefined') V16.kalip = s.kalip;
    sfx('vuu');
    zamanla(.35, () => { sfx('tok'); sfx('pof'); s.kaseHop.tahta = zaman; parca(YER[1] + PS.tahta.x, ZEMIN + PS.tahta.y - 8, 6, P_NOKTA, R_UN, 100, true, 3); });
    zamanla(.9, () => {   // Babaanne artan hamurdan minik kalp yapar; rafta kalır
      tepki('ba', 'mutfak_sun', 1); const d = YER[1];
      uc('miniKalp', d + PS.tahta.x + 30, ZEMIN + PS.tahta.y - 8, d + PS.raf.x, ZEMIN + PS.raf.y - 6, .8, 70, () => { s.miniKalp = true; parca(d + PS.raf.x, ZEMIN + PS.raf.y - 8, 5, P_KALP, R_KALP, 60, true, 3); sfx('ting', {n: 4}); });
    });
    zamanla(1.4, () => {   // iki pişi tavaya uçar
      const d = YER[1];
      for (let j2 = 0; j2 < 2; j2++) zamanla(j2 * .18, () => uc('pisiCig', d + PS.tahta.x - 14 + j2 * 28, ZEMIN + PS.tahta.y - 8, d + PS.tavaYer[j2], ZEMIN + PS.tava.y - 6, .6, 85, () => {
        const p = s.tava[j2]; p.durum = 'pisiyor'; p.t = 0; p.x = PS.tavaYer[j2]; p.kabarcik = 0; sfx('tis');
      }, {olcek: 1}));
      haber(1, 2, false);
    });
    zamanla(2.3, () => { s.pisiAsama = 4; });
  }
  function pisiCevir(oto) {
    const tv = s.tava;
    const hava = tv.find(p => p.durum === 'havada');
    if (hava && !oto) {   // havadayken her dokunuş +1 takla
      hava.takla++; hava.vy -= TAKLA_EK; taklaHizi(hava); sfx('vuu'); eylem(); return;
    }
    const yuksekte = tv.find(p => p.durum === 'yuksek');
    if (yuksekte && !oto) { yuksekte.takla++; sfx('vuu'); eylem(); return; }
    const j = tv.findIndex(p => p.durum === 'hazir'); if (j < 0) return;
    const p = tv[j]; eylem();
    if (oto) tepki('ba', 'mutfak_cevir', 1.1);
    if (j === 1 && !oto && tv[0].durum === 'cevrildi') {   // 2. pişi çok yükseğe uçar, Babaanne'nin spatulasına konar
      p.durum = 'yuksek'; p.t = 0; p.takla = 3; sfx('vuu'); soyle('p_mt_ucti'); tepki('bi', 'zipla', .9); M.gul();
      return;
    }
    p.durum = 'havada'; p.vy = -PISI_ZIPLA; p.y = 0; p.aci = 0; p.takla = 1; taklaHizi(p); sfx('vuu');
    tepki('bi', 'zipla', .6);
  }
  function taklaHizi(p) {   // kalan taklalar inişe yetişsin
    const h = -p.y, kalan = (p.vy + Math.sqrt(Math.max(0, p.vy * p.vy + 2 * PISI_G * h))) / PISI_G;
    p.aciV = Math.max(4, (p.takla * TAU - p.aci) / Math.max(.15, kalan));
  }
  function pisiIndi(p) {
    p.durum = 'cevrildi'; p.y = 0; p.vy = 0; p.aci = 0; p.jole = 1; sfx('pof');
    parca(YER[1] + p.x, ZEMIN + PS.tava.y - 6, 5, P_NOKTA, R_KABARCIK, 70, true, 2.5);
    if (!s.buharSoz) { s.buharSoz = true; zamanla(.8, () => soyle('p_mt_buhar')); }
    if (s.tava.every(q => q.durum === 'cevrildi')) zamanla(.9, pisiTabaga);
  }
  function pisiTabaga() {
    if (s.pisiAsama >= 5) return;
    s.pisiAsama = 5; const d = YER[1];
    for (let j = 0; j < 2; j++) { const p = s.tava[j]; zamanla(j * .2, () => { p.durum = 'yok';
      uc('pisi', d + p.x, ZEMIN + PS.tava.y - 6, d + PS.tahta.x - 12 + j * 24, ZEMIN + PS.tahta.y - 8, .6, 90, () => { s.tabakPisi = true; sfx('tok'); }); }); }
    zamanla(1.1, () => { s.pisiAsama = 6; s.pisi = 2; s.bitti[1] = true; haber(1, 2, true); M.ovgu(); });
  }
  function pisiAdimla(dt) {
    const d = YER[1];
    for (let j = 0; j < 2; j++) {
      const p = s.tava[j]; p.t += dt; p.jole = Math.max(0, p.jole - dt * 1.6);
      if (p.durum === 'pisiyor') {   // balon gibi kabarır, kabarcıklar "pıt pıt" patlar
        p.kabar = yumus(p.t / KABAR_SN);
        const n = Math.floor(p.t / KABAR_SN * 6);
        if (n > p.kabarcik && p.kabarcik < 6) { p.kabarcik++; sfx('pit'); parca(d + p.x + (Math.random() - .5) * 20, ZEMIN + PS.tava.y - 12, 2, P_NOKTA, R_KABARCIK, 50, true, 2.4); }
        if (p.t >= KABAR_SN) { p.durum = 'hazir'; p.hazirT = zaman; if (!s.cevirSoz) { s.cevirSoz = true; soyle('p_mt_cevir'); } }
      } else if (p.durum === 'hazir') {
        if (zaman - Math.max(p.hazirT, sonEylem) > OTO_CEVIR && !s.tava.some(q => q.durum === 'havada' || q.durum === 'yuksek' || q.durum === 'spatula')) pisiCevir(true);
      } else if (p.durum === 'havada') {
        p.vy += PISI_G * dt; p.y += p.vy * dt; p.aci = Math.min(p.takla * TAU, p.aci + p.aciV * dt);
        if (p.y >= 0 && p.vy > 0) pisiIndi(p);
      } else if (p.durum === 'yuksek') {   // betikli yol: yükselir, 1 sn ekrandan çıkar, spatulaya iner
        if (p.t > 2.1) { const e = spatulaEl(); if (e) { p.durum = 'spatula'; p.t = 0; tepki('ba', 'goster', 1.3); sfx('tok'); soyle('p_mt_yakaladi'); M.ovgu(); } else pisiIndi(p); }
      } else if (p.durum === 'spatula') {
        if (p.t > 1.3 || !spatulaEl()) { p.durum = 'havada'; p.vy = -260; p.y = -40; p.aci = 0; p.takla = 1; taklaHizi(p); tepki('ba', 'mutfak_cevir', .8); }
      }
    }
  }
  function buharYap() {
    const b = BUHAR.find(q => !q.aktif) || BUHAR[0];
    Object.assign(b, {aktif: true, x: YER[1] + PS.tava.x + (Math.random() - .5) * 16, y: ZEMIN + PS.tava.y - 40, t: 0, sekil: buharSira++ % BUHAR_SEKIL.length});
    sfx('ting', {n: b.sekil}); s.buharSoz = true; OLAY.emit('mt16Dokun', {ad: 'buhar'});
  }
  function pisiCiz(tm) {
    const st = s, sira = siradaki();
    // un kesesi
    if (st.vardi[1] || st.bitti[1]) {
      const dv = davet(sira === 'un'), bas = zipU(zaman - st.unT, .35);
      C.save(); C.translate(PS.un.x, PS.un.y + 14 - dv); C.scale(1 + bas * .12, (st.un ? .86 : 1) - bas * .12);
      yol('M-15 0 Q-18 -18 -11 -26 Q-6 -30 0 -27 Q6 -30 11 -26 Q18 -18 15 0Z', '#efe0c4', KONTUR, 2.6);
      yol('M-8 -27 Q0 -31 8 -27', null, '#b98d5e', 3);
      oval(-5, -12, 5, 7, '#fff8ea'); C.restore();
      if (st.un) { oval(PS.un.x + 26, PS.un.y + 10, 22, 4, '#fff8ea'); oval(PS.tahta.x - 10, PS.tahta.y - 2, 30, 4, 'rgba(255,248,234,.8)'); }
    }
    // tava ve içindeki pişiler
    koy(tavaR(), PS.tava.x, PS.tava.y);
    for (let j = 0; j < 2; j++) {
      const p = st.tava[j]; if (p.durum === 'yok' || p.durum === 'yuksek' || p.durum === 'spatula') continue;
      const nefes = p.durum === 'hazir' ? 1 + .06 * Math.sin(tm * 5 + j) : 1, kabar = p.durum === 'cevrildi' ? 1.15 : 1 + .35 * p.kabar;
      const cs = Math.cos(p.aci), jo = p.jole * Math.sin(zaman * 30) * .18, dv = p.durum === 'hazir' ? davet(sira === 'pisi', j * .3) : 0;
      const ust = p.durum === 'cevrildi' || cs < 0;
      koy(pisiR(st.kalip, ust), p.x, PS.tava.y - 8 + p.y - dv, .62 * (1 + jo), .62 * Math.max(.18, Math.abs(cs)) * kabar * nefes * (1 - jo), p.durum === 'havada' ? Math.sin(p.aci) * .15 : 0);
    }
    // buhar (pamuk gibi) ve şekiller
    if (st.pisiAsama >= 3 && st.pisiAsama < 6) buharCiz(PS.tava.x, PS.tava.y - 18, tm);
    // hamur tahtası
    oval(PS.tahta.x, PS.tahta.y + 2, 50, 12, '#d7a774', KONTUR, 2.4); oval(PS.tahta.x, PS.tahta.y, 46, 9, '#e8bf8c');
    if (st.pisiAsama <= 2) {
      const surukle = parmak && parmak.tur === 'oklava', oran = Math.min(1, st.acma + (surukle ? parmak.birikim : 0)), dv = davet(sira === 'hamur') + zipU(zaman - (st.kaseHop.tahta || -9), .25) * 4;
      const rx = 20 + 24 * oran + st.uzama, ry = 13 - 6 * oran;
      oval(PS.tahta.x + st.uzama * .5, PS.tahta.y - 4 - dv, rx, ry, '#ffebba', '#be9567', 2.2);
      oval(PS.tahta.x - 6 + st.uzama * .4, PS.tahta.y - 7 - dv, rx * .55, ry * .4, '#fff6d8');
      if (st.pisiAsama <= 1) {   // oklava: parmakla yuvarlanır
        const ox = PS.tahta.x - 4 + (surukle ? sinir(parmak.x - YER[1] - PS.tahta.x, -36, 36) : Math.sin(tm * 1.4) * 4), oy = PS.tahta.y - 18 + oran * 4 - dv;
        C.save(); C.translate(ox, oy); C.rotate(-.12);
        cizgi(-40, 0, 40, 0, '#8d5a46', 7); cizgi(-25, 0, 25, 0, KONTUR, 19); cizgi(-24, 0, 24, 0, '#d79a62', 15); cizgi(-20, -4, 18, -4, '#f6c897', 2.4);
        const don = (surukle ? parmak.mesafe : 0) * .2; for (let k = 0; k < 3; k++) { const xx = ((k * 16 + don) % 48) - 24; cizgi(xx, -6, xx, 6, '#b8784a', 1.6); }
        C.restore();
      }
      if (st.pisiAsama === 2) {   // kalıplar havada bekler
        const k = kaliplar();
        for (let j = 0; j < k.length; j++) {
          const x = kalipX(j, k.length), y = PS.kalipY + Math.sin(tm * 2.4 + j * 1.7) * 3 - davet(sira === 'kalip', j * .4);
          oval(x, y, 25, 23, '#fff3d8', '#b48c72', 2.2); C.globalAlpha = .9; koy(pisiR(k[j], false), x, y, .62, .62); C.globalAlpha = 1;
        }
      }
    } else if (st.pisiAsama === 3) {   // seçilen kalıp havadan "pat" diye iner, hamur kesilir
      const u = sinir((zaman - st.kalipT) / .35, 0, 1), ez = zaman - st.kalipT > .35 ? Math.sin((zaman - st.kalipT - .35) * 26) * Math.exp(-(zaman - st.kalipT - .35) * 6) * .25 : 0;
      oval(PS.tahta.x, PS.tahta.y - 4, 44, 7, '#ffebba', '#be9567', 2.2);
      if (zaman - st.kalipT < 1.4) { const kx = st.kalipX + (PS.tahta.x - st.kalipX) * u, ky = PS.kalipY + (PS.tahta.y - 14 - PS.kalipY) * (u * u);
        C.globalAlpha = 1 - sinir((zaman - st.kalipT - 1) / .4, 0, 1); oval(kx, ky, 25 * (1 + ez), 23 * (1 - ez), '#fff3d8', '#b48c72', 2.2); koy(pisiR(st.kalip, false), kx, ky, .62 * (1 + ez), .62 * (1 - ez)); C.globalAlpha = 1; }
      if (zaman - st.kalipT > .4 && zaman - st.kalipT < 1.6) for (let j = 0; j < 2; j++) koy(pisiR(st.kalip, false), PS.tahta.x - 14 + j * 28, PS.tahta.y - 7, .5, .38);
    } else if (st.tabakPisi) {   // biten pişiler tabakta
      koy(tabakR(), PS.tahta.x, PS.tahta.y - 4, .9, .9);
      for (let j = 0; j < 2; j++) koy(pisiR(st.kalip, true), PS.tahta.x - 12 + j * 24, PS.tahta.y - 10 - j * 3, .55, .5);
    }
    if (st.miniKalp) {   // rafta kalan minik kalp
      cizgi(PS.raf.x - 18, PS.raf.y, PS.raf.x + 18, PS.raf.y, '#a77257', 4); cizgi(PS.raf.x - 14, PS.raf.y, PS.raf.x - 10, PS.raf.y + 10, '#a77257', 3);
      koy(pisiR('kalp', false), PS.raf.x, PS.raf.y - 7 - zipU(zaman - (st.kaseHop.miniKalp || -9), .3) * 6, .32, .32);
    }
  }
  function buharCiz(x, y, tm) {
    C.save(); C.lineCap = 'round';
    for (let j = 0; j < 3; j++) {
      const u = (tm * .6 + j * .33) % 1, xx = x + (j - 1) * 12;
      C.globalAlpha = .6 * Math.sin(Math.PI * u); C.strokeStyle = '#fffaf0'; C.lineWidth = 5 - 2 * u;
      C.beginPath(); C.moveTo(xx, y - u * 40); C.bezierCurveTo(xx + 9, y - u * 40 - 8, xx - 8, y - u * 40 - 13, xx + 2, y - u * 40 - 22); C.stroke();
    }
    C.restore();
  }

  // ══════════════ sofra ══════════════
  function sofraDokun(lx, ly, aktif) {
    const st = s, d = YER[2];
    // çay takımı (yutmaz): çaydanlık doldurur, bardaklar "çın", şekerlik "plop"
    if (Math.abs(lx - SF.cay.x) < 22 && Math.abs(ly - SF.cay.y) < 20) { cayDoldur(); return false; }
    for (let j = 0; j < 3; j++) if (Math.abs(lx - SF.bardak[j]) < 8 && Math.abs(ly - SF.bardakY) < 14) { bardakCal(j); return false; }
    if (Math.abs(lx - SF.seker.x) < 14 && Math.abs(ly - SF.seker.y) < 14) { sekerAt(); return false; }
    // örtü: saklanan Bilbo başını çıkarır
    if (st.sak && st.sak.faz === 'sakli' && Math.abs(lx) < SF.ortu + 30 && ly > -78 && ly < 6) { bilboCiksin(); return false; }
    // yüz yapma rafındaki kâseler
    if (st.raf.length && ly > SF.rafY - 30 && ly < SF.rafY + 10) {
      for (const k of st.raf) if (k.indi && Math.abs(lx - k.x) < 20) { kaseDokun(k); return true; }
    }
    // tabaklar
    for (let j = 0; j < 3; j++) {
      const t = SF.tabak[j]; if (Math.abs(lx - t.x) > t.r + 6 || Math.abs(ly - SF.tabakY + 8) > 26) continue;
      if (!st.tabaklar[j]) { if (aktif && st.vardi[2]) { servis(j, null); return true; } return null; }
      tabakYuzDokun(j); return false;
    }
    if (aktif && st.vardi[2] && st.sofra < 3 && Math.abs(lx - SF.tepsi.x) < 36 && Math.abs(ly - SF.tepsi.y) < 26) return 'tepsi';
    if (Math.abs(lx - SF.kap) < 22 && ly > -24 && ly < 6) { st.kaseHop.kap = zaman; sfx('tik'); return false; }
    return null;
  }
  function servis(j, kaynak) {
    const st = s; if (st.tabaklar[j] || st.sofra >= 3) return;
    const d = YER[2]; st.tabaklar[j] = true; st.sofra++; eylem();
    const t = SF.tabak[j], hx = d + t.x, hy = ZEMIN + SF.tabakY - 10;
    const k0 = kaynak || {x: d + SF.tepsi.x, y: ZEMIN + SF.tepsi.y - 8};
    st.tabakT[j] = -1;
    uc('yemek', k0.x, k0.y, hx, hy, .45, 50, () => {
      st.tabakT[j] = zaman; sfx('ting', {n: [0, 2, 4][j]}); parca(hx, hy - 6, 6, P_YILDIZ, R_YILDIZ, 90, true, 3);
      if (j === 0) tepki('ba', 'alkis', 1.3);
      else if (j === 1) { M.fx.kalp(hx, hy - 30); sfx('kikir'); }
      else pirilSevin(hx + 20, ZEMIN - 250);
      if (st.sofra === 3 && !st.ucuncu) { st.ucuncu = true; zamanla(.5, sofraUcuncu); }
    });
    haber(2, st.sofra, false);
  }
  function sofraUcuncu() {   // Bilbo'nun kabına bisküvi, sonra yüz yapma rafı sepetten dolar
    const st = s, d = YER[2], e = sepetNoktasi();
    tepki('ba', 'mutfak_sun', .8);
    uc('biskuvi', e.x, e.y - 8, d + SF.kap, ZEMIN - 12, .8, 120, () => { st.bilboKap = true; st.kaseHop.kap = zaman; sfx('tik'); parca(d + SF.kap, ZEMIN - 16, 5, P_YILDIZ, R_YILDIZ, 70, true, 3); if (st.sak) bilboDisari(); else tepki('bi', 'kokla', 1.5); }, {don: 1.2});
    zamanla(1.1, () => {
      const turler = ['zeytin', 'domates', 'peynir', 'recel']; if (typeof V16 !== 'undefined' && V16.bal) turler.push('bal');
      const n = turler.length, ara = n === 5 ? 46 : 54;
      st.raf = turler.map((tur, k) => ({tur, x: (k - (n - 1) / 2) * ara, indi: false, hop: -9}));
      st.yuzBasla = zaman; const p = sepetNoktasi();
      st.raf.forEach((k, i) => zamanla(i * .14, () => uc(k.tur, p.x, p.y - 8, d + k.x, ZEMIN + SF.rafY - 6, .55, 70, () => { k.indi = true; k.hop = zaman; sfx('pit'); })));
      zamanla(n * .14 + .5, () => soyle('p_mt_yuz'));
    });
  }
  function kaseDokun(k) {
    const st = s, d = YER[2]; k.hop = zaman; eylem(); sfx('plop');
    const parcaAd = YUZ_PARCA[k.tur];
    if (KATIK.includes(k.tur) && !st.imza) { st.imza = k.tur; st.imzaT = zaman; if (typeof V16 !== 'undefined') V16.secilenKatik = k.tur; }
    const j = st.yuz.findIndex((y, i) => st.tabaklar[i] && (parcaAd === 'sac' ? !y.sac : !y[parcaAd]));
    if (j < 0) { for (const y of st.yuz) { y.ifade = 1; y.ifadeT = zaman; } sfx('kikir'); return; }   // hepsinde var: tabaklar göz kırpar
    if (st.sonTabak < 0 && KATIK.includes(k.tur)) st.sonTabak = j;
    const t = SF.tabak[j], tur = parcaAd === 'sac' && j === 0 ? 'maydanozKivir' : k.tur;
    uc(tur, d + k.x, ZEMIN + SF.rafY - 6, d + t.x, ZEMIN + SF.tabakY - 18, .45, 40, () => {
      const y = st.yuz[j];
      if (parcaAd === 'sac') y.sac = j === 0 ? 'maydanoz' : k.tur; else y[parcaAd] = true;
      st.yuzSay++; sfx('pit'); y.ifadeT = zaman; y.ifade = 0;
      if (parcaAd === 'sac' && j === 0) { tepki('ba', 'kahkaha', 1.8); M.gul(); }   // maydanoz bukleleri kendi saçına benzer
      if (y.goz && y.gulus && y.sac && y.yanak) { y.kirpT = zaman; sfx('kikir'); }
    }, {olcek: .6, don: .8});
  }
  function tabakYuzDokun(j) {   // dolu tabağa dokununca ifade değişir; üçüne sırayla dokununca do-mi-sol koro
    const st = s, y = st.yuz[j]; y.ifade = (y.ifade + 1) % 5; y.ifadeT = zaman; nota([0, 2, 4][j] + (y.ifade % 2));
    st.tabakT[j] = zaman;
    st.tabakSira.push(j); if (st.tabakSira.length > 3) st.tabakSira.shift();
    if (st.tabakSira.join() === '0,1,2') { st.tabakSira.length = 0; for (let k = 0; k < 3; k++) zamanla(.25 + k * .22, () => { st.yuz[k].ifade = 3; st.yuz[k].ifadeT = zaman; nota([0, 2, 4][k]); }); }
  }
  function cayDoldur() {
    const c = s.cay; s.kaseHop.cay = zaman; s.cayDokundu = true;
    if (!c.dolu) { c.dolu = true; c.dolT = zaman; sfx('sirr'); zamanla(.6, () => M.fx.kalp(YER[2] + SF.cay.x - 10, ZEMIN + SF.cay.y - 40)); }
    else { sfx('dudu'); bulut(YER[2] + SF.cay.x + 22, ZEMIN + SF.cay.y - 20, 20, 2); }
    OLAY.emit('mt16Dokun', {ad: 'cay'});
  }
  function bardakCal(j) {
    const c = s.cay, dolu = c.dolu && j < 2; c.bardakT[j] = zaman;
    sfx('cin', {dolu, n: [0, 2, 4][j]});
    c.sira.push(j); if (c.sira.length > 3) c.sira.shift();
    if (c.sira.join() === '0,1,2') { c.sira.length = 0; zamanla(.3, () => nota(0)); zamanla(.5, () => nota(2)); zamanla(.7, () => nota(4)); }   // C-E-G motifi
  }
  function sekerAt() {
    const c = s.cay; c.seker++; c.sekerT = zaman; s.kaseHop.seker = zaman;
    zamanla(.35, () => { sfx('plop'); c.halkaT = zaman; c.halkaJ = c.seker % 2; });
  }
  // ── saklambaç: Bilbo sağdan örtünün altına girer; örtüye dokununca başını çıkarır ──
  function sakBaslat() {
    const E = window.ESLER16; if (!E || typeof E.devral !== 'function' || s.sak || s.bilboKap) return;
    const d = YER[2];
    if (Math.abs(E.bi.x - (d + SF.ortu + 40)) > 260) return;
    E.devral('saklambac', {kim: 'bi', cizme: true});
    s.sak = {faz: 'gir', t: 0, x: E.bi.x, cik: 0, sira: 0};
    soyle('p_mt_saklambac');
  }
  function bilboCiksin() { const k = s.sak; k.faz = 'cik'; k.t = 0; k.sira++; tepki('bi', 'havla', .6); sfx('kikir'); if (k.sira === 1) soyle('p_mt_buldum'); OLAY.emit('mt16Dokun', {ad: 'bilbo'}); }
  function bilboDisari() { const k = s.sak; if (k && k.faz !== 'disari') { k.faz = 'disari'; k.t = 0; } }
  function sakAdimla(dt) {
    const k = s.sak; if (!k) return;
    const E = window.ESLER16, d = YER[2], icX = d + 96, kapX = d + SF.kap + 34;
    k.t += dt;
    if (k.faz === 'gir') { k.x += Math.sign(icX - k.x) * Math.min(Math.abs(icX - k.x), 150 * dt); if (Math.abs(k.x - icX) < 2) { k.faz = 'sakli'; k.t = 0; } }
    else if (k.faz === 'cik' && k.t > 1.3) { k.faz = 'sakli'; k.t = 0; }
    else if (k.faz === 'disari') { k.x += Math.min(160 * dt, Math.max(0, kapX - k.x)); if (k.x >= kapX - 1) { s.sak = null; if (E) { E.git('bi', kapX, {hiz: 400}); E.birak('saklambac'); } tepki('bi', 'kokla', 1.6); return; } }
    if (k.faz === 'sakli' && (Math.abs(P.x - d) > 420 || s.bitti[2])) bilboDisari();
    if (E && typeof E.git === 'function') E.git('bi', Math.max(k.x, P.x + 80), {hiz: 600});   // ESLER'in (görünmez) Bilbo'su da burada dursun
  }
  function bilboOrtuArkasi(tm) {   // örtünün ARKASINDA yürürken (girer/çıkarken) — önce çizilir, örtü üstünü kapatır
    const k = s.sak; if (!k || typeof bilbo15Ciz !== 'function' || (k.faz !== 'gir' && k.faz !== 'disari')) return;
    const d = YER[2];
    BI_O.poz = 'yuru'; BI_O.yon = k.faz === 'gir' ? -1 : 1; BI_O.yw = BI_O.yon; BI_O.faz = (k.x / 30) % 1; BI_O.kuyruk = 1;
    bilbo15Ciz(C, k.x - d, 0, 1, tm, BI_O); C.setTransform(S, 0, 0, S, (-cam.x + d) * S, (-cam.y + ZEMIN) * S);
  }
  const BI_O = {poz: 'otur', yon: 1, yw: 1, ywV: 0, kuyruk: 1, faz: 0, ezil: 0};
  function sakOn(tm) {   // örtü kabarır, kuyruk dışarıda sallanır; dokununca baş örtünün yanından çıkar
    const k = s.sak; if (!k) return;
    const d = YER[2];
    if (k.faz === 'sakli' || k.faz === 'cik') {
      const bx = k.x - d - 10 + Math.sin(tm * 1.3) * 8;
      C.globalAlpha = .9; oval(bx, -40, 34, 26, '#d8848d'); C.globalAlpha = 1;
      C.strokeStyle = '#9e5a66'; C.lineWidth = 2; C.beginPath(); C.ellipse(bx, -40, 34, 26, 0, 3.4, 6.0); C.stroke();
      // kuyruk: örtünün alt kenarından öne kıvrılır (Bilbo sola bakar, kuyruğu sağda)
      const ka = Math.sin(tm * 12) * .5;
      C.save(); C.translate(bx + 36, -6); C.rotate(.9 + ka);
      yol('M0 0 Q-6 -10 -2 -22 Q2 -24 3 -20 Q0 -10 5 0Z', '#67432f', '#4b3024', 1.6); C.restore();
    }
    if (k.faz === 'cik' && typeof bilbo15Ciz === 'function') {
      const u = k.t < .25 ? yumus(k.t / .25) : k.t > 1.05 ? 1 - yumus((k.t - 1.05) / .25) : 1;
      C.save(); C.beginPath(); C.rect(SF.ortu + 1, -140, 120, 150); C.clip();
      BI_O.poz = 'otur'; BI_O.yon = 1; BI_O.yw = 1; BI_O.kuyruk = 1; BI_O.faz = 0;
      const bx = SF.ortu - 52 + 34 * u;
      bilbo15Ciz(C, bx, 0, 1, tm, BI_O); C.setTransform(S, 0, 0, S, (-cam.x + d) * S, (-cam.y + ZEMIN) * S);
      C.restore();
      // başında sırayla peçete, minik ekmek ya da dışarıda dil
      const hx = bx + 30, hy = -56, tur = (k.sira - 1) % 3;
      C.globalAlpha = u;
      if (tur === 0) yol('M' + (hx - 12) + ' ' + (hy + 2) + ' L' + hx + ' ' + (hy - 12) + ' L' + (hx + 12) + ' ' + (hy + 2) + 'Z', '#fff6e2', KONTUR, 1.8);
      else if (tur === 1) { oval(hx, hy - 3, 11, 6, '#e0a45c', KONTUR, 1.8); for (let q = -1; q <= 1; q++) cizgi(hx + q * 5 - 2, hy - 7, hx + q * 5 + 2, hy - 2, '#a86a32', 1.4); }
      else oval(hx + 10, hy + 26, 3, 5, '#e07c86', '#bd5a66', 1.2);
      C.globalAlpha = 1;
    }
  }
  function yuzParcaCiz(tur, x, y, a) {   // uçan yüz parçası (küçük)
    if (tur === 'zeytin') { oval(x - 4, y, 3.2, 3, '#4f4655', '#2f2a33', 1); oval(x + 4, y, 3.2, 3, '#4f4655', '#2f2a33', 1); }
    else if (tur === 'domates') { C.save(); C.translate(x, y); C.rotate(a * .2); yol('M-8 -2 Q0 8 8 -2 Q0 3 -8 -2Z', '#e2533f', '#9b3a2c', 1.2); C.restore(); }
    else if (tur === 'peynir' || tur === 'bal') { for (let k = -1; k <= 1; k++) oval(x + k * 5, y, 2.6, 4, tur === 'bal' ? '#f0b33a' : '#fff0b8', '#c39266', 1); }
    else if (tur === 'recel') { oval(x - 5, y, 3, 2.2, '#f08aa0'); oval(x + 5, y, 3, 2.2, '#f08aa0'); }
    else if (tur === 'maydanoz') { C.strokeStyle = '#4f8a35'; C.lineWidth = 2.2; for (let k = -1; k <= 1; k++) { C.beginPath(); C.arc(x + k * 6, y, 3, 0, 5.2); C.stroke(); } }
  }
  function tabakYuzu(j, x, y, r, tm) {   // tabaktaki pişi bir yüz olur
    const st = s, yz = st.yuz[j], k = r / 30;
    koy(pisiR(st.kalip, true), x, y - 10 * k, .8 * k, .78 * k);
    if (!(j === 2)) koy(kofteR(true), x + 20 * k, y - 4 * k, .42 * k, .42 * k);
    const fy = y - 12 * k, ifade = zaman - yz.ifadeT < 2.5 ? yz.ifade : 0, kirp = zaman - yz.kirpT < .5 || ((tm + j * 1.3) % 4.2) < .12;
    if (yz.sac) {
      if (yz.sac === 'maydanoz') { C.strokeStyle = '#4f8a35'; C.lineWidth = 2.6; for (let q = -2; q <= 2; q++) { C.beginPath(); C.arc(x + q * 6 * k, fy - 16 * k, 3.4 * k, 0, 5.4); C.stroke(); } }
      else for (let q = -2; q <= 2; q++) oval(x + q * 5.5 * k, fy - 15 * k - Math.abs(q) * -1.2, 2.8 * k, 4.4 * k, yz.sac === 'bal' ? '#f0b33a' : '#fff0b8', '#c39266', 1);
    }
    if (yz.goz) {
      for (const sx of [-1, 1]) {
        const gx = x + sx * 7 * k, gy = fy - 4 * k;
        if ((ifade === 1 && sx > 0) || ifade === 4 || kirp) { C.strokeStyle = '#2f2a33'; C.lineWidth = 2; C.beginPath(); C.arc(gx, gy + 1, 3.2 * k, Math.PI + .3, -.3); C.stroke(); }
        else { oval(gx, gy, 3.4 * k, 3.2 * k, '#4f4655', '#2f2a33', 1.2); oval(gx - 1.2 * k, gy - 1.2 * k, 1.1 * k, .8 * k, '#c9c1c6'); }
      }
    }
    if (yz.yanak) { oval(x - 12 * k, fy + 3 * k, 3.6 * k, 2.4 * k, '#f08aa0'); oval(x + 12 * k, fy + 3 * k, 3.6 * k, 2.4 * k, '#f08aa0'); }
    if (yz.gulus) {
      const my = fy + 5 * k;
      if (ifade === 3) oval(x, my + 2 * k, 3.4 * k, 4 * k, '#e2533f', '#9b3a2c', 1.2);
      else if (ifade === 4) { C.beginPath(); C.moveTo(x - 9 * k, my); C.quadraticCurveTo(x, my + 14 * k, x + 9 * k, my); C.closePath(); C.fillStyle = '#e2533f'; C.fill(); C.strokeStyle = '#9b3a2c'; C.lineWidth = 1.2; C.stroke(); }
      else { C.save(); C.translate(x, my); C.scale(k, k); yol('M-9 -2 Q0 9 9 -2 Q0 4 -9 -2Z', '#e2533f', '#9b3a2c', 1.2); C.restore();
        if (ifade === 2) oval(x + 2 * k, my + 5 * k, 2.6 * k, 3 * k, '#ff9aa8', '#d45f70', 1); }
    }
  }
  function sofraCiz(tm) {
    const st = s, vardi = st.vardi[2] || st.bitti[2], sira = siradaki();
    sakOn(tm);
    // çay takımı (arka sıra): şekerlik, bardaklar, çaydanlık
    const sh = zipU(zaman - (st.kaseHop.seker || -9), .3) * 4;
    oval(SF.seker.x, SF.seker.y + 2 - sh, 10, 8, '#e6f0ec', KONTUR, 2); oval(SF.seker.x, SF.seker.y - 6 - sh, 8, 2.6, '#cfe0da', KONTUR, 1.6); oval(SF.seker.x, SF.seker.y - 10 - sh, 2.4, 2.2, '#f2a093', KONTUR, 1.2);
    for (let j = 0; j < 3; j++) {
      const bt = zaman - st.cay.bardakT[j], w = bt < .6 ? Math.sin(bt * 30) * .2 * (1 - bt / .6) : 0, dolu = st.cay.dolu && j < 2 && zaman - st.cay.dolT > .2 + j * .25;
      koy(bardakR(dolu), SF.bardak[j], SF.bardakY - (j === 2 ? 0 : 0), j === 2 ? .8 : 1, j === 2 ? .8 : 1, w);
      if (dolu && zaman - st.cay.dolT < 2.5) { C.globalAlpha = .5; buharCizKucuk(SF.bardak[j], SF.bardakY - 12, tm + j); C.globalAlpha = 1; }
    }
    if (st.cay.sekerT > 0 && zaman - st.cay.sekerT < .4) { const u = (zaman - st.cay.sekerT) / .4, j = st.cay.seker % 2; oval(SF.seker.x + (SF.bardak[j] - SF.seker.x) * u, SF.seker.y - 12 + (SF.bardakY - 10 - SF.seker.y + 12) * u - Math.sin(Math.PI * u) * 22, 2.6, 2.6, '#ffffff', KONTUR, 1); }
    if (st.cay.halkaT && zaman - st.cay.halkaT < .6) { const u = (zaman - st.cay.halkaT) / .6; C.globalAlpha = 1 - u; oval(SF.bardak[st.cay.halkaJ], SF.bardakY - 4, 2 + 6 * u, 1 + 2 * u, null, '#ffe2b0', 1.4); C.globalAlpha = 1; }
    const ch = zipU(zaman - (st.kaseHop.cay || -9), .3) * 5, dok = st.cay.dolu && zaman - st.cay.dolT < .8 ? -.5 * Math.sin(Math.PI * (zaman - st.cay.dolT) / .8) : 0;
    koy(caydanlikR(), SF.cay.x, SF.cay.y - 4 - ch - davet(!st.cayDokundu && st.sofra >= 3, .9) * .6, 1, 1, dok);
    // tabaklar ve resimli kartlar (yumak, kalp, yıldız)
    for (let j = 0; j < 3; j++) {
      const t = SF.tabak[j], k = t.r / 30, hop = zipU(zaman - st.tabakT[j], .3) * 6;
      kartCiz(t.kart, t.x - t.r * .2, SF.tabakY - 30 * k - 4, k);
      koy(tabakR(), t.x, SF.tabakY - hop * .3, t.r / 46, t.r / 46);
      if (st.tabaklar[j] && st.tabakT[j] !== -1) tabakYuzu(j, t.x, SF.tabakY - 2 - hop, t.r, tm);
      else if (!st.tabaklar[j] && sira === 'tepsi') { C.globalAlpha = .35 + .2 * Math.sin(tm * 4 + j); oval(t.x, SF.tabakY, t.r * .5, t.r * .15, '#fff3b4'); C.globalAlpha = 1; }
    }
    // servis tepsisi (ayak üstünde) — sürüklenirken parmakta çizilir
    if (vardi && st.sofra < 3 && !(parmak && parmak.tur === 'tepsi')) {
      cizgi(SF.tepsi.x, SF.tepsi.y + 6, SF.tepsi.x, -100, '#a77a60', 5); oval(SF.tepsi.x, -100, 12, 3, '#c08d6c');
      const dv = davet(sira === 'tepsi');
      tepsiYemek(SF.tepsi.x, SF.tepsi.y - dv, 0, 0);
    }
    // asılı yüz yapma rafı (asmadan iki iple sarkar)
    if (st.raf.length) {
      const sal = Math.sin(tm * 1.1) * 1.5;
      C.save(); C.translate(sal, 0);
      cizgi(-118, SF.rafY + 4, -112, SF.rafY - 160, '#c9a27a', 2); cizgi(118, SF.rafY + 4, 112, SF.rafY - 160, '#c9a27a', 2);
      cizgi(-124, SF.rafY + 4, 124, SF.rafY + 4, KONTUR, 7); cizgi(-122, SF.rafY + 3, 122, SF.rafY + 3, '#c98f5c', 4.5); cizgi(-120, SF.rafY + 1.5, 120, SF.rafY + 1.5, KREM, 1.6);
      for (const k of st.raf) if (k.indi) koy(katikR(k.tur), k.x, SF.rafY - 6 - zipU(zaman - k.hop, .3) * 7 - davet(sira === 'kase', k.x * .01));
      C.restore();
    }
    // Bilbo'nun kabı (yerde, masanın sağında)
    const kh = zipU(zaman - (st.kaseHop.kap || -9), .3) * 4;
    oval(SF.kap, 1, 20, 4, 'rgba(87,48,41,.18)');
    yol('M' + (SF.kap - 15) + ' -11 L' + (SF.kap - 20) + ' -2 Q' + SF.kap + ' 3 ' + (SF.kap + 19) + ' -2 L' + (SF.kap + 15) + ' -11Z', '#548a88', '#3d6465', 2);
    oval(SF.kap, -10 - kh, 15, 4, '#b5dbbd', '#3d6465', 1.4); oval(SF.kap, -10 - kh, 11, 2.3, '#525457');
    if (st.bilboKap) koy(biskuviR(), SF.kap, -12 - kh, .6, .6);
    // final dalgası: örtüdeki 13 yıldız soldan sağa yanar
    if (st.dalgaT > 0) for (let j = 0; j < 13; j++) {
      const u = zaman - st.dalgaT - j * .05; if (u < 0) continue;
      const parla = u < .4 ? 1 + .6 * Math.sin(Math.PI * u / .4) : 1;
      yildiz((j - 6) * 20, -62 + Math.cos((j - 6) * .45) * 2, 4.2 * parla, '#ffe27a');
    }
  }
  function buharCizKucuk(x, y, tm) { C.strokeStyle = '#fffaf0'; C.lineWidth = 2; const u = tm % 1; C.beginPath(); C.moveTo(x, y - u * 10); C.quadraticCurveTo(x + 4, y - u * 10 - 5, x, y - u * 10 - 10); C.stroke(); }
  function kartCiz(tur, x, y, k) {   // yazısız yer kartı
    C.save(); C.translate(x, y); C.scale(k, k); C.rotate(-.06);
    C.fillStyle = '#fff6e2'; C.strokeStyle = KONTUR; C.lineWidth = 1.6; C.beginPath(); C.roundRect(-9, -8, 18, 14, 3); C.fill(); C.stroke();
    if (tur === 'yumak') { oval(0, -1, 4.6, 4.6, '#f3a6c0', '#c9708f', 1); C.strokeStyle = '#c9708f'; C.lineWidth = .9; C.beginPath(); C.moveTo(-3.5, -3); C.quadraticCurveTo(0, 0, 3, 2.8); C.moveTo(-4, 1); C.quadraticCurveTo(-1, -3, 3.4, -2.6); C.stroke(); }
    else if (tur === 'kalp') kalp(0, -1, 5, '#e76f86');
    else yildiz(0, -1, 5.4, '#f0b33a');
    C.restore();
  }
  function tepsiYemek(x, y, ox, oy) {   // tepsi + üstünde pişi ve köfte (ox/oy: sallanma payı)
    koy(tepsiR(), x, y);
    koy(pisiR(s.kalip, true), x - 9 + ox * .6, y - 7 + oy * .6, .48, .42);
    koy(kofteR(true), x + 10 + ox, y - 8 + oy, .42, .42);
  }

  // ══════════════ ortak: sıradaki iş, davet, el ipucu, yol balonu ══════════════
  function siradaki() {
    const i = etkin(); if (i < 0 || !s.vardi[i]) return '';
    if (i === 0) return s.maydanoz === 0 ? 'maydanoz' : s.yumurta < 2 ? 'yumurta' : s.maydanoz === 2 && s.kofte < 3 ? 'hamur' : '';
    if (i === 1) return s.pisiAsama === 0 ? 'un' : s.pisiAsama === 1 ? 'hamur' : s.pisiAsama === 2 ? 'kalip' : s.pisiAsama === 4 && s.tava.some(p => p.durum === 'hazir') ? 'pisi' : '';
    return s.sofra < 3 ? 'tepsi' : s.raf.length && s.raf[0].indi && !s.imza ? 'kase' : '';
  }
  function davet(bu, faz = 0) {   // sıradaki nesne ara sıra hoplayıp çağırır (Feza yakınken)
    if (!bu || parmak || !yakinda(Math.max(0, etkin()), 380)) return 0;
    const t = (zaman + faz) % 2.2; return t < .34 ? Math.sin(Math.PI * t / .34) * 5 : 0;
  }
  function elKonum(sira, i, t) {   // el ipucunun yerel noktası (t: 0..1 gösterim içi)
    const ileri = Math.floor((ipucuBekle - EL_ILK) / EL_ARA);
    if (sira === 'maydanoz') return [KF.maydanoz.x, KF.maydanoz.y - 4 - 8 * Math.abs(Math.sin(t * Math.PI * 2))];
    if (sira === 'yumurta') return [KF.yumurta.x, KF.yumurta.y - 8 - 8 * Math.abs(Math.sin(t * Math.PI * 2))];
    if (sira === 'hamur' && i === 0) return [KF.kase.x + 18 * Math.sin(t * TAU), KF.kase.y - 6 + 6 * Math.cos(t * TAU)];
    if (sira === 'un') return [PS.un.x, PS.un.y - 6 - 8 * Math.abs(Math.sin(t * Math.PI * 2))];
    if (sira === 'hamur') return [PS.tahta.x - 30 + 60 * (.5 - .5 * Math.cos(t * TAU)), PS.tahta.y - 18];
    if (sira === 'kalip') { const n = kaliplar().length; return [kalipX(ileri % n, n), PS.kalipY + 6 - 6 * Math.abs(Math.sin(t * Math.PI * 2))]; }
    if (sira === 'pisi') { const j = s.tava.findIndex(p => p.durum === 'hazir'); return [PS.tavaYer[Math.max(0, j)], PS.tava.y - 10 - 8 * Math.abs(Math.sin(t * Math.PI * 2))]; }
    if (sira === 'tepsi') { const j = s.tabaklar.indexOf(false), hx = SF.tabak[Math.max(0, j)].x, u = yumus(t * 1.3); return [SF.tepsi.x + (hx - SF.tepsi.x) * u, SF.tepsi.y + (SF.tabakY - 8 - SF.tepsi.y) * u - Math.sin(Math.PI * u) * 14]; }
    if (sira === 'kase') { const k = s.raf[ileri % s.raf.length]; return [k.x, SF.rafY - 2 - 6 * Math.abs(Math.sin(t * Math.PI * 2))]; }
    return null;
  }
  function elIpucu() {
    const i = etkin(); if (i < 0 || parmak || ipucuBekle < EL_ILK || !yakinda(i)) return;
    const t = (ipucuBekle - EL_ILK) % EL_ARA; if (t > EL_SURE) return;
    const n = elKonum(siradaki(), i, t / EL_SURE); if (!n) return;
    C.save(); C.translate(YER[i] + n[0] + 4, ZEMIN + n[1] + 6); C.rotate(-.37); C.lineJoin = 'round';
    C.globalAlpha = .9 * Math.min(1, t / .3, (EL_SURE - t) / .4);
    yol('M0 1 Q-3 -1 -4 3 L-5 15 -9 12 Q-13 10 -13 14 Q-10 22 -4 27 Q1 31 9 27 Q13 25 14 20 L15 11 Q15 7 12 8 L10 11 Q10 6 7 7 L5 10 Q5 5 2 6 L1 10 2 4 Q2 2 0 1Z', '#fff4dd', '#866452', 1.6);
    C.restore();
  }
  const hepsi = () => s.bitti[0] && s.bitti[1] && s.bitti[2];
  function hedef() {
    if (hepsi()) return null;   // MUTFAK16.hedef sofra bitince BOLUM.final'i verir
    let i = etkin(); if (i < 0) return null;
    if (Math.abs(P.x - tabureX(i)) < HEDEF_YAKIN) return null;   // oynarken "kayboldu" uyarısı çıkmasın
    if (P.x - tabureX(i) > HEDEF_YAKIN) { i++; while (i < 3 && s.bitti[i]) i++; if (i >= 3) return null; if (Math.abs(P.x - tabureX(i)) < HEDEF_YAKIN) return null; }
    hedefNokta.tip = ISLER[i]; hedefNokta.x = tabureX(i); hedefNokta.y = ZEMIN; return hedefNokta;
  }
  function yolIpucu(tm) {   // Feza'nın sağ üstünde (Bilbo tarafı) yazısız düşünce balonu: sıradaki yemeğin resmi ve yön
    if (P.ucus || DURUM !== 'oyun') return;
    const bolge = M.bolge(P.x); if (bolge !== 'mutfak' && bolge !== 'pisi' && bolge !== 'teras') return;
    const i = etkin(); let hx, tip;
    if (i >= 0) { hx = tabureX(i); tip = ISLER[i]; } else if (hepsi() && P.x < X.yolIpucu) { hx = X.final; tip = 'aile'; } else return;
    const fark = hx - P.x; if (Math.abs(fark) < BALON_UZAK || tm < 2) return;
    const u = tm % 5.4; if (u > 4) return;
    const yon = Math.sign(fark);
    C.save(); C.translate(P.x + 78, Math.min(P.y, ZEMIN) - 168 + Math.sin(tm * 2) * 2.5);
    C.globalAlpha = .9 * Math.min(1, u / .35, (4 - u) / .45);
    oval(-34, 30, 3.5, 3, '#fff0d7', '#c49d83', 1.2); oval(-26, 22, 5, 4, '#fff0d7', '#c49d83', 1.2);
    oval(0, 0, 30, 22, '#fff1d7', '#bf9781', 2);
    if (tip === 'kofte') { koy(kofteR(true), -6, 2, .45, .45); koy(kofteR(true), 7, 4, .4, .4); }
    else if (tip === 'pisi') koy(pisiR(s.kalip, true), 0, 1, .6, .55);
    else if (tip === 'sofra') { koy(tabakR(), 0, 6, .4, .4); koy(pisiR(s.kalip, true), 0, 0, .35, .32); }
    else { kalp(-6, 0, 8, '#e76f86'); koy(tabakR(), 8, 8, .25, .25); }
    C.translate(yon * 37, 0); C.scale(yon, 1); C.fillStyle = '#5f9188'; C.beginPath(); C.moveTo(-2, -7); C.lineTo(9, 0); C.lineTo(-2, 7); C.closePath(); C.fill();
    C.restore();
  }

  // ══════════════ adım ══════════════
  function adim(dt) {
    if (!s || !Number.isFinite(dt) || dt <= 0) return;
    dt = Math.min(dt, .1); zaman += dt;
    for (let k = ZAMANLA.length - 1; k >= 0; k--) if (ZAMANLA[k].t <= zaman) { const f = ZAMANLA[k].fn; ZAMANLA.splice(k, 1); try { f(); } catch (e) { hata('zamanla', e); } }
    parcalariAdimla(dt); ucanlariAdimla(dt);
    for (const b of BUHAR) if (b.aktif && (b.t += dt) > 2.2) b.aktif = false;
    // canlı hamur yayı (k 220, d 14)
    const h = s.hamur, hedefX = parmak && parmak.tur === 'hamur' ? sinir((parmak.x - YER[0] - KF.kase.x) * .25, -HAMUR_KAYMA, HAMUR_KAYMA) : 0,
      hedefY = parmak && parmak.tur === 'hamur' ? sinir((parmak.y - ZEMIN - KF.kase.y) * .2, -6, 6) : 0;
    h.vx += ((hedefX - h.x) * YAY_K - h.vx * YAY_D) * dt; h.vy += ((hedefY - h.y) * YAY_K - h.vy * YAY_D) * dt; h.x += h.vx * dt; h.y += h.vy * dt;
    h.ez = sinir(h.vx * .006, -.2, .2);
    if (!(parmak && parmak.uzat)) { s.uzamaV += (-s.uzama * YAY_K - s.uzamaV * 8) * dt; s.uzama += s.uzamaV * dt; }   // "boyng": hamur yayla geri oturur
    s.tabakSallaV += (-s.tabakSalla * 160 - s.tabakSallaV * 5) * dt; s.tabakSalla += s.tabakSallaV * dt;
    pisiAdimla(dt); sakAdimla(dt);
    // tezgâha Babaanne gelmediyse 3 sn sonra malzemeler yine onun sepetinden uçar (akış hep aynı)
    for (let k = 0; k < 3; k++) {
      if (s.bosalt[k] || s.bitti[k]) continue;
      if (yakinda(k, 260)) { s.yakinT[k] += dt; if (s.yakinT[k] > 3) vardi(k); }
    }
    // saklambaç: sofraya varınca Bilbo örtünün altına girer
    if (s.vardi[2] && !s.sak && !s.bilboKap && !s.bitti[2] && yakinda(2, 240) && zaman - s.vardiT2 > 1.5) sakBaslat();
    // sofra: katık imzası seçildi; birkaç parça daha ya da 4 sn sonra sofra tamam
    if (!s.bitti[2] && s.imza && (s.yuzSay >= 3 || zaman - s.imzaT > 4) && !(s.oto && s.oto.i === 2)) sofraBitti();
    if (!s.bitti[2] && s.raf.length && s.raf[0].indi && !s.imza && zaman - s.yuzBasla > 9 && !s.katikSoz) { s.katikSoz = true; soyle('p_mt_katik_sec'); }
    if (s.vardi[2] && !s.cayDokundu && !s.caySoz && zaman - s.vardiT2 > 7) { s.caySoz = true; soyle('p_mt_cay'); }
    // yol kapanmaz: bitmemiş tezgâhı 400 birim geçen çocuk için Babaanne bitirir
    const ie = etkin();
    if (ie >= 0 && !s.oto && P.x > YER[ie] + GECIP_GIT) tamamla(ie);
    if (s.oto && s.oto.basladi) otoAdimla(dt);
    // el ipucu: 1,5 sn hareketsizlikte, 4 sn'de bir
    if (parmak || ie < 0 || !yakinda(ie) || Math.abs(P.vx) > 30 || !siradaki()) ipucuBekle = 0; else ipucuBekle += dt;
    // çalışma (Feza'nın elleri ve Babaanne'nin pozu parmakla birlikte oynar)
    calisma.aktif = !!(parmak && (parmak.tur === 'hamur' || parmak.tur === 'oklava'));
    calisma.tur = calisma.aktif ? (parmak.tur === 'hamur' ? 'kofte' : 'pisi') : '';
    calisma.oran = calisma.aktif ? (parmak.tur === 'hamur' ? Math.min(1, s.yogurma + parmak.birikim) : Math.min(1, s.acma + parmak.birikim)) : 0;
    if (calisma.aktif) calisma.faz = (parmak.mesafe || 0) / 40;
  }
  function sepettenCikar(i) {   // Babaanne'nin sepeti görünür biçimde boşalır
    const sepet = typeof V16 !== 'undefined' ? V16.sepet : null; if (!sepet) return;
    const al = i === 0 ? ['maydanoz', 'yumurta'] : i === 1 ? ['un', 'kalp'] : ['domates', 'recel', 'zeytin', 'peynir', 'bal'];
    for (const tur of al) { const k = sepet.findIndex(e => e && e.tur === tur); if (k >= 0) sepet.splice(k, 1); }
  }
  function vardi(i) {   // Babaanne tezgâha vardı: sepetini boşaltır, malzemeler hop hop tezgâha dizilir
    if (s.bosalt[i] || s.bitti[i]) return;
    s.bosalt[i] = true; if (i === 2) { s.vardi[2] = true; s.vardiT2 = zaman; }
    const p = sepetNoktasi(), d = YER[i];
    sepettenCikar(i);
    tepki('ba', 'goster', 1);
    if (i === 0) {   // malzemeler inene dek dokunulmaz
      uc('maydanoz', p.x, p.y - 6, d + KF.maydanoz.x, ZEMIN + KF.maydanoz.y, .5, 60, () => { s.vardi[0] = true; sfx('tok'); });
      uc('yumurta', p.x, p.y - 6, d + KF.yumurta.x, ZEMIN + KF.yumurta.y - 10, .6, 70, () => { sfx('tik'); soyle('p_mt_yumurta_kir'); });
    } else if (i === 1) {
      uc('un', p.x, p.y - 6, d + PS.un.x, ZEMIN + PS.un.y, .55, 60, () => { s.vardi[1] = true; sfx('tok'); soyle('p_mt_un'); });
    } else soyle('p_mt_sofra');
  }
  // ── Babaanne bitirir (§6.1 "yol kapanmaz"): kalan adımlar 3 sn'lik tatlı gösteriyle ──
  function tamamla(i) {
    if (i < 0 || i > 2 || s.bitti[i] || s.oto) return;
    if (parmak && parmak.i === i) parmak = null;
    s.oto = {i, t: 0, basladi: false, adim: 0};   // mutfak-aile16 Babaanne'yi tezgâha yürütür, varınca otoBasla()
    if (!window.MutfakAile16 || !window.ESLER16) otoBasla();
  }
  function otoBasla() { if (s.oto && !s.oto.basladi) { const i = s.oto.i; s.oto.basladi = true; s.oto.t = 0; s.vardi[i] = true; s.bosalt[i] = true; sepettenCikar(i); } }
  function otoAdimla(dt) {
    const o = s.oto; o.t += dt;
    const i = o.i, n = Math.floor(o.t / (OTO_SN / 4));   // dört vuruşta biter
    if (n > o.adim) {
      o.adim = n; const d = YER[i];
      parca(d - 40, ZEMIN - 130, 5, P_YILDIZ, R_YILDIZ, 90, true, 3); sfx('ting', {n: n});
      if (i === 0) {
        tepki('ba', 'mutfak_yogur', .8); s.maydanoz = 2; s.yumurta = 2;
        if (s.kofte < 3) { s.kofte++; s.kofteHop = zaman; }
      } else if (i === 1) {
        tepki('ba', 'mutfak_cevir', .8); s.un = 1; s.acma = 1; s.acAsama = 3;
        if (!s.kalip) { s.kalip = 'halka'; if (typeof V16 !== 'undefined' && !V16.kalip) V16.kalip = 'halka'; }
        if (n >= 2) for (const p of s.tava) { p.durum = 'cevrildi'; p.x = PS.tavaYer[s.tava.indexOf(p)]; p.jole = 1; }
        s.pisiAsama = n >= 3 ? 6 : 4; if (n >= 3) s.tabakPisi = true;
      } else {
        tepki('ba', 'mutfak_sun', .8);
        const j = s.tabaklar.indexOf(false); if (j >= 0) { s.tabaklar[j] = true; s.sofra++; s.tabakT[j] = zaman; }
        if (!s.imza) { s.imza = 'recel'; if (typeof V16 !== 'undefined' && !V16.secilenKatik) V16.secilenKatik = 'recel'; }
      }
    }
    if (o.t >= OTO_SN) {
      if (i === 0) { s.kofte = 3; s.bitti[0] = true; haber(0, 3, true); }
      else if (i === 1) { s.pisi = 2; s.pisiAsama = 6; s.tabakPisi = true; for (const p of s.tava) p.durum = 'yok'; s.bitti[1] = true; haber(1, 2, true); }
      else { s.tabaklar = [true, true, true]; s.sofra = 3; s.bilboKap = true; sofraBitti(); }
      s.oto = null; tepki('ba', 'opucuk', 1.2);
    }
  }
  function sofraBitti() {
    if (s.bitti[2]) return;
    s.bitti[2] = true; s.dalgaT = zaman; sfx('zincir');
    for (let j = 0; j < 3; j++) { const y = s.yuz[j]; zamanla(j * .15, () => { y.goz = true; y.gulus = true; y.ifadeT = zaman; y.ifade = 0; y.kirpT = zaman; }); }
    if (s.sonTabak < 0) s.sonTabak = 2;
    if (s.sak) bilboDisari();
    if (typeof V16 !== 'undefined' && !V16.secilenKatik) V16.secilenKatik = s.imza || 'recel';
    zamanla(.7, () => soyle('p_mt_kahvalti'));
    zamanla(1.6, () => soyle('p_mt_tabak_gul'));
    haber(2, 3, true); M.ovgu();
  }

  // ══════════════ çizim ══════════════
  function ciz(tm) {
    C = g;
    for (let i = 0; i < 3; i++) {
      const d = YER[i]; if (d < cam.x - 320 || d > cam.x + VW + 320) continue;
      g.save(); g.translate(d, ZEMIN); g.lineCap = 'round'; g.lineJoin = 'round';
      try {
        if (i === 2) bilboOrtuArkasi(tm);
        koy(tezgahR(i), 0, -54);
        if (i === 0) kofteCiz(tm); else if (i === 1) pisiCiz(tm); else sofraCiz(tm);
      } catch (e) { hata('ciz' + i, e); }
      g.restore();
    }
  }
  function cizOn(tm) {
    C = g; if (!Number.isFinite(tm)) tm = zaman;
    try {
      for (const u of UCAN) if (u.aktif) ucanCiz(u, tm);
      // 2. pişi: yükselir, ekrandan çıkar, spatulaya iner
      const d1 = YER[1];
      for (const p of s.tava) {
        if (p.durum === 'yuksek') {
          const t = p.t, x0 = d1 + p.x, y0 = ZEMIN + PS.tava.y - 8, tepe = cam.y - 90, e = spatulaEl();
          let x, y;
          if (t < .55) { const u = 1 - (1 - t / .55) * (1 - t / .55); x = x0 + 30 * u; y = y0 + (tepe - y0) * u; }
          else if (t < 1.5) continue;
          else { const u = yumus((t - 1.5) / .6), hx = e ? e.onX + 10 : x0 - 20, hy = e ? e.onY - 14 : y0 - 40; x = x0 + 30 + (hx - x0 - 30) * u; y = tepe + (hy - tepe) * u * u; }
          koy(pisiR(s.kalip, true), x, y, .62, .62 * Math.max(.2, Math.abs(Math.cos(t * 14))));
        } else if (p.durum === 'spatula') { const e = spatulaEl(); if (e) koy(pisiR(s.kalip, true), e.onX + 10, e.onY - 14 - zipU(p.t, .3) * 4, .62, .5); }
      }
      spatulaCiz(tm);
      // parmaktaki tepsi: yemek yayla sallanır, hızlı sürükleyince köfte hoplar ama hep tepsiye konar
      if (parmak && parmak.tur === 'tepsi') tepsiYemek(parmak.x, parmak.y - 6, parmak.sx, parmak.sy);
      for (const b of BUHAR) if (b.aktif) {
        const u = b.t / 2.2; C.save(); C.translate(b.x + Math.sin(b.t * 3) * 6, b.y - u * 70); C.scale(1.1 + u * .6, 1.1 + u * .6);
        C.globalAlpha = .85 * Math.sin(Math.PI * Math.min(1, u * 1.4)); yol(BUHAR_SEKIL[b.sekil], '#ffffff', '#e8dccf', 1.4); C.restore();
      }
      parcalariCiz(); elIpucu(); yolIpucu(tm);
      if (window.MutfakAile16 && typeof MutfakAile16.cizOn === 'function') MutfakAile16.cizOn(tm);
    } catch (e) { hata('cizOn', e); }
    C.globalAlpha = 1;
  }
  function spatulaCiz(tm) {   // pişi tezgâhında Babaanne'nin elinde spatula
    if (s.bitti[1] && !s.tava.some(p => p.durum === 'spatula')) return;
    if (s.pisiAsama < 3) return;
    const e = baEl(), E = window.ESLER16; if (!e || !E || Math.abs(E.ba.x - (YER[1] - 110)) > 90) return;
    C.save(); C.translate(e.onX, e.onY); C.rotate(-.5 + (E.ba.poz === 'mutfak_cevir' ? -.4 * Math.max(0, Math.sin(tm * 3.4)) : 0));
    cizgi(-4, 2, 12, -2, '#916445', 3.4); yol('M10 -6 L24 -8 Q27 -2 24 3 L10 2Z', '#c9b8a8', KONTUR, 1.6); C.restore();
  }

  // ══════════════ girdi ══════════════
  function dokun(x, y, id) {
    if (!s) return false;
    if (parmak) return true;   // ikinci parmak Feza'yı yürütmez
    const i = etkin();
    for (let j = 0; j < 3; j++) {
      const d = YER[j]; if (Math.abs(x - d) > 220 || Math.abs(P.x - d) > GORUNUR) continue;
      const lx = x - d, ly = y - ZEMIN; if (ly > 12 || ly < -270) continue;
      const aktif = j === i && s.vardi[j];
      const r = j === 0 ? kofteDokun(lx, ly, aktif) : j === 1 ? pisiDokun(lx, ly, aktif) : sofraDokun(lx, ly, aktif);
      if (r === null || r === undefined) continue;
      if (typeof r === 'string') {   // sürüklenen ya da tutulan tezgâh nesnesi: dokunuşu yutar
        parmak = {i: j, id, tur: r.startsWith('kalip') ? 'kalip' : r, kalip: r.startsWith('kalip') ? +r.slice(5) : -1, x, y, basX: x, basY: y, mesafe: 0, birikim: 0, sx: 0, sy: 0, vx: 0, vy: 0, uzat: false};
        eylem(); return true;
      }
      return r;
    }
    return false;
  }
  function surukle(x, y, id) {
    const p = parmak; if (!p || p.id !== id) return false;
    const dx = x - p.x, dy = y - p.y; p.x = x; p.y = y;
    const yolu = Math.min(45, Math.hypot(dx, dy));
    if (p.tur === 'tepsi') {   // sallanan tepsi: yay
      p.vx = dx; p.sx = sinir(p.sx - dx * .5, -10, 10); p.sy = sinir(p.sy - Math.abs(dx) * .25 - dy * .2, -14, 4);
      if (yolu > 18 && zaman - (p.tingir || -9) > .25) { p.tingir = zaman; sfx('tingir'); }
      if (yolu > 26 && !s.tepsiHopT) { s.tepsiHopT = zaman; tepki('ba', 'sasir', .5); zamanla(.6, () => { tepki('ba', 'alkis', .8); s.tepsiHopT = 0; }); }
      return true;
    }
    if (p.tur === 'kalip') return true;
    if (yolu < 1) return true;
    p.mesafe += yolu;
    if (p.tur === 'hamur' && p.i === 0) {
      if (!yogurulur()) return true;
      p.birikim += yolu / KOFTE_YOL;
      if (zaman - vicikT > VICIK_ARA) { vicikT = zaman; sfx('vicik', {perde: Math.min(1, s.yogurma + p.birikim)}); }
      if (s.yogurma + p.birikim >= 1) { p.birikim = 0; yogur(1); }   // eşik geçince köfte HEMEN çıkar
      eylem();
    } else if (p.tur === 'oklava') {
      const lx = x - YER[1] - PS.tahta.x;
      if (Math.abs(lx) > 70 && !p.koptu) {   // parmak tezgâhı aşarsa hamur uzar, kopunca ya da dönünce "boyng" diye geri oturur
        p.uzat = true; s.uzama = sinir((Math.abs(lx) - 70) * .5, 0, 30) * Math.sign(lx); s.uzamaV = 0;
        if (Math.abs(lx) > 140) { p.uzat = false; p.koptu = true; sfx('boyng'); }
      } else if (Math.abs(lx) <= 70) { if (p.uzat) sfx('boyng'); p.uzat = false; p.koptu = false; }
      p.birikim += yolu / ACMA_YOL;
      if (s.acma + p.birikim >= Math.min(1, (s.acAsama + 1) / ACMA_ASAMA) - 1e-6) { const m = p.birikim; p.birikim = 0; ac(m); }
      eylem();
    }
    return true;
  }
  function birak(x, y, id, iptal) {
    const p = parmak; if (!p || p.id !== id) return false;
    parmak = null;
    if (p.uzat) { sfx('boyng'); }
    if (iptal) return true;
    const kisa = Math.hypot(x - p.basX, y - p.basY) < 18;
    if (p.tur === 'tepsi') {
      const lx = x - YER[2], ly = y - ZEMIN;
      const j = SF.tabak.findIndex((t, k) => !s.tabaklar[k] && Math.abs(lx - t.x) < t.r + 14 && Math.abs(ly - SF.tabakY) < 46);
      if (j >= 0) servis(j, {x, y: y - 6}); else if (kisa) { const k = s.tabaklar.indexOf(false); if (k >= 0) servis(k, null); }
    } else if (p.tur === 'kalip') { if (Math.hypot(x - p.basX, y - p.basY) < 52) kalipSec(p.kalip); }
    else if (p.tur === 'hamur' && p.i === 0) { if (kisa && p.mesafe < 16) yogur(.5); }
    else if (p.tur === 'oklava') { if (kisa && p.mesafe < 16) ac(1 / ACMA_ASAMA + .001); }
    return true;
  }
  function tus(code) {   // klavye: yalnız E ve Enter (Space hep zıplatır)
    if ((code !== 'KeyE' && code !== 'Enter') || !s || parmak) return false;
    const i = etkin(); if (i < 0 || !yakinda(i) || !s.vardi[i]) return false;
    const sira = siradaki();
    if (sira === 'maydanoz') maydanozAt();
    else if (sira === 'yumurta') yumurtaVur();
    else if (sira === 'hamur' && i === 0) yogur(.5);
    else if (sira === 'un') unDok();
    else if (sira === 'hamur') ac(1 / ACMA_ASAMA + .001);
    else if (sira === 'kalip') kalipSec(Math.floor(zaman / .95) % kaliplar().length);
    else if (sira === 'pisi') pisiCevir(false);
    else if (sira === 'tepsi') servis(s.tabaklar.indexOf(false), null);
    else if (sira === 'kase') { const kat = s.raf.filter(k => KATIK.includes(k.tur)); kaseDokun(kat[Math.floor(zaman / .95) % kat.length] || s.raf[0]); }
    else return s.pisiAsama === 3 || s.pisiAsama === 5;   // geçiş anında tuş boşa gitmesin
    return true;
  }
  function yasakKutu() {   // Pırıl bu kutuya (tezgâh yüzeyi ve yemek) girmez
    let en = -1;
    for (let i = 0; i < 3; i++) if (Math.abs(P.x - YER[i]) < 520 && (en < 0 || Math.abs(P.x - YER[i]) < Math.abs(P.x - YER[en]))) en = i;
    if (en < 0) return null;
    const d = YER[en]; yasak.x0 = d - 152; yasak.x1 = d + 156; yasak.y0 = ZEMIN + (en === 2 && s.raf.length ? SF.rafY - 40 : -205); yasak.y1 = ZEMIN - 70;
    return yasak;
  }

  kur();
  window.MutfakOyun16 = {
    kur, adim, ciz, cizOn, dokun, surukle, birak, tus, hedef, tamamla, yasakKutu, calisma, vardi, otoBasla,
    aileCizim: { uc, parca, zamanla, sfx, soyle, baEl, koy, resim, kofteR, pisiR, tabakR, biskuviR, tepsiR, bardakR,
      oval, yol, cizgi, kalp, yildiz, yumus, zipU, sinir, P_NOKTA, P_YILDIZ, R_YILDIZ, KONTUR, KREM, get C() { return C; } },
    get tamam() { return !!(s && hepsi()); }, get durum() { return s; }, get etkin() { return s ? etkin() : 0; },
    yer: i => YER[i], tabureX, TABURE_OFS,
    get biMesgul() { return !!(s && s.sak); },
    get saka() { return !!(s && s.saka); },
    get oto() { return s ? s.oto : null; }
  };
})();
