/* canli16.js — Babaannemin Mutfağı (Bölüm 16), Z7b canlanan mutfak (x 21792–22992, köfte ile pişi odaları arası). Sahibi: b16-salon.
   Sözleşme: src/BOLUM16.md §4.5 (Z7b), §5 Z7b, §10.1 MUTFAK16. Arka panel (duvar, üst dolaplar, asılı gereçler, guguklu saat) SAHNE'de.
   Yol: mint merdiven dolabın çekmeceleri Feza yaklaşınca "tak-tak" açılıp basamak olur → tezgâh (s16) üstünde dört tencere kapağı
   (otomatik zıplatıcı; her sekiş Babaanne'nin ezgisinden bir nota, altındaki tencere güler; arka arkaya 3 kapakta koro + konfeti)
   → Fokur çaydanlık → kepçe asansörü → kalıp rafı (s11): kalp kalıbı ve hapşıran karabiber kavanozu. Zemin yolu hep açık:
   tezgâhın altından yürünür, yerdeki ters tencereler davul olur (Bilbo kuyruğuyla da çalar).
   Feza x ≥ 21800 olunca mutfak uyanır: Babaanne el çırpar, tencereler, kepçe, davullar ve Fokur gözlerini açıp esner.
   Hiçbir dokunuş yutulmaz; kalıp rafından inişte (280 birim) yumuşak "pof".
   SES16: p_mt_uyan = "Mutfak uyandı! Tencere kapaklarında zıpla."
   SES16: p_mt_kepce = "Kepçeye bin, yukarı çıkalım!"
   SES16: p_mt_kalip = "Kalp kalıbını buldun! Pişi kalp olabilir."
   SES16: p_mt_koro = "Tencereler hep birlikte şarkı söylüyor!"   (yeni öneri)
   SES16: p_mt_hapsu = "Çok yaşa, Feza!"   (yeni öneri) */
