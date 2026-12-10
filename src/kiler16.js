/* kiler16.js — Babaannemin Mutfağı (Bölüm 16), Z4 Kiler (c320–445, x 12800–17800). Sahibi: b16-kiler. Sözleşme: src/BOLUM16.md §4.5, §5 Z4.
   Loş, serin bir kiler; minicik Feza için kavanozlardan bir kule. Ana yol hep yerdedir (tek basamak: erzak kutuları, +1, ZORUNLU);
   gerisi isteğe bağlı üst yol ya da kendiliğinden tepki veren şeyler (soldan sağa):
   - paspas (c321–325): üstüne basınca toz pofu.  · süs çuvallar (c329–330): içinden geçince sallanır, dokununca un pofu.
   - un çuvalı S1 (c333): zıplayarak binilen zıplatıcı (guc 900) → tam üstündeki K1 rafı; her zıplayışta un pofu,
     Feza'nın başında 3 sn un, 150 birimden yakın Bilbo hapşırır.
   - terazi mancınığı (c341 sol kefe, c347 sağ kefe): sol kefeye inince (ya da dokununca) kefe iner, sağ kefedeki un kesesi
     kavis çizip Babaanne'nin kucağında patlar (4. malzeme; Babaanne una bulanır). Yedek: Feza nx(356)'yı geçerse Babaanne geri
     dönüp sol kefeye eliyle bastırır.
   - kavanoz ksilofonu J1..J5 (c353–365): kapağa inince ya da dokununca nota, kapak hoplar, içi parlar; beşi de çalınınca ezgi ve
     en alt raftaki üç katık kâsesi sepete hoplar. Yedek: nx(371)'de Babaanne kâseleri raftan kendisi alır.
   - raf kulesi (c369–404, bal bonusu): bakır tepsi asansörü, oklava, B rafında bal kavanozu (kalp damla, pencereye serçe gelir).
     Tepsi ve oklava "akıllı" bekler: Feza binmek üzereyken uçta bekler (R4: hız ≤ 80, raf hizası 0–2 birim yukarıda).
   - kaşık kaydırağı: B rafının sağ ucundan P.ucus 'k16Kasik' (1,8 sn) → pirinç çuvalının üstündeki kaşık çanağına pof → c415'te yere.
   - erzak kutuları (inişte "tık"), sarımsak-biber örgüsü (c433, dokununca ya da kafa değince şıkır şıkır), soğan filesi
     (c437, zıplatıcı guc 1060) → kuru meyve ipi (s13; kayısı ve incirler sallanır), ceviz sepeti (c443).
   Tepki noktaları (8 sn kuralı, ana yolda ≤ 40 sütun): c324 329 333 341 347 353 356 359 362 365 372 384 395 402 409 414 418 433 437 443.
   Çizim: hepsi bir kez çizilen önbellek tuvallerinden (gradyan yalnız tuval kurulurken); karede gradyan, shadowBlur, new yok.
   SES16: p_mt_kiler = "Burası kiler. Un çuvalına zıpla!"
   SES16: p_mt_terazi = "Teraziye zıpla, bak ne olacak!"
   SES16: p_mt_un_al = "Babaanne una bulandı! Ne komik!"
   SES16: p_mt_kavanoz = "Kavanoz kapakları şarkı söylüyor. Üstlerine bas!"
   SES16: p_mt_katik = "Reçel, zeytin ve peynir sepete hopladı!"
   SES16: p_mt_tepsi = "Tepsiye bin, yukarı çıkalım!"
   SES16: p_mt_bal = "Bal kavanozunu buldun!"
   SES16: p_mt_oklava = "Oklavaya bin, öbür rafa geçelim!"          (yeni, KILER)
   SES16: p_mt_kasik = "Kocaman tahta kaşıktan kaydık!"               (yeni, KILER)
   Ortak: p_mt_yardim1, p_mt_yardim2 (20 sn ilerleme yoksa), hazır p_ciftzipla (c434 konuşma nesnesi). */
