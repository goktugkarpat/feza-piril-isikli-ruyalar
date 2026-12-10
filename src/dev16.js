/* dev16.js — Babaannemin Mutfağı (Bölüm 16): minicik Feza'nın gözünden "rüya ölçeği" dev dünya (bahçe, kümes, balkon, kiler, salon;
   x < MUTFAK16.M16X0). Sahibi: b16-dev. Sözleşme: src/BOLUM16.md §9 (görsel dil, küçülme/büyüme, performans), §10.2 (DEV16).
   Katmanlar (arkadan öne):
     uzak  : gök şeridi, güneş, bulutlar, tepeler ve hep görünen taş ev (paralaks .15; ev yaklaştıkça büyür, balkonda evin kendisine varılır)
     orta  : dev çimenler, maydanoz ağaçları, kümes perdesi, evin sıvalı duvarı ve cumbası, kiler rafları, salon duvarı (paralaks .5)
     yapılar (dünyaya bağlı): bahçe kapısı, evin çıkıntısı (pencere + mermer pervaz), kiler duvarı ve yüksek penceresi, kapı geçitleri
     zemin, Feza'nın geçerken eğdiği çimen tutamları, basılabilir yüzeylerin varsayılan çizimi (MUTFAK16.yuzeyler, stil ≠ 'kendi')
     ön    : kemerlerin üstündeki duvar, kilerdeki ışık huzmesi ve toz zerreleri, parçacıklar (DEV16.fx), sağ alt köşede bulanık ön plan
   Kapı geçitleri bölge dikişlerini örter: kiler kapısı x 12740–12900, kiler→salon kemeri 17740–17860, büyüme kapısı 20300–20668
   (sağ sövesi mutfak dikişinin, x 20640, üstündedir). Geçidin içi karakterlerin ARKASINDA, kemerin üstündeki duvar ÖNDE ve başların çok üstünde.
   Küçülme (DEV16.kucul): dev dünyanın resmi Feza'nın ayağı çevresinde 0,4'ten 1'e büyür, pırıltı yağar, yüzeyler soluklaşarak belirir.
   Büyüme (DEV16.buyu): kapının içi altın ışıkla dolar; window.MT16_GECIS = {k, x} SAHNE'nin mutfak resmini 1,25'ten 1'e oturtur.
   Performans: büyük resimler önbellek tuvallerinde (orta paneller ≤ 4, zemin panelleri ≤ 4, yapı ve yüzeyler ≤ 26; LRU; ölçek min(S, 1.5));
   kameranın önündeki panel karede en çok bir iş olarak ısıtılır (DEV16.isit). Karede gradyan, shadowBlur ve new yok; parçacıklar sabit havuz.
   SES16: (yok) */