'use strict';
(function () {
  if (typeof BOLUM_NO === 'undefined' || BOLUM_NO !== 16 || !window.MUTFAK16) return;
  const M = MUTFAK16, X = M.X, ZEMIN = 720, PI2 = Math.PI * 2, KONTUR = '#5a3d34', KREM = '#fff3d6';

  // ══════════ Yerler (dünya birimi; §5 Z7b) ══════════
  const C0 = X.canli0, C1 = X.canli1, UYAN_X = C0 + 8;
  const CEK = [{ x: 21960, w: 72, h: 40 }, { x: 22040, w: 72, h: 80 }], CEK_YAKIN = 200, CEK_SN = .4;
  const DOLAP = { x0: 21914, x1: 22084 };
  const TEZGAH = { x0: 22080, x1: 22680, y: 640, kalin: 16 };
  const KAPAK_X = [22180, 22300, 22420, 22540], KAPAK = { w: 60, h: 12, guc: 760, zincir: 2.4, koroAra: 6 };
  const KEPCE = { x: 22720, w: 76, h: 12, alt: 640, ust: 438, bekle: 1.6, yol: 2.6, sap: 210, makara: 150 };
  const KEPCE_DONGU = 2 * (KEPCE.bekle + KEPCE.yol);
  const RAF2 = { x0: 22760, x1: 23000, y: 440 };
  const FOKUR = { x: 22620, y: 640 }, KALIP = { x: 22860, y: 440 }, BIBER = { x: 22940, y: 440 };
  const DAVUL = [22240, 22360, 22480].map((x, i) => ({ x, i, ez: 0, ezV: 0, son: -9, gecti: false }));
  const DAVUL_SES = ['dum', 'tok', 'tek'];
  const TENCERE = KAPAK_X.map((x, i) => ({ x, i, gul: 0, ez: 0, ezV: 0 }));
  const BAKIR = '#d0864f', BAKIR_A = '#f0b27a', BAKIR_K = '#a3603a';

  // ══════════ Geometri ══════════
  M.raf(552, 566, 16, 'kendi');   // tezgâh üstü
  M.raf(569, 574, 11, 'kendi');   // kalıp rafı

  // ══════════ Yardımcılar ══════════
  const sfx = (ad, o) => { try { if (window.MZ16 && typeof MZ16.sfx === 'function') MZ16.sfx(ad, o); } catch (e) {} };
  let notaSira = 0;
  function nota(x, y) {
    try { if (window.MZ16) { if (typeof MZ16.nota === 'function') MZ16.nota(notaSira); else if (MZ16.dokun) MZ16.dokun('kasik', notaSira); } } catch (e) {}
    notaSira++; if (Number.isFinite(x)) M.fx.nota(x, y, 1);
  }
  const dendi = {};
  const de = k => { if (dendi[k]) return; dendi[k] = true; M.soyle(k); };
  const E = () => window.ESLER16 || null;
  function tepki(kim, ne, sn, o) { const e = E(); if (e && e.tepki) { try { e.tepki(kim, ne, sn, o); } catch (er) {} } }
  const dokunOlay = ad => OLAY.emit('mt16Dokun', { ad });
  const gorunur = (x0, x1) => x1 > cam.x - 400 && x0 < cam.x + VW + 400;
  const k01 = v => v < 0 ? 0 : v > 1 ? 1 : v;
  const yay = v => smooth(k01(v));
  function hata(ad, e) { if (typeof omHataBildir === 'function') omHataBildir('mutfak16.canli.' + ad, e); }
  let sonEtk = -99; const etk = () => { sonEtk = M.zaman; };
  const ustunde = o => window.OYUN && OYUN.ustundeki === o;
  function yayAdim(o, dt, k, d) { o.ezV += (-o.ez * k - o.ezV * d) * dt; o.ez += o.ezV * dt; }

  // ══════════ Önbellek tuvalleri (gradyan yalnız burada) ══════════
  const RESIM = {}, OLC_B = 1.5, OLC_K = 2.5;
  function resim(ad, x0, y0, w, h, olc, fn) {
    let r = RESIM[ad]; if (r) return r;
    const cv2 = document.createElement('canvas'); cv2.width = Math.ceil(w * olc); cv2.height = Math.ceil(h * olc);
    const c = cv2.getContext('2d'); c.scale(olc, olc); c.translate(-x0, -y0); c.lineJoin = 'round'; c.lineCap = 'round';
    try { fn(c); } catch (e) { hata('resim.' + ad, e); }
    r = RESIM[ad] = { cv: cv2, x0, y0, w, h }; return r;
  }
  const dikey = (c, y0, y1, rk) => { const gr = c.createLinearGradient(0, y0, 0, y1); rk.forEach((r, i) => gr.addColorStop(i / (rk.length - 1), r)); return gr; };
  const yatay = (c, x0, x1, rk) => { const gr = c.createLinearGradient(x0, 0, x1, 0); rk.forEach((r, i) => gr.addColorStop(i / (rk.length - 1), r)); return gr; };
  function rr(c, x, y, w, h, r) { c.beginPath(); c.roundRect(x, y, w, h, r); }
  function cizgi(c, w) { c.strokeStyle = KONTUR; c.lineWidth = w || 2.5; c.stroke(); }
  const YAP = {};
  // Kasap tahtası tezgâh: kalın ahşap üst (krem kenar = basılır), iki tornalı ayak; altından yürünür. Tencerelerin ağız halkaları üstte.
  YAP.tezgah = () => resim('tezgah', 22070, 630, 624, 92, OLC_B, c => {
    for (const ax of [22094, 22666]) {
      c.beginPath(); c.moveTo(ax - 8, 656); c.lineTo(ax + 8, 656); c.quadraticCurveTo(ax + 4, 676, ax + 7, 690); c.quadraticCurveTo(ax + 10, 704, ax + 6, 720); c.lineTo(ax - 6, 720); c.quadraticCurveTo(ax - 10, 704, ax - 7, 690); c.quadraticCurveTo(ax - 4, 676, ax - 8, 656); c.closePath();
      c.fillStyle = yatay(c, ax - 9, ax + 9, ['#a8774f', '#d4a172', '#a8774f']); c.fill(); cizgi(c, 2);
    }
    rr(c, 22086, 654, 588, 8, 3); c.fillStyle = '#b98557'; c.fill(); cizgi(c, 2);
    rr(c, TEZGAH.x0 - 4, TEZGAH.y, TEZGAH.x1 - TEZGAH.x0 + 8, TEZGAH.kalin, 4); c.fillStyle = dikey(c, 640, 656, ['#e6b884', '#d29e68', '#b98557']); c.fill(); cizgi(c);
    c.strokeStyle = 'rgba(140,90,50,.35)'; c.lineWidth = 1.2;
    for (let x = TEZGAH.x0 + 30; x < TEZGAH.x1; x += 44) { c.beginPath(); c.moveTo(x, 646); c.lineTo(x + 18, 646); c.moveTo(x + 10, 651); c.lineTo(x + 34, 651); c.stroke(); }
    for (const kx of KAPAK_X) { c.fillStyle = BAKIR_K; c.beginPath(); c.ellipse(kx, 641.5, 33, 3.2, 0, 0, PI2); c.fill(); }
    c.fillStyle = KREM; c.fillRect(TEZGAH.x0 - 2, TEZGAH.y, TEZGAH.x1 - TEZGAH.x0 + 4, 3.5);
  });
  // Mint merdiven dolabı (çekmecelerin gövdesi; arka düzlem, basılmaz)
  YAP.dolap = () => resim('dolap', 21906, 624, 186, 98, OLC_B, c => {
    c.beginPath(); c.moveTo(DOLAP.x0, 720); c.lineTo(DOLAP.x0, 676); c.quadraticCurveTo(DOLAP.x0, 672, DOLAP.x0 + 4, 672); c.lineTo(22000, 672); c.lineTo(22000, 636);
    c.quadraticCurveTo(22000, 632, 22004, 632); c.lineTo(DOLAP.x1 - 4, 632); c.quadraticCurveTo(DOLAP.x1, 632, DOLAP.x1, 636); c.lineTo(DOLAP.x1, 720); c.closePath();
    c.fillStyle = dikey(c, 632, 720, ['#bfe8d8', '#97d3bd', '#76b8a1']); c.fill(); cizgi(c);
    c.fillStyle = '#e8f7ef'; c.fillRect(DOLAP.x0 + 3, 673, 22000 - DOLAP.x0 - 3, 2.5); c.fillRect(22003, 633, DOLAP.x1 - 22006, 2.5);
    c.fillStyle = 'rgba(60,110,95,.35)'; for (const [a, b, y] of [[21924, 21996, 679], [22004, 22076, 639]]) c.fillRect(a, y, b - a, 718 - y);
  });
  // Kalıp rafı (s11): ahşap tahta, krem kenar, iki konsol
  YAP.raf2 = () => resim('raf2', 22750, 434, 260, 60, OLC_B, c => {
    for (const bx of [22790, 22968]) { c.beginPath(); c.moveTo(bx - 4, 452); c.lineTo(bx + 4, 452); c.lineTo(bx + 4, 486); c.quadraticCurveTo(bx - 2, 470, bx - 22, 454); c.closePath(); c.fillStyle = '#b98557'; c.fill(); cizgi(c, 2); }
    rr(c, RAF2.x0 - 4, RAF2.y, RAF2.x1 - RAF2.x0 + 8, 12, 3); c.fillStyle = dikey(c, 440, 452, ['#e3b47f', '#bf8b5c']); c.fill(); cizgi(c);
    c.fillStyle = KREM; c.fillRect(RAF2.x0 - 2, RAF2.y, RAF2.x1 - RAF2.x0 + 4, 3.5);
  });
  // Tencere göbeği (tezgâhın altından görünen bakır karın; yüz karede)
  YAP.tencere = () => resim('tencere', -40, -6, 80, 50, OLC_K, c => {
    c.beginPath(); c.moveTo(-34, 0); c.lineTo(34, 0); c.bezierCurveTo(36, 30, 22, 40, 0, 40); c.bezierCurveTo(-22, 40, -36, 30, -34, 0); c.closePath();
    c.fillStyle = yatay(c, -34, 34, [BAKIR_K, BAKIR_A, BAKIR, BAKIR_K]); c.fill(); cizgi(c, 2.2);
    c.fillStyle = 'rgba(255,240,215,.45)'; c.beginPath(); c.ellipse(-16, 12, 5, 10, .2, 0, PI2); c.fill();
    for (const s of [-1, 1]) { c.beginPath(); c.arc(s * 37, 6, 5, 0, PI2); c.strokeStyle = BAKIR_K; c.lineWidth = 3; c.stroke(); }
  });
  // Tencere kapağı: kubbe, tokmak
  YAP.kapak = () => resim('kapak', -34, -24, 68, 28, OLC_K, c => {
    c.beginPath(); c.moveTo(-31, 0); c.quadraticCurveTo(-30, -12, 0, -13); c.quadraticCurveTo(30, -12, 31, 0); c.closePath();
    c.fillStyle = dikey(c, -13, 0, [BAKIR_A, BAKIR, BAKIR_K]); c.fill(); cizgi(c, 2);
    c.fillStyle = KREM; c.beginPath(); c.ellipse(-8, -9, 12, 2.2, -.1, 0, PI2); c.fill();
    rr(c, -6, -20, 12, 8, 4); c.fillStyle = '#7a4b35'; c.fill(); cizgi(c, 1.8);
  });
  // Fokur çaydanlık: mercan emaye, beyaz puantiye, solda emzik, üstte sap
  YAP.fokur = () => resim('fokur', -50, -76, 100, 80, OLC_K, c => {
    c.strokeStyle = '#7a4b35'; c.lineWidth = 5; c.beginPath(); c.moveTo(-18, -44); c.quadraticCurveTo(0, -74, 18, -44); c.stroke();
    c.beginPath(); c.moveTo(-26, -20); c.quadraticCurveTo(-40, -24, -46, -42); c.lineTo(-40, -44); c.quadraticCurveTo(-34, -32, -22, -30); c.closePath();
    c.fillStyle = '#e77a6a'; c.fill(); cizgi(c, 2);
    c.beginPath(); c.ellipse(0, -22, 30, 22, 0, 0, PI2); c.fillStyle = dikey(c, -44, 0, ['#f6a596', '#e77a6a', '#c95b4e']); c.fill(); cizgi(c);
    c.fillStyle = 'rgba(255,255,255,.8)'; for (const [px, py] of [[-18, -32], [14, -36], [20, -14], [-22, -10], [2, -40]]) { c.beginPath(); c.arc(px, py, 2.4, 0, PI2); c.fill(); }
    rr(c, -14, -48, 28, 7, 3); c.fillStyle = '#d96c5e'; c.fill(); cizgi(c, 1.8);
    c.fillStyle = '#7a4b35'; c.beginPath(); c.arc(0, -51, 3.5, 0, PI2); c.fill();
    c.fillStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.ellipse(-14, -30, 6, 3, -.7, 0, PI2); c.fill();
  });
  // Kepçe kâsesi (asansör): ahşap, ağzı düz (Feza'nın bastığı yer krem kenarlı)
  YAP.kepce = () => resim('kepce', -42, -4, 84, 36, OLC_K, c => {
    c.beginPath(); c.moveTo(-38, 0); c.lineTo(38, 0); c.bezierCurveTo(36, 22, 16, 30, 0, 30); c.bezierCurveTo(-16, 30, -36, 22, -38, 0); c.closePath();
    c.fillStyle = dikey(c, 0, 30, ['#e8bd86', '#d29e68', '#a8774f']); c.fill(); cizgi(c, 2.4);
    c.fillStyle = KREM; c.fillRect(-37, 0, 74, 3.5);
  });
  // Kalp kalıbı (bakır) ve karabiber kavanozu
  YAP.kalip = () => resim('kalip', -24, -36, 48, 40, OLC_K, c => {
    c.beginPath(); c.moveTo(0, -2); c.bezierCurveTo(-24, -14, -16, -36, 0, -24); c.bezierCurveTo(16, -36, 24, -14, 0, -2); c.closePath();
    c.fillStyle = 'rgba(255,224,190,.55)'; c.fill(); c.strokeStyle = BAKIR; c.lineWidth = 5; c.stroke(); c.strokeStyle = KONTUR; c.lineWidth = 1.4; c.stroke();
    c.strokeStyle = BAKIR_A; c.lineWidth = 1.5; c.beginPath(); c.moveTo(-10, -26); c.quadraticCurveTo(-6, -29, -3, -25); c.stroke();
  });
  YAP.biber = () => resim('biber', -16, -46, 32, 48, OLC_K, c => {
    rr(c, -12, -32, 24, 32, 6); c.fillStyle = 'rgba(224,236,240,.85)'; c.fill(); cizgi(c, 2);
    c.fillStyle = '#4a3a34'; for (let i = 0; i < 26; i++) { const px = -9 + (i * 7.3) % 18, py = -3 - ((i * 3.7) % 13); c.beginPath(); c.arc(px, py, 1.5, 0, PI2); c.fill(); }
    c.fillStyle = 'rgba(255,255,255,.6)'; c.fillRect(-9, -29, 3, 20);
  });
  YAP.biberKapak = () => resim('biberKapak', -16, -12, 32, 14, OLC_K, c => {
    rr(c, -13, -8, 26, 8, 3); c.fillStyle = dikey(c, -8, 0, ['#ef7a6a', '#c9483e']); c.fill(); cizgi(c, 1.8);
    c.fillStyle = '#fff3d6'; c.beginPath(); c.arc(0, -9, 2.6, 0, PI2); c.fill(); cizgi(c, 1.2);
  });
  YAP.davul = () => resim('davul', -32, -40, 64, 42, OLC_K, c => {   // ters tencere
    c.beginPath(); c.moveTo(-26, 0); c.lineTo(-22, -28); c.quadraticCurveTo(0, -36, 22, -28); c.lineTo(26, 0); c.closePath();
    c.fillStyle = yatay(c, -26, 26, [BAKIR_K, BAKIR_A, BAKIR, BAKIR_K]); c.fill(); cizgi(c, 2);
    rr(c, -29, -3, 58, 5, 2); c.fillStyle = BAKIR_K; c.fill(); cizgi(c, 1.6);
    c.fillStyle = 'rgba(255,240,215,.45)'; c.beginPath(); c.ellipse(-11, -18, 3.5, 7, .15, 0, PI2); c.fill();
  });
  const YAP_SIRA = ['tezgah', 'dolap', 'raf2', 'tencere', 'kapak', 'fokur', 'kepce', 'kalip', 'biber', 'biberKapak', 'davul'];
  const R = ad => RESIM[ad] || YAP[ad]();
  function bas(ad, x, y, sx, sy) { const r = R(ad); g.drawImage(r.cv, x + r.x0 * (sx || 1), y + r.y0 * (sy || 1), r.w * (sx || 1), r.h * (sy || 1)); }
  const yerinde = ad => { const r = R(ad); g.drawImage(r.cv, r.x0, r.y0, r.w, r.h); };
  function isit() { if (cam.x + VW < C0 - 1800 || cam.x > C1 + 400) return; for (const ad of YAP_SIRA) if (!RESIM[ad]) { YAP[ad](); return; } }

  // ══════════ Uyanış ve yüzler ══════════
  let uyanT = null;   // null: uyuyor
  const UYAN = { tencere: .15, kepce: .35, davul: .25, fokur: .55, biber: .7 };
  // goz 0..1 (açıklık), agiz 0 gülümseme → 1 esneme/şarkı ("o"), sev: mutlu kısık göz, bak: göz bebeği
  function gozAcik(gec, i, tm) {
    if (uyanT === null) return 0;
    const u = M.zaman - uyanT - gec - (i || 0) * .1;
    if (u < 0) return 0;
    const kirp = ((tm + (i || 0) * 1.3) % 3.8) < .12 ? .1 : 1;
    return Math.min(yay(u / .3), kirp);
  }
  function esneme(gec, i) { if (uyanT === null) return 0; const u = M.zaman - uyanT - gec - (i || 0) * .1 - .3; return u > 0 && u < .9 ? Math.sin(Math.PI * u / .9) : 0; }
  let koroT = -99;
  const koroda = () => M.zaman - koroT < 2.2;
  function sarki(i, tm) { return koroda() ? .35 + .35 * Math.sin(tm * 14 + i * 1.7) : 0; }
  function yuz(x, y, k, goz, agiz, sev, bak) {
    g.fillStyle = KONTUR; g.strokeStyle = KONTUR; g.lineWidth = 1.3 * k;
    for (const s of [-1, 1]) {
      const ex = x + s * 4.6 * k + (bak || 0) * k;
      if (sev > .5) { g.beginPath(); g.arc(ex, y, 2 * k, 1.15 * Math.PI, 1.85 * Math.PI); g.stroke(); }
      else if (goz < .3) { g.beginPath(); g.arc(ex, y - 1 * k, 2 * k, .15 * Math.PI, .85 * Math.PI); g.stroke(); }
      else { g.beginPath(); g.ellipse(ex, y - 1 * k, 1.8 * k, 2.4 * k * goz, 0, 0, PI2); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(ex + .6 * k, y - 1.9 * k, .6 * k, 0, PI2); g.fill(); g.fillStyle = KONTUR; }
    }
    g.globalAlpha = .55 + .3 * (sev || 0); g.fillStyle = '#f29a9a'; g.beginPath(); g.ellipse(x - 7.5 * k, y + 2.4 * k, 2.2 * k, 1.4 * k, 0, 0, PI2); g.ellipse(x + 7.5 * k, y + 2.4 * k, 2.2 * k, 1.4 * k, 0, 0, PI2); g.fill(); g.globalAlpha = 1;
    if (agiz > .08) { g.fillStyle = '#8a4a44'; g.beginPath(); g.ellipse(x, y + 4 * k, 1.6 * k * (1 + agiz * .4), 2.6 * k * agiz, 0, 0, PI2); g.fill(); }
    else { const w = sev > .5 ? 3 : 2; g.beginPath(); g.arc(x, y + 2.2 * k, w * k, .2 * Math.PI, .8 * Math.PI); g.stroke(); }
  }
  function uyuyorBalon(x, y, tm, i) {   // uyurken minik nefes kabarcıkları (yazı yok)
    if (uyanT !== null) return;
    const u = (tm * .45 + i * .37) % 1; g.globalAlpha = .5 * Math.sin(Math.PI * u); g.strokeStyle = '#ffffff'; g.lineWidth = 1.4;
    g.beginPath(); g.arc(x + 6 + u * 8, y - 6 - u * 22, 2 + u * 4, 0, PI2); g.stroke(); g.globalAlpha = 1;
  }
  function buhar(x, y, tm, n, boy, a) {
    g.lineWidth = 2; g.strokeStyle = '#fffaf0';
    for (let i = 0; i < n; i++) {
      const u = (tm * .38 + i / n) % 1, dx = Math.sin(tm * 1.3 + i * 2) * 3; g.globalAlpha = (a || .5) * Math.sin(u * Math.PI);
      g.beginPath(); g.moveTo(x + i * 7 - 7, y - boy * u); g.bezierCurveTo(x + i * 7 - 12 + dx, y - boy * u - 8, x + i * 7 - 2 + dx, y - boy * u - 14, x + i * 7 - 7 + dx, y - boy * u - 22); g.stroke();
    }
    g.globalAlpha = 1;
  }

  // ══════════ Parçacıklar (konfeti, karabiber, buhar kalbi; sabit havuz, olay başına ≤ 12) ══════════
  const PAR = Array.from({ length: 36 }, () => ({ t: 1, omur: 1, x: 0, y: 0, vx: 0, vy: 0, g: 0, renk: '', tip: 0, boy: 3, don: 0 }));
  const KONFETI = ['#ff9cc4', '#ffe48b', '#8fd6b4', '#8cc8ee', '#b9a2e6', '#f4a58f'];
  const T_KONFETI = 0, T_BIBER = 1, T_KALP = 2;
  function parca(x, y, vx, vy, gr, omur, renk, tip, boy) {
    const p = PAR.find(q => q.t >= q.omur); if (!p) return;
    p.x = x; p.y = y; p.vx = vx; p.vy = vy; p.g = gr; p.t = 0; p.omur = omur; p.renk = renk; p.tip = tip; p.boy = boy; p.don = Math.random() * PI2;
  }
  function parcaAdim(dt) { for (const p of PAR) { if (p.t >= p.omur) continue; p.t += dt; p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.don += dt * 6; } }
  function kalpYol(x, y, s) { g.moveTo(x, y + s * .7); g.bezierCurveTo(x - s * 1.3, y - s * .2, x - s * .6, y - s * 1.2, x, y - s * .45); g.bezierCurveTo(x + s * .6, y - s * 1.2, x + s * 1.3, y - s * .2, x, y + s * .7); }
  function parcaCiz() {
    for (const p of PAR) {
      if (p.t >= p.omur) continue;
      const u = p.t / p.omur; g.globalAlpha = 1 - u * u; g.fillStyle = p.renk;
      if (p.tip === T_KONFETI) { g.save(); g.translate(p.x, p.y); g.rotate(p.don); g.fillRect(-p.boy, -p.boy * .5, p.boy * 2, p.boy); g.restore(); }
      else if (p.tip === T_BIBER) { g.beginPath(); g.arc(p.x, p.y, p.boy * (1 + u), 0, PI2); g.fill(); }
      else { g.globalAlpha = (1 - u) * .85; g.beginPath(); kalpYol(p.x, p.y, p.boy * (1 + u * .6)); g.fill(); g.strokeStyle = 'rgba(255,170,190,.8)'; g.lineWidth = 1.4; g.stroke(); }
    }
    g.globalAlpha = 1;
  }

  // ══════════ Çekmeceler (Feza 200 birime gelince .4 sn'de açılır; o ana kadar aktif=false) ══════════
  TUR.kaydet('k16Cekmece', {
    kur(o) { o.ac = 0; o.acik = false; o.salla = 0; o.kasik = 0; },
    guncelle(o, dt) {
      if (!(dt > 0)) return;
      if (!o.acik && Math.abs(P.x - o.x) < CEK_YAKIN && DURUM === 'oyun') { o.acik = true; o.kasik = 1; sfx('tok'); M.fx.pof(o.x, ZEMIN - o.cisim.h, 'pof', 3); }
      o.ac = o.acik ? Math.min(1, o.ac + dt / CEK_SN) : o.ac;
      o.cisim.aktif = o.ac >= .6;
      o.salla = Math.max(0, o.salla - dt * 1.6); o.kasik = Math.max(0, o.kasik - dt * .7);
    },
    ciz(o, tm) {
      if (!gorunur(o.x - 50, o.x + 50)) return;
      const k = yay(o.ac), w = o.cisim.w, top = ZEMIN - o.cisim.h, tit = Math.sin(o.salla * 30) * o.salla * 3;
      const ust = top + tit * .3, bant = 10 * k, on0 = ust + 2 + bant, ow = w + 6 * k;
      if (k > .02) {   // çekmecenin içi (üstten görünen açık bant) ve sallanan kaşıklar
        g.fillStyle = '#e9d2a8'; g.fillRect(o.x - ow / 2 + 3, ust, ow - 6, bant + 2);
        const kas = Math.sin(tm * 9) * .35 * Math.max(o.kasik, o.salla) + .08 * Math.sin(tm * 1.7 + o.x);
        for (const [dx, r] of [[-14, -.25], [12, .2]]) {
          g.save(); g.translate(o.x + dx, ust + bant * .8); g.rotate(r + kas * (dx < 0 ? 1 : -1));
          g.strokeStyle = '#c99a63'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -14 * k); g.stroke();
          g.fillStyle = '#e2b47b'; g.beginPath(); g.ellipse(0, -18 * k, 4.5, 6 * k, 0, 0, PI2); g.fill(); g.strokeStyle = KONTUR; g.lineWidth = 1.3; g.stroke();
          if (k > .6) { g.fillStyle = KONTUR; g.beginPath(); g.arc(-1.6, -19 * k, .9, 0, PI2); g.arc(1.6, -19 * k, .9, 0, PI2); g.fill(); }
          g.restore();
        }
      }
      g.fillStyle = k > .02 ? '#a6dcc8' : '#9ed6c1';
      g.beginPath(); g.roundRect(o.x - ow / 2, on0, ow, ZEMIN - 2 - on0, 4); g.fill(); g.strokeStyle = KONTUR; g.lineWidth = 2.2; g.stroke();
      g.fillStyle = '#d7a64e'; g.beginPath(); g.arc(o.x, (on0 + ZEMIN) / 2, 4, 0, PI2); g.fill(); g.lineWidth = 1.4; g.stroke();
      if (k > .02) { g.fillStyle = KREM; g.fillRect(o.x - ow / 2 + 2, ust, ow - 4, 3.5 * k); }
    }
  });
  const cekmeceler = CEK.map((c, i) => M.nesne('k16Cekmece', Math.floor(c.x / T), ZEMIN, { x: c.x, i, cisim: { w: c.w, h: c.h, tip: 'ustten', aktif: false } }));

  // ══════════ Tencere kapakları (otomatik zıplatıcı, guc 760, tepe 498) ══════════
  let kapakZinciri = 0, sonKapakT = -9;
  function kapakZipla(o) {
    if (M.zaman - o.zipT < .15) return;
    M.zipla(o, KAPAK.guc); o.hopV = -150; sfx('boing'); nota(o.x, 600); etk();
    const t = TENCERE[o.i]; t.gul = 1; t.ezV += 6;
    M.fx.pof(o.x + (Math.random() - .5) * 30, 626, 'kopuk', 4);
    kapakZinciri = M.zaman - sonKapakT < KAPAK.zincir ? kapakZinciri + 1 : 1; sonKapakT = M.zaman;
    if (kapakZinciri >= 3 && M.zaman - koroT > KAPAK.koroAra) koro();
  }
  TUR.kaydet('k16Kapak', {
    kur(o) { o.zipT = -9; o.hop = 0; o.hopV = 0; },
    ustune(o) { kapakZipla(o); },
    guncelle(o, dt) {
      if (!(dt > 0)) return;
      o.hopV += 1400 * dt; o.hop = Math.min(0, o.hop + o.hopV * dt); if (o.hop === 0 && o.hopV > 0) { if (o.hopV > 200) sfx('tik'); o.hopV = 0; }
      if (ustunde(o) && P.ground) kapakZipla(o);   // tezgâhtan yürüyerek çıkınca (h 12 ≤ 16)
    },
    ciz(o, tm) {
      if (!gorunur(o.x - 40, o.x + 40)) return;
      const nefes = uyanT === null ? Math.sin(tm * 1.4 + o.i) * .6 : Math.sin(tm * 3 + o.i) * .8;
      bas('kapak', o.x, 640 + o.hop - Math.max(0, nefes));
    }
  });
  KAPAK_X.forEach((x, i) => M.nesne('k16Kapak', Math.floor(x / T), TEZGAH.y, { x, i, cisim: { w: KAPAK.w, h: KAPAK.h, tip: 'ustten', aktif: true } }));
  function koro() {
    koroT = M.zaman; OLAY.emit('mt16Koro');
    try { if (window.MZ16 && typeof MZ16.ezgi === 'function') MZ16.ezgi(); } catch (e) {}
    for (let i = 0; i < 12; i++) { const t = TENCERE[i % 4]; parca(t.x + (Math.random() - .5) * 30, 628, (Math.random() - .5) * 140, -260 - Math.random() * 160, 420, 1.6, KONFETI[i % KONFETI.length], T_KONFETI, 3 + Math.random() * 2); }
    tepki('ba', 'el_salla', .7); dansT = M.zaman;
    de('p_mt_koro');
  }
  let dansT = -99, dansIkinci = false;

  // ══════════ Kepçe asansörü (640 ↔ 438; altta 1,6 sn bekler, 2,6 sn'de çıkar, üstte 1,6 sn bekler, 2,6 sn'de iner; 78 birim/sn) ══════════
  function kepceUst(f) {
    const b = KEPCE.bekle, y = KEPCE.yol;
    if (f < b) return KEPCE.alt;
    if (f < b + y) return lerp(KEPCE.alt, KEPCE.ust, (f - b) / y);
    if (f < 2 * b + y) return KEPCE.ust;
    return lerp(KEPCE.ust, KEPCE.alt, (f - 2 * b - y) / y);
  }
  TUR.kaydet('k16Kepce', {
    kur(o) { o.faz = 0; o.ust = KEPCE.alt; o.y = KEPCE.alt + KEPCE.h; o.cisim.dx = 0; o.cisim.dy = 0; o.binildi = 0; },
    guncelle(o, dt) {
      if (!(dt > 0)) { o.cisim.dx = o.cisim.dy = 0; return; }
      const once = o.faz; o.faz = (o.faz + dt) % KEPCE_DONGU;
      const yeni = kepceUst(o.faz);
      o.cisim.dx = 0; o.cisim.dy = yeni - o.ust; o.ust = yeni; o.y = yeni + KEPCE.h;
      const b = KEPCE.bekle, y = KEPCE.yol, ustte = ustunde(o);
      if (ustte && ((once < b + y && o.faz >= b + y) || (once > o.faz))) sfx('cin');   // durunca "çın"
      o.binildi = ustte ? Math.min(1, o.binildi + dt * 4) : Math.max(0, o.binildi - dt * 2);
      if (ustte) etk();
    },
    ciz(o, tm) {
      if (!gorunur(o.x - 60, o.x + 60)) return;
      const ust = o.ust, sapUst = ust - KEPCE.sap;
      g.strokeStyle = '#c9b48f'; g.lineWidth = 2.2; g.beginPath(); g.moveTo(o.x, KEPCE.makara); g.lineTo(o.x, sapUst); g.stroke();   // ip
      g.fillStyle = '#b98557'; g.beginPath(); g.arc(o.x, KEPCE.makara, 13, 0, PI2); g.fill(); g.strokeStyle = KONTUR; g.lineWidth = 2; g.stroke();   // makara
      g.fillStyle = '#7a4b35'; g.beginPath(); g.arc(o.x, KEPCE.makara, 4, 0, PI2); g.fill();
      g.save(); g.translate(o.x, KEPCE.makara); g.rotate(-o.ust / 13); g.strokeStyle = '#8a5a3a'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(-10, 0); g.lineTo(10, 0); g.stroke(); g.restore();
      g.beginPath(); g.roundRect(o.x - 5, sapUst, 10, KEPCE.sap + 2, 5); g.fillStyle = '#d9a774'; g.fill(); g.strokeStyle = KONTUR; g.lineWidth = 2; g.stroke();
      g.fillStyle = '#c99a63'; g.beginPath(); g.arc(o.x, sapUst + 6, 3, 0, PI2); g.fill();
      if (window.DEV16 && DEV16.golge) DEV16.golge(o.x, ZEMIN, 60 + (ust - KEPCE.ust) * .1);
      bas('kepce', o.x, ust);
      yuz(o.x, ust + 15, 1.15, gozAcik(UYAN.kepce, 0, tm), esneme(UYAN.kepce, 0) || sarki(5, tm), o.binildi, 0);
    }
  });
  M.nesne('k16Kepce', 568, KEPCE.alt + KEPCE.h, { x: KEPCE.x, cisim: { w: KEPCE.w, h: KEPCE.h, tip: 'ustten', aktif: true, dx: 0, dy: 0 } });

  // ══════════ Durum ══════════
  const FOK = { t: 9, ez: 0, ezV: 0, kendi: false };
  const KLP = { alindi: false, salla: 0 };
  const BIB = { t: 9, ez: 0, ezV: 0, fezaT: -9, soz: false, sozT: -1 };
  let hapsuT = -99, havaY = 720, havadaydi = false;

  function fokurOt() {
    if (FOK.t < 2) return;
    FOK.t = 0; FOK.ezV -= 8; sfx('dudu'); dokunOlay('fokur'); etk();
    for (let i = 0; i < 3; i++) parca(FOKUR.x - 44 + i * 3, FOKUR.y - 46 - i * 6, -20 + i * 14, -60 - i * 15, -10, 1.6 + i * .2, '#ffffff', T_KALP, 6 + i * 1.5);
  }
  function biberHapsu() {
    if (BIB.t < 3) return;
    BIB.t = 0; BIB.ezV += 9; sfx('hapsu'); dokunOlay('biber'); etk();
    const yon = P.x < BIBER.x ? -1 : 1;
    for (let i = 0; i < 10; i++) parca(BIBER.x + yon * 6, BIBER.y - 40, yon * (60 + Math.random() * 110), -40 - Math.random() * 60, 60, .9 + Math.random() * .4, i % 2 ? '#5b4a44' : '#8a7a70', T_BIBER, 1.3 + Math.random());
    if (Math.abs(P.x - BIBER.x) < 320) BIB.fezaT = M.zaman + .5;
  }
  function kalipAl() {
    if (KLP.alindi) return;
    KLP.alindi = true; V16.kalipKalp = true; etk();
    M.sepeteAt('kalp', KALIP.x, KALIP.y - 20, { renk: M.renk && M.renk.kalp, sure: 1.1 });
    M.fx.yildiz(KALIP.x, KALIP.y - 20); sfx('ting'); de('p_mt_kalip'); tepki('ba', 'alkis', 1);
  }
  function davulVur(d, guc) {
    if (M.zaman - d.son < .25) return;
    d.son = M.zaman; d.ezV += 9 * guc; sfx(DAVUL_SES[d.i], { ses: guc }); M.fx.nota(d.x, 676, 1);
  }

  // ══════════ Feza'nın hapşırığı (ESLER, Feza'nın başına 1 sn; x, y = başın tepesi) ══════════
  function hapsuCiz(c, x, y, yon) {
    const u = k01((M.zaman - hapsuT) / 1), f = yon || 1; if (u >= 1) return;
    const bx = x + f * (16 + 26 * u), by = y + 30;
    c.globalAlpha = 1 - u;
    c.fillStyle = '#ffffff'; c.strokeStyle = 'rgba(90,61,52,.5)'; c.lineWidth = 1.2;
    for (const [dx, dy, r] of [[0, 0, 7], [f * 8, -5, 5.5], [f * 9, 5, 5], [f * 15, 0, 4]]) { c.beginPath(); c.arc(bx + dx * (1 + u), by + dy * (1 + u), r * (.6 + u * .8), 0, PI2); c.fill(); c.stroke(); }
    c.strokeStyle = KONTUR; c.lineWidth = 1.6;
    for (const a of [-.5, 0, .5]) { c.beginPath(); c.moveTo(x - f * 10, y + 12 + a * 14); c.lineTo(x - f * (16 + 4 * u), y + 10 + a * 18); c.stroke(); }   // sarsılma çizgileri
    c.globalAlpha = 1;
  }
  if (E() && E().susCiz) E().susCiz('hapsu', hapsuCiz);

  // ══════════ Durak ══════════
  M.durak({
    ad: 'canli', x0: C0 / T, x1: C1 / T,
    adim(dt) {
      isit();
      parcaAdim(dt);
      FOK.t += dt; BIB.t += dt; yayAdim(FOK, dt, 160, 8); yayAdim(BIB, dt, 180, 9); KLP.salla = Math.max(0, KLP.salla - dt);
      for (const t of TENCERE) { t.gul = Math.max(0, t.gul - dt * .65); yayAdim(t, dt, 170, 8); }
      for (const d of DAVUL) yayAdim(d, dt, 220, 9);
      if (DURUM !== 'oyun') return;
      if (uyanT === null && P.x >= UYAN_X) {   // uyanış
        if (M.atla && M.zaman < .5) uyanT = -99;
        else { uyanT = M.zaman; OLAY.emit('mt16Uyan'); tepki('ba', 'alkis', 1.2); de('p_mt_uyan'); sfx('tingir'); }
      }
      if (P.x < C0 - 500 || P.x > C1 + 800) return;
      // Babaanne'nin iki adım dansı (koro): el sallama, ardından alkış
      if (dansT > 0 && M.zaman - dansT > .7 && !dansIkinci) { dansIkinci = true; tepki('ba', 'alkis', .8); }
      if (dansT > 0 && M.zaman - dansT > 2) { dansT = -99; dansIkinci = false; }
      if (P.x >= nx(566) && P.x < C1) de('p_mt_kepce');
      // Fokur kendiliğinden bir kez öter (Feza yanından geçerken)
      if (!FOK.kendi && uyanT !== null && P.x > FOKUR.x - 170) { FOK.kendi = true; fokurOt(); }
      // kalp kalıbı: değince (raf üstünde gövdeyle)
      const rafta = P.y <= RAF2.y + 6 && P.y > RAF2.y - 80;
      if (!KLP.alindi && rafta && Math.abs(P.x - KALIP.x) < 30) kalipAl();
      if (rafta && Math.abs(P.x - BIBER.x) < 24 && P.ground) biberHapsu();
      if (BIB.fezaT > 0 && M.zaman >= BIB.fezaT) {   // ardından Feza da hapşırır
        BIB.fezaT = -9; hapsuT = M.zaman; const e = E(); if (e && e.sus) e.sus('fe', 'hapsu', 1);
        sfx('hapsu'); if (!BIB.soz) { BIB.soz = true; BIB.sozT = M.zaman + .6; }
      }
      if (BIB.soz && BIB.sozT > 0 && M.zaman >= BIB.sozT) { BIB.sozT = -1; de('p_mt_hapsu'); }
      // tencere davulları: Feza yürürken değince, Bilbo kuyruğuyla
      const b = E() && E().bi;
      for (const d of DAVUL) {
        const fezaYakin = P.ground && P.y > ZEMIN - 3 && Math.abs(P.x - d.x) < 18 && Math.abs(P.vx) > 30;
        if (fezaYakin && !d.gecti) { d.gecti = true; davulVur(d, .7); }
        if (Math.abs(P.x - d.x) > 40) d.gecti = false;
        if (b && Math.abs(b.x - 26 * (b.yon || 1) - d.x) < 16 && M.zaman - d.son > .8) davulVur(d, .45);
      }
      // kalıp rafından inişte yumuşak "pof" (en büyük düşüş 280)
      if (!P.ground) { havaY = Math.min(havaY, P.y); havadaydi = true; }
      else { if (havadaydi && P.y >= ZEMIN - 1 && havaY < 470 && P.x > KEPCE.x - 60) { M.fx.pof(P.x, ZEMIN, 'pof', 9); sfx('pof'); } havadaydi = false; havaY = P.y; }
    },
    cizArka(tm) {
      if (gorunur(DOLAP.x0, DOLAP.x1)) yerinde('dolap');
      if (gorunur(TEZGAH.x0, TEZGAH.x1)) {
        for (const t of TENCERE) {   // tezgâhın altından görünen gülen tencere göbekleri
          const s = 1 + t.ez * .05; g.save(); g.translate(t.x, 655); g.scale(1 / s, s); bas('tencere', 0, 0); g.restore();
          yuz(t.x, 672 + t.ez, 1.25, gozAcik(UYAN.tencere, t.i, tm), esneme(UYAN.tencere, t.i) || sarki(t.i, tm), t.gul, 0);
          uyuyorBalon(t.x, 664, tm, t.i);
        }
        yerinde('tezgah');
      }
      if (gorunur(RAF2.x0, RAF2.x1)) yerinde('raf2');
    },
    ciz(tm) {
      if (gorunur(TEZGAH.x0, TEZGAH.x1)) {
        for (const x of KAPAK_X) buhar(x + 4, 622, tm + x, 2, 34, uyanT === null ? .25 : .45);
        for (const d of DAVUL) {   // ters tencere davulları
          const s = 1 - d.ez * .12; g.save(); g.translate(d.x, ZEMIN); g.scale(1 + d.ez * .08, s); bas('davul', 0, 0); g.restore();
          yuz(d.x, ZEMIN - 16 * s, .95, gozAcik(UYAN.davul, d.i, tm), esneme(UYAN.davul, d.i) || sarki(d.i + 4, tm), k01(d.ez), 0);
        }
      }
      if (gorunur(FOKUR.x - 60, FOKUR.x + 60)) {   // Fokur
        const otuyor = FOK.t < .9, s = 1 + FOK.ez * .08;
        buhar(FOKUR.x - 44, FOKUR.y - 46, tm, 2, 26, otuyor ? .8 : .35);
        g.save(); g.translate(FOKUR.x, FOKUR.y); g.scale(1 / s, s); bas('fokur', 0, 0); g.restore();
        yuz(FOKUR.x + 2, FOKUR.y - 22 * s, 1.35, otuyor ? .2 : gozAcik(UYAN.fokur, 0, tm), otuyor ? .9 : (esneme(UYAN.fokur, 0) || sarki(7, tm)), otuyor ? 1 : 0, -.6);
        uyuyorBalon(FOKUR.x + 10, FOKUR.y - 40, tm, 9);
      }
      if (gorunur(RAF2.x0, RAF2.x1)) {
        if (!KLP.alindi) {   // ışıldayan kalp kalıbı (altın hâle)
          const p = .75 + .25 * Math.sin(tm * 4);
          g.fillStyle = '#fff3b4'; for (const [r, a] of [[30, .18], [21, .22]]) { g.globalAlpha = a * p; g.beginPath(); g.arc(KALIP.x, KALIP.y - 18, r, 0, PI2); g.fill(); }
          g.globalAlpha = 1;
          g.save(); g.translate(KALIP.x, KALIP.y + Math.sin(tm * 2.4) * 1.5 - 1.5); g.rotate(Math.sin(KLP.salla * 20) * .2 * KLP.salla); bas('kalip', 0, 0); g.restore();
        }
        const s = 1 + BIB.ez * .14, nefes = BIB.t < .35 ? 1 + .1 * Math.sin(Math.PI * BIB.t / .35) : 1;   // karabiber: önce nefes alır, sonra hapşırır
        g.save(); g.translate(BIBER.x, BIBER.y); g.scale(1 / s, s * nefes); bas('biber', 0, 0); g.restore();
        const kh = BIB.t < .5 ? -Math.sin(Math.PI * BIB.t / .5) * 14 : 0;
        g.save(); g.translate(BIBER.x, BIBER.y - 32 * s * nefes + kh); g.rotate(kh * .02); bas('biberKapak', 0, 0); g.restore();
        const hap = BIB.t < .6;
        yuz(BIBER.x, BIBER.y - 18 * s, .95, hap ? 0 : gozAcik(UYAN.biber, 0, tm), hap ? .9 : 0, hap ? 1 : 0, P.x < BIBER.x ? -.5 : .5);
      }
    },
    cizOn() { parcaCiz(); },
    dokun(x, y) {   // hepsi tepki verir; dokunuş yutulmaz (Feza yürümeye devam eder)
      if (Math.abs(x - FOKUR.x) < 46 && y > FOKUR.y - 80 && y < FOKUR.y + 6) { fokurOt(); return false; }
      if (!KLP.alindi && Math.abs(x - KALIP.x) < 30 && y > KALIP.y - 44 && y < KALIP.y + 6) { KLP.salla = 1; M.fx.yildiz(KALIP.x, KALIP.y - 20); sfx('ting'); etk(); return false; }
      if (Math.abs(x - BIBER.x) < 22 && y > BIBER.y - 50 && y < BIBER.y + 6) { biberHapsu(); return false; }
      for (const o of cekmeceler) if (o.acik && Math.abs(x - o.x) < 40 && y > ZEMIN - o.cisim.h - 26 && y < ZEMIN) { o.salla = 1; sfx('tok'); dokunOlay('cekmece'); etk(); return false; }
      for (const d of DAVUL) if (Math.abs(x - d.x) < 32 && y > ZEMIN - 44 && y < ZEMIN + 4) { davulVur(d, 1); etk(); return false; }
      for (const t of TENCERE) if (Math.abs(x - t.x) < 36 && y > 652 && y < 700) { t.gul = 1; t.ezV += 6; nota(t.x, 660); etk(); return false; }
      return false;
    },
    tus() { if (Math.abs(P.x - FOKUR.x) < 90) { fokurOt(); return true; } return false; },
    hedef() {   // ana yol (zemin): dolabın önü, sonra kepçenin altı
      if (P.x < nx(548) + 65) return { x: nx(548), y: yuzey(548) };
      if (P.x < nx(568) + 65) return { x: nx(568), y: yuzey(568) };
      return null;
    },
    mesgul() { return M.zaman - sonEtk < 6; }
  });
})();
