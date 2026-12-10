/* salon16.js — Babaannemin Mutfağı (Bölüm 16), Z5 salon ve örgü köşesi + Z6 büyüme kapısı (c445–516). Sahibi: b16-salon.
   Sözleşme: src/BOLUM16.md §4.5 (Z5), §5 Z5–Z6, §10.1 MUTFAK16.
   Yol (soldan sağa): kadife kanepe + önündeki dev minder (trambolin; sağ yarısından kanepe sırtına) → yün ipi cambazı (her adım bir nota)
   → kitaplık (tepesinde müzik kutusu, alt rafında örgü ejderha oyuncağı) → perde (Bilbo yumakla saklanır) → komodin (önlük) → kapı (büyüme).
   Yerde: örgü sepeti ve itince ip bırakarak yuvarlanan yumaklar. Ana yol hep düz zemin; yukarısı isteğe bağlı.
   Kendiliğinden olanlar: Bilbo'nun çorabı sepete uçar (c447) · sepetten düşen yumağı Bilbo kapıp perdeye kaçar, arkasında ışıldayan
   ip izi açılır (c449) · Feza perdeye yaklaşınca Bilbo "hav" diye çıkar; yumak ipini sarıp Babaanne'ye döner, Babaanne yürürken
   3 sn bere örer ve bereyi Bilbo'nun başına fırlatır · c499'da önlük Feza'nın üstüne uçar · c510'da büyüme (DEV16.buyu).
   Kilit, perde, ışınlanma yok; hiçbir şey çocuğu bekletmez. Dokunulan her şey tepki verir ve dokunuşu yutmaz.
   SES16: p_mt_koltuk = "Minderde zıpla, koltuğun tepesine çık!"
   SES16: p_mt_ip = "İpin üstünde yürü. Her adım bir nota!"
   SES16: p_mt_yumak = "Bilbo yumağı kaptı! İpin peşinden git."
   SES16: p_mt_perde = "Perdenin altında bir kuyruk var! Dokun bakalım."
   SES16: p_mt_bere = "Babaanne Bilbo'ya bere ördü!"
   SES16: p_mt_onluk = "Önlüğünü giydin! Şimdi mutfağa."
   SES16: p_mt_buyu = "Kapıdan geçince yine büyüyoruz!"
   SES16: p_mt_muzik = "Müzik kutusu Babaannenin şarkısını çalıyor!"   (yeni öneri) */
