/* kumes16.js — Babaannemin Mutfağı (Bölüm 16), Z2 Kümes (c150–222, x 6000–8880). Sahibi: b16-kumes. Sözleşme: src/BOLUM16.md §4.5, §5 Z2.
   Akış (≈ 45 sn, hiçbir şey yolu kapatmaz):
   1. Yem torbası (c154): dokununca ya da Feza c156'yı geçince tohum saçılır; üç ponpon civciv koşup gagalar, sonra tek tek Bilbo'nun
      sırtına hoplar (civciv treni). Bilbo c210'a varınca inerler, kanat çırpıp kümes kapısından (c215) içeri girerler.
   2. Saman balyaları (ZORUNLU, c164–180): her inişte saman pofu.
   3. Pıtpıt tavuk (tünekte, c177): Feza tüneğe çıkıp yanına gelince ya da tavuğa dokununca tüylerini kabartır, yuvadaki yumurta çatlar,
      içinden başında kabuk şapkayla bir civciv çıkar ve trene katılır; Pıtpıt yeni yumurtayı yumurtlar, yumurta oluktan yuvarlanıp
      Babaanne'nin sepetine uçar (3. malzeme). Tüneğe çıkan çocuğa tavuk başını sürter, kalpler çıkar. Yedek: c186 geçilince aynı sıra
      2,5 sn'de ekranda oynar.
   4. Tavuk merdiveni (c188–195, her basamak bir nota) → kümes çatısı (c196–204, horoz rüzgârgülü) → saman yığını (c206–210): yumuşak
      sekme, saman tüyleri, Feza'nın başında 6 sn saman çöpü. Düşmenin acımadığını burada öğretiriz.
   Geometri (yükleme anında, yalnız bu aralık): zemin(164,169,17) zemin(170,175,16) zemin(176,180,17) 'balya', raf(173,179,14) 'tunek'
   (bu iki stilin çizimi DEV'de). Cisimler: k16Rampa ×8 (görünmez basamak, h 15·k), k16Cati (w360 h120), k16Saman (w200 h20).
   Dışa açık: window.civciv16Ciz(c, x, y, olcek, t, o) — ponpon civciv (finalde de kullanılır). (x, y) ayakların ortası (zemin).
     o = { yon: 1|-1, sapka: kabuk şapka, kanat: 0..1 çırpma, gaga: 0..1 gagalama (öne eğilir), zipla: 0..1 hop, goz: 0..1 (0 kapalı) }
   Süs çizimleri (ESLER16.susCiz): 'civciv' (Bilbo'nun sırtı, değer = adet), 'saman' (Feza'nın başı).
   SES16: p_mt_civciv = "Civcivler acıkmış. Yem torbasına dokun!"
   SES16: p_mt_tavuk = "Tavuk yukarıda, tünekte. Yanına zıpla ya da ona dokun!"
   SES16: p_mt_civciv_cikti = "Yumurtadan bir civciv çıktı! Başında kabuk şapka var."
   SES16: p_mt_yumurta = "Yumurta sepete yuvarlandı!"
   SES16: p_mt_saman = "Samanın üstüne atla. Hiç acımaz, yumuşacık!"
   SES16: p_mt_tren = "Bilbo civcivleri sırtında taşıyor!"   (yeni öneri) */