'use strict';
(function () {
  if (typeof BOLUM_NO === 'undefined' || BOLUM_NO !== 16 || !window.MUTFAK16) return;
  const M = MUTFAK16;
  const KON = '#5a3d34', KREM = '#fff3d6', TAU = Math.PI * 2, ZEMIN = 720;

  // ══════════════ sabitler (dünya birimi; sütun → x: nx(c) = c*40+20) ══════════════
  const BOLGE_C0 = 320, BOLGE_C1 = 445;
  const PASPAS = { x: 12940, w: 170, ara: 2.5 };
  const SUS_CUVAL = { x: 13200, w: 124 };
  const CUVAL = { c: 333, w: 64, h: 40, guc: 900, hapsuMesafe: 150, unSn: 3 };
  const TER = { sol: 13650, sag: 13890, direk: 13770, w: 84, h: 80, oyna: 40, pivotY: 500, kol: 120, aciMax: Math.asin(40 / 120),
    yay: 260, sonum: 17.7, donSn: 1.5, babaanneX: 13588 };
  const KAV = { x: [14140, 14260, 14380, 14500, 14620], h: [40, 80, 120, 80, 40], w: 100, kapak: 12,
    ic: ['#c9434f', '#f0b33a', '#7a8f45', '#fff3d2', '#b9d86a'], ort: ['#d9534f', '#f2c14e', '#7fae5a', '#7fb2e0', '#8fd0b8'] };
  const EZGI = [0, 2, 3, 4, 3, 2, 1, 0], EZGI_ARA = .22, DAVET_ARA = 3, DAVET_X0 = 13950, DAVET_X1 = 14720;
  const KASE = { x: [14784, 14816, 14848], y: 640, tur: ['recel', 'zeytin', 'peynir'], ara: .28 };
  const TEPSI = { x: 15295, w: 110, h: 10, alt: 640, ust: 438, hiz: 80, ivme: 160, bekle: 1, binince: .7, tepedeKal: 3, makaraY: 190 };
  const OKL = { a: 15700, b: 15860, w: 120, ust: 440, r: 11, hiz: 70, ivme: 140, bekle: .8, ustundeKal: 2.5, rayY: 462 };
  const RAF14 = { x0: 373 * 40, x1: 381 * 40, y: 560 }, RAF_A = { x0: 384 * 40, x1: 391 * 40, y: 440 }, RAF_B = { x0: 398 * 40, x1: 405 * 40, y: 440 };
  const BAL = { x: 16100, y: 440, damlaSn: .9 };
  const PENCERE = { x: 16060, y: 258, r: 44 };
  const KASIK = { tetik: 16180, h0x: 16196, h0y: 446, hkx: 16488, hky: 626, canakX: 16556, canakY: 634, kalin: 9,
    sure: 1.8, tA: .8, tB: 1.12, tC: 1.48, bitisC: 415, hop: 70, otur: 18, gecis: .15 };   // otur: çanağın içinde oturma derinliği
  const PIRINC = { x: 16560, w: 120, h: 70 };
  const KUTU_X0 = 418 * 40, KUTU_X1 = 431 * 40;
  const SARIMSAK = { x: 17340, y0: 300, y1: 578 };
  const FILE = { c: 437, w: 60, h: 30, guc: 1060 };
  const IP = { x0: 17440, x1: 17680, y: 520, meyve: 6 };
  const KUP = { x: 14900 }, CEVIZ = { x: 17740 };
  const YEDEK_UN_X = nx(356), YEDEK_KATIK_X = nx(371), UN_IPTAL_X = nx(352);
  const YARDIM_SN = 20, MESGUL_SN = 6, BUYUK_INIS = 650;
  const HEDEF_C = [333, 341, 353, 418];

  // ══════════════ geometri (§4.5 Z4; yalnız kendi sütunlarımız, yükleme anında) ══════════════
  M.raf(331, 339, 14, 'raf');                                   // K1 kiler rafı (un çuvalının tam üstü)
  M.raf(369, 375, 16, 'raf'); M.raf(373, 380, 14, 'raf');       // raf kulesi: alt iki raf (bindirme 373–375)
  M.raf(384, 390, 11, 'raf'); M.raf(398, 404, 11, 'raf');       // A ve B rafları (tepsi ve oklava arada)
  M.zemin(418, 421, 17, 'kutu'); M.zemin(422, 426, 16, 'kutu'); M.zemin(427, 430, 17, 'kutu');   // erzak kutuları (ZORUNLU, +1)
  M.raf(436, 441, 13, 'ip');                                    // kuru meyve ipi (soğan filesinin tam üstü)

  // ══════════════ küçük yardımcılar ══════════════
  const BOS_V = { malz: {}, katik: [], sepet: [], bal: false };
  const V = () => (typeof V16 !== 'undefined' && V16 ? V16 : BOS_V);
  function hata(ad, e) { if (typeof omHataBildir === 'function') omHataBildir('mutfak16.kiler.' + ad, e); }
  function es(ad, a, b, c) {   // ESLER16 yöntemini güvenle çağır (yoksa sessizce geç)
    const e = window.ESLER16, f = e && e[ad]; if (typeof f !== 'function') return undefined;
    try { return f.call(e, a, b, c); } catch (err) { hata('esler.' + ad, err); return undefined; }
  }
  const BA = () => { const e = window.ESLER16; return e && e.ba && Number.isFinite(e.ba.x) ? e.ba : null; };
  const BI = () => { const e = window.ESLER16; return e && e.bi && Number.isFinite(e.bi.x) ? e.bi : null; };
  function sfx(ad, o) { const m = window.MZ16; if (m && typeof m.sfx === 'function') { try { m.sfx(ad, o); } catch (e) { hata('sfx', e); } } }
  function nota(i, o) { const m = window.MZ16; if (m && typeof m.nota === 'function') { try { m.nota(i, o); } catch (e) { hata('nota', e); } } }
  const dokunOlay = ad => OLAY.emit('mt16Dokun', { ad });
  const gor = (x0, x1) => x1 > cam.x - 40 && x0 < cam.x + VW + 40;
  const ekranda = x => x > cam.x + 30 && x < cam.x + VW - 30;
  const ustunde = o => !!(window.OYUN && OYUN.ustundeki === o);
  const yerde = y => P.ground && Math.abs(P.y - y) < 3;
  let sonEt = -99;
  function etkiles() { sonEt = M.zaman; for (const y of YARDIM) y.t = 0; }
  // Oyun saatiyle gecikme (setTimeout duraklatmayı bilmez; §12.3)
  const ZAMANLAR = [];
  function sonra(sn, fn) { ZAMANLAR.push({ t: M.zaman + sn, fn }); }
  function zamanlariIslet() {
    for (let i = ZAMANLAR.length - 1; i >= 0; i--) if (ZAMANLAR[i].t <= M.zaman) { const z = ZAMANLAR.splice(i, 1)[0]; try { z.fn(); } catch (e) { hata('zaman', e); } }
  }
  function golge(x, w, a) {   // yere düşen yumuşak gölge (hareketli platformların altı)
    if (window.DEV16 && typeof DEV16.golge === 'function') { DEV16.golge(x, ZEMIN, w); g.globalAlpha = 1; return; }
    g.globalAlpha = a; g.fillStyle = KON; g.beginPath(); g.ellipse(x, ZEMIN, w / 2, Math.max(3, w * .07), 0, 0, TAU); g.fill(); g.globalAlpha = 1;
  }
  function daire(c, x, y, r, renk) { c.fillStyle = renk; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }

  // ══════════════ önbellek tuvalleri (bir kez; ölçek 2, büyükler 1,5) ══════════════
  const SPR = {};
  function tuval(ad, w, h, olc, ox, oy, fn) {
    let c = SPR[ad]; if (c) return c;
    c = document.createElement('canvas'); c.width = Math.ceil(w * olc); c.height = Math.ceil(h * olc);
    const x = c.getContext('2d'); x.scale(olc, olc); x.lineJoin = 'round'; x.lineCap = 'round'; x.strokeStyle = KON; x.lineWidth = 2.6;
    try { fn(x, w, h); } catch (e) { hata('tuval.' + ad, e); }
    c.w = w; c.h = h; c.ox = ox; c.oy = oy; SPR[ad] = c; return c;
  }
  const koy = (c, x, y) => g.drawImage(c, x - c.ox, y - c.oy, c.w, c.h);   // tuvali çapa noktasıyla (ox, oy) dünyaya koy
  function krem(x, x0, y, w, k) { x.fillStyle = KREM; x.fillRect(x0, y, w, k || 3.5); }   // basılabilir yüzeyin krem üst kenarı

  // un çuvalı (yatık, şişkin): çapa alt orta; üst yüzü çapanın 40 üstü (dünyada 680)
  const spCuval = () => tuval('cuval', 96, 58, 2, 48, 54, x => {
    x.translate(48, 54);
    x.fillStyle = '#d8c193'; x.beginPath(); x.roundRect(-40, -40, 80, 40, 15); x.fill();
    x.fillStyle = '#ecdcb8'; x.beginPath(); x.roundRect(-37, -39, 74, 23, 11); x.fill();
    x.fillStyle = 'rgba(90,61,52,.14)'; x.beginPath(); x.roundRect(-38, -12, 76, 11, 6); x.fill();
    x.strokeStyle = '#86a9cf'; x.lineWidth = 3.6;
    x.beginPath(); x.moveTo(-21, -39); x.quadraticCurveTo(-24, -20, -21, -2); x.moveTo(21, -39); x.quadraticCurveTo(24, -20, 21, -2); x.stroke();
    x.strokeStyle = '#c99a4a'; x.lineWidth = 2;   // buğday başağı resmi (yazı yok)
    x.beginPath(); x.moveTo(0, -8); x.lineTo(0, -30);
    for (let k = 0; k < 4; k++) { const y = -14 - k * 5; x.moveTo(0, y); x.lineTo(-5, y - 4); x.moveTo(0, y); x.lineTo(5, y - 4); }
    x.stroke();
    x.strokeStyle = KON; x.lineWidth = 2.6; x.beginPath(); x.roundRect(-40, -40, 80, 40, 15); x.stroke();
    for (const s of [-1, 1]) {   // bağlı iki uç
      x.fillStyle = '#d8c193'; x.beginPath(); x.ellipse(s * 42, -27, 7, 9, s * .5, 0, TAU); x.fill(); x.stroke();
      x.strokeStyle = '#b2493f'; x.lineWidth = 2.4; x.beginPath(); x.moveTo(s * 37, -33); x.lineTo(s * 39, -21); x.stroke(); x.strokeStyle = KON; x.lineWidth = 2.6;
    }
    krem(x, -30, -40, 60);
  });
  // iki süs çuval (basılamaz: soluk, ince kontur)
  const spSusCuval = () => tuval('susCuval', SUS_CUVAL.w, 104, 2, SUS_CUVAL.w / 2, 102, x => {
    x.translate(SUS_CUVAL.w / 2, 102); x.globalAlpha = .82; x.lineWidth = 2;
    const cuv = (cx, h, w, egik, renk) => {
      x.save(); x.translate(cx, 0); x.rotate(egik);
      x.fillStyle = renk; x.beginPath(); x.moveTo(-w / 2, 0); x.quadraticCurveTo(-w / 2 - 6, -h * .6, -w * .3, -h); x.lineTo(w * .3, -h);
      x.quadraticCurveTo(w / 2 + 6, -h * .6, w / 2, 0); x.closePath(); x.fill(); x.stroke();
      x.fillStyle = 'rgba(90,61,52,.13)'; x.fillRect(-w / 2, -h * .28, w, h * .28);
      x.strokeStyle = '#b2493f'; x.beginPath(); x.moveTo(-w * .3, -h + 6); x.lineTo(w * .3, -h + 6); x.stroke(); x.strokeStyle = KON;
      x.fillStyle = '#fbf6ea'; x.beginPath(); x.ellipse(0, -h - 3, w * .28, 6, 0, 0, TAU); x.fill(); x.stroke();
      x.restore();
    };
    cuv(-26, 92, 62, -.05, '#e6d6b4'); cuv(30, 70, 58, .12, '#dcc8a2');
  });
  // terazi direği (ahşap kaide + pirinç direk + gösterge yarım dairesi); çapa: direğin dibi; pivot çapanın 220 üstü
  const spDirek = () => tuval('direk', 84, 256, 1.5, 42, 252, x => {
    x.translate(42, 252);
    x.fillStyle = '#b9824e'; x.beginPath(); x.roundRect(-36, -18, 72, 18, 5); x.fill(); x.stroke(); krem(x, -33, -18, 66, 3);
    x.fillStyle = '#c7953a'; x.fillRect(-6, -214, 12, 196);
    x.fillStyle = '#e2b552'; x.fillRect(-6, -214, 5, 196);
    x.strokeRect(-6, -214, 12, 196);
    for (const y of [-40, -120, -190]) { x.fillStyle = '#9c6d26'; x.beginPath(); x.roundRect(-9, y - 4, 18, 8, 3); x.fill(); x.stroke(); }
    x.fillStyle = '#fbf3df'; x.beginPath(); x.arc(0, -220, 30, Math.PI, 0); x.closePath(); x.fill(); x.stroke();   // gösterge
    x.strokeStyle = '#9c6d26'; x.lineWidth = 2;
    for (let k = 0; k <= 4; k++) { const a = Math.PI + k * Math.PI / 4; x.beginPath(); x.moveTo(Math.cos(a) * 22, -220 + Math.sin(a) * 22); x.lineTo(Math.cos(a) * 28, -220 + Math.sin(a) * 28); x.stroke(); }
  });
  // terazi kirişi; çapa pivot
  const spKiris = () => tuval('kiris', 264, 26, 2, 132, 13, x => {
    x.translate(132, 13);
    x.fillStyle = '#c7953a'; x.beginPath(); x.roundRect(-124, -4, 248, 8, 4); x.fill(); x.stroke();
    x.fillStyle = '#e2b552'; x.fillRect(-120, -3, 240, 2.5);
    for (const s of [-1, 1]) { x.fillStyle = '#9c6d26'; x.beginPath(); x.arc(s * 120, 0, 5, 0, TAU); x.fill(); x.stroke(); }
    x.fillStyle = '#e2b552'; x.beginPath(); x.arc(0, 0, 9, 0, TAU); x.fill(); x.stroke();
    x.fillStyle = KON; x.beginPath(); x.arc(0, 0, 2.5, 0, TAU); x.fill();
  });
  // kefe (sığ pirinç tas); çapa: ağız üstünün ortası (basılan yüzey)
  const spKefe = () => tuval('kefe', 100, 28, 2, 50, 4, x => {
    x.translate(50, 4);
    x.fillStyle = '#c7953a'; x.beginPath(); x.moveTo(-44, 2); x.quadraticCurveTo(-36, 22, 0, 22); x.quadraticCurveTo(36, 22, 44, 2); x.closePath(); x.fill(); x.stroke();
    x.fillStyle = '#9c6d26'; x.beginPath(); x.moveTo(-30, 14); x.quadraticCurveTo(0, 24, 30, 14); x.quadraticCurveTo(0, 19, -30, 14); x.fill();
    x.fillStyle = '#e2b552'; x.beginPath(); x.roundRect(-46, -2, 92, 7, 3.5); x.fill(); x.stroke();
    krem(x, -40, -2, 80, 3);
  });
  // un kesesi (bez, mavi şeritli, kırmızı iple bağlı); çapa alt orta
  const spKese = () => tuval('kese', 40, 46, 2, 20, 44, x => {
    x.translate(20, 44);
    x.fillStyle = '#fbf6ec'; x.beginPath(); x.moveTo(-14, 0); x.quadraticCurveTo(-18, -18, -8, -28); x.lineTo(8, -28); x.quadraticCurveTo(18, -18, 14, 0); x.closePath(); x.fill(); x.stroke();
    x.fillStyle = 'rgba(90,61,52,.12)'; x.fillRect(-15, -8, 30, 8);
    x.strokeStyle = '#86a9cf'; x.lineWidth = 3; x.beginPath(); x.moveTo(-15, -12); x.quadraticCurveTo(0, -9, 15, -12); x.stroke();
    x.fillStyle = '#fbf6ec'; x.strokeStyle = KON; x.lineWidth = 2.2; x.beginPath(); x.moveTo(-8, -28); x.lineTo(-11, -38); x.lineTo(11, -38); x.lineTo(8, -28); x.fill(); x.stroke();
    x.strokeStyle = '#c4473f'; x.lineWidth = 2.6; x.beginPath(); x.moveTo(-9, -29); x.lineTo(9, -29); x.stroke();
    x.beginPath(); x.ellipse(-5, -32, 4, 2.5, -.5, 0, TAU); x.ellipse(5, -32, 4, 2.5, .5, 0, TAU); x.stroke();
    daire(x, 0, -40, 3, 'rgba(255,255,255,.9)');
  });
  // kavanoz gövdesi (etiketsiz cam + içindekiler); çapa alt orta; yüksekliği KAV.h[i]
  function icDetay(x, i, iy, w, h) {
    if (i === 0) { x.fillStyle = 'rgba(255,255,255,.28)'; x.beginPath(); x.ellipse(w / 2, iy + 5, w * .34, 4, 0, 0, TAU); x.fill(); }   // reçel
    else if (i === 1) { x.fillStyle = 'rgba(255,240,180,.5)'; for (let k = 0; k < 3; k++) x.fillRect(14 + k * 26, iy + 6, 14, 3); }   // bal
    else if (i === 2) { for (let k = 0; k < 9; k++) { const px = 16 + (k % 4) * 22 + (k > 3 ? 11 : 0), py = iy + 10 + Math.floor(k / 4) * 18; if (py < h - 8) { daire(x, px, py, 7, '#4f6a34'); daire(x, px - 2, py - 2, 2, '#c94f4f'); } } }   // zeytin
    else if (i === 3) { x.fillStyle = '#ffffff'; x.strokeStyle = 'rgba(90,61,52,.35)'; x.lineWidth = 1.5; for (let k = 0; k < 8; k++) { const px = 12 + (k % 4) * 21, py = iy + 6 + Math.floor(k / 4) * 18; if (py < h - 10) { x.beginPath(); x.roundRect(px, py, 16, 14, 3); x.fill(); x.stroke(); } } }   // peynir
    else { x.strokeStyle = '#7fa24a'; x.lineWidth = 2; for (let k = 0; k < 5; k++) { const px = 18 + k * 17, py = iy + 8 + (k % 2) * 8; x.beginPath(); x.ellipse(px, py, 7, 5, 0, 0, TAU); x.stroke(); } }   // turşu
  }
  function spKavanoz(i) {
    const h = KAV.h[i], w = KAV.w, kap = KAV.kapak;
    return tuval('kav' + i, w + 12, h + 6, 2, w / 2 + 6, h + 2, x => {
      x.translate(6, 2);
      x.fillStyle = '#d9ece7'; x.beginPath(); x.roundRect(3, kap - 3, w - 6, h - kap + 3, [6, 6, 14, 14]); x.fill();
      const iy = kap + (h - kap) * .24;
      x.save(); x.beginPath(); x.roundRect(7, iy, w - 14, h - iy - 3, [4, 4, 11, 11]); x.clip();
      x.fillStyle = KAV.ic[i]; x.fillRect(0, iy, w, h);
      x.fillStyle = 'rgba(40,30,30,.13)'; x.fillRect(0, h - (h - iy) * .35, w, h);
      icDetay(x, i, iy, w, h);
      x.restore();
      x.fillStyle = 'rgba(255,255,255,.42)'; x.beginPath(); x.roundRect(12, kap + 3, 7, Math.max(6, h - kap - 12), 3.5); x.fill();
      x.beginPath(); x.roundRect(3, kap - 3, w - 6, h - kap + 3, [6, 6, 14, 14]); x.stroke();
    });
  }
  // kavanozun bez kapağı (kareli, fırfırlı, iple bağlı); çapa: üst kenarın ortası (basılan yüzey)
  function spKapak(i) {
    const w = KAV.w + 6;
    return tuval('kap' + i, w + 6, 24, 2, w / 2 + 3, 2, x => {
      x.translate(3, 2);
      const yol = () => { x.beginPath(); x.moveTo(0, 0); x.lineTo(w, 0); x.lineTo(w, 13); for (let k = 0; k < 8; k++) x.quadraticCurveTo(w - (k + .5) * w / 8, 21, w - (k + 1) * w / 8, 13); x.closePath(); };
      x.fillStyle = KAV.ort[i]; yol(); x.fill();
      x.save(); yol(); x.clip(); x.fillStyle = 'rgba(255,255,255,.42)';
      for (let gx = 0; gx < w; gx += 12) for (let gy = 0; gy < 22; gy += 12) { x.fillRect(gx, gy, 6, 22); x.fillRect(0, gy, w, 6); }
      x.restore();
      yol(); x.stroke();
      x.strokeStyle = '#8a5a3a'; x.lineWidth = 2.2; x.beginPath(); x.moveTo(1, 10); x.lineTo(w - 1, 10); x.stroke();
      krem(x, 2, 0, w - 4, 3.5);
    });
  }
  // sıcak parıltı (kavanozun içi, bal, katık); çapa orta
  const spParilti = () => tuval('parilti', 140, 140, 1, 70, 70, x => {
    const r = x.createRadialGradient(70, 70, 4, 70, 70, 70);
    r.addColorStop(0, 'rgba(255,246,210,.95)'); r.addColorStop(.45, 'rgba(255,226,150,.45)'); r.addColorStop(1, 'rgba(255,220,140,0)');
    x.fillStyle = r; x.fillRect(0, 0, 140, 140);
  });
  // bakır tepsi; çapa: üst yüzün ortası
  const spTepsi = () => tuval('tepsi', 124, 30, 2, 62, 4, x => {
    x.translate(62, 4);
    x.fillStyle = '#9a5230'; x.beginPath(); x.moveTo(-50, 8); x.quadraticCurveTo(-44, 22, 0, 22); x.quadraticCurveTo(44, 22, 50, 8); x.closePath(); x.fill(); x.stroke();
    x.fillStyle = '#c6703c'; x.beginPath(); x.roundRect(-57, -1, 114, 11, 5.5); x.fill(); x.stroke();
    x.fillStyle = '#e3935a'; x.fillRect(-52, 2, 104, 3);
    x.fillStyle = 'rgba(255,240,220,.55)'; for (let k = -4; k <= 4; k++) daire(x, k * 11, 15, 1.4, 'rgba(255,224,190,.6)');   // kakma noktalar
    krem(x, -50, -1, 100, 3);
  });
  // tahta kaşığın sapı: yerel x ekseni boyunca; çapa üst uç
  const SAP_L = Math.hypot(KASIK.hkx - KASIK.h0x, KASIK.hky - KASIK.h0y), SAP_A = Math.atan2(KASIK.hky - KASIK.h0y, KASIK.hkx - KASIK.h0x);
  const spSap = () => tuval('sap', SAP_L + 24, 34, 1.5, 8, 17, x => {
    x.translate(8, 17);
    x.fillStyle = '#c98c55'; x.beginPath(); x.moveTo(-4, -8); x.lineTo(SAP_L + 8, -10); x.lineTo(SAP_L + 8, 10); x.lineTo(-4, 8); x.arc(-4, 0, 8, Math.PI / 2, -Math.PI / 2); x.closePath(); x.fill();
    x.fillStyle = '#e2b07a'; x.beginPath(); x.moveTo(-4, -8); x.lineTo(SAP_L + 8, -10); x.lineTo(SAP_L + 8, -3); x.lineTo(-4, -2); x.closePath(); x.fill();
    x.strokeStyle = 'rgba(143,95,54,.55)'; x.lineWidth = 1.4;
    for (let k = 0; k < 6; k++) { const px = 30 + k * (SAP_L - 50) / 5; x.beginPath(); x.moveTo(px, -2); x.quadraticCurveTo(px + 18, 2, px + 36, 0); x.stroke(); }
    x.strokeStyle = KON; x.lineWidth = 2.6;
    x.beginPath(); x.moveTo(-4, -8); x.lineTo(SAP_L + 8, -10); x.moveTo(-4, 8); x.lineTo(SAP_L + 8, 10); x.arc(-4, 0, 8, Math.PI / 2, Math.PI * 1.5); x.stroke();
    krem(x, 0, -9, SAP_L, 3);
  });
  // kaşığın çanağı (yukarıdan 3/4 bakış); çapa orta. Ön kenar ayrıca çizilir ki Feza çanağın İÇİNDE dursun.
  const spCanak = () => tuval('canak', 168, 64, 1.5, 84, 30, x => {
    x.translate(84, 30);
    x.fillStyle = '#c98c55'; x.beginPath(); x.ellipse(0, 4, 76, 24, 0, 0, TAU); x.fill(); x.stroke();
    x.fillStyle = '#a8703f'; x.beginPath(); x.ellipse(0, 1, 64, 16, 0, 0, TAU); x.fill();
    x.fillStyle = '#b97f49'; x.beginPath(); x.ellipse(4, 4, 52, 11, 0, 0, TAU); x.fill();
    x.fillStyle = 'rgba(255,236,200,.5)'; x.beginPath(); x.ellipse(-30, -6, 20, 4, -.1, 0, TAU); x.fill();
  });
  const spCanakOn = () => tuval('canakOn', 168, 40, 1.5, 84, 6, x => {
    x.translate(84, 6);
    x.fillStyle = '#c98c55'; x.beginPath(); x.ellipse(0, -2, 76, 24, 0, .12, Math.PI - .12); x.ellipse(0, -5, 64, 16, 0, Math.PI - .2, .2, true); x.closePath(); x.fill();
    x.beginPath(); x.ellipse(0, -2, 76, 24, 0, .12, Math.PI - .12); x.stroke();
  });
  // pirinç çuvalı (ağzı açık, kenarı kıvrık); çapa alt orta
  const spPirinc = () => tuval('pirinc', 140, 92, 1.5, 70, 88, x => {
    x.translate(70, 88); const w = PIRINC.w, h = PIRINC.h;
    x.fillStyle = '#d6bd8f'; x.beginPath(); x.moveTo(-w / 2, 0); x.quadraticCurveTo(-w / 2 - 8, -h * .55, -w / 2 + 6, -h); x.lineTo(w / 2 - 6, -h); x.quadraticCurveTo(w / 2 + 8, -h * .55, w / 2, 0); x.closePath(); x.fill(); x.stroke();
    x.fillStyle = 'rgba(90,61,52,.15)'; x.fillRect(-w / 2 - 2, -18, w + 4, 18);
    x.fillStyle = '#e9d8b2'; x.beginPath(); x.roundRect(-w / 2 + 2, -h - 6, w - 4, 14, 7); x.fill(); x.stroke();   // kıvrık ağız
    x.fillStyle = '#fbf8f0'; x.beginPath(); x.ellipse(0, -h - 4, w / 2 - 12, 7, 0, Math.PI, 0); x.fill();
    x.fillStyle = '#e6dcc4'; for (let k = 0; k < 14; k++) x.fillRect(-40 + k * 6, -h - 7 + (k % 3) * 1.5, 3, 1.5);
    x.strokeStyle = '#a98a5c'; x.lineWidth = 1.6; x.beginPath(); x.moveTo(-20, -40); x.lineTo(-6, -30); x.moveTo(14, -48); x.lineTo(24, -36); x.stroke();   // bez dikişi
  });
  // sarımsak ve kırmızı biber örgüsü; çapa: çivi (üst orta)
  const spSarimsak = () => tuval('sarimsak', 76, 292, 1.5, 38, 4, x => {
    x.translate(38, 4);
    x.strokeStyle = '#c9a25a'; x.lineWidth = 5; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(-4, 140, 0, 270); x.stroke();
    x.strokeStyle = KON; x.lineWidth = 2.4;
    for (let k = 0; k < 9; k++) {
      const y = 26 + k * 28, s = k % 2 ? 1 : -1;
      if (k % 3 === 2) { x.fillStyle = '#d9483b'; x.beginPath(); x.moveTo(s * 2, y - 10); x.quadraticCurveTo(s * 22, y, s * 12, y + 24); x.quadraticCurveTo(s * 6, y + 6, s * 2, y - 10); x.fill(); x.stroke(); x.fillStyle = '#5f9d4c'; x.fillRect(s * 2 - 2, y - 13, 4, 5); }
      else { x.fillStyle = '#f6eef6'; x.beginPath(); x.moveTo(s * 4, y - 12); x.bezierCurveTo(s * 22, y - 6, s * 22, y + 14, s * 9, y + 14); x.bezierCurveTo(s * -4, y + 14, s * -2, y - 4, s * 4, y - 12); x.fill(); x.stroke();
        x.strokeStyle = '#d7c2dc'; x.lineWidth = 1.4; x.beginPath(); x.moveTo(s * 9, y - 6); x.lineTo(s * 10, y + 12); x.stroke(); x.strokeStyle = KON; x.lineWidth = 2.4; }
    }
    x.strokeStyle = '#c9a25a'; x.lineWidth = 2; for (let k = -2; k <= 2; k++) { x.beginPath(); x.moveTo(0, 268); x.lineTo(k * 4, 286); x.stroke(); }   // püskül
    daire(x, 0, 0, 3.5, '#8a6a4a');
  });
  // soğan filesi (zıplatıcı); çapa alt orta; üst yüzü çapanın 30 üstü
  const spFile = () => tuval('file', 88, 50, 2, 44, 46, x => {
    x.translate(44, 46);
    const sogan = (cx, cy, r, renk) => { x.fillStyle = renk; x.beginPath(); x.moveTo(cx, cy - r - 5); x.quadraticCurveTo(cx + r * 1.2, cy - r * .4, cx + r * .9, cy + r * .6); x.quadraticCurveTo(cx, cy + r * 1.1, cx - r * .9, cy + r * .6); x.quadraticCurveTo(cx - r * 1.2, cy - r * .4, cx, cy - r - 5); x.fill(); x.stroke(); };
    sogan(-18, -10, 11, '#d99a4e'); sogan(17, -10, 11, '#b05a7e'); sogan(0, -12, 12, '#e3ad5c'); sogan(-6, -22, 8, '#c9584f'); sogan(10, -23, 8, '#e3ad5c');
    x.strokeStyle = 'rgba(214,78,58,.85)'; x.lineWidth = 1.6;   // file ağı
    for (let k = -4; k <= 4; k++) { x.beginPath(); x.moveTo(k * 9 - 12, 0); x.lineTo(k * 9 + 12, -30); x.moveTo(k * 9 + 12, 0); x.lineTo(k * 9 - 12, -30); x.stroke(); }
    x.strokeStyle = KON; x.lineWidth = 2.6; x.beginPath(); x.roundRect(-30, -31, 60, 31, 13); x.stroke();
    x.fillStyle = '#d64e3a'; x.beginPath(); x.ellipse(28, -30, 5, 3, .6, 0, TAU); x.fill(); x.stroke();
    krem(x, -18, -31, 36, 3);
  });
  // turşu küpü (kapak ayrıca çizilir); çapa alt orta
  const spKup = () => tuval('kup', 72, 66, 2, 36, 64, x => {
    x.translate(36, 64);
    x.fillStyle = '#c97a4a'; x.beginPath(); x.moveTo(-18, 0); x.quadraticCurveTo(-34, -24, -20, -52); x.lineTo(20, -52); x.quadraticCurveTo(34, -24, 18, 0); x.closePath(); x.fill(); x.stroke();
    x.fillStyle = 'rgba(90,40,20,.18)'; x.fillRect(-26, -16, 52, 16);
    x.fillStyle = '#e09a6a'; x.beginPath(); x.roundRect(-23, -58, 46, 9, 4); x.fill(); x.stroke();
    x.strokeStyle = '#f2c9a6'; x.lineWidth = 2; x.beginPath(); x.moveTo(-22, -30); x.quadraticCurveTo(0, -24, 22, -30); x.stroke();
  });
  // ceviz sepeti (hasır); çapa alt orta
  const spCeviz = () => tuval('ceviz', 86, 46, 2, 43, 44, x => {
    x.translate(43, 44);
    x.fillStyle = '#d4a35f'; x.beginPath(); x.moveTo(-36, -26); x.lineTo(36, -26); x.lineTo(28, 0); x.lineTo(-28, 0); x.closePath(); x.fill(); x.stroke();
    x.strokeStyle = '#a8763d'; x.lineWidth = 1.6;
    for (let k = 0; k < 3; k++) { const y = -20 + k * 7; x.beginPath(); x.moveTo(-34 + k * 2, y); x.lineTo(34 - k * 2, y); x.stroke(); }
    for (let k = -4; k <= 4; k++) { x.beginPath(); x.moveTo(k * 8, -26); x.lineTo(k * 6.5, 0); x.stroke(); }
    x.strokeStyle = KON; x.lineWidth = 2.6; x.beginPath(); x.ellipse(0, -26, 37, 5, 0, 0, TAU); x.stroke();
  });
  // paspas (kilim desenli, saçaklı); çapa orta
  const spPaspas = () => tuval('paspas', 180, 18, 2, 90, 9, x => {
    x.translate(90, 9);
    x.fillStyle = '#c4584a'; x.beginPath(); x.roundRect(-82, -5, 164, 10, 3); x.fill(); x.stroke();
    x.fillStyle = '#f0c96a'; for (let k = -3; k <= 3; k++) { x.beginPath(); x.moveTo(k * 22 - 6, 0); x.lineTo(k * 22, -3.5); x.lineTo(k * 22 + 6, 0); x.lineTo(k * 22, 3.5); x.fill(); }
    x.strokeStyle = '#e8d6b0'; x.lineWidth = 1.5; for (let k = 0; k < 5; k++) { x.beginPath(); x.moveTo(-82, -4 + k * 2); x.lineTo(-88, -4 + k * 2); x.moveTo(82, -4 + k * 2); x.lineTo(88, -4 + k * 2); x.stroke(); }
  });
  // kilerin küçük yuvarlak penceresi (serçe buraya gelir); çapa orta
  const spPencere = () => tuval('pencere', 112, 124, 2, 56, 56, x => {
    x.translate(56, 56); const r = PENCERE.r;
    x.fillStyle = '#9a6b45'; daire(x, 0, 0, r + 8, '#9a6b45'); x.stroke();
    daire(x, 0, 0, r, '#cfeaf6');
    x.fillStyle = '#fff6dc'; x.beginPath(); x.arc(-12, 10, 16, 0, TAU); x.arc(4, 4, 14, 0, TAU); x.arc(16, 12, 11, 0, TAU); x.fill();   // bulut
    x.globalAlpha = .35; daire(x, 18, -16, 12, '#fff3b4'); x.globalAlpha = 1;   // güneş
    x.strokeStyle = '#9a6b45'; x.lineWidth = 5; x.beginPath(); x.moveTo(-r, 0); x.lineTo(r, 0); x.moveTo(0, -r); x.lineTo(0, r); x.stroke();
    x.strokeStyle = KON; x.lineWidth = 2.4; x.beginPath(); x.arc(0, 0, r, 0, TAU); x.stroke();
    x.fillStyle = '#b9824e'; x.beginPath(); x.roundRect(-40, r + 2, 80, 10, 4); x.fill(); x.stroke();   // pervaz
  });
  // bal kavanozu (bez kapaklı, kepçeli); çapa alt orta
  const spBal = () => tuval('bal', 60, 70, 2, 30, 66, x => {
    x.translate(30, 66);
    x.fillStyle = '#f0b33a'; x.beginPath(); x.moveTo(-17, 0); x.quadraticCurveTo(-26, -20, -16, -40); x.lineTo(16, -40); x.quadraticCurveTo(26, -20, 17, 0); x.closePath(); x.fill();
    x.fillStyle = 'rgba(150,80,10,.18)'; x.fillRect(-24, -12, 48, 12);
    x.fillStyle = 'rgba(255,248,214,.5)'; x.beginPath(); x.roundRect(-14, -34, 6, 22, 3); x.fill();
    x.beginPath(); x.moveTo(-17, 0); x.quadraticCurveTo(-26, -20, -16, -40); x.lineTo(16, -40); x.quadraticCurveTo(26, -20, 17, 0); x.closePath(); x.stroke();
    x.fillStyle = '#e8a64e'; x.beginPath(); x.moveTo(-19, -40); x.lineTo(19, -40); x.quadraticCurveTo(12, -50, 0, -50); x.quadraticCurveTo(-12, -50, -19, -40); x.fill(); x.stroke();
    x.strokeStyle = '#c4473f'; x.lineWidth = 2.4; x.beginPath(); x.moveTo(-17, -41); x.lineTo(17, -41); x.stroke();
    x.strokeStyle = KON; x.fillStyle = '#c98c55'; x.lineWidth = 2.2; x.beginPath(); x.roundRect(8, -64, 5, 26, 2.5); x.fill(); x.stroke();   // bal kepçesi
    x.beginPath(); x.ellipse(10.5, -64, 6, 4, 0, 0, TAU); x.fill(); x.stroke();
  });
  // Kameranın önündeki kavşakta karede en çok bir tuval ısıtılır (ilk görüşte takılma olmasın)
  const ISIT = [spPaspas, spSusCuval, spCuval, spDirek, spKiris, spKefe, spKese, () => spKavanoz(0), () => spKapak(0), () => spKavanoz(1), () => spKapak(1),
    () => spKavanoz(2), () => spKapak(2), () => spKavanoz(3), () => spKapak(3), () => spKavanoz(4), () => spKapak(4), spParilti, spKup, spTepsi,
    spPencere, spBal, spSap, spCanak, spCanakOn, spPirinc, spSarimsak, spFile, spCeviz];
  let isitI = 0;

  // ══════════════ durumlar ══════════════
  const TERAZI = { egim: 0, egimV: 0, hedef: 0, donT: 0, igne: 0, igneV: 0, notaI: 0 };
  const KESE = { faz: 'kefe', t: 0, x0: 0, y0: 0, x: 0, y: 0, aci: 0, kim: '' };   // kefe | ucus | yok
  const UNY = { faz: '', t: 0 };                                                    // yedek: '' | git | bas | bekle | bitti
  let unSozBekle = 0;
  const KAVD = { calindi: [false, false, false, false, false], davetT: 0, ezgi: -1, ezgiT: 0 };
  const KASELER = KASE.tur.map((tur, i) => ({ tur, x: KASE.x[i], faz: 'raf', t: 0, sall: 0 }));   // raf | sira | hop | gitti
  const BALD = { t: -1, damla: 0 };
  const SERCE = { faz: 'yok', t: 0, x: 0, y: 0, hop: 0 };
  const KS = { tip: 'k16Kasik', t: 0, x: 0, y: 0, ox: 0, oy: 0, aci: 0, sev: 0, poz: 'kayma', pof: false, basOnce: false, adim: null, sayi: 0 };
  const PR = { x: 0, y: 0, vx: 0, vy: 0 };
  const FZ_O = { aci: 0, vy: 0, ruzgar: 1, sevinc: 0 };
  const KASIKD = { wob: 0, dip: 0 };
  const PIRD = { ez: 0, sonT: -9 };
  const SARD = { a: 0, v: 0, sonT: -9 };
  const MEYVE = Array.from({ length: IP.meyve }, (_, k) => ({ x: IP.x0 + 25 + k * 42, tur: k % 2 ? 'incir' : 'kayisi', ip: 12 + (k % 3) * 5, a: 0, v: 0, ust: false }));
  const KUPD = { kapak: 0, kapakV: 0, kab: -1, sonT: -9 };
  const CEVD = { t: -1, sonT: -9 };
  const PASD = { sonT: -9 };
  const SUSD = { sall: 0, v: 0, sonT: -9 };
  const BULUTLAR = Array.from({ length: 4 }, () => ({ t: 9, x: 0, y: 0, k: 1 }));
  function bulut(x, y, k) { const b = BULUTLAR.find(o => o.t >= 1.2) || BULUTLAR[0]; b.t = 0; b.x = x; b.y = y; b.k = k || 1; }
  const SOZ = [{ c: 324, k: 'p_mt_kiler' }, { c: 336, k: 'p_mt_terazi', ister: () => !V().malz.un },
    { c: 350, k: 'p_mt_kavanoz', ister: () => !V().katik.length }, { c: 368, k: 'p_mt_tepsi', ister: () => !V().bal }];
  for (const s of SOZ) s.oldu = s.c < M.bas;   // ?b16x ile atlanan yerin cümlesi söylenmez
  let oklavaSoz = false, kasikSoz = false, kuleIsaret = false, oncekiYerde = true, tepsiHav = 0;
  // 20 sn ilerleme yoksa yardım (her etkinlikte bir kez; Babaanne yukarıyı işaret eder)
  const YARDIM = [{ x0: 13240, x1: 14000, bitti: () => V().malz.un, k: 'p_mt_yardim2', t: 0, oldu: false },
    { x0: 14000, x1: 14760, bitti: () => V().katik.length > 0, k: 'p_mt_yardim2', t: 0, oldu: false },
    { x0: 14760, x1: 16220, bitti: () => V().bal, k: 'p_mt_yardim1', t: 0, oldu: false }];

  // ══════════════ cisimli nesneler (oyun.js'ten ÖNCE; R8) ══════════════
  const cisim = (w, h) => ({ w, h, tip: 'ustten', aktif: true, dx: 0, dy: 0 });
  M.durak({ ad: 'kiler', x0: BOLGE_C0, x1: BOLGE_C1, adim, cizArka, ciz, cizOn, dokun, hedef, mesgul: () => M.zaman - sonEt < MESGUL_SN });
  const cuval = M.nesne('k16Cuval', CUVAL.c, ZEMIN, { cisim: cisim(CUVAL.w, CUVAL.h), ez: 0, zipT: -9 });
  const kefeSol = M.nesne('k16Terazi', Math.floor(TER.sol / T), ZEMIN, { x: TER.sol, yan: -1, cisim: cisim(TER.w, TER.h) });
  const kefeSag = M.nesne('k16Terazi', Math.floor(TER.sag / T), ZEMIN, { x: TER.sag, yan: 1, cisim: cisim(TER.w, TER.h) });
  const kavanozlar = KAV.x.map((x, i) => M.nesne('k16Kavanoz', Math.floor(x / T), ZEMIN, { x, i, cisim: cisim(KAV.w, KAV.h[i]), bas: 0, basV: 0, hop: 0, hopV: 0, parla: 0, davet: 0 }));
  const tepsi = M.nesne('k16Tepsi', Math.floor(TEPSI.x / T), TEPSI.alt + TEPSI.h, { x: TEPSI.x, cisim: cisim(TEPSI.w, TEPSI.h) });
  const oklava = M.nesne('k16Oklava', Math.floor(OKL.a / T), OKL.ust + 2 * OKL.r, { x: OKL.a, cisim: cisim(OKL.w, 2 * OKL.r) });
  const file = M.nesne('k16File', FILE.c, ZEMIN, { cisim: cisim(FILE.w, FILE.h), ez: 0, zipT: -9 });
  M.kasa(370);
  M.nesne('konusma', 434, ZEMIN, { anahtar: 'p_ciftzipla', r: 120 });

  // ── zıplatıcılar: un çuvalı ve soğan filesi (zıplayarak binilir; R3: hedef raf tam üstte) ──
  const nefes = (o, tm) => 1 + .025 * Math.sin(tm * 2.2 + o.x * .01);
  TUR.kaydet('k16Cuval', {
    ustune(o) { M.zipla(o, CUVAL.guc); },
    guncelle(o, dt) { o.ez = Math.max(0, o.ez - dt * 2.4); M.zipBak(o, CUVAL.guc); },
    ciz(o, tm) {
      const e = Math.sin(o.ez * Math.PI * 2.5) * o.ez, sy = nefes(o, tm) - .3 * e, sx = 1 + .22 * e;
      g.save(); g.translate(o.x, ZEMIN); g.scale(sx, sy); koy(spCuval(), 0, 0); g.restore();
    }
  });
  TUR.kaydet('k16File', {
    ustune(o) { M.zipla(o, FILE.guc); },
    guncelle(o, dt) { o.ez = Math.max(0, o.ez - dt * 2.4); M.zipBak(o, FILE.guc); },
    ciz(o, tm) {
      const e = Math.sin(o.ez * Math.PI * 2.5) * o.ez, sy = nefes(o, tm) - .32 * e, sx = 1 + .2 * e;
      g.save(); g.translate(o.x, ZEMIN); g.scale(sx, sy); koy(spFile(), 0, 0); g.restore();
    }
  });
  OLAY.on('mt16Zipla', e => {
    const o = e && e.o;
    if (o === cuval) {
      M.fx.pof(o.x, ZEMIN - CUVAL.h, 'un', 10); bulut(o.x, ZEMIN - CUVAL.h - 6, .7); sfx('boing'); dokunOlay('cuval'); etkiles();
      es('sus', 'fe', 'un', CUVAL.unSn);
      const b = BI(); if (b && Math.abs(b.x - o.x) < CUVAL.hapsuMesafe) sonra(.35, () => es('tepki', 'bi', 'hapsir', 1));
    } else if (o === file) { M.fx.pof(o.x, ZEMIN - FILE.h, 'saman', 6); sfx('boing'); dokunOlay('file'); etkiles(); }
  });

  // ── terazi mancınığı: iki kefe tek tahterevalli (egim > 0: sol kefe aşağıda) ──
  const kefeUst = yan => TER.h - (yan < 0 ? 1 : -1) * TER.oyna * TERAZI.egim;   // cisim yüksekliği → üst yüz = 720 − h
  function teraziBas(yan, kim) {
    TERAZI.hedef = yan < 0 ? 1 : -1; TERAZI.donT = TER.donSn; TERAZI.igneV += yan < 0 ? -9 : 9;
    nota(TERAZI.notaI++); sfx('tik'); dokunOlay('terazi'); if (kim !== 'babaanne') etkiles();
    if (yan < 0 && KESE.faz === 'kefe' && !V().malz.un) keseAt(kim);
  }
  function teraziAdim(dt) {
    const T_ = TERAZI;
    if (T_.donT > 0) { T_.donT -= dt; if (T_.donT <= 0) T_.hedef = 0; }
    T_.egimV += (TER.yay * (T_.hedef - T_.egim) - TER.sonum * T_.egimV) * dt;
    T_.egim = clamp(T_.egim + T_.egimV * dt, -1.18, 1.18);
    T_.igneV += (-120 * T_.igne - 5 * T_.igneV) * dt; T_.igne += T_.igneV * dt;
    for (const o of [kefeSol, kefeSag]) { const c = o.cisim, eski = ZEMIN - c.h; c.h = kefeUst(o.yan); c.dy = (ZEMIN - c.h) - eski; c.dx = 0; }
  }
  TUR.kaydet('k16Terazi', {
    ustune(o) { teraziBas(o.yan, 'feza'); },
    guncelle(o, dt) { if (o.yan < 0 && dt > 0) teraziAdim(Math.min(dt, .05)); },
    ciz(o, tm) { if (o.yan < 0) teraziCiz(tm); }
  });
  const ZINCIR = [4, 3], DUZ = [];
  function teraziCiz(tm) {
    const a = -TERAZI.egim * TER.aciMax, ca = Math.cos(a), sa = Math.sin(a);
    koy(spDirek(), TER.direk, ZEMIN);
    g.save(); g.translate(TER.direk, TER.pivotY); g.rotate(clamp(a * .6 + TERAZI.igne * .08, -.9, .9));   // gösterge iğnesi
    g.strokeStyle = KON; g.lineWidth = 3; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -26); g.stroke();
    g.fillStyle = '#d9483b'; g.beginPath(); g.moveTo(0, -32); g.lineTo(-4, -24); g.lineTo(4, -24); g.closePath(); g.fill(); g.stroke(); g.restore();
    for (const o of [kefeSol, kefeSag]) {   // zincirler (kirişin ucundan kefe ağzına)
      const ex = TER.direk + o.yan * TER.kol * ca, ey = TER.pivotY + o.yan * TER.kol * sa, ust = ZEMIN - o.cisim.h;
      g.strokeStyle = '#9c6d26'; g.lineWidth = 2.2; g.setLineDash(ZINCIR);
      g.beginPath(); g.moveTo(ex, ey); g.lineTo(o.x - 40, ust + 1); g.moveTo(ex, ey); g.lineTo(o.x + 40, ust + 1); g.stroke();
      g.globalAlpha = .55; g.beginPath(); g.moveTo(ex, ey); g.lineTo(o.x, ust - 2); g.stroke(); g.globalAlpha = 1; g.setLineDash(DUZ);
    }
    g.save(); g.translate(TER.direk, TER.pivotY); g.rotate(a); koy(spKiris(), 0, 0); g.restore();
    for (const o of [kefeSol, kefeSag]) koy(spKefe(), o.x, ZEMIN - o.cisim.h);
    if (KESE.faz === 'kefe' && !V().malz.un) {   // kese sağ kefede oturur; Feza yaklaşınca kıpırdar
      const yakin = Math.abs(P.x - TER.sol) < 220 ? Math.sin(tm * 9) * .06 : 0;
      g.save(); g.translate(TER.sag + 12, ZEMIN - kefeSag.cisim.h + 1); g.rotate(yakin); koy(spKese(), 0, 0); g.restore();
    }
  }
  // Kese fırlar: sağ kefeden Babaanne'nin sepetine kavis (Feza'nın ÜSTÜNDEN); varınca POF
  function keseAt(kim) {
    KESE.faz = 'ucus'; KESE.t = 0; KESE.kim = kim || ''; KESE.x0 = KESE.x = TER.sag + 12; KESE.y0 = KESE.y = ZEMIN - kefeSag.cisim.h - 18; KESE.aci = 0;
    sfx('vuu'); OLAY.emit('mt16Dokun', { ad: 'mancinik' });
  }
  const KESE_SN = .95;
  function keseAdim(dt) {
    if (KESE.faz !== 'ucus') return;
    KESE.t += dt;
    const s = es('sepetNoktasi') || { x: P.x - 100, y: 650 }, k = Math.min(1, KESE.t / KESE_SN), e = smooth(k);
    KESE.x = lerp(KESE.x0, s.x, e); KESE.y = lerp(KESE.y0, s.y - 8, e) - Math.sin(Math.PI * k) * (170 + Math.min(120, Math.abs(s.x - KESE.x0) * .12));
    KESE.aci -= dt * 9;
    if (k >= 1) unPof(s.x, s.y - 10);
  }
  function unPof(x, y) {
    KESE.faz = 'yok';
    bulut(x, y - 10, 1.5); M.fx.pof(x, y - 14, 'un', 12); sfx('pof');
    es('sus', 'ba', 'un', UNY.faz ? 8 : 6);
    es('tepki', 'ba', 'sasir', .8); sonra(.8, () => es('tepki', 'ba', 'kahkaha', 2.2));
    M.malzeme('un', x, y - 24);
    const b = BI(); if (b && Math.abs(b.x - x) < 320) sonra(.5, () => es('tepki', 'bi', 'hapsir', 1));
    if (ekranda(x)) M.soyle('p_mt_un_al'); else unSozBekle = M.zaman + 8;
  }
  // Yedek (§5 Z4.3): Feza nx(356)'yı un almadan geçerse Babaanne geri dönüp sol kefeye eliyle bastırır
  function unYedekAdim(dt) {
    const b = BA();
    if (!UNY.faz) {
      if (KESE.faz === 'kefe' && !V().malz.un && P.x > YEDEK_UN_X && !P.ucus && b) { UNY.faz = 'git'; UNY.t = 0; es('devral', 'kilerUn', { kim: 'ba' }); }
      return;
    }
    if (UNY.faz === 'bitti') return;
    UNY.t += dt;
    if (UNY.faz === 'git') {
      if (P.x < UN_IPTAL_X || KESE.faz !== 'kefe') { es('birak', 'kilerUn'); UNY.faz = KESE.faz === 'kefe' ? '' : 'bitti'; return; }   // Feza döndü: kendisi yapsın
      const hedefX = Math.min(TER.babaanneX, P.x - 100);
      es('git', 'ba', hedefX, { hiz: 250 });
      if ((b && Math.abs(b.x - TER.babaanneX) < 10) || UNY.t > 3.6) { UNY.faz = 'bas'; UNY.t = 0; es('bak', 'ba', 1); es('poz', 'ba', 'mutfak_yogur', .7); }
    } else if (UNY.faz === 'bas') {
      if (UNY.t > .3) { UNY.faz = 'bekle'; UNY.t = 0; teraziBas(-1, 'babaanne'); }
    } else if (UNY.faz === 'bekle' && KESE.faz === 'yok' && UNY.t > 3.2) { es('birak', 'kilerUn'); UNY.faz = 'bitti'; }
  }

  // ── kavanoz ksilofonu ──
  function kavanozCal(i, ayakla) {
    const o = kavanozlar[i];
    if (ayakla) { o.basV += 9; } else { o.hopV -= 260; }
    o.parla = 1; KAVD.calindi[i] = true; nota(i, { kavanoz: true }); dokunOlay('kavanoz'); etkiles();
    M.fx.nota(o.x, ZEMIN - KAV.h[i] - 20, i);
    if (KAVD.ezgi < 0 && !V().katik.length && KAVD.calindi.every(Boolean)) { KAVD.ezgi = 0; KAVD.ezgiT = -.45; es('tepki', 'ba', 'alkis', 2.4); }
  }
  function ezgiAdim(dt) {
    if (KAVD.ezgi < 0 || KAVD.ezgi > EZGI.length) return;
    KAVD.ezgiT += dt;
    while (KAVD.ezgi <= EZGI.length && KAVD.ezgiT >= KAVD.ezgi * EZGI_ARA) {
      if (KAVD.ezgi < EZGI.length) { const j = EZGI[KAVD.ezgi], o = kavanozlar[j]; nota(j, { kavanoz: true }); o.hopV -= 300; o.parla = 1; }
      else {   // son nota: hepsi birden hoplar, Bilbo uluyarak eşlik eder, kâseler sepete
        for (const o of kavanozlar) { o.hopV -= 380; o.parla = 1; }
        sfx('tada'); es('tepki', 'bi', 'havla', 1.4); M.fx.yildiz(KAV.x[2], ZEMIN - 150);
        kaseleriGonder(false);
      }
      KAVD.ezgi++;
    }
  }
  function kavanozAdim(o, dt, tm) {
    o.basV += (-220 * o.bas - 14 * o.basV) * dt; o.bas += o.basV * dt;
    o.hopV += 1500 * dt; o.hop += o.hopV * dt; if (o.hop > 0) { o.hop = 0; o.hopV = o.hopV > 120 ? -o.hopV * .3 : 0; }
    o.parla = Math.max(0, o.parla - dt * .9); o.davet = Math.max(0, o.davet - dt * 2.2);
  }
  TUR.kaydet('k16Kavanoz', {
    ustune(o) { kavanozCal(o.i, true); },
    guncelle(o, dt) { if (dt > 0) kavanozAdim(o, Math.min(dt, .05)); },
    ciz(o, tm) { kavanozCiz(o, tm); }
  });
  function kavanozCiz(o, tm) {
    const h = KAV.h[o.i], ust = ZEMIN - h, sq = 1 - clamp(o.bas, -.2, .2) * .35;
    g.save(); g.translate(o.x, ZEMIN); g.scale(1 + (1 - sq) * .6, sq); koy(spKavanoz(o.i), 0, 0); g.restore();
    const govdeY = ZEMIN - (h - KAV.kapak) * sq * .5 - 2;
    if (o.parla > .02) { g.globalAlpha = o.parla * .75; g.drawImage(spParilti(), o.x - 46, govdeY - 46, 92, 92); g.globalAlpha = 1; }
    yuzCiz(o, tm, o.x, govdeY + (h > 60 ? 6 : 2), h > 60 ? 1 : .72);
    const kapY = ZEMIN - h * sq + o.hop, don = o.davet > 0 ? Math.sin(o.davet * 14) * .09 * o.davet : o.hop < -1 ? o.hop * .004 : 0;
    g.save(); g.translate(o.x, kapY); g.rotate(don); koy(spKapak(o.i), 0, 0); g.restore();
    if (o.davet > .5) { g.globalAlpha = (o.davet - .5) * 1.6; daire(g, o.x + 30, kapY - 8, 3, '#fff3b4'); g.globalAlpha = 1; }
  }
  function yuzCiz(o, tm, cx, cy, k) {   // iri gözlü, pembe yanaklı; şarkı söylerken gözler kavis, ağız "o"
    const sarki = o.parla, kirp = ((tm + o.i * .77) % 4.3) < .13;
    g.fillStyle = '#ff9fb0'; g.globalAlpha = .6; g.beginPath(); g.ellipse(cx - 21 * k, cy + 7 * k, 6 * k, 4 * k, 0, 0, TAU); g.ellipse(cx + 21 * k, cy + 7 * k, 6 * k, 4 * k, 0, 0, TAU); g.fill(); g.globalAlpha = 1;
    g.strokeStyle = KON; g.fillStyle = KON; g.lineWidth = 2.4 * k;
    if (sarki > .35 || kirp) { g.beginPath(); g.arc(cx - 13 * k, cy, 5 * k, Math.PI * 1.1, Math.PI * 1.9); g.moveTo(cx + 13 * k + 5 * k * Math.cos(Math.PI * 1.1), cy + 5 * k * Math.sin(Math.PI * 1.1)); g.arc(cx + 13 * k, cy, 5 * k, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); }
    else { for (const s of [-1, 1]) { daire(g, cx + s * 13 * k, cy, 5.2 * k, KON); daire(g, cx + s * 13 * k + 1.6 * k, cy - 1.8 * k, 1.7 * k, '#ffffff'); } }
    if (sarki > .1) { daire(g, cx, cy + 9 * k, (2.5 + 3.2 * sarki) * k, '#8a3a3a'); }
    else { g.beginPath(); g.arc(cx, cy + 6 * k, 4.5 * k, .3, Math.PI - .3); g.stroke(); }
  }
  // Katık kâseleri: en alt rafta durur; ezgi bitince ya da yedekte hop hop sepete
  function kaseleriGonder(yedek) {
    if (V().katik.length) return;
    if (typeof V16 !== 'undefined') V16.katik = KASE.tur.slice();
    KASELER.forEach((k, i) => { k.faz = 'sira'; sonra(.15 + i * KASE.ara, () => { k.faz = 'hop'; k.t = 0; }); });
    if (yedek) es('tepki', 'ba', 'goster', 1.6);
    sonra(.4 + 3 * KASE.ara + .8, () => { M.soyle('p_mt_katik'); M.ovgu(); es('tepki', 'ba', 'goster', 1.4); });
  }
  function kaseAdim(dt) {
    for (const k of KASELER) {
      k.sall = Math.max(0, k.sall - dt * 2);
      if (k.faz !== 'hop') continue;
      k.t += dt;
      if (k.t >= .5) { k.faz = 'gitti'; M.sepeteAt(k.tur, k.x, KASE.y - 18, { renk: M.renk && M.renk[k.tur], sure: 1.05 }); sfx('pit'); }
    }
  }

  // ── tepsi asansörü ve oklava: "akıllı" bekleyen hareketli platformlar (R4) ──
  function ilerlet(o, hedef, vmax, ivme, dt) {   // yumuşak kalkış/duruş, en çok vmax; döner: vardı mı
    const d = hedef - o.konum, s = Math.sign(d);
    o.v = Math.min(vmax, o.v + ivme * dt, Math.sqrt(2 * ivme * Math.abs(d)) + 6);
    const adim = s * o.v * dt;
    if (Math.abs(adim) >= Math.abs(d)) { o.konum = hedef; o.v = 0; return true; }
    o.konum += adim; return false;
  }
  function binisTakip(o, dt) {   // Feza bu platformda ne zamandır, hangi uçta bindi
    if (ustunde(o)) { if (o.ustT === 0) o.binisUcu = o.faz; o.ustT += dt; } else { o.ustT = 0; o.binisUcu = ''; }
  }
  TUR.kaydet('k16Tepsi', {
    kur(o) { o.konum = TEPSI.alt; o.faz = 'alt'; o.t = 0; o.v = 0; o.parla = 0; o.ustT = 0; o.binisUcu = ''; o.y = o.konum + TEPSI.h; },
    guncelle(o, dt) {
      if (!(dt > 0)) return; dt = Math.min(dt, .05);
      const c = o.cisim, eski = o.konum, ust = ustunde(o);
      binisTakip(o, dt); o.t += dt; o.parla = Math.max(0, o.parla - dt * 1.5);
      if (o.faz === 'alt' || o.faz === 'ust') {
        const altta = o.faz === 'alt';
        let bekle = TEPSI.bekle;
        if (ust) bekle = o.binisUcu === o.faz ? TEPSI.binince : TEPSI.tepedeKal;
        else if (altta ? (yerde(RAF14.y) && P.x > RAF14.x1 - 200 && P.x <= RAF14.x1 + 4) || (yerde(ZEMIN) && Math.abs(P.x - TEPSI.x) < 150)
          : yerde(RAF_A.y) && P.x >= RAF_A.x0 - 4 && P.x < RAF_A.x0 + 120) bekle = Infinity;   // Feza binmek üzere: uçta bekler
        if (o.t >= bekle) { o.faz = altta ? 'cik' : 'in'; o.t = 0; if (ust && altta) { kuleBasladi(); if (tepsiHav < 2) { tepsiHav++; const b = BI(); if (b && Math.abs(b.x - o.x) < 260) es('tepki', 'bi', 'otur', 2); } } }
      } else if (ilerlet(o, o.faz === 'cik' ? TEPSI.ust : TEPSI.alt, TEPSI.hiz, TEPSI.ivme, dt)) {
        o.faz = o.faz === 'cik' ? 'ust' : 'alt'; o.t = 0; o.parla = 1;
        if (gor(o.x - 60, o.x + 60) && Math.abs(P.x - o.x) < 700) sfx('cin');
      }
      o.y = o.konum + TEPSI.h; c.dy = o.konum - eski; c.dx = 0;
    },
    ciz(o, tm) {
      if (!gor(o.x - 70, o.x + 70)) return;
      golge(o.x, 90 - (TEPSI.alt - o.konum) * .12, .14 - (TEPSI.alt - o.konum) * .0003);
      koy(spTepsi(), o.x, o.konum);
      if (o.parla > .02 || o.faz === 'cik' || o.faz === 'in') {   // bakır parıltısı: kenarda kayan ışık
        const px = o.x - 46 + ((tm * 60) % 92);
        g.globalAlpha = .55 + .4 * o.parla; g.fillStyle = '#fff6e6'; g.beginPath(); g.ellipse(px, o.konum + 4, 7, 2, 0, 0, TAU); g.fill(); g.globalAlpha = 1;
      }
    }
  });
  function tepsiIpCiz(tm) {   // makara, ipler ve karşı ağırlık (tepsinin ve Feza'nın ARKASINDA)
    if (!gor(TEPSI.x - 80, TEPSI.x + 80)) return;
    const o = tepsi, ust = o.konum, kanca = ust - 74, my = TEPSI.makaraY, kar = 300 + (TEPSI.alt - ust) * .6;
    g.strokeStyle = '#8a6a4a'; g.lineWidth = 2.2;
    g.beginPath(); g.moveTo(TEPSI.x - 15, my); g.lineTo(TEPSI.x, kanca); g.moveTo(TEPSI.x, kanca); g.lineTo(TEPSI.x - 52, ust + 2); g.moveTo(TEPSI.x, kanca); g.lineTo(TEPSI.x + 52, ust + 2);
    g.moveTo(TEPSI.x + 15, my); g.lineTo(TEPSI.x + 15, kar); g.stroke();
    daire(g, TEPSI.x, kanca, 4, '#9c6d26');
    g.fillStyle = '#b9824e'; g.strokeStyle = KON; g.beginPath(); g.roundRect(TEPSI.x + 6, kar, 18, 22, 6); g.fill(); g.stroke();   // karşı ağırlık (küçük kum torbası)
    g.fillStyle = '#7a5236'; g.fillRect(TEPSI.x - 70, my - 26, 140, 10);   // tavan kirişi
    g.save(); g.translate(TEPSI.x, my); g.rotate(-ust / 15);
    daire(g, 0, 0, 15, '#c7953a'); g.lineWidth = 2.4; g.stroke();
    g.strokeStyle = '#9c6d26'; g.beginPath(); for (let k = 0; k < 3; k++) { const a = k * TAU / 3; g.moveTo(0, 0); g.lineTo(Math.cos(a) * 12, Math.sin(a) * 12); } g.stroke();
    g.restore();
    g.strokeStyle = KON; g.lineWidth = 2.4; g.beginPath(); g.moveTo(TEPSI.x, my - 16); g.lineTo(TEPSI.x, my); g.stroke();
  }
  TUR.kaydet('k16Oklava', {
    kur(o) { o.konum = OKL.a; o.faz = 'a'; o.t = 0; o.v = 0; o.don = 0; o.ustT = 0; o.binisUcu = ''; o.x = o.konum; },
    guncelle(o, dt) {
      if (!(dt > 0)) return; dt = Math.min(dt, .05);
      const c = o.cisim, eski = o.konum, ust = ustunde(o);
      binisTakip(o, dt); o.t += dt;
      if (o.faz === 'a' || o.faz === 'b') {
        const aUcu = o.faz === 'a', buRaf = aUcu ? RAF_A : RAF_B, oburRaf = aUcu ? RAF_B : RAF_A;
        let bekle = OKL.bekle;
        if (ust) bekle = o.binisUcu === o.faz ? OKL.bekle : OKL.ustundeKal;
        else if (yerde(buRaf.y) && P.x >= buRaf.x0 - 4 && P.x <= buRaf.x1 + 4) bekle = Infinity;    // Feza bu uçtaki rafta: binmesini bekle
        else if (yerde(oburRaf.y) && P.x >= oburRaf.x0 - 4 && P.x <= oburRaf.x1 + 4) bekle = OKL.bekle;   // öbür rafta: ona git
        if (o.t >= bekle) { o.faz = aUcu ? 'ab' : 'ba'; o.t = 0; if (ust) sfx('oklava'); }
      } else if (ilerlet(o, o.faz === 'ab' ? OKL.b : OKL.a, OKL.hiz, OKL.ivme, dt)) { o.faz = o.faz === 'ab' ? 'b' : 'a'; o.t = 0; }
      o.don += (o.konum - eski) / OKL.r;
      o.x = o.konum; c.dx = o.konum - eski; c.dy = 0;
    },
    ciz(o, tm) {
      if (!gor(o.x - 80, o.x + 80)) return;
      const x = o.x, y = OKL.ust, r = OKL.r, yb = 56;
      golge(x, 100, .1);
      g.fillStyle = '#b9824e'; g.strokeStyle = KON; g.lineWidth = 2.4;
      g.beginPath(); g.roundRect(x - yb - 12, y + 6, 14, 10, 5); g.roundRect(x + yb - 2, y + 6, 14, 10, 5); g.fill(); g.stroke();
      g.fillStyle = '#e2b07a'; g.beginPath(); g.roundRect(x - yb, y, 2 * yb, 2 * r, r); g.fill();
      g.save(); g.clip();
      g.strokeStyle = '#c98f57'; g.lineWidth = 4.5;
      const kay = ((o.don * r) % 18 + 18) % 18;   // çizgiler dönerek kayar (yuvarlanma)
      g.beginPath(); for (let k = -1; k < 8; k++) { const sx = x - yb + k * 18 - kay; g.moveTo(sx, y + 2 * r); g.lineTo(sx + 10, y); } g.stroke();
      g.fillStyle = 'rgba(90,61,52,.16)'; g.fillRect(x - yb, y + r + 3, 2 * yb, r);
      g.restore();
      g.strokeStyle = KON; g.lineWidth = 2.6; g.beginPath(); g.roundRect(x - yb, y, 2 * yb, 2 * r, r); g.stroke();
      g.fillStyle = KREM; g.fillRect(x - yb + 8, y + 1.5, 2 * yb - 16, 3);
    }
  });

  // ── bal kavanozu (B rafı, c402) ve serçe ──
  function balBul() {
    if (V().bal || BALD.t >= 0) return;
    if (typeof V16 !== 'undefined') V16.bal = true;
    BALD.t = 0; etkiles(); dokunOlay('bal'); sfx('pit');
    M.soyle('p_mt_bal'); es('tepki', 'ba', 'alkis', 1.8); M.fx.kalp(BAL.x, BAL.y - 70);
    SERCE.faz = 'gel'; SERCE.t = 0;
    sonra(BAL.damlaSn, () => { sfx('plop'); M.sepeteAt('bal', BAL.x + 12, BAL.y - 20, { renk: M.renk && M.renk.bal, sure: 1.1 }); M.ovgu(); });
  }
  function serceAdim(dt) {
    if (SERCE.faz === 'yok') return;
    SERCE.t += dt; SERCE.hop = Math.max(0, SERCE.hop - dt * 3);
    const kx = PENCERE.x + 14, ky = PENCERE.y + PENCERE.r + 2;
    if (SERCE.faz === 'gel') {
      const u = Math.min(1, SERCE.t / 1.7), e = smooth(u);
      SERCE.x = lerp(PENCERE.x + 560, kx, e); SERCE.y = lerp(PENCERE.y - 180, ky, e) - Math.sin(u * Math.PI) * 40;
      if (u >= 1) { SERCE.faz = 'kon'; SERCE.t = 0; sfx('cik'); SERCE.hop = 1; }
    } else { SERCE.x = kx; SERCE.y = ky; if ((SERCE.t % 3.4) < dt) { SERCE.hop = 1; if (gor(kx - 20, kx + 20)) sfx('cik'); } }
  }
  function serceCiz(tm) {
    if (SERCE.faz === 'yok' || !gor(SERCE.x - 20, SERCE.x + 20)) return;
    const ucar = SERCE.faz === 'gel', y = SERCE.y - Math.sin(SERCE.hop * Math.PI) * 6, kanat = ucar ? Math.sin(tm * 30) * .9 : .1;
    g.save(); g.translate(SERCE.x, y); g.scale(-1, 1);   // hep odaya (sola) bakar: karton gibi dönmez
    g.strokeStyle = KON; g.lineWidth = 1.8;
    g.fillStyle = '#8a5a3a'; g.beginPath(); g.moveTo(-9, -6); g.lineTo(-17, -9); g.lineTo(-15, -3); g.closePath(); g.fill(); g.stroke();   // kuyruk
    g.fillStyle = '#a8784f'; g.beginPath(); g.ellipse(0, -7, 10, 7, 0, 0, TAU); g.fill(); g.stroke();
    g.fillStyle = '#f3e2c4'; g.beginPath(); g.ellipse(3, -4, 6, 4, 0, 0, TAU); g.fill();
    g.fillStyle = '#7a4d32'; g.beginPath(); g.ellipse(-2, -9, 7, 3.5, -kanat, 0, TAU); g.fill(); g.stroke();   // kanat
    daire(g, 8, -13, 5.5, '#8a5a3a'); g.stroke();
    daire(g, 10, -14, 1.6, KON); daire(g, 6, -11, 2, '#ffd0d6');
    g.fillStyle = '#e9a23b'; g.beginPath(); g.moveTo(13, -13); g.lineTo(17, -12); g.lineTo(13, -11); g.closePath(); g.fill();
    g.restore();
  }

  // ── kaşık kaydırağı: P.ucus 'k16Kasik' (1,8 sn; kayma pozu, "vınn" sesi; çanakta pof; c415'te yere) ──
  function kasikBasla() {
    KS.t = 0; KS.sev = .6; KS.basOnce = true; KS.x = P.x; KS.y = P.y; KS.aci = 0; KS.poz = 'kayma'; KS.pof = false; KS.sayi++;
    KS.ox = P.x - KASIK.h0x; KS.oy = P.y - (KASIK.h0y - KASIK.kalin / Math.cos(SAP_A));   // başlangıçtaki küçük farkı yumuşakça kapat
    P.ucus = KS; P.vx = P.vy = 0; P.kilit = 0; P.buf = 0; P.f = 1; P.fade = 0;
    PR.x = Number.isFinite(D.x) ? D.x : P.x - 60; PR.y = Number.isFinite(D.y) ? D.y : P.y - 110; PR.vx = PR.vy = 0;
    KASIKD.wob = .5; sfx('vuu'); OLAY.emit('mt16Kaydir'); dokunOlay('kasik'); etkiles();
  }
  function kasikAdim(dt, gir) {
    if (P.ucus !== KS || !(dt > 0)) return;
    KS.t += dt; const t = KS.t;
    const bas = !!(gir && gir.basili);
    if (bas && !KS.basOnce) { KS.sev = 1; M.fx.yildiz(KS.x, KS.y - 46); sfx('pit'); }   // her dokunuş: kollar havaya, pırıltı
    KS.basOnce = bas; KS.sev = Math.max(0, KS.sev - dt * .8);
    const hx = KASIK.hkx - KASIK.h0x, hy = KASIK.hky - KASIK.h0y, ust = KASIK.kalin / Math.cos(SAP_A);
    if (t < KASIK.tA) {   // sap boyunca hızlanarak
      const u = t / KASIK.tA, s = u * (1 + u) / 2;
      const kal = Math.max(0, 1 - t / KASIK.gecis);
      KS.x = KASIK.h0x + hx * s + KS.ox * kal; KS.y = KASIK.h0y + hy * s - ust + KS.oy * kal; KS.aci = SAP_A * (1 - kal * .7); KS.poz = 'kayma';
    } else if (t < KASIK.tB) {   // çanağa: yavaşlayarak dibe; çuval "pof"
      const u = (t - KASIK.tA) / (KASIK.tB - KASIK.tA), e = 1 - (1 - u) * (1 - u);
      KS.x = lerp(KASIK.hkx, KASIK.canakX, e); KS.y = lerp(KASIK.hky - ust, KASIK.canakY + KASIK.otur, e) + Math.sin(u * Math.PI) * 6; KS.aci = SAP_A * (1 - e);
      if (!KS.pof && u > .5) { KS.pof = true; pirincPof(true); }
    } else if (t < KASIK.tC) {   // çanakta sallanıp kıkırdar
      const u = (t - KASIK.tB) / (KASIK.tC - KASIK.tB);
      KS.x = KASIK.canakX + Math.sin(u * 9) * 3 * (1 - u); KS.y = KASIK.canakY + KASIK.otur + KASIKD.dip * 5; KS.aci = Math.sin(t * 15) * .1 * (1 - u); KS.sev = 1;
    } else {   // çanaktan hoplayıp sağda yere
      const u = Math.min(1, (t - KASIK.tC) / (KASIK.sure - KASIK.tC));
      KS.x = lerp(KASIK.canakX, nx(KASIK.bitisC), u); KS.y = lerp(KASIK.canakY + KASIK.otur, ZEMIN, u) - Math.sin(u * Math.PI) * KASIK.hop; KS.poz = 'sevinc'; KS.aci = 0;
      if (u >= 1) { kasikBitir(); return; }
    }
    P.x = KS.x; P.y = KS.y; P.vx = P.vy = 0; P.ground = false;
    const hX = KS.x - 78, hY = KS.y - 112 + Math.sin(t * 2.4) * 6, kk = 34, dd = 2 * Math.sqrt(kk) * .9;   // Pırıl arkada-üstte yaylı süzülür
    PR.vx += (kk * (hX - PR.x) - dd * PR.vx) * dt; PR.vy += (kk * (hY - PR.y) - dd * PR.vy) * dt;
    PR.x += PR.vx * dt; PR.y += PR.vy * dt;
    if (Math.abs(PR.x - KS.x) > 240) PR.x = KS.x - Math.sign(KS.x - PR.x) * 240;
    D.x = PR.x; D.y = PR.y;
  }
  KS.adim = kasikAdim;
  function kasikBitir() {
    P.ucus = null; P.x = nx(KASIK.bitisC); P.y = ZEMIN; P.vx = 0; P.vy = 0; P.ground = true; P.safeX = P.x; P.safeY = ZEMIN; P.dj = true; P.buf = 0; P.f = 1;
    D.x = PR.x; D.y = PR.y; KS.poz = 'kayma';
    M.fx.pof(P.x, ZEMIN - 4, 'pof', 6); sfx('pof');
    es('tepki', 'ba', 'alkis', 1.6); es('tepki', 'bi', 'zipla', 1);
    if (!kasikSoz) { kasikSoz = true; M.soyle('p_mt_kasik'); }
  }
  function pirincPof(buyuk) {
    PIRD.ez = buyuk ? 1 : .55; PIRD.sonT = M.zaman; KASIKD.dip = buyuk ? 1 : .4;
    M.fx.pof(PIRINC.x, ZEMIN - PIRINC.h - 4, 'un', buyuk ? 12 : 5); sfx(buyuk ? 'pof' : 'hisir');
    if (buyuk) bulut(PIRINC.x, ZEMIN - PIRINC.h - 10, .9);
  }
  function kasikCiz(tm) {   // pirinç çuvalı → sap → çanak (durak ciz katmanı: karakterlerin arkası)
    if (!gor(KASIK.h0x - 20, PIRINC.x + PIRINC.w / 2 + 20)) return;
    const e = Math.sin(PIRD.ez * Math.PI * 2) * PIRD.ez;
    g.save(); g.translate(PIRINC.x, ZEMIN); g.scale(1 + .12 * e, 1 - .16 * e); koy(spPirinc(), 0, 0); g.restore();
    const dip = KASIKD.dip * 7, sall = Math.sin(tm * 22) * KASIKD.wob * .025;
    g.save(); g.translate(KASIK.hkx, KASIK.hky + dip); g.rotate(SAP_A + sall - dip * .004); g.translate(-SAP_L, 0); koy(spSap(), 0, 0); g.restore();
    koy(spCanak(), KASIK.canakX, KASIK.canakY + dip);
  }

  // ── küçük süsler: dokununca (ya da içinden geçince) tepki; ASLA yutmaz ──
  function sarimsakSalla(yon) { SARD.v += 3.2 * (yon || 1); SARD.sonT = M.zaman; sfx('sakir'); dokunOlay('sarimsak'); etkiles(); const b = BI(); if (b && Math.abs(b.x - SARIMSAK.x) < 300) es('tepki', 'bi', 'kokla', 1.2); }
  function meyveSalla(m, guc) { m.v += guc; }
  function kupTokla() { KUPD.kapakV -= 220; KUPD.kab = 0; KUPD.sonT = M.zaman; sfx('tok'); dokunOlay('kup'); }
  function cevizHopla() { CEVD.t = 0; CEVD.sonT = M.zaman; sfx('tik'); dokunOlay('ceviz'); }
  function susSalla(guc) { SUSD.v += guc; SUSD.sonT = M.zaman; }

  // ══════════════ durak: adim ══════════════
  function adim(dt) {
    dt = Math.min(dt, .05);
    zamanlariIslet();
    if (isitI < ISIT.length && cam.x + VW > BOLGE_C0 * T - 800 && cam.x < BOLGE_C1 * T) { ISIT[isitI++](); }   // karede bir tuval
    keseAdim(dt); unYedekAdim(dt); ezgiAdim(dt); kaseAdim(dt); serceAdim(dt);
    if (unSozBekle && M.zaman < unSozBekle) { const b = BA(); if (b && ekranda(b.x)) { unSozBekle = 0; M.soyle('p_mt_un_al'); } } else unSozBekle = 0;
    for (const b of BULUTLAR) b.t += dt;
    if (BALD.t >= 0) BALD.t += dt;
    KASIKD.wob = Math.max(0, KASIKD.wob - dt * 1.4); KASIKD.dip = Math.max(0, KASIKD.dip - dt * 1.6); PIRD.ez = Math.max(0, PIRD.ez - dt * 2);
    SARD.v += (-14 * SARD.a - 1.6 * SARD.v) * dt; SARD.a += SARD.v * dt;
    for (const m of MEYVE) { m.v += (-30 * m.a - 2.2 * m.v) * dt; m.a += m.v * dt; }
    KUPD.kapakV += 1400 * dt; KUPD.kapak += KUPD.kapakV * dt; if (KUPD.kapak > 0) { KUPD.kapak = 0; KUPD.kapakV = KUPD.kapakV > 90 ? -KUPD.kapakV * .35 : 0; }
    if (KUPD.kab >= 0) { KUPD.kab += dt; if (KUPD.kab > 1.6) KUPD.kab = -1; }
    if (CEVD.t >= 0) { CEVD.t += dt; if (CEVD.t > 1.1) CEVD.t = -1; }
    SUSD.v += (-40 * SUSD.sall - 4 * SUSD.v) * dt; SUSD.sall += SUSD.v * dt;
    if (DURUM !== 'oyun') return;
    const px = P.x, fezaYerde = P.ground && !P.ucus;
    // Pırıl'ın talimatları (bir kez, yer geçilince)
    for (const s of SOZ) if (!s.oldu && px >= nx(s.c)) { s.oldu = true; if (!s.ister || s.ister()) M.soyle(s.k); }
    // kaşık kaydırağı tetiği: B rafının sağ ucunda yürüyünce
    if (!P.ucus && yerde(RAF_B.y) && px >= KASIK.tetik && px <= RAF_B.x1 + PW) kasikBasla();
    // bal: Feza değince
    if (!V().bal && BALD.t < 0 && Math.abs(px - BAL.x) < 32 && P.y > BAL.y - 70 && P.y <= BAL.y + 2) balBul();
    // A rafına ilk çıkışta oklava cümlesi ve Babaanne yukarıyı gösterir
    if (yerde(RAF_A.y) && px >= RAF_A.x0 && px <= RAF_A.x1) { kuleBasladi(); if (!oklavaSoz && !V().bal) { oklavaSoz = true; M.soyle('p_mt_oklava'); } }
    // katık yedeği: Feza nx(371)'i geçti, ezgi çalmıyor
    if (!V().katik.length && KAVD.ezgi < 0 && px > YEDEK_KATIK_X) kaseleriGonder(true);
    // kavanozların daveti: önünden geçerken kapaklar sırayla kıpırdar
    if (!V().katik.length && KAVD.ezgi < 0 && px > DAVET_X0 && px < DAVET_X1) {
      KAVD.davetT += dt;
      if (KAVD.davetT > DAVET_ARA) { KAVD.davetT = 0; kavanozlar.forEach((o, i) => sonra(i * .12, () => { if (!KAVD.calindi[i]) o.davet = 1; })); }
    }
    // içinden geçince tepki verenler (yerde yürürken, aralıklı)
    if (fezaYerde && P.y >= ZEMIN - 1 && Math.abs(P.vx) > 20) {
      if (Math.abs(px - PASPAS.x) < PASPAS.w / 2 && M.zaman - PASD.sonT > PASPAS.ara) { PASD.sonT = M.zaman; M.fx.pof(px, ZEMIN - 4, 'toprak', 5); sfx('pof', { kisik: true }); }
      if (Math.abs(px - SUS_CUVAL.x) < 56 && M.zaman - SUSD.sonT > 1.2) susSalla(P.vx > 0 ? 3 : -3);
      if (Math.abs(px - PIRINC.x) < 50 && M.zaman - PIRD.sonT > 1.4) pirincPof(false);
      if (Math.abs(px - KUP.x) < 26 && M.zaman - KUPD.sonT > 2.5) kupTokla();
      if (Math.abs(px - CEVIZ.x) < 30 && M.zaman - CEVD.sonT > 2.5) cevizHopla();
    }
    // erzak kutularına inişte "tık"
    if (P.ground && !oncekiYerde && !P.ucus && px > KUTU_X0 && px < KUTU_X1 && P.y < ZEMIN - 1) { sfx('kutu'); M.fx.pof(px, P.y, 'toprak', 4); }
    oncekiYerde = P.ground;
    // sarımsak örgüsüne kafa değince
    if (!P.ground && P.vy < 0 && Math.abs(px - SARIMSAK.x) < 26 && P.y - PH < SARIMSAK.y1 && P.y - PH > SARIMSAK.y1 - 50 && M.zaman - SARD.sonT > .6) sarimsakSalla(P.f);
    // kuru meyve ipinde yürürken altındaki meyve sallanır
    for (const m of MEYVE) { const ust = yerde(IP.y) && Math.abs(px - m.x) < 14; if (ust && !m.ust) meyveSalla(m, 2.2 * (P.f || 1)); m.ust = ust; }
    // 20 sn ilerleme yoksa yardım
    for (const y of YARDIM) {
      if (y.oldu || y.bitti() || px < y.x0 || px > y.x1) { y.t = 0; continue; }
      y.t += dt;
      if (y.t > YARDIM_SN) { y.oldu = true; M.soyle(y.k); es('tepki', 'ba', 'isaret', 1.5); }
    }
  }
  function kuleBasladi() { if (kuleIsaret || V().bal) return; kuleIsaret = true; es('tepki', 'ba', 'isaret', 1.5); }
  OLAY.on('inis', e => {   // büyük düşüşte (s11 → zemin) yumuşak un pofu: düşmek acıtmaz
    if (!e || !(e.siddet > BUYUK_INIS) || e.x < BOLGE_C0 * T || e.x > BOLGE_C1 * T) return;
    M.fx.pof(e.x, e.y - 2, 'un', 7); sfx('pof');
  });

  // ══════════════ durak: çizim ══════════════
  function cizArka(tm) {   // zemin ve raflardan sonra, bütün nesnelerin ve karakterlerin ARKASINDA
    if (gor(PASPAS.x - 90, PASPAS.x + 90)) koy(spPaspas(), PASPAS.x, ZEMIN - 2);
    if (gor(SUS_CUVAL.x - 70, SUS_CUVAL.x + 70)) { g.save(); g.translate(SUS_CUVAL.x, ZEMIN); g.rotate(clamp(SUSD.sall, -1, 1) * .05); koy(spSusCuval(), 0, 0); g.restore(); }
    tepsiIpCiz(tm);
    if (gor(OKL.a - 70, OKL.b + 70)) {   // oklavanın yuvarlandığı ince ray
      g.strokeStyle = '#7a5236'; g.lineWidth = 3; g.beginPath(); g.moveTo(RAF_A.x1 - 6, OKL.rayY + 1); g.lineTo(RAF_B.x0 + 6, OKL.rayY + 1); g.stroke();
      g.strokeStyle = '#b9824e'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(RAF_A.x1 - 6, OKL.rayY - .5); g.lineTo(RAF_B.x0 + 6, OKL.rayY - .5); g.stroke();
      daire(g, RAF_A.x1 - 6, OKL.rayY, 4, '#c7953a'); daire(g, RAF_B.x0 + 6, OKL.rayY, 4, '#c7953a');
    }
    // katık kâseleri en alt rafta
    if (gor(KASE.x[0] - 30, KASE.x[2] + 30)) for (const k of KASELER) {
      if (k.faz === 'gitti') continue;
      const hop = k.faz === 'hop' ? Math.abs(Math.sin(k.t / .25 * Math.PI)) * 16 : 0, s = Math.sin(k.sall * 12) * k.sall * .2;
      if (k.faz !== 'raf' || !V().katik.length) { g.save(); g.translate(k.x, KASE.y - 7 - hop); g.rotate(s); M.ikon(k.tur, 0, 0, 1.5); g.restore(); }
    }
    // bal kavanozu (bulunmadan önce parlar) ve kalp damla
    if (gor(BAL.x - 60, PENCERE.x + 80)) {
      koy(spPencere(), PENCERE.x, PENCERE.y);
      if (!V().bal) { g.globalAlpha = .3 + .14 * Math.sin(tm * 3); g.drawImage(spParilti(), BAL.x - 50, BAL.y - 78, 100, 100); g.globalAlpha = 1; }
      koy(spBal(), BAL.x, BAL.y);
      if (BALD.t >= 0) {
        const u = Math.min(1, BALD.t / BAL.damlaSn), hx = BAL.x + 14, hy = lerp(BAL.y - 40, BAL.y - 5, u * u), k = .6 + .4 * u;
        g.save(); g.translate(hx, hy); g.scale(k, k);
        g.fillStyle = '#f0b33a'; g.strokeStyle = KON; g.lineWidth = 1.8;
        g.beginPath(); g.moveTo(0, 7); g.bezierCurveTo(-10, 0, -5, -8, 0, -3); g.bezierCurveTo(5, -8, 10, 0, 0, 7); g.fill(); g.stroke(); g.restore();
        g.globalAlpha = .9; g.fillStyle = '#f0b33a'; g.beginPath(); g.ellipse(hx, BAL.y - 1, 4 + 8 * u, 2, 0, 0, TAU); g.fill(); g.globalAlpha = 1;   // raftaki bal gölü
      }
      serceCiz(tm);
    }
    // kuru meyveler ipin altında asılı
    if (gor(IP.x0, IP.x1)) for (const m of MEYVE) {
      g.save(); g.translate(m.x, IP.y + 6); g.rotate(clamp(m.a, -.8, .8));
      g.strokeStyle = '#8a6a4a'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, m.ip); g.stroke();
      g.strokeStyle = KON; g.lineWidth = 2;
      if (m.tur === 'kayisi') { daire(g, 0, m.ip + 8, 8.5, '#f2a03d'); g.stroke(); g.strokeStyle = '#c97a2a'; g.beginPath(); g.arc(-1, m.ip + 8, 4, -.5, 1.4); g.stroke(); }
      else { g.fillStyle = '#8a4e7a'; g.beginPath(); g.moveTo(0, m.ip); g.quadraticCurveTo(11, m.ip + 8, 7, m.ip + 16); g.quadraticCurveTo(0, m.ip + 21, -7, m.ip + 16); g.quadraticCurveTo(-11, m.ip + 8, 0, m.ip); g.fill(); g.stroke(); }
      g.restore();
    }
    // sarımsak-biber örgüsü duvarda asılı
    if (gor(SARIMSAK.x - 40, SARIMSAK.x + 40)) { g.save(); g.translate(SARIMSAK.x, SARIMSAK.y0); g.rotate(clamp(SARD.a, -.5, .5) * .25); koy(spSarimsak(), 0, 0); g.restore(); }
  }
  function ciz(tm) {   // oyun katmanı (cisimli nesnelerin ve karakterlerin arkası): kaşık, küp, ceviz sepeti
    kasikCiz(tm);
    if (gor(KUP.x - 40, KUP.x + 40)) {
      koy(spKup(), KUP.x, ZEMIN);
      const ky = ZEMIN - 60 + KUPD.kapak;
      g.fillStyle = '#b9824e'; g.strokeStyle = KON; g.lineWidth = 2.4; g.beginPath(); g.ellipse(KUP.x, ky, 20, 5, KUPD.kapak * .006, 0, TAU); g.fill(); g.stroke();
      daire(g, KUP.x, ky - 5, 4, '#8f5f36'); g.stroke();
      if (KUPD.kab >= 0) for (let k = 0; k < 3; k++) {   // küçük kabarcıklar
        const u = KUPD.kab - k * .22; if (u < 0 || u > 1.1) continue;
        g.globalAlpha = 1 - u / 1.1; g.strokeStyle = '#9fd4c0'; g.lineWidth = 2; g.beginPath(); g.arc(KUP.x - 8 + k * 8 + Math.sin(u * 9) * 3, ky - 10 - u * 46, 3 + u * 3, 0, TAU); g.stroke();
      }
      g.globalAlpha = 1;
    }
    if (gor(CEVIZ.x - 50, CEVIZ.x + 50)) {
      for (let k = 0; k < 5; k++) {   // cevizler (ikisi hoplar)
        const hop = CEVD.t >= 0 && k % 2 === 0 ? Math.max(0, Math.sin(clamp((CEVD.t - k * .08) / .7, 0, 1) * Math.PI)) * (26 + k * 6) : 0;
        const cx = CEVIZ.x - 22 + k * 11, cy = ZEMIN - 30 - (k % 2) * 4 - hop;
        daire(g, cx, cy, 7, '#b88a5a'); g.strokeStyle = KON; g.lineWidth = 1.8; g.stroke();
        g.strokeStyle = '#8a6440'; g.beginPath(); g.moveTo(cx, cy - 6); g.lineTo(cx, cy + 6); g.stroke();
      }
      koy(spCeviz(), CEVIZ.x, ZEMIN);
    }
  }
  function cizOn(tm) {   // Feza ve Pırıl'ın önü: uçan kese, un bulutları, kayan Feza
    if (KESE.faz === 'ucus') { g.save(); g.translate(KESE.x, KESE.y); g.rotate(KESE.aci); koy(spKese(), 0, 22); g.restore(); }
    for (const b of BULUTLAR) {
      if (b.t >= 1.2) continue;
      const e = b.t / 1.2, r = (12 + 30 * Math.sqrt(e)) * b.k;
      g.globalAlpha = .85 * (1 - e) * (1 - e); g.fillStyle = '#ffffff';
      g.beginPath(); for (let k = 0; k < 6; k++) { const a = k * TAU / 6 + b.x; g.moveTo(b.x + Math.cos(a) * r * .8 + r * .55, b.y + Math.sin(a) * r * .5); g.arc(b.x + Math.cos(a) * r * .8, b.y + Math.sin(a) * r * .5 - e * 14, r * .55, 0, TAU); }
      g.fill();
    }
    g.globalAlpha = 1;
    if (P.ucus === KS) {
      try {
        if (typeof fezaCizPoz === 'function') {
          if (KS.poz === 'sevinc') fezaCizPoz(g, KS.x, KS.y, 1, 'sevinc', tm);
          else { FZ_O.aci = KS.aci; FZ_O.vy = 0; FZ_O.ruzgar = KS.t < KASIK.tA ? .5 + KS.t : .4; FZ_O.sevinc = KS.sev; g.save(); g.translate(KS.x, KS.y); fezaCizPoz(g, 0, 0, 1, 'kayma', tm, null, FZ_O); g.restore(); }
        }
        if (KS.t > KASIK.tA + .05 && KS.t < KASIK.tC + .08) koy(spCanakOn(), KASIK.canakX, KASIK.canakY + KASIKD.dip * 7 + 6);   // çanağın ön kenarı: Feza içinde
        if (typeof pirilCizPoz === 'function') pirilCizPoz(g, PR.x, PR.y, 1, 'ucus', tm);
      } catch (e) { hata('kayanFeza', e); }
    }
  }

  // ══════════════ durak: dokunma (hepsi tepki verir, hiçbiri yutmaz → Feza yürümeye devam eder) ══════════════
  function dokun(x, y) {
    for (let i = 0; i < kavanozlar.length; i++) { const o = kavanozlar[i]; if (Math.abs(x - o.x) < KAV.w / 2 + 4 && y > ZEMIN - KAV.h[i] - 26 && y < ZEMIN + 4) { kavanozCal(i, false); return false; } }
    for (const o of [kefeSol, kefeSag]) { const ust = ZEMIN - o.cisim.h; if (Math.abs(x - o.x) < 52 && y > ust - (o.yan > 0 ? 50 : 30) && y < ust + 40) { teraziBas(o.yan, 'dokun'); return false; } }
    if (Math.abs(x - cuval.x) < 46 && y > ZEMIN - 56 && y < ZEMIN + 4) { cuval.ez = .6; M.fx.pof(cuval.x, ZEMIN - 44, 'un', 6); sfx('pof'); dokunOlay('cuval'); return false; }
    if (Math.abs(x - SUS_CUVAL.x) < 62 && y > ZEMIN - 104 && y < ZEMIN + 4) { susSalla(4); M.fx.pof(x, y, 'un', 6); bulut(x, y, .5); sfx('pof'); dokunOlay('cuval'); return false; }
    if (Math.abs(x - file.x) < 40 && y > ZEMIN - 48 && y < ZEMIN + 4) { file.ez = .6; sfx('boing'); dokunOlay('file'); return false; }
    if (Math.abs(x - BAL.x) < 34 && y > BAL.y - 72 && y < BAL.y + 6) { if (!V().bal) balBul(); else { M.fx.kalp(BAL.x, BAL.y - 60); sfx('pit'); } return false; }
    if (SERCE.faz === 'kon' && Math.abs(x - SERCE.x) < 26 && Math.abs(y - SERCE.y + 8) < 22) { SERCE.hop = 1; sfx('cik'); M.fx.kalp(SERCE.x, SERCE.y - 24); return false; }
    if (Math.abs(x - tepsi.x) < 62 && Math.abs(y - tepsi.konum - 6) < 26) { tepsi.parla = 1; sfx('cin'); dokunOlay('tepsi'); return false; }
    if (Math.abs(x - oklava.x) < 66 && Math.abs(y - OKL.ust - OKL.r) < 24) { oklava.don += 2; sfx('oklava'); dokunOlay('oklava'); return false; }
    // kaşık sapı (doğru parçasına uzaklık) ve çanak
    const u = clamp(((x - KASIK.h0x) * Math.cos(SAP_A) + (y - KASIK.h0y) * Math.sin(SAP_A)) / SAP_L, 0, 1);
    if (Math.hypot(x - lerp(KASIK.h0x, KASIK.hkx, u), y - lerp(KASIK.h0y, KASIK.hky, u)) < 22 || (Math.abs(x - KASIK.canakX) < 76 && Math.abs(y - KASIK.canakY) < 26)) { KASIKD.wob = 1; sfx('tok'); dokunOlay('kasik'); return false; }
    if (Math.abs(x - PIRINC.x) < PIRINC.w / 2 && y > ZEMIN - PIRINC.h - 6 && y < ZEMIN + 4) { pirincPof(false); return false; }
    if (Math.abs(x - SARIMSAK.x) < 30 && y > SARIMSAK.y0 && y < SARIMSAK.y1 + 8) { sarimsakSalla(x < SARIMSAK.x ? 1 : -1); return false; }
    for (const m of MEYVE) if (Math.abs(x - m.x) < 16 && y > IP.y && y < IP.y + m.ip + 30) { meyveSalla(m, x < m.x ? 4 : -4); sfx('tik'); dokunOlay('meyve'); return false; }
    if (Math.abs(x - KUP.x) < 34 && y > ZEMIN - 72 && y < ZEMIN + 4) { kupTokla(); return false; }
    if (Math.abs(x - CEVIZ.x) < 42 && y > ZEMIN - 60 && y < ZEMIN + 4) { cevizHopla(); return false; }
    if (Math.abs(x - PASPAS.x) < PASPAS.w / 2 && y > ZEMIN - 30 && y < ZEMIN + 10) { M.fx.pof(x, ZEMIN - 4, 'toprak', 5); sfx('pof'); return false; }
    for (const k of KASELER) if (k.faz === 'raf' && !V().katik.length && Math.abs(x - k.x) < 16 && Math.abs(y - KASE.y + 8) < 16) { k.sall = 1; sfx('tingir'); return false; }
    return false;
  }

  // ══════════════ durak: yol gösterme (§10.1: yalnız ana yoldaki ileri nokta) ══════════════
  const HEDEF = { x: 0, y: 0 };
  function hedef() {
    for (const c of HEDEF_C) {
      if (c === 341 && V().malz.un) continue;
      if (c === 353 && V().katik.length) continue;
      const x = nx(c); if (x >= P.x - 65) { HEDEF.x = x; HEDEF.y = yuzey(c); return HEDEF; }
    }
    return null;
  }

  // ══════════════ süs: un (Feza'nın başında, Babaanne'nin saçında, Bilbo'nun başında) ══════════════
  es('susCiz', 'un', (c, x, y, yon, tm, deger, kim) => {
    const k = kim === 'ba' ? 1.3 : kim === 'bi' ? .85 : 1;
    c.save(); c.translate(x, y); c.scale(k, k);
    c.fillStyle = '#ffffff'; c.globalAlpha = .92;
    c.beginPath(); for (let i = 0; i < 5; i++) { const a = i * 1.26; c.moveTo(Math.cos(a) * 8 + 4.5, 5 + Math.sin(a * 1.7) * 3); c.arc(Math.cos(a) * 8, 5 + Math.sin(a * 1.7) * 3, 4 + (i % 2) * 1.6, 0, TAU); } c.fill();
    for (let i = 0; i < 4; i++) {   // dökülen zerreler
      const u = (tm * .8 + i * .25) % 1; c.globalAlpha = .75 * (1 - u);
      c.beginPath(); c.arc(-11 + i * 7 + Math.sin(tm * 3 + i) * 2, 7 + u * 42, 1.7, 0, TAU); c.fill();
    }
    c.restore();
  });
  // yalnız test (vlib16): iç durumu okumak ve etkileşimi tetiklemek için
  window.KILER16T = { TERAZI, KESE, UNY, KAVD, KASELER, BALD, SERCE, KS, tepsi, oklava, kavanozlar, kavanozCal, teraziBas, hedef };
})();