'use strict';
(function () {
  if (typeof BOLUM_NO === 'undefined' || BOLUM_NO !== 16 || !window.MUTFAK16) return;
  const M = MUTFAK16, ZEMIN = 720, PI2 = Math.PI * 2, KONTUR = '#5a3d34', KREM = '#fff3d6';

  // ══════════ Yerler (dünya birimi; §4.5, §5 Z5) ══════════
  const MINDER = { x: 18200, w: 240, h: 80, guc: 1060, yerinde: 6 };          // 6 kez yerinde sekince minder "oh" der ve durdurur
  const OTURAK = { x: 18405, w: 170, h: 70 };                                  // kanepenin minderin sağında kalan oturağı (y 650)
  const KANEPE = { x0: 18084, x1: 18568, y0: 460, sirtY: 480 };
  const IP = { x0: 18520, x1: 19080, y: 480, kalin: 9, sark: 6, notaAdim: 44 };
  const KITAP = { x0: 19080, ust: 480 }, MUZIK = { x: 19260, y: 480, sure: 3.6 }, OYUNCAK = { x: 19468, y: 560 };
  const SEPET = { x: 18820, y: ZEMIN }, YUMAK_ALAN = 300;                       // örgü sepeti; yerdeki yumaklar sepetten en çok 300 uzaklaşır
  const PERDE = { x0: 19680, x1: 19880, ust: 238, etek: 700, bilboX: 19800 };
  const KOMODIN = { x: 19980 }, KANAT = { x0: 20160, x1: 20300 };
  const TETIK = { corap: nx(447), koltuk: nx(448), yumak: nx(449), onluk: nx(499), buyu: nx(510) };
  const PERDE_YAKIN = 120, PERDE_SOZ = 520, KACIS_PAY = 400;                   // Bilbo'nun çıkışı, Pırıl'ın ipucu, kaçış için en az yol
  const RENK = { yumak: '#ef7fa8', bere: '#ef7fa8', bereAcik: '#f8b6cf', ponpon: '#fff2e6', onluk: '#458e91', onlukK: '#37676c',
    corap: '#7fb2e0', ip: '#b59be0', iz: '#ff9cc4', izIc: '#ffe2ee', kadife: '#c4687c', kadifeA: '#e293a2', kadifeK: '#9a4a5d',
    hardal: '#e9b44c', hardalA: '#f8d68a', hardalK: '#c28a2c', perde: '#3e8a86', perdeA: '#68b4ab', perdeK: '#2b615e', ceviz: '#7a4b35', pirinc: '#d7a64e' };
  const YER_YUMAK = [['#8fd6b4', 18672, 17], ['#f2c45e', 18738, 21], ['#8cc8ee', 18906, 19], ['#f4a58f', 18962, 15], ['#b9a2e6', 18990, 13]];
  const BOLGE_X0 = 445 * T, BOLGE_X1 = 516 * T;

  // ══════════ Geometri (yalnız kendi sütunlarım; yükleme anında) ══════════
  M.raf(455, 462, 12, 'kendi');   // kanepe sırtı
  M.raf(463, 476, 12, 'kendi');   // ip cambazı (yün ipi)
  M.raf(477, 484, 12, 'kitap'); M.raf(483, 487, 14, 'kitap'); M.raf(485, 489, 16, 'kitap');   // kitaplık (DEV çizer)

  // ══════════ Küçük yardımcılar ══════════
  const sfx = (ad, o) => { try { if (window.MZ16 && typeof MZ16.sfx === 'function') MZ16.sfx(ad, o); } catch (e) {} };
  let notaSira = 0;
  function nota(x, y) {   // Babaanne ezgisinin sıradaki notası (yoksa kaşık sesi)
    try { if (window.MZ16) { if (typeof MZ16.nota === 'function') MZ16.nota(notaSira); else if (MZ16.dokun) MZ16.dokun('kasik', notaSira); } } catch (e) {}
    notaSira++; if (Number.isFinite(x)) M.fx.nota(x, y, 1);
  }
  const dendi = {};
  const de = k => { if (dendi[k]) return; dendi[k] = true; M.soyle(k); };
  const E = () => window.ESLER16 || null;
  function tepki(kim, ne, sn, o) { const e = E(); if (e && e.tepki) { try { e.tepki(kim, ne, sn, o); } catch (er) {} } }
  const dokunOlay = ad => OLAY.emit('mt16Dokun', { ad });
  const gorunur = (x0, x1) => x1 > cam.x - 400 && x0 < cam.x + VW + 400;
  const oyunda = () => DURUM === 'oyun';
  const k01 = v => v < 0 ? 0 : v > 1 ? 1 : v;
  const yay = v => smooth(k01(v));
  let sonEtk = -99;                       // son etkileşim (mesgul ve yardım için)
  const etk = () => { sonEtk = M.zaman; };
  function hata(ad, e) { if (typeof omHataBildir === 'function') omHataBildir('mutfak16.salon.' + ad, e); }

  // ══════════ Önbellek tuvalleri (gradyan yalnız burada; karede yalnız drawImage) ══════════
  const RESIM = {}, OLC_B = 1.5, OLC_K = 2.5;
  function resim(ad, x0, y0, w, h, olc, fn) {
    let r = RESIM[ad]; if (r) return r;
    const cv2 = document.createElement('canvas'); cv2.width = Math.ceil(w * olc); cv2.height = Math.ceil(h * olc);
    const c = cv2.getContext('2d'); c.scale(olc, olc); c.translate(-x0, -y0); c.lineJoin = 'round'; c.lineCap = 'round';
    try { fn(c); } catch (e) { hata('resim.' + ad, e); }
    r = RESIM[ad] = { cv: cv2, x0, y0, w, h }; return r;
  }
  const dikey = (c, y0, y1, renkler) => { const gr = c.createLinearGradient(0, y0, 0, y1); renkler.forEach((r, i) => gr.addColorStop(i / (renkler.length - 1), r)); return gr; };
  const yatay = (c, x0, x1, renkler) => { const gr = c.createLinearGradient(x0, 0, x1, 0); renkler.forEach((r, i) => gr.addColorStop(i / (renkler.length - 1), r)); return gr; };
  function rr(c, x, y, w, h, r) { c.beginPath(); c.roundRect(x, y, w, h, r); }
  function cizgi(c, w) { c.strokeStyle = KONTUR; c.lineWidth = w || 2.5; c.stroke(); }

  // Kadife kanepe: alçak sol kol, yalnız 18200–18520 arası yüksek sırt (basılır, krem biyeli), sağ üstte ceviz topuz (ip buraya bağlı).
  const YAP = {};
  YAP.kanepe = () => resim('kanepe', 18080, 456, 492, 268, OLC_B, c => {
    for (const ax of [18122, 18258, 18404, 18532]) { c.fillStyle = RENK.ceviz; rr(c, ax - 7, 700, 14, 20, 5); c.fill(); cizgi(c, 2); }
    // sırt: yuvarlak omuz soldan yükselir
    c.beginPath(); c.moveTo(18150, 650); c.lineTo(18150, 600); c.bezierCurveTo(18150, 540, 18170, 492, 18206, 482);
    c.lineTo(18518, 482); c.quadraticCurveTo(18536, 484, 18536, 504); c.lineTo(18536, 650); c.closePath();
    c.fillStyle = dikey(c, 480, 650, [RENK.kadifeA, RENK.kadife, RENK.kadifeK]); c.fill(); cizgi(c);
    // kapitone: baklava kırışıkları + düğmeler
    c.strokeStyle = 'rgba(110,40,60,.45)'; c.lineWidth = 1.6;
    for (let r = 0; r < 3; r++) for (let k = 0; k < 7; k++) {
      const bx = 18236 + k * 46 + (r % 2) * 23, by = 522 + r * 40; if (bx > 18512) continue;
      c.beginPath(); c.moveTo(bx - 20, by + 20); c.lineTo(bx, by); c.lineTo(bx + 20, by + 20); c.stroke();
      c.fillStyle = RENK.kadifeK; c.beginPath(); c.arc(bx, by, 3.2, 0, PI2); c.fill();
      c.fillStyle = 'rgba(255,220,225,.6)'; c.beginPath(); c.arc(bx - 1, by - 1, 1.2, 0, PI2); c.fill();
    }
    // sırtın üst rulosu ve krem biye (basılabilir yüzey dili)
    rr(c, 18196, 476, 332, 26, 13); c.fillStyle = dikey(c, 476, 502, [RENK.kadifeA, RENK.kadife, RENK.kadifeK]); c.fill(); cizgi(c);
    c.fillStyle = KREM; rr(c, 18202, 479, 320, 4, 2); c.fill();
    // oturak minderleri (sağdaki parça basılır: üst 650)
    for (const [ox, ow] of [[18176, 160], [18332, 162]]) {
      rr(c, ox, 650, ow, 34, 12); c.fillStyle = dikey(c, 650, 684, [RENK.kadifeA, RENK.kadife, RENK.kadifeK]); c.fill(); cizgi(c, 2.2);
      c.fillStyle = KREM; rr(c, ox + 8, 651, ow - 16, 3.5, 2); c.fill();
    }
    // etek
    rr(c, 18100, 680, 458, 26, 9); c.fillStyle = dikey(c, 680, 706, [RENK.kadife, RENK.kadifeK]); c.fill(); cizgi(c);
    // kollar (kıvrık rulo uçlu)
    for (const [kx, ay] of [[18096, 1], [18492, -1]]) {
      rr(c, kx, 590, 74, 112, 20); c.fillStyle = dikey(c, 590, 700, [RENK.kadifeA, RENK.kadife, RENK.kadifeK]); c.fill(); cizgi(c);
      const sx = kx + 37; c.fillStyle = RENK.kadifeA; c.beginPath(); c.arc(sx, 612, 24, 0, PI2); c.fill(); cizgi(c, 2.2);
      c.strokeStyle = RENK.kadifeK; c.lineWidth = 2; c.beginPath();
      for (let i = 0; i <= 28; i++) { const a = i / 28 * PI2 * 1.6 * ay, rr2 = 20 - i * .6; const px = sx + Math.cos(a) * rr2, py = 612 + Math.sin(a) * rr2; if (i) c.lineTo(px, py); else c.moveTo(px, py); }
      c.stroke();
    }
    // ipin bağlandığı ceviz topuz
    c.fillStyle = RENK.ceviz; rr(c, 18522, 474, 10, 12, 3); c.fill(); cizgi(c, 2);
    c.beginPath(); c.arc(18527, 468, 8, 0, PI2); c.fillStyle = dikey(c, 460, 476, ['#a8714f', RENK.ceviz]); c.fill(); cizgi(c, 2);
  });
  // Dev minder (trambolin): hardal kadife, üç düğme, köşelerde püskül
  YAP.minder = () => resim('minder', 18070, 628, 260, 96, OLC_B, c => {
    const x0 = MINDER.x - MINDER.w / 2, x1 = MINDER.x + MINDER.w / 2;
    c.beginPath(); c.moveTo(x0 + 18, 720); c.quadraticCurveTo(x0 - 4, 718, x0 + 2, 680); c.quadraticCurveTo(x0 + 4, 646, x0 + 30, 642);
    c.quadraticCurveTo(MINDER.x, 634, x1 - 30, 642); c.quadraticCurveTo(x1 - 4, 646, x1 - 2, 680); c.quadraticCurveTo(x1 + 4, 718, x1 - 18, 720); c.closePath();
    c.fillStyle = dikey(c, 638, 720, [RENK.hardalA, RENK.hardal, RENK.hardalK]); c.fill(); cizgi(c, 3);
    c.strokeStyle = 'rgba(150,95,20,.35)'; c.lineWidth = 2;
    for (const bx of [x0 + 60, MINDER.x, x1 - 60]) {
      c.beginPath(); c.moveTo(bx - 26, 668); c.quadraticCurveTo(bx, 682, bx + 26, 668); c.stroke();
      c.fillStyle = '#e8806a'; c.beginPath(); c.arc(bx, 676, 5, 0, PI2); c.fill(); cizgi(c, 1.6);
    }
    c.fillStyle = KREM; c.beginPath(); c.moveTo(x0 + 30, 642.5); c.quadraticCurveTo(MINDER.x, 634.5, x1 - 30, 642.5); c.quadraticCurveTo(MINDER.x, 639, x0 + 30, 646); c.fill();
    for (const px of [x0 + 6, x1 - 6]) {
      c.strokeStyle = '#d99a2b'; c.lineWidth = 2; c.beginPath(); for (let i = -3; i <= 3; i++) { c.moveTo(px, 660); c.lineTo(px + i * 1.6, 684); } c.stroke();
      c.fillStyle = '#f2c45e'; c.beginPath(); c.arc(px, 658, 5, 0, PI2); c.fill(); cizgi(c, 1.5);
    }
  });
  // Kadife perde: pirinç çubuk ve halkalar, 8 kıvrım, altın saçak; etekle yer arasında 20 birim boşluk (Bilbo'nun patileri görünsün)
  YAP.perde = () => resim('perde', 19650, 222, 260, 486, OLC_B, c => {
    const { x0, x1, ust, etek } = PERDE, n = 8, w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const fx0 = x0 + i * w;
      c.beginPath(); c.moveTo(fx0, ust + 8); c.lineTo(fx0 + w, ust + 8);
      c.quadraticCurveTo(fx0 + w + 2, (ust + etek) / 2, fx0 + w + (i % 2 ? 2 : -2), etek - 4 + (i % 2) * 3);
      c.quadraticCurveTo(fx0 + w / 2, etek + 4, fx0 + (i % 2 ? -2 : 2), etek - 2);
      c.quadraticCurveTo(fx0 - 2, (ust + etek) / 2, fx0, ust + 8); c.closePath();
      c.fillStyle = yatay(c, fx0, fx0 + w, [RENK.perdeK, RENK.perde, RENK.perdeA, RENK.perde, RENK.perdeK]); c.fill();
    }
    c.strokeStyle = KONTUR; c.lineWidth = 2.5; c.strokeRect(x0, ust + 8, x1 - x0, 0.01);
    c.beginPath(); c.moveTo(x0, ust + 8); c.lineTo(x0 - 2, etek); c.moveTo(x1, ust + 8); c.lineTo(x1 + 2, etek); c.stroke();
    c.strokeStyle = '#e7b95a'; c.lineWidth = 1.6; c.beginPath();
    for (let x = x0; x <= x1; x += 4) { c.moveTo(x, etek - 6); c.lineTo(x + .8, etek + 4); } c.stroke();
    c.fillStyle = '#e7b95a'; c.fillRect(x0, etek - 9, x1 - x0, 4);
    c.strokeStyle = RENK.pirinc; c.lineWidth = 6; c.beginPath(); c.moveTo(x0 - 18, ust); c.lineTo(x1 + 18, ust); c.stroke();
    c.lineWidth = 2.5; c.strokeStyle = KONTUR; c.beginPath(); c.moveTo(x0 - 18, ust - 3); c.lineTo(x1 + 18, ust - 3); c.moveTo(x0 - 18, ust + 3); c.lineTo(x1 + 18, ust + 3); c.stroke();
    for (const bx of [x0 - 22, x1 + 22]) { c.fillStyle = RENK.pirinc; c.beginPath(); c.arc(bx, ust, 8, 0, PI2); c.fill(); cizgi(c, 2); }
    c.strokeStyle = '#b8883a'; c.lineWidth = 2; for (let x = x0 + 6; x < x1; x += 25) { c.beginPath(); c.arc(x, ust + 2, 5, 0, PI2); c.stroke(); }
  });
  // Komodin: ceviz çekmeceli dolap, üstünde abajur ve resimli çerçeve (Babaanne ile Feza)
  YAP.komodin = () => resim('komodin', 19912, 500, 140, 224, OLC_B, c => {
    for (const ax of [19930, 20030]) { c.fillStyle = RENK.ceviz; rr(c, ax - 5, 704, 10, 16, 3); c.fill(); cizgi(c, 2); }
    rr(c, 19920, 612, 120, 96, 8); c.fillStyle = dikey(c, 612, 708, ['#a0694a', '#86553b']); c.fill(); cizgi(c);
    rr(c, 19916, 606, 128, 10, 4); c.fillStyle = '#b07a55'; c.fill(); cizgi(c, 2);
    for (const dy of [624, 664]) { rr(c, 19930, dy, 100, 34, 5); c.fillStyle = '#93603f'; c.fill(); cizgi(c, 1.8); c.fillStyle = RENK.pirinc; c.beginPath(); c.arc(19980, dy + 17, 4, 0, PI2); c.fill(); cizgi(c, 1.4); }
    c.beginPath(); c.moveTo(19940, 606); c.quadraticCurveTo(19934, 584, 19944, 566); c.lineTo(19956, 566); c.quadraticCurveTo(19966, 584, 19960, 606); c.closePath();
    c.fillStyle = dikey(c, 566, 606, ['#a9e0cf', '#76b8a3']); c.fill(); cizgi(c, 2);
    c.beginPath(); c.moveTo(19928, 562); c.lineTo(19936, 516); c.lineTo(19964, 516); c.lineTo(19972, 562); c.closePath();
    c.fillStyle = dikey(c, 516, 562, ['#fff8ea', '#f3dfc0']); c.fill(); cizgi(c, 2);
    c.fillStyle = '#f29bb8'; for (let x = 19930; x <= 19970; x += 6) { c.beginPath(); c.arc(x, 565, 2.4, 0, PI2); c.fill(); }
    rr(c, 19990, 566, 40, 40, 4); c.fillStyle = '#e2b25a'; c.fill(); cizgi(c, 2);
    c.fillStyle = '#fdf1dc'; c.fillRect(19995, 571, 30, 30);
    c.fillStyle = '#dfe4ea'; c.beginPath(); c.arc(20003, 584, 5, 0, PI2); c.fill(); c.fillStyle = '#c9cfd8'; c.beginPath(); c.arc(20003, 578, 3, 0, PI2); c.fill();
    c.fillStyle = '#7a4f3a'; c.beginPath(); c.arc(20017, 587, 4.4, 0, PI2); c.fill();
    c.fillStyle = '#e8806a'; c.fillRect(19999, 590, 8, 11); c.fillStyle = '#f2c45e'; c.fillRect(20013, 592, 8, 9);
    c.fillStyle = '#ff8fa8'; c.beginPath(); c.arc(20010, 576, 2.2, 0, PI2); c.fill();
  });
  // Açık kapı kanadı (kasası DEV'de, 20300'de); bakış açısıyla yamuk
  YAP.kanat = () => resim('kanat', 20150, 360, 160, 364, OLC_B, c => {
    c.beginPath(); c.moveTo(20168, 392); c.lineTo(20300, 372); c.lineTo(20300, 720); c.lineTo(20168, 712); c.closePath();
    c.fillStyle = yatay(c, 20168, 20300, ['#e6d5bb', '#f8eedc', '#efe1c8']); c.fill(); cizgi(c);
    c.strokeStyle = 'rgba(150,120,90,.55)'; c.lineWidth = 2;
    for (const [ya, yb] of [[412, 520], [548, 690]]) { c.beginPath(); c.moveTo(20184, ya + 2); c.lineTo(20286, ya - 10); c.lineTo(20286, yb - 4); c.lineTo(20184, yb); c.closePath(); c.stroke(); }
    c.fillStyle = RENK.pirinc; c.beginPath(); c.arc(20182, 560, 6, 0, PI2); c.fill(); cizgi(c, 1.8);
  });
  // Örgü sepeti: hasır örgü, iki şiş, kenardan sarkan örgü parçası
  YAP.sepet = () => resim('sepet', 18756, 628, 128, 96, OLC_B, c => {
    c.strokeStyle = '#b07a46'; c.lineWidth = 4; c.beginPath(); c.moveTo(18792, 660); c.lineTo(18772, 632); c.moveTo(18842, 660); c.lineTo(18866, 636); c.stroke();
    c.fillStyle = '#f0d9b0'; c.beginPath(); c.arc(18772, 632, 4, 0, PI2); c.arc(18866, 636, 4, 0, PI2); c.fill();
    c.beginPath(); c.moveTo(18766, 664); c.lineTo(18874, 664); c.lineTo(18862, 720); c.lineTo(18778, 720); c.closePath();
    c.fillStyle = dikey(c, 664, 720, ['#e3b679', '#c48f55']); c.fill(); cizgi(c);
    c.save(); c.clip(); c.strokeStyle = 'rgba(120,75,35,.45)'; c.lineWidth = 2;
    for (let x = 18740; x < 18900; x += 10) { c.beginPath(); c.moveTo(x, 664); c.lineTo(x + 24, 720); c.moveTo(x + 24, 664); c.lineTo(x, 720); c.stroke(); }
    c.restore();
    rr(c, 18762, 658, 116, 10, 5); c.fillStyle = '#d9a568'; c.fill(); cizgi(c, 2);
    c.beginPath(); c.moveTo(18800, 662); c.lineTo(18830, 662); c.lineTo(18834, 700); c.lineTo(18798, 704); c.closePath();
    c.fillStyle = '#9fd3c7'; c.fill(); cizgi(c, 1.8);
    c.strokeStyle = '#78b4a6'; c.lineWidth = 1.4;
    for (let y = 668; y < 700; y += 7) for (let x = 18803; x < 18830; x += 7) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + 3.5, y + 4); c.lineTo(x + 7, y); c.stroke(); }
  });
  // Uçan eşyalar: Bilbo'nun mavi çorabı, kulak delikli bere, yeşil önlük
  YAP.corap = () => resim('corap', -16, -16, 32, 32, OLC_K, c => {
    c.beginPath(); c.moveTo(-6, -12); c.lineTo(5, -12); c.lineTo(5, 3); c.quadraticCurveTo(12, 4, 12, 9); c.quadraticCurveTo(12, 13, 4, 13); c.lineTo(-3, 13); c.quadraticCurveTo(-7, 13, -6, 6); c.closePath();
    c.fillStyle = RENK.corap; c.fill(); cizgi(c, 1.6);
    c.fillStyle = '#ffffff'; c.fillRect(-6, -12, 11, 4); c.fillStyle = '#ffffff'; c.fillRect(-6, -2, 11, 2.5);
    c.fillStyle = '#5d94c8'; c.beginPath(); c.arc(8, 9.5, 3.2, 0, PI2); c.fill();
  });
  YAP.bere = () => resim('bere', -20, -18, 40, 30, OLC_K, c => {
    c.beginPath(); c.moveTo(-15, 4); c.quadraticCurveTo(-16, -10, 0, -11); c.quadraticCurveTo(16, -10, 15, 4); c.closePath();
    c.fillStyle = dikey(c, -11, 4, [RENK.bereAcik, RENK.bere]); c.fill(); cizgi(c, 1.6);
    c.strokeStyle = 'rgba(160,50,90,.35)'; c.lineWidth = 1; for (let x = -10; x <= 10; x += 4) { c.beginPath(); c.moveTo(x, -8); c.quadraticCurveTo(x * 1.1, -2, x * 1.15, 3); c.stroke(); }
    rr(c, -16, 1, 32, 6, 3); c.fillStyle = RENK.bereAcik; c.fill(); cizgi(c, 1.4);
    c.strokeStyle = 'rgba(200,90,130,.5)'; c.lineWidth = .9; for (let x = -13; x <= 13; x += 2.6) { c.beginPath(); c.moveTo(x, 2); c.lineTo(x, 6); c.stroke(); }
    c.fillStyle = '#7a4f3a'; c.beginPath(); c.ellipse(-9, -3, 2.6, 1.6, -.4, 0, PI2); c.ellipse(9, -3, 2.6, 1.6, .4, 0, PI2); c.fill();
    c.fillStyle = RENK.ponpon; c.beginPath(); c.arc(0, -12, 4.6, 0, PI2); c.fill(); cizgi(c, 1.3);
  });
  YAP.onluk = () => resim('onluk', -26, -32, 52, 64, OLC_K, c => {
    c.strokeStyle = '#f8ce99'; c.lineWidth = 2; c.beginPath(); c.moveTo(-6, -22); c.quadraticCurveTo(0, -31, 6, -22); c.stroke();
    c.beginPath(); c.moveTo(-8, -22); c.quadraticCurveTo(0, -19, 8, -22); c.lineTo(11, -8); c.lineTo(16, 22); c.quadraticCurveTo(0, 28, -16, 22); c.lineTo(-11, -8); c.closePath();
    c.fillStyle = dikey(c, -22, 26, ['#5aa5a8', RENK.onluk, '#3c7f82']); c.fill(); c.strokeStyle = RENK.onlukK; c.lineWidth = 1.4; c.stroke();
    c.strokeStyle = '#ffe1ba'; c.lineWidth = 2; c.beginPath(); c.moveTo(-11, -8); c.quadraticCurveTo(0, -6, 11, -8); c.moveTo(-14, 18); c.quadraticCurveTo(0, 23, 14, 18); c.stroke();
    c.fillStyle = '#fff1ce'; c.beginPath(); c.moveTo(-6, -2); c.lineTo(7, -2); c.lineTo(6, 5); c.quadraticCurveTo(0, 10, -5, 5); c.closePath(); c.fill();
    c.fillStyle = '#d26567'; c.beginPath(); c.arc(.5, 2, 2.4, 0, PI2); c.fill();
  });
  let ydIstendi = false;
  const YAP_SIRA = ['kanepe', 'minder', 'sepet', 'perde', 'komodin', 'kanat', 'corap', 'bere', 'onluk'];
  function bas(ad, x, y, w, h) { const r = RESIM[ad] || YAP[ad](); g.drawImage(r.cv, x, y, w || r.w, h || r.h); }
  const yerinde = ad => { const r = RESIM[ad] || YAP[ad](); g.drawImage(r.cv, r.x0, r.y0, r.w, r.h); };
  function isit() {   // kamera yaklaşınca karede en çok bir resim
    if (cam.x + VW < BOLGE_X0 - 1800 || cam.x > BOLGE_X1 + 400) return;
    for (const ad of YAP_SIRA) if (!RESIM[ad]) { YAP[ad](); return; }
    if (window.YD15 && YD15.isitIste && !ydIstendi) { ydIstendi = true; try { YD15.isitIste([['yumak', RENK.yumak, 'o', 0], ...YER_YUMAK.map(([r]) => ['yumak', r, 'o', 0])]); } catch (e) {} }
  }

  // ══════════ Yumak çizimi (YD15 varsa yün kütüphanesi, yoksa sade yerel) ══════════
  const YUMAK_O = { don: 0, ez: 0, uc: .8, ucFaz: 0, hale: .8, golgeY: null };
  function yumakCiz(x, y, r, renk, don, golgeY, faz) {
    if (window.YD15 && YD15.yumak) { YUMAK_O.don = don; YUMAK_O.golgeY = golgeY; YUMAK_O.ucFaz = faz || 0; try { YD15.yumak(g, x, y, r, renk, YUMAK_O); return; } catch (e) {} }
    if (Number.isFinite(golgeY)) { g.globalAlpha = .18; g.fillStyle = KONTUR; g.beginPath(); g.ellipse(x, golgeY, r, r * .22, 0, 0, PI2); g.fill(); g.globalAlpha = 1; }
    g.fillStyle = renk; g.beginPath(); g.arc(x, y, r, 0, PI2); g.fill(); g.strokeStyle = KONTUR; g.lineWidth = 1.6; g.stroke();
    g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 1.2;
    for (let i = 0; i < 3; i++) { g.beginPath(); g.ellipse(x, y, r * .85, r * (.25 + i * .22), don + i * 1.1, 0, Math.PI); g.stroke(); }
  }

  // ══════════ Pırıltı havuzu (dört köşeli minik yıldızlar; cizOn) ══════════
  const PIR = Array.from({ length: 24 }, () => ({ t: 1, omur: 1, x: 0, y: 0, vy: 0, boy: 4, renk: '#fff3b4' }));
  function pirilti(x, y, n, renk, yay2) {
    for (let i = 0, k = 0; i < PIR.length && k < n; i++) {
      const p = PIR[i]; if (p.t < p.omur) continue;
      const a = Math.random() * PI2, d = Math.random() * (yay2 || 18);
      p.x = x + Math.cos(a) * d; p.y = y + Math.sin(a) * d; p.vy = -20 - Math.random() * 25; p.t = 0; p.omur = .5 + Math.random() * .4;
      p.boy = 3 + Math.random() * 3.5; p.renk = renk || (k % 2 ? '#ffffff' : '#fff1a8'); k++;
    }
  }
  function yildizYol(x, y, s) { const i = s * .28; g.moveTo(x, y - s); g.lineTo(x + i, y - i); g.lineTo(x + s, y); g.lineTo(x + i, y + i); g.lineTo(x, y + s); g.lineTo(x - i, y + i); g.lineTo(x - s, y); g.lineTo(x - i, y - i); g.closePath(); }
  function piriltiCiz() {
    for (const p of PIR) { if (p.t >= p.omur) continue; const u = p.t / p.omur; g.globalAlpha = 1 - u * u; g.fillStyle = p.renk; g.beginPath(); yildizYol(p.x, p.y, p.boy * (1 - u * .5)); g.fill(); }
    g.globalAlpha = 1;
  }

  // ══════════ Uçan eşyalar (yay çizerek karakterlerin ÜSTÜNDEN; sabit havuz) ══════════
  const UCAN = Array.from({ length: 4 }, () => ({ aktif: false, tur: '', x0: 0, y0: 0, x: 0, y: 0, t: 0, sure: 1, kavis: 120, don: 0, hedef: null, bitince: null }));
  function ucur(tur, x0, y0, hedef, sure, kavis, bitince) {
    let u = UCAN.find(k => !k.aktif);
    if (!u) { u = UCAN[0]; u.aktif = false; if (u.bitince) { try { u.bitince(u); } catch (er) { hata('ucan', er); } } }   // havuz doluysa en eskisi hemen varır
    u.aktif = true; u.tur = tur; u.x0 = u.x = clamp(x0, cam.x + 10, cam.x + VW - 10); u.y0 = u.y = y0; u.t = 0; u.sure = sure; u.kavis = kavis; u.don = 0; u.hedef = hedef; u.bitince = bitince;
    return u;
  }
  function ucanAdim(dt) {
    for (const u of UCAN) {
      if (!u.aktif) continue;
      u.t += dt; const k = k01(u.t / u.sure), e = yay(k), h = u.hedef();
      u.x = lerp(u.x0, h.x, e); u.y = lerp(u.y0, h.y, e) - Math.sin(Math.PI * k) * u.kavis;
      u.don += dt * (u.tur === 'onluk' ? 2 : 9);
      if (k >= 1) { u.aktif = false; if (u.bitince) { try { u.bitince(u); } catch (er) { hata('ucan', er); } } }
    }
  }
  function ucanCiz(tm) {
    for (const u of UCAN) {
      if (!u.aktif) continue;
      g.save(); g.translate(u.x, u.y);
      if (u.tur === 'yumak') yumakCiz(0, 0, YUMAK.r, RENK.yumak, u.don, null, 1.3);
      else if (u.tur === 'onluk') {   // kumaş gibi dalgalanır; Feza'ya yaklaştıkça onun boyuna iner
        const k = k01(u.t / u.sure), s = lerp(1.15, .62, yay(k)); g.rotate(Math.sin(u.don * 3) * .35 * (1 - k)); g.scale(s * (1 + .08 * Math.sin(tm * 14)), s);
        bas('onluk', -26, -32, 52, 64);
      } else { g.rotate(u.don); bas(u.tur, u.tur === 'bere' ? -20 : -16, u.tur === 'bere' ? -18 : -16); }
      g.restore();
      if (Math.random() < .3) pirilti(u.x, u.y, 1, null, 8);
    }
  }

  // ══════════ Nesneler (oyun.js'ten ÖNCE; R8) ══════════
  // Minder: zıplayarak binilen zıplatıcı (guc 1060, tepe 387). Sol yarıda yeniden mindere iner (trambolin), sağ yarıda kanepe sırtına.
  TUR.kaydet('k16Minder', {
    kur(o) { o.ez = 0; o.ezV = 0; o.zipT = -9; o.sayac = 0; o.dinlen = false; o.yokT = 0; },
    ustune(o) { minderZipla(o); },
    guncelle(o, dt) {
      if (!(dt > 0)) return;
      o.ezV += (-o.ez * 260 - o.ezV * 11) * dt; o.ez += o.ezV * dt;   // yay: zıplayınca ezilir, sonra titreyerek oturur
      const ustte = window.OYUN && OYUN.ustundeki === o;
      if (!ustte) { o.yokT += dt; if (o.yokT > .12) o.dinlen = false; } else o.yokT = 0;
      if (ustte && P.ground && !o.dinlen && M.zaman - o.zipT > .15) minderZipla(o);   // yürüyerek çıkınca da (oturaktan)
    },
    ciz(o, tm) {
      if (!gorunur(o.x - 130, o.x + 130)) return;
      const nefes = Math.sin(tm * 1.6) * .012, sy = 1 - .24 * o.ez + nefes, sx = 1 + .1 * o.ez - nefes * .5;
      g.save(); g.translate(o.x, ZEMIN); g.scale(sx, sy); g.translate(-o.x, -ZEMIN); yerinde('minder'); g.restore();
    }
  });
  function minderZipla(o) {
    if (o.dinlen) return;
    o.sayac = Math.abs(P.vx) < 40 ? o.sayac + 1 : 0;
    if (o.sayac > MINDER.yerinde) { o.sayac = 0; o.dinlen = true; o.ezV += 4; sfx('pof'); return; }   // "oh" — durdurur, çocuk yürüyüp iner
    M.zipla(o, MINDER.guc); o.ezV += 14; sfx('boing'); M.fx.pof(P.x, 642, 'pof', 5); etk();
    if (!dendi.p_mt_koltuk && P.x < nx(458)) de('p_mt_koltuk');
  }
  const minder = M.nesne('k16Minder', 452, ZEMIN, { x: MINDER.x, cisim: { w: MINDER.w, h: MINDER.h, tip: 'ustten', aktif: true } });
  TUR.kaydet('k16Oturak', {});   // kanepenin oturağı: çizimi kanepe resminde
  M.nesne('k16Oturak', 460, ZEMIN, { x: OTURAK.x, cisim: { w: OTURAK.w, h: OTURAK.h, tip: 'ustten', aktif: true } });

  // ══════════ Durum ══════════
  const YUMAK = { r: 11, x: 0, y: 0, vx: 0, vy: 0, don: 0, durum: 'yok', t: 0, izX: 0, izX0: 0, dokundu: false };
  const COR = { durum: 'yok', var: !M.atla || M.bas < 300 };
  const ONL = { durum: 'yok', t: 0 };
  const ORGU = { renk: RENK.bere, boy: 0 };
  const MZK = { t: 9, acik: 0, ilk: true, ses: 0 };
  const OYC = { t: 9 }, KIRLENT = { x: 18440, y: 650, ez: 0, ezV: 0 }, LAMBA = { acik: false, t: 9 };
  const PERDE_D = { salla: 0, t: 0, kuyrukT: 0 };
  const KANAT_D = { aci: 0, aciV: 0, gecti: false };
  const IPD = { titre: 0, yol: 0, ustte: false, ilk: true };
  const YERY = YER_YUMAK.map(([renk, x, r], i) => ({ renk, x0: x, x, r, v: 0, don: i, hop: 0, hopV: 0, sonT: -9 }));
  let kirBasti = false, berTakildi = false, buyudu = false, yardimT = 0, enX = 0, enXT = 0;
  OLAY.on('mt16Corap', e => { if (e && e.asama === 'bitti') COR.var = true; });

  // ══════════ Işıldayan ip izi: minder → kanepe sırtı → ip → kitaplık → perde ══════════
  // Noktalar ~36 birim aralıkla (Feza'nın değişi kaçmasın); ip üstündekilerin y'si her kare ipin biçiminden okunur.
  const IZ = [], IZ_ARA = 36;
  function izEkle(xa, ya, xb, yb) { const n = Math.max(1, Math.round(Math.hypot(xb - xa, yb - ya) / IZ_ARA)); for (let i = IZ.length ? 1 : 0; i <= n; i++) IZ.push([lerp(xa, xb, i / n), lerp(ya, yb, i / n)]); }
  izEkle(18110, 712, 18150, 646); izEkle(18150, 646, 18196, 600); izEkle(18196, 600, 18214, 478); izEkle(18214, 478, IP.x0, 477);
  const IZ_IP0 = IZ.length; izEkle(IP.x0, 477, IP.x1, 477); const IZ_IP1 = IZ.length;   // ip bölümü
  izEkle(IP.x1, 477, 19404, 477); izEkle(19404, 477, 19412, 556); izEkle(19412, 556, 19520, 557); izEkle(19520, 557, 19530, 636);
  izEkle(19530, 636, 19604, 637); izEkle(19604, 637, 19640, 716); izEkle(19640, 716, 19730, 712);
  const izY = new Float32Array(IZ.length), izSall = new Float32Array(IZ.length);
  let izSon = -1, izTingT = -9;

  // İpin biçimi: uçlar 474, dinlenirken ortası 6 sarkar; Feza üstündeyse ip onun ayağından geçer; basınca titrer.
  const IP_UC = IP.y - 6;
  function ipY(x, tm) {
    const u = k01((x - IP.x0) / (IP.x1 - IP.x0)), tit = IPD.titre * 3.2 * Math.sin(tm * 21) * Math.sin(Math.PI * u);
    if (IPD.ustte) {
      const fx = clamp(P.x, IP.x0 + 1, IP.x1 - 1);
      const v = x < fx ? (x - IP.x0) / (fx - IP.x0) : (IP.x1 - x) / (IP.x1 - fx);
      return lerp(IP_UC, IP.y, Math.sin(k01(v) * Math.PI / 2)) + 1.5 * Math.sin(Math.PI * k01(v)) + tit * (1 - k01(v));
    }
    return IP_UC + IP.sark * Math.sin(Math.PI * u) + tit;
  }
  function ipCiz(tm) {
    if (!gorunur(IP.x0, IP.x1)) return;
    const n = 14, w = (IP.x1 - IP.x0) / n;
    // kalın bükümlü yün ip: üst kenarı ipY (Feza'nın ayağı), merkez +kalın/2
    for (let i = 0; i < n; i++) {
      const xa = IP.x0 + i * w, xb = xa + w, xm = xa + w / 2, ya = ipY(xa, tm) + IP.kalin / 2, yb = ipY(xb, tm) + IP.kalin / 2, ym = ipY(xm, tm) + IP.kalin / 2;
      const cy = 2 * ym - (ya + yb) / 2;
      if (window.YD15 && YD15.ip) YD15.ip(g, xa, ya, xm, cy, xb, yb, IP.kalin, RENK.ip);
      else { g.strokeStyle = RENK.ip; g.lineWidth = IP.kalin; g.lineCap = 'round'; g.beginPath(); g.moveTo(xa, ya); g.quadraticCurveTo(xm, cy, xb, yb); g.stroke(); }
    }
    for (const [ax, yon] of [[IP.x0 + 4, 1], [IP.x1 - 2, -1]]) {   // düğümler ve sarkan uçlar
      g.fillStyle = '#9d82cf'; g.beginPath(); g.arc(ax, IP_UC + 4, 6.5, 0, PI2); g.fill(); g.strokeStyle = KONTUR; g.lineWidth = 1.8; g.stroke();
      const s = Math.sin(tm * 2 + ax) * 3;
      g.strokeStyle = RENK.ip; g.lineWidth = 3.5; g.beginPath(); g.moveTo(ax, IP_UC + 8); g.quadraticCurveTo(ax + yon * 6 + s, IP_UC + 22, ax + yon * 2 + s * 1.5, IP_UC + 34); g.stroke();
    }
  }

  // ══════════ Bilbo (yumak kaçışında ESLER devrederek; çizimi bende) ══════════
  const BI_O = { poz: 'kos', yon: 1, yw: 1, ywV: 0, faz: 0, kuyruk: 1, agiz: null, yumakRenk: RENK.yumak };
  function bilboKendimCiz(tm, poz, agiz) {
    const b = E() && E().bi; if (!b || typeof bilbo15Ciz !== 'function') return;
    BI_O.poz = poz; BI_O.yon = b.yon; BI_O.yw = Number.isFinite(b.yw) ? b.yw : b.yon; BI_O.ywV = b.ywV || 0; BI_O.faz = b.faz || 0;
    BI_O.agiz = agiz ? 'yumak' : null;
    bilbo15Ciz(g, b.x, b.y, 1, tm, BI_O);
  }
  const bilboGit = (x, hiz) => { const e = E(); if (e && e.git) e.git('bi', Math.max(x, P.x + 92), { hiz: hiz || 320 }); };
  function agizNoktasi() {
    const e = E(), b = e && e.bi; if (!b) return { x: P.x + 120, y: 680 };
    const n = e.bilboNokta ? e.bilboNokta() : null;
    return n && Number.isFinite(n.agizX) ? { x: n.agizX, y: n.agizY } : { x: b.x + b.yon * 34, y: b.y - 38 };
  }
  // Babaanne'nin elleri / sepeti (uçuşların çıkış ve varış noktası)
  const EL = { x: 0, y: 0 };
  function babaanneEl() { const e = E(); if (e && e.sepetNoktasi) { const p = e.sepetNoktasi(); if (p && Number.isFinite(p.x)) { EL.x = p.x; EL.y = p.y - 6; return EL; } }
    EL.x = P.x - 100; EL.y = 650; return EL; }
  const FEZA_GOGUS = { x: 0, y: 0 }, fezaGogus = () => { FEZA_GOGUS.x = P.x + P.f * 2; FEZA_GOGUS.y = P.y - 32; return FEZA_GOGUS; };
  const BI_BAS = { x: 0, y: 0 };
  function bilboBas() { const e = E(), n = e && e.bilboNokta ? e.bilboNokta() : null; if (n && Number.isFinite(n.basX)) { BI_BAS.x = n.basX; BI_BAS.y = n.basY - 4; } else { BI_BAS.x = P.x + 110; BI_BAS.y = 670; } return BI_BAS; }

  // ══════════ Olaylar ══════════
  function corapAdim() {
    if (COR.durum !== 'yok' || P.x < TETIK.corap) return;
    COR.durum = 'bitti';
    if (!COR.var) return;
    const e = E(), b = bilboBas();
    if (e && e.sus) e.sus('bi', 'corap', false);
    tepki('bi', 'silkelen', .8);
    ucur('corap', b.x, b.y, babaanneEl, 1, 130, u => { M.sepeteAt('corap', u.x, u.y, { sure: .05 }); tepki('ba', 'alkis', .8); sfx('pof'); });
  }
  function yumakDus() {   // Babaanne'nin sepetinden düşer, Feza'nın üstünden sağına
    const el = babaanneEl(), hedefX = Math.min(P.x + 150, PERDE.bilboX - KACIS_PAY + 60);
    const H2 = { x: hedefX, y: ZEMIN - YUMAK.r };
    YUMAK.durum = 'dus'; YUMAK.t = 0;
    tepki('ba', 'sasir', .8); sfx('pit');
    ucur('yumak', el.x, el.y, () => H2, .9, 125, () => {
      YUMAK.x = H2.x; YUMAK.y = H2.y; YUMAK.vx = 150; YUMAK.vy = -120; YUMAK.durum = 'yuvarlan'; YUMAK.t = 0; sfx('tok');
      const e = E(); if (e && e.devral) e.devral('yumak', { kim: 'bi', cizme: true });
    });
  }
  function yumakAdim(dt) {
    const Y = YUMAK, e = E(), b = e && e.bi;
    Y.t += dt;
    switch (Y.durum) {
      case 'yok':
        if (V16.bere) { Y.durum = 'bitti'; return; }
        if (P.x < TETIK.yumak || UCAN.some(u => u.aktif && u.tur === 'corap')) return;
        if (P.x > PERDE.bilboX - KACIS_PAY) { Y.durum = 'orgu0'; Y.t = 0; return; }   // kaçacak yol yok (b16x): Babaanne doğrudan örer
        yumakDus(); return;
      case 'yuvarlan': {   // yerde sağa yuvarlanır; Bilbo koşup ağzına alır
        Y.vy += 900 * dt; Y.y = Math.min(ZEMIN - Y.r, Y.y + Y.vy * dt); if (Y.y >= ZEMIN - Y.r) Y.vy *= -.35;
        Y.vx *= Math.exp(-dt * 1.4); Y.x += Y.vx * dt; Y.don += Y.vx * dt / Y.r;
        bilboGit(Y.x - 30, 320);
        if (b && (Math.abs(b.x + 30 - Y.x) < 18 || Y.t > 1.6)) { Y.durum = 'kac'; Y.t = 0; Y.izX0 = IZ[0][0]; Y.izX = b.x; de('p_mt_yumak'); sfx('cik'); etk(); }
        return;
      }
      case 'kac':   // perdeye kaçar; ip izi onun arkasından açılır
        bilboGit(PERDE.bilboX, 320);
        if (b) { Y.izX = Math.max(Y.izX, b.x + 30); const a = agizNoktasi(); Y.x = a.x; Y.y = a.y; }
        if (b && Math.abs(b.x - PERDE.bilboX) < 12) { Y.durum = 'saklan'; Y.t = 0; if (e.bak) e.bak('bi', 1); Y.izX = 99999; }
        return;
      case 'saklan':
        bilboGit(PERDE.bilboX, 320);
        if (P.x > PERDE.bilboX - PERDE_SOZ) de('p_mt_perde');
        if ((b && P.x >= b.x - PERDE_YAKIN) || Y.dokundu) bilboCik();
        return;
      case 'cik':   // "hav!" — yumak ağzından düşer; Bilbo Feza'ya döner (Feza hızlıysa önünden yürüyerek açılır)
        bilboGit(b ? b.x : PERDE.bilboX, 320);
        Y.vy += 1100 * dt; Y.y += Y.vy * dt; Y.x += Y.vx * dt; if (Y.y >= ZEMIN - Y.r) { Y.y = ZEMIN - Y.r; Y.vy *= -.3; Y.vx *= .5; }
        if (Y.t > .9) { if (e && e.birak) e.birak('yumak'); tepki('bi', 'zipla', .5); Y.durum = 'sar'; Y.t = 0; sfx('vuu'); }
        return;
      case 'sar':   // ipini sararak toplanır (iz soldan sağa kısalır)
        Y.don += dt * 16; Y.izX0 = lerp(IZ[0][0], Y.x, yay(Y.t / .8)); Y.r = 11 + 2 * k01(Y.t / .8);
        if (Y.t > .8) { Y.durum = 'don'; Y.t = 0; const x0 = Y.x, y0 = Y.y; Y.izX0 = 99999;
          ucur('yumak', x0, y0, babaanneEl, 1, 140, () => { Y.durum = 'orgu0'; Y.t = 0; }); }
        return;
      case 'orgu0':
        if (Y.t < .25) return;
        Y.durum = 'or'; Y.t = 0; ORGU.boy = 0; tepki('ba', 'or', 3, { orgu: ORGU }); return;
      case 'or': {   // Babaanne yürürken hızlı hızlı örer: şiş tıkırtısı, parıltılar
        ORGU.boy = k01(Y.t / 3);
        const el = babaanneEl();
        if (Math.floor(Y.t / .22) !== Math.floor((Y.t - dt) / .22)) pirilti(el.x + (Math.random() - .5) * 20, el.y - 14, 2, Math.random() < .5 ? RENK.bereAcik : null, 10);
        if (Math.floor(Y.t / .4) !== Math.floor((Y.t - dt) / .4)) sfx('tik');
        if (Y.t > 3) { Y.durum = 'firlat'; Y.t = 0; sfx('pof'); M.fx.pof(el.x, el.y - 10, 'pof', 6);
          ucur('bere', el.x, el.y - 10, bilboBas, 1, 135, () => {
            const es = E(); if (es && es.sus) es.sus('bi', 'bere', true); berTakildi = true;
            V16.bere = true; OLAY.emit('mt16Bere'); const h = bilboBas(); M.fx.pof(h.x, h.y, 'pof', 8); pirilti(h.x, h.y, 6);
            sfx('pof'); de('p_mt_bere'); tepki('bi', 'zipla', .6); tepki('ba', 'alkis', 1); Y.durum = 'bitti';
          }); }
        return;
      }
    }
  }
  function bilboCik() {
    const Y = YUMAK, e = E();
    Y.durum = 'cik'; Y.t = 0; Y.dokundu = false; PERDE_D.salla = 1;
    const a = agizNoktasi(); Y.x = a.x; Y.y = a.y; Y.vx = -60; Y.vy = -160;
    if (e && e.bak) e.bak('bi', 0);
    sfx('hav'); dokunOlay('bilbo'); M.fx.pof(PERDE.bilboX - 30, 690, 'tuy', 6); etk();
  }
  function onlukAdim(dt) {
    if (ONL.durum === 'bitti') return;
    if (V16.onluk) { ONL.durum = 'bitti'; return; }
    ONL.t += dt;
    if (ONL.durum === 'yok') {
      const mesgulBa = YUMAK.durum === 'don' || YUMAK.durum === 'orgu0' || YUMAK.durum === 'or' || YUMAK.durum === 'firlat';
      if (P.x < TETIK.onluk || mesgulBa) return;
      ONL.durum = 'goster'; ONL.t = 0; tepki('ba', 'goster', 1, { yelekRenk: RENK.onluk });
    } else if (ONL.durum === 'goster' && ONL.t > .55) {
      ONL.durum = 'uc'; const el = babaanneEl();
      tepki('bi', 'don', 1); sfx('vuu');
      ucur('onluk', el.x, el.y - 20, fezaGogus, 1.1, 120, () => {
        V16.onluk = true; OLAY.emit('mt16Onluk'); M.fx.yildiz(P.x, P.y - 40); pirilti(P.x, P.y - 34, 8, null, 26);
        sfx('tada'); de('p_mt_onluk'); ONL.durum = 'bitti';
      });
    }
  }
  function buyuAdim() {
    if (buyudu || !V16.kucuk || P.x < TETIK.buyu) return;
    buyudu = true; V16.kucuk = false;
    if (window.DEV16 && DEV16.buyu) { try { DEV16.buyu(1.4); } catch (e) { hata('buyu', e); } }
    OLAY.emit('mt16Buyu');
    if (typeof D !== 'undefined') { M.fx.yildiz(D.x, D.y + 8); pirilti(D.x, D.y + 10, 10, null, 34); }
    pirilti(P.x, P.y - 40, 8, '#fff1a8', 30);
    de('p_mt_buyu');
  }

  // ══════════ Küçük tepkiler ══════════
  const MZK_KISA = 4;   // müzik kutusu en az 4 sn arayla
  function muzikCal() {
    if (MZK.t < MZK_KISA) return;
    MZK.t = 0; etk();
    try { if (window.MZ16 && typeof MZ16.ezgi === 'function') MZ16.ezgi(); else nota(); } catch (e) {}
    tepki('ba', 'el_salla', 2.2); dokunOlay('muzik');
    if (MZK.ilk) { MZK.ilk = false; de('p_mt_muzik'); }
  }
  function yerYumakAdim(dt) {
    const b = E() && E().bi;
    for (const y of YERY) {
      for (const [kx, kv, kim] of [[P.x, P.vx, 'fe'], [b ? b.x : -1e9, b ? b.v || 0 : 0, 'bi']]) {   // Feza ya da Bilbo yürüyerek değince
        const yerde = kim === 'bi' || (P.ground && P.y > ZEMIN - 4);
        if (yerde && Math.abs(kx - y.x) < y.r + 12 && Math.abs(kv) > 25 && Math.sign(kv) === Math.sign(y.x - kx || kv)) {
          y.v = kv * 1.25 + Math.sign(kv) * 40;
          if (M.zaman - y.sonT > .5) { y.sonT = M.zaman; sfx('pit'); if (kim === 'fe') etk(); }
        }
      }
      const uzak = y.x - SEPET.x;   // ip sepete bağlı: uzaklaşınca yumuşakça geri çeker
      if (Math.abs(uzak) > YUMAK_ALAN) y.v -= (uzak - Math.sign(uzak) * YUMAK_ALAN) * 6 * dt;
      y.v *= Math.exp(-dt * 1.7); y.x += y.v * dt; y.don += y.v * dt / y.r;
      y.hopV += 1300 * dt; y.hop = Math.min(0, y.hop + y.hopV * dt); if (y.hop === 0 && y.hopV > 0) y.hopV = 0;
    }
  }
  function yerYumakCiz(tm) {
    if (!gorunur(SEPET.x - YUMAK_ALAN - 40, SEPET.x + YUMAK_ALAN + 40)) return;
    yerinde('sepet');
    for (const y of YERY) {   // sepetten yumağa yerde kıvrılan ip
      const x0 = SEPET.x + (y.x0 < SEPET.x ? -30 : 30), cx = (x0 + y.x) / 2, yy = ZEMIN - y.r + y.hop;
      if (window.YD15 && YD15.ip) YD15.ip(g, x0, 664, cx, 720, y.x, yy, 2.2, y.renk);
      else { g.strokeStyle = y.renk; g.lineWidth = 2; g.beginPath(); g.moveTo(x0, 664); g.quadraticCurveTo(cx, 720, y.x, yy); g.stroke(); }
    }
    for (let i = 0; i < YERY.length; i++) { const y = YERY[i]; yumakCiz(y.x, ZEMIN - y.r + y.hop, y.r, y.renk, y.don, ZEMIN, i); }
  }
  function kirlentCiz(tm) {
    const K = KIRLENT; if (!gorunur(K.x - 40, K.x + 40)) return;
    const sy = 1 - .3 * K.ez, sx = 1 + .18 * K.ez;
    g.save(); g.translate(K.x, K.y); g.scale(sx, sy); g.rotate(-.12);
    g.beginPath(); g.moveTo(0, -4); g.bezierCurveTo(-30, -36, -34, -6, 0, 0); g.bezierCurveTo(34, -6, 30, -36, 0, -4);
    g.moveTo(0, 0); g.bezierCurveTo(-26, -2, -30, -40, -6, -40); g.quadraticCurveTo(0, -38, 0, -32); g.quadraticCurveTo(0, -38, 6, -40); g.bezierCurveTo(30, -40, 26, -2, 0, 0);
    g.fillStyle = '#f29bb8'; g.fill(); g.strokeStyle = KONTUR; g.lineWidth = 2.2; g.stroke();
    g.fillStyle = 'rgba(255,255,255,.45)'; g.beginPath(); g.ellipse(-12, -28, 6, 3.5, -.6, 0, PI2); g.fill();
    g.restore();
  }
  function muzikKutusuCiz(tm) {
    if (!gorunur(MUZIK.x - 40, MUZIK.x + 40)) return;
    const x = MUZIK.x, y = MUZIK.y, cal = MZK.t < MUZIK.sure, a = MZK.acik;
    g.fillStyle = '#8f5a3c'; rrg(x - 22, y - 26, 44, 26, 4); g.fill(); g.strokeStyle = KONTUR; g.lineWidth = 2.2; g.stroke();
    g.fillStyle = RENK.pirinc; for (const cx of [x - 20, x + 20]) { g.fillRect(cx - 2, y - 26, 4, 26); }
    g.fillStyle = '#ffb3c7'; g.beginPath(); g.arc(x - 3, y - 13, 3, 0, PI2); g.arc(x + 3, y - 13, 3, 0, PI2); g.moveTo(x - 6, y - 12); g.lineTo(x, y - 6); g.lineTo(x + 6, y - 12); g.fill();
    if (a > .05) {   // kapağın içinden yay üstünde hoplayan altın yıldız
      const h = 10 + 12 * a + (cal ? Math.sin(tm * 9) * 4 : 0);
      g.strokeStyle = '#c9a25a'; g.lineWidth = 1.4; g.beginPath(); for (let i = 0; i <= 8; i++) { const py = y - 26 - h * i / 8; g.lineTo(x + (i % 2 ? 3 : -3), py); } g.stroke();
      g.fillStyle = '#ffe48b'; g.beginPath(); yildizYol(x, y - 30 - h, 7 + Math.sin(tm * 6)); g.fill(); g.strokeStyle = KONTUR; g.lineWidth = 1.4; g.stroke();
    }
    g.save(); g.translate(x + 22, y - 26); g.rotate(-a * 1.9);   // menteşe sağ arkada
    g.fillStyle = '#a56c48'; rrg(-46, -7, 46, 8, 3); g.fill(); g.strokeStyle = KONTUR; g.lineWidth = 2; g.stroke(); g.restore();
  }
  function rrg(x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
  function oyuncakCiz(tm) {   // örgü Pırıl oyuncağı (leylak gövde, yeşil çizgili karın, üç dilimli ibik)
    if (!gorunur(OYUNCAK.x - 30, OYUNCAK.x + 30)) return;
    const u = k01(OYC.t / .7), hop = Math.sin(Math.PI * u) * 18, sal = Math.sin(OYC.t * 16) * .35 * (1 - u);
    g.save(); g.translate(OYUNCAK.x, OYUNCAK.y - hop); g.rotate(sal + Math.sin(tm * 1.3) * .03);
    g.fillStyle = '#b9a2e6'; g.beginPath(); g.ellipse(0, -11, 9, 11, 0, 0, PI2); g.fill(); g.strokeStyle = KONTUR; g.lineWidth = 1.6; g.stroke();
    g.fillStyle = '#cfe8a0'; g.beginPath(); g.ellipse(1.5, -9, 5, 7, 0, 0, PI2); g.fill();
    g.strokeStyle = '#8fbf62'; g.lineWidth = 1; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(-2, -13 + i * 3.5); g.lineTo(5, -13 + i * 3.5); g.stroke(); }
    g.fillStyle = '#b9a2e6'; g.beginPath(); g.arc(1, -25, 8, 0, PI2); g.fill(); g.strokeStyle = KONTUR; g.lineWidth = 1.6; g.stroke();
    g.fillStyle = '#4f8a3c'; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(-4 + i * 4, -33 - (i === 1 ? 2 : 0), 2.6, 0, PI2); g.fill(); }
    g.fillStyle = '#2f5b3c'; g.beginPath(); g.arc(4, -26, 1.6, 0, PI2); g.fill();
    g.fillStyle = '#ffb3c7'; g.globalAlpha = .7; g.beginPath(); g.arc(6, -22, 2, 0, PI2); g.fill(); g.globalAlpha = 1;
    g.restore();
  }
  function perdeCiz(tm) {
    if (!gorunur(PERDE.x0, PERDE.x1)) return;
    const k = PERDE_D.salla * Math.sin(PERDE_D.t * 9) * .05;
    if (Math.abs(k) > .001) { g.save(); g.translate(0, PERDE.ust); g.transform(1, 0, k, 1, 0, 0); g.translate(0, -PERDE.ust); yerinde('perde'); g.restore(); }
    else yerinde('perde');
  }
  function saklananCiz(tm) {   // perdede tümsek, etek altında iki pati ve sallanan kuyruk
    const b = E() && E().bi; if (!b) return;
    const x = b.x, nefes = Math.sin(tm * 3) * 2;
    g.fillStyle = RENK.perde; g.beginPath(); g.ellipse(x - 4, 664 - nefes, 36, 34 + nefes, 0, 0, PI2); g.fill();
    g.strokeStyle = 'rgba(40,90,88,.7)'; g.lineWidth = 2; g.beginPath(); g.ellipse(x - 4, 664 - nefes, 36, 34 + nefes, 0, Math.PI * 1.05, Math.PI * 1.95); g.stroke();
    g.fillStyle = 'rgba(255,255,255,.18)'; g.beginPath(); g.ellipse(x + 8, 652, 10, 20, .2, 0, PI2); g.fill();
    g.fillStyle = '#5a3a2a'; for (const px of [x - 20, x + 14]) { g.beginPath(); g.ellipse(px, 716, 8, 4.5, 0, 0, PI2); g.fill(); }
    const kt = Math.sin(tm * 13) * .7, kx = x - 34, ky = 708;   // kuyruk: perdenin solundan dışarı
    g.strokeStyle = '#67432f'; g.lineWidth = 7; g.lineCap = 'round';
    g.beginPath(); g.moveTo(kx + 8, ky); g.quadraticCurveTo(kx - 8, ky - 4, kx - 16 + kt * 6, ky - 18 - Math.abs(kt) * 4); g.stroke();
    g.strokeStyle = '#7f5741'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(kx + 4, ky - 2); g.quadraticCurveTo(kx - 8, ky - 6, kx - 14 + kt * 6, ky - 17 - Math.abs(kt) * 4); g.stroke();
  }
  function izCiz(tm) {   // ışıldayan pembe ip: geniş saydam vuruş + ince parlak öz + yol boyu kayan pırıltılar
    const Y = YUMAK; if (!(Y.durum === 'kac' || Y.durum === 'saklan' || Y.durum === 'cik' || Y.durum === 'sar')) return;
    const x0 = Y.izX0, x1 = Y.durum === 'kac' ? Y.izX : 99999;
    if (x1 <= x0 + 4) return;
    for (let i = 0; i < IZ.length; i++) izY[i] = (i >= IZ_IP0 && i < IZ_IP1 ? ipY(IZ[i][0], tm) - 3 : IZ[i][1]) + izSall[i] * Math.sin(tm * 30 + i);
    for (let gec = 0; gec < 2; gec++) {
      g.globalAlpha = gec ? .95 : .3; g.strokeStyle = gec ? RENK.izIc : RENK.iz; g.lineWidth = gec ? 2.2 : 8; g.lineCap = 'round'; g.lineJoin = 'round';
      g.beginPath(); let basladi = false;
      for (let i = 0; i < IZ.length; i++) {
        const x = IZ[i][0], y = izY[i];
        if (x < x0 || x > x1) { if (basladi && x > x1 && i > 0) { const u = (x1 - IZ[i - 1][0]) / (x - IZ[i - 1][0]); g.lineTo(x1, lerp(izY[i - 1], y, k01(u))); break; } continue; }
        if (!basladi) { g.moveTo(x, y); basladi = true; } else g.lineTo(x, y);
      }
      g.stroke();
    }
    g.globalAlpha = 1; g.fillStyle = '#ffffff';
    for (let k = 0; k < 5; k++) {   // kayan pırıltılar
      const i = Math.floor(((tm * 3 + k * IZ.length / 5) % IZ.length)), x = IZ[i][0];
      if (x < x0 || x > x1) continue;
      g.globalAlpha = .6 + .4 * Math.sin(tm * 8 + k); g.beginPath(); yildizYol(x, izY[i], 3.5); g.fill();
    }
    g.globalAlpha = 1;
  }
  function izTing(dt) {   // Feza ipe değdikçe tıngırdar
    for (let i = 0; i < IZ.length; i++) izSall[i] *= Math.exp(-dt * 5);
    const Y = YUMAK; if (!(Y.durum === 'kac' || Y.durum === 'saklan')) { izSon = -1; return; }
    let en = -1;
    for (let i = 0; i < IZ.length; i++) { if (i >= IZ_IP0 && i < IZ_IP1) continue; const x = IZ[i][0]; if (x < Y.izX0 || x > Y.izX) continue;
      if (Math.abs(x - P.x) < 24 && Math.abs(izY[i] - (P.y - 30)) < 36) { en = i; break; } }
    if (en >= 0 && en !== izSon && M.zaman - izTingT > .18) { izTingT = M.zaman; nota(IZ[en][0], izY[en] - 10); for (let j = Math.max(0, en - 2); j <= Math.min(IZ.length - 1, en + 2); j++) izSall[j] = 3 - Math.abs(j - en); etk(); }
    izSon = en;
  }
  function ipAdim(dt) {   // ip cambazı: her 44 birimde bir nota, inişte titrer
    IPD.titre *= Math.exp(-dt * 3.2);
    const ustte = P.ground && Math.abs(P.y - IP.y) < 1.5 && P.x >= IP.x0 && P.x <= IP.x1 && !(window.OYUN && OYUN.ustundeki);
    if (ustte && !IPD.ustte) { IPD.titre = 1.3; IPD.yol = 0; nota(P.x, IP.y - 6); etk(); if (IPD.ilk) { IPD.ilk = false; de('p_mt_ip'); } }
    if (ustte) { IPD.yol += Math.abs(P.vx) * dt; if (IPD.yol >= IP.notaAdim) { IPD.yol -= IP.notaAdim; nota(P.x, IP.y - 6); IPD.titre = Math.max(IPD.titre, .45); etk(); } }
    IPD.ustte = ustte;
  }
  function yardimAdim() {   // 20 sn ilerleme yoksa: Pırıl yardım cümlesi, Babaanne yukarıyı gösterir (bölgede en çok iki kez)
    if (P.x < BOLGE_X0 || P.x > TETIK.buyu) return;
    if (P.x > enX + 40) { enX = P.x; enXT = M.zaman; return; }
    if (M.zaman - enXT > 20 && M.zaman - sonEtk > 6 && yardimT < 2) { M.soyle(yardimT ? 'p_mt_yardim2' : 'p_mt_yardim1'); tepki('ba', 'isaret', 1.5); yardimT++; enXT = M.zaman; }
  }

  // ══════════ Bere (Bilbo'nun başında; ESLER çağırır: x, y = başın tepesi) ══════════
  function bereCiz(c, x, y, yon, tm) {
    const r = RESIM.bere || YAP.bere();
    c.save(); c.translate(x, y + 3); c.rotate(-.18 * (yon || 1) + Math.sin(tm * 2.2) * .03); c.drawImage(r.cv, -15, -13.5, 30, 22.5); c.restore();
  }
  if (E() && E().susCiz) E().susCiz('bere', bereCiz);

  // Dokunulan şeyin tepkisi; bir şeye değdiyse true (yalnız etkileşim sayımı için; dokunuş hiçbir zaman yutulmaz)
  function dokunDene(x, y) {
    if (YUMAK.durum === 'saklan' && x > PERDE.x0 - 40 && x < PERDE.x1 + 20 && y > PERDE.ust) { YUMAK.dokundu = true; return true; }
    if (x > PERDE.x0 && x < PERDE.x1 && y > PERDE.ust && y < PERDE.etek) { PERDE_D.salla = Math.max(PERDE_D.salla, .6); sfx('hisir'); dokunOlay('perde'); return true; }
    if (Math.abs(x - MINDER.x) < MINDER.w / 2 && y > 630 && y < ZEMIN) { minder.ezV += 7; sfx('boing'); dokunOlay('minder'); return true; }
    if (Math.abs(x - KIRLENT.x) < 34 && y > 600 && y < 655) { KIRLENT.ezV += 9; sfx('pof'); M.fx.tuy(x, y, '#ffd9e6'); return true; }
    if (Math.abs(x - MUZIK.x) < 34 && y > MUZIK.y - 50 && y < MUZIK.y + 8) { muzikCal(); return true; }
    if (Math.abs(x - OYUNCAK.x) < 26 && y > OYUNCAK.y - 44 && y < OYUNCAK.y + 6) { OYC.t = 0; sfx('kikir'); return true; }
    if (Math.abs(x - 19950) < 32 && y > 506 && y < 610) { LAMBA.acik = !LAMBA.acik; sfx('tik'); dokunOlay('lamba'); return true; }
    if (x > KANAT.x0 && x < KANAT.x1 && y > 380 && y < ZEMIN) { KANAT_D.aciV += 2.4; sfx('tik'); return true; }
    if (Math.abs(x - (IP.x0 + IP.x1) / 2) < (IP.x1 - IP.x0) / 2 && Math.abs(y - ipY(x, M.zaman)) < 26) { IPD.titre = 1.4; nota(x, y - 8); return true; }
    for (const yy of YERY) if (Math.abs(x - yy.x) < yy.r + 14 && Math.abs(y - (ZEMIN - yy.r)) < yy.r + 18) { yy.hopV = -420; yy.v += (Math.random() - .5) * 80; sfx('pit'); return true; }
    return false;
  }

  // ══════════ Durak ══════════
  M.durak({
    ad: 'salon', x0: 445, x1: 516,
    adim(dt) {
      isit();
      if (window.YD15 && YD15.isit && cam.x + VW > BOLGE_X0 - 600 && cam.x < BOLGE_X1) { try { YD15.isit(); } catch (e) {} }
      for (const p of PIR) if (p.t < p.omur) { p.t += dt; p.y += p.vy * dt; }
      if (!berTakildi && V16.bere) { berTakildi = true; const e = E(); if (e && e.sus) e.sus('bi', 'bere', true); }   // b16x ile atlandıysa
      ucanAdim(dt);
      MZK.t += dt; MZK.acik = lerp(MZK.acik, MZK.t < MUZIK.sure ? 1 : 0, 1 - Math.exp(-dt * 8));
      if (MZK.t < MUZIK.sure && Math.floor(MZK.t / .45) !== Math.floor((MZK.t - dt) / .45)) M.fx.nota(MUZIK.x + (Math.random() - .5) * 20, MUZIK.y - 44, 1);
      OYC.t += dt; PERDE_D.t += dt; PERDE_D.salla *= Math.exp(-dt * 1.6); LAMBA.t += dt;
      KIRLENT.ezV += (-KIRLENT.ez * 200 - KIRLENT.ezV * 10) * dt; KIRLENT.ez += KIRLENT.ezV * dt;
      KANAT_D.aciV += (-KANAT_D.aci * 40 - KANAT_D.aciV * 3) * dt; KANAT_D.aci += KANAT_D.aciV * dt;
      if (!oyunda()) return;
      if (P.x < BOLGE_X0 - 600 || P.x > BOLGE_X1 + 2400) return;   // uzaktayken yalnız çizim durumları
      corapAdim(); yumakAdim(dt); onlukAdim(dt); buyuAdim(); ipAdim(dt); izTing(dt); yerYumakAdim(dt); yardimAdim();
      // kendiliğinden tepkiler: müzik kutusu yanında durunca, oyuncak rafına inince, oturağa inince, kapı kanadının yanından geçince
      const ust = P.ground;
      if (ust && Math.abs(P.y - MUZIK.y) < 2 && Math.abs(P.x - MUZIK.x) < 44 && MZK.ilk) muzikCal();
      if (ust && Math.abs(P.y - OYUNCAK.y) < 2 && Math.abs(P.x - OYUNCAK.x) < 50 && OYC.t > 2) { OYC.t = 0; sfx('kikir'); etk(); }
      const oturakta = ust && window.OYUN && OYUN.ustundeki && OYUN.ustundeki.tip === 'k16Oturak';
      if (oturakta && Math.abs(P.x - KIRLENT.x) < 60 && !kirBasti) { kirBasti = true; KIRLENT.ezV += 9; sfx('pof'); M.fx.tuy(KIRLENT.x, 620, '#ffd9e6'); etk(); }
      if (!oturakta) kirBasti = false;
      if (P.x >= TETIK.koltuk && P.x < nx(458)) de('p_mt_koltuk');
      if (!KANAT_D.gecti && P.x > KANAT.x0 - 20) { KANAT_D.gecti = true; KANAT_D.aciV += 1.6; sfx('tik'); }
    },
    cizArka(tm) {
      if (gorunur(KANEPE.x0, KANEPE.x1)) yerinde('kanepe');
      perdeCiz(tm);
      if (gorunur(KOMODIN.x - 70, KOMODIN.x + 70)) {
        if (LAMBA.acik) { const p = .85 + .15 * Math.sin(tm * 3); g.fillStyle = '#ffe7a8'; for (const [r, a] of [[90, .1], [62, .12], [38, .16]]) { g.globalAlpha = a * p; g.beginPath(); g.arc(19950, 540, r, 0, PI2); g.fill(); } g.globalAlpha = 1; }
        yerinde('komodin');
      }
      if (gorunur(KANAT.x0, KANAT.x1)) {   // kanat menteşesi etrafında hafifçe salınır
        const a = KANAT_D.aci * .06; g.save(); g.translate(KANAT.x1, 546); g.transform(1 - Math.abs(a), a * .5, 0, 1, 0, 0); g.translate(-KANAT.x1, -546); yerinde('kanat'); g.restore();
      }
    },
    ciz(tm) {
      yerYumakCiz(tm); kirlentCiz(tm); muzikKutusuCiz(tm); oyuncakCiz(tm); ipCiz(tm); izCiz(tm);
      if (YUMAK.durum === 'yuvarlan' || YUMAK.durum === 'cik' || YUMAK.durum === 'sar') yumakCiz(YUMAK.x, YUMAK.y, YUMAK.r, RENK.yumak, YUMAK.don, ZEMIN, .4);
    },
    cizOn(tm) {
      ucanCiz(tm);
      if (YUMAK.durum === 'or') {   // Babaanne'nin elindeki küçülen yumak ve şişe giden ip
        const el = babaanneEl(), r = 8 - 3.5 * ORGU.boy;
        yumakCiz(el.x - 4, el.y - 2, r, RENK.yumak, M.zaman * 6, null, 2);
      }
      piriltiCiz();
    },
    dokun(x, y) {   // hepsi tepki verir ve false döner (Feza yürümeye devam eder); boş yere dokunmak etkileşim sayılmaz
      if (dokunDene(x, y)) etk();
      return false;
    },
    tus() {   // E / Enter: yakındaki şeyi çalıştırır
      if (Math.abs(P.x - MUZIK.x) < 80 && P.y < 500) { muzikCal(); return true; }
      if (YUMAK.durum === 'saklan' && Math.abs(P.x - PERDE.bilboX) < 260) { YUMAK.dokundu = true; return true; }
      return false;
    },
    hedef() {   // ana yolda ileri nokta: minder, (bere örülene dek) perde, büyüme kapısı
      if (P.x < nx(452) - 65) return { x: nx(452), y: yuzey(452) };
      if (!V16.bere && YUMAK.durum !== 'bitti' && P.x < nx(494) + 65) return { x: nx(494), y: yuzey(494) };
      if (V16.kucuk && P.x < nx(510) + 65) return { x: nx(510), y: yuzey(510) };
      return null;
    },
    mesgul() { return M.zaman - sonEtk < 6; }
  });
  M.karakter(tm => {   // Babaanne/Bilbo katmanı: kaçan Bilbo'yu ve perdenin arkasındakini ben çizerim
    const d = YUMAK.durum;
    if (d === 'yuvarlan' || d === 'kac') { const b = E() && E().bi; const v = b ? Math.abs(b.v || 0) : 0; bilboKendimCiz(tm, v > 200 ? 'kos' : v > 18 ? 'yuru' : 'dur', d === 'kac'); }
    else if (d === 'saklan') saklananCiz(tm);
    else if (d === 'cik') bilboKendimCiz(tm, YUMAK.t < .5 ? 'havla' : 'don', false);
  });
})();