'use strict';
(function () {
  if (typeof BOLUM_NO === 'undefined' || BOLUM_NO !== 16 || !window.MUTFAK16) return;
  const M = MUTFAK16, TAU = Math.PI * 2;

  // ══════════════ sabitler ══════════════
  const C0 = 150, C1 = 222;                                  // bölge (sütun)
  const YEM_X = nx(154), YEM_OTO_X = nx(156), CIVCIV_SES_X = nx(151);
  const CIV_BEKLE_X = [nx(158) + 10, nx(159) + 16, nx(160) + 20];   // civcivlerin torbanın yanında beklediği yer
  const TOHUM_N = 8, GAGA_SN = 1.3, BIN_ARA = .45, HOP_SN = .55, KOS_HIZ = 150, EVE_HIZ = 110;
  const TREN_SON_X = nx(210), KAPI_X = nx(215), KAPI_YAKIN = 110;
  const TAVUK_X = nx(177), TAVUK_Y = 560, TAVUK_ESIK = 60, SURTUN_ESIK = 78, SURTUN_ARA = 4, TAVUK_SES_X = nx(162), YEDEK_X = nx(186);
  const DIZI_SN = 5.1, YEDEK_SN = 2.5;                       // yumurta sırası: normal / yedek (kısaltılmış) süre
  const OLUK = { x0: TAVUK_X - 50, y0: 574, x1: nx(167) - 8, y1: 620 };   // yumurta oluğu: yuvadan sola, aşağı
  const YUMURTA_R = 7;
  const RAMPA_C0 = 188, RAMPA_N = 8, RAMPA_ADIM = 15;         // tavuk merdiveni: 8 basamak, üstleri 705 … 600
  const CATI_X0 = 196 * T, CATI_X1 = 205 * T, CATI_Y = 600, CATI_H = 120;
  const RUZGAR_X = nx(200), RUZGAR_TEPE = 512;
  const SAMAN_X = 206 * T + 100, SAMAN_W = 200, SAMAN_H = 20, SAMAN_SES_X = nx(196);
  const SAMAN_SEK = 420, SEK_SONUM = .55, SEK_EN_AZ = 200, SEK_ARA = 1, SAMAN_SUS_SN = 6;
  const BALYA_X0 = 164 * T, BALYA_X1 = 181 * T;
  const YARDIM_SN = 20, YARDIM_X0 = nx(160), MESGUL_SN = 6, ISIT_PAY = 1600, CIZ_PAY = 400;
  const KONTUR = '#5a3d34', UST_KENAR = '#fff3d6', TUVAL_K = 2;
  const CIV_R = { govde: '#ffd84d', golge: '#f2b733', kontur: '#a0702c', gaga: '#f59a2b', yanak: '#ffa898', ayak: '#f08a2b',
    kabuk: '#fff8ea', kabukK: '#c7b391', goz: '#3b2a20' };
  const TAV_R = { govde: '#d9483b', koyu: '#b8372d', kanat: '#c23f33', gogus: '#e8634f', benek: '#fff4ea', ibik: '#ff5a63',
    gaga: '#f5b23a', yanak: '#ff9aa8', yuva: '#e7c46a', yuvaK: '#c99a3e', yumurta: '#fff4dc' };

  // ══════════════ küçük yardımcılar ══════════════
  function hata(ad, e) { if (typeof omHataBildir === 'function') omHataBildir('kumes16.' + ad, e); }
  function sfx(ad, o) { const z = window.MZ16; if (z && typeof z.sfx === 'function') { try { z.sfx(ad, o); } catch (e) { hata('sfx', e); } } }
  function nota(i) { const z = window.MZ16; if (z && typeof z.nota === 'function') { try { z.nota(i); } catch (e) { hata('nota', e); } } }
  function es(ad, a, b, c, d) { const e = window.ESLER16; if (e && typeof e[ad] === 'function') { try { return e[ad](a, b, c, d); } catch (err) { hata('esler.' + ad, err); } } return undefined; }
  function dokunOlay(ad) { OLAY.emit('mt16Dokun', { ad }); }
  const gor = (x0, x1) => x1 > cam.x - CIZ_PAY && x0 < cam.x + VW + CIZ_PAY;
  const yay = (a, b, u, h) => lerp(a, b, u) - Math.sin(Math.PI * u) * h;   // a→b arası, h yükseklikte yay

  // ══════════════ önbellek tuvalleri (yükleme anında değil; bölgeye yaklaşınca karede en çok bir tane) ══════════════
  const SPR = {}, YAP = {};
  function tuval(w, h, fn) {
    const c = document.createElement('canvas');
    c.width = Math.ceil(w * TUVAL_K); c.height = Math.ceil(h * TUVAL_K);
    const x = c.getContext('2d'); x.scale(TUVAL_K, TUVAL_K); x.lineJoin = 'round'; x.lineCap = 'round';
    try { fn(x); } catch (e) { hata('tuval', e); }
    return c;
  }
  function spr(ad) { let s = SPR[ad]; if (!s && YAP[ad]) s = SPR[ad] = YAP[ad](); return s; }
  function isit() { for (const ad in YAP) if (!SPR[ad]) { SPR[ad] = YAP[ad](); return; } }

  // tavuk merdiveni: çapraz kiriş, iki ayak, 8 basamak tahtası (krem üst kenarlı). Köşe (7520, 595)
  const RAMPA_X0 = RAMPA_C0 * T, RAMPA_Y0 = 595;
  YAP.rampa = () => tuval(330, 128, x => {
    x.fillStyle = '#a87346'; x.strokeStyle = KONTUR; x.lineWidth = 2.5;
    x.beginPath(); x.moveTo(4, 125); x.lineTo(318, 18); x.lineTo(326, 30); x.lineTo(16, 125); x.closePath(); x.fill(); x.stroke();   // kiriş
    for (const [ax, ay] of [[150, 74], [282, 30]]) { x.fillStyle = '#9a6a42'; x.fillRect(ax - 5, ay, 10, 125 - ay); x.strokeRect(ax - 5, ay, 10, 125 - ay); }
    for (let k = 1; k <= RAMPA_N; k++) {
      const bx = (k - 1) * 40 + 1, by = 125 - RAMPA_ADIM * k;
      x.fillStyle = '#d9a774'; x.beginPath(); x.roundRect(bx, by, 38, 9, 2); x.fill();
      x.fillStyle = '#b9875a'; x.fillRect(bx + 1, by + 6, 36, 3);
      x.fillStyle = UST_KENAR; x.fillRect(bx + 1, by, 36, 3.5);
      x.strokeStyle = KONTUR; x.lineWidth = 2; x.beginPath(); x.roundRect(bx, by, 38, 9, 2); x.stroke();
      x.fillStyle = '#8c5d3b'; x.beginPath(); x.arc(bx + 7, by + 5, 1.3, 0, TAU); x.arc(bx + 31, by + 5, 1.3, 0, TAU); x.fill();   // çiviler
    }
  });
  // kümes evi: düz, basılabilir çatı (üstü 600), tahta duvar, iki yuva penceresi, kalp oyması. Köşe (7830, 585)
  const EV_X0 = CATI_X0 - 10, EV_Y0 = 585;
  YAP.ev = () => tuval(380, 136, x => {
    x.fillStyle = '#c98f5c'; x.strokeStyle = KONTUR; x.lineWidth = 2.5;
    x.beginPath(); x.rect(16, 30, 348, 106); x.fill(); x.stroke();
    x.strokeStyle = '#a87346'; x.lineWidth = 1.6;
    for (let px = 40; px < 364; px += 24) { x.beginPath(); x.moveTo(px, 33); x.lineTo(px, 134); x.stroke(); }   // tahtalar
    x.fillStyle = '#e0a874'; x.fillRect(18, 32, 344, 6);   // üstte sıcak ışık kenarı
    for (const wx of [92, 288]) {   // yuva pencereleri (içi saman)
      x.fillStyle = '#6b4a3a'; x.strokeStyle = KONTUR; x.lineWidth = 2.5;
      x.beginPath(); x.moveTo(wx - 26, 112); x.lineTo(wx - 26, 74); x.arc(wx, 74, 26, Math.PI, 0); x.lineTo(wx + 26, 112); x.closePath(); x.fill(); x.stroke();
      x.fillStyle = '#e7c46a'; x.beginPath(); x.ellipse(wx, 110, 24, 9, 0, Math.PI, 0); x.fill();
      x.strokeStyle = '#c99a3e'; x.lineWidth = 1.2; for (let i = -3; i <= 3; i++) { x.beginPath(); x.moveTo(wx + i * 6, 103); x.lineTo(wx + i * 7 + 3, 96); x.stroke(); }
      x.fillStyle = '#d9a774'; x.strokeStyle = KONTUR; x.lineWidth = 2; x.beginPath(); x.roundRect(wx - 32, 110, 64, 8, 3); x.fill(); x.stroke();   // pervaz
    }
    x.fillStyle = '#e8705e'; x.strokeStyle = KONTUR; x.lineWidth = 1.8;   // kalp oyması
    x.beginPath(); x.moveTo(190, 92); x.bezierCurveTo(176, 82, 180, 66, 190, 74); x.bezierCurveTo(200, 66, 204, 82, 190, 92); x.fill(); x.stroke();
    // çatı tahtası: kırmızı kiremit saçağı, krem basılabilir üst kenar (y 600 → tuvalde 15)
    x.fillStyle = '#b8523f'; x.strokeStyle = KONTUR; x.lineWidth = 2.5;
    x.beginPath(); x.moveTo(4, 15); x.lineTo(376, 15); x.lineTo(376, 30);
    for (let sx = 376; sx > 4; sx -= 20) x.arc(sx - 10, 30, 10, 0, Math.PI);
    x.closePath(); x.fill(); x.stroke();
    x.fillStyle = '#d06a52'; for (let sx = 14; sx < 376; sx += 20) { x.beginPath(); x.arc(sx, 31, 5, 0, Math.PI); x.fill(); }
    x.fillStyle = UST_KENAR; x.fillRect(5, 15, 370, 4);
  });
  // yumurta oluğu: yuvadan sola inen tahta yarım boru, iki ince ayak (soluk süs). Köşe (OLUK.x1 − 14, 556)
  const OL_X0 = OLUK.x1 - 14, OL_Y0 = 556;
  YAP.oluk = () => tuval(OLUK.x0 - OLUK.x1 + 28, 130, x => {
    const ax = OLUK.x0 - OL_X0, ay = OLUK.y0 - OL_Y0, bx = OLUK.x1 - OL_X0, by = OLUK.y1 - OL_Y0;
    x.globalAlpha = .9;
    x.strokeStyle = '#9a6a42'; x.lineWidth = 5;
    for (const [px, zy] of [[bx + 60, 680], [ax - 70, 640]]) { const u = (px - bx) / (ax - bx), py = lerp(by, ay, u); x.beginPath(); x.moveTo(px, py + 4); x.lineTo(px, zy - OL_Y0); x.stroke(); }
    x.strokeStyle = KONTUR; x.lineWidth = 12; x.beginPath(); x.moveTo(ax, ay); x.lineTo(bx, by); x.stroke();
    x.strokeStyle = '#c48a57'; x.lineWidth = 8.5; x.stroke();
    x.strokeStyle = '#e8b885'; x.lineWidth = 2.5; x.beginPath(); x.moveTo(ax, ay - 2.5); x.lineTo(bx, by - 2.5); x.stroke();
    x.fillStyle = '#c48a57'; x.strokeStyle = KONTUR; x.lineWidth = 2; x.beginPath(); x.ellipse(bx, by, 4, 7, -.2, 0, TAU); x.fill(); x.stroke();   // ağız
  });
  // yem torbası (çuval bezi, ağzı açık, tohum dolu). Alt orta (0, 0) → tuvalde (32, 74)
  YAP.yem = () => tuval(64, 76, x => {
    x.fillStyle = '#d8b98a'; x.strokeStyle = KONTUR; x.lineWidth = 2.5;
    x.beginPath(); x.moveTo(8, 74); x.quadraticCurveTo(2, 40, 12, 22); x.lineTo(52, 22); x.quadraticCurveTo(62, 40, 56, 74); x.closePath(); x.fill(); x.stroke();
    x.strokeStyle = '#b8955f'; x.lineWidth = 1.3;
    for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(12, 34 + i * 10); x.quadraticCurveTo(32, 37 + i * 10, 52, 34 + i * 10); x.stroke(); }
    x.fillStyle = '#c9a571'; x.beginPath(); x.ellipse(32, 22, 21, 6, 0, 0, TAU); x.fill(); x.strokeStyle = KONTUR; x.lineWidth = 2; x.stroke();
    x.fillStyle = '#f0c84a'; for (let i = 0; i < 9; i++) { x.beginPath(); x.ellipse(18 + i * 3.4, 20 + (i % 3) * 1.4, 1.8, 1.2, i, 0, TAU); x.fill(); }
    x.strokeStyle = '#9a6a42'; x.lineWidth = 2; x.beginPath(); x.moveTo(13, 27); x.quadraticCurveTo(32, 31, 51, 27); x.stroke();   // ip
    x.fillStyle = '#ffffff'; x.globalAlpha = .55; x.beginPath(); x.ellipse(18, 50, 3, 10, .1, 0, TAU); x.fill();   // tek sıcak ışık
  });
  // kümes kulübesi (kapısı açılan küçük ev; soluk süs). Köşe (KAPI_X − 90, 548)
  const KL_X0 = KAPI_X - 90, KL_Y0 = 548;
  YAP.kulube = () => tuval(180, 174, x => {
    x.fillStyle = '#e2b07a'; x.strokeStyle = KONTUR; x.lineWidth = 2.5;
    x.beginPath(); x.rect(22, 70, 136, 104); x.fill(); x.stroke();
    x.strokeStyle = '#c4915e'; x.lineWidth = 1.4; for (let py = 88; py < 172; py += 16) { x.beginPath(); x.moveTo(24, py); x.lineTo(156, py); x.stroke(); }
    x.fillStyle = '#c0563f'; x.strokeStyle = KONTUR; x.lineWidth = 2.5;
    x.beginPath(); x.moveTo(6, 76); x.lineTo(90, 12); x.lineTo(174, 76); x.closePath(); x.fill(); x.stroke();
    x.strokeStyle = '#d97a62'; x.lineWidth = 2; x.beginPath(); x.moveTo(24, 70); x.lineTo(90, 22); x.lineTo(156, 70); x.stroke();
    x.fillStyle = '#5c4033'; x.beginPath(); x.moveTo(62, 174); x.lineTo(62, 132); x.arc(90, 132, 28, Math.PI, 0); x.lineTo(118, 174); x.closePath(); x.fill();
    x.strokeStyle = KONTUR; x.lineWidth = 2.5; x.stroke();
    x.fillStyle = '#fff3c0'; x.beginPath(); x.arc(90, 48, 9, 0, TAU); x.fill(); x.strokeStyle = KONTUR; x.lineWidth = 2; x.stroke();   // yuvarlak pencere
    x.strokeStyle = '#e7c46a'; x.lineWidth = 2; for (let i = 0; i < 6; i++) { x.beginPath(); x.moveTo(66 + i * 9, 174); x.lineTo(70 + i * 9, 166); x.stroke(); }   // eşikte saman
  });
  YAP.kapi = () => tuval(58, 72, x => {   // kapı kanadı (menteşe solda)
    x.fillStyle = '#d39b62'; x.strokeStyle = KONTUR; x.lineWidth = 2.2;
    x.beginPath(); x.moveTo(1, 71); x.lineTo(1, 30); x.arc(29, 30, 28, Math.PI, 0); x.lineTo(57, 71); x.closePath(); x.fill(); x.stroke();
    x.strokeStyle = '#b07a48'; x.lineWidth = 1.3; for (const px of [15, 29, 43]) { x.beginPath(); x.moveTo(px, 6); x.lineTo(px, 70); x.stroke(); }
    x.fillStyle = '#ff9aa8'; x.beginPath(); x.moveTo(29, 34); x.bezierCurveTo(22, 29, 24, 22, 29, 26); x.bezierCurveTo(34, 22, 36, 29, 29, 34); x.fill();
    x.fillStyle = '#8c5d3b'; x.beginPath(); x.arc(48, 46, 2.4, 0, TAU); x.fill();
  });
  // saman yığını: tepesi ≈ 696 (Feza'nın ayakları biraz batar). Köşe (SAMAN_X − 118, 668)
  const SY_X0 = SAMAN_X - 118, SY_Y0 = 668;
  YAP.saman = () => tuval(236, 54, x => {
    x.fillStyle = '#e9bd55'; x.strokeStyle = KONTUR; x.lineWidth = 2.5;
    x.beginPath(); x.moveTo(2, 52); x.bezierCurveTo(10, 24, 60, 22, 118, 26); x.bezierCurveTo(176, 22, 226, 24, 234, 52); x.closePath(); x.fill(); x.stroke();
    x.strokeStyle = '#c9963a'; x.lineWidth = 1.6;
    for (let i = 0; i < 26; i++) { const px = 12 + i * 8.4, py = 34 + (i * 7 % 13); x.beginPath(); x.moveTo(px, py); x.lineTo(px + 6 - (i % 3) * 5, py + 9); x.stroke(); }
    x.strokeStyle = '#fff0b8'; x.lineWidth = 1.4;
    for (let i = 0; i < 16; i++) { const px = 20 + i * 12.5, py = 28 + (i * 5 % 9); x.beginPath(); x.moveTo(px, py); x.lineTo(px + 7, py - 4 + (i % 2) * 6); x.stroke(); }
    x.strokeStyle = UST_KENAR; x.lineWidth = 3.5; x.beginPath(); x.moveTo(22, 30); x.bezierCurveTo(60, 23, 176, 23, 214, 30); x.stroke();
    x.strokeStyle = '#f6d77a'; x.lineWidth = 1.5;   // tepeden fışkıran saman çöpleri
    for (let i = 0; i < 9; i++) { const px = 30 + i * 22; x.beginPath(); x.moveTo(px, 28); x.lineTo(px - 4 + (i % 3) * 4, 17 + (i % 2) * 4); x.stroke(); }
  });

  // ══════════════ ponpon civciv (dışa açık; finalde de kullanılır) ══════════════
  const CIV_BOS = {};
  function civciv16Ciz(c, x, y, olcek, t, o) {
    if (!c) return;
    o = o || CIV_BOS; t = t || 0;
    const s = Number.isFinite(olcek) ? olcek : 1, yon = o.yon === -1 ? -1 : 1;
    const zip = +o.zipla || 0, gaga = +o.gaga || 0, kanat = +o.kanat || 0, goz = o.goz == null ? 1 : +o.goz;
    c.save(); c.translate(x, y - zip * 9 * s); c.scale(s * yon, s); c.lineCap = 'round'; c.lineJoin = 'round';
    c.strokeStyle = CIV_R.ayak; c.lineWidth = 1.7;   // ayaklar
    c.beginPath(); c.moveTo(-2.6, -3.5); c.lineTo(-3.2, 0); c.lineTo(-5, .4); c.moveTo(2.4, -3.5); c.lineTo(2.8, 0); c.lineTo(5, .4); c.stroke();
    c.rotate(gaga * .5);   // gagalarken öne eğilir (ayaklar çevresinde)
    // gövde + baş (ponpon): önce iki kontur, sonra iki dolgu → iç çizgi görünmez
    c.strokeStyle = CIV_R.kontur; c.lineWidth = 1.5; c.fillStyle = CIV_R.govde;
    c.beginPath(); c.ellipse(0, -10, 9.6, 8.8, 0, 0, TAU); c.stroke();
    c.beginPath(); c.arc(3.2, -17, 6.6, 0, TAU); c.stroke();
    c.beginPath(); c.ellipse(0, -10, 9.6, 8.8, 0, 0, TAU); c.fill();
    c.beginPath(); c.arc(3.2, -17, 6.6, 0, TAU); c.fill();
    c.fillStyle = CIV_R.golge; c.beginPath(); c.ellipse(-1, -5.5, 7.5, 3.2, 0, 0, Math.PI); c.fill();   // alt gölge
    c.fillStyle = '#fff2a8'; c.beginPath(); c.ellipse(1.5, -20, 2.6, 1.6, -.4, 0, TAU); c.fill();      // tek sıcak ışık
    // kanat (çırparken yukarı aşağı)
    c.save(); c.translate(-2, -10); c.rotate(-.25 - kanat * (.5 + .55 * Math.sin(t * 34)));
    c.fillStyle = CIV_R.golge; c.strokeStyle = CIV_R.kontur; c.lineWidth = 1.2;
    c.beginPath(); c.ellipse(-2.5, 0, 5, 3.3, 0, 0, TAU); c.fill(); c.stroke(); c.restore();
    if (!o.sapka) {   // tepe tüyü
      c.strokeStyle = CIV_R.kontur; c.lineWidth = 1.1;
      c.beginPath(); c.moveTo(2.5, -23); c.quadraticCurveTo(1.5, -27, 3.5, -27.5); c.moveTo(4.4, -23.2); c.quadraticCurveTo(5.2, -26.5, 7, -26); c.stroke();
    }
    // göz, yanak, gaga
    if (goz > .3) { c.fillStyle = CIV_R.goz; c.beginPath(); c.ellipse(6, -18, 1.6, 1.8 * goz, 0, 0, TAU); c.fill(); c.fillStyle = '#ffffff'; c.beginPath(); c.arc(6.5, -18.6, .55, 0, TAU); c.fill(); }
    else { c.strokeStyle = CIV_R.goz; c.lineWidth = 1; c.beginPath(); c.arc(6, -18.4, 1.5, .2, Math.PI - .2); c.stroke(); }
    c.globalAlpha = .75; c.fillStyle = CIV_R.yanak; c.beginPath(); c.arc(6.4, -14.6, 1.8, 0, TAU); c.fill(); c.globalAlpha = 1;
    const ac = +o.agiz || 0;
    c.fillStyle = CIV_R.gaga; c.strokeStyle = '#c9731f'; c.lineWidth = .8;
    c.beginPath(); c.moveTo(9.2, -18); c.lineTo(13.4, -16.4 - ac); c.lineTo(9.4, -15.6); c.closePath(); c.fill(); c.stroke();
    if (ac > 0) { c.beginPath(); c.moveTo(9.4, -15.4); c.lineTo(12.4, -15 + ac); c.lineTo(9.2, -14.2); c.closePath(); c.fill(); c.stroke(); }
    if (o.sapka) {   // kabuk şapka: zikzak kenarlı yarım yumurta kabuğu
      c.save(); c.translate(2.6, -22.6); c.rotate(-.22);
      c.fillStyle = CIV_R.kabuk; c.strokeStyle = CIV_R.kabukK; c.lineWidth = 1.2;
      c.beginPath(); c.moveTo(-7, 1.6); c.quadraticCurveTo(-6.6, -7.4, 0, -7.8); c.quadraticCurveTo(6.6, -7.4, 7, 1.6);
      c.lineTo(5, -.6); c.lineTo(2.8, 1.9); c.lineTo(.6, -.5); c.lineTo(-1.6, 1.9); c.lineTo(-3.8, -.5); c.lineTo(-5.4, 1.7); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#ffffff'; c.beginPath(); c.ellipse(-2.4, -4.6, 1.6, 1, -.5, 0, TAU); c.fill();
      c.restore();
    }
    c.restore();
  }
  window.civciv16Ciz = civciv16Ciz;

  // ══════════════ Pıtpıt tavuk (yuvada oturur; yalnız bu dosya çizer) ══════════════
  const BENEK = [[-18, -36, 3.4], [-4, -46, 2.8], [10, -38, 3], [-24, -22, 2.6], [2, -24, 3.2], [-12, -12, 2.4], [16, -18, 2.2]];
  function tavukCiz(c, x, y, t, o) {
    const yon = -1, kb = o.kabar, kalk = o.kalk;
    c.save(); c.translate(x, y); c.scale(yon, 1); c.lineJoin = 'round'; c.lineCap = 'round';
    // yuva (arka yarısı)
    c.fillStyle = TAV_R.yuvaK; c.strokeStyle = KONTUR; c.lineWidth = 2.5;
    c.beginPath(); c.ellipse(0, -6, 50, 13, 0, Math.PI, TAU); c.fill(); c.stroke();
    const sal = Math.sin(t * 13) * o.sallan * .09, bob = Math.sin(t * 1.7) * 1.2;
    c.save(); c.translate(0, -8 - kalk * 13); c.rotate(sal);
    if (kalk > .05) {   // ayağa kalkınca sarı bacaklar görünür
      c.strokeStyle = '#e8a12a'; c.lineWidth = 3.5;
      c.beginPath(); c.moveTo(-6, -4); c.lineTo(-7, 10 * kalk); c.moveTo(8, -4); c.lineTo(9, 10 * kalk); c.stroke();
    }
    // kuyruk tüyleri
    c.strokeStyle = KONTUR; c.lineWidth = 2.2;
    for (let i = 0; i < 3; i++) {
      c.save(); c.translate(-34, -34); c.rotate(-1.05 + i * .38 - kb * .15 + Math.sin(t * 2 + i) * .03);
      c.fillStyle = i === 1 ? TAV_R.govde : TAV_R.koyu; c.beginPath(); c.ellipse(-12, 0, 16, 7.5, 0, 0, TAU); c.fill(); c.stroke(); c.restore();
    }
    // gövde (kabarınca şişer, kenarına tüy kıvrımları çıkar)
    const rx = 40 * (1 + .14 * kb), ry = 30 * (1 + .12 * kb);
    c.fillStyle = TAV_R.govde; c.strokeStyle = KONTUR; c.lineWidth = 2.6;
    c.beginPath(); c.ellipse(0, -28, rx, ry, 0, 0, TAU); c.fill(); c.stroke();
    if (kb > .25) { c.lineWidth = 2; for (let i = 0; i < 7; i++) { const a = Math.PI * (1.05 + i * .13); c.beginPath(); c.arc(Math.cos(a) * rx, -28 + Math.sin(a) * ry, 4 * kb, a - 1.2, a + 1.2); c.stroke(); } }
    c.fillStyle = TAV_R.gogus; c.beginPath(); c.ellipse(22, -22, 15, 17, -.2, 0, TAU); c.fill();
    c.fillStyle = TAV_R.benek; for (const b of BENEK) { c.beginPath(); c.arc(b[0] * (1 + .1 * kb), b[1], b[2], 0, TAU); c.fill(); }
    c.fillStyle = '#e86a5a'; c.globalAlpha = .6; c.beginPath(); c.ellipse(-6, -50, 18, 5, -.1, Math.PI, TAU); c.fill(); c.globalAlpha = 1;   // sıcak ışık kenarı
    // kanat (kabarınca kalkar)
    c.save(); c.translate(-4, -28); c.rotate(.12 - kb * .35);
    c.fillStyle = TAV_R.kanat; c.strokeStyle = KONTUR; c.lineWidth = 2.2;
    c.beginPath(); c.ellipse(-4, 0, 22, 13, 0, 0, TAU); c.fill(); c.stroke();
    c.strokeStyle = '#9e2f27'; c.lineWidth = 1.4; for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(-14 + i * 9, 6, 6, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); }
    c.restore();
    // baş (sürtünürken öne-aşağı uzanır, gıdaklarken gagası açılır)
    const bx = 24 + o.uzan * 10, by = -58 + bob + o.uzan * 9 + Math.sin(t * 9) * o.uzan * 2.5;
    c.fillStyle = TAV_R.govde; c.strokeStyle = KONTUR; c.lineWidth = 2.4;
    c.beginPath(); c.moveTo(16, -40); c.quadraticCurveTo(bx - 8, by + 4, bx - 10, by + 8); c.lineTo(bx + 4, by + 12); c.quadraticCurveTo(26, -30, 24, -34); c.fill();   // boyun
    c.beginPath(); c.arc(bx, by, 17, 0, TAU); c.fill(); c.stroke();
    c.fillStyle = TAV_R.ibik; c.lineWidth = 2;
    for (const [ix, iy, r] of [[-6, -15, 5.5], [1, -18, 6.2], [8, -14, 5.2]]) { c.beginPath(); c.arc(bx + ix, by + iy, r, 0, TAU); c.fill(); c.stroke(); }
    c.beginPath(); c.ellipse(bx + 13, by + 11, 3.6, 5.4, -.2, 0, TAU); c.fill(); c.stroke();   // sakal
    const ac = o.gidak;
    c.fillStyle = TAV_R.gaga; c.strokeStyle = '#b5761c'; c.lineWidth = 1.6;
    c.beginPath(); c.moveTo(bx + 13, by - 4); c.lineTo(bx + 23, by - 1 - ac * 3); c.lineTo(bx + 13, by + 3); c.closePath(); c.fill(); c.stroke();
    if (ac > .05) { c.beginPath(); c.moveTo(bx + 13, by + 3); c.lineTo(bx + 20, by + 4 + ac * 4); c.lineTo(bx + 13, by + 7); c.closePath(); c.fill(); c.stroke(); }
    const kapali = ((t + .7) % 3.6) < .13 || o.mutlu;
    if (!kapali) {
      c.fillStyle = '#ffffff'; c.strokeStyle = KONTUR; c.lineWidth = 1.4; c.beginPath(); c.arc(bx + 6, by - 3, 5, 0, TAU); c.fill(); c.stroke();
      c.fillStyle = '#2b1d17'; c.beginPath(); c.arc(bx + 7.5, by - 3, 3, 0, TAU); c.fill();
      c.fillStyle = '#ffffff'; c.beginPath(); c.arc(bx + 8.4, by - 4.2, 1.1, 0, TAU); c.fill();
    } else { c.strokeStyle = KONTUR; c.lineWidth = 1.8; c.beginPath(); c.arc(bx + 6, by - 2, 4, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); }
    c.globalAlpha = .7; c.fillStyle = TAV_R.yanak; c.beginPath(); c.arc(bx + 9, by + 6, 4, 0, TAU); c.fill(); c.globalAlpha = 1;
    c.restore();
    // yuvanın ön yarısı (tavuğun altını örter) ve içindeki yumurta
    if (o.yum1 > 0) yumurtaCiz(c, 40, -11 - o.yum1Hop * 6, o.yum1Aci, o.catlak, 1);
    c.fillStyle = TAV_R.yuva; c.strokeStyle = KONTUR; c.lineWidth = 2.5;
    c.beginPath(); c.ellipse(0, -6, 50, 13, 0, 0, Math.PI); c.lineTo(-50, -6); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = TAV_R.yuvaK; c.lineWidth = 1.5;
    for (let i = -4; i <= 4; i++) { c.beginPath(); c.moveTo(i * 10, -4); c.quadraticCurveTo(i * 10 + 6, 0, i * 10 + 2, 5); c.stroke(); }
    c.restore();
  }
  // yumurta (yerel çerçevede; catlak 0..1 çatlak çizgisi)
  function yumurtaCiz(c, x, y, aci, catlak, olc) {
    c.save(); c.translate(x, y); c.rotate(aci || 0); c.scale(olc, olc);
    c.fillStyle = TAV_R.yumurta; c.strokeStyle = KONTUR; c.lineWidth = 1.8;
    c.beginPath(); c.ellipse(0, 0, YUMURTA_R, YUMURTA_R * 1.3, 0, 0, TAU); c.fill(); c.stroke();
    c.fillStyle = '#ffffff'; c.beginPath(); c.ellipse(-2.4, -3.5, 1.8, 3, -.3, 0, TAU); c.fill();
    if (catlak > 0) {
      c.strokeStyle = '#8c6a4a'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(-6, -1);
      const n = Math.ceil(catlak * 6); for (let i = 1; i <= n; i++) c.lineTo(-6 + i * 2, i % 2 ? -3 : .5);
      c.stroke();
    }
    c.restore();
  }

  // ══════════════ durum ══════════════
  const ST = {
    zt: 0, sonEtk: -99, girisT: -1, yardim: false, sonYer: true, balyaT: -9,
    ses: { civciv: false, tavuk: false, saman: false, tren: false },
    yem: { sacildi: false, sallan: 0, sacT: -9 },
    kapi: { ac: 0, hedef: 0, kapanT: 0, bakT: -9, otoT: -9 },
    ruzgar: { a: 0, w: .6, otoT: -9 },
    rampa: new Float32Array(RAMPA_N),
    saman: { ez: 0, ezV: 0, n: 0, sonT: -9, ilk: false },
    trenIndi: false, yumurtaSes: false
  };
  const TOHUM = Array.from({ length: TOHUM_N }, () => ({ var: false, x: 0, y: 0, vx: 0, vy: 0, yer: false, a: 1 }));
  // civcivler: üç tren civcivi + kabuk şapkalı (yumurtadan çıkan)
  const yeniCiv = (i, x) => ({ i, durum: 'bekle', x, y: 720, yon: -1, t: Math.random() * 3, gaga: 0, kanat: 0, zip: 0, agiz: 0,
    hx: 0, hy: 0, hT: 0, hedefX: x, sapka: false, sira: 0 });
  const CIV = CIV_BEKLE_X.map((x, i) => yeniCiv(i, x));
  const SAPKALI = yeniCiv(3, TAVUK_X - 40); SAPKALI.sapka = true; SAPKALI.durum = 'yok';
  const HEPSI = [CIV[0], CIV[1], CIV[2], SAPKALI];
  const TREN = [];   // Bilbo'nun sırtındaki civcivler (biniş sırasıyla)
  let binSiraT = 0, binSayac = 0;
  // tavuk: faz 'bekle' → 'dizi' (yumurta sırası) → 'bitti'
  const TV = { faz: 'bekle', t: 0, hiz: 1, kabar: 0, kabarH: 0, sallanT: -9, gidak: 0, gidakT: -9, kalk: 0, uzan: 0, surtT: -9, kalpT: -9,
    selam: false, yum1: 1, yum1Aci: 0, yum1Hop: 0, catlak: 0, kabukT: -9, yum2: { gor: false, x: 0, y: 0, a: 0, u: 0 }, tikT: 0, mutlu: false };
  const TAV_O = { kabar: 0, kalk: 0, sallan: 0, uzan: 0, gidak: 0, yum1: 1, yum1Aci: 0, yum1Hop: 0, catlak: 0, mutlu: false };
  const CIV_O = { yon: -1, sapka: false, kanat: 0, gaga: 0, zipla: 0, goz: 1, agiz: 0 };
  const SIRT = { x: 0, y: 0 }, HEDEF = { x: 0, y: 0 }, HEDEF_C = [154, 164, 176, 188];
  const KABUK = { x: 0, y: 0, vx: 0, vy: 0, a: 0, var: false };   // çatlayan kabuğun alt yarısı yuvada kalır; üstü civcivin şapkası olur

  // ══════════════ geometri ve cisimler (yükleme anında) ══════════════
  M.zemin(164, 169, 17, 'balya'); M.zemin(170, 175, 16, 'balya'); M.zemin(176, 180, 17, 'balya');
  M.raf(173, 179, 14, 'tunek');
  TUR.kaydet('k16Rampa', {
    ustune(o) { if (ST.rampa[o.k - 1] < .5) { nota(o.k - 1); ST.rampa[o.k - 1] = 1; ST.sonEtk = ST.zt; } }
  });
  for (let k = 1; k <= RAMPA_N; k++) M.nesne('k16Rampa', RAMPA_C0 + k - 1, 720, { k, cisim: { w: T, h: RAMPA_ADIM * k, tip: 'ustten', aktif: true } });
  TUR.kaydet('k16Cati', { ustune(o, vy) { if (vy > 250) { sfx('tok'); M.fx.pof(P.x, CATI_Y, 'toprak', 5); } } });
  M.nesne('k16Cati', 200, 720, { x: (CATI_X0 + CATI_X1) / 2, cisim: { w: CATI_X1 - CATI_X0, h: CATI_H, tip: 'ustten', aktif: true } });
  TUR.kaydet('k16Saman', { ustune: samanaIn });
  M.nesne('k16Saman', 208, 720, { x: SAMAN_X, cisim: { w: SAMAN_W, h: SAMAN_H, tip: 'ustten', aktif: true } });

  // Saman yığınına iniş: yumuşak sekme (art arda inişlerde söner), saman tüyleri, başta 6 sn saman çöpü
  function samanaIn(o, vy) {
    const S0 = ST.saman;
    S0.ezV = Math.min(9, 2 + vy / 120);   // yığın ezilir (yay)
    if (vy < 120) return;
    S0.n = ST.zt - S0.sonT < SEK_ARA ? S0.n + 1 : 0; S0.sonT = ST.zt;
    const v = SAMAN_SEK * Math.pow(SEK_SONUM, S0.n);
    M.fx.pof(P.x, 720 - SAMAN_H, 'saman', S0.n ? 5 : 12);
    sfx('pof', { n: S0.n });
    es('sus', 'fe', 'saman', SAMAN_SUS_SN);
    if (S0.n === 0) { es('tepki', 'ba', 'alkis', 1.5); OLAY.emit('mt16Dokun', { ad: 'saman' }); }
    if (!S0.ilk) { S0.ilk = true; if (Math.random() < .5) M.gul(); }
    ST.sonEtk = ST.zt;
    if (v >= SEK_EN_AZ) { P.vy = -v; P.ground = false; P.bounce = true; P.dj = true; P.jumpT = 0; P.coyote = 0; }
  }

  // ══════════════ civciv treni ══════════════
  function tohumSac(n) {
    let k = 0;
    for (const s of TOHUM) {
      if (s.var && !s.yer) continue;
      s.var = true; s.yer = false; s.a = 1; s.x = YEM_X + 10; s.y = 676;
      s.vx = 70 + Math.random() * 120 + k * 10; s.vy = -150 - Math.random() * 90;
      if (++k >= n) break;
    }
    ST.yem.sallan = 1; ST.yem.sacT = ST.zt; sfx('sirr');
    if (ST.yem.sacildi) return;
    ST.yem.sacildi = true; binSiraT = ST.zt + .9 + GAGA_SN;
    for (const c of CIV) if (c.durum === 'bekle') { c.durum = 'kos'; c.hedefX = YEM_X + 70 + c.i * 34 + Math.random() * 10; c.t = 0; }
  }
  function sirtNokta(j, n) {   // Bilbo'nun sırtında j. yer (öndeki civciv başına yakın)
    const b = es('bilboNokta'); if (!b) { SIRT.x = P.x + 85; SIRT.y = 684; return SIRT; }
    const yon = b.yon || 1, ara = 10;
    SIRT.x = b.sirtX + yon * (8 - (j - (n - 1) / 2) * ara - 4); SIRT.y = b.sirtY + 1;
    return SIRT;
  }
  function bak(c, yon) { if (yon !== c.yon) { c.yon = yon; c.zip = Math.max(c.zip, .8); } }   // dönerken küçük bir hop (yassılmadan döner)
  function hopBasla(c, durum) { c.durum = durum; c.hT = 0; c.hx = c.x; c.hy = c.y; }
  function civAdim(c, dt) {
    c.t += dt; c.zip = Math.max(0, c.zip - dt * 4); c.kanat = Math.max(0, c.kanat - dt * 1.4); c.agiz = Math.max(0, c.agiz - dt * 5);
    if (c.durum === 'bekle') {   // torbanın yanında: ara sıra hop, gagala, Feza'ya bak
      if (Math.abs(P.x - c.x) > 30) bak(c, P.x < c.x ? -1 : 1);
      const f = (c.t + c.i * 1.3) % 3.2;
      c.gaga = f > 2.2 && f < 2.8 ? Math.abs(Math.sin(f * 14)) : 0;
      if (f < .3) c.zip = Math.sin(f / .3 * Math.PI);
    } else if (c.durum === 'kos') {
      const d = c.hedefX - c.x; if (Math.abs(d) > 2) bak(c, d < 0 ? -1 : 1);
      c.x += Math.sign(d) * Math.min(Math.abs(d), KOS_HIZ * dt); c.zip = Math.max(c.zip, Math.abs(Math.sin(c.t * 16)) * .6);
      if (Math.abs(d) < 1) { c.durum = 'gagala'; c.t = 0; }
    } else if (c.durum === 'gagala') {
      c.gaga = Math.abs(Math.sin(c.t * 11)); c.zip = 0;
      if (c.t > GAGA_SN * .5) for (const s of TOHUM) if (s.var && s.yer && Math.abs(s.x - c.x) < 22 && s.a > 0) s.a = Math.max(0, s.a - dt * 1.5);
      if (c.t > GAGA_SN) { c.durum = 'binBekle'; c.gaga = 0; }
    } else if (c.durum === 'binBekle') {
      c.gaga = 0; const b = window.ESLER16 && ESLER16.bi; if (b && Math.abs(b.x - c.x) > 20) bak(c, b.x < c.x ? -1 : 1);
      if (ST.zt >= binSiraT && !ST.trenIndi) { binSiraT = ST.zt + BIN_ARA; c.sira = binSayac++; hopBasla(c, 'bin'); sfx('cik'); c.agiz = 1; }
    } else if (c.durum === 'bin') {   // Bilbo'nun sırtına yay çizerek (hedef her kare güncellenir)
      c.hT += dt; const u = Math.min(1, c.hT / HOP_SN), p = sirtNokta(TREN.length, TREN.length + 1);
      c.x = lerp(c.hx, p.x, smooth(u)); c.y = yay(c.hy, p.y, u, 46); c.kanat = 1; c.yon = p.x > c.hx ? 1 : -1;
      if (u >= 1) {
        c.durum = 'sirt'; TREN.push(c); es('sus', 'bi', 'civciv', TREN.length); M.fx.pof(p.x, p.y, 'tuy', 3);
        if (TREN.length === 1) es('tepki', 'bi', 'kokla', .9);
        else if (c.sapka) es('tepki', 'bi', 'havla', .7);
      }
    } else if (c.durum === 'in') {   // sırttan yere, kümes kapısına doğru
      c.hT += dt; const u = Math.min(1, c.hT / HOP_SN);
      c.x = lerp(c.hx, c.hedefX, smooth(u)); c.y = yay(c.hy, M.Z(c.hedefX), u, 40); c.kanat = 1; c.yon = 1;
      if (u >= 1) { c.durum = 'cirp'; c.t = 0; c.y = M.Z(c.x); sfx('cik'); c.agiz = 1; }
    } else if (c.durum === 'cirp') {   // kanat çırpıp sevinir
      c.kanat = 1; c.zip = Math.abs(Math.sin(c.t * 9)) * .7; c.yon = 1;
      if (c.t > 1 + c.i * .2) { c.durum = 'eve'; c.t = 0; }
    } else if (c.durum === 'eve') {
      c.x += EVE_HIZ * dt; c.y = M.Z(c.x); c.zip = Math.abs(Math.sin(c.t * 14)) * .5; c.yon = 1;
      if (c.x >= KAPI_X - 6) { c.durum = 'ev'; ST.kapi.hedef = 1; ST.kapi.kapanT = ST.zt + 1.4; }
    }
  }
  function treniIndir() {
    ST.trenIndi = true;
    const b = window.ESLER16 && ESLER16.bi, bx = b ? b.x : P.x + 85;
    TREN.forEach((c, j) => { const p = sirtNokta(j, TREN.length); c.x = p.x; c.y = p.y; c.hedefX = Math.min(KAPI_X - 30, bx + 46 + j * 16); hopBasla(c, 'in'); });
    TREN.length = 0; es('sus', 'bi', 'civciv', false);
    for (const c of HEPSI) if (c.durum === 'binBekle' || c.durum === 'gagala' || c.durum === 'kos') { c.durum = 'eve'; c.t = 0; }
  }

  // ══════════════ Pıtpıt ve yumurta sırası ══════════════
  function tavukBasla(yedek) {
    if (TV.faz !== 'bekle') return;
    if (typeof V16 !== 'undefined' && V16.malz.yumurta) { TV.faz = 'bitti'; return; }
    TV.faz = 'dizi'; TV.t = 0; TV.hiz = yedek ? DIZI_SN / YEDEK_SN : 1; TV.gidakT = ST.zt; sfx('gidak'); ST.sonEtk = ST.zt;
  }
  const gecti = (t0, t1, s) => t0 < s && t1 >= s;
  function tavukAdim(dt) {
    const z = ST.zt;
    TV.gidak = Math.max(0, 1 - (z - TV.gidakT) * 4) * Math.abs(Math.sin((z - TV.gidakT) * 18));
    TV.kabarH = Math.max(0, TV.kabarH - dt * 1.6);
    TV.kalk = Math.max(0, TV.kalk - dt * 2.5);
    const surt = z - TV.surtT < 1.8 ? Math.sin(Math.PI * (z - TV.surtT) / 1.8) : 0;
    TV.uzan = surt;
    if (surt > 0 && z - TV.kalpT > .45) { TV.kalpT = z; M.fx.kalp(TAVUK_X - 60, TAVUK_Y - 70); }
    if (TV.faz === 'dizi') {
      const t0 = TV.t; TV.t += dt * TV.hiz; const t = TV.t, sp = TV.hiz;
      TV.kabarH = Math.max(TV.kabarH, t < 1.1 ? Math.sin(Math.PI * Math.min(1, t / 1.1)) : 0);
      if (gecti(t0, t, .45)) { TV.gidakT = z; sfx('gidak'); }
      if (t > 1 && t < 2.1) { const u = (t - 1) / 1.1; TV.yum1Aci = Math.sin(t * 26) * .32 * u; TV.yum1Hop = Math.abs(Math.sin(t * 13)) * u; }
      if (gecti(t0, t, 1.6)) { TV.catlak = .5; sfx('cit'); }
      if (t > 1.6 && t < 2.1) TV.catlak = Math.min(1, TV.catlak + dt * sp * 2);
      if (gecti(t0, t, 2.1)) {   // çatladı: kabuk şapkalı civciv çıkar
        TV.yum1 = 0; TV.yum1Aci = TV.yum1Hop = 0;
        SAPKALI.durum = 'yuva'; SAPKALI.x = TAVUK_X - 40; SAPKALI.y = TAVUK_Y - 6; SAPKALI.t = 0; SAPKALI.yon = -1; SAPKALI.agiz = 1;
        KABUK.var = true; KABUK.x = SAPKALI.x; KABUK.y = SAPKALI.y - 2;
        M.fx.pof(SAPKALI.x, SAPKALI.y - 12, 'tuy', 6); sfx('cik'); M.soyle('p_mt_civciv_cikti');
      }
      if (gecti(t0, t, 2.9)) {   // civciv aşağı hoplar, trene katılır
        if (typeof V16 !== 'undefined') V16.civciv = true;
        if (!ST.trenIndi) { SAPKALI.durum = 'binBekle'; binSiraT = Math.min(binSiraT, ST.zt); }
        else { SAPKALI.hedefX = TAVUK_X + 30; hopBasla(SAPKALI, 'in'); }
        KABUK.var = false;
      }
      if (t > 3.0 && t < 3.7) TV.kalk = Math.max(TV.kalk, Math.sin(Math.PI * (t - 3) / .7));
      if (gecti(t0, t, 3.2)) {   // yeni yumurta: tüy pufu
        TV.yum2.gor = true; TV.yum2.u = 0; TV.yum2.x = TAVUK_X - 40; TV.yum2.y = TAVUK_Y - 14; TV.yum2.a = 0;
        M.fx.tuy(TAVUK_X - 30, TAVUK_Y - 30, '#ffe3e3'); sfx('tok'); TV.gidakT = z;
      }
      if (t > 3.2 && t < 3.7) { const u = (t - 3.2) / .5; TV.yum2.x = lerp(TAVUK_X - 40, OLUK.x0, u); TV.yum2.y = yay(TAVUK_Y - 14, OLUK.y0 - YUMURTA_R, u, 10); }
      if (t >= 3.7 && t < DIZI_SN) {   // oluktan yuvarlanır (gittikçe hızlanır)
        const u = Math.pow((t - 3.7) / (DIZI_SN - 3.7), 1.6);
        const ox = TV.yum2.x; TV.yum2.x = lerp(OLUK.x0, OLUK.x1, u); TV.yum2.y = lerp(OLUK.y0, OLUK.y1, u) - YUMURTA_R - 1;
        TV.yum2.a += (TV.yum2.x - ox) / YUMURTA_R;
        if (z - TV.tikT > .3 / sp) { TV.tikT = z; sfx('tik'); }
      }
      if (gecti(t0, t, DIZI_SN)) {   // oluğun ucundan sepete yay çizer
        TV.yum2.gor = false; TV.faz = 'bitti';
        M.malzeme('yumurta', OLUK.x1 - 4, OLUK.y1 - 12);
        M.fx.pof(OLUK.x1, OLUK.y1 - 6, 'tuy', 4);
        es('tepki', 'ba', 'sasir', .9);
      }
    }
  }
  OLAY.on('mt16Sepet', e => {
    if (!e || e.tur !== 'yumurta' || ST.yumurtaSes) return;
    ST.yumurtaSes = true; es('tepki', 'ba', 'kahkaha', 1.6); M.soyle('p_mt_yumurta'); TV.mutlu = true;
  });
  function tavukDokun() {
    ST.sonEtk = ST.zt; dokunOlay('tavuk');
    if (TV.faz === 'bekle') { tavukBasla(false); return; }
    TV.gidakT = ST.zt; TV.sallanT = ST.zt; TV.kabarH = 1; sfx('gidak');
    M.fx.tuy(TAVUK_X + (Math.random() - .5) * 40, TAVUK_Y - 50, '#fff4ea');
  }

  // ══════════════ durak ══════════════
  function feza(cx) { return P.x >= cx; }
  M.durak({
    ad: 'kumes', x0: C0, x1: C1,
    kur() {
      if (typeof V16 !== 'undefined' && V16.malz.yumurta) { TV.faz = 'bitti'; TV.yum1 = 0; }
      if (M.bas > 156) {   // ?b16x ile atlandıysa civcivler kümeste
        ST.yem.sacildi = true; ST.trenIndi = M.bas > 186;
        for (const c of HEPSI) { c.durum = ST.trenIndi || c.sapka ? 'ev' : 'binBekle'; }
        if (!ST.trenIndi) binSiraT = 0; else SAPKALI.durum = V16 && V16.civciv ? 'ev' : 'yok';
      }
    },
    adim(dt) {
      ST.zt += dt;
      const icinde = P.x > C0 * T - ISIT_PAY && P.x < C1 * T + ISIT_PAY;
      if (icinde) isit();
      if (!icinde && !TREN.length) return;
      // civcivler ve tohumlar
      for (const c of HEPSI) if (c.durum !== 'ev' && c.durum !== 'yok' && c.durum !== 'sirt' && c.durum !== 'yuva') civAdim(c, dt);
      if (SAPKALI.durum === 'yuva') { SAPKALI.t += dt; SAPKALI.zip = SAPKALI.t > .4 && SAPKALI.t < .6 ? Math.sin((SAPKALI.t - .4) * 15) : 0; SAPKALI.kanat = SAPKALI.t > .3 ? .6 : 0; }
      for (const c of TREN) { c.t += dt; c.kanat = Math.max(0, c.kanat - dt); c.agiz = Math.max(0, c.agiz - dt * 5); }
      for (const s of TOHUM) {
        if (!s.var || s.yer) continue;
        s.vy += 900 * dt; s.x += s.vx * dt; s.y += s.vy * dt;
        if (s.y >= 718) { s.y = 718; s.yer = true; }
      }
      if (KABUK.var) { KABUK.x = SAPKALI.x; KABUK.y = SAPKALI.y; }
      ST.yem.sallan = Math.max(0, ST.yem.sallan - dt * 1.8);
      tavukAdim(dt);
      if (DURUM !== 'oyun') return;
      // Pırıl'ın cümleleri ve kendiliğinden olanlar
      if (!ST.yem.sacildi && feza(CIVCIV_SES_X) && !ST.ses.civciv) { ST.ses.civciv = true; M.soyle('p_mt_civciv'); }
      if (!ST.yem.sacildi && feza(YEM_OTO_X)) tohumSac(5);   // dokunmadan geçen çocuğa: bir avuç kendiliğinden dökülür
      if (TV.faz === 'bekle' && feza(TAVUK_SES_X) && !ST.ses.tavuk) { ST.ses.tavuk = true; M.soyle('p_mt_tavuk'); }
      if (!TV.selam && Math.abs(P.x - TAVUK_X) < 260) { TV.selam = true; TV.gidakT = ST.zt; TV.sallanT = ST.zt; sfx('gidak'); }
      const tunekte = P.ground && Math.abs(P.y - TAVUK_Y) < 3;
      if (tunekte && Math.abs(P.x - TAVUK_X) < TAVUK_ESIK) tavukBasla(false);
      if (TV.faz === 'bekle' && P.x > YEDEK_X) tavukBasla(true);   // yedek: kısaltılmış sıra ekranda
      if (tunekte && Math.abs(P.x - TAVUK_X) < SURTUN_ESIK && ST.zt - TV.surtT > SURTUN_ARA && TV.faz !== 'dizi') { TV.surtT = ST.zt; TV.kalpT = ST.zt - 1; ST.sonEtk = ST.zt; }
      if (ST.yumurtaSes && !ST.ses.tren && TREN.length >= 3 && feza(nx(182)) && ST.zt - ST.sonEtk > 2) { ST.ses.tren = true; M.soyle('p_mt_tren'); }
      if (!ST.ses.saman && feza(SAMAN_SES_X) && P.y <= CATI_Y + 1) { ST.ses.saman = true; M.soyle('p_mt_saman'); }
      if (!ST.trenIndi && TREN.length && window.ESLER16 && ESLER16.bi.x >= TREN_SON_X) treniIndir();
      if (!ST.trenIndi && TREN.length && P.x > nx(C1)) treniIndir();
      // saman balyalarına inişte saman pofu
      if (P.ground && !ST.sonYer && P.x > BALYA_X0 && P.x < BALYA_X1 && P.y < 700 && ST.zt - ST.balyaT > .3) { ST.balyaT = ST.zt; M.fx.pof(P.x, P.y - 2, 'saman', 7); sfx('pof', { n: 1 }); }
      ST.sonYer = P.ground;
      // çatıdaki rüzgârgülü: yanından geçince fırıl fırıl döner
      const R = ST.ruzgar;
      if (Math.abs(P.x - RUZGAR_X) < 46 && P.y <= CATI_Y + 1 && ST.zt - R.otoT > 3) { R.otoT = ST.zt; R.w += 12; sfx('vuu'); }
      R.w = lerp(R.w, .6, 1 - Math.exp(-dt * .9)); R.a += R.w * dt;
      // kümes kapısı: yaklaşınca aralanır, içerideki civcivler bakar
      const K = ST.kapi;
      if (Math.abs(P.x - KAPI_X) < KAPI_YAKIN && ST.zt - K.otoT > 6) { K.otoT = ST.zt; K.hedef = Math.max(K.hedef, .7); K.kapanT = ST.zt + 1.8; K.bakT = ST.zt; sfx('cik'); }
      if (ST.zt > K.kapanT) K.hedef = 0;
      K.ac = lerp(K.ac, K.hedef, 1 - Math.exp(-dt * 7));
      for (let i = 0; i < RAMPA_N; i++) ST.rampa[i] = Math.max(0, ST.rampa[i] - dt * 2.2);
      const S0 = ST.saman; S0.ezV += (-S0.ez * 160 - S0.ezV * 9) * dt; S0.ez += S0.ezV * dt;
      // 20 sn ilerleme yoksa: Pırıl yukarıyı hatırlatır, Babaanne tüneği gösterir (bir kez)
      if (TV.faz === 'bekle' && P.x > YARDIM_X0 && P.x < YEDEK_X) {
        if (ST.girisT < 0) ST.girisT = ST.zt;
        if (!ST.yardim && ST.zt - Math.max(ST.girisT, ST.sonEtk) > YARDIM_SN) { ST.yardim = true; M.soyle('p_mt_yardim1'); es('tepki', 'ba', 'isaret', 1.5); }
      }
    },
    cizArka(tm) {
      if (gor(OL_X0, OLUK.x0 + 20)) { const s = spr('oluk'); if (s) g.drawImage(s, OL_X0, OL_Y0, s.width / TUVAL_K, s.height / TUVAL_K); }
      if (gor(RAMPA_X0, CATI_X1)) {
        const r = spr('rampa'); if (r) g.drawImage(r, RAMPA_X0, RAMPA_Y0, r.width / TUVAL_K, r.height / TUVAL_K);
        for (let i = 0; i < RAMPA_N; i++) if (ST.rampa[i] > .02) {   // basılan basamak bir an parlar
          g.globalAlpha = ST.rampa[i] * .7; g.fillStyle = '#fff6c8'; g.fillRect(RAMPA_X0 + i * T + 2, 720 - RAMPA_ADIM * (i + 1) - 3, T - 4, 6);
        }
        g.globalAlpha = 1;
        const e = spr('ev'); if (e) g.drawImage(e, EV_X0, EV_Y0, e.width / TUVAL_K, e.height / TUVAL_K);
      }
      if (gor(KL_X0, KL_X0 + 180)) kulubeCiz(tm);
    },
    ciz(tm) {
      if (gor(YEM_X - 60, YEM_X + 260)) { yemCiz(); tohumCiz(); }
      if (gor(TAVUK_X - 80, TAVUK_X + 80)) {
        const o = TAV_O;
        o.kabar = TV.kabarH; o.kalk = TV.kalk; o.sallan = Math.max(0, 1 - (ST.zt - TV.sallanT) * 1.2); o.uzan = TV.uzan; o.gidak = TV.gidak;
        o.yum1 = TV.yum1; o.yum1Aci = TV.yum1Aci; o.yum1Hop = TV.yum1Hop; o.catlak = TV.catlak; o.mutlu = TV.mutlu && ST.zt % 6 < 1.4;
        tavukCiz(g, TAVUK_X, TAVUK_Y, tm, o);
        if (TV.yum2.gor) { yumurtaCiz(g, TV.yum2.x, TV.yum2.y, TV.yum2.a, 0, 1); }
      }
      if (gor(RUZGAR_X - 40, RUZGAR_X + 40)) ruzgarCiz();
      if (gor(SAMAN_X - 130, SAMAN_X + 130)) {
        const s = spr('saman'), ez = clamp(ST.saman.ez * .3, -.15, .3);   // inişte ezilip yaylanır
        if (s) { const w = s.width / TUVAL_K, h = s.height / TUVAL_K; g.drawImage(s, SY_X0 - w * ez * .25, SY_Y0 + h * ez, w * (1 + ez * .5), h * (1 - ez)); }
      }
      // yerdeki ve uçan civcivler
      for (const c of HEPSI) {
        if (c.durum === 'ev' || c.durum === 'yok' || c.durum === 'sirt' || !gor(c.x - 20, c.x + 20)) continue;
        const o = CIV_O; o.yon = c.yon; o.sapka = c.sapka; o.kanat = c.kanat; o.gaga = c.gaga; o.zipla = c.zip; o.agiz = c.agiz;
        o.goz = ((tm + c.i * .9) % 3.1) < .12 ? 0 : 1;
        civciv16Ciz(g, c.x, c.y, 1, tm, o);
      }
      if (KABUK.var) yumurtaAltCiz(KABUK.x, KABUK.y + 2);   // yumurtadan yeni çıkan civcivin ayaklarındaki kabuk
    },
    cizOn() {
      // saman yığınında duran Feza'nın ayaklarının önüne birkaç saman çöpü (içine gömülmüş gibi)
      if (P.ground && Math.abs(P.y - (720 - SAMAN_H)) < 2 && Math.abs(P.x - SAMAN_X) < SAMAN_W / 2) {
        g.strokeStyle = '#f1cf72'; g.lineWidth = 2; g.lineCap = 'round'; g.beginPath();
        for (let i = -3; i <= 3; i++) { const sx = P.x + i * 5; g.moveTo(sx, 703); g.lineTo(sx + (i % 2 ? 3 : -3), 694 - Math.abs(i)); }
        g.stroke();
      }
    },
    dokun(x, y) {
      // hepsi tepki verir ve false döner (Feza yürümeye devam eder)
      if (Math.abs(x - YEM_X) < 36 && y > 640 && y < 724) { tohumSac(ST.yem.sacildi ? 3 : 6); ST.sonEtk = ST.zt; dokunOlay('yem'); return false; }
      if (Math.abs(x - TAVUK_X) < 58 && y > TAVUK_Y - 100 && y < TAVUK_Y + 16) { tavukDokun(); return false; }
      if (Math.abs(x - RUZGAR_X) < 34 && y > RUZGAR_TEPE - 30 && y < CATI_Y) { ST.ruzgar.w += 16; sfx('vuu'); dokunOlay('ruzgar'); return false; }
      if (Math.abs(x - KAPI_X) < 50 && y > 600 && y < 724) { ST.kapi.hedef = 1; ST.kapi.kapanT = ST.zt + 2.2; ST.kapi.bakT = ST.zt; sfx('cik'); dokunOlay('kapi'); return false; }
      for (const c of HEPSI) {   // yerdeki civcive dokununca hoplar, cik der
        if ((c.durum === 'bekle' || c.durum === 'gagala' || c.durum === 'cirp' || c.durum === 'binBekle') && Math.abs(x - c.x) < 18 && Math.abs(y - (c.y - 12)) < 20) {
          c.zip = 1; c.kanat = 1; c.agiz = 1; sfx('cik'); dokunOlay('civciv'); return false;
        }
      }
      if (TREN.length && window.ESLER16) {   // Bilbo'nun sırtındaki civcivler
        const p = sirtNokta(0, 1);
        if (Math.abs(x - p.x) < 34 && y > p.y - 30 && y < p.y + 8) { for (const c of TREN) { c.kanat = 1; c.agiz = 1; } sfx('cik'); dokunOlay('civciv'); return false; }
      }
      if (Math.abs(x - SAMAN_X) < SAMAN_W / 2 && y > 670 && y < 724) { M.fx.pof(x, 700, 'saman', 6); ST.saman.ezV = 5; sfx('pof'); return false; }
      if (x > RAMPA_X0 && x < RAMPA_X0 + RAMPA_N * T && y > 590 && y < 724) { const i = Math.floor((x - RAMPA_X0) / T); nota(i); ST.rampa[i] = 1; return false; }
      return false;
    },
    hedef() {
      const yumurta = typeof V16 !== 'undefined' && V16.malz.yumurta;
      for (const c of HEDEF_C) {
        if (c === 176 && (yumurta || TV.faz !== 'bekle')) continue;
        const hx = nx(c); if (hx >= P.x - 60) { HEDEF.x = hx; HEDEF.y = yuzey(c); return HEDEF; }
      }
      return null;
    },
    mesgul() { return TV.faz === 'dizi' || (ST.zt - ST.sonEtk < MESGUL_SN && P.x > C0 * T && P.x < C1 * T); }
  });

  // ══════════════ çizim parçaları ══════════════
  function yemCiz() {
    const s = spr('yem'); if (!s) return;
    const a = Math.sin(ST.zt * 22) * ST.yem.sallan * .12 - .06;
    g.save(); g.translate(YEM_X, 720); g.rotate(a); g.drawImage(s, -32, -74, 64, 76); g.restore();
  }
  function tohumCiz() {
    g.fillStyle = '#f0c84a';
    for (const s of TOHUM) {
      if (!s.var || s.a <= 0) continue;
      g.globalAlpha = s.a; g.beginPath(); g.ellipse(s.x, s.y, 2.2, 1.4, s.x * .1, 0, TAU); g.fill();
    }
    g.globalAlpha = 1;
  }
  function yumurtaAltCiz(x, y) {   // çatlayan kabuğun alt yarısı (civcivin ayaklarında)
    g.fillStyle = TAV_R.yumurta; g.strokeStyle = KONTUR; g.lineWidth = 1.6;
    g.beginPath(); g.moveTo(x - 8, y - 7); g.lineTo(x - 5, y - 4); g.lineTo(x - 2, y - 7); g.lineTo(x + 1, y - 4); g.lineTo(x + 4, y - 7); g.lineTo(x + 8, y - 5);
    g.quadraticCurveTo(x + 8, y + 3, x, y + 3); g.quadraticCurveTo(x - 8, y + 3, x - 8, y - 7); g.fill(); g.stroke();
  }
  function ruzgarCiz() {   // horoz rüzgârgülü: direk, yön oku, düz saç horoz (dikey eksende döner)
    const R = ST.ruzgar, x = RUZGAR_X, sx = Math.cos(R.a);
    g.strokeStyle = KONTUR; g.lineWidth = 3; g.beginPath(); g.moveTo(x, CATI_Y); g.lineTo(x, RUZGAR_TEPE + 6); g.stroke();
    g.strokeStyle = '#8c7a6a'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, CATI_Y - 2); g.lineTo(x, RUZGAR_TEPE + 6); g.stroke();
    g.fillStyle = '#e0a63a'; g.beginPath(); g.arc(x, RUZGAR_TEPE + 4, 3.5, 0, TAU); g.fill();
    g.save(); g.translate(x, RUZGAR_TEPE); g.scale(sx >= 0 ? Math.max(.12, sx) : Math.min(-.12, sx), 1);
    g.fillStyle = '#d6a23f'; g.strokeStyle = KONTUR; g.lineWidth = 2;
    g.beginPath(); g.moveTo(-30, 6); g.lineTo(26, 6); g.lineTo(26, 3); g.lineTo(34, 7.5); g.lineTo(26, 12); g.lineTo(26, 9); g.lineTo(-30, 9); g.closePath(); g.fill(); g.stroke();   // ok
    g.beginPath();   // horoz silueti
    g.moveTo(-16, 4); g.quadraticCurveTo(-26, -6, -22, -20); g.quadraticCurveTo(-16, -12, -12, -14); g.quadraticCurveTo(-4, -8, 6, -12);
    g.quadraticCurveTo(8, -24, 14, -26); g.lineTo(16, -31); g.lineTo(19, -27); g.lineTo(23, -29); g.lineTo(22, -24); g.lineTo(27, -21); g.lineTo(21, -19);
    g.quadraticCurveTo(20, -8, 12, -2); g.quadraticCurveTo(4, 5, -16, 4); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#f3cf72'; g.beginPath(); g.arc(17, -22, 1.8, 0, TAU); g.fill();
    g.restore();
  }
  function kulubeCiz(tm) {
    const k = spr('kulube'), kp = spr('kapi'); if (!k || !kp) return;
    // kapının ardındaki karanlıkta: içeri giren civcivler arada bir bakar
    let evde = false; for (const c of HEPSI) if (c.durum === 'ev') evde = true;
    g.drawImage(k, KL_X0, KL_Y0, k.width / TUVAL_K, k.height / TUVAL_K);
    const K = ST.kapi;
    if (K.ac > .25 && evde) {
      const o = CIV_O; o.yon = -1; o.sapka = SAPKALI.durum === 'ev' && (tm % 4) < 2; o.kanat = .3; o.gaga = 0; o.zipla = 0; o.agiz = 0; o.goz = 1;
      civciv16Ciz(g, KAPI_X - 6, 720 + (1 - K.ac) * 12, .9, tm, o);
    }
    const sx = Math.cos(K.ac * 1.35);   // kanat menteşesi çevresinde açılır
    g.save(); g.translate(KAPI_X - 28, 720 - 70); g.scale(Math.max(.1, sx), 1); g.drawImage(kp, 0, -2, 58, 72); g.restore();
  }

  // ══════════════ süsler: Bilbo'nun sırtındaki civcivler, Feza'nın başındaki saman ══════════════
  es('susCiz', 'civciv', (c, x, y, yon, tm, n) => {
    const say = Math.min(TREN.length, Number.isFinite(n) ? n : TREN.length);
    for (let j = 0; j < say; j++) {
      const civ = TREN[j], p = sirtNokta(j, say), o = CIV_O;
      o.yon = yon < 0 ? -1 : 1; o.sapka = civ.sapka; o.kanat = civ.kanat; o.gaga = 0; o.agiz = civ.agiz;
      o.zipla = Math.max(0, Math.sin(tm * 7 + j * 1.7)) * .25; o.goz = ((tm + j) % 2.9) < .12 ? 0 : 1;
      civciv16Ciz(c, p.x, p.y, .82, tm, o);
    }
  });
  es('susCiz', 'saman', (c, x, y, yon, tm) => {
    c.save(); c.translate(x, y + 4); c.lineCap = 'round';
    const renk = ['#f1cf72', '#e2b04f', '#fff0b8', '#f1cf72', '#d9a94a'];
    for (let i = 0; i < 5; i++) {
      const a = -1.2 + i * .55 + Math.sin(tm * 3 + i) * .08, l = 9 + (i % 2) * 4;
      c.strokeStyle = renk[i]; c.lineWidth = 2;
      c.beginPath(); c.moveTo(-6 + i * 3, 0); c.lineTo(-6 + i * 3 + Math.cos(a) * l, -Math.abs(Math.sin(a)) * l - 2); c.stroke();
    }
    c.restore();
  });
})();