'use strict';
(function () {
  if (typeof BOLUM_NO === 'undefined' || BOLUM_NO !== 16 || !window.MUTFAK16) return;
  const M = MUTFAK16, X0 = M.M16X0, TAU = Math.PI * 2, ZY = 720;

  // ══════════════ sabitler ══════════════
  const KUCUK_OLCEK = .4, KUCUL_SN = 2.4, BUYU_SN = 1.4, KUCUL_YEDEK = 3, KAPI_DOLU_SN = .7, KUCUL_BOLGE = 1600;
  const PW = 1024, PAY = 2;                                       // panel eni ve dikiş payı (birim)
  const ORTA_Y0 = -90, ORTA_Y1 = 724, ZEM_Y0 = 690, ZEM_Y1 = 990;  // orta katman ve zemin panellerinin dikey kapsamı
  const ORTA_P = .5, UZAK_P = .15, BULUT_P = .06, VW_ORT = 960;   // paralaks; orta katman yerleşimi için ortalama görünür en
  const EN_COK = { resim: 4, zemin: 4, parca: 26 }, OLCEK_EN_COK = 1.5, SPRITE_OLCEK = 2, OZEL_EN_COK = 48;
  const ELEME = 400, PARCACIK_SAY = 128, OLAY_EN_COK = 12;
  const KONTUR = '#5a3d34', UST = '#fff3d6', KALIN = 2.5, RAF_KALIN = 12, UST_KENAR = 4;
  const SACAK = 230;                                              // balkondaki ev duvarının saçak hizası (üstünde gök)
  const GOK_ADIM = .025, GOK_UST = -100;                          // gök şeridi: dn16Gun adımı, şeridin dünya üst kenarı
  const B = { bahce: 1600, kumes: 6000, balkon: 8880, kiler: 12800, salon: 17800, kapi2: 20320 };   // bölge sınırları (§4.1)
  const KILER_G = { x0: 12740, x1: 12900, sp: 380, ic: '#5f5550', sol: '#867267', sag: '#55545f', kanat: true, duvar: '#e8ddcc', tas: ['#d4c5af', '#e1d4c0'] };
  const SALON_G = { x0: 17740, x1: 17860, sp: 420, ic: '#7a5a49', sol: '#8c6b58', sag: '#a57b5c', kanat: false, duvar: '#ecdfcc', tas: ['#c08a5c', '#d19c6b'] };
  const BUYU_KAPI = { x0: 20300, x1: 20668, i0: 20340, i1: 20612, sp: 470, tepe: 196 };
  const PENCERE_KILER = { x0: 12990, x1: 13210, y0: 110, y1: 310 };
  const KILIM = [[18000, 18880], [19180, 20180]];
  // orta katman grupları: her grup kendi dünya x aralığına kırpılır (dikişleri kapı geçitleri örter); a: paralaks çapası
  const GRUP = [
    { ad: 'dis', a: 0, x0: -6000, x1: B.kiler, ic: false, pus: '#eef6f2', pusA: .3, i0: -4, i1: 9 },
    { ad: 'kiler', a: B.kiler, x0: B.kiler, x1: B.salon, ic: true, pus: '#dbe9e8', pusA: .2, tavan: '#7b5f4b', i0: -1, i1: 5 },
    { ad: 'salon', a: B.salon, x0: B.salon, x1: X0, ic: true, pus: '#f7e3c6', pusA: .18, tavan: '#e8c7a2', i0: -1, i1: 4 }];
  const YESIL = ['#86c266', '#97cf74', '#74b25a'], CIMEN = ['#9fd07f', '#8cc46e', '#b3dc92', '#7fbb63'], KURU = ['#e9cf7c', '#d9b862', '#f2dc94'];
  const TAHTA = ['#dcb98f', '#d2ad82', '#e0c199'], TAS = ['#d9cdb9', '#cfc1aa', '#e2d7c5'];
  const KAVANOZ = ['#d9675f', '#f1c15a', '#8f9f5c', '#bcd48d', '#f7f1e2', '#f2a65a'], BEZ = ['#e9a3a3', '#9fc0e0', '#b8d79b'];
  const KITAP = ['#c95d5a', '#5f7fa8', '#e2b04e', '#7fae8a', '#b783b5', '#e48a5f', '#6c9fb0'];
  const NOTA = ['#ff9db5', '#ffc46b', '#8fd3ff', '#a8e07a', '#c9a3ff', '#ff9e7a'];
  const GOK = [[0, '#f5c3cb', '#fde2cc'], [.12, '#f1cfdc', '#fde9d0'], [.3, '#bfe0ef', '#fbe7c1'], [.42, '#92cdee', '#e0f3f6'], [.62, '#8ccbee', '#e8f6f4']];
  const STIL = { kontur: KONTUR, kalinlik: KALIN, ustKenar: UST, palet: { yesil: YESIL, cimen: CIMEN, tahta: TAHTA, tas: TAS, kavanoz: KAVANOZ, kitap: KITAP } };

  // ══════════════ çizim yardımcıları ══════════════
  function hata(ad, e) { if (typeof omHataBildir === 'function') omHataBildir('dev16.' + ad, e); else console.error(e); }
  function rnd(s) { let a = s | 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function rr(c, x, y, w, h, r) { c.beginPath(); if (c.roundRect) c.roundRect(x, y, Math.max(0, w), Math.max(0, h), Math.max(0, Math.min(r, w / 2, h / 2))); else c.rect(x, y, w, h); }
  function el(c, x, y, rx, ry, renk, a) { c.beginPath(); c.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), a || 0, 0, TAU); c.fillStyle = renk; c.fill(); }
  function dol(c, renk) { c.fillStyle = renk; c.fill(); }
  function cz(c, renk, w) { c.strokeStyle = renk; c.lineWidth = w; c.stroke(); }
  function kon(c, w) { c.strokeStyle = KONTUR; c.lineWidth = w || KALIN; c.stroke(); }
  function yol(c, p, kapa) { c.beginPath(); c.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); if (kapa) c.closePath(); }
  function kalpYol(c, x, y, s) { c.beginPath(); c.moveTo(x, y + s * .9); c.bezierCurveTo(x - s * 1.4, y, x - s * .7, y - s * 1.1, x, y - s * .4); c.bezierCurveTo(x + s * .7, y - s * 1.1, x + s * 1.4, y, x, y + s * .9); c.closePath(); }
  function hex(h) { const n = parseInt(h.slice(1, 7), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  function karis(a, b, t) { const p = hex(a), q = hex(b), f = i => Math.round(p[i] + (q[i] - p[i]) * t); return 'rgb(' + f(0) + ',' + f(1) + ',' + f(2) + ')'; }
  function ustKenar(c, x0, y, x1) { c.fillStyle = UST; rr(c, x0 + 1, y, x1 - x0 - 2, UST_KENAR, 2); c.fill(); }
  function tuval(w, h) { const t = document.createElement('canvas'); t.width = Math.max(1, Math.ceil(w)); t.height = Math.max(1, Math.ceil(h)); return t; }
  function sfx(ad) { if (window.MZ16 && typeof MZ16.sfx === 'function') { try { MZ16.sfx(ad); } catch (e) { hata('sfx', e); } } }
  function dunya() { g.setTransform(S, 0, 0, S, -cam.x * S, -cam.y * S); }

  // ══════════════ önbellek (LRU; ölçek yalnız büyür, eskiyi isit karede bir tane yeniler) ══════════════
  let KC = 1, isSay = 0, gorResim = 0, gorZemin = 0;
  const ONB = { resim: new Map(), zemin: new Map(), parca: new Map() };
  // d: {tur, x, y, w, h, fn(c, d)} — kutu (dünya ya da panel birimi); fn o kutunun koordinatlarında çizer
  function cizOnb(d) {
    const k = KC, t = tuval(d.w * k, d.h * k), c = t.getContext('2d');
    c.scale(k, k); c.translate(-d.x, -d.y); c.lineJoin = c.lineCap = 'round';
    try { d.fn(c, d); } catch (e) { hata('onbellek.' + (d.ad || d.tur), e); }
    const m = ONB[d.tur], e = { c: t, k };
    m.delete(d); m.set(d, e);
    while (m.size > EN_COK[d.tur]) { const ilk = m.keys().next().value, o = m.get(ilk); m.delete(ilk); o.c.width = o.c.height = 0; }   // belleği hemen bırak
    isSay++; return e;
  }
  function al(d) { const m = ONB[d.tur], e = m.get(d); if (e) { m.delete(d); m.set(d, e); return e; } return cizOnb(d); }
  function hazirMi(d) { const e = ONB[d.tur].get(d); return !!e && e.k >= KC - .01; }
  function koy(d) { const e = al(d); g.drawImage(e.c, d.x, d.y, d.w, d.h); }

  // ══════════════ orta katman öğeleri (panel u birimi; u = dünya x − çapa − (kamera − çapa)·.5) ══════════════
  const uYer = (xw, a) => (xw - a) * (1 - ORTA_P) + VW_ORT * ORTA_P / 2;   // Feza xw'deyken ekranın ortasına düşen u
  const ELEMAN = { dis: [], kiler: [], salon: [] };
  function ekle(gi, tur, xw, o, w) { const G = GRUP[gi], u = uYer(xw, G.a); ELEMAN[G.ad].push(Object.assign({ tur, u, u0: u - w, u1: u + w }, o)); }
  function ekleUzun(gi, tur, xa, xb) { const G = GRUP[gi], u0 = uYer(xa, G.a); ELEMAN[G.ad].push({ tur, u: u0, u0, u1: uYer(xb, G.a) }); }
  (function disKur() {
    const r = rnd(1616), s = () => (r() * 1e9) | 0;
    ekleUzun(0, 'perde', 5900, 8800); ekleUzun(0, 'ev', 9000, 13800); ekleUzun(0, 'tasDuvar', 8450, 9350);   // en arkada uzun parçalar
    for (const x of [9450, 11150, 11850]) ekle(0, 'pencere', x, { s: s() }, 140);
    ekle(0, 'cumba', 10350, {}, 230);
    for (const x of [9150, 12150]) ekle(0, 'oluk', x, {}, 30);
    for (const x of [9750, 10950, 12050]) ekle(0, 'sarmasik', x, { s: s(), h: 380 + r() * 120 }, 70);
    ekle(0, 'kumesEv', 7350, {}, 280); ekle(0, 'yemlik', 6650, {}, 130); ekle(0, 'suluk', 6250, {}, 50);
    for (const x of [6100, 7000, 7900, 8450]) ekle(0, 'saman', x, { s: s(), w: 150 + r() * 110, h: 70 + r() * 60 }, 270);
    for (let x = 1400; x < 6000; x += 620 + r() * 480) ekle(0, 'maydanoz', x, { s: s(), h: 380 + r() * 170 }, 230);
    for (let x = -1100; x < 6200; x += 480 + r() * 420) ekle(0, 'yaprak', x, { s: s(), h: 250 + r() * 170, yon: r() < .5 ? -1 : 1 }, 220);
    for (let x = -800; x < 1700; x += 520 + r() * 300) ekle(0, 'cicek', x, { s: s(), h: 300 + r() * 160, renk: r() < .5 ? 0 : 1 }, 120);
    for (let x = 2200; x < 5800; x += 760 + r() * 520) ekle(0, 'marul', x, { s: s(), R: 80 + r() * 40 }, 140);
    for (let x = -1400; x < 6400; x += 110 + r() * 170) ekle(0, 'cimen', x, { s: s(), h: 150 + r() * 210 }, 110);
    for (let x = 6000; x < 9000; x += 260 + r() * 300) ekle(0, 'cimen', x, { s: s(), h: 90 + r() * 120, kuru: true }, 90);
    for (let x = -900; x < 8800; x += 260 + r() * 340) ekle(0, 'cakil', x, { s: s() }, 80);
  })();
  (function icKur() {
    const r = rnd(1612), s = () => (r() * 1e9) | 0;
    for (let x = 13300; x < 18400; x += 640) ekle(1, 'direk', x, {}, 130);
    for (let x = 13500; x < 18300; x += 520 + r() * 300) ekle(1, 'rafArka', x, { s: s(), y: 300 + ((r() * 3) | 0) * 70, w: 220 + r() * 140 }, 200);
    for (let x = 13700; x < 18300; x += 700 + r() * 500) ekle(1, 'sarimsak', x, { s: s(), y: 84, h: 170 + r() * 90 }, 50);
    for (let x = 13400; x < 18300; x += 380 + r() * 320) { const k = r(); ekle(1, k < .45 ? 'cuval' : k < .7 ? 'fici' : 'sepet', x, { s: s(), w: 80 + r() * 50 }, 90); }
    ekle(2, 'pencereSalon', 18350, {}, 210);
    for (const [x, y, w, h, tur] of [[17980, 250, 120, 150, 0], [18760, 230, 100, 120, 1], [18890, 385, 80, 90, 2], [19640, 240, 150, 120, 3], [20160, 260, 90, 110, 0]]) ekle(2, 'cerceve', x, { y, w, h, ctur: tur }, w / 2 + 16);
    ekle(2, 'saat', 19250, {}, 60); ekle(2, 'lambader', 19050, {}, 170); ekle(2, 'bitki', 19960, {}, 200);
  })();

  const CIZ = {};   // orta katman çizerleri (önbellekte): (c, e, u0, u1)
  CIZ.cimen = function (c, e) {
    const r = rnd(e.s), n = 3 + ((r() * 3) | 0), R = e.kuru ? KURU : CIMEN;
    for (let j = 0; j < n; j++) {
      const bx = e.u + (j - n / 2) * 15 + r() * 8, h = e.h * (.55 + r() * .45), lean = (r() - .5) * .7, w = 14 + r() * 10, tx = bx + lean * h * .55, ty = ZY - h;
      c.beginPath(); c.moveTo(bx - w / 2, ZY); c.quadraticCurveTo(bx - w * .3 + lean * h * .25, ZY - h * .55, tx, ty);
      c.quadraticCurveTo(bx + w * .3 + lean * h * .3, ZY - h * .5, bx + w / 2, ZY); c.closePath(); dol(c, R[(r() * R.length) | 0]);
      c.beginPath(); c.moveTo(bx + w * .1, ZY); c.quadraticCurveTo(bx + lean * h * .27, ZY - h * .52, tx, ty + 6); cz(c, 'rgba(255,255,230,.35)', 2);
    }
  };
  function maydanozYaprak(c, x, y, s, a, renk) {   // üç loblu maydanoz yaprakçığı
    c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s);
    c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-11, -3, -18, -13, -13, -22); c.quadraticCurveTo(-9, -20, -7, -26);
    c.bezierCurveTo(-5, -35, 5, -35, 7, -26); c.quadraticCurveTo(9, -20, 13, -22); c.bezierCurveTo(18, -13, 11, -3, 0, 0); c.closePath(); dol(c, renk);
    c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -27); c.moveTo(0, -9); c.lineTo(-9, -18); c.moveTo(0, -9); c.lineTo(9, -18); cz(c, 'rgba(70,120,55,.55)', 1.6);
    c.restore();
  }
  CIZ.maydanoz = function (c, e) {
    const r = rnd(e.s), h = e.h, lean = (r() - .5) * 60, tx = e.u + lean, ty = ZY - h * .58;
    c.beginPath(); c.moveTo(e.u - 6, ZY); c.quadraticCurveTo(e.u - 4 + lean * .2, ZY - h * .3, tx - 3, ty); c.lineTo(tx + 3, ty); c.quadraticCurveTo(e.u + 6 + lean * .2, ZY - h * .3, e.u + 6, ZY); c.closePath(); dol(c, '#7cb85f');
    const dal = 3 + ((r() * 2) | 0);
    for (let k = 0; k < dal; k++) {
      const a = -1.05 + k * 2.1 / (dal - 1) + (r() - .5) * .3, L = h * (.3 + r() * .14), ex = tx + Math.sin(a) * L, ey = ty - Math.cos(a) * L;
      c.beginPath(); c.moveTo(tx, ty); c.quadraticCurveTo(tx + Math.sin(a) * L * .4, ty - Math.cos(a) * L * .7, ex, ey); cz(c, '#74b058', 4);
      for (let j = 0; j < 6; j++) { const aa = a + (j - 2.5) * .45; maydanozYaprak(c, ex + Math.sin(aa) * 10, ey - Math.cos(aa) * 8, 1.5 + r() * .7, aa, YESIL[j % 3]); }
    }
  };
  CIZ.yaprak = function (c, e) {   // dev, geniş yaprak (sapından eğilir)
    const r = rnd(e.s), h = e.h, d = e.yon, bx = e.u, sx = bx + d * h * .18, sy = ZY - h * .52, L = h * (.62 + r() * .12);
    c.beginPath(); c.moveTo(bx - 5, ZY); c.quadraticCurveTo(bx - 2, ZY - h * .3, sx, sy); c.lineTo(sx + 6 * d, sy + 4); c.quadraticCurveTo(bx + 5, ZY - h * .28, bx + 6, ZY); c.closePath(); dol(c, '#86bd66');
    c.save(); c.translate(sx, sy); c.rotate(-Math.PI / 2 + d * (.75 + r() * .35));
    c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(L * .2, -L * .34, L * .72, -L * .3, L, 0); c.bezierCurveTo(L * .72, L * .3, L * .2, L * .34, 0, 0); dol(c, '#8fc86e');
    c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(L * .2, -L * .34, L * .72, -L * .3, L, 0); c.closePath(); dol(c, '#a3d585');
    c.beginPath(); c.moveTo(0, 0); c.lineTo(L * .97, 0);
    for (let k = 1; k < 6; k++) { const t = k / 6, x = L * t, v = L * .2 * (1 - t * .6); c.moveTo(x, 0); c.quadraticCurveTo(x + L * .08, -v * .5, x + L * .14, -v); c.moveTo(x, 0); c.quadraticCurveTo(x + L * .08, v * .5, x + L * .14, v); }
    cz(c, 'rgba(225,245,200,.7)', 2.2); c.restore();
  };
  CIZ.cicek = function (c, e) {   // dev kozmos çiçeği
    const r = rnd(e.s), h = e.h, lean = (r() - .5) * 90, tx = e.u + lean, ty = ZY - h, R = e.renk ? ['#fff4f0', '#f6e0ec'] : ['#f7b6c8', '#fbd0dc'];
    c.beginPath(); c.moveTo(e.u, ZY); c.quadraticCurveTo(e.u + lean * .1, ZY - h * .55, tx, ty + 10); cz(c, '#7db463', 5);
    for (let k = 0; k < 3; k++) {
      const t = .25 + k * .17, yx = e.u + lean * t * t, yy = ZY - h * t, d = k % 2 ? 1 : -1;
      c.beginPath(); c.moveTo(yx, yy); c.quadraticCurveTo(yx + d * 30, yy - 30, yx + d * 54, yy - 18); cz(c, '#8cc06e', 4);
      c.beginPath(); for (let j = 1; j < 4; j++) { c.moveTo(yx + d * 13 * j, yy - 9 * j); c.lineTo(yx + d * (13 * j + 8), yy - 9 * j - 14); } cz(c, '#8cc06e', 2.5);
    }
    for (let k = 0; k < 8; k++) { c.save(); c.translate(tx, ty); c.rotate(k / 8 * TAU + r() * .1); c.beginPath(); c.ellipse(0, -27, 13, 27, 0, 0, TAU); dol(c, R[k % 2]); c.restore(); }
    el(c, tx, ty, 15, 15, '#f2c24d'); el(c, tx - 4, ty - 4, 6, 6, '#ffe39a');
  };
  function dalgaliElips(c, x, y, rx, ry, renk) {
    c.beginPath(); for (let i = 0; i <= 48; i++) { const t = i / 48 * TAU, m = 1 + .07 * Math.sin(t * 11); if (i) c.lineTo(x + Math.cos(t) * rx * m, y + Math.sin(t) * ry * m); else c.moveTo(x + rx * m, y); }
    c.closePath(); dol(c, renk); cz(c, 'rgba(90,130,60,.35)', 1.5);
  }
  CIZ.marul = function (c, e) {
    const r = rnd(e.s), R = e.R;
    for (let k = 0; k < 7; k++) { const a = Math.PI + k / 6 * Math.PI, rx = R * (.55 + r() * .2); dalgaliElips(c, e.u + Math.cos(a) * R * .45, ZY - R * .35 + Math.sin(a) * R * .25, rx, rx * .8, k % 2 ? '#a9d98a' : '#8fca71'); }
    dalgaliElips(c, e.u, ZY - R * .55, R * .55, R * .45, '#c4e7a6');
  };
  CIZ.cakil = function (c, e) {
    const r = rnd(e.s);
    for (let k = 0; k < 3; k++) { const w = 18 + r() * 34, x = e.u + (k - 1) * 30 + r() * 10; el(c, x, ZY - w * .3, w * .6, w * .42, TAS[k % 3]); el(c, x - w * .15, ZY - w * .45, w * .28, w * .12, 'rgba(255,255,255,.35)'); }
  };
  CIZ.perde = function (c, e, u0, u1) {   // kümes avlusunun tahta perdesi
    const a = Math.max(e.u0, u0 - 70), b = Math.min(e.u1, u1 + 70), PL = 68;
    for (let i = Math.floor(a / PL); i * PL < b; i++) {
      const r = rnd(i * 7919 + 13), x = i * PL, h = 400 + r() * 50, top = ZY - h;
      c.beginPath(); c.moveTo(x + 2, ZY); c.lineTo(x + 2, top + 16); c.quadraticCurveTo(x + PL / 2, top - 10, x + PL - 2, top + 16); c.lineTo(x + PL - 2, ZY); c.closePath();
      dol(c, TAHTA[((i % 3) + 3) % 3]); cz(c, '#a77d5c', 2);
      c.beginPath(); for (let k = 0; k < 3; k++) { const gx = x + 14 + k * 18 + r() * 6; c.moveTo(gx, top + 30 + r() * 30); c.quadraticCurveTo(gx + 4, ZY - h * .5, gx - 2, ZY - 20 - r() * 40); } cz(c, 'rgba(140,100,70,.25)', 1.5);
      if (r() < .4) el(c, x + 20 + r() * 28, top + 80 + r() * 200, 6, 4, '#b98f6a');
    }
    for (const y of [ZY - 110, ZY - 330]) { c.fillStyle = '#c59a70'; c.fillRect(a, y, b - a, 22); c.fillStyle = 'rgba(255,240,210,.5)'; c.fillRect(a, y, b - a, 3); c.fillStyle = 'rgba(100,70,50,.25)'; c.fillRect(a, y + 19, b - a, 3); }
  };
  CIZ.saman = function (c, e) {
    const r = rnd(e.s), w = e.w, h = e.h, x = e.u;
    c.beginPath(); c.moveTo(x - w, ZY); c.bezierCurveTo(x - w * .8, ZY - h * 1.1, x + w * .7, ZY - h * 1.2, x + w, ZY); c.closePath(); dol(c, '#efcf73');
    c.beginPath(); c.moveTo(x - w * .9, ZY); c.bezierCurveTo(x - w * .5, ZY - h * .4, x + w * .5, ZY - h * .45, x + w * .95, ZY); c.closePath(); dol(c, '#dcb75c');
    for (let k = 0; k < 46; k++) { const t = r(), px = x - w + t * 2 * w, top = ZY - h * Math.sin(Math.PI * t) * .9, py = top + r() * (ZY - top), a = (r() - .5) * 1.6, L = 10 + r() * 16;
      c.beginPath(); c.moveTo(px, py); c.lineTo(px + Math.cos(a) * L, py + Math.sin(a) * L); cz(c, r() < .5 ? '#fff0b4' : '#c9a04a', 1.6); }
  };
  CIZ.yemlik = function (c, e) {
    const x = e.u, r = rnd(77);
    for (const lx of [x - 90, x + 90]) { rr(c, lx - 7, ZY - 70, 14, 70, 3); dol(c, '#b88b62'); }
    yol(c, [x - 120, ZY - 110, x + 120, ZY - 110, x + 100, ZY - 62, x - 100, ZY - 62], true); dol(c, '#c99a6c'); kon(c, 2);
    c.beginPath(); c.moveTo(x - 112, ZY - 110); c.quadraticCurveTo(x, ZY - 134, x + 112, ZY - 110); c.closePath(); dol(c, '#f0d38a');
    for (let k = 0; k < 26; k++) el(c, x - 100 + r() * 200, ZY - 112 - r() * 12, 2.4, 1.8, r() < .5 ? '#e0b45a' : '#fff0c0');
  };
  CIZ.suluk = function (c, e) {
    const x = e.u; c.beginPath(); c.ellipse(x, ZY - 18, 46, 16, 0, 0, Math.PI); c.closePath(); dol(c, '#7fb2d6');
    el(c, x, ZY - 18, 46, 9, '#cdeaf7'); el(c, x - 12, ZY - 20, 12, 3, '#ffffff'); c.beginPath(); c.ellipse(x, ZY - 18, 46, 9, 0, 0, TAU); kon(c, 2);
  };
  CIZ.kumesEv = function (c, e) {   // arkadaki kırmızı kümes evi: kalp pencere, yuvarlak kapı, rampa
    const x = e.u, w = 400, h = 300, y0 = ZY - h, hw = w / 2 + 40;
    rr(c, x - w / 2, y0, w, h, 6); dol(c, '#cf7a62');
    for (let k = 0; k < 10; k++) { c.fillStyle = k % 2 ? 'rgba(255,220,200,.18)' : 'rgba(120,50,40,.08)'; c.fillRect(x - w / 2 + k * 40, y0, 40, h); }
    c.beginPath(); for (let k = 1; k < 10; k++) { c.moveTo(x - w / 2 + k * 40, y0 + 4); c.lineTo(x - w / 2 + k * 40, ZY); } cz(c, 'rgba(110,50,40,.35)', 2);
    for (const px of [x - w / 2 - 6, x + w / 2 - 10]) { rr(c, px, y0, 16, h, 4); dol(c, '#fbefe2'); }
    yol(c, [x - hw, y0 + 10, x, y0 - 150, x + hw, y0 + 10], true); dol(c, '#9a6650'); kon(c, 2.5);
    c.beginPath(); for (let k = 1; k < 5; k++) { const t = k / 5, y = y0 - 150 + 160 * t; c.moveTo(x - hw * t, y); c.lineTo(x + hw * t, y); } cz(c, 'rgba(90,50,40,.4)', 2);
    rr(c, x - 150, y0 + 60, 90, 80, 8); dol(c, '#fbefe2'); rr(c, x - 142, y0 + 68, 74, 64, 6); dol(c, '#7a4a3c'); kalpYol(c, x - 105, y0 + 98, 17); dol(c, '#ffe2a0');
    c.beginPath(); c.moveTo(x + 40, ZY); c.lineTo(x + 40, ZY - 110); c.arc(x + 90, ZY - 110, 50, Math.PI, 0); c.lineTo(x + 140, ZY); c.closePath(); dol(c, '#6e3f33'); kon(c, 2);
    yol(c, [x + 60, ZY - 8, x + 140, ZY - 8, x + 240, ZY, x + 60, ZY], true); dol(c, '#c9a073');
  };
  CIZ.tasDuvar = function (c, e, u0, u1) {   // kümesten eve geçişte alçak taş bahçe duvarı
    const a = Math.max(e.u0, u0 - 70), b = Math.min(e.u1, u1 + 70), top = 540;
    c.save(); c.beginPath(); c.rect(e.u0, top - 30, e.u1 - e.u0, ZY - top + 30); c.clip();
    for (let row = 0; row < 5; row++) { const y = top + row * 36, off = row % 2 ? 32 : 0;
      for (let x = Math.floor((a - off) / 64) * 64 + off; x < b; x += 64) { const q = rnd(row * 997 + Math.round(x)); rr(c, x + 2, y + 2, 60, 32, 10); dol(c, TAS[(q() * 3) | 0]); cz(c, '#bba98f', 1.5); } }
    rr(c, e.u0, top - 18, e.u1 - e.u0, 22, 8); dol(c, '#e4d9c6'); cz(c, '#bba98f', 1.5);
    for (let x = Math.floor(a / 50) * 50; x < b; x += 50) { const q = rnd(x + 5); el(c, x + q() * 40, top - 16 - q() * 6, 12 + q() * 8, 8, q() < .5 ? '#8cc06a' : '#9fcd7c'); }
    c.restore();
  };
  CIZ.ev = function (c, e, u0, u1) {   // evin sıvalı duvarı, taş süpürgelik, saçak ve kiremitler (üstü gök)
    const a = Math.max(e.u0, u0 - 40), b = Math.min(e.u1, u1 + 40);
    c.fillStyle = '#f6dcc2'; c.fillRect(a, SACAK, b - a, ZY - SACAK);
    for (let x = Math.floor(a / 150) * 150; x < b; x += 150) { const q = rnd(x * 7 + 3); el(c, x + q() * 120, SACAK + 70 + q() * 300, 50 + q() * 40, 26 + q() * 20, 'rgba(236,200,168,.32)'); }
    for (let row = 0; row < 3; row++) { const y = 600 + row * 40, off = row % 2 ? 45 : 0;
      for (let x = Math.floor((a - off) / 90) * 90 + off; x < b; x += 90) { rr(c, x + 2, y + 2, 86, 36, 8); dol(c, (Math.round(x / 90) + row) % 2 ? '#ddc9aa' : '#d4c0a0'); cz(c, '#bba584', 1.5); } }
    c.fillStyle = '#d47a59'; c.fillRect(a, SACAK - 72, b - a, 72);
    c.beginPath(); for (let x = Math.floor(a / 36) * 36; x < b; x += 36) { c.moveTo(x, SACAK - 72); c.lineTo(x, SACAK); } cz(c, 'rgba(150,70,50,.35)', 2);
    for (let x = Math.floor(a / 36) * 36; x < b; x += 36) { c.beginPath(); c.arc(x + 18, SACAK, 18, 0, Math.PI); dol(c, '#c96f50'); }
    c.fillStyle = 'rgba(255,220,190,.4)'; c.fillRect(a, SACAK - 72, b - a, 4);
    c.fillStyle = 'rgba(150,100,70,.22)'; c.fillRect(a, SACAK + 16, b - a, 22);
    if (a <= e.u0 + 1) for (let k = 0; k < 7; k++) { rr(c, e.u0, SACAK + 20 + k * 54, k % 2 ? 40 : 62, 48, 6); dol(c, '#ead6bc'); cz(c, '#d1b99a', 1.5); }   // köşe taşları
  };
  CIZ.pencere = function (c, e) {   // panjurlu pencere, tül, sardunyalı çiçeklik
    const x = e.u, w = 150, h = 210, y = 310, r = rnd(e.s);
    for (const d of [-1, 1]) { const px = x + d * (w / 2 + 44); rr(c, px - 32, y - 6, 64, h + 12, 6); dol(c, '#86bba6'); kon(c, 2);
      c.beginPath(); for (let k = 1; k < 12; k++) { c.moveTo(px - 24, y + k * 18); c.lineTo(px + 24, y + k * 18 - 4); } cz(c, '#6a9d89', 2); }
    rr(c, x - w / 2 - 10, y - 10, w + 20, h + 20, 8); dol(c, '#fbf3e6'); kon(c, 2);
    rr(c, x - w / 2, y, w, h, 4); dol(c, '#cfe8f2');
    yol(c, [x - w / 2 + 20, y + h, x + 10, y, x + 40, y, x - w / 2 + 50, y + h], true); dol(c, 'rgba(255,255,255,.4)');
    c.globalAlpha = .7; c.beginPath(); c.moveTo(x - w / 2, y); c.lineTo(x + w / 2, y); c.lineTo(x + w / 2, y + h * .55);
    for (let k = 7; k >= 0; k--) { const px = x - w / 2 + k * w / 8; c.quadraticCurveTo(px + w / 16, y + h * .63, px, y + h * .55); }
    c.closePath(); dol(c, '#ffffff'); c.globalAlpha = 1;
    c.fillStyle = '#fbf3e6'; c.fillRect(x - 4, y, 8, h); c.fillRect(x - w / 2, y + h * .45, w, 7);
    for (let k = 0; k < 9; k++) el(c, x - w / 2 + 6 + k * (w - 12) / 8, y + h + 4 - r() * 10, 13, 9, '#7fb466');
    for (let k = 0; k < 6; k++) { const px = x - w / 2 + 14 + k * (w - 28) / 5, py = y + h - 10 - r() * 16;
      for (let j = 0; j < 5; j++) el(c, px + Math.cos(j * 1.26) * 7, py + Math.sin(j * 1.26) * 7, 6, 6, j % 2 ? '#ec6b63' : '#f2837a'); el(c, px, py, 3.5, 3.5, '#ffd2c0'); }
    rr(c, x - w / 2 - 14, y + h + 8, w + 28, 34, 6); dol(c, '#c98f62'); kon(c, 2);
  };
  CIZ.cumba = function (c, e) {   // üst kattan çıkan ahşap cumba
    const x = e.u, w = 420, y0 = ORTA_Y0, y1 = SACAK + 150;
    c.fillStyle = 'rgba(150,100,70,.2)'; c.fillRect(x - w / 2 + 10, y1, w - 20, 44);
    rr(c, x - w / 2, y0, w, y1 - y0, 8); dol(c, '#ecd2b0'); kon(c, 2.5);
    for (let k = 0; k < 3; k++) { const px = x - w / 2 + 30 + k * 130; rr(c, px, y0 + 90, 100, 200, 6); dol(c, '#fbf3e6'); rr(c, px + 8, y0 + 98, 84, 184, 4); dol(c, '#cfe8f2');
      yol(c, [px + 14, y0 + 282, px + 54, y0 + 98, px + 70, y0 + 98, px + 30, y0 + 282], true); dol(c, 'rgba(255,255,255,.35)');
      c.fillStyle = '#fbf3e6'; c.fillRect(px + 47, y0 + 98, 6, 184); c.fillRect(px + 8, y0 + 170, 84, 6); }
    for (let k = 0; k < 4; k++) { const px = x - w / 2 + 40 + k * 113; c.beginPath(); c.moveTo(px - 12, y1); c.lineTo(px + 12, y1); c.quadraticCurveTo(px + 10, y1 + 40, px, y1 + 72); c.quadraticCurveTo(px - 16, y1 + 30, px - 12, y1); c.closePath(); dol(c, '#b98a62'); kon(c, 2); }
    rr(c, x - w / 2 - 8, y1 - 18, w + 16, 22, 6); dol(c, '#d9b48a'); kon(c, 2);
  };
  CIZ.oluk = function (c, e) {
    const x = e.u; rr(c, x - 9, SACAK, 18, ZY - SACAK - 22, 6); dol(c, '#aebdc4'); c.fillStyle = 'rgba(255,255,255,.4)'; c.fillRect(x - 5, SACAK, 3, ZY - SACAK - 22);
    for (let y = SACAK + 80; y < ZY - 40; y += 140) { rr(c, x - 13, y, 26, 8, 3); dol(c, '#8fa0a8'); }
    c.beginPath(); c.moveTo(x, ZY - 28); c.quadraticCurveTo(x, ZY - 10, x + 26, ZY - 10); cz(c, '#aebdc4', 16);
  };
  CIZ.sarmasik = function (c, e) {
    const r = rnd(e.s), x = e.u, h = e.h;
    c.beginPath(); c.moveTo(x, ZY); for (let k = 1; k <= 12; k++) { const t = k / 12; c.quadraticCurveTo(x + (k % 2 ? 26 : -26), ZY - h * (t - .04), x + (r() - .5) * 14, ZY - h * t); } cz(c, '#7a9a55', 3.5);
    for (let k = 0; k < 16; k++) { const t = .05 + k / 16 * .95; c.save(); c.translate(x + (k % 2 ? 1 : -1) * (12 + r() * 14), ZY - h * t); c.rotate((k % 2 ? 1 : -1) * (.6 + r() * .5)); kalpYol(c, 0, 0, 9 + r() * 4); dol(c, k % 3 ? '#8cc06a' : '#79b05a'); c.restore(); }
  };
  // kiler: badanalı taş duvar, tavan kirişi, serin gölge
  GRUP[1].taban = function (c, u0, u1) {
    c.fillStyle = '#e1eae6'; c.fillRect(u0, ORTA_Y0, u1 - u0, ORTA_Y1 - ORTA_Y0);
    for (let row = 0; row < 15; row++) { const y = 84 + row * 44, q = rnd(row * 131 + 7); let x = -260 + (row % 2) * 50;
      while (x < u1) { const w = 70 + q() * 60, renk = ['#dbe5e0', '#e6eeea', '#d3dfda'][(q() * 3) | 0]; if (x + w > u0) { rr(c, x + 3, y + 3, w - 6, 38, 12); dol(c, renk); cz(c, 'rgba(160,180,175,.55)', 1.4); } x += w; } }
    c.fillStyle = '#8b6f5a'; c.fillRect(u0, ORTA_Y0, u1 - u0, 46 - ORTA_Y0);
    for (let x = Math.floor(u0 / 90) * 90; x < u1; x += 90) { c.fillStyle = 'rgba(60,40,30,.25)'; c.fillRect(x, ORTA_Y0, 3, 46 - ORTA_Y0); }
    c.fillStyle = '#7a5d49'; c.fillRect(u0, 46, u1 - u0, 38); c.fillStyle = 'rgba(255,230,200,.25)'; c.fillRect(u0, 46, u1 - u0, 4); c.fillStyle = 'rgba(40,25,20,.25)'; c.fillRect(u0, 80, u1 - u0, 4);
    const gr = c.createLinearGradient(0, 84, 0, ZY); gr.addColorStop(0, 'rgba(120,160,165,0)'); gr.addColorStop(1, 'rgba(105,148,160,.3)'); c.fillStyle = gr; c.fillRect(u0, 84, u1 - u0, ZY - 84);
  };
  CIZ.direk = function (c, e) {
    const x = e.u; for (const d of [-1, 1]) { yol(c, [x + d * 16, 190, x + d * 16, 222, x + d * 124, 84, x + d * 92, 84], true); dol(c, '#856853'); }
    rr(c, x - 18, 80, 36, ZY - 80, 4); dol(c, '#8d6f57'); c.fillStyle = 'rgba(255,225,190,.22)'; c.fillRect(x - 14, 84, 6, ZY - 90); c.fillStyle = 'rgba(40,25,20,.2)'; c.fillRect(x + 10, 84, 6, ZY - 90);
  };
  function kavanozCiz(c, x, y, w, h, renk, bez) {   // etiketsiz kavanoz, bez kapak (y: dip)
    rr(c, x - w / 2, y - h, w, h, w * .22); dol(c, 'rgba(235,245,245,.92)');
    rr(c, x - w / 2 + 4, y - h * .78, w - 8, h * .74, w * .18); dol(c, renk);
    c.fillStyle = 'rgba(255,255,255,.45)'; rr(c, x - w / 2 + 6, y - h + 8, 5, h - 16, 2.5); c.fill();
    c.beginPath(); c.moveTo(x - w / 2 - 4, y - h + 2); c.quadraticCurveTo(x, y - h - 14, x + w / 2 + 4, y - h + 2); c.lineTo(x + w / 2 + 2, y - h + 10); c.lineTo(x - w / 2 - 2, y - h + 10); c.closePath(); dol(c, bez);
    c.fillStyle = 'rgba(255,255,255,.8)'; for (let k = 0; k < 3; k++) c.fillRect(x - w / 2 + 2 + k * w / 3, y - h - 2, w / 6, 4);
    c.fillStyle = '#c99a63'; c.fillRect(x - w / 2 - 1, y - h + 6, w + 2, 3);
    rr(c, x - w / 2, y - h, w, h, w * .22); cz(c, 'rgba(110,120,120,.5)', 1.6);
  }
  CIZ.rafArka = function (c, e) {
    const r = rnd(e.s), x0 = e.u - e.w / 2, x1 = e.u + e.w / 2, y = e.y;
    for (const px of [x0 + 20, x1 - 20]) { yol(c, [px - 4, y + 12, px + 4, y + 12, px + 4, y + 52, px - 4, y + 38], true); dol(c, '#957055'); }
    for (let x = x0 + 10; x < x1 - 34;) {
      const t = r(), w = 34 + r() * 30, h = 50 + r() * 50;
      if (t < .6) kavanozCiz(c, x + w / 2, y, w, h, KAVANOZ[(r() * KAVANOZ.length) | 0], BEZ[(r() * BEZ.length) | 0]);
      else if (t < .8) { const bw = w * .6; rr(c, x + w / 2 - bw / 2, y - h * .7, bw, h * .7, bw * .3); dol(c, r() < .5 ? '#9cc7a8' : '#d9b46a'); rr(c, x + w / 2 - 5, y - h - 6, 10, h * .34, 3); dol(c, '#9cc7a8'); rr(c, x + w / 2 - 6, y - h - 12, 12, 9, 3); dol(c, '#b98a5e'); }
      else { c.beginPath(); c.ellipse(x + w / 2, y - h * .38, w / 2, h * .38, 0, 0, TAU); dol(c, '#cf8f6a'); el(c, x + w / 2, y - h * .72, w * .3, 5, '#b8754f'); c.fillStyle = 'rgba(255,240,220,.6)'; c.fillRect(x + 6, y - h * .45, w - 12, 4); }
      x += w + 6 + r() * 10;
    }
    rr(c, x0 - 10, y, x1 - x0 + 20, 12, 3); dol(c, '#a98262'); c.fillStyle = 'rgba(255,235,210,.35)'; c.fillRect(x0 - 10, y, x1 - x0 + 20, 3);
  };
  CIZ.sarimsak = function (c, e) {   // kirişten sarkan sarımsak örgüsü ve kuru biber dizisi
    const r = rnd(e.s), x = e.u, y0 = e.y, h = e.h;
    c.beginPath(); c.moveTo(x, y0); c.lineTo(x, y0 + h); cz(c, '#c9a77a', 4);
    for (let k = 0; k < 8; k++) { const py = y0 + 30 + k * (h - 40) / 7, px = x + (k % 2 ? 9 : -9);
      c.beginPath(); c.moveTo(px, py - 14); c.quadraticCurveTo(px + 14, py, px, py + 12); c.quadraticCurveTo(px - 14, py, px, py - 14); dol(c, '#f5eee1');
      c.beginPath(); c.moveTo(px, py - 12); c.lineTo(px, py + 10); c.moveTo(px - 5, py - 6); c.quadraticCurveTo(px - 6, py + 4, px - 2, py + 10); cz(c, 'rgba(180,150,180,.6)', 1.2); }
    if (r() < .6) { c.beginPath(); c.moveTo(x + 34, y0); c.lineTo(x + 34, y0 + 40); cz(c, '#c9a77a', 2); for (let k = 0; k < 7; k++) { c.beginPath(); c.ellipse(x + 34, y0 + 46 + k * 22, 5, 12, .3, 0, TAU); dol(c, k % 2 ? '#d9534a' : '#e8705a'); } }
  };
  CIZ.cuval = function (c, e) {   // bağlı ağızlı bez çuval
    const r = rnd(e.s), x = e.u, w = e.w, h = w * (1.05 + r() * .3);
    c.beginPath(); c.moveTo(x - w * .5, ZY); c.bezierCurveTo(x - w * .62, ZY - h * .6, x - w * .3, ZY - h, x - w * .12, ZY - h * .92); c.lineTo(x + w * .12, ZY - h * .92);
    c.bezierCurveTo(x + w * .3, ZY - h, x + w * .62, ZY - h * .6, x + w * .5, ZY); c.closePath(); dol(c, r() < .5 ? '#dcc59f' : '#d2b88e'); kon(c, 2);
    yol(c, [x - w * .14, ZY - h * .92, x - w * .2, ZY - h * 1.08, x + w * .2, ZY - h * 1.08, x + w * .14, ZY - h * .92], true); dol(c, '#e6d2ae'); kon(c, 1.6);
    c.fillStyle = '#b8864f'; c.fillRect(x - w * .16, ZY - h * .95, w * .32, 5);
    c.beginPath(); c.moveTo(x - w * .2, ZY - h * .8); c.quadraticCurveTo(x - w * .1, ZY - h * .4, x - w * .25, ZY - 6); c.moveTo(x + w * .18, ZY - h * .75); c.quadraticCurveTo(x + w * .05, ZY - h * .35, x + w * .2, ZY - 8); cz(c, 'rgba(140,110,70,.35)', 2);
    if (r() < .5) { rr(c, x + w * .05, ZY - h * .5, w * .22, w * .2, 3); dol(c, '#c9a77a'); }
  };
  CIZ.fici = function (c, e) {
    const x = e.u, w = e.w * .9, h = w * 1.3;
    c.beginPath(); c.moveTo(x - w * .42, ZY); c.quadraticCurveTo(x - w * .56, ZY - h / 2, x - w * .42, ZY - h); c.lineTo(x + w * .42, ZY - h); c.quadraticCurveTo(x + w * .56, ZY - h / 2, x + w * .42, ZY); c.closePath(); dol(c, '#b98a5e'); kon(c, 2);
    c.beginPath(); for (const t of [-.25, 0, .25]) { c.moveTo(x + w * t, ZY - h); c.quadraticCurveTo(x + w * t * 1.25, ZY - h / 2, x + w * t, ZY); } cz(c, 'rgba(110,75,50,.35)', 1.5);
    for (const t of [.18, .82]) { rr(c, x - w * .53, ZY - h * t - 5, w * 1.06, 10, 4); dol(c, '#7f6e62'); }
    el(c, x, ZY - h, w * .42, 8, '#a87b52');
  };
  CIZ.sepet = function (c, e) {   // soğan dolu hasır sepet
    const r = rnd(e.s), x = e.u, w = e.w;
    for (let k = 0; k < 6; k++) el(c, x - w * .35 + k * w * .14, ZY - w * .5 - r() * 8, w * .12, w * .11, r() < .5 ? '#d99a5c' : '#c9844a');
    yol(c, [x - w * .5, ZY - w * .48, x + w * .5, ZY - w * .48, x + w * .4, ZY, x - w * .4, ZY], true); dol(c, '#c99a63'); kon(c, 2);
    c.beginPath(); for (let k = 1; k < 4; k++) { const y = ZY - w * .48 + k * w * .12; c.moveTo(x - w * .5 + k * .025 * w, y); c.lineTo(x + w * .5 - k * .025 * w, y); }
    for (let k = -3; k <= 3; k++) { c.moveTo(x + k * w * .12, ZY - w * .48); c.lineTo(x + k * w * .1, ZY); } cz(c, 'rgba(120,85,50,.4)', 1.4);
  };
  // salon: çiçekli duvar kâğıdı, tavan silmesi, lambri, kehribar ışık
  GRUP[2].taban = function (c, u0, u1) {
    c.fillStyle = '#f5d9bd'; c.fillRect(u0, ORTA_Y0, u1 - u0, ORTA_Y1 - ORTA_Y0);
    for (let x = Math.floor(u0 / 90) * 90; x < u1; x += 90) { c.fillStyle = '#efcfae'; c.fillRect(x, 70, 34, 482);
      for (let y = 110; y < 540; y += 70) { const yy = y + (Math.abs(Math.round(x / 90)) % 2) * 35; el(c, x + 62, yy, 5, 5, '#e8b6a2'); el(c, x + 55, yy + 6, 4, 2.5, '#bfcf9c', -.5); el(c, x + 69, yy + 6, 4, 2.5, '#bfcf9c', .5); } }
    c.fillStyle = '#e8c7a2'; c.fillRect(u0, ORTA_Y0, u1 - u0, 70 - ORTA_Y0); c.fillStyle = '#d9b38a'; c.fillRect(u0, 62, u1 - u0, 12); c.fillStyle = 'rgba(255,240,220,.5)'; c.fillRect(u0, 62, u1 - u0, 3);
    c.fillStyle = '#c99a72'; c.fillRect(u0, 552, u1 - u0, ZY - 552);
    for (let x = Math.floor(u0 / 160) * 160; x < u1; x += 160) { rr(c, x + 14, 584, 132, 116, 6); dol(c, '#bf8f67'); cz(c, 'rgba(255,230,200,.35)', 2); }
    c.fillStyle = '#ddb085'; c.fillRect(u0, 548, u1 - u0, 16); c.fillStyle = 'rgba(255,243,214,.5)'; c.fillRect(u0, 548, u1 - u0, 3);
    const gr = c.createLinearGradient(0, 70, 0, ZY); gr.addColorStop(0, 'rgba(255,200,120,.12)'); gr.addColorStop(1, 'rgba(160,90,40,.12)'); c.fillStyle = gr; c.fillRect(u0, 70, u1 - u0, ZY - 70);
  };
  CIZ.pencereSalon = function (c, e) {   // kadife perdeli büyük pencere; dışarıda bahçe
    const x = e.u, w = 250, h = 300, y = 170;
    rr(c, x - w / 2 - 12, y - 12, w + 24, h + 24, 8); dol(c, '#fbf3e6'); kon(c, 2);
    c.save(); rr(c, x - w / 2, y, w, h, 4); c.clip();
    const gr = c.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, '#a9d8f0'); gr.addColorStop(1, '#eef7ef'); c.fillStyle = gr; c.fillRect(x - w / 2, y, w, h);
    el(c, x - 40, y + h + 40, 200, 110, '#b9dcae'); el(c, x + 90, y + h + 60, 160, 120, '#a8d29c');
    c.fillStyle = '#9a7356'; c.fillRect(x + 56, y + h * .6, 8, 60); el(c, x + 60, y + h * .55, 34, 30, '#8cc274');
    el(c, x - 70, y + 60, 26, 12, '#ffffff'); el(c, x - 48, y + 54, 20, 12, '#ffffff'); c.restore();
    c.fillStyle = '#fbf3e6'; c.fillRect(x - 5, y, 10, h); c.fillRect(x - w / 2, y + h * .42, w, 9);
    for (const d of [-1, 1]) { c.save(); c.translate(x + d * (w / 2 + 6), 0); c.scale(d, 1);
      c.beginPath(); c.moveTo(-40, y - 26); c.lineTo(46, y - 26); c.quadraticCurveTo(20, y + h * .4, -6, y + h * .56); c.quadraticCurveTo(22, y + h * .8, 30, y + h + 50); c.lineTo(-44, y + h + 50); c.quadraticCurveTo(-30, y + h * .5, -40, y - 26); c.closePath(); dol(c, '#d98a8a'); kon(c, 2);
      c.beginPath(); for (let k = 0; k < 4; k++) { c.moveTo(-30 + k * 16, y - 20); c.quadraticCurveTo(-24 + k * 10, y + h * .3, -14 + k * 4, y + h * .52); } cz(c, 'rgba(160,80,80,.35)', 2);
      el(c, -6, y + h * .56, 12, 8, '#e8c060'); c.restore(); }
    rr(c, x - w / 2 - 70, y - 40, w + 140, 18, 8); dol(c, '#b98559'); kon(c, 2);
  };
  CIZ.cerceve = function (c, e) {   // yazısız resimler: tepeler, vazoda çiçek, kalp, Babaanne'nin evi
    const x = e.u, y = e.y, w = e.w, h = e.h;
    rr(c, x - w / 2 - 12, y - 12, w + 24, h + 24, 6); dol(c, '#d2a15c'); kon(c, 2); rr(c, x - w / 2 - 5, y - 5, w + 10, h + 10, 3); dol(c, '#b98546');
    c.save(); rr(c, x - w / 2, y, w, h, 2); c.clip(); c.fillStyle = '#fbf1de'; c.fillRect(x - w / 2, y, w, h);
    if (e.ctur === 0) { c.fillStyle = '#cfe7f0'; c.fillRect(x - w / 2, y, w, h * .6); el(c, x - w * .2, y + h, w * .6, h * .45, '#b5d8a6'); el(c, x + w * .3, y + h, w * .5, h * .35, '#9fcd92'); el(c, x + w * .25, y + h * .25, w * .1, w * .1, '#f6d06a'); }
    else if (e.ctur === 1) { rr(c, x - 14, y + h * .55, 28, h * .4, 8); dol(c, '#7fb2c2'); for (let k = 0; k < 5; k++) { const a = -1 + k * .5; c.beginPath(); c.moveTo(x, y + h * .58); c.lineTo(x + Math.sin(a) * 30, y + h * .3 - Math.cos(a) * 12); cz(c, '#7fb466', 2); el(c, x + Math.sin(a) * 30, y + h * .3 - Math.cos(a) * 12, 8, 8, k % 2 ? '#f29bb2' : '#f6c65a'); } }
    else if (e.ctur === 2) { kalpYol(c, x, y + h * .5, Math.min(w, h) * .28); dol(c, '#e88a9a'); }
    else { c.fillStyle = '#cfe7f0'; c.fillRect(x - w / 2, y, w, h); el(c, x, y + h + 20, w * .7, 50, '#b5d8a6'); rr(c, x - 30, y + h * .45, 60, 40, 3); dol(c, '#f7e4cc'); yol(c, [x - 38, y + h * .47, x, y + h * .2, x + 38, y + h * .47], true); dol(c, '#d77a58'); rr(c, x + 6, y + h * .52, 14, 14, 2); dol(c, '#ffd977'); }
    c.restore();
  };
  CIZ.saat = function (c, e) {   // sarkaçlı duvar saati (sarkaç her karede çizilir)
    const x = e.u, y = 190;
    rr(c, x - 46, y, 92, 290, 14); dol(c, '#a8754f'); kon(c, 2);
    c.beginPath(); c.moveTo(x - 50, y + 12); c.quadraticCurveTo(x, y - 40, x + 50, y + 12); c.closePath(); dol(c, '#b8835a'); kon(c, 2);
    el(c, x, y + 62, 38, 38, '#fbf3e6'); c.beginPath(); c.ellipse(x, y + 62, 38, 38, 0, 0, TAU); kon(c, 2);
    for (let k = 0; k < 12; k++) el(c, x + Math.cos(k / 12 * TAU) * 30, y + 62 + Math.sin(k / 12 * TAU) * 30, 2, 2, '#8a6a52');
    c.beginPath(); c.moveTo(x, y + 62); c.lineTo(x + 14, y + 50); c.moveTo(x, y + 62); c.lineTo(x - 4, y + 36); cz(c, KONTUR, 3);
    rr(c, x - 30, y + 116, 60, 152, 8); dol(c, '#6e4a36');
  };
  CIZ.lambader = function (c, e) {
    const x = e.u, gr = c.createRadialGradient(x, 330, 10, x, 330, 170); gr.addColorStop(0, 'rgba(255,230,160,.55)'); gr.addColorStop(1, 'rgba(255,230,160,0)'); c.fillStyle = gr; c.fillRect(x - 170, 160, 340, 340);
    c.fillStyle = '#8a6a52'; c.fillRect(x - 3, 360, 6, ZY - 376); el(c, x, ZY - 12, 34, 9, '#8a6a52');
    yol(c, [x - 30, 300, x + 30, 300, x + 52, 365, x - 52, 365], true); dol(c, '#f6e2bf'); kon(c, 2);
    for (let k = 0; k < 9; k++) el(c, x - 48 + k * 12, 369, 3, 4, '#e2b67a');
  };
  CIZ.bitki = function (c, e) {   // saksıda kocaman yapraklı bitki
    const x = e.u, r = rnd(19);
    for (let k = 0; k < 7; k++) { const a = -1.3 + k * .43, L = 150 + r() * 60, ex = x + Math.sin(a) * L, ey = ZY - 110 - Math.cos(a) * L;
      c.beginPath(); c.moveTo(x, ZY - 100); c.quadraticCurveTo(x + Math.sin(a) * L * .4, ey + 40, ex, ey); cz(c, '#6f9e58', 4);
      c.save(); c.translate(ex, ey); c.rotate(a); c.beginPath(); c.ellipse(0, -10, 30, 44, 0, 0, TAU); dol(c, k % 2 ? '#7fb466' : '#6ea65a'); c.beginPath(); c.moveTo(0, 30); c.lineTo(0, -50); cz(c, 'rgba(220,245,200,.6)', 2); c.restore(); }
    yol(c, [x - 60, ZY - 110, x + 60, ZY - 110, x + 46, ZY, x - 46, ZY], true); dol(c, '#7fb2c2'); kon(c, 2); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(x - 56, ZY - 96, 112, 8);
  };
  // orta katman paneli: taban + kesişen öğeler + pus (arka plan soluk ve geride dursun)
  function ortaPanel(c, d) {
    const G = GRUP[d.gi], u0 = d.x, u1 = d.x + d.w;
    if (G.taban) G.taban(c, u0, u1);
    for (const e of ELEMAN[G.ad]) if (e.u1 >= u0 && e.u0 <= u1) { const f = CIZ[e.tur]; if (f) { c.save(); f(c, e, u0, u1); c.restore(); } }
    c.globalCompositeOperation = 'source-atop'; c.globalAlpha = G.pusA; c.fillStyle = G.pus; c.fillRect(u0, ORTA_Y0, u1 - u0, ORTA_Y1 - ORTA_Y0);
  }
  const ORTA_D = GRUP.map((G, gi) => { const a = []; for (let i = G.i0; i <= G.i1; i++) a.push({ tur: 'resim', ad: G.ad + i, gi, x: i * PW - PAY, y: ORTA_Y0, w: PW + 2 * PAY, h: ORTA_Y1 - ORTA_Y0, fn: ortaPanel }); return a; });
  const ortaTanim = (gi, i) => { const G = GRUP[gi]; return i < G.i0 || i > G.i1 ? null : ORTA_D[gi][i - G.i0]; };
  const ortaOfs = (G, vx) => G.a + (vx - G.a) * ORTA_P;

  // ══════════════ zemin panelleri (dünyaya bağlı; bölgeye göre toprak, samanlı avlu, karo, taş, parke + kilim) ══════════════
  function zeminToprak(c, l, r) {
    c.fillStyle = '#b88a64'; c.fillRect(l, ZY, r - l, ZEM_Y1 - ZY); c.fillStyle = '#a27754'; c.fillRect(l, ZY + 4, r - l, 18);
    c.fillStyle = 'rgba(120,85,60,.3)'; c.fillRect(l, ZY + 70, r - l, 3); c.fillRect(l, ZY + 150, r - l, 3);
    for (let x = Math.floor(l / 60) * 60; x < r; x += 60) { const q = rnd(x * 13 + 1); el(c, x + q() * 50, ZY + 30 + q() * 180, 6 + q() * 10, 4 + q() * 6, q() < .5 ? '#d2b591' : '#9c7553');
      if (q() < .3) { c.beginPath(); c.moveTo(x, ZY + 26); c.quadraticCurveTo(x + 20, ZY + 50 + q() * 20, x + 10 + q() * 30, ZY + 90); cz(c, 'rgba(120,85,55,.4)', 2); } }
    c.fillStyle = 'rgba(255,243,214,.85)'; c.fillRect(l, ZY, r - l, 3);
    for (let x = Math.floor(l / 28) * 28; x < r; x += 28) { const q = rnd(x * 7 + 5), h = 6 + q() * 12; c.beginPath(); c.moveTo(x, ZY + 2); c.quadraticCurveTo(x + 2, ZY - h * .6, x + 5 + q() * 4, ZY - h); c.quadraticCurveTo(x + 6, ZY - h * .4, x + 9, ZY + 2); c.closePath(); dol(c, q() < .5 ? '#8cc46e' : '#9fd07f'); }
  }
  function zeminAvlu(c, l, r) {
    c.fillStyle = '#c9a57c'; c.fillRect(l, ZY, r - l, ZEM_Y1 - ZY); c.fillStyle = '#b8936b'; c.fillRect(l, ZY + 4, r - l, 14);
    for (let x = Math.floor(l / 24) * 24; x < r; x += 24) { const q = rnd(x * 11 + 3), y = ZY + 8 + q() * 200, a = (q() - .5) * 2, L = 10 + q() * 14; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * L, y + Math.sin(a) * L); cz(c, q() < .5 ? '#f0d48a' : '#dcb662', 2); }
    c.fillStyle = 'rgba(255,243,214,.85)'; c.fillRect(l, ZY, r - l, 3);
    for (let x = Math.floor(l / 36) * 36; x < r; x += 36) { const q = rnd(x * 5 + 9), a = (q() - .5) * .5, L = 16 + q() * 14; c.beginPath(); c.moveTo(x, ZY - 1); c.lineTo(x + Math.cos(a) * L, ZY - 1 - Math.abs(Math.sin(a)) * L * .4); cz(c, '#f0d48a', 2.2); }
  }
  function zeminKaro(c, l, r) {
    c.fillStyle = '#d8c3a5'; c.fillRect(l, ZY, r - l, ZEM_Y1 - ZY);
    for (let x = Math.floor(l / 64) * 64; x < r; x += 64) { rr(c, x + 2, ZY + 2, 60, 18, 3); dol(c, Math.round(x / 64) % 2 ? '#e3a17b' : '#dc9670'); }
    for (let row = 0; row < 6; row++) { const y = ZY + 24 + row * 40, off = row % 2 ? 40 : 0; for (let x = Math.floor((l - off) / 80) * 80 + off; x < r; x += 80) { rr(c, x + 2, y + 2, 76, 36, 6); dol(c, (row + Math.round(x / 80)) % 2 ? '#cfb999' : '#d6c2a4'); } }
    c.fillStyle = UST; c.fillRect(l, ZY, r - l, 3);
    if (l <= B.balkon + 20) { rr(c, B.balkon - 14, ZY - 4, 28, 24, 6); dol(c, '#cbbca6'); kon(c, 2); }   // bordür taşı
  }
  function zeminKiler(c, l, r) {
    c.fillStyle = '#aab6b2'; c.fillRect(l, ZY, r - l, ZEM_Y1 - ZY);
    for (let row = 0; row < 6; row++) { const y = ZY + 4 + row * 42, off = (row % 3) * 37;
      for (let x = Math.floor((l - off) / 110) * 110 + off; x < r; x += 110) { const q = rnd(Math.round(x) * 3 + row); rr(c, x + 3, y + 3, 104, 36, 8); dol(c, ['#b9c4c0', '#c3cdc9', '#b2bebb'][(q() * 3) | 0]); } }
    c.fillStyle = 'rgba(255,243,214,.75)'; c.fillRect(l, ZY, r - l, 3);
  }
  function zeminSalon(c, l, r) {
    c.fillStyle = '#b98257'; c.fillRect(l, ZY, r - l, ZEM_Y1 - ZY);
    for (let row = 0; row < 9; row++) { const y = ZY + 4 + row * 30; for (let x = Math.floor(l / 120) * 120 - (row % 2) * 60; x < r; x += 120) { rr(c, x + 2, y + 2, 116, 26, 3); dol(c, (row + Math.round(x / 120)) % 2 ? '#c48f62' : '#bd8759'); } }
    c.fillStyle = 'rgba(255,243,214,.7)'; c.fillRect(l, ZY, r - l, 3);
    for (const [a, b] of KILIM) { if (b < l || a > r) continue;   // kilim: yere serili ince şerit, ön yüzünde desen ve saçak
      c.fillStyle = '#c75e58'; c.fillRect(a, ZY - 3, b - a, 16);
      for (let x = a + 10, k = 0; x < b - 20; x += 40, k++) { yol(c, [x, ZY + 5, x + 10, ZY - 1, x + 20, ZY + 5, x + 10, ZY + 11], true); dol(c, k % 2 ? '#f3e2c4' : '#e0b04e'); }
      c.fillStyle = '#4f5f8a'; c.fillRect(a, ZY - 3, b - a, 3); c.fillRect(a, ZY + 10, b - a, 3);
      c.beginPath(); for (const ex of [a, b]) for (let k = 0; k < 6; k++) { c.moveTo(ex, ZY - 1 + k * 2.4); c.lineTo(ex + (ex === a ? -10 : 10), ZY + k * 2.6); } cz(c, '#f3e2c4', 1.4); }
  }
  function zeminPanel(c, d) {
    const x0 = d.x, x1 = d.x + d.w;
    const parca = (a, b, fn, alfa) => { const l = Math.max(x0, a), r = Math.min(x1, b); if (r <= l) return; c.save(); c.beginPath(); c.rect(l, ZEM_Y0, r - l, ZEM_Y1 - ZEM_Y0); c.clip(); c.globalAlpha = alfa || 1; fn(c, l, r); c.restore(); };
    parca(-1e5, B.kumes + 160, zeminToprak);
    for (let j = 0; j < 8; j++) parca(B.kumes - 160 + j * 40, B.kumes - 120 + j * 40, zeminAvlu, (j + 1) / 9);   // toprak yavaşça samanlı avluya döner
    parca(B.kumes + 160, B.balkon, zeminAvlu); parca(B.balkon, B.kiler, zeminKaro); parca(B.kiler, B.salon, zeminKiler); parca(B.salon, X0 + 40, zeminSalon);
  }
  const ZEMIN_I0 = -6, ZEMIN_D = [];
  for (let i = ZEMIN_I0; i * PW < X0 + PW; i++) ZEMIN_D.push({ tur: 'zemin', ad: 'zemin' + i, x: i * PW - PAY, y: ZEM_Y0, w: PW + 2 * PAY, h: ZEM_Y1 - ZEM_Y0, fn: zeminPanel });
  const zeminTanim = i => ZEMIN_D[i - ZEMIN_I0] || null;
  const zeminRenk = x => x < B.kumes ? '#b88a64' : x < B.balkon ? '#c9a57c' : x < B.kiler ? '#d8c3a5' : x < B.salon ? '#aab6b2' : '#b98257';

  // ══════════════ dünyaya bağlı yapılar ══════════════
  function gul(c, x, y, s) { el(c, x, y, s, s, '#f29bb2'); el(c, x, y, s * .65, s * .6, '#f7b9cb'); c.beginPath(); c.arc(x, y, s * .45, 0, 4.5); cz(c, '#e07f9a', 1.5); el(c, x - s * .2, y - s * .25, s * .2, s * .14, '#ffe0ea'); }
  function bahceKapisi(c) {   // c2–6: gül sarmaşıklı çardak ve sivri çıtalı dev ahşap kapı (altından minicik Feza geçebilir)
    const L = 80, R = 280, cx = 180, r = rnd(2026), kemerY = s => (1 - s) * (1 - s) * 187 + 2 * (1 - s) * s * 50 + s * s * 187;
    for (const px of [L - 14, R + 14]) { rr(c, px - 15, 170, 30, ZY - 170, 5); dol(c, '#c7a178'); kon(c); c.fillStyle = 'rgba(255,235,205,.4)'; c.fillRect(px - 10, 176, 5, ZY - 186); rr(c, px - 20, ZY - 30, 40, 30, 6); dol(c, '#b8b0a2'); kon(c, 2); }
    c.beginPath(); c.moveTo(L - 32, 184); c.quadraticCurveTo(cx, 30, R + 32, 184); c.lineTo(R + 4, 190); c.quadraticCurveTo(cx, 70, L - 4, 190); c.closePath(); dol(c, '#b98f66'); kon(c);
    for (let k = 0; k < 6; k++) { const x = L + 6 + k * 32.5; yol(c, [x, ZY - 34, x, 360, x + 12, 340, x + 24, 360, x + 24, ZY - 34], true); dol(c, k % 2 ? '#a7ced3' : '#98c3c9'); kon(c, 2); c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(x + 3, 366, 4, ZY - 410); }
    for (const y of [400, ZY - 120]) { rr(c, L, y, R - L, 22, 5); dol(c, '#86b2b9'); kon(c, 2); }
    yol(c, [L + 8, ZY - 104, L + 26, ZY - 112, R - 8, 418, R - 26, 424], true); dol(c, '#86b2b9'); kon(c, 2);
    el(c, R - 22, 520, 9, 9, '#e3b04d'); c.beginPath(); c.ellipse(R - 22, 520, 9, 9, 0, 0, TAU); kon(c, 2);
    for (let k = 0; k < 30; k++) { const s = r(); el(c, lerp(L - 32, R + 32, s) + (r() - .5) * 16, kemerY(s) + (r() - .5) * 18, 11, 7, r() < .5 ? '#7fb466' : '#6ea65a', r() * 3); }
    for (let k = 0; k < 14; k++) el(c, L - 14 + (r() - .5) * 26, 200 + r() * 420, 10, 6, '#79b05e', r() * 3);
    for (let k = 0; k < 12; k++) { const s = r(); if (k < 8) gul(c, lerp(L - 32, R + 32, s), kemerY(s) + (r() - .5) * 10, 9 + r() * 4); else gul(c, L - 14 + (r() - .5) * 20, 220 + r() * 300, 9 + r() * 4); }
  }
  function evKanadi(c) {   // balkonun sonunda evin öne çıkan kanadı: panjurlu büyük pencere (mermer pervaz yüzey olarak ayrıca çizilir)
    const a = 12270, b = 12770, P = { x0: 12470, x1: 12690, y0: 150, y1: 436 };
    c.fillStyle = '#e6c4a4'; c.fillRect(12236, -100, a - 12236, ZY + 100); c.fillStyle = '#f8e1c8'; c.fillRect(a, -100, b - a, ZY + 100);
    for (let k = 0; k < 9; k++) { rr(c, a - 2, 40 + k * 62, k % 2 ? 46 : 70, 56, 6); dol(c, '#ead6bc'); cz(c, '#d1b99a', 1.5); }
    c.fillStyle = '#d47a59'; c.fillRect(12230, -100, b - 12230 + 4, 100); for (let x = 12230; x < b; x += 36) { c.beginPath(); c.arc(x + 18, 0, 18, 0, Math.PI); dol(c, '#c96f50'); }
    c.fillStyle = 'rgba(150,100,70,.22)'; c.fillRect(a, 2, b - a, 24);
    for (const x of [12404, 12696]) { rr(c, x, P.y0 - 6, 58, P.y1 - P.y0 + 6, 6); dol(c, '#86bba6'); kon(c, 2); c.beginPath(); for (let y = P.y0 + 16; y < P.y1 - 8; y += 18) { c.moveTo(x + 8, y); c.lineTo(x + 50, y - 4); } cz(c, '#6a9d89', 2); }
    rr(c, P.x0 - 12, P.y0 - 12, P.x1 - P.x0 + 24, P.y1 - P.y0 + 12, 8); dol(c, '#fbf4ea'); kon(c);
    rr(c, P.x0, P.y0, P.x1 - P.x0, P.y1 - P.y0 - 4, 4); dol(c, '#d2ebf4');
    yol(c, [P.x0 + 20, P.y1 - 4, P.x0 + 120, P.y0, P.x0 + 160, P.y0, P.x0 + 60, P.y1 - 4], true); dol(c, 'rgba(255,255,255,.4)');
    rr(c, P.x1 - 64, P.y1 - 44, 34, 40, 6); dol(c, '#d98760'); for (let k = 0; k < 5; k++) el(c, P.x1 - 47 + Math.cos(k * 1.3) * 12, P.y1 - 56 + Math.sin(k * 1.3) * 8, 8, 8, k % 2 ? '#ec6b63' : '#7fb466');   // içerideki saksı
    c.globalAlpha = .74; for (const d of [-1, 1]) { const x = d < 0 ? P.x0 : P.x1; c.beginPath(); c.moveTo(x, P.y0); c.lineTo(x - d * 76, P.y0); c.quadraticCurveTo(x - d * 40, P.y0 + 140, x - d * 18, P.y1 - 4); c.lineTo(x, P.y1 - 4); c.closePath(); dol(c, '#ffffff'); } c.globalAlpha = 1;
    c.fillStyle = '#fbf4ea'; c.fillRect((P.x0 + P.x1) / 2 - 5, P.y0, 10, P.y1 - P.y0); c.fillRect(P.x0, P.y0 + 120, P.x1 - P.x0, 9);
    c.save(); c.beginPath(); c.rect(a, 600, b - a, 120); c.clip();
    for (let row = 0; row < 3; row++) { const y = 600 + row * 40; for (let x = a - 90 + (row % 2) * 45; x < b; x += 90) { rr(c, x + 2, y + 2, 86, 36, 8); dol(c, row % 2 ? '#ddc9aa' : '#d4c0a0'); cz(c, '#bba584', 1.5); } }
    c.restore();
  }
  function gecitArka(c, G) {   // kalın duvarın içinden geçen kemerli geçit: iç yüzler (karakterlerin arkasında)
    const a = G.x0, b = G.x1, sp = G.sp, cx = (a + b) / 2, r = (b - a) / 2;
    c.beginPath(); c.moveTo(a, ZY); c.lineTo(a, sp); c.arc(cx, sp, r, Math.PI, 0); c.lineTo(b, ZY); c.closePath(); dol(c, G.ic);
    yol(c, [a, ZY, a, sp, a + 26, sp + 6, a + 26, ZY], true); dol(c, G.sol);
    yol(c, [b, ZY, b, sp, b - 26, sp + 6, b - 26, ZY], true); dol(c, G.sag);
    c.beginPath(); c.arc(cx, sp, r, Math.PI, 0); c.arc(cx, sp + 6, r - 26, 0, Math.PI, true); c.closePath(); dol(c, 'rgba(40,30,30,.25)');
    if (G.kanat) { yol(c, [b - 36, sp + 34, b - 8, sp + 4, b - 8, ZY - 4, b - 36, ZY - 16], true); dol(c, '#a87652'); kon(c, 2); c.beginPath(); for (let y = sp + 56; y < ZY - 30; y += 50) { c.moveTo(b - 33, y + 5); c.lineTo(b - 11, y); } cz(c, '#6f4a33', 3); el(c, b - 30, (sp + ZY) / 2 + 10, 3, 4, '#e3b04d'); }
    c.beginPath(); c.moveTo(a, ZY); c.lineTo(a, sp); c.arc(cx, sp, r, Math.PI, 0); c.lineTo(b, ZY); kon(c);
  }
  function gecitOn(c, G) {   // kemerin üstündeki duvar ve kemer taşları (ön katman; başların çok üstünde)
    const a = G.x0, b = G.x1, sp = G.sp, cx = (a + b) / 2, r = (b - a) / 2, L = a - 20, R = b + 20, ust = -170;
    c.beginPath(); c.moveTo(L, ust); c.lineTo(R, ust); c.lineTo(R, sp); c.lineTo(b, sp); c.arc(cx, sp, r, 0, Math.PI, true); c.lineTo(L, sp); c.closePath(); dol(c, G.duvar);
    for (let k = 0; k < 9; k++) { const a0 = Math.PI + k * Math.PI / 9, a1 = a0 + Math.PI / 9, ro = r + (k === 4 ? 36 : 26);
      c.beginPath(); c.arc(cx, sp, ro, a0 + .02, a1 - .02); c.arc(cx, sp, r, a1 - .02, a0 + .02, true); c.closePath(); dol(c, G.tas[k % 2]); kon(c, 1.6); }
    for (const x of [L, b]) { rr(c, x - 4, sp - 14, 28, 16, 4); dol(c, G.tas[0]); kon(c, 1.6); }
    c.beginPath(); c.moveTo(L, ust); c.lineTo(L, sp); c.lineTo(a, sp); c.arc(cx, sp, r, Math.PI, 0); c.lineTo(R, sp); c.lineTo(R, ust); kon(c);
  }
  function kilerDuvari(c) {   // kilerin dünyaya bağlı giriş duvarı: derin nişli kemerli yüksek pencere
    const a = 12880, b = 13440, P = PENCERE_KILER, cx = (P.x0 + P.x1) / 2, r = (P.x1 - P.x0) / 2;
    c.fillStyle = '#e3ebe7'; c.fillRect(a, -100, b - a, ZY + 100);
    c.save(); c.beginPath(); c.rect(a, 84, b - a, ZY - 84); c.clip();
    for (let row = 0; row < 15; row++) { const y = 84 + row * 44, q = rnd(row * 71 + 5); for (let x = a - 60 + (row % 2) * 50; x < b;) { const w = 70 + q() * 60; rr(c, x + 3, y + 3, w - 6, 38, 12); dol(c, ['#dde6e2', '#e8efeb', '#d5e0dc'][(q() * 3) | 0]); cz(c, 'rgba(150,170,165,.5)', 1.4); x += w; } }
    c.restore();
    c.fillStyle = '#8b6f5a'; c.fillRect(a, -100, b - a, 146); c.fillStyle = '#7a5d49'; c.fillRect(a, 46, b - a, 38); c.fillStyle = 'rgba(255,230,200,.25)'; c.fillRect(a, 46, b - a, 4);
    c.beginPath(); c.moveTo(P.x0 - 18, P.y1 + 14); c.lineTo(P.x0 - 18, P.y0 + r); c.arc(cx, P.y0 + r, r + 18, Math.PI, 0); c.lineTo(P.x1 + 18, P.y1 + 14); c.closePath(); dol(c, '#cbd6d2'); kon(c, 2);
    c.save(); c.beginPath(); c.moveTo(P.x0, P.y1); c.lineTo(P.x0, P.y0 + r); c.arc(cx, P.y0 + r, r, Math.PI, 0); c.lineTo(P.x1, P.y1); c.closePath(); c.clip();
    const gr = c.createLinearGradient(0, P.y0, 0, P.y1); gr.addColorStop(0, '#bfe6f7'); gr.addColorStop(1, '#fff2c8'); c.fillStyle = gr; c.fillRect(P.x0, P.y0, P.x1 - P.x0, P.y1 - P.y0);
    el(c, cx + 40, P.y0 + 70, 26, 26, 'rgba(255,240,180,.95)'); el(c, cx - 30, P.y1 + 10, 120, 40, '#a9d29b'); el(c, cx + 80, P.y1 + 16, 90, 36, '#9cc98e'); c.restore();
    c.beginPath(); c.moveTo(P.x0, P.y1); c.lineTo(P.x0, P.y0 + r); c.arc(cx, P.y0 + r, r, Math.PI, 0); c.lineTo(P.x1, P.y1); kon(c, 2);
    c.fillStyle = '#fbf4ea'; c.fillRect(cx - 4, P.y0, 8, P.y1 - P.y0); c.fillRect(P.x0, P.y0 + 110, P.x1 - P.x0, 8);
    rr(c, P.x0 - 24, P.y1 + 8, P.x1 - P.x0 + 48, 14, 4); dol(c, '#d9cfc2'); kon(c, 2);
    rr(c, b - 44, 84, 44, ZY - 84, 10); dol(c, '#d2ddd9'); c.fillStyle = 'rgba(120,145,140,.3)'; c.fillRect(b - 16, 88, 14, ZY - 92); rr(c, b - 44, 84, 44, ZY - 84, 10); kon(c, 2);
    c.fillStyle = '#cdd8d4'; c.fillRect(a, 680, b - 44 - a, 40); c.fillStyle = 'rgba(255,255,255,.4)'; c.fillRect(a, 680, b - 44 - a, 3);
  }
  function kilerHuzmesi(c) {   // yüksek pencereden aşağı-sağa inen sıcak ışık (ön katmanda 'lighter' ile)
    const P = PENCERE_KILER;
    for (let k = 0; k < 4; k++) { const e = k * 22, gr = c.createLinearGradient(0, P.y1, 0, ZY + 10);
      gr.addColorStop(0, 'rgba(255,214,140,' + (.17 - k * .035) + ')'); gr.addColorStop(1, 'rgba(255,214,140,0)');
      yol(c, [P.x0 + 10 - e * .3, P.y1, P.x1 - 10 + e * .3, P.y1, 13730 + e, ZY + 10, 13220 - e, ZY + 10], true); c.fillStyle = gr; c.fill(); }
    c.save(); c.translate(13475, ZY); c.scale(1, .1); const g2 = c.createRadialGradient(0, 0, 10, 0, 0, 260); g2.addColorStop(0, 'rgba(255,220,150,.4)'); g2.addColorStop(1, 'rgba(255,220,150,0)'); c.fillStyle = g2; c.fillRect(-260, -260, 520, 520); c.restore();
  }
  function buyuKapiArka(c) {   // büyüme kapısının içi: mutfaktan taşan altın ışık; oymalı sövelerin alt kısımları
    const K = BUYU_KAPI, cx = (K.i0 + K.i1) / 2, rx = (K.i1 - K.i0) / 2, ry = K.sp - K.tepe;
    c.save(); c.beginPath(); c.moveTo(K.i0, ZY); c.lineTo(K.i0, K.sp); c.ellipse(cx, K.sp, rx, ry, 0, Math.PI, 0); c.lineTo(K.i1, ZY); c.closePath();
    const gr = c.createLinearGradient(0, K.tepe, 0, ZY); gr.addColorStop(0, '#fff3cf'); gr.addColorStop(1, '#f6c97a'); c.fillStyle = gr; c.fill(); c.clip();
    c.globalAlpha = .35; for (let k = 0; k < 8; k++) { const x = K.i0 + 10 + k * 40; yol(c, [x, K.tepe, x + 18, K.tepe, x - 40, ZY, x - 70, ZY], true); dol(c, '#ffffff'); } c.restore();
    for (const [x, w] of [[K.x0, K.i0 - K.x0], [K.i1, K.x1 - K.i1]]) {
      rr(c, x, K.sp - 4, w, ZY - K.sp + 4, 4); dol(c, '#c99561'); kon(c); c.fillStyle = '#ddb07a'; c.fillRect(x + 8, K.sp + 8, w - 16, ZY - K.sp - 50);
      for (let y = K.sp + 44; y < ZY - 60; y += 64) { el(c, x + w / 2, y, 7, 7, '#efc98f'); el(c, x + w / 2, y, 3, 3, '#c98a50'); }
      rr(c, x - 4, ZY - 40, w + 8, 40, 5); dol(c, '#a97a4e'); kon(c, 2); }
  }
  function buyuKapiOn(c) {   // büyüme kapısının kemeri: oymalı ahşap bant, güneş oyması, kurutulmuş çiçek çelengi
    const K = BUYU_KAPI, cx = (K.i0 + K.i1) / 2, rx = (K.i1 - K.i0) / 2, ry = K.sp - K.tepe, L = K.x0 - 20, R = K.x1 + 20, ust = -170;
    c.beginPath(); c.moveTo(L, ust); c.lineTo(R, ust); c.lineTo(R, K.sp); c.lineTo(K.i1, K.sp); c.ellipse(cx, K.sp, rx, ry, 0, 0, Math.PI, true); c.lineTo(L, K.sp); c.closePath(); dol(c, '#f0dcc3'); kon(c);
    for (const [x, w] of [[K.x0, K.i0 - K.x0], [K.i1, K.x1 - K.i1]]) { c.fillStyle = '#c99561'; c.fillRect(x, ust, w, K.sp - ust); c.fillStyle = 'rgba(255,230,190,.35)'; c.fillRect(x + 6, ust, 5, K.sp - ust); }
    c.beginPath(); c.ellipse(cx, K.sp, rx + 30, ry + 30, 0, Math.PI, 0); c.lineTo(K.i1, K.sp); c.ellipse(cx, K.sp, rx, ry, 0, 0, Math.PI, true); c.closePath(); dol(c, '#c99561'); kon(c, 2);
    for (let k = 1; k < 12; k++) { const a = Math.PI + k * Math.PI / 12; el(c, cx + Math.cos(a) * (rx + 15), K.sp + Math.sin(a) * (ry + 15), 5, 5, '#efc98f'); }
    for (const [x, w] of [[K.x0, K.i0 - K.x0], [K.i1, K.x1 - K.i1]]) { rr(c, x - 8, K.sp - 24, w + 16, 22, 5); dol(c, '#b8844f'); kon(c, 2); }
    const gy = K.tepe - 58; for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; c.beginPath(); c.moveTo(cx + Math.cos(a) * 30, gy + Math.sin(a) * 30); c.lineTo(cx + Math.cos(a) * 44, gy + Math.sin(a) * 44); cz(c, '#e8b84e', 5); }
    el(c, cx, gy, 26, 26, '#f2c75c'); c.beginPath(); c.ellipse(cx, gy, 26, 26, 0, 0, TAU); kon(c, 2); el(c, cx - 8, gy - 8, 8, 6, 'rgba(255,255,255,.5)');
    const renk = ['#f29bb2', '#f6c65a', '#a9d48a', '#b8a3e6', '#ffffff'];
    for (let k = 0; k < 22; k++) { const a = Math.PI + (k + .5) / 22 * Math.PI, sx = cx + Math.cos(a) * (rx + 34), sy = K.sp + Math.sin(a) * (ry + 34); el(c, sx, sy + 6, 6, 6, renk[k % 5]); el(c, sx, sy + 6, 2, 2, '#fff6dc'); }
  }
  function buyuIsik(c) {   // kapıdaki ışıma ve salona yayılan ışık havuzu (her karede 'lighter' ile, büyürken parlar)
    const K = BUYU_KAPI, cx = (K.i0 + K.i1) / 2;
    const gr = c.createRadialGradient(cx, 560, 20, cx, 560, 330); gr.addColorStop(0, 'rgba(255,220,140,.7)'); gr.addColorStop(.5, 'rgba(255,200,110,.28)'); gr.addColorStop(1, 'rgba(255,200,110,0)');
    c.fillStyle = gr; c.fillRect(cx - 330, 230, 660, 500);
    c.save(); c.translate(cx - 140, ZY); c.scale(1, .1); const g2 = c.createRadialGradient(0, 0, 10, 0, 0, 300); g2.addColorStop(0, 'rgba(255,220,150,.6)'); g2.addColorStop(1, 'rgba(255,220,150,0)'); c.fillStyle = g2; c.fillRect(-300, -300, 600, 600); c.restore();
  }
  function esikCiz(c, a, b, renk) { rr(c, a, ZY - 3, b - a, 20, 5); dol(c, renk); kon(c, 2); c.fillStyle = UST; c.fillRect(a + 3, ZY - 3, b - a - 6, 3); }
  let kapiSalla = 0, zerreHiz = 0, kapiParla = 0;
  const kapiCiz = (d, tm) => { const e = al(d); g.drawImage(e.c, d.x + Math.sin(tm * 38) * kapiSalla * 4, d.y, d.w, d.h); };
  const isikCiz = (alfaFn) => (d, tm) => { const a = alfaFn(tm); if (a <= .01) return; g.globalCompositeOperation = 'lighter'; g.globalAlpha = Math.min(1, a); koy(d); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; };
  const YAPI = [
    { tur: 'parca', ad: 'kapi', katman: 'arka', x: 30, y: 20, w: 300, h: 704, fn: bahceKapisi, ciz: kapiCiz },
    { tur: 'parca', ad: 'kanat', katman: 'arka', x: 12230, y: -100, w: 545, h: 824, fn: evKanadi },
    { tur: 'parca', ad: 'kilerDuvar', katman: 'arka', x: 12876, y: -100, w: 568, h: 824, fn: kilerDuvari },
    { tur: 'parca', ad: 'kilerKapi', katman: 'arka', x: 12730, y: 280, w: 180, h: 444, fn: c => gecitArka(c, KILER_G) },
    { tur: 'parca', ad: 'salonKemer', katman: 'arka', x: 17730, y: 340, w: 140, h: 384, fn: c => gecitArka(c, SALON_G) },
    { tur: 'parca', ad: 'buyuKapi', katman: 'arka', x: 20290, y: 180, w: 390, h: 544, fn: buyuKapiArka },
    { tur: 'parca', ad: 'buyuIsik', katman: 'arka', x: 20140, y: 228, w: 680, h: 520, fn: buyuIsik, ciz: isikCiz(tm => .42 + .12 * Math.sin(tm * 1.7) + kapiParla * .8) },
    { tur: 'parca', ad: 'esikler', katman: 'zemin', x: 12720, y: 712, w: 200, h: 30, fn: c => esikCiz(c, 12730, 12910, '#c9bca8') },
    { tur: 'parca', ad: 'esikSalon', katman: 'zemin', x: 17720, y: 712, w: 160, h: 30, fn: c => esikCiz(c, 17728, 17872, '#b98a5e') },
    { tur: 'parca', ad: 'esikKapi', katman: 'zemin', x: 20286, y: 712, w: 404, h: 30, fn: c => { esikCiz(c, 20294, 20682, '#b9895c'); c.fillStyle = '#e3b04d'; c.fillRect(20300, 719, 376, 3); } },
    { tur: 'parca', ad: 'kilerKapiOn', katman: 'on', x: 12714, y: -172, w: 212, h: 560, fn: c => gecitOn(c, KILER_G) },
    { tur: 'parca', ad: 'salonKemerOn', katman: 'on', x: 17714, y: -172, w: 172, h: 600, fn: c => gecitOn(c, SALON_G) },
    { tur: 'parca', ad: 'buyuKapiOn', katman: 'on', x: 20276, y: -172, w: 416, h: 648, fn: buyuKapiOn },
    { tur: 'parca', ad: 'huzme', katman: 'on', x: 12976, y: 300, w: 790, h: 450, fn: kilerHuzmesi, ciz: isikCiz(tm => .85 + .15 * Math.sin(tm * .7)) }];

  // ══════════════ basılabilir yüzeyler (MUTFAK16.yuzeyler; stil ≠ 'kendi'): kalınlık + krem üst kenar, kahve kontur ══════════════
  // f(c, x0, y, x1, alt, uzanti, s): alt = katıysa 720, rafsa y + kalınlık; uzanti = yere inen sap/direk/gövde çizilsin mi
  const YUZEY = {};
  const UZANTI = { yaprak: true, sirik: true, aycicek: true, tunek: true, ip: true, kitap: true };
  YUZEY.hortum = function (c, x0, y, x1, alt) {   // sarmal yeşil hortum, pirinç uçlu; kuyruğu yerde sola uzanır
    const w = x1 - x0, n = 3, th = (alt - y) / n;
    c.beginPath(); c.moveTo(x0 + 10, alt - 6); c.bezierCurveTo(x0 - 40, alt - 2, x0 - 60, alt - 10, x0 - 112, alt - 5); cz(c, KONTUR, 12); cz(c, '#6fb85c', 7);
    for (let k = 0; k < n; k++) { const yy = alt - (k + 1) * th, ins = k * 2;
      rr(c, x0 + ins, yy, w - ins * 2, th + 1, th / 2); dol(c, k % 2 ? '#69b357' : '#78c264'); kon(c);
      c.fillStyle = 'rgba(220,255,200,.55)'; rr(c, x0 + ins + 10, yy + 3, w - ins * 2 - 20, 3, 1.5); c.fill(); c.fillStyle = 'rgba(40,90,40,.2)'; rr(c, x0 + ins + 6, yy + th - 5, w - ins * 2 - 12, 3, 1.5); c.fill(); }
    c.save(); c.translate(x1 - 4, y + th * .5); rr(c, 0, -6, 22, 12, 3); dol(c, '#e3b04d'); kon(c, 2); c.beginPath(); for (let k = 1; k < 4; k++) { c.moveTo(k * 5, -6); c.lineTo(k * 5, 6); } cz(c, '#b98a2e', 1.5); c.restore();
    ustKenar(c, x0 + 4, y, x1 - 4);
  };
  YUZEY.saksi = function (c, x0, y, x1, alt) {   // terakota saksı: ağzında toprak, boyalı benekler
    const w = x1 - x0, h = alt - y, rim = Math.min(18, h * .42);
    yol(c, [x0 + 6, y + rim, x1 - 6, y + rim, x1 - 14, alt, x0 + 14, alt], true); dol(c, '#d98760');
    yol(c, [x1 - 6 - w * .22, y + rim, x1 - 6, y + rim, x1 - 14, alt, x1 - 14 - w * .2, alt], true); dol(c, '#c36f4b');
    yol(c, [x0 + 12, y + rim, x0 + 24, y + rim, x0 + 30, alt, x0 + 18, alt], true); dol(c, 'rgba(255,220,190,.35)');
    for (let k = 0; k < Math.floor((w - 30) / 34); k++) el(c, x0 + 26 + k * 34, y + rim + (h - rim) * .45, 5, 5, '#f3d6a8');
    yol(c, [x0 + 6, y + rim, x1 - 6, y + rim, x1 - 14, alt, x0 + 14, alt], true); kon(c);
    rr(c, x0, y, w, rim, 6); dol(c, '#e49a72'); kon(c, 3);
    c.fillStyle = '#7a5440'; rr(c, x0 + 7, y + 4, w - 14, 5, 2); c.fill();
    ustKenar(c, x0, y, x1);
  };
  YUZEY.yaprak = function (c, x0, y, x1, alt, uzanti, s) {   // maydanoz yaprağı: düz üst yüz, alt kenarda tırtıklı loblar; yere inen soluk sap
    const w = x1 - x0, r = rnd(s.c0 * 31 + s.satir), nl = Math.max(3, Math.round(w / 34));
    if (uzanti) { const sx = x0 + w * (.3 + r() * .2), ax = sx + (r() - .5) * 30; c.globalAlpha = .85;
      c.beginPath(); c.moveTo(sx - 4, y + 10); c.quadraticCurveTo(sx - 12, (y + ZY) / 2, ax - 5, ZY); c.lineTo(ax + 5, ZY); c.quadraticCurveTo(sx + 2, (y + ZY) / 2, sx + 4, y + 10); c.closePath(); dol(c, '#8cc46c'); cz(c, 'rgba(90,61,52,.4)', 2); c.globalAlpha = 1; }
    c.beginPath(); c.moveTo(x0 - 4, y + 7); c.quadraticCurveTo(x0 - 6, y, x0 + 8, y); c.lineTo(x1 - 8, y); c.quadraticCurveTo(x1 + 10, y, x1 + 6, y + 7);
    for (let j = 1; j <= nl; j++) { const xa = x1 + 6 - (w + 10) * (j - 1) / nl, xb = x1 + 6 - (w + 10) * j / nl; c.quadraticCurveTo((xa + xb) / 2, y + 26 + (j % 2) * 4, xb, y + 9); }
    c.closePath(); dol(c, '#86c266'); kon(c);
    c.fillStyle = '#a6d987'; rr(c, x0 + 2, y + 2, w - 4, 6, 3); c.fill();
    c.beginPath(); c.moveTo(x0 + 2, y + 10); c.lineTo(x1 - 4, y + 10); for (let j = 1; j < nl; j++) { const x = x1 + 6 - (w + 10) * (j - .5) / nl; c.moveTo(x + 8, y + 10); c.lineTo(x, y + 20); } cz(c, '#6aa651', 2);
    ustKenar(c, x0, y, x1);
  };
  YUZEY.sirik = function (c, x0, y, x1, alt, uzanti) {   // bambu sırık ve sicim düğümleri; yere inen dikey sırıklar
    if (uzanti) for (const px of [x0 - 6, x1 + 6]) { rr(c, px - 7, y - 30, 14, ZY - y + 30, 6); dol(c, '#d8c47a'); kon(c, 2); c.beginPath(); for (let yy = y + 30; yy < ZY - 10; yy += 60) { c.moveTo(px - 7, yy); c.lineTo(px + 7, yy); } cz(c, '#b9a35a', 2.5); }
    rr(c, x0 - 8, y, x1 - x0 + 16, 14, 7); dol(c, '#e2cf86'); kon(c);
    c.beginPath(); for (let x = x0 + 40; x < x1 - 10; x += 52) { c.moveTo(x, y + 1); c.lineTo(x, y + 13); } cz(c, '#b9a35a', 2.5);
    for (const px of [x0 - 6, x1 + 6]) { c.beginPath(); c.moveTo(px - 9, y - 3); c.lineTo(px + 9, y + 16); c.moveTo(px + 9, y - 3); c.lineTo(px - 9, y + 16); cz(c, '#c98b5a', 3); }
    ustKenar(c, x0, y, x1);
  };
  YUZEY.aycicek = function (c, x0, y, x1, alt, uzanti) {   // ayçiçeği başı (yukarıdan bakan disk, taç yapraklar; yüzü ve dönüşü BAHCE'de)
    const cx = (x0 + x1) / 2, rx = (x1 - x0) / 2, ry = 11, cy = y + 9;
    if (uzanti) { c.beginPath(); c.moveTo(cx - 9, cy + 10); c.quadraticCurveTo(cx - 14, (cy + ZY) / 2, cx - 2, ZY); c.lineTo(cx + 16, ZY); c.quadraticCurveTo(cx + 6, (cy + ZY) / 2, cx + 9, cy + 10); c.closePath(); dol(c, '#79b25a'); kon(c, 2);
      for (const [yy, d] of [[cy + 120, -1], [cy + 200, 1]]) { c.save(); c.translate(cx + d * 6, yy); c.rotate(d * .9); c.beginPath(); c.ellipse(d * 40, 0, 44, 20, 0, 0, TAU); dol(c, '#86c266'); kon(c, 2); c.restore(); } }
    for (let k = 0; k < 18; k++) { const a = k / 18 * TAU, s = Math.sin(a), px = cx + Math.cos(a) * (rx + 4), py = cy + s * (s < 0 ? ry * .3 : ry + 10);
      c.save(); c.translate(px, py); c.rotate(a + Math.PI / 2); c.beginPath(); c.ellipse(0, s < 0 ? -2 : 6, 11, s < 0 ? 9 : 18, 0, 0, TAU); dol(c, k % 2 ? '#f6c73d' : '#f9d65c'); cz(c, 'rgba(90,61,52,.55)', 1.5); c.restore(); }
    el(c, cx, cy, rx, ry, '#8a5a36'); el(c, cx, cy, rx * .78, ry * .7, '#a06a3e');
    for (let k = 0; k < 40; k++) { const a = k * 2.4, d = Math.sqrt(k / 40); el(c, cx + Math.cos(a) * rx * .75 * d, cy + Math.sin(a) * ry * .65 * d, 2.2, 1.4, '#6e4529'); }
    c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, 0, TAU); kon(c);
    c.beginPath(); c.ellipse(cx, cy, rx - 2, ry - 2, 0, Math.PI * 1.06, Math.PI * 1.94); cz(c, UST, 3.5);
  };
  YUZEY.kok = function (c, x0, y, x1, alt) {   // kök tümseği: toprak höyük, kıvrık kökler
    c.beginPath(); c.moveTo(x0 - 10, alt); c.quadraticCurveTo(x0 - 4, y, x0 + 18, y); c.lineTo(x1 - 18, y); c.quadraticCurveTo(x1 + 4, y, x1 + 10, alt); c.closePath(); dol(c, '#a87a55'); kon(c);
    const r = rnd(127); for (let k = 0; k < 10; k++) el(c, x0 + 10 + r() * (x1 - x0 - 20), y + 12 + r() * (alt - y - 16), 3 + r() * 3, 2 + r() * 2, r() < .5 ? '#c79a72' : '#8f6748');
    for (const [a, b, h] of [[x0 - 18, x0 + 40, 22], [x0 + 60, x1 + 16, 26], [x0 + 20, x1 - 30, 14]]) { c.beginPath(); c.moveTo(a, alt); c.bezierCurveTo(a + 10, alt - h - 10, b - 20, alt - h - 4, b, alt); cz(c, KONTUR, 10); cz(c, '#8b6446', 6); }
    ustKenar(c, x0 + 6, y, x1 - 6);
  };
  YUZEY.balya = function (c, x0, y, x1, alt) {   // saman balyaları (40 birimlik, üst üste), sicim kuşakları
    const w = x1 - x0, n = Math.max(1, Math.round((alt - y) / 40)), r = rnd(Math.round(x0));
    for (let k = 0; k < n; k++) { const yy = y + k * (alt - y) / n, hh = (alt - y) / n;
      rr(c, x0 + 1, yy, w - 2, hh, 7); dol(c, '#efcd6e');
      for (let j = 0; j < w / 6; j++) { const px = x0 + 4 + r() * (w - 8), py = yy + 4 + r() * (hh - 8), a = (r() - .5) * .8; c.beginPath(); c.moveTo(px, py); c.lineTo(px + Math.cos(a) * 12, py + Math.sin(a) * 12); cz(c, r() < .5 ? '#d8b04f' : '#fff0b2', 1.6); }
      c.beginPath(); for (const t of [.28, .72]) { c.moveTo(x0 + w * t, yy + 2); c.lineTo(x0 + w * t, yy + hh - 2); } cz(c, '#b8763f', 3);
      rr(c, x0 + 1, yy, w - 2, hh, 7); kon(c); }
    c.beginPath(); for (let k = 0; k < 6; k++) { const yy = y + 8 + r() * (alt - y - 16), d = k % 2 ? 1 : -1, ex = d > 0 ? x1 : x0; c.moveTo(ex, yy); c.lineTo(ex + d * (6 + r() * 6), yy - 3 + r() * 6); } cz(c, '#e2be5c', 2);
    ustKenar(c, x0, y, x1);
  };
  YUZEY.tunek = function (c, x0, y, x1, alt, uzanti) {   // Pıtpıt'ın tüneği: kabuklu yuvarlak sırık, iki direk
    if (uzanti) for (const px of [x0 + 18, x1 - 18]) { const yb = Math.min(ZY, yuzey(Math.floor(px / T))); rr(c, px - 7, y + 8, 14, yb - y - 8, 4); dol(c, '#a77a52'); kon(c, 2); }
    rr(c, x0 - 4, y, x1 - x0 + 8, 14, 7); dol(c, '#b98a5f'); kon(c);
    c.beginPath(); for (let x = x0 + 16; x < x1 - 6; x += 30) { c.moveTo(x, y + 4); c.quadraticCurveTo(x + 6, y + 7, x + 12, y + 10); } cz(c, 'rgba(110,70,40,.45)', 2);
    ustKenar(c, x0, y, x1);
  };
  YUZEY.tas = function (c, x0, y, x1, alt) {   // yuvarlak taş basamak, dibinde yosun
    const w = x1 - x0, n = Math.max(1, Math.round(w / 80));
    for (let k = 0; k < n; k++) { const a = x0 + k * w / n, b = a + w / n; rr(c, a + 1, y, b - a - 2, alt - y, 10); dol(c, k % 2 ? '#d7cbb8' : '#cfc2ad'); kon(c);
      c.fillStyle = 'rgba(255,255,255,.3)'; rr(c, a + 6, y + 4, b - a - 12, 6, 3); c.fill(); el(c, a + (b - a) * .3, alt - 3, 14, 5, '#9cc47e'); el(c, a + (b - a) * .7, alt - 2, 10, 4, '#8dbb72'); }
    ustKenar(c, x0, y, x1);
  };
  YUZEY.balkon = function (c, x0, y, x1, alt) {   // balkon: ahşap üst döşeme, çini şerit, taş yüzlü ön
    const w = x1 - x0;
    c.fillStyle = '#e0d2bd'; c.fillRect(x0, y + 12, w, alt - y - 12);
    for (let row = 0; row < 2; row++) { const yy = y + 28 + row * 26, off = row ? 50 : 0; for (let x = x0 - 50 + off; x < x1; x += 100) { const a = Math.max(x0, x + 2), b = Math.min(x1, x + 98); if (b > a) { rr(c, a, yy, b - a, 24, 5); dol(c, row ? '#d6c6ae' : '#ddcfb9'); cz(c, '#c2b29a', 1.5); } } }
    c.fillStyle = '#f3e7cf'; c.fillRect(x0, y + 12, w, 14); for (let x = x0 + 8, k = 0; x < x1 - 8; x += 22, k++) { yol(c, [x, y + 19, x + 6, y + 14, x + 12, y + 19, x + 6, y + 24], true); dol(c, k % 2 ? '#7fb7c9' : '#f2c66a'); }
    rr(c, x0, y, w, 13, 3); dol(c, '#c98f5f'); c.beginPath(); for (let x = x0 + 70; x < x1; x += 70) { c.moveTo(x, y + 1); c.lineTo(x, y + 12); } cz(c, '#a8744a', 2);
    c.beginPath(); c.rect(x0, y, w, alt - y); kon(c); ustKenar(c, x0, y, x1);
  };
  YUZEY.pervaz = function (c, x0, y, x1) {   // mermer pencere pervazı, iki küçük konsol
    const w = x1 - x0;
    for (const px of [x0 + 34, x1 - 34]) { yol(c, [px - 10, y + 14, px + 10, y + 14, px + 4, y + 36, px - 4, y + 36], true); dol(c, '#e9dfd9'); kon(c, 2); }
    rr(c, x0 - 4, y, w + 8, 16, 4); dol(c, '#f4ebe6'); c.fillStyle = '#e4d8d2'; c.fillRect(x0 - 2, y + 10, w + 4, 5);
    c.beginPath(); for (let k = 0; k < 4; k++) { const a = x0 + 20 + k * w / 4; c.moveTo(a, y + 4); c.bezierCurveTo(a + 20, y + 10, a + 30, y + 2, a + 50, y + 9); } cz(c, 'rgba(190,160,170,.5)', 1.4);
    rr(c, x0 - 4, y, w + 8, 16, 4); kon(c); ustKenar(c, x0, y, x1);
  };
  YUZEY.raf = function (c, x0, y, x1) {   // kiler rafı: ahşap tahta ve iki konsol
    const w = x1 - x0;
    for (const px of [x0 + 26, x1 - 26]) { c.beginPath(); c.moveTo(px - 6, y + 12); c.lineTo(px + 6, y + 12); c.lineTo(px + 6, y + 52); c.quadraticCurveTo(px - 4, y + 30, px - 30 * Math.sign(px - (x0 + x1) / 2 || 1) * 0 - 6, y + 12); c.closePath(); dol(c, '#a7774f'); kon(c, 2); }
    rr(c, x0, y, w, RAF_KALIN, 3); dol(c, '#c9935f');
    c.beginPath(); for (let x = x0 + 30; x < x1 - 20; x += 64) { c.moveTo(x, y + 6); c.quadraticCurveTo(x + 20, y + 4, x + 40, y + 7); } cz(c, 'rgba(150,100,60,.45)', 1.5);
    c.fillStyle = 'rgba(80,50,30,.25)'; c.fillRect(x0 + 2, y + RAF_KALIN - 3, w - 4, 3);
    rr(c, x0, y, w, RAF_KALIN, 3); kon(c); ustKenar(c, x0, y, x1);
  };
  YUZEY.kutu = function (c, x0, y, x1, alt, uzanti, s) {   // erzak kutuları: ahşap sandık ya da resimli teneke (yazı yok)
    const w = x1 - x0, h = alt - y, tur = (s.c0 + s.satir) % 3;
    if (tur === 1 || h > 60) {   // teneke kutu: kapak çizgisi, önünde buğday başakları resmi
      rr(c, x0 + 1, y, w - 2, h, 8); dol(c, '#7fb3c4'); c.fillStyle = '#6a9fb2'; c.fillRect(x0 + 1, y + 12, w - 2, 4); c.fillRect(x0 + 1, alt - 12, w - 2, 4);
      const cx = x0 + w / 2, cy = y + h * .55; rr(c, cx - 34, cy - h * .25, 68, h * .5, 10); dol(c, '#f6ecd6');
      c.beginPath(); for (const d of [-14, 0, 14]) { c.moveTo(cx + d, cy + h * .2); c.lineTo(cx + d * 1.3, cy - h * .15); } cz(c, '#c9a04a', 2);
      for (const d of [-14, 0, 14]) for (let k = 0; k < 3; k++) el(c, cx + d * 1.3 - 3 + (k % 2) * 6, cy - h * .12 + k * 6, 3, 5, '#e2b85a');
      rr(c, x0 + 1, y, w - 2, h, 8); kon(c);
    } else {   // sandık: çıtalar, köşe dikmeleri, yaprak resmi
      rr(c, x0 + 1, y, w - 2, h, 4); dol(c, '#cf9f6c'); c.beginPath(); for (let yy = y + h / 3; yy < alt - 2; yy += h / 3) { c.moveTo(x0 + 2, yy); c.lineTo(x1 - 2, yy); } cz(c, '#a8784c', 2);
      for (const px of [x0 + 1, x1 - 13]) { c.fillStyle = '#b98a5c'; c.fillRect(px, y, 12, h); }
      c.save(); c.translate(x0 + w / 2, y + h / 2); c.rotate(-.5); c.beginPath(); c.ellipse(0, 0, 18, 8, 0, 0, TAU); dol(c, '#7da35e'); c.beginPath(); c.moveTo(-18, 0); c.lineTo(16, 0); cz(c, '#5f8a48', 1.5); c.restore();
      rr(c, x0 + 1, y, w - 2, h, 4); kon(c);
    }
    ustKenar(c, x0, y, x1);
  };
  YUZEY.ip = function (c, x0, y, x1, alt, uzanti) {   // kuru meyve ipi: iki direğe çakılı bükümlü kalın ip
    if (uzanti) for (const px of [x0 - 10, x1 + 10]) { rr(c, px - 8, y - 18, 16, ZY - y + 18, 4); dol(c, '#a8805a'); kon(c, 2); el(c, px, y + 4, 4, 4, '#6e5a4a'); }
    c.beginPath(); c.moveTo(x0 - 10, y + 6); c.quadraticCurveTo((x0 + x1) / 2, y + 9, x1 + 10, y + 6); cz(c, KONTUR, 15); cz(c, '#d8b98a', 11);
    c.beginPath(); for (let x = x0 - 4; x < x1 + 6; x += 10) { const yy = y + 6 + 3 * Math.sin(Math.PI * (x - x0) / (x1 - x0)) * .4; c.moveTo(x - 3, yy - 5); c.lineTo(x + 3, yy + 5); } cz(c, '#b8956a', 2);
    c.beginPath(); c.moveTo(x0 - 4, y + 2); c.quadraticCurveTo((x0 + x1) / 2, y + 5, x1 + 4, y + 2); cz(c, UST, 2.5);
  };
  YUZEY.kitap = function (c, x0, y, x1, alt, uzanti, s) {   // kitaplık: raf tahtası, arkada gövde, altında sıra sıra renkli kitaplar (yazısız)
    const w = x1 - x0, r = rnd(s.c0 * 7 + 1);
    if (uzanti) {
      rr(c, x0 - 6, y, w + 12, ZY - y, 4); dol(c, '#9a6b48'); kon(c, 2); c.fillStyle = '#6f4a33'; c.fillRect(x0 + 4, y + 12, w - 8, ZY - y - 12);
      for (let yy = y + 12; yy < ZY - 24;) { const sh = Math.min(84, ZY - yy - 6);
        for (let x = x0 + 6; x < x1 - 14;) { const bw = 10 + r() * 12, bh = sh * (.62 + r() * .33); rr(c, x, yy + sh - bh, bw, bh, 2); dol(c, KITAP[(r() * KITAP.length) | 0]); c.fillStyle = 'rgba(255,240,210,.5)'; c.fillRect(x + 2, yy + sh - bh + 6, bw - 4, 3); x += bw + 1.5; }
        c.fillStyle = '#a8774f'; c.fillRect(x0 + 4, yy + sh, w - 8, 6); yy += sh + 6; }
    }
    rr(c, x0 - 6, y, w + 12, RAF_KALIN, 3); dol(c, '#b5835a'); kon(c); ustKenar(c, x0 - 4, y, x1 + 4);
  };
  YUZEY.genel = function (c, x0, y, x1, alt) {   // tanımsız stil: ahşap raf (katıysa sandık)
    if (alt - y > RAF_KALIN + 2) { rr(c, x0 + 1, y, x1 - x0 - 2, alt - y, 5); dol(c, '#d9a774'); kon(c); }
    else { rr(c, x0, y, x1 - x0, RAF_KALIN, 3); dol(c, '#d9a774'); kon(c); }
    ustKenar(c, x0, y, x1);
  };
  const YUZEY_D = [];
  function yuzeyPanel(c, d) { const s = d.s, f = YUZEY[s.stil] || YUZEY.genel; f(c, d.x0, d.yy, d.x1, s.tip === 1 ? ZY : d.yy + RAF_KALIN, UZANTI[s.stil] === true, s); }
  function yuzeyleriKur() {   // bölge dosyaları DEV'den sonra yüklenir: yüzeyler ilk karede (ve sayı değişince) tanımlanır
    for (let i = YUZEY_D.length; i < M.yuzeyler.length; i++) {
      const s = M.yuzeyler[i], x0 = s.c0 * T, x1 = (s.c1 + 1) * T, y = s.satir * T, sol = s.stil === 'hortum' ? 130 : 46, uz = s.tip === 1 || UZANTI[s.stil] === true;
      const yb = uz ? ZY + 6 : y + 64, ust = s.stil === 'sirik' || s.stil === 'ip' ? 46 : 30;
      YUZEY_D.push({ tur: 'parca', ad: 'yuzey' + i, s, x0, x1, yy: y, x: x0 - sol, y: y - ust, w: x1 - x0 + sol + 46, h: yb - y + ust, fn: yuzeyPanel, kendi: s.stil === 'kendi' });
    }
  }

  // ══════════════ küçük resimler (kalıcı: çimen tutamı, parçacıklar, güneş, bulut, taş ev, tepeler, ön plan) ══════════════
  function tutamCiz(c, v, kuru) {
    const r = rnd(v * 17 + 3), R = kuru ? KURU : CIMEN;
    for (let j = 0; j < 5; j++) { const bx = (j - 2) * 6, h = 40 + r() * 34, lean = (j - 2) * .18 + (r() - .5) * .2, tx = bx + lean * h;
      c.beginPath(); c.moveTo(bx - 3.5, 0); c.quadraticCurveTo(bx + lean * h * .3, -h * .55, tx, -h); c.quadraticCurveTo(bx + lean * h * .4, -h * .5, bx + 3.5, 0); c.closePath(); dol(c, R[j % R.length]); }
  }
  function yumusak(c, r, renk) { const gr = c.createRadialGradient(0, 0, 0, 0, 0, r); gr.addColorStop(0, renk); gr.addColorStop(.55, renk); gr.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gr; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill(); }
  function yildizYol(c, r) { c.beginPath(); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 - Math.PI / 2, rr2 = k % 2 ? r * .32 : r; if (k) c.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2); else c.moveTo(Math.cos(a) * rr2, Math.sin(a) * rr2); } c.closePath(); }
  function bulanik(c, fn) { for (let k = 0; k < 6; k++) { c.save(); c.globalAlpha = .2; c.translate(Math.cos(k) * 6, Math.sin(k) * 6); fn(c); c.restore(); } c.save(); c.globalAlpha = .55; fn(c); c.restore(); }
  function tasEv(c) {   // tepedeki Babaanne'nin taş evi: ışıklı mutfak penceresi, baca (duman her karede)
    c.beginPath(); c.moveTo(-280, 90); c.quadraticCurveTo(-150, -10, 0, -6); c.quadraticCurveTo(150, -10, 280, 90); c.closePath(); dol(c, '#b3d6a6');
    c.beginPath(); c.moveTo(-200, 90); c.quadraticCurveTo(-80, 20, 60, 40); c.quadraticCurveTo(180, 50, 280, 90); c.closePath(); dol(c, '#a6cd9a');
    c.fillStyle = '#9a7356'; c.fillRect(-196, -70, 10, 66); el(c, -191, -96, 40, 44, '#94c584'); el(c, -200, -110, 22, 20, '#a9d398');
    const w = 220, h = 150;
    rr(c, -w / 2, -h, w, h, 5); dol(c, '#f7e4cc'); kon(c, 2);
    c.fillStyle = '#e1cdb0'; for (let k = 0; k < 4; k++) { const kw = k % 2 ? 16 : 24; c.fillRect(-w / 2 + 1, -h + 8 + k * 30, kw, 22); c.fillRect(w / 2 - kw - 1, -h + 8 + k * 30, kw, 22); }
    c.fillStyle = '#d9c4a5'; c.fillRect(-w / 2 + 1, -22, w - 2, 21); c.fillStyle = 'rgba(160,130,100,.4)'; for (let x = -w / 2 + 28; x < w / 2; x += 28) c.fillRect(x, -22, 2, 21);
    yol(c, [-w / 2 - 24, -h + 6, 0, -h - 96, w / 2 + 24, -h + 6], true); dol(c, '#d77a58'); kon(c, 2);
    c.beginPath(); for (let k = 1; k < 5; k++) { const t = k / 5, y = -h - 96 + 102 * t, hw = (w / 2 + 24) * t; c.moveTo(-hw, y); c.lineTo(hw, y); } cz(c, 'rgba(150,70,50,.45)', 2);
    rr(c, 50, -h - 80, 26, 50, 3); dol(c, '#d5c3a8'); kon(c, 2); rr(c, 46, -h - 86, 34, 9, 2); dol(c, '#bfa98a'); kon(c, 1.6);
    const gr = c.createRadialGradient(53, -87, 6, 53, -87, 72); gr.addColorStop(0, 'rgba(255,230,150,.8)'); gr.addColorStop(1, 'rgba(255,230,150,0)'); c.fillStyle = gr; c.fillRect(-20, -160, 146, 150);
    rr(c, 30, -112, 46, 50, 4); dol(c, '#ffd977'); kon(c, 2); c.fillStyle = '#fbf3e6'; c.fillRect(51, -112, 4, 50); c.fillRect(30, -89, 46, 4);
    rr(c, 26, -62, 54, 9, 3); dol(c, '#c98f62'); for (let k = 0; k < 5; k++) el(c, 32 + k * 10, -64, 5, 5, k % 2 ? '#ef6f68' : '#f6a0b6');
    rr(c, -86, -112, 40, 48, 4); dol(c, '#cfe8f2'); kon(c, 2); for (const sx of [-100, -44]) { rr(c, sx, -114, 12, 52, 3); dol(c, '#86bba6'); }
    c.beginPath(); c.moveTo(-26, 0); c.lineTo(-26, -60); c.arc(-6, -60, 20, Math.PI, 0); c.lineTo(14, 0); c.closePath(); dol(c, '#7fb3a2'); kon(c, 2); el(c, 8, -32, 3, 3, '#e3b04d');
    for (let k = 0; k < 10; k++) el(c, -w / 2 + 6 + (k % 3) * 8, -14 - k * 13, 8, 6, k % 2 ? '#8cc06a' : '#79b05a');
  }
  function tepeler(c) {   // uzak tepeler: 1600 birimde bir kendini tekrar eder (dikişsiz)
    const f = x => x / 1600 * TAU;
    c.beginPath(); c.moveTo(0, 760); for (let x = 0; x <= 1600; x += 20) c.lineTo(x, 455 - 40 * Math.sin(f(x) * 2 + .5) - 25 * Math.sin(f(x) * 3 + 1.7)); c.lineTo(1600, 760); c.closePath(); dol(c, '#cfe2d3');
    for (const x of [140, 520, 980, 1330]) { const y = 455 - 40 * Math.sin(f(x) * 2 + .5) - 25 * Math.sin(f(x) * 3 + 1.7); el(c, x, y + 4, 16, 18, '#bcd7c1'); }
    c.beginPath(); c.moveTo(0, 760); for (let x = 0; x <= 1600; x += 20) c.lineTo(x, 530 - 45 * Math.sin(f(x) + 2) - 20 * Math.sin(f(x) * 4 + .3)); c.lineTo(1600, 760); c.closePath(); dol(c, '#bddbb5');
    for (const x of [120, 380, 610, 900, 1250, 1480]) { const y = 530 - 45 * Math.sin(f(x) + 2) - 20 * Math.sin(f(x) * 4 + .3); c.fillStyle = '#a4886c'; c.fillRect(x - 2, y - 26, 4, 22); el(c, x, y - 32, 13, 15, '#a5cc98'); }
    c.beginPath(); c.moveTo(0, 760); for (let x = 0; x <= 1600; x += 20) c.lineTo(x, 610 - 18 * Math.sin(f(x) * 3 + 1)); c.lineTo(1600, 760); c.closePath(); dol(c, '#aed4a6');
  }
  const SPRITE = {
    tutam0: { w: 80, h: 90, ox: 40, oy: 86, fn: c => tutamCiz(c, 0) }, tutam1: { w: 80, h: 90, ox: 40, oy: 86, fn: c => tutamCiz(c, 1) },
    tutam2: { w: 80, h: 90, ox: 40, oy: 86, fn: c => tutamCiz(c, 2) }, tutamK: { w: 80, h: 90, ox: 40, oy: 86, fn: c => tutamCiz(c, 3, true) },
    gunes: { w: 320, h: 320, ox: 160, oy: 160, fn: c => { yumusak(c, 150, 'rgba(255,240,190,.45)'); el(c, 0, 0, 48, 48, '#ffe8a0'); el(c, -6, -6, 34, 34, '#fff3c6'); } },
    bulut0: { w: 300, h: 110, ox: 150, oy: 90, fn: c => { for (const [x, y, r] of [[-90, -10, 40], [-40, -38, 52], [24, -44, 58], [86, -16, 42], [0, -8, 60]]) el(c, x, y, r, r * .8, '#ffffff'); el(c, 0, 4, 130, 18, '#eef4f8'); } },
    bulut1: { w: 240, h: 90, ox: 120, oy: 72, fn: c => { for (const [x, y, r] of [[-60, -10, 34], [-14, -32, 44], [44, -18, 38], [10, -6, 46]]) el(c, x, y, r, r * .8, '#ffffff'); el(c, 0, 4, 100, 14, '#eef4f8'); } },
    ev: { w: 580, h: 440, ox: 290, oy: 340, k: 2.4, fn: tasEv },
    tepe: { w: 1600, h: 440, ox: 0, oy: -320, k: 1, fn: tepeler },
    golge: { w: 120, h: 30, ox: 60, oy: 15, fn: c => { c.scale(1, .25); yumusak(c, 58, 'rgba(70,45,35,.32)'); } },
    p_puf: { w: 36, h: 36, ox: 18, oy: 18, fn: c => yumusak(c, 17, 'rgba(255,255,255,.95)') },
    p_krem: { w: 36, h: 36, ox: 18, oy: 18, fn: c => yumusak(c, 17, 'rgba(255,240,212,.95)') },
    p_yaprak0: { w: 24, h: 14, ox: 12, oy: 7, fn: c => { el(c, 0, 0, 11, 5.5, '#8cc46e'); c.beginPath(); c.moveTo(-10, 0); c.lineTo(10, 0); cz(c, '#5f9a48', 1.2); } },
    p_yaprak1: { w: 24, h: 14, ox: 12, oy: 7, fn: c => { el(c, 0, 0, 11, 5.5, '#a6d987'); c.beginPath(); c.moveTo(-10, 0); c.lineTo(10, 0); cz(c, '#6aa651', 1.2); } },
    p_saman: { w: 26, h: 8, ox: 13, oy: 4, fn: c => { rr(c, -12, -1.6, 24, 3.2, 1.6); dol(c, '#f0cf6a'); } },
    p_tuyB: { w: 30, h: 16, ox: 15, oy: 8, fn: c => { c.beginPath(); c.moveTo(-13, 0); c.quadraticCurveTo(0, -9, 13, 0); c.quadraticCurveTo(0, 7, -13, 0); dol(c, '#ffffff'); c.beginPath(); c.moveTo(-14, 1); c.lineTo(12, 0); cz(c, '#e6d6cc', 1); } },
    p_tuyK: { w: 30, h: 16, ox: 15, oy: 8, fn: c => { c.beginPath(); c.moveTo(-13, 0); c.quadraticCurveTo(0, -9, 13, 0); c.quadraticCurveTo(0, 7, -13, 0); dol(c, '#e0675a'); c.beginPath(); c.moveTo(-14, 1); c.lineTo(12, 0); cz(c, '#fff0e8', 1); } },
    p_kopuk: { w: 30, h: 30, ox: 15, oy: 15, fn: c => { el(c, 0, 0, 12, 12, 'rgba(225,245,255,.3)'); c.beginPath(); c.arc(0, 0, 12, 0, TAU); cz(c, 'rgba(255,255,255,.95)', 2); c.beginPath(); c.arc(0, 0, 8, 3.6, 4.6); cz(c, '#ffffff', 2.5); } },
    p_toprak: { w: 12, h: 12, ox: 6, oy: 6, fn: c => el(c, 0, 0, 4.5, 3.5, '#9c7553') },
    p_kalp: { w: 32, h: 32, ox: 16, oy: 16, fn: c => { kalpYol(c, 0, 1, 11); dol(c, '#ff8fa8'); cz(c, '#ffffff', 2.5); } },
    p_yildiz: { w: 34, h: 34, ox: 17, oy: 17, fn: c => { yumusak(c, 16, 'rgba(255,248,200,.5)'); yildizYol(c, 13); dol(c, '#fff6c4'); } },
    p_altin: { w: 34, h: 34, ox: 17, oy: 17, fn: c => { yumusak(c, 16, 'rgba(255,215,120,.55)'); yildizYol(c, 13); dol(c, '#ffd96a'); } },
    p_damla: { w: 16, h: 20, ox: 8, oy: 10, fn: c => { c.beginPath(); c.moveTo(0, -8); c.quadraticCurveTo(7, 2, 0, 7); c.quadraticCurveTo(-7, 2, 0, -8); dol(c, '#a9dcfa'); el(c, -2, 1, 1.6, 2.4, '#ffffff'); } },
    on_yaprak: { w: 260, h: 220, ox: 0, oy: 0, k: 1, fn: c => bulanik(c, c2 => { for (const [a, L, renk] of [[-1.1, 210, '#4f8a45'], [-.75, 240, '#5b9a4e'], [-.45, 170, '#467e3e']]) { c2.save(); c2.translate(250, 225); c2.rotate(a - Math.PI / 2); c2.beginPath(); c2.moveTo(0, 0); c2.bezierCurveTo(L * .3, -26, L * .8, -16, L, 0); c2.bezierCurveTo(L * .8, 16, L * .3, 26, 0, 0); dol(c2, renk); c2.restore(); } }) },
    on_saman: { w: 260, h: 220, ox: 0, oy: 0, k: 1, fn: c => bulanik(c, c2 => { for (let k = 0; k < 9; k++) { c2.beginPath(); c2.moveTo(150 + k * 14, 230); c2.quadraticCurveTo(170 + k * 6, 120, 120 + k * 16 - (k % 3) * 20, 30 + k * 12); cz(c2, k % 2 ? '#d9b04f' : '#e9c869', 7); } }) },
    on_sardunya: { w: 260, h: 220, ox: 0, oy: 0, k: 1, fn: c => bulanik(c, c2 => { for (const [x, y, r] of [[210, 190, 50], [150, 210, 40], [240, 120, 38]]) el(c2, x, y, r, r * .85, '#5f9a4e'); for (let j = 0; j < 6; j++) el(c2, 180 + Math.cos(j) * 18, 110 + Math.sin(j) * 14, 14, 14, j % 2 ? '#e2564f' : '#ef7a6f'); }) },
    on_yun: { w: 260, h: 220, ox: 0, oy: 0, k: 1, fn: c => bulanik(c, c2 => { el(c2, 230, 210, 70, 60, '#f4a9c0'); c2.beginPath(); c2.moveTo(170, 190); c2.bezierCurveTo(120, 140, 200, 90, 150, 30); cz(c2, '#f4a9c0', 8); }) }
  };
  for (let k = 0; k < NOTA.length; k++) SPRITE['p_nota' + k] = { w: 30, h: 34, ox: 15, oy: 17, fn: c => { c.beginPath(); c.ellipse(-4, 8, 7, 5.5, -.4, 0, TAU); c.moveTo(2, 7); c.lineTo(2, -12); c.quadraticCurveTo(8, -6, 11, -8); cz(c, '#ffffff', 6); el(c, -4, 8, 7, 5.5, NOTA[k], -.4); c.beginPath(); c.moveTo(2, 7); c.lineTo(2, -12); c.quadraticCurveTo(8, -6, 11, -8); cz(c, NOTA[k], 3); } };
  const SPR = new Map();
  function sprite(ad) {
    let s = SPR.get(ad); if (s) return s;
    const t = SPRITE[ad], k = t.k || SPRITE_OLCEK, cv0 = tuval(t.w * k, t.h * k), c = cv0.getContext('2d');
    c.scale(k, k); c.translate(t.ox, t.oy); c.lineJoin = c.lineCap = 'round';
    try { t.fn(c); } catch (e) { hata('resim.' + ad, e); }
    s = { c: cv0, w: t.w, h: t.h, ox: t.ox, oy: t.oy }; SPR.set(ad, s); return s;
  }
  function spriteKoy(ad, x, y, k) { const s = sprite(ad); g.drawImage(s.c, x - s.ox * k, y - s.oy * k, s.w * k, s.h * k); }

  // ══════════════ gök ve uzak katman ══════════════
  function gokRenk(gun) { for (let i = 1; i < GOK.length; i++) if (gun <= GOK[i][0]) { const [a, u0, a0] = GOK[i - 1], [b, u1, a1] = GOK[i], t = (gun - a) / (b - a); return [karis(u0, u1, t), karis(a0, a1, t)]; } return [GOK[GOK.length - 1][1], GOK[GOK.length - 1][2]]; }
  const GOK_SERIT = new Map();
  function serit(i) {
    let c = GOK_SERIT.get(i); if (c) return c;
    c = tuval(1, 128); const x = c.getContext('2d'), [u, a] = gokRenk(i * GOK_ADIM), gr = x.createLinearGradient(0, 0, 0, 128);
    gr.addColorStop(0, u); gr.addColorStop(1, a); x.fillStyle = gr; x.fillRect(0, 0, 1, 128); GOK_SERIT.set(i, c); return c;
  }
  function gokCiz(gun) {   // ekran uzayında: dünya y'sine bağlı dikey gök şeridi, iki komşu şerit arasında yumuşak geçiş
    const q = clamp(gun, 0, .6) / GOK_ADIM, i = Math.floor(q), f = q - i, y0 = (GOK_UST - cam.y) * S, y1 = (ZY - cam.y) * S;
    g.setTransform(1, 0, 0, 1, 0, 0);
    for (let k = 0; k < 2; k++) { const a = k ? f : 1; if (a < .01) continue; const s = serit(i + k); g.globalAlpha = a;
      if (y0 > 0) g.drawImage(s, 0, 0, 1, 1, 0, 0, W, y0 + 1); g.drawImage(s, 0, 0, 1, 128, 0, y0, W, Math.max(1, y1 - y0)); }
    g.globalAlpha = 1;
  }
  const EV_KUTU = { x0: 0, y0: 0, x1: 0, y1: 0, a: 0 };
  let evGoz = 0, dumanEk = 0;
  function uzakCiz(tm, gun) {
    dunya();
    spriteKoy('gunes', cam.x + VW * .82, lerp(560, 150, clamp(gun / .42, 0, 1)), 1);
    for (let k = 0; k < 4; k++) { const u = (((k * 930 + tm * 6 - cam.x * BULUT_P) % 3600) + 3600) % 3600 - 800, x = cam.x + u; if (x > cam.x - 320 && x < cam.x + VW + 320) spriteKoy(k % 2 ? 'bulut1' : 'bulut0', x, 150 + (k * 53) % 140, .8 + (k % 3) * .2); }
    const tb = cam.x * (1 - UZAK_P), tp = sprite('tepe'), j0 = Math.floor((cam.x - tb) / 1600), j1 = Math.floor((cam.x + VW - tb) / 1600);
    for (let j = j0; j <= j1; j++) g.drawImage(tp.c, tb + j * 1600, 320, 1601, 440);
    // taş ev: hep görünür, yaklaştıkça büyür; balkonda evin kendisine varılınca yavaşça çekilir
    const il = clamp(cam.x / 8600, 0, 1), sev = lerp(.55, 1.2, smooth(il)), a = 1 - smooth(clamp((cam.x - 8600) / 900, 0, 1));
    EV_KUTU.a = a; if (a <= .01) return;
    const hx = cam.x + VW * lerp(.7, .62, il), hy = lerp(395, 470, il), ev = sprite('ev');
    g.globalAlpha = a; g.drawImage(ev.c, hx - ev.ox * sev, hy - ev.oy * sev, ev.w * sev, ev.h * sev);
    EV_KUTU.x0 = hx - 140 * sev; EV_KUTU.x1 = hx + 140 * sev; EV_KUTU.y0 = hy - 250 * sev; EV_KUTU.y1 = hy;
    if (evGoz > 0) { g.globalAlpha = a * evGoz; g.fillStyle = '#fff6c8'; g.fillRect(hx + 30 * sev, hy - 112 * sev, 46 * sev, 50 * sev); }
    const bx = hx + 63 * sev, by = hy - 236 * sev, n = 5 + Math.round(dumanEk * 4);   // bacadan pamuk gibi duman
    g.fillStyle = '#ffffff';
    for (let k = 0; k < n; k++) { const u = (tm * (.22 + dumanEk * .4) + k / n) % 1; g.globalAlpha = a * .55 * (1 - u); g.beginPath(); g.arc(bx + u * 34 * sev + Math.sin(tm + k) * 5 * sev, by - u * 100 * sev, (6 + u * 15) * sev, 0, TAU); g.fill(); }
    g.globalAlpha = 1;
  }
  function safakOrtu(gun) {   // şafak pembesi ve altın sabah tülü (gök + uzak + orta katmanın üstünde; yüzeyler ve karakterler etkilenmez)
    const a = .2 * clamp(1 - gun / .28, 0, 1), b = .07 * clamp(1 - Math.abs(gun - .3) / .1, 0, 1), w = Math.min(V.w, B.kiler - V.x) + 4;
    if (a > .005) { g.globalAlpha = a; g.fillStyle = '#ffc2b4'; g.fillRect(V.x - 2, V.y - 2, w, V.h + 4); }
    if (b > .005) { g.globalAlpha = b; g.fillStyle = '#ffdca0'; g.fillRect(V.x - 2, V.y - 2, w, V.h + 4); }
    g.globalAlpha = 1;
  }

  // ══════════════ parçacıklar (DEV16.fx; sabit havuz, olay başına ≤ 12) ══════════════
  const PC = Array.from({ length: PARCACIK_SAY }, () => ({ a: false, ad: '', x: 0, y: 0, vx: 0, vy: 0, yer: 0, sur: 2, t: 0, om: 1, r: 0, vr: 0, s0: 1, s1: 1, sal: 0, faz: 0, par: 0 }));
  function pc(ad, x, y, vx, vy, om, yer, o) {
    for (const p of PC) if (!p.a) {
      p.a = true; p.ad = ad; p.x = x; p.y = y; p.vx = vx; p.vy = vy; p.om = om; p.t = 0; p.yer = yer;
      p.sur = o ? o.sur || 2 : 2; p.r = o && o.r || 0; p.vr = o && o.vr || 0; p.s0 = o && o.s0 || 1; p.s1 = o && o.s1 || p.s0; p.sal = o && o.sal || 0; p.faz = Math.random() * 6; p.par = o && o.par || 0; return p;
    }
    return null;
  }
  const R = () => Math.random(), ok = (x, y) => Number.isFinite(x) && Number.isFinite(y);
  const FX = {
    pof(x, y, tur, n) {
      if (!ok(x, y)) return; n = Math.min(OLAY_EN_COK, Math.max(1, n || 8));
      for (let k = 0; k < n; k++) {
        const a = R() * TAU, h = 40 + R() * 90;
        if (tur === 'yaprak') pc('p_yaprak' + (k % 2), x, y, Math.cos(a) * h * 1.4, -60 - R() * 120, 1.4, 160, { sur: 1.5, r: R() * 6, vr: (R() - .5) * 8, s0: 1 + R() * .6, sal: 30 });
        else if (tur === 'saman') pc('p_saman', x, y, Math.cos(a) * h * 1.5, -80 - R() * 140, 1.2, 280, { sur: 1.2, r: R() * 6, vr: (R() - .5) * 14, s0: 1 + R() * .5 });
        else if (tur === 'tuy') pc('p_tuyB', x, y, Math.cos(a) * h, -50 - R() * 80, 1.8, 50, { sur: 2.2, r: R() * 3, vr: (R() - .5) * 2, sal: 40 });
        else if (tur === 'kopuk') pc('p_kopuk', x, y, Math.cos(a) * h * .7, -40 - R() * 60, 1.3, -30, { sur: 1.5, s0: .5 + R() * .4, s1: 1 + R() * .4, sal: 14 });
        else if (tur === 'toprak') pc('p_toprak', x, y, Math.cos(a) * h * 1.6, -120 - R() * 160, .8, 700, { sur: .5, s0: 1 + R() });
        else pc(tur === 'un' || tur === 'hav' ? 'p_puf' : k % 2 ? 'p_krem' : 'p_puf', x, y, Math.cos(a) * h * (tur === 'hav' ? 1.6 : 1), Math.sin(a) * h * .6 - 30, tur === 'un' ? 1.2 : .9, -20, { sur: 2.5, s0: .5 + R() * .4, s1: tur === 'un' ? 2.2 : 1.6 });
      }
    },
    nota(x, y, n) { if (!ok(x, y)) return; const i = ((n | 0) % NOTA.length + NOTA.length) % NOTA.length; pc('p_nota' + i, x, y, (R() - .5) * 40, -70, 1.3, -10, { sur: .6, sal: 16, s0: .7, s1: 1.15 }); for (let k = 0; k < 2; k++) pc('p_yildiz', x + (R() - .5) * 20, y, (R() - .5) * 60, -40 - R() * 40, .7, 0, { s0: .5, s1: .2 }); },
    kalp(x, y) { if (!ok(x, y)) return; pc('p_kalp', x, y, 0, -60, 1.4, -10, { sur: .5, sal: 12, s0: .6, s1: 1.2 }); for (let k = 0; k < 3; k++) pc('p_kalp', x + (R() - .5) * 30, y, (R() - .5) * 80, -50 - R() * 50, 1, -10, { s0: .45, s1: .3, sal: 10 }); },
    yildiz(x, y) { if (!ok(x, y)) return; for (let k = 0; k < 6; k++) { const a = k / 6 * TAU + R() * .5, h = 70 + R() * 70; pc('p_yildiz', x, y, Math.cos(a) * h, Math.sin(a) * h - 30, .9, 40, { sur: 2.5, s0: 1, s1: .3, par: 1 }); } },
    tuy(x, y, renk) { if (!ok(x, y)) return; const kir = typeof renk === 'string' && /^#(e|d|c|f[0-9a-c])/i.test(renk) && !/^#f{2,}/i.test(renk); for (let k = 0; k < 3; k++) pc(kir ? 'p_tuyK' : 'p_tuyB', x, y, (R() - .5) * 90, -40 - R() * 60, 2, 45, { sur: 2.2, r: R() * 3, vr: (R() - .5) * 2, sal: 40 }); },
    damla(x, y) { if (!ok(x, y)) return; for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + (k - 2) * .45; pc('p_damla', x, y, Math.cos(a) * 110, Math.sin(a) * 140, .7, 520, { sur: .2, s0: .9 + R() * .4 }); } pc('p_kopuk', x, y, 0, -10, .5, 0, { s0: .4, s1: 1.6 }); }
  };
  function parcaciklar(tm) {
    const dt = dtK;
    for (const p of PC) {
      if (!p.a) continue;
      p.t += dt; if (p.t >= p.om) { p.a = false; continue; }
      const sur = Math.exp(-p.sur * dt); p.vx *= sur; p.vy = p.vy * sur + p.yer * dt;
      p.x += p.vx * dt + (p.sal ? Math.cos(p.t * 3 + p.faz) * p.sal * dt : 0); p.y += p.vy * dt; p.r += p.vr * dt;
      if (p.x < cam.x - 60 || p.x > cam.x + VW + 60 || p.y < cam.y - 60 || p.y > cam.y + H / S + 60) continue;
      const u = p.t / p.om, s = (p.s0 + (p.s1 - p.s0) * u) * (p.par ? .75 + .35 * Math.sin(p.t * 18 + p.faz) : 1), sp = sprite(p.ad), co = Math.cos(p.r) * s * S, si = Math.sin(p.r) * s * S;
      g.globalAlpha = Math.min(1, (p.om - p.t) / .3, p.t / .06);
      g.setTransform(co, si, -si, co, (p.x - cam.x) * S, (p.y - cam.y) * S); g.drawImage(sp.c, -sp.ox, -sp.oy, sp.w, sp.h);
    }
    g.globalAlpha = 1;
  }

  // ══════════════ küçülme, büyüme, MT16_GECIS ══════════════
  const V = { x: 0, y: 0, w: 0, h: 0, k: 1, px: 0, py: ZY };   // dev dünyanın etkin görüşü (küçülürken pivot çevresinde geniş)
  const KUC = { aktif: !M.atla && !(typeof V16 !== 'undefined' && V16.kucuk === false), t: -99, sn: KUCUL_SN, yag: 0 };
  const BUY = { t: -99, sn: BUYU_SN, yag: 0 };
  const PIVOT = { x: P.x, y: ZY }, GEC = { k: 0, x: X0 };
  let sonNow = 0, dtK = 0, yA = 1;
  function olcek() {
    if (!KUC.aktif) return 1;
    if (KUC.t < -90) return KUCUK_OLCEK;
    const u = (M.zaman - KUC.t) / KUC.sn;
    if (u >= 1) { KUC.aktif = false; return 1; }
    return KUCUK_OLCEK + (1 - KUCUK_OLCEK) * smooth(clamp(u, 0, 1));
  }
  function kucul(sn) { if (!KUC.aktif || KUC.t > -90) return; KUC.t = M.zaman; KUC.sn = Math.max(.3, +sn || KUCUL_SN); PIVOT.x = P.x; PIVOT.y = Math.min(P.y, ZY); KUC.yag = 0; }
  function buyu(sn) {
    if (BUY.t > -90) return;
    BUY.t = M.zaman; BUY.sn = Math.max(.3, +sn || BUYU_SN); BUY.yag = 0;
    const K = BUYU_KAPI, cx = (K.i0 + K.i1) / 2; FX.yildiz(cx, 540); FX.yildiz(cx, 380);
  }
  function gecisYaz() {   // §9: null → normal; {k:0} Feza hâlâ minicik (mutfak 1,25); büyürken k 0 → 1
    const u = BUY.t > -90 ? (M.zaman - BUY.t) / BUY.sn : -1;
    if (u >= 0 && u < 1) { GEC.k = smooth(u); window.MT16_GECIS = GEC; }
    else if (u < 0 && typeof V16 !== 'undefined' && V16.kucuk) { GEC.k = 0; window.MT16_GECIS = GEC; }
    else window.MT16_GECIS = null;
  }
  function yagmurlar() {   // küçülürken ve kapıda büyürken yukarıdan süzülen pırıltılar (her serpmede 3)
    if (KUC.aktif && KUC.t > -90) { KUC.yag -= dtK; if (KUC.yag <= 0) { KUC.yag = .16; for (let k = 0; k < 3; k++) pc('p_yildiz', cam.x + R() * VW, cam.y + 20 + R() * 80, (R() - .5) * 30, 50 + R() * 50, 1.8, 0, { sur: .3, sal: 25, s0: .5 + R() * .5, s1: .2, par: 1 }); } }
    const u = BUY.t > -90 ? (M.zaman - BUY.t) / BUY.sn : 9;
    kapiParla = u < 0 ? 0 : u < KAPI_DOLU_SN / BUY.sn ? smooth(u * BUY.sn / KAPI_DOLU_SN) : Math.max(0, 1 - (u - KAPI_DOLU_SN / BUY.sn) * .9);
    if (u < 1) { BUY.yag -= dtK; if (BUY.yag <= 0) { BUY.yag = .14; for (let k = 0; k < 3; k++) pc('p_altin', BUYU_KAPI.i0 - 200 + R() * 560, cam.y + 30 + R() * 120, (R() - .5) * 30, 60 + R() * 50, 1.7, 0, { sur: .3, sal: 20, s0: .5 + R() * .5, s1: .25, par: 1 }); } }
  }
  function kareBasi() {
    dtK = clamp(now - sonNow, 0, .05); sonNow = now; isSay = 0; gorResim = gorZemin = 0;
    const hk = Math.min(OLCEK_EN_COK, Math.max(.5, Math.ceil(S * 4) / 4)); if (hk > KC + .01) KC = hk;
    if (KUC.aktif && KUC.t < -90) {
      if (P.x > KUCUL_BOLGE) KUC.aktif = false;   // ışınlanma ya da test: küçülme yalnız bahçe kapısında oynar
      else { PIVOT.x = P.x; PIVOT.y = Math.min(P.y, ZY); if (M.zaman > KUCUL_YEDEK) kucul(KUCUL_SN); }
    }
    if (BUY.t < -90 && P.x > BUYU_KAPI.i1 - 50 && typeof V16 !== 'undefined' && V16.kucuk) buyu(BUYU_SN);   // salon çağırmadıysa yedek
    const k = olcek(), eh = H / S; V.k = k; V.px = PIVOT.x; V.py = PIVOT.y;
    if (k !== 1) { V.x = V.px + (cam.x - V.px) / k; V.w = VW / k; V.y = V.py + (cam.y - V.py) / k; V.h = eh / k; } else { V.x = cam.x; V.w = VW; V.y = cam.y; V.h = eh; }
    yA = KUC.aktif ? smooth(clamp((k - KUCUK_OLCEK) / (1 - KUCUK_OLCEK) * 1.5, 0, 1)) : 1;
    kapiSalla = Math.max(0, kapiSalla - dtK * 1.6); zerreHiz = Math.max(0, zerreHiz - dtK * .5); evGoz = Math.max(0, evGoz - dtK * 1.2); dumanEk = Math.max(0, dumanEk - dtK * .4);
    gecisYaz(); yagmurlar();
  }
  function devDonusum() { dunya(); if (V.k !== 1) { g.translate(V.px, V.py); g.scale(V.k, V.k); g.translate(-V.px, -V.py); } }
  function devKirp() { dunya(); g.beginPath(); g.rect(cam.x - 2, cam.y - 2, Math.min(X0, cam.x + VW + 2) - cam.x + 2, H / S + 4); g.clip(); }

  // ══════════════ kare çizimi ══════════════
  function ortaGrupCiz(gi, tm) {
    const G = GRUP[gi], xa = Math.max(G.x0, V.x - 2), xb = Math.min(G.x1, V.x + V.w + 2);
    if (xb <= xa) return;
    const off = ortaOfs(G, V.x), kirp = G.ic || xb < V.x + V.w;
    if (kirp) { g.save(); g.beginPath(); g.rect(xa, V.y - 2, xb - xa, V.h + 4); g.clip(); }
    if (G.ic && V.y < ORTA_Y0) { g.fillStyle = G.tavan; g.fillRect(xa, V.y - 2, xb - xa, ORTA_Y0 - V.y + 4); }
    const i0 = Math.floor((xa - off) / PW), i1 = Math.floor((xb - off) / PW);
    for (let i = i0; i <= i1; i++) { const d = ortaTanim(gi, i); if (!d) continue; const e = al(d); g.drawImage(e.c, off + d.x, d.y, d.w, d.h); gorResim++; }
    if (gi === 2) for (const e of ELEMAN.salon) if (e.tur === 'saat') {   // salon saatinin sarkacı
      const x = off + e.u, a = .28 * Math.sin(tm * 2.6); if (x < xa - 60 || x > xb + 60) continue;
      g.strokeStyle = '#d9a95a'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, 312); g.lineTo(x + Math.sin(a) * 118, 312 + Math.cos(a) * 118); g.stroke(); g.fillStyle = '#e8b65c'; g.beginPath(); g.arc(x + Math.sin(a) * 124, 312 + Math.cos(a) * 124, 13, 0, TAU); g.fill();
    }
    if (kirp) g.restore();
  }
  function devArka(tm) {
    devKirp();
    const dis = V.x < B.kiler, gun = dis ? M.dn16Gun(cam.x + VW / 2) : 0;
    if (dis) { gokCiz(gun); uzakCiz(tm, gun); }
    devDonusum();
    for (let i = 0; i < GRUP.length; i++) ortaGrupCiz(i, tm);
    if (dis) safakOrtu(gun);
  }
  function yapilarCiz(katman, tm) {
    devDonusum();
    for (const d of YAPI) {
      if (d.katman !== katman || d.x + d.w < V.x || d.x > V.x + V.w) continue;
      if (d.ciz) d.ciz(d, tm); else koy(d);
    }
    g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  }
  function zeminCiz() {
    const yb = V.y + V.h + 4;
    if (yb > ZEM_Y1 - 2) { g.fillStyle = zeminRenk(V.x + V.w / 2); g.fillRect(V.x - 2, ZEM_Y1 - 4, V.w + 4, yb - ZEM_Y1 + 6); }
    const i0 = Math.floor(V.x / PW), i1 = Math.floor(Math.min(X0, V.x + V.w) / PW);
    for (let i = i0; i <= i1; i++) { const d = zeminTanim(i); if (d) { koy(d); gorZemin++; } }
  }
  // Feza (ve Babaanne, Bilbo) geçerken eğilen, dokununca yaylanan çimen tutamları (bahçe ve kümes)
  const TUTAM = []; let tutamHazir = false;
  function tutamKur() {
    const r = rnd(4242);
    for (let x = 30; x < B.balkon - 100; x += 50 + r() * 70) { const c = Math.floor(x / T), kuru = x > B.kumes;
      if (topOf(c) < 18 || topOf(c - 1) < 18 || topOf(c + 1) < 18 || (kuru && r() < .55)) continue;
      TUTAM.push({ x, s: .75 + r() * .55, ad: kuru ? 'tutamK' : 'tutam' + ((r() * 3) | 0), b: 0, kv: 0, kk: 0, faz: r() * 6 }); }
    tutamHazir = true;
  }
  const itme = (x, cx, cy) => { if (!(cy > ZY - 30)) return 0; const d = x - cx; return Math.abs(d) < 56 ? Math.sign(d) * .65 * (1 - Math.abs(d) / 56) : 0; };
  function tutamlarCiz(tm) {
    if (!tutamHazir) tutamKur();
    if (V.x > B.balkon) return;
    const E = window.ESLER16, ba = E && E.ba, bi = E && E.bi;
    for (const t of TUTAM) {
      if (t.x < V.x - 50 || t.x > V.x + V.w + 50) continue;
      let h = itme(t.x, P.x, P.y); if (ba) h += itme(t.x, ba.x, ba.y); if (bi) h += itme(t.x, bi.x, bi.y);
      t.b += (clamp(h, -.75, .75) - t.b) * Math.min(1, dtK * 9);
      t.kv += (-t.kk * 60 - t.kv * 5) * dtK; t.kk += t.kv * dtK;
      const sp = sprite(t.ad); g.save(); g.translate(t.x, ZY + 2); g.rotate(t.b + t.kk + .06 * Math.sin(tm * 1.4 + t.faz)); g.scale(t.s, t.s); g.drawImage(sp.c, -sp.ox, -sp.oy, sp.w, sp.h); g.restore();
    }
  }
  function yuzeyleriCiz() {
    if (YUZEY_D.length !== M.yuzeyler.length) yuzeyleriKur();
    dunya();
    for (const d of YUZEY_D) {
      if (d.kendi || d.x + d.w < cam.x || d.x > cam.x + VW) continue;
      let a = yA; if (a < 1) a = Math.max(a, clamp(1 - (Math.max(0, d.x0 - P.x, P.x - d.x1) - 140) / 220, 0, 1));   // küçülürken bile Feza'nın yanındaki basamak görünür
      if (a <= .01) continue;
      const e = al(d); g.globalAlpha = a; g.drawImage(e.c, d.x, d.y, d.w, d.h);
    }
    g.globalAlpha = 1;
  }
  function zerreler(tm) {   // kiler huzmesindeki toz zerreleri ve büyüme kapısında yükselen minik pırıltılar
    dunya();
    const P0 = PENCERE_KILER;
    if (P0.x0 + 700 > cam.x && P0.x0 - 100 < cam.x + VW) { g.fillStyle = '#fff6d8';
      for (let k = 0; k < 12; k++) { const u = (tm * (.05 + zerreHiz * .25) + k * .083) % 1, y = P0.y1 + 10 + u * 390, x = lerp(P0.x0 + 30 + (k % 4) * 45, 13260 + (k % 4) * 110, u) + Math.sin(tm * .6 + k) * 14 * (1 + zerreHiz * 3);
        g.globalAlpha = .7 * Math.sin(Math.PI * u); g.beginPath(); g.arc(x, y, 1.6 + (k % 3) * .6, 0, TAU); g.fill(); } }
    const K = BUYU_KAPI;
    if (K.x1 > cam.x && K.x0 < cam.x + VW) for (let k = 0; k < 8; k++) { const u = (tm * .12 + k * .125) % 1; g.globalAlpha = .8 * Math.sin(Math.PI * u); spriteKoy('p_altin', K.i0 + 20 + ((k * 97) % (K.i1 - K.i0 - 40)), ZY - 40 - u * 420, .35 + (k % 3) * .1); }
    g.globalAlpha = 1;
  }
  const ON_BOLGE = [['on_yaprak', -1e5, B.kumes], ['on_saman', B.kumes, B.balkon], ['on_sardunya', B.balkon, B.kiler], ['zerre', B.kiler, B.salon], ['on_yun', B.salon, B.kapi2]];
  function onPlan(tm) {   // sağ alt köşede bulanık ön plan (≤ %8; zıplama düğmesi solda, Feza ortada kalır)
    g.setTransform(1, 0, 0, 1, 0, 0);
    const h = H * .25, w = h * 1.15;
    for (const [ad, a, b] of ON_BOLGE) {
      const wg = clamp(Math.min(P.x - a, b - P.x) / 260 + .5, 0, 1); if (wg <= 0) continue;
      if (ad === 'zerre') { g.fillStyle = '#fff8e6'; for (let k = 0; k < 7; k++) { const u = (tm * .04 + k / 7) % 1; g.globalAlpha = .45 * wg * Math.sin(Math.PI * u); g.beginPath(); g.arc(W - w * (.1 + .8 * ((k * .37) % 1)) + Math.sin(tm * .5 + k) * 12, H - h * u, (2 + (k % 3)) * H / 820, 0, TAU); g.fill(); } continue; }
      const sp = sprite(ad); g.globalAlpha = .85 * wg; g.drawImage(sp.c, W - w + Math.sin(tm * .6) * w * .015, H - h + Math.sin(tm * .9) * h * .01, w, h);
    }
    g.globalAlpha = 1;
  }

  // Kameranın önündeki sıradaki işi (orta/zemin paneli, yapı, yüzey ya da yakınlaşma sonrası net hâli) karede en çok bir tane hazırlar
  function isit() {
    const ileri = P.f >= 0 ? 1 : -1, vx = cam.x + ileri * VW * .9, vw = VW;
    if (gorResim < EN_COK.resim) for (let gi = 0; gi < GRUP.length; gi++) {
      const G = GRUP[gi], xa = Math.max(G.x0, vx), xb = Math.min(G.x1, vx + vw); if (xb <= xa) continue;
      const off = ortaOfs(G, vx);
      for (let i = Math.floor((xa - off) / PW); i <= Math.floor((xb - off) / PW); i++) { const d = ortaTanim(gi, i); if (d && !hazirMi(d)) { cizOnb(d); return false; } }
    }
    if (gorZemin < EN_COK.zemin) for (let i = Math.floor(vx / PW); i <= Math.floor(Math.min(X0, vx + vw) / PW); i++) { const d = zeminTanim(i); if (d && !hazirMi(d)) { cizOnb(d); return false; } }
    for (let gi = 0; gi < GRUP.length; gi++) { const G = GRUP[gi], xa = Math.max(G.x0, V.x), xb = Math.min(G.x1, V.x + V.w); if (xb <= xa) continue; const off = ortaOfs(G, V.x);
      for (let i = Math.floor((xa - off) / PW); i <= Math.floor((xb - off) / PW); i++) { const d = ortaTanim(gi, i); if (d && ONB.resim.has(d) && !hazirMi(d)) { cizOnb(d); return false; } } }
    for (const d of YAPI) if (d.x + d.w > cam.x - ELEME && d.x < cam.x + VW + ELEME && !hazirMi(d)) { cizOnb(d); return false; }
    for (const d of YUZEY_D) if (!d.kendi && d.x + d.w > cam.x - ELEME && d.x < cam.x + VW + ELEME && !hazirMi(d)) { cizOnb(d); return false; }
    return true;
  }

  // ══════════════ MutfakResim16 sarıcıları (yalnız B16; özgün işlev sonradan değiştirilse de sarılı kalır) ══════════════
  const MR = window.MutfakResim16 || (window.MutfakResim16 = {});
  const OZ = { arka: MR.arka, zemin: MR.zemin, on: MR.on };
  const mutfakGorunur = () => cam.x + VW > X0, devGorunur = () => V.x < X0;
  function arka(tm) {
    try { kareBasi(); } catch (e) { hata('kare', e); }
    if (mutfakGorunur() && typeof OZ.arka === 'function') OZ.arka.call(MR, tm);
    else { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#efe3d3'; g.fillRect(0, 0, W, H); }
    if (devGorunur()) { g.save(); try { devArka(tm); } catch (e) { hata('arka', e); } g.restore(); }
    g.save(); try { yapilarCiz('arka', tm); } catch (e) { hata('yapi', e); } g.restore();
    dunya();
  }
  function zemin(tm) {
    if (mutfakGorunur() && typeof OZ.zemin === 'function') OZ.zemin.call(MR, tm);
    if (devGorunur()) { g.save(); try { devKirp(); devDonusum(); zeminCiz(); tutamlarCiz(tm); } catch (e) { hata('zemin', e); } g.restore(); }
    g.save(); try { yapilarCiz('zemin', tm); yuzeyleriCiz(); } catch (e) { hata('yuzey', e); } g.restore();
    dunya(); M.cizArka(tm);
  }
  function on(tm) {
    if (mutfakGorunur() && typeof OZ.on === 'function') OZ.on.call(MR, tm);
    g.save(); try { yapilarCiz('on', tm); zerreler(tm); } catch (e) { hata('on', e); } g.restore();
    g.save(); try { parcaciklar(tm); } catch (e) { hata('fx', e); } g.restore();
    if (devGorunur()) { g.save(); try { onPlan(tm); } catch (e) { hata('onPlan', e); } g.restore(); }
    if (!isSay) { try { isit(); } catch (e) { hata('isit', e); } }
    dunya(); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  }
  const SARICI = { arka, zemin, on };
  for (const ad of ['arka', 'zemin', 'on']) Object.defineProperty(MR, ad, { configurable: true, enumerable: true, get() { return SARICI[ad]; }, set(f) { if (f !== SARICI[ad]) OZ[ad] = f; } });

  // ══════════════ dokununca (süs tepkisi; ASLA yutmaz) ══════════════
  M.dekor(function (x, y) {
    if (V.k !== 1) return;
    if (x > 40 && x < 320 && y > 100 && y < ZY) { kapiSalla = 1; sfx('tok'); FX.pof(x, y, 'yaprak', 5); OLAY.emit('mt16Dokun', { ad: 'dev_kapi' }); }
    for (const t of TUTAM) if (Math.abs(t.x - x) < 40 && y > ZY - 90 && y < ZY + 20) { t.kv = (x < t.x ? 1 : -1) * 7; }
    if (EV_KUTU.a > .3 && x > EV_KUTU.x0 && x < EV_KUTU.x1 && y > EV_KUTU.y0 && y < EV_KUTU.y1) { evGoz = 1; dumanEk = 1; sfx('ting'); OLAY.emit('mt16Dokun', { ad: 'dev_ev' }); }
    const P0 = PENCERE_KILER; if (x > P0.x0 - 20 && x < P0.x1 + 20 && y > P0.y0 - 20 && y < P0.y1 + 20) { zerreHiz = 1; FX.yildiz(x, y); sfx('ting'); }
    const K = BUYU_KAPI; if (x > K.i0 && x < K.i1 && y > K.tepe && y < ZY) { FX.yildiz(x, y); sfx('ting'); }
  });

  // ══════════════ dışa açılan arayüz (§10.2) ══════════════
  const OZEL = new Map();
  function onbellek(ad, w, h, fn) {   // başka dosyalar için ada göre önbellek tuvali (w×h piksel; fn(c, tuval) çizer)
    let c = OZEL.get(ad); if (c) { OZEL.delete(ad); OZEL.set(ad, c); return c; }
    c = tuval(w, h); try { fn(c.getContext('2d'), c); } catch (e) { hata('onbellek.' + ad, e); }
    OZEL.set(ad, c); if (OZEL.size > OZEL_EN_COK) OZEL.delete(OZEL.keys().next().value);
    return c;
  }
  const SAHTE = { c0: 0, c1: 0, satir: 0, tip: 2, stil: '' };
  function yuzeyCiz(stil, x0, y, x1, kalinlik) {   // hareketli platformlar için: o stilde yüzey (yere inen uzantısız), şu anki dönüşümle
    const f = YUZEY[stil] || YUZEY.genel; g.save(); g.lineJoin = g.lineCap = 'round';
    try { f(g, x0, y, x1, y + (kalinlik || RAF_KALIN), false, SAHTE); } catch (e) { hata('yuzeyCiz', e); }
    g.restore();
  }
  function golge(x, y, w) { if (!(w > 0) || !ok(x, y)) return; const s = sprite('golge'), k = w / 100; g.drawImage(s.c, x - s.ox * k, y - s.oy * k, s.w * k, s.h * k); }
  window.MT16_GECIS = null;
  window.DEV16 = { stil: STIL, onbellek, yuzeyCiz, golge, isit, kucul, buyu,
    get olcek() { return olcek(); }, get pivot() { return PIVOT; }, fx: FX };
})();
