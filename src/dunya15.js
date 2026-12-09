/* dunya15.js — Babaannemin Yün Ülkesi: gök, paralaks yumak tepeleri, yün çim zemin, ip dere, parlak ip yolu ve dünya nesneleri.
   Her şey kodla çizilir. Gradyanlar ve pahalı şekiller yalnız bir kez önbellek tuvallerine çizilir; karede gradyan kurulmaz,
   shadowBlur/filter/getImageData yok, ekran dışı çizilmez. Yalnız BOLUM_NO === 15 iken iş yapar.
   NOT: oyun.js 2–14 dışındaki bölümler için Bölüm 1'in çizim adlarını (drawBackground, drawWorld …) çağırır. oyun.js'e dokunmamak için
   bu dosya YALNIZ Bölüm 15 açıkken o adlara kendi çizimlerini bağlar (Bölüm 1'in dosyası değişmez; öteki rüyalarda hiçbir şey olmaz). */
'use strict';
(function () {
  if (typeof BOLUM_NO === 'undefined' || BOLUM_NO !== 15) return;

  const TAU = Math.PI * 2, ZEMIN = 720;
  // Sıcak pastel palet: lavanta, nane, somon, hardal (açık / orta / gölge)
  const RENK = [
    ['#e6dcf5', '#c4b0e2', '#9a84c4'],
    ['#d4f0e2', '#a3d9c0', '#74b39a'],
    ['#ffd9cc', '#f4a995', '#d27f6c'],
    ['#fbebb8', '#e9c56a', '#c39a3f']
  ];
  const DUGME = ['#f47c7c', '#6fb6e8', '#f2c14e', '#8fd18a', '#c896e6', '#ff9f6b'];
  const ON = Object.create(null);   // önbellek tuvalleri
  const hash = n => { const q = Math.sin(n * 127.1 + 311.7) * 43758.5453; return q - Math.floor(q); };
  function tuval(w, h) { const c = document.createElement('canvas'); c.width = Math.ceil(w); c.height = Math.ceil(h); return c; }
  function elips(c, x, y, rx, ry, col) { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, Math.max(.01, rx), Math.max(.01, ry), 0, 0, TAU); c.fill(); }
  function rgba(h, a) { return 'rgba(' + parseInt(h.slice(1, 3), 16) + ',' + parseInt(h.slice(3, 5), 16) + ',' + parseInt(h.slice(5, 7), 16) + ',' + a + ')'; }

  // ── Önbellek çizimleri ──
  // Gök: krem → şeftali (dikey şerit; ekrana gerilir)
  const GOK = [
    ['#fff6e4', '#ffe7cf', '#ffd3b5', '#ffc9a8'],   // 0 öğleden sonra: krem → şeftali
    ['#ffe9c2', '#ffd59a', '#ffbf86', '#ffad7e'],   // 1 altın saat
    ['#b9a3d9', '#f2a7b8', '#ffb38a', '#ffcf8f'],   // 2 gün batımı
    ['#1d2152', '#2c3270', '#4a4787', '#6b5a96']    // 3 yıldızlı gece
  ];
  function gokCiz(k) {
    const im = tuval(4, 512), c = im.getContext('2d'), q = c.createLinearGradient(0, 0, 0, 512), p = GOK[k];
    q.addColorStop(0, p[0]); q.addColorStop(.45, p[1]); q.addColorStop(.8, p[2]); q.addColorStop(1, p[3]);
    c.fillStyle = q; c.fillRect(0, 0, 4, 512); return im;
  }
  function yildizCiz() {   // gece yıldızları (tek önbellek)
    const im = tuval(1024, 512), c = im.getContext('2d');
    for (let j = 0; j < 120; j++) { const r = .8 + hash(j * 5) * 1.8; elips(c, hash(j * 3) * 1024, hash(j * 7) * hash(j * 11) * 512, r, r, 'rgba(255,248,220,' + (.4 + hash(j) * .6) + ')'); }
    for (let j = 0; j < 8; j++) { const x = hash(j * 23) * 1024, y = hash(j * 29) * 260; elips(c, x, y, 3, 3, '#fffbe8'); c.fillStyle = 'rgba(255,245,200,.25)'; c.beginPath(); c.arc(x, y, 9, 0, TAU); c.fill(); }
    return im;
  }
  // Güneşin yumuşak ışığı
  function isikCiz() {
    const im = tuval(512, 512), c = im.getContext('2d'), q = c.createRadialGradient(256, 256, 0, 256, 256, 256);
    q.addColorStop(0, 'rgba(255,250,225,.95)'); q.addColorStop(.12, 'rgba(255,244,210,.8)'); q.addColorStop(.4, 'rgba(255,226,190,.25)'); q.addColorStop(1, 'rgba(255,220,190,0)');
    c.fillStyle = q; c.fillRect(0, 0, 512, 512); return im;
  }
  // Pamuk bulut: üst üste yumuşak toplar, altı şeftali gölgeli
  function bulutCiz(k) {
    const im = tuval(420, 180), c = im.getContext('2d'), n = 6 + k;
    const top = [];
    for (let j = 0; j < n; j++) { const u = j / (n - 1); top.push([60 + u * 300, 112 - Math.sin(u * Math.PI) * (40 + hash(k * 9 + j) * 22), 34 + Math.sin(u * Math.PI) * 30 + hash(k + j * 3) * 12]); }
    for (const [x, y, r] of top) elips(c, x, y + 10, r, r * .9, 'rgba(244,190,170,.5)');
    for (const [x, y, r] of top) {
      const q = c.createRadialGradient(x - r * .3, y - r * .45, r * .1, x, y, r);
      q.addColorStop(0, '#ffffff'); q.addColorStop(.7, '#fff6ee'); q.addColorStop(1, '#fde3d6');
      c.fillStyle = q; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
    }
    return im;
  }
  // Tek dev yün yumağı (hacimli top + birkaç yumuşak sarım çizgisi)
  function yumakTop(c, x, y, r, p, sarim, tohum) {
    const q = c.createRadialGradient(x - r * .38, y - r * .42, r * .08, x, y, r);
    q.addColorStop(0, p[0]); q.addColorStop(.55, p[1]); q.addColorStop(1, p[2]);
    c.fillStyle = q; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
    c.save(); c.beginPath(); c.arc(x, y, r * .985, 0, TAU); c.clip();
    c.lineCap = 'round';
    for (let j = 0; j < sarim; j++) {   // sarım çizgileri: yalnız birkaç tane, ince ve yumuşak
      const a = -1.1 + hash(tohum + j) * 2.2, ry = r * (.35 + hash(tohum * 3 + j) * .55);
      c.strokeStyle = rgba(p[2], .5); c.lineWidth = Math.max(3, r * .05);
      c.beginPath(); c.ellipse(x, y, r * 1.02, ry, a, Math.PI * .05, Math.PI * .95); c.stroke();
      c.strokeStyle = rgba(karis(p[0], '#ffffff', .4), .7); c.lineWidth = Math.max(2, r * .03);
      c.beginPath(); c.ellipse(x, y - r * .03, r * 1.0, ry, a, Math.PI * .1, Math.PI * .8); c.stroke();
    }
    // küre gölgesi: alt-sağda yumuşak koyulaşma (hacim), üst-solda ışık
    const gg = c.createRadialGradient(x - r * .35, y - r * .4, r * .3, x - r * .1, y - r * .1, r * 1.35);
    gg.addColorStop(0, 'rgba(0,0,0,0)'); gg.addColorStop(.6, 'rgba(0,0,0,0)'); gg.addColorStop(1, rgba(karis(p[2], '#3a2a4a', .5), .5));
    c.fillStyle = gg; c.fillRect(x - r, y - r, r * 2, r * 2);
    const ig = c.createRadialGradient(x - r * .4, y - r * .45, 0, x - r * .4, y - r * .45, r * .7);
    ig.addColorStop(0, 'rgba(255,255,255,.28)'); ig.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = ig; c.fillRect(x - r, y - r, r * 2, r * 2);
    c.restore();
    // üst ışıltı
    elips(c, x - r * .3, y - r * .55, r * .22, r * .1, 'rgba(255,255,255,.12)');
  }
  // Paralaks katmanı: yan yana dev yumak tepeler (tekrarlanan şerit). k=0 en uzak.
  const KAT = [
    {f: .12, w: 2600, h: 520, alt: 0, sol: .7, kalk: 230, dolgu: 90},
    {f: .25, w: 2400, h: 520, alt: 0, sol: .54, kalk: 175, dolgu: 80},
    {f: .42, w: 2200, h: 320, alt: 0, sol: .36, kalk: 115, dolgu: 70},
    {f: .62, w: 2000, h: 230, alt: 0, sol: .18, kalk: 55, dolgu: 58}
  ];
  // Gün aşaması tonları (önbelleğe bir kez işlenir; karede örtü dikdörtgeni yok → bant görünmez)
  const TON = [null, ['#ffb070', .2], ['#c0689a', .3], ['#232c68', .52]], ZTON = [null, ['#ffb070', .12], ['#b0689a', .22], ['#26306c', .42]];
  function tonla(c, w, h, t, ek) { if (!t) return; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-atop'; c.globalAlpha = Math.min(1, t[1] * (ek || 1)); c.fillStyle = t[0]; c.fillRect(0, 0, w, h); c.restore(); }
  function katmanCiz(k, a) {
    const L = KAT[k], im = tuval(L.w / 2, L.h / 2), c = im.getContext('2d'); c.scale(.5, .5);
    const n = [5, 5, 6, 6][k], sis = '#ffe8d6';
    for (let j = 0; j < n; j++) {
      const p = RENK[(j + k * 2) % 4], r = [150, 125, 100, 80][k] * (.8 + hash(k * 31 + j) * .4);
      const x = (j + .5) / n * L.w + (hash(k * 7 + j) - .5) * 120, y = L.h - L.kalk + r * (.15 + hash(j * 5 + k) * .25);
      const pm = p.map(h => karis(h, sis, L.sol));   // uzak katmanlar soluk (hava perspektifi)
      yumakTop(c, x, y, r, pm, 5, k * 50 + j);
      if (L.w - x < r) yumakTop(c, x - L.w, y, r, pm, 5, k * 50 + j);   // dikişsiz tekrar
      if (x < r) yumakTop(c, x + L.w, y, r, pm, 5, k * 50 + j);
    }
    // taban: alt kenar boyunca birbirine değen daha küçük yumaklar (düz sis bandı yok; alt kenar zeminin altında kalır)
    const nd = Math.ceil(L.w / (L.dolgu * 1.35));
    for (let j = 0; j < nd; j++) {
      const r = L.dolgu * (.85 + hash(k * 91 + j) * .3), x = (j + .5) * L.w / nd, y = L.h - r * .45, pm = RENK[(j * 3 + k + 1) % 4].map(h => karis(h, sis, L.sol + .05));
      yumakTop(c, x, y, r, pm, 2, k * 300 + j);
      if (x < r) yumakTop(c, x + L.w, y, r, pm, 2, k * 300 + j);
      if (L.w - x < r) yumakTop(c, x - L.w, y, r, pm, 2, k * 300 + j);
    }
    // İmza öğe: en uzak ikinci katmanda iki dev örgü şişi saplanmış yumak
    if (k === 1) {
      const x = L.w * .62, r = 160, y = L.h - L.kalk + r * .2, p = RENK[2].map(h => karis(h, sis, L.sol));
      sisCiz(c, x - 40, y - r * .5, -0.45, 190, karis('#d9a46a', sis, L.sol));
      sisCiz(c, x + 30, y - r * .45, 0.38, 180, karis('#c9a0d8', sis, L.sol));
      yumakTop(c, x, y, r, p, 4, 999);
      c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip();
      sisCiz(c, x - 40, y - r * .5, -0.45, 190, karis('#d9a46a', sis, L.sol), true); c.restore();
    }
    tonla(c, im.width, im.height, TON[a], 1.2 - k * .15);
    return im;
  }
  function sisCiz(c, x, y, a, boy, col, yalnizUc) {   // örgü şişi (ucu topuzlu)
    c.save(); c.translate(x, y); c.rotate(a); c.lineCap = 'round';
    if (!yalnizUc) { c.strokeStyle = col; c.lineWidth = 16; c.beginPath(); c.moveTo(0, 60); c.lineTo(0, -boy); c.stroke();
      c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 5; c.beginPath(); c.moveTo(-3, 40); c.lineTo(-3, -boy + 10); c.stroke();
      elips(c, 0, -boy - 10, 22, 22, col); elips(c, -6, -boy - 16, 8, 6, 'rgba(255,255,255,.4)'); }
    c.restore();
  }
  function karis(a, b, u) { let h = '#'; for (let j = 1; j < 7; j += 2) { const x = parseInt(a.slice(j, j + 2), 16), y = parseInt(b.slice(j, j + 2), 16); h += Math.round(x + (y - x) * u).toString(16).padStart(2, '0'); } return h; }

  // Yün çim zemini: kenar kabarık, altı birkaç sıra gevşek örgü içinde kaybolur.
  const KARO = 400;
  function zeminCiz(a) {
    const im = tuval(KARO, 360), c = im.getContext('2d'), U = 40;   // U: ilmeklerin başladığı y (zemin çizgisi)
    const q = c.createLinearGradient(0, U, 0, 360);
    q.addColorStop(0, '#8fcf9f'); q.addColorStop(.25, '#76b98d'); q.addColorStop(1, '#4f8f72');
    c.fillStyle = q; c.fillRect(0, U + 8, KARO, 360);
    // gövdede birkaç büyük, çok soluk yumuşak tümsek (hacim; desen değil)
    for (let j = 0; j < 5; j++) elips(c, hash(j * 4) * KARO, U + 90 + hash(j) * 160, 90, 40, 'rgba(255,255,255,.05)');
    // Alttaki iki ip V şeklinde birbirini sarar. Yürüme çizgisi üstte açık kalır.
    c.lineCap = 'round';
    for (let row = 0; row < 4; row++) {
      const y = U + 35 + row * 15, fade = 1-row*.18;
      for (let stitch = -1; stitch <= 16; stitch++) {
        const x = stitch*25+(row%2)*12.5;
        c.lineWidth = 2.4; c.strokeStyle = 'rgba(40,99,82,' + (.19*fade) + ')';
        c.beginPath(); c.moveTo(x-7,y-3); c.quadraticCurveTo(x-2,y-1,x,y+6);
        c.quadraticCurveTo(x+3,y-1,x+8,y-4); c.stroke();
        c.lineWidth = 1.2; c.strokeStyle = 'rgba(230,246,211,' + (.31*fade) + ')';
        c.beginPath(); c.moveTo(x-7,y-4); c.quadraticCurveTo(x-3,y-2,x-1,y+2); c.stroke();
      }
    }
    // üst kenar: iri tombul ilmekler (iki sıra, kaydırmalı)
    const n = 10, adim = KARO / n;
    for (let sira = 1; sira >= 0; sira--) {
      for (let j = -1; j <= n; j++) {
        const x = j * adim + (sira ? adim / 2 : 0), y = U + (sira ? 16 : 0), r = sira ? 24 : 23;
        const g = c.createRadialGradient(x - r * .35, y - r * .5, 2, x, y, r * 1.1);
        g.addColorStop(0, sira ? '#b9e8c4' : '#d2f5d6'); g.addColorStop(.6, sira ? '#86c89a' : '#9fdcae'); g.addColorStop(1, sira ? '#5d9f79' : '#6fb287');
        c.fillStyle = g; c.beginPath(); c.ellipse(x, y, r, r * .92, 0, Math.PI, TAU); c.ellipse(x, y, r, r * .55, 0, 0, Math.PI); c.fill();
        // ilmeğin içindeki tek yumuşak kıvrım (iplik hissi)
        c.strokeStyle = 'rgba(70,130,95,.35)'; c.lineWidth = 3; c.lineCap = 'round';
        c.beginPath(); c.arc(x, y + 4, r * .52, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
      }
    }
    tonla(c, KARO, 360, ZTON[a || 0]);
    return im;
  }
  // Ponpon (iri, tüylü top): kenarı tüy tüy, ortası hacimli
  function ponponCiz(k, r) {
    const im = tuval(r * 2 + 24, r * 2 + 24), c = im.getContext('2d'), m = r + 12, p = RENK[k];
    for (let j = 0; j < 90; j++) {   // kenar tüyleri
      const a = j / 90 * TAU + hash(j + k * 100) * .1, l = r * (.92 + hash(j * 3 + k) * .14);
      c.strokeStyle = j % 3 ? p[1] : p[2]; c.lineWidth = 4; c.lineCap = 'round';
      c.beginPath(); c.moveTo(m + Math.cos(a) * r * .6, m + Math.sin(a) * r * .6); c.lineTo(m + Math.cos(a) * l, m + Math.sin(a) * l); c.stroke();
    }
    const q = c.createRadialGradient(m - r * .35, m - r * .4, r * .1, m, m, r * .95);
    q.addColorStop(0, karis(p[0], '#ffffff', .4)); q.addColorStop(.6, p[1]); q.addColorStop(1, p[2]);
    c.fillStyle = q; c.beginPath(); c.arc(m, m, r * .9, 0, TAU); c.fill();
    for (let j = 0; j < 40; j++) {   // yüzeyde kısa yumuşak tüy kıvrımları (az)
      const a = hash(j * 7 + k) * TAU, d = Math.sqrt(hash(j * 11 + k)) * r * .75, x = m + Math.cos(a) * d, y = m + Math.sin(a) * d;
      c.strokeStyle = y < m ? 'rgba(255,255,255,.35)' : rgba(p[2], .35); c.lineWidth = 2.5;
      c.beginPath(); c.arc(x, y, 6, a, a + 1.6); c.stroke();
    }
    return im;
  }
  // Düğme (iki/dört delikli, kenarı kabarık)
  function dugmeCiz(k, delik) {
    const R = 62, im = tuval(R * 2 + 8, R * 2 + 8), c = im.getContext('2d'), m = R + 4, col = DUGME[k];
    elips(c, m, m, R, R, karis(col, '#5a3a3a', .3));
    const q = c.createRadialGradient(m - R * .3, m - R * .35, 4, m, m, R);
    q.addColorStop(0, karis(col, '#ffffff', .45)); q.addColorStop(.7, col); q.addColorStop(1, karis(col, '#000000', .12));
    c.fillStyle = q; c.beginPath(); c.arc(m, m, R * .94, 0, TAU); c.fill();
    c.strokeStyle = rgba(karis(col, '#000000', .2), .5); c.lineWidth = 4; c.beginPath(); c.arc(m, m, R * .72, 0, TAU); c.stroke();
    const d = delik === 4 ? [[-1, -1], [1, -1], [-1, 1], [1, 1]] : [[-1, 0], [1, 0]];
    for (const [a, b] of d) { elips(c, m + a * 15, m + b * 15, 8.5, 8.5, karis(col, '#3a2020', .55)); elips(c, m + a * 15 - 1.5, m + b * 15 - 2.5, 3.5, 2.5, 'rgba(255,255,255,.35)'); }
    elips(c, m - R * .38, m - R * .45, R * .3, R * .14, 'rgba(255,255,255,.4)');
    return im;
  }
  function al(ad, f) { return ON[ad] || (ON[ad] = f()); }
  // Gün ilerleyişi (sütuna göre): 0 öğleden sonra (durak 1–4) … .33 altın saat (5–7) … .66 gün batımı (8–9) … 1 yıldızlı gece (10). Geçişler ~40 sütunda yumuşak.
  const GUN_SINIR = [[720, 0, .33], [1280, .33, .66], [1580, .66, .8], [1740, .8, .92], [1900, .92, 1]];   // balon yolculuğunda turuncudan mora, ilk yıldızlar
  function dn15Gun(x) {
    const c = (Number.isFinite(x) ? x : (typeof P !== 'undefined' ? P.x : 0)) / T;
    let v = 0;
    for (const [s, a, b] of GUN_SINIR) { const u = Math.max(0, Math.min(1, (c - (s - 40)) / 80)); if (u > 0) v = a + (b - a) * u * u * (3 - 2 * u); }
    return v;
  }
  window.dn15Gun = dn15Gun;

  // ── Kare çizimleri (oyun.js'in Bölüm 1 adlarına bağlanır) ──
  const BULUT_R = Array.from({length: 5}, () => ({x: 0, y: 0, w: 0, h: 0})), BULUT_POF = [0, 0, 0, 0, 0];
  // bulut pofurdayınca salınan tüyler (ekran koordinatı, sabit havuz)
  const PUF = Array.from({length: 12}, () => ({aktif: false, x: 0, y: 0, vx: 0, vy: 0, r: 6, t: 0}));
  let saat = 0, sonT = null, bulutKay = 0, yumakX = 256 * 40;   // yumakX: ana yumağın yeri (ip onun ARKASINDA kalır)
  function zaman(tm) { const t = Number.isFinite(tm) ? tm : 0, dt = sonT === null ? 0 : Math.min(.1, Math.max(0, t - sonT)); sonT = t; saat += dt; return dt; }

  // Isıtma kuyruğu: oyun.js B15 için ısıtma çağırmadığından, öteki gün aşamalarının önbellekleri karede EN ÇOK BİR tane,
  // rüyanın ilk saniyesinden sonra hazırlanır (akşama gelince tek karede çok iş birikip takılmasın).
  const ISIT = [];
  for (let a = 0; a < 4; a++) { ISIT.push(['zemin' + a, () => zeminCiz(a)]); for (let k = 0; k < 4; k++) ISIT.push(['kat' + k + '_' + a, () => katmanCiz(k, a)]); ISIT.push(['gok' + a, () => gokCiz(a)]); }
  ISIT.push(['yildiz', yildizCiz]); for (let j = 0; j < 3; j++) ISIT.push(['bulut' + j, () => bulutCiz(j)]);
  function isit() { if (saat < 1.2) return; while (ISIT.length && ON[ISIT[0][0]]) ISIT.shift(); if (ISIT.length) { const [k, f] = ISIT.shift(); ON[k] = f(); } }
  window.dn15Isit = () => { isit(); return !ISIT.length; };
  // Kamera payı (oyun.js'e dokunmadan): Feza SOLA bakıp/yürürken ekranda daha SAĞA (~%60) alınır ki solundaki Babaanne/Bilbo
  // zıplama düğmesinin sağında kalsın; sağa giderken motorun kadrajı (%44–49) aynen. stepCam'den ÖNCE (k15Esler.guncelle) geri alınır,
  // stepCam'den SONRA (arkaPlan başı) uygulanır → motorun yumuşatması bozulmaz, ani kayma yok (kamL yumuşak 0..1).
  let kamL = 0, kamEk = 0;
  function kamGeriAl(dt) {
    if (kamEk) { cam.x -= kamEk; kamEk = 0; }
    let sola = !P.ucus && (P.vx < -20 || (Math.abs(P.vx) <= 20 && P.f === -1)) ? 1 : 0;
    if (typeof V15 !== 'undefined' && V15 && V15.kamSag > 0) sola = Math.max(sola, Math.min(1, +V15.kamSag || 0));   // YELEK örerken: sola bakar gibi
    if (dt > 0) kamL += (sola - kamL) * (1 - Math.exp(-dt * 1.6));
  }
  function kamUygula() {
    if (kamEk || P.ucus || window.dn15KamKapali) return;
    const lo = -40, hi = COLS * T - VW, sagO = P.x > 1462 * T && P.x < 1500 * T ? .48 : .535, oran = window.dn15KamEski ? .60 : sagO + (.60 - sagO) * kamL;   // sağa %53,5 (balona binişte eski pay: sepet ekranda), sola %60
    const ek = Math.min(0, (P.x - oran * VW) - cam.x) * (window.dn15KamEski ? kamL : 1);   // yalnız Feza bu oranın solundaysa
    const hedef = Math.max(lo, Math.min(hi, cam.x + ek));
    kamEk = hedef - cam.x; cam.x = hedef;
  }
  window.dn15Kam = () => ({ kamL, kamEk });
  // Üç uzak plan maketi: ev, iplik çarkı ve şal avlusu. Alt sırtların
  // arkasında durur, gerçek düğmeleri ve karakterleri örtemezler.
  const KUMAS_YER = [
    {s:12,t:'ev',b:1.04},{s:155,t:'cark',b:.70},{s:352,t:'sal',b:.78},
    {s:455,t:'cark',b:.94},{s:578,t:'sal',b:.72},{s:785,t:'ev',b:.70},
    {s:1007,t:'sal',b:1.14},{s:1225,t:'cark',b:.70},{s:1525,t:'sal',b:.8},
    {s:1924,t:'ev',b:.94}
  ];
  function dikiş(c,x,y,X,Y,renk,boy) {
    c.strokeStyle=renk;c.lineWidth=boy;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke();
  }
  function kumasTabani(c) {
    const renk=c.createLinearGradient(0,-9,0,75);renk.addColorStop(0,'#a9c6ab');renk.addColorStop(1,'#83ae9c');
    c.fillStyle=renk;c.beginPath();c.moveTo(-124,91);c.bezierCurveTo(-112,40,-71,-12,-9,-7);
    c.bezierCurveTo(50,-12,98,18,124,91);c.closePath();c.fill();
    c.strokeStyle='#c3d5b6';c.lineWidth=1.6;c.beginPath();c.moveTo(-79,20);c.quadraticCurveTo(-13,-20,70,12);c.stroke();
    for(let i=0;i<12;i++){
      const x=-90+i*16,y=13+x*x*.0012+Math.sin(i)*3;
      dikiş(c,x,y,x+3,y-2,'#dae1bf',1.3);
    }
  }
  function evResmi(c) {
    // Ceviz kabuğu renginde kapı, çapraz eklenmiş keçe çatı ve yorgan cam.
    c.lineJoin='round';
    c.fillStyle='#927b84';c.fillRect(27,-121,13,31);c.fillStyle='#c39b95';c.fillRect(24,-125,19,7);
    const duvar=c.createLinearGradient(-53,-74,54,1);duvar.addColorStop(0,'#fff0cf');duvar.addColorStop(.55,'#edc8b2');duvar.addColorStop(1,'#c79e98');
    c.fillStyle=duvar;c.beginPath();c.moveTo(-58,-58);c.quadraticCurveTo(-57,-66,-44,-72);
    c.lineTo(49,-72);c.quadraticCurveTo(57,-66,59,-61);c.lineTo(56,-4);c.lineTo(-57,-4);c.closePath();c.fill();
    const roof=c.createLinearGradient(-10,-119,12,-56);roof.addColorStop(0,'#cf95a1');roof.addColorStop(.53,'#b37c91');roof.addColorStop(1,'#966c86');
    c.beginPath();c.moveTo(-70,-58);c.quadraticCurveTo(-32,-84,-6,-117);c.quadraticCurveTo(6,-123,15,-111);
    c.quadraticCurveTo(46,-78,72,-62);c.quadraticCurveTo(45,-55,3,-59);c.quadraticCurveTo(-35,-54,-70,-58);c.closePath();c.fillStyle=roof;c.fill();
    c.save();c.clip();
    for(let i=-3;i<4;i++){
      const x=i*24;dikiş(c,x-42,-117,x+26,-53,'#c99ba2',6);
      c.setLineDash([3.2,4.4]);dikiş(c,x-42,-117,x+26,-53,'#e0bbb6',1.15);c.setLineDash([]);
      dikiş(c,x+37,-117,x-35,-53,'rgba(104,76,110,.24)',1.4);
    }
    c.restore();
    c.fillStyle='#9b786f';c.beginPath();c.moveTo(-13,-4);c.lineTo(-13,-30);c.bezierCurveTo(-12,-48,10,-48,12,-30);c.lineTo(12,-4);c.fill();
    c.strokeStyle='#dcb49a';c.lineWidth=1.3;c.stroke();elips(c,6,-20,2,2,'#f8d69d');
    for(const x of [-37,35]){
      elips(c,x,-37,9.6,11,'#a1787b');elips(c,x,-38,7.3,8.6,'#ffe7ac');
      dikiş(c,x-6,-38,x+6,-38,'#b48b83',1.5);dikiş(c,x,-46,x,-30,'#b48b83',1.4);
      dikiş(c,x-13,-25,x+13,-25,'#ad867a',3);
    }
    for(let i=0;i<5;i++) {const x=-52+i*4; dikiş(c,x,-6,x+1,-12-i%3*3,'#82a18c',1.3);elips(c,x+1,-12-i%3*3,2.3,2.2,i%2?'#e9b5a1':'#b7a0c3');}
  }
  function carkGövde(c) {
    c.fillStyle='#c0a79a';c.beginPath();c.moveTo(-50,-4);c.lineTo(-43,-73);
    c.quadraticCurveTo(-21,-96,0,-74);c.lineTo(10,-4);c.closePath();c.fill();
    c.fillStyle='#879b9b';c.beginPath();c.moveTo(-54,-68);c.lineTo(-26,-101);c.quadraticCurveTo(-5,-88,9,-70);c.quadraticCurveTo(-21,-62,-54,-68);c.fill();
    for(let j=0;j<3;j++){c.strokeStyle='#adc2b9';c.lineWidth=1.4;c.beginPath();c.moveTo(-44+j*12,-71);c.lineTo(-28+j*3,-93);c.stroke();}
    c.fillStyle='#9f827d';c.fillRect(-29,-42,11,22);c.fillStyle='#ead5a7';c.fillRect(-26,-39,5,11);
    for(const x of [18,48]){dikiş(c,x,-2,33,-58,'#9a7a75',5);dikiş(c,x+2,-2,34,-56,'#ceb09b',1.7);}
  }
  function salDirek(c) {
    for(const x of [-73,76]) {
      dikiş(c,x,-4,x+2,-89,'#9d807b',5.4);dikiş(c,x+1,-5,x+3,-89,'#d7b399',1.5);
      elips(c,x+2,-91,4.3,4.3,'#a98588');elips(c,x+1,-92,2,1.6,'#e1beae');
    }
    c.strokeStyle='#a58b94';c.lineWidth=1.6;c.beginPath();c.moveTo(-72,-84);c.quadraticCurveTo(0,-54,77,-84);c.stroke();
    c.fillStyle='#ae837f';c.beginPath();c.moveTo(-59,-14);c.quadraticCurveTo(-50,-25,-36,-15);c.lineTo(-38,-4);c.lineTo(-57,-4);c.fill();
    elips(c,-48,-15,11,3.2,'#d4a297');
  }
  function maket(t) {
    const im=tuval(336,324),c=im.getContext('2d');c.scale(1.35,1.35);c.translate(124,146);
    kumasTabani(c);
    if(t==='ev')evResmi(c);else if(t==='cark')carkGövde(c);else salDirek(c);
    return im;
  }
  function carkKanadi(tm) {
    g.save();g.translate(33,-51);g.rotate(tm*.29);
    const ip=['#c48d95','#d1ad78','#9db3a5','#ac9db9'];
    for(let j=0;j<8;j++) {
      const col=ip[j%4];dikiş(g,0,0,0,-31,'#947e82',1.7);
      g.fillStyle=col;g.beginPath();g.moveTo(0,-14);g.quadraticCurveTo(9,-19,13,-29);g.lineTo(6,-33);g.quadraticCurveTo(2,-21,0,-14);g.fill();
      dikiş(g,3,-19,8,-28,'#eed3b6',.8);g.rotate(TAU/8);
    }
    g.strokeStyle='#ab928d';g.lineWidth=2;g.beginPath();g.arc(0,0,31,0,TAU);g.stroke();
    elips(g,0,0,5,5,'#c9a08d');elips(g,-1,-1,2.1,2.1,'#efd5b4');g.restore();
  }
  function salKumaslari(tm) {
    const renk=['#b48aa2','#91ae9c','#cf9c83'];
    for(let i=0;i<3;i++){
      const x=-54+i*40,top=-69-(i===1?0:4),w=25+(i%2)*4,h=32+7*(i%2),s=Math.sin(tm*1.55+i*.72)*2.4;
      g.fillStyle=renk[i];g.beginPath();g.moveTo(x,top);g.quadraticCurveTo(x+w/2,top+1,x+w,top);
      g.quadraticCurveTo(x+w-3,top+h*.5,x+w+s,top+h);g.quadraticCurveTo(x+w/2+s,top+h+3,x+s,top+h);g.closePath();g.fill();
      for(let j=0;j<4;j++){const xx=x+3+s+j*(w-5)/3;dikiş(g,xx,top+h,xx+s*.28,top+h+4,'#d9bea7',1.2);}
      g.strokeStyle='#eed7ba';g.lineWidth=1.2;g.beginPath();g.moveTo(x+4+s*.6,top+h*.56);
      for(let j=1;j<=4;j++){g.lineTo(x+4+s*.6+(w-8)*j/4,top+h*.56+(j%2?-4:0));} g.stroke();
      dikiş(g,x+2,top-2,x+2,top+3,'#ad8578',1.75);dikiş(g,x+w-2,top-2,x+w-2,top+3,'#ad8578',1.75);
    }
  }
  function kumasManzarasi(tm,zy) {
    const view=W/S,mid=cam.x+view*.5;
    for(const l of KUMAS_YER) {
      const x=view*.5+((l.s+.5)*T-mid)*.62;
      if(x < -150*l.b || x > view+150*l.b)continue;
      g.save();g.translate(x*S,zy-58*S);g.scale(S*l.b,S*l.b);
      g.globalAlpha=.91;
      g.drawImage(al('maket_'+l.t,()=>maket(l.t)),-124,-146,336/1.35,324/1.35);
      if(l.t==='cark')carkKanadi(tm);
      else if(l.t==='sal')salKumaslari(tm);
      else {
        for(let j=0;j<4;j++){
          const u=(tm*.19+j/4)%1,x=33+u*21+Math.sin(u*7)*5,y=-131-u*40;
          g.globalAlpha=Math.sin(Math.PI*u)*.6;g.strokeStyle='#fff3e3';g.lineWidth=1.8;
          g.beginPath();g.ellipse(x,y,4+u*7,3+u*4,-.3,.5,TAU-.2);g.stroke();
        }
      }
      g.restore();
    }
  }
  function arkaPlan(tm) {
    kamUygula();
    const dt = zaman(tm);
    isit();
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    const gun = dn15Gun(cam.x + W / S / 2), gk = Math.min(2, Math.floor(gun * 3)), gu = gun * 3 - gk;
    g.drawImage(al('gok' + gk, () => gokCiz(gk)), 0, 0, W, H);
    if (gu > .001) { g.globalAlpha = gu; g.drawImage(al('gok' + (gk + 1), () => gokCiz(gk + 1)), 0, 0, W, H); g.globalAlpha = 1; }
    const zy = (ZEMIN - cam.y) * S;   // zemin çizgisinin ekran y'si
    if (gun > .7) { g.globalAlpha = (gun - .7) / .3; const yi = al('yildiz', yildizCiz), yw = 1024 * S; let yx = -((cam.x * .03 * S) % yw); for (; yx < W; yx += yw) g.drawImage(yi, yx, 0, yw, 512 * S); g.globalAlpha = 1; }
    // güneş ışığı (sağ üstte, kamerayla çok az kayar)
    const gr = 340 * S; g.globalAlpha = 1 - Math.max(0, gun - .6) * 1.6; if (g.globalAlpha > 0) g.drawImage(al('isik', isikCiz), W * .74 - gr - cam.x * .02 * S % 40, zy - 620 * S - gr, gr * 2, gr * 2);
    // pamuk bulutlar (çok yavaş kayar; akşama doğru solar)
    bulutKay += dt * 6;
    for (let j = 0; j < 5; j++) {
      const bim = al('bulut' + (j % 3), () => bulutCiz(j % 3)), sc = (.5 + (j % 3) * .12) * S, bw = 420 * sc;
      const per = W + bw * 2, bx = ((j * 520 + 140 - cam.x * .06 - bulutKay * (1 + j * .15)) * S % per + per) % per - bw;
      const pf = BULUT_POF[j], pz = 1 + pf * .14 * Math.sin((1 - pf) * 18), by = zy - (470 - j * 41 % 110) * S - 150 * sc;
      if (pf > 0) BULUT_POF[j] = Math.max(0, pf - dt * 1.2);
      const R0 = BULUT_R[j]; R0.x = bx; R0.y = by; R0.w = bw; R0.h = 180 * sc;
      g.globalAlpha = .9 * (1 - gun * .6); g.drawImage(bim, bx - bw * (pz - 1) / 2, by - 180 * sc * (pz - 1) / 2, bw * pz, 180 * sc * pz);
    }
    g.globalAlpha = 1;
    // paralaks yumak tepeleri (gün ilerledikçe sıcak/akşam örtüsü)
    for (let k = 0; k < KAT.length; k++) {
      const L = KAT[k], w = L.w * S, h = L.h * S;
      const y = zy - L.alt * S - h + 40 * S;
      let x0 = -((cam.x * L.f * S) % w); if (x0 > 0) x0 -= w;
      for (let e = 0; e < 2; e++) {   // iki komşu gün aşamasını karıştır
        const a = Math.min(3, gk + e), al2 = e ? gu : 1; if (al2 < .002) continue;
        const im = al('kat' + k + '_' + a, () => katmanCiz(k, a));
        g.globalAlpha = al2; for (let x = x0; x < W; x += w) g.drawImage(im, x, y, w, h);
      }
      g.globalAlpha = 1;
      if(k===2)kumasManzarasi(saat,zy);
    }
  }

  // Dünya: zemin, ip dere, parlak ip yolu (dünya dönüşümünde)
  function dunya(tm) {
    g.setTransform(S, 0, 0, S, -cam.x * S, -cam.y * S); g.globalAlpha = 1;
    const x0 = cam.x - 60, x1 = cam.x + W / S + 60, D0 = B15_DERE.x0, D1 = B15_DERE.x1;
    const gun = dn15Gun(cam.x + W / S / 2), zk = Math.min(3, Math.round(gun * 3));
    // zemin karoları (dere aralığı hariç)
    yolGerisi();
    const zg = Math.min(2, Math.floor(gun * 3)), zu = gun * 3 - zg;   // iki komşu gün aşamasının zemini karışır
    for (let e = 0; e < 2; e++) {
      const zz = zg + e, za = e ? zu : 1; if (za < .002) continue;
      const zi = al('zemin' + zz, () => zeminCiz(zz)); g.globalAlpha = za;
      for (let x = Math.floor(x0 / KARO) * KARO; x < x1; x += KARO) {
        if (x + KARO <= D0 || x >= D1) { g.drawImage(zi, x, ZEMIN - 40, KARO, 360); continue; }
        if (x < D0) g.drawImage(zi, 0, 0, D0 - x, 360, x, ZEMIN - 40, D0 - x, 360);
        if (x + KARO > D1) g.drawImage(zi, D1 - x, 0, x + KARO - D1, 360, D1, ZEMIN - 40, x + KARO - D1, 360);
      }
    }
    g.globalAlpha = 1;
    g.fillStyle = ['#4f8f72', '#5a8a68', '#5a6a74', '#38456a'][zk]; g.fillRect(x0, ZEMIN + 318, x1 - x0, 1400);   // karoların altı (geniş görünümde boşluk kalmasın)
    if (x1 > D0 - 40 && x0 < D1 + 40) dere(tm, Math.max(x0, D0 - 30), Math.min(x1, D1 + 30));
    ipYolu(x0, x1);
    if (window.YUN15 && YUN15.cizArka) YUN15.cizArka(tm);   // durakların arka katmanı (nesnelerden önce)
    dokukCiz();
  }
  // İplik demetleri gibi akan dere: mavi → turkuaz, sakin akış
  const DERE_RENK = ['#7fb4e6', '#86c6e8', '#8fd3e0', '#93dcd6', '#9fe3d8', '#86c6e8', '#7ab9e2'];
  function dere(tm, a, b) {
    const D0 = B15_DERE.x0, D1 = B15_DERE.x1;
    g.fillStyle = '#5a8fcf'; g.fillRect(D0, ZEMIN - 8, D1 - D0, 1400);   // derin taban
    g.lineCap = 'round';
    for (let s = 0; s < 9; s++) {
      const y = ZEMIN + 4 + s * 26, faz = saat * (.9 + s * .07) + s * 1.3, gen = 4 + (s % 3) * 2.5;
      g.strokeStyle = DERE_RENK[(s + 2) % DERE_RENK.length]; g.lineWidth = 22 - s * 1.2;
      g.beginPath();
      for (let x = Math.max(a, D0 + 10); x <= Math.min(b, D1 - 10) + 1; x += 40) {
        const yy = y + Math.sin(x * (.008 + s * .0012) - faz) * gen;
        if (x === Math.max(a, D0 + 10)) g.moveTo(x, yy); else g.lineTo(x, yy);
      }
      g.stroke();
      // akan parlak iplik izleri (kısa, ileriye kayan)
      g.strokeStyle = 'rgba(255,255,255,.45)'; g.lineWidth = 3;
      const per = 260, kay = (saat * 40 + s * 77) % per;
      for (let x = Math.floor(a / per) * per + kay; x < b; x += per) {
        if (x < D0 + 20 || x > D1 - 60) continue;
        g.beginPath(); g.moveTo(x, y - 4 + Math.sin(x * .012 - faz) * 4); g.lineTo(x + 46, y - 4 + Math.sin((x + 46) * .012 - faz) * 4); g.stroke();
      }
    }
    // kıyılarda yuvarlak yün kenar (zemin ilmeklerinin bitişi)
    for (const [x, d] of [[D0, 1], [D1, -1]]) {
      g.fillStyle = '#5d9f79'; g.fillRect(d > 0 ? x - 4 : x - 14, ZEMIN + 4, 18, 420);   // kıyının yün duvarı (suya iner)
      g.fillStyle = 'rgba(255,255,255,.22)'; g.fillRect(d > 0 ? x + 8 : x - 14, ZEMIN + 30, 4, 380);   // suyun kıyıya değdiği açık şerit
      elips(g, x + d * 2, ZEMIN, 22, 16, '#9fdcae'); elips(g, x - d * 4, ZEMIN - 8, 9, 5, 'rgba(255,255,255,.35)');   // yuvarlak ilmek dudağı
    }
  }
  // Parlak ip: yumağın bıraktığı iz; ileriye doğru kayan ışıltı (yön ipucu)
  function ipYolu(a, b) {
    const ipY = x => ZEMIN - 4 + Math.sin(x * .006) * 3, son = 2030 * T;   // ip bütün yol boyunca
    ipParca(a, Math.min(b, yumakX - 50), ipY); ipParca(Math.max(a, 256 * T + 60), Math.min(b, son), ipY);   // yumağın arkasında + Örgü Köprü'den sonra
  }
  function ipParca(a, b, ipY) {
    const s = Math.max(a, 200), e = b; if (e <= s) return;
    g.lineCap = 'round'; g.lineJoin = 'round';
    g.strokeStyle = 'rgba(255,240,190,.35)'; g.lineWidth = 12; g.beginPath();
    for (let x = s; x <= e; x += 30) x === s ? g.moveTo(x, ipY(x)) : g.lineTo(x, ipY(x)); g.stroke();
    g.strokeStyle = '#ffcf5a'; g.lineWidth = 5; g.stroke();
    g.strokeStyle = '#fff3c4'; g.lineWidth = 2; g.stroke();
    // ileriye akan ışıltılar
    const per = 520, kay = (saat * 210) % per;
    for (let x = Math.floor(s / per) * per + kay; x < e; x += per) {
      if (x < s) continue;
      g.globalAlpha = .55; elips(g, x, ipY(x), 26, 9, '#fff6d0');
      g.globalAlpha = 1; elips(g, x, ipY(x), 10, 5, '#ffffff');
    }
    g.globalAlpha = 1;
  }

  // Havada süzülen pamuk tüyleri (az)
  const TUY = Array.from({length: 10}, (_, j) => ({x: hash(j * 13) * 2000, y: 200 + hash(j * 17) * 420, f: .5 + hash(j * 19) * .5, r: 6 + hash(j) * 6}));
  function tuyler(tm, zMin) {
    if (zMin !== 0) return;   // yalnız bir kez (oyun.js iki kez çağırır)
    g.setTransform(1, 0, 0, 1, 0, 0);
    const ga = .75 * (1 - dn15Gun(cam.x + W / S / 2) * .55);   // akşama doğru tüyler de söner
    for (const p of TUY) {
      const per = W / S + 200, x = (((p.x - cam.x * p.f + saat * 18 * p.f) % per) + per) % per - 100, y = p.y + Math.sin(saat * .6 + p.x) * 22 - cam.y + 0;
      const sx = x * S, sy = y * S, r = p.r * S;
      g.globalAlpha = ga; elips(g, sx, sy, r, r * .85, '#ffffff'); elips(g, sx - r * .6, sy + r * .2, r * .6, r * .55, '#fff4ea'); elips(g, sx + r * .6, sy + r * .15, r * .65, r * .55, '#fff4ea');
    }
    for (const p of PUF) {
      if (!p.aktif) continue;
      p.t += 1 / 60; p.x += p.vx / 60; p.y += p.vy / 60; p.vy += 12 / 60; p.vx *= .99;
      if (p.t > 2.6) { p.aktif = false; continue; }
      g.globalAlpha = Math.min(1, (2.6 - p.t)) * .85; const r = p.r * S; elips(g, p.x, p.y, r, r * .85, '#ffffff'); elips(g, p.x - r * .55, p.y + r * .2, r * .55, r * .5, '#fff4ea');
    }
    g.globalAlpha = 1;
  }
  function onPlan() {}   // ön plan bilerek boş: Feza ve yol her an net
  function vinyet() {
    g.setTransform(1, 0, 0, 1, 0, 0);
    const im = al('vin', () => { const v = tuval(256, 256), c = v.getContext('2d'), q = c.createRadialGradient(128, 128, 90, 128, 128, 182);
      q.addColorStop(0, 'rgba(255,200,160,0)'); q.addColorStop(1, 'rgba(214,140,110,.22)'); c.fillStyle = q; c.fillRect(0, 0, 256, 256); return v; });
    g.drawImage(im, 0, 0, W, H);
  }
  // Bölüm 15 açıkken Bölüm 1 çizim adlarını bu çizimlere bağla (oyun.js omDr çağrı anında adla arar)
  window.drawBackground = arkaPlan; window.drawWorld = dunya; window.drawMotes = tuyler;
  window.drawPetals = function () {}; window.drawForeground = onPlan; window.drawVignette = vinyet;

  // ── Dünya nesneleri ──
  const gorunur = (x, pay) => x > cam.x - pay && x < cam.x + W / S + pay;
  const ses = (ad, o) => { try { if (window.MZ15 && MZ15.cal) MZ15.cal(ad, o); } catch (e) { omHata('muzik15.' + ad, e); } };
  // ── Dökülen küçük ponponlar (ağaca dokununca; yere düşüp zıplar, Feza çarpınca yuvarlanır). Sabit havuz. ──
  const DOKUK = Array.from({length: 10}, () => ({aktif: false, x: 0, y: 0, vx: 0, vy: 0, r: 16, renk: 0, t: 0, don: 0}));
  function ponponDok(x, y, renk) {
    let p = DOKUK.find(q => !q.aktif); if (!p) p = DOKUK.reduce((a, b) => a.t > b.t ? a : b);
    Object.assign(p, {aktif: true, x, y, vx: (Math.random() - .5) * 160, vy: -120 - Math.random() * 120, r: 14 + Math.random() * 6, renk, t: 0, don: 0});
  }
  function dokukAdim(dt) {
    for (const p of DOKUK) {
      if (!p.aktif) continue;
      p.t += dt; p.vy += 1500 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.don += p.vx * dt / p.r;
      if (p.y > ZEMIN - p.r) { p.y = ZEMIN - p.r; if (p.vy > 60) { p.vy *= -.55; if (p.vy < -90) ses('pof', {n: 5 + (p.renk % 3)}); } else p.vy = 0; p.vx *= .985; }
      const dx = p.x - P.x;   // Feza çarparsa tekme gibi yuvarlanır
      if (Math.abs(dx) < p.r + 16 && P.y > p.y - 40 && Math.abs(P.vx || 0) > 30 && Math.sign(dx) === Math.sign(P.vx)) { p.vx = P.vx * 1.3 + Math.sign(dx) * 60; p.vy = -180; }
      if (p.t > 9) p.aktif = false;
    }
  }
  function dokukCiz() {
    for (const p of DOKUK) {
      if (!p.aktif || !gorunur(p.x, 40)) continue;
      const a = p.t > 8 ? 9 - p.t : 1, ez = p.y >= ZEMIN - p.r - 1 && Math.abs(p.vy) > 1 ? .15 : 0;
      g.globalAlpha = Math.max(0, a);
      g.save(); g.translate(p.x, p.y + ez * p.r); g.rotate(p.don); g.scale(1 + ez, 1 - ez);
      g.drawImage(al('pon' + p.renk + '_60', () => ponponCiz(p.renk, 60)), -p.r * 1.2, -p.r * 1.2, p.r * 2.4, p.r * 2.4);
      g.restore(); g.globalAlpha = 1;
    }
  }
  // Ponpon ağaç: kıvrık iplik gövde + üç ponpon taç; rüzgârda sallanır, dokununca silkinip ponpon döker
  const AGACLAR = [];
  TUR.kaydet('k15Agac', {
    kur(o) { o.salla = 0; o.sallaT = 0; o.dok = 0; AGACLAR.push(o); },
    guncelle(o, dt) { if (dt > 0 && o.salla > 0) { o.salla = Math.max(0, o.salla - dt * .9); o.sallaT += dt; } }
  });
  function agacCiz(o) {
      if (!gorunur(o.x, 260)) return;
      const b = o.boy, sil = (o.salla || 0) * Math.sin((o.sallaT || 0) * 16) * .16;   // silkinme: hızlı, sönen salınım
      const sal = Math.sin(saat * 1.1 + o.sira * 1.7) * .05 + sil, p = RENK[o.renk];
      g.save(); g.translate(o.x, o.y);
      g.strokeStyle = '#a77b5a'; g.lineWidth = 16 * b; g.lineCap = 'round';
      g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-10 * b, -90 * b, Math.sin(sal) * 200 * b, -170 * b); g.stroke();
      g.strokeStyle = '#c99d78'; g.lineWidth = 5 * b; g.stroke();
      g.rotate(sal);
      const im = al('pon' + o.renk + '_90', () => ponponCiz(o.renk, 90)), im2 = al('pon' + ((o.renk + 1) % 4) + '_90', () => ponponCiz((o.renk + 1) % 4, 90));
      const z = 1 + (o.salla || 0) * .06 * Math.sin((o.sallaT || 0) * 22);   // taç pofurdar
      g.drawImage(im2, -150 * b, -260 * b, 140 * b * z, 140 * b * z);
      g.drawImage(im2, 20 * b, -250 * b, 130 * b * z, 130 * b * z);
      g.drawImage(im, -90 * b - (z - 1) * 95 * b, -330 * b - (z - 1) * 95 * b, 190 * b * z, 190 * b * z);
      g.restore();
  }
  const CALILAR = [];
  TUR.kaydet('k15Cali', { kur(o) { CALILAR.push(o); } });
  function caliCiz(o) {
    if (!gorunur(o.x, 160)) return;
    const im = al('pon' + o.renk + '_60', () => ponponCiz(o.renk, 60)), s = 1 + Math.sin(saat * 1.4 + o.sira) * .03;
    g.drawImage(im, o.x - 85, o.y - 70 * s, 84, 84 * s); g.drawImage(im, o.x + 5, o.y - 66 * s, 78, 78 * s); g.drawImage(im, o.x - 45, o.y - 96 * s, 96, 96 * s);
  }
  // Ağaçlar ve çalılar yolun GERİSİNDE: zemin karolarından ÖNCE çizilir, ön ilmek sırası dibini örter → Feza hep önde ve net
  function yolGerisi() {
    g.save(); g.translate(0, -16);
    for (const o of AGACLAR) agacCiz(o);
    anaYumakCiz(anaYumak);
    g.restore();
    g.save(); g.translate(0, -30);   // çalılar yolun gerisinde alçak çit: Feza'nın belini geçmez, Feza önlerinden geçerken içinde kaybolmaz
    for (const o of CALILAR) { g.save(); g.translate(o.x, o.y); g.scale(.62, .5); g.translate(-o.x, -o.y); caliCiz(o); g.restore(); }
    g.restore();
  }
  // Zıplatan iri ponpon: yan taraftan geçilir (üstten basılan cisim). Üstüne inince ezilir, sonra uzayarak fırlatır ve yaylanarak oturur.
  const PONPONLAR = [];
  TUR.kaydet('k15Ponpon', {
    kur(o) { o.ez = 0; o.ezV = 0; o.goz = 0; o.cisim = {w: 112, h: 62, tip: 'ustten', aktif: true, dx: 0, dy: 0}; PONPONLAR.push(o); },
    guncelle(o, dt) { if (!(dt > 0)) return; const k = 230, d = 6.5; o.ezV += (-k * o.ez - d * o.ezV) * dt; o.ez += o.ezV * dt; },
    ustune(o) {
      if (!ilkZipla) ilkZipla = saat || .01;
      o.ez = .42; o.ezV = -6;   // ez → hemen uzama (fırlatma) → yaylanma
      P.vy = -1060; P.ground = false; P.dj = true; P.buf = 0;
      if (typeof burst === 'function') burst(o.x, o.y - 66, 8, ['#ffffff', RENK[o.renk][0]], 110, .8, 6);
      ses('zip', {g: .8});
    },
    ciz(o) {
      if (!gorunur(o.x, 120)) return;
      const ez = Math.max(-.28, Math.min(.42, o.ez)), im = al('pon' + o.renk + '_70', () => ponponCiz(o.renk, 70)), sy = 1 - ez, sx = 1 + ez * .7, w = 150 * sx, h = 84 * sy;   // basık yastık: Feza'nın dizini geçmez, Feza önünden geçerken içinde kaybolmaz
      elips(g, o.x, o.y + 2, 62 * sx, 10, 'rgba(60,110,80,.25)');
      g.drawImage(im, o.x - w / 2, o.y - h + 10, w, h);
    }
  });
  // Ana yumak: Feza'nın ~340 birim önünde (ekranın sağında) yuvarlanarak ilerler (durak 1–2 boyunca; sonra Örgü Köprü'nün kendi yumakları devralır).
  // Gövde (ışık/gölge) sabit kalır, yalnız sarım çizgileri döner → yuvarlanırken çizgiler akar, ışık yerinde durur.
  function sarimCiz(c, x, y, r, p, n, tohum) {
    c.save(); c.beginPath(); c.arc(x, y, r * .97, 0, TAU); c.clip(); c.lineCap = 'round';
    for (let j = 0; j < n; j++) {
      const a = -1.2 + j / n * 2.4 + hash(tohum + j) * .3, ry = r * (.3 + hash(tohum * 3 + j) * .6);
      c.strokeStyle = rgba(p[2], .55); c.lineWidth = Math.max(3, r * .06); c.beginPath(); c.ellipse(x, y, r * 1.02, ry, a, Math.PI * .05, Math.PI * .95); c.stroke();
      c.strokeStyle = rgba(karis(p[0], '#ffffff', .4), .75); c.lineWidth = Math.max(2, r * .035); c.beginPath(); c.ellipse(x, y - r * .03, r, ry, a, Math.PI * .1, Math.PI * .8); c.stroke();
    }
    c.restore();
  }
  const YUMAK_P = ['#ffe3a0', '#ffcf5a', '#d9a23a'];
  let anaYumak = null;
  TUR.kaydet('k15Yumak', {
    kur(o) { o.x0 = o.x; o.don = 0; o.hop = 0; o.hopV = 0; o.sesT = 0; o.bilboT=0;o.patiVurdu=false;anaYumak = o; },
    guncelle(o, dt) {
      if (!(dt > 0)) return;
      const hedef = Math.max(o.x, o.x0, Math.min(256 * T, P.x + 340)), dx = hedef - o.x;   // asla geri yuvarlanmaz
      if (o.x < P.x + 40 && o.x < 256 * T - 40) o.x = Math.min(256 * T, P.x + 340);   // yalnız atlamada (?b15x) Feza'nın gerisinde kalırsa: içinden geçmesin, öne konur
      const yak = o.x - P.x, kap = yak < 280 ? Math.max(330, Math.abs(P.vx || 0) + 280) : 330;   // Feza yaklaşınca ondan hızlı kaçar: üstüne binmez
      const v = Math.sign(dx) * Math.min(Math.abs(dx) * (yak < 280 ? 4 : 2), kap);
      o.x += v * dt; o.don += v * dt / 58; yumakX = o.x;
      if(o.bilboT>0){
        o.bilboT=Math.max(0,o.bilboT-dt);
        const dog=window.BILBO15;
        if(dog&&dog.st.hazir&&!dog.st.sahip&&!o.patiVurdu&&Math.abs(dog.st.x-o.x)<95&&o.hop<32){
          o.patiVurdu=true;dog.poz('pati',.72);o.hopV=430;o.hop=1;ses('pof',{n:3});
          if(typeof burst==='function')burst(o.x-42,o.y-43,6,['#fff1c1','#ffc96e','#f3c1a5'],62,.45,3.5);
        }
      }
      if (Math.abs(v) > 60 && o.hop === 0 && !o.hopV) for (const q of PONPONLAR) if (Math.abs(q.x - (o.x + Math.sign(v) * 70)) < 20) { o.hopV = 560; o.hop = .1; q.ez = .3; q.ezV = -4; break; }   // önüne çıkan ponpondan sekerek geçer
      if (o.hop > 0 || o.hopV) { o.hopV -= 1800 * dt; o.hop += o.hopV * dt; if (o.hop <= 0) { o.hop = 0; o.hopV = Math.abs(o.hopV) > 200 ? -o.hopV * .4 : 0; } }
      o.sesT -= dt; if (Math.abs(v) > 40 && o.sesT <= 0 && gorunur(o.x, 0)) { o.sesT = .2; ses('yuvarla', {h: Math.min(1, Math.abs(v) / 230)}); }
    },
    ciz() {}
  });
  // ana yumak yolun gerisinde (yolGerisi) çizilir: karakterlerin önüne hiç geçmez
  function anaYumakCiz(o) {
      if (!o || !gorunur(o.x, 200)) return;
      const r = 58, x = o.x + Math.sin(saat * .9) * 4, y = o.y - r + 2 - o.hop;
      const yer = o.hop < 3 && Math.abs(o.hopV) > 50 ? .1 : 0;   // inişte hafif ezilme
      elips(g, o.x, o.y + 3, r * .9 * (1 - Math.min(.4, o.hop / 300)), 9, 'rgba(60,110,80,.25)');
      g.save(); g.translate(x, y + yer * r); g.scale(1 + yer, 1 - yer);
      g.drawImage(al('anaYumakG', () => { const im = tuval(140, 140); yumakTop(im.getContext('2d'), 70, 70, 58, YUMAK_P, 0, 77); return im; }), -70, -70, 140, 140);
      g.rotate(o.don);
      g.drawImage(al('anaYumakS', () => { const im = tuval(140, 140); sarimCiz(im.getContext('2d'), 70, 70, 58, YUMAK_P, 6, 77); return im; }), -70, -70, 140, 140);
      g.restore();
  }
  // Dere: dibinde kalan Feza'yı ip akışı yumuşakça karşı kıyıya taşır (takılma yok, düşme yok)
  TUR.kaydet('k15Dere', { guncelle(o, dt) {
    if (!(dt > 0) || DURUM !== 'oyun') return;
    const D0 = B15_DERE.x0, D1 = B15_DERE.x1;
    if (P.ground && P.y >= ZEMIN - 2 && P.x > D0 && P.x < D1 && (typeof ustundeki === 'undefined' || !ustundeki)) P.x += 85 * dt;
  }});
  // Each stepping button leaves a rosette on the river and calls its own knitted fish.
  function dereBaligiResmi(renk) {
    const im=tuval(110,70),c=im.getContext('2d'),ip=DUGME[renk];c.translate(56,34);
    c.lineCap='round';c.lineJoin='round';c.fillStyle=ip;c.strokeStyle=karis(ip,'#443448',.45);c.lineWidth=3;
    c.beginPath();c.moveTo(-16,0);c.quadraticCurveTo(-30,-11,-43,-15);c.quadraticCurveTo(-51,-3,-45,0);
    c.quadraticCurveTo(-49,12,-43,16);c.quadraticCurveTo(-26,11,-16,0);c.fill();c.stroke();
    c.beginPath();c.ellipse(1,0,27,17,-.05,0,TAU);c.fill();c.stroke();
    c.strokeStyle=karis(ip,'#fff6d4',.65);c.lineWidth=2.4;
    for(let row=0;row<3;row++)for(let j=0;j<4;j++){
      const x=-17+j*8+row%2*3,y=-9+row*7;c.beginPath();c.moveTo(x-3,y-2);c.lineTo(x,y+2);c.lineTo(x+3,y-2);c.stroke();
    }
    c.beginPath();c.moveTo(-43,-9);c.lineTo(-25,0);c.lineTo(-42,10);c.stroke();
    elips(c,18,-5,4.3,4.3,'#483644');elips(c,19,-6,1.3,1.3,'#fff8de');
    c.strokeStyle='#9f5f5f';c.lineWidth=1.7;c.beginPath();c.arc(24,1,4,.5,2);c.stroke();return im;
  }
  function dugmeOyna(o) {
    if(o.balikT>0)return;
    o.don=1;o.balikT=1;o.oruldu=true;ses('pit',{n:o.sira%8});
  }
  function dereBaligiCiz(o,top) {
    if(!o.oruldu)return;
    const u=1-o.balikT,yon=o.sira%2?-1:1;
    g.save();g.translate(o.x,top+12);g.scale(yon,1);
    // The stitched loop grows from a buttonhole and stays as a keepsake.
    g.strokeStyle=karis(DUGME[o.renk],'#fff4d7',.28);g.lineWidth=3;g.lineCap='round';
    g.beginPath();
    const steps=Math.min(36,Math.ceil(u*40));
    for(let i=0;i<=steps;i++){const k=i/36,a=k*TAU*3;const x=46+k*57+Math.cos(a)*7,y=8+Math.sin(a)*7; i?g.lineTo(x,y):g.moveTo(x,y);}
    g.stroke();
    if(o.balikT>0){const x=-80+u*181,y=9-Math.sin(u*Math.PI)*94;
      g.save();g.translate(x,y);g.rotate(-.54*Math.cos(u*Math.PI));
      g.drawImage(al('dereBaligi'+o.renk,()=>dereBaligiResmi(o.renk)),-43,-28,86,56);g.restore();
      for(let i=0;i<4;i++){const k=(u+i*.08)%1;elips(g,101+(i-1.5)*k*12,6-Math.sin(k*Math.PI)*(10+i*2),2,3,'#e4f9ed');}
    }g.restore();
  }
  // Düğme basamak: üstüne basınca hafifçe batıp sallanır; dokununca kendi ekseninde döner ve yerine oturur
  TUR.kaydet('k15Dugme', {
    kur(o) { o.y0 = o.y; o.bat = 0; o.batV = 0; o.don = 0; o.balikT=0;o.oruldu=false;o.h0 = 24; o.cisim = {w: 128, h: 24, tip: 'ustten', aktif: true, dx: 0, dy: 0}; },
    guncelle(o, dt) {
      if (!(dt > 0)) return;
      const ust = (typeof ustundeki !== 'undefined' && ustundeki === o) ? 1 : 0;
      o.batV += ((ust * 7 - o.bat) * 40 - o.batV * 7) * dt; o.bat += o.batV * dt;
      const yeniH = o.h0 - o.bat + Math.sin(saat * 1.3 + o.sira) * 2;
      o.cisim.dy = o.cisim.h - yeniH; o.cisim.h = yeniH;
      if (o.don > 0) o.don = Math.max(0, o.don - dt * .9);
      o.balikT=Math.max(0,o.balikT-dt*.83);
      if (o.dokundu && Math.abs(P.x - o.x) > 200) o.dokundu = false;   // tekrar dokunulabilsin
    },
    dokun(o) { dugmeOyna(o); },
    ustune(o) { o.batV += 60;dugmeOyna(o); },
    ciz(o) {
      if (!gorunur(o.x, 120)) return;
      const im = al('dug' + o.renk + o.delik, () => dugmeCiz(o.renk, o.delik)), top = o.y - o.cisim.h, sal = Math.sin(saat * 1.6 + o.sira) * .03;
      const aci = (1 - Math.cos((1 - o.don) * Math.PI)) * Math.PI * (o.don > 0 ? 1 : 0);   // tam tur dönüp yerine oturur
      elips(g, o.x, top + 26, 70, 10, 'rgba(30,60,120,.25)');   // suda gölge
      // kalınlık (yan kenar)
      // dönerken düğme hafifçe kalkıp eğilir: yüzü ve kalın kenarı birlikte görünür (kâğıt gibi incelmez)
      const egim = Math.sin(aci / 2), yuk = egim * 14, kal = 14 + egim * 6;
      g.fillStyle = karis(DUGME[o.renk], '#402020', .35); g.beginPath(); g.ellipse(o.x, top + 10 - yuk + kal * .45, 64, 22 + egim * 8, sal, 0, Math.PI); g.fill();   // kalınlık (yan kenar)
      g.fillStyle = karis(DUGME[o.renk], '#ffffff', .25); g.beginPath(); g.ellipse(o.x, top + 10 - yuk + kal * .2, 63, 21 + egim * 8, sal, .15, Math.PI - .15); g.fill();
      g.save(); g.translate(o.x, top + 10 - yuk); g.rotate(sal); g.scale(1, .34 + egim * .12); g.rotate(aci); g.drawImage(im, -66, -66, 132, 132); g.restore();
      dereBaligiCiz(o,top);
    }
  });
  // Yol kenarı dev düğmeleri (uzun düz yürüyüşler c424–496, c993–1084): yolun gerisinde dik duran düğmeler; Feza önünden geçince
  // sırayla bir tur döner ve her biri bir nota çalar (yürüdükçe ezgi). Dokununca da döner. Feza'yı kapatmaz (Feza'dan önce, yolun gerisinde).
  const SIRA_D = [];
  TUR.kaydet('k15SiraDugme', {
    kur(o) { o.don = 0; o.yan = Math.sign(P.x - o.x) || -1; SIRA_D.push(o); },
    guncelle(o, dt) {
      if (!(dt > 0)) return;
      const yan = Math.sign(P.x - o.x) || o.yan;
      if (yan !== o.yan && Math.abs(P.x - o.x) < 60) { o.yan = yan; if (o.don <= 0) { o.don = 1; ses('pit', {n: o.sira % 8}); } }
      else o.yan = yan;
      if (o.don > 0) o.don = Math.max(0, o.don - dt * 1.4);
    },
    ciz(o) {
      if (!gorunur(o.x, 80)) return;
      const im = al('dug' + o.renk + o.delik, () => dugmeCiz(o.renk, o.delik)), R = 38;
      const u = o.don > 0 ? 1 - o.don : 0, aci = (1 - Math.cos(u * Math.PI)) * Math.PI, cs = Math.cos(aci);
      const sx = Math.max(.32, Math.abs(cs)), zip = Math.sin(u * Math.PI) * 10, cx = o.x, cy = o.y - 22 - R - zip;   // yolun gerisinde: tabanı yolun arka kenarında
      elips(g, cx, o.y - 20, 30, 5, 'rgba(60,110,80,.22)');
      g.fillStyle = karis(DUGME[o.renk], '#402020', .35); g.beginPath(); g.ellipse(cx + (cs >= 0 ? 4 : -4) * (1 - sx), cy, R * sx + 5, R, 0, 0, TAU); g.fill();   // kalın kenar
      g.save(); g.translate(cx, cy); g.scale(cs >= 0 ? sx : -sx, 1); g.drawImage(im, -R, -R, R * 2, R * 2); g.restore();
    }
  });
  // Dünyanın kendi dokunma tepkileri (YUN15 dokunma yönlendirmesi, durakların isabetinden SONRA denenir)
  function dunyaDokun(x, y) {
    if (anaYumak && Math.hypot(x - anaYumak.x, y - (anaYumak.y - 58 - anaYumak.hop)) < 80) {
      anaYumak.hopV=520;anaYumak.hop=Math.max(anaYumak.hop,.1);ses('pof',{n:2});
      const dog=window.BILBO15;
      if(dog&&dog.st.hazir&&!dog.st.sahip&&anaYumak.bilboT<=0&&Math.abs(P.x-anaYumak.x)<620){
        anaYumak.bilboT=2.7;anaYumak.patiVurdu=false;dog.git(anaYumak.x-69);
      }
      return true;
    }
    for (const o of SIRA_D) if (o.don <= 0 && gorunur(o.x, 0) && Math.hypot(x - o.x, y - (o.y - 60)) < 46) { o.don = 1; ses('pit', {n: o.sira % 8}); return true; }
    for (const o of PONPONLAR) if (gorunur(o.x, 0) && Math.hypot(x - o.x, y - (o.y - 60)) < 80) { o.ez = .32; o.ezV = -5; ses('zip', {g: .4}); return true; }
    for (const o of NESNELER) if (o.tip === 'k15Dugme' && Math.abs(x - o.x) < 80 && Math.abs(y - (o.y - 20)) < 60) { dugmeOyna(o); return true; }
    for (const o of AGACLAR) {
      const b = o.boy; if (!gorunur(o.x, 0) || Math.hypot(x - o.x, y - (o.y - 250 * b)) > 150 * b) continue;
      o.salla = 1; o.sallaT = 0; ses('pof', {n: o.renk});
      const n = 1 + (Math.random() < .5 ? 1 : 0);
      for (let j = 0; j < n; j++) ponponDok(o.x + (Math.random() - .5) * 160 * b, o.y - 230 * b, j ? (o.renk + 1) % 4 : o.renk);
      return true;
    }
    const sx = (x - cam.x) * S, sy = (y - cam.y) * S;
    for (let j = 0; j < 5; j++) {
      const R0 = BULUT_R[j]; if (sx < R0.x + R0.w * .1 || sx > R0.x + R0.w * .9 || sy < R0.y + R0.h * .15 || sy > R0.y + R0.h * .9) continue;
      BULUT_POF[j] = 1; ses('bulut');
      let k = 0; for (const p of PUF) if (!p.aktif && k < 4) { k++; Object.assign(p, {aktif: true, x: R0.x + R0.w * (.3 + Math.random() * .4), y: R0.y + R0.h * .75, vx: (Math.random() - .5) * 60, vy: 10 + Math.random() * 25, r: 5 + Math.random() * 5, t: 0}); }
      return true;
    }
    return false;
  }
  if (window.YUN15) YUN15.dunyaDokun = dunyaDokun;
  // Pırıl'ın kısa talimatları (durak 1–2). SES 'const' ile tanımlı (window.SES yok) → typeof ile denetlenir. Kayıt yoksa sessizce geçer. Her cümle bir kez; yardım yalnız 20 sn gerçek ilerleme yoksa bir kez.
  const soyle = (k, o) => { try { if (typeof SES !== 'undefined' && SES && SES.LINES && SES.LINES[k]) SES.soyle(k, {o}); } catch (e) { omHata('ses15.' + k, e); } };
  let ilkZipla = 0;   // ilk ponpon zıplaması (saat)
  TUR.kaydet('k15Rehber', {
    kur(o) { o.t = 0; o.basladi = -1; o.enIleri = 0; o.ilerT = 0; o.sevinc = {}; o.ip = {gec: 60 * T}; },
    guncelle(o, dt) {
      if (!(dt > 0) || DURUM !== 'oyun' || P.ucus) return;
      o.t += dt;
      if (P.x > o.enIleri + 120) { o.enIleri = P.x; o.ilerT = o.t; }
      if (o.ad === 'tepe') {
        o.gec = 128 * T;
        if (!o.ipDendi && P.x > 9 * T) { o.ipDendi = true; soyle('p_yn_ip', o.ip); }
        if (o.basladi < 0 && P.x > nx(30) - 380) { o.basladi = o.t; soyle('p_yn_tepe_zipla', o); }
        if (o.basladi >= 0 && !ilkZipla && !o.yardim && o.t - o.basladi > 20 && o.t - o.ilerT > 20) { o.yardim = true; soyle('p_yn_tepe_yardim', o); }
        if (ilkZipla && !o.bitti && P.ground && saat - ilkZipla > .4) { o.bitti = true; soyle('p_yn_tepe_sevinc', o.sevinc); }
      } else {
        const D0 = B15_DERE.x0, D1 = B15_DERE.x1; o.gec = D1;
        if (o.basladi < 0 && P.x > D0 - 420) { o.basladi = o.t; soyle('p_yn_dugme_atla', o); }
        if (o.basladi >= 0 && !o.yardim && P.x < D1 && o.t - o.basladi > 20 && o.t - o.ilerT > 20) { o.yardim = true; soyle('p_yn_dugme_yardim', o); }
        if (!o.bitti && P.x > D1 + 60 && P.ground) { o.bitti = true; soyle('p_yn_dugme_sevinc', o.sevinc); }
      }
    }
  });
  // Eşlikçiler: Babaanne ve Bilbo dosyaları varsa bölüm döngüsüne bağlanır; yoksa bölüm yine açılır
  const zeminF = x => ZEMIN; zeminF.valueOf = () => ZEMIN;   // hem işlev hem sayı gibi kullanılabilir
  let eslerHazir = false;
  TUR.kaydet('k15Esler', {
    guncelle(o, dt) {
      kamGeriAl(dt);   // kamera payı stepCam'den önce geri alınır
      o.x = P.x;   // çizim elemesi Feza'yla birlikte
      if (dt > 0) dokukAdim(Math.min(dt, .05));
      if (!eslerHazir) { eslerHazir = true;
        try { if (window.BABAANNE15 && BABAANNE15.sifirla) BABAANNE15.sifirla(P.x - 100, ZEMIN); } catch (e) { omHata('babaanne15.sifirla', e); }
        try { if (window.BILBO15 && BILBO15.sifirla) BILBO15.sifirla(P.x + 140, ZEMIN); } catch (e) { omHata('bilbo15.sifirla', e); } }
      if (!(dt > 0)) return;
      try { if (window.BABAANNE15 && BABAANNE15.adim) BABAANNE15.adim(dt, P, zeminF); } catch (e) { omHata('babaanne15.adim', e); }
      try { if (window.BILBO15 && BILBO15.adim) BILBO15.adim(dt, P, zeminF); } catch (e) { omHata('bilbo15.adim', e); }
      if (window.YUN15 && YUN15.adimSonra) YUN15.adimSonra(dt);   // yerleşim düzeltmeleri
    },
    // Bilbo Feza'nın ÖNÜNDE çizilir (TASARIM3 sırası: … Feza → Bilbo); motorun 'cizOn' katmanı Feza'dan sonra gelir
    cizOn(o) {
      if (bilboOnce) { bilboOnce = false; return; }   // bu karede derinlikte geçiyordu: Babaanne'den önce çizildi
      bilboCiz();
    }
  });
  // Bilbo derinlikte (Feza'nın/Babaanne'nin yanından arkadan geçerken, BILBO15.st.derin > 0) Babaanne'den ÖNCE çizilir; normalde en son.
  let bilboOnce = false;
  // Derinlikteki karakter (Babaanne / Bilbo yolun gerisinde): küçük bir ara tuvale çizilir, üstüne yalnız karakterin üstüne binen
  // %12'lik hava tonu sürülür (source-atop), sonra ana tuvale konur → "arkasından geçiyor" diye okunur. Gölge karakterle birlikte yukarıda.
  const DERIN_TON = false;   // koordinatör kararı (21:10): soluklaştırma kapalı; sıra kuzular → Babaanne → Feza → Bilbo
  let DT = null, DTc = null;
  function derinCiz(ciz, x, y, d, tonR) {
    if (!DERIN_TON || !(d > 0.02)) { g.save(); ciz(g); g.restore(); T0(); return; }
    const bx = x - 120, by = y - 210, bw = 240, bh = 250, pw = Math.ceil(bw * S), ph = Math.ceil(bh * S);
    if (!DT) { DT = document.createElement('canvas'); DTc = DT.getContext('2d'); }
    if (DT.width < pw || DT.height < ph) { DT.width = Math.max(DT.width, pw); DT.height = Math.max(DT.height, ph); }
    DTc.setTransform(1, 0, 0, 1, 0, 0); DTc.globalAlpha = 1; DTc.globalCompositeOperation = 'source-over'; DTc.clearRect(0, 0, pw, ph);
    DTc.setTransform(S, 0, 0, S, -bx * S, -by * S);
    DTc.save(); ciz(DTc); DTc.restore();
    DTc.setTransform(1, 0, 0, 1, 0, 0); DTc.globalAlpha = 1; DTc.globalCompositeOperation = 'source-atop';
    DTc.fillStyle = tonR; DTc.globalAlpha = 0.12 * Math.min(1, d); DTc.fillRect(0, 0, pw, ph);
    DTc.globalAlpha = 1; DTc.globalCompositeOperation = 'source-over';
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(DT, 0, 0, pw, ph, Math.round((bx - cam.x) * S), Math.round((by - cam.y) * S), pw, ph); g.restore(); T0();
  }
  const HAVA = () => saat >= 0 && window.dn15Gun && dn15Gun(P.x) > .7 ? '#8c86b8' : '#f4e4ea';   // gündüz krem-pembe pus, akşam/gece lavanta
  const bilboCiz = () => { try { const b = window.BILBO15; if (b && b.ciz) derinCiz(c => b.ciz(c), b.st ? b.st.x : P.x, b.st ? b.st.y : P.y, b.st ? b.st.derin : 0, HAVA()); } catch (e) { omHata('bilbo15.ciz', e); T0(); } };
  const bilboDerinde = () => { const b = window.BILBO15; return !!(b && b.st && b.st.derin > 0.02); };
  const T0 = () => { g.setTransform(S, 0, 0, S, -cam.x * S, -cam.y * S); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; };
  // Babaanne taşıyıcısı: dünya nesnelerinden (ponpon, düğme) SONRA, durak katmanlarından ÖNCE çizilir.
  // Sıra: arka süsler → YUN15.karakter katmanı (kuzular) → Babaanne → durak ciz katmanı (çiçek vb.) → Feza → Bilbo → Pırıl → ön katman.
  TUR.kaydet('k15Babaanne', {
    guncelle(o) { o.x = P.x; },
    ciz(o) {
      if (window.YUN15 && YUN15.cizKarakter) YUN15.cizKarakter(saat);   // kuzular: Babaanne'nin ARKASINDA
      if (bilboDerinde()) { bilboOnce = true; bilboCiz(); } else bilboOnce = false;   // derinlikteki Bilbo: Babaanne'nin ve Feza'nın ARKASINDA
      try { const b = window.BABAANNE15; if (b && b.ciz) derinCiz(c => b.ciz(c), b.st ? b.st.x : P.x, b.st ? b.st.y : P.y, b.st ? b.st.derin : 0, HAVA()); } catch (e) { omHata('babaanne15.ciz', e); T0(); }
    }
  });
  // Test kancası (yalnız inceleme)
  window.DN15 = { on: ON, get saat() { return saat; } };
})();
