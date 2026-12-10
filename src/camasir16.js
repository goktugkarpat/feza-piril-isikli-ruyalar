/* camasir16.js — Babaannemin Mutfağı (Bölüm 16), Z3 Çamaşır balkonu (c222–320, x 8880–12800). Sahibi: b16-kumes. Sözleşme: src/BOLUM16.md §4.5, §5 Z3.
   Akış (≈ 50 sn, hiçbir şey yolu kapatmaz):
   1. Taş basamak ve balkon: ahşap korkuluk (c234–244), dokununca ya da yanından geçince yaprak döken sardunyalar, tık tık zıplayan
      mandal kutusu. İpte bekleyen üç "araç" uzaktan görünür: Babaanne'nin yastık kılıfı, Feza'nın büyük çizgili çorabı, Bilbo'nun küçük
      mavi çorabı.
   2. Çorap teleferik (P.ucus 'k16Corap', ≈ 12 sn): Feza x 9900–10320 arasına girince (her yükseklikte; atlanamaz) Bilbo önden kendi
      çorabına zıplar, Babaanne yastık kılıfına adım atar (en çok 1,5 sn beklenir), Feza çorap salıncağa oturur. Sıra ipte de
      Babaanne (Feza−110) → Feza → Bilbo (Feza+100). Yol iki sırıktan sarkarak iner; her dokunuşta çorap 30 birim hoplar (Feza kıkırdar),
      10 mandal geçerken Babaanne'nin ezgisini çalar, üç sabun köpüğü dokununca ya da kafa değince "pıt" diye patlar, ipteki iki örgü
      patik (c262, c284) düşüp Feza'nın ayağına geçer. Bitiş: üçü sırayla çamaşır sepetine gömülür (Bilbo başında çorapla çıkar,
      Feza havlu pofuyla hoplar, Babaanne'nin kılıfı paraşüt gibi süzülüp iner), Feza c307'de yere iner.
   3. Köpük leğeni (c309) ve köpük balonları: 1,6 sn'de bir leğenden bir balon yükselir (cisim, 'ustten' w56 h8; 45 birim/sn, en çok
      üstü 430'a). Leğende duran Feza'yı yukarı taşır; tepede 1,2 sn durup "pıt" diye patlar. Pencere pervazına (raf 311–317, s11)
      geçilir; pervazdaki serçe cıvıldar ve tüy bırakır. Üstünde Feza yokken balona dokununca gökkuşağı damlası ve nota.
   4. Kiler kapısı (c318–320) DEV'de; kapının yanındaki nane saksısı dokununca ya da geçerken hışırdar.
   Geometri: zemin(226,229,17) 'tas', zemin(230,254,16) 'balkon', zemin(255,257,17) 'tas', raf(311,317,11) 'pervaz' (çizimleri DEV'de).
   Cisimler: k16Legen (c309, w120 h60), k16Balon ×3 (sabit havuz, R8). Çamaşır sepeti (c301–305) yalnız çizimdir.
   Patik: feza.js'e dokunmadan fzShoe(x, ax, ay, rot, far) sarılır (yelek15 kalıbı); patik sayısına göre yakın/uzak ayağa pofuduk
   örgü patik çizilir (yalnız B16, DURUM 'oyun'). ?b16x > 300 ile V16.patik dolu gelirse iki ayakta da vardır.
   SES16: p_mt_corap = "Çoraplar teleferik olmuş! Büyük çoraba bin."
   SES16: p_mt_corap_kay = "Ekrana dokun, çorap hoplasın!"
   SES16: p_mt_patik = "Babaanne sana patik örmüş! Ayağına geçti."
   SES16: p_mt_kopuk = "Köpük balonlarına bin, yukarı çıkalım!"
   SES16: p_mt_serce = "Serçe sana bir tüy bıraktı!"   (yeni öneri) */
'use strict';
(function () {
  if (typeof BOLUM_NO === 'undefined' || BOLUM_NO !== 16 || !window.MUTFAK16) return;
  const M = MUTFAK16, TAU = Math.PI * 2;

  // ══════════════ sabitler ══════════════
  const C0 = 222, C1 = 320;
  const BIN_X0 = 9900, BIN_X1 = 10320, YENIDEN_X = 9880;              // biniş tetiği; bittikten sonra ancak bunun soluna gidince yeniden kurulur
  const YOL = [[249, 640], [255, 560], [265, 590], [275, 565], [285, 600], [296, 650], [301, 655], [306, 655]];   // Feza'nın oturma çizgisi hY(c)
  const IP_OFS = 48, IP_X0 = nx(245), IP_X1 = nx(306) - 8;             // ip oturma çizgisinin 48 üstünde; balkon direğinden sepet direğine
  const UST_IP = [[nx(244), 352], [nx(275), 346], [nx(306) - 8, 352]], UST_SARK = 20;   // üst ip (havlular) ve sarkması
  const HIZ = 220, HIZ_FARK = 20, BIN_SN_EN_COK = 1.5, HOP_V = 340, HOP_G = 1900;
  const BA_ARA = 110, BI_ARA = 100, BA_ASKI = 90, BI_ASKI = 16, KILIF_BOY = 58;   // ipte sıra ve askı boyları
  const BA_YURU = 240, BA_ADIM = 64, DONUS_SN = .45;
  const MANDAL_C0 = 256, MANDAL_N = 10, MANDAL_ARA = 4, PATIK_C = [262, 284];
  const KOPUK_YOL = [[259, 468], [279, 486], [291, 518]], KOPUK_R = 13, KOPUK_DOGUS = 8;
  const SON_X = 12090, BI_DUS_X = 12030, SEPET_X = 12140, SEPET_W = 150, SEPET_UST = 656, CIKIS_X = nx(307), BI_CIKIS_X = 12432, BA_IN_X = 11985;
  const DIREKLER = [[nx(245), 640, 586, false], [nx(255), 680, 508, false], [nx(275), 720, 340, true], [nx(306) - 8, 720, 344, true]];
  const KORKULUK_X0 = 234 * T, KORKULUK_X1 = 245 * T, KORKULUK_UST = 586, SARDUNYA_X = [nx(236), nx(240)], MKUTU_X = nx(243);
  const LEGEN_X = nx(309), LEGEN_W = 120, LEGEN_H = 60, LEGEN_UST = 720 - LEGEN_H;
  const BALON_N = 3, BALON_W = 56, BALON_H = 8, BALON_ARA = 1.6, BALON_HIZ = 45, BALON_ALT = 676, BALON_UST = 430, BALON_BEKLE = 1.2, BALON_R = 28;
  const BALON_X = 311 * T - BALON_W / 2 - 4;                             // sağ kenarı pervazın 4 birim solunda (R4)
  const SERCE_X = nx(314), PERVAZ_Y = 440, NANE_X = nx(317) - 6, TAS_X0 = 226 * T, TAS_X1 = 232 * T;
  const KONTUR = '#5a3d34', UST_KENAR = '#fff3d6', TUVAL_K = 2, ISIT_PAY = 1800, CIZ_PAY = 400, MESGUL_SN = 6;
  const IP_RENK = '#f6efe2', IP_GOLGE = '#8c7a6a';
  const CORAP_R = ['#ff8fab', '#fff3e4', '#8ed1c6', '#fff3e4', '#ffd36e', '#fff3e4'];   // büyük çorabın çizgileri
  const MANDAL_R = ['#e8574b', '#f2b33d', '#5aa9e6', '#6cc48b', '#c38be0'];

  // ══════════════ yardımcılar ══════════════
  function hata(ad, e) { if (typeof omHataBildir === 'function') omHataBildir('camasir16.' + ad, e); }
  function sfx(ad, o) { const z = window.MZ16; if (z && typeof z.sfx === 'function') { try { z.sfx(ad, o); } catch (e) { hata('sfx', e); } } }
  function nota(i) { const z = window.MZ16; if (z && typeof z.nota === 'function') { try { z.nota(i); } catch (e) { hata('nota', e); } } }
  function es(ad, a, b, c, d) { const e = window.ESLER16; if (e && typeof e[ad] === 'function') { try { return e[ad](a, b, c, d); } catch (err) { hata('esler.' + ad, err); } } return undefined; }
  const gor = (x0, x1) => x1 > cam.x - CIZ_PAY && x0 < cam.x + VW + CIZ_PAY;
  const yay = (a, b, u, h) => lerp(a, b, u) - Math.sin(Math.PI * u) * h;
  const dunya = () => g.setTransform(S, 0, 0, S, -cam.x * S, -cam.y * S);

  // Oturma çizgisi tablosu (10 birimde bir; yükleme anında bir kez): düğümler arası yumuşak geçiş
  const YT_X0 = 9700, YT_ADIM = 10, YT_N = Math.ceil((12400 - YT_X0) / YT_ADIM) + 1, YT = new Float32Array(YT_N);
  for (let i = 0; i < YT_N; i++) {
    const x = YT_X0 + i * YT_ADIM; let y = YOL[0][1];
    for (let k = 1; k < YOL.length; k++) {
      const xa = nx(YOL[k - 1][0]), xb = nx(YOL[k][0]);
      if (x >= xa && x <= xb) { y = lerp(YOL[k - 1][1], YOL[k][1], smooth((x - xa) / (xb - xa))); break; }
      if (x > xb) y = YOL[k][1];
    }
    YT[i] = y;
  }
  function hY(x) { const f = clamp((x - YT_X0) / YT_ADIM, 0, YT_N - 1.001), i = Math.floor(f); return lerp(YT[i], YT[i + 1], f - i); }
  function egim(x) { return (hY(x + 10) - hY(x - 10)) / 20; }
  const ipY = x => hY(x) - IP_OFS;
  function ustIpY(x) {
    const k = x < UST_IP[1][0] ? 0 : 1, a = UST_IP[k], b = UST_IP[k + 1], u = clamp((x - a[0]) / (b[0] - a[0]), 0, 1);
    return lerp(a[1], b[1], u) + UST_SARK * 4 * u * (1 - u);
  }

  // ══════════════ önbellek tuvalleri ══════════════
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
  function resim(ad, x, y) { const s = spr(ad); if (s) g.drawImage(s, x, y, s.width / TUVAL_K, s.height / TUVAL_K); }

  // korkuluk: ahşap küpeşte, tornalı parmaklıklar (basılamaz: krem kenarı yok, biraz soluk). Köşe (KORKULUK_X0 − 4, 578)
  YAP.korkuluk = () => tuval(KORKULUK_X1 - KORKULUK_X0 + 8, 64, x => {
    const w = KORKULUK_X1 - KORKULUK_X0 + 8;
    x.globalAlpha = .93; x.strokeStyle = KONTUR; x.lineWidth = 2;
    for (let px = 14; px < w - 6; px += 16) {
      x.fillStyle = '#d7a26f'; x.beginPath(); x.moveTo(px - 2.5, 17); x.quadraticCurveTo(px - 5.5, 34, px - 2.5, 52); x.lineTo(px + 2.5, 52); x.quadraticCurveTo(px + 5.5, 34, px + 2.5, 17); x.closePath(); x.fill(); x.stroke();
    }
    for (let px = 2; px < w; px += 110) { x.fillStyle = '#b07a4f'; x.fillRect(px, 10, 10, 54); x.strokeRect(px, 10, 10, 54); }
    x.fillStyle = '#c98f5c'; x.beginPath(); x.roundRect(0, 6, w, 11, 4); x.fill(); x.stroke();
    x.fillStyle = '#e3ae7c'; x.fillRect(3, 8, w - 6, 3);
    x.fillStyle = '#b07a4f'; x.fillRect(0, 50, w, 6); x.strokeRect(0, 50, w, 6);
  });
  // sardunya saksısı (terakota saksı, yeşil yapraklar, kırmızı çiçek topları). Alt orta (0,0) → tuvalde (24, 58)
  YAP.sardunya = () => tuval(48, 60, x => {
    x.strokeStyle = KONTUR; x.lineWidth = 2;
    for (const [lx, ly, r] of [[-12, -26, 9], [11, -27, 9], [0, -31, 10], [-6, -22, 8], [8, -21, 8]]) { x.fillStyle = '#6fae55'; x.beginPath(); x.arc(24 + lx, 58 + ly, r, 0, TAU); x.fill(); x.stroke(); }
    x.strokeStyle = '#4e8a3d'; x.lineWidth = 1.2; for (const [lx, ly] of [[-12, -26], [11, -27], [0, -31]]) { x.beginPath(); x.arc(24 + lx, 58 + ly, 4.5, 0, TAU); x.stroke(); }
    x.strokeStyle = KONTUR; x.lineWidth = 1.6;
    for (const [fx, fy] of [[-8, -44], [7, -47], [0, -52]]) {
      for (let k = 0; k < 5; k++) { const a = k * TAU / 5; x.fillStyle = k % 2 ? '#ff6b6b' : '#e84a5f'; x.beginPath(); x.arc(24 + fx + Math.cos(a) * 3.6, 58 + fy + Math.sin(a) * 3.6, 3.4, 0, TAU); x.fill(); x.stroke(); }
      x.fillStyle = '#ffd36e'; x.beginPath(); x.arc(24 + fx, 58 + fy, 1.6, 0, TAU); x.fill();
    }
    x.fillStyle = '#d9774f'; x.strokeStyle = KONTUR; x.lineWidth = 2.2;
    x.beginPath(); x.moveTo(13, 40); x.lineTo(35, 40); x.lineTo(32, 58); x.lineTo(16, 58); x.closePath(); x.fill(); x.stroke();
    x.fillStyle = '#e8916b'; x.beginPath(); x.roundRect(11, 37, 26, 6, 2); x.fill(); x.stroke();
  });
  // çamaşır sepeti: arka (içi ve arka kenar) ve ön (hasır duvar, taşan çamaşırlar). Köşe (SEPET_X − SEPET_W/2 − 6, SEPET_UST − 34)
  const SP_X0 = SEPET_X - SEPET_W / 2 - 6, SP_Y0 = SEPET_UST - 34;
  YAP.sepetArka = () => tuval(SEPET_W + 12, 104, x => {
    const ox = 6, oy = 34;
    x.fillStyle = '#a3774c'; x.strokeStyle = KONTUR; x.lineWidth = 2.4;
    x.beginPath(); x.ellipse(ox + SEPET_W / 2, oy, SEPET_W / 2, 11, 0, Math.PI, TAU); x.fill(); x.stroke();
    x.fillStyle = '#6e4f37'; x.beginPath(); x.ellipse(ox + SEPET_W / 2, oy + 1, SEPET_W / 2 - 5, 8, 0, 0, TAU); x.fill();
    for (const [cx, cy, r, renk] of [[30, -6, 15, '#9fd3c7'], [70, -12, 17, '#ffd1dc'], [112, -6, 15, '#ffe9a8']]) { x.fillStyle = renk; x.strokeStyle = KONTUR; x.lineWidth = 2; x.beginPath(); x.ellipse(ox + cx, oy + cy + 8, r, 10, 0, Math.PI, TAU); x.fill(); x.stroke(); }
  });
  YAP.sepetOn = () => tuval(SEPET_W + 12, 104, x => {
    const ox = 6, oy = 34, w = SEPET_W;
    x.fillStyle = '#d9a764'; x.strokeStyle = KONTUR; x.lineWidth = 2.6;
    x.beginPath(); x.moveTo(ox, oy); x.lineTo(ox + 8, oy + 66); x.quadraticCurveTo(ox + w / 2, oy + 72, ox + w - 8, oy + 66); x.lineTo(ox + w, oy);
    x.ellipse(ox + w / 2, oy, w / 2, 11, 0, 0, Math.PI); x.closePath(); x.fill(); x.stroke();
    x.strokeStyle = '#b9864a'; x.lineWidth = 1.6;   // hasır örgüsü
    for (let r = 0; r < 5; r++) for (let c = 0; c < 9; c++) { const px = ox + 14 + c * 15 + (r % 2) * 7, py = oy + 16 + r * 11; x.beginPath(); x.moveTo(px - 5, py - 3); x.quadraticCurveTo(px, py + 2, px + 5, py - 3); x.stroke(); }
    x.fillStyle = '#c4904f'; x.strokeStyle = KONTUR; x.lineWidth = 2.2; x.beginPath(); x.ellipse(ox + w / 2, oy + 3, w / 2 + 2, 7, 0, 0, Math.PI); x.lineTo(ox - 2, oy + 3); x.fill(); x.stroke();
    x.fillStyle = '#9fd3c7'; x.beginPath(); x.moveTo(ox + 20, oy + 4); x.quadraticCurveTo(ox + 14, oy + 22, ox + 22, oy + 30); x.lineTo(ox + 34, oy + 28); x.quadraticCurveTo(ox + 30, oy + 16, ox + 36, oy + 5); x.fill(); x.stroke();   // taşan havlu
    x.fillStyle = '#ffd1dc'; x.beginPath(); x.ellipse(ox + w - 30, oy + 18, 7, 13, .3, 0, TAU); x.fill(); x.stroke();   // taşan çorap
    x.fillStyle = '#fff3d6'; x.globalAlpha = .6; x.beginPath(); x.ellipse(ox + 36, oy + 40, 4, 14, .1, 0, TAU); x.fill();
  });
  // köpük leğeni: mavi emaye, beyaz kenar (basılabilir: krem üst kenar). Köşe (LEGEN_X − 66, LEGEN_UST − 4)
  YAP.legen = () => tuval(LEGEN_W + 12, LEGEN_H + 6, x => {
    const ox = 6, oy = 4, w = LEGEN_W;
    x.fillStyle = '#7fb2e0'; x.strokeStyle = KONTUR; x.lineWidth = 2.6;
    x.beginPath(); x.moveTo(ox, oy + 6); x.lineTo(ox + 14, oy + LEGEN_H); x.lineTo(ox + w - 14, oy + LEGEN_H); x.lineTo(ox + w, oy + 6); x.closePath(); x.fill(); x.stroke();
    x.fillStyle = '#6198cb'; x.fillRect(ox + 16, oy + LEGEN_H - 10, w - 32, 8);
    x.fillStyle = '#ffffff'; x.globalAlpha = .7; x.beginPath(); x.ellipse(ox + 26, oy + 30, 4, 14, -.25, 0, TAU); x.fill(); x.globalAlpha = 1;
    x.fillStyle = '#f7f7f2'; x.strokeStyle = KONTUR; x.lineWidth = 2.4; x.beginPath(); x.roundRect(ox - 3, oy, w + 6, 9, 4); x.fill(); x.stroke();
    x.fillStyle = UST_KENAR; x.fillRect(ox - 1, oy + 1, w + 2, 3.5);
    for (const [cx, r] of [[30, 6], [60, 7], [90, 6]]) { x.fillStyle = '#ffd36e'; x.beginPath(); x.arc(ox + cx, oy + 34, r, 0, TAU); x.fill(); x.fillStyle = '#ffffff'; x.beginPath(); x.arc(ox + cx, oy + 34, r * .4, 0, TAU); x.fill(); }   // emaye çiçekleri
  });
  // sabun köpüğü (yarı saydam, gökkuşağı kenarlı). Merkez → tuvalde (32, 32), yarıçap 28
  YAP.kopuk = () => tuval(64, 64, x => {
    x.fillStyle = 'rgba(230,245,255,.28)'; x.beginPath(); x.arc(32, 32, 28, 0, TAU); x.fill();
    x.lineWidth = 2.4;
    for (const [a0, a1, renk] of [[.2, 1.4, '#ffb3d1'], [1.4, 2.7, '#b5e3ff'], [2.7, 4.0, '#c9f2c7'], [4.0, 5.2, '#ffe9a8'], [5.2, 6.5, '#e0c8ff']]) { x.strokeStyle = renk; x.beginPath(); x.arc(32, 32, 27, a0, a1); x.stroke(); }
    x.strokeStyle = 'rgba(255,255,255,.85)'; x.lineWidth = 1.2; x.beginPath(); x.arc(32, 32, 28.5, 0, TAU); x.stroke();
    x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(22, 20, 6, 3.6, -.6, 0, TAU); x.fill();
    x.globalAlpha = .6; x.beginPath(); x.arc(42, 44, 2.6, 0, TAU); x.fill();
  });
  // üst ipteki çamaşırlar (her biri kendi tuvali; dalgalanırken satır satır kaydırılır)
  const ESYA = [   // [sütun, en, boy, tür, ana renk, ikinci renk]
    [247.6, 26, 36, 'corap', '#ffb3c7', '#ffffff'], [251.2, 60, 56, 'havlu', '#7fb7e6', '#ffffff'], [256.4, 34, 40, 'onluk', '#ffe08a', '#ff9aa8'],
    [261.0, 88, 74, 'carsaf', '#fff6e6', '#ff9fb2'], [266.6, 56, 70, 'havlu', '#8ed1b6', '#fff3e4'], [271.4, 24, 36, 'corap', '#e8665b', '#fff3e4'],
    [279.0, 56, 58, 'havlu', '#c9a8ef', '#ffffff'], [284.6, 94, 76, 'carsaf', '#d6ecff', '#ffd36e'], [290.4, 60, 72, 'havlu', '#ff9f8a', '#fff3e4'],
    [295.8, 46, 58, 'onluk', '#9fd3c7', '#ffffff'], [300.6, 30, 40, 'corap', '#ffd36e', '#7fb7e6']
  ].map(([c, w, h, tur, a, b], i) => ({ x: c * T, w, h, tur, a, b, faz: i * 1.37, ad: 'esya' + i }));
  for (const e of ESYA) YAP[e.ad] = () => tuval(e.w + 4, e.h + 4, x => esyaCiz(x, e));
  function esyaCiz(x, e) {
    const w = e.w, h = e.h, ox = 2, oy = 2;
    x.fillStyle = e.a; x.strokeStyle = KONTUR; x.lineWidth = 2;
    if (e.tur === 'corap') {   // iki küçük çorap
      for (let k = 0; k < 2; k++) { const cx = ox + 5 + k * (w / 2); x.beginPath(); x.moveTo(cx, oy); x.lineTo(cx, oy + h - 9); x.quadraticCurveTo(cx, oy + h, cx + 8, oy + h - 1); x.quadraticCurveTo(cx + 13, oy + h - 3, cx + 9, oy + h - 9); x.lineTo(cx + 8, oy); x.closePath(); x.fill(); x.stroke();
        x.fillStyle = e.b; x.fillRect(cx + 1, oy + 1, 6, 5); x.fillStyle = e.a; }
    } else if (e.tur === 'onluk') {   // bebek önlüğü
      x.beginPath(); x.moveTo(ox + 4, oy); x.lineTo(ox + w - 4, oy); x.quadraticCurveTo(ox + w, oy + h * .6, ox + w / 2, oy + h); x.quadraticCurveTo(ox, oy + h * .6, ox + 4, oy); x.fill(); x.stroke();
      x.fillStyle = e.b; x.beginPath(); x.moveTo(ox + w / 2, oy + h * .62); x.bezierCurveTo(ox + w / 2 - 9, oy + h * .45, ox + w / 2 - 4, oy + h * .3, ox + w / 2, oy + h * .4); x.bezierCurveTo(ox + w / 2 + 4, oy + h * .3, ox + w / 2 + 9, oy + h * .45, ox + w / 2, oy + h * .62); x.fill();
    } else {   // havlu / çarşaf (dalgalı alt kenar, şerit ya da benek)
      x.beginPath(); x.moveTo(ox, oy); x.lineTo(ox + w, oy); x.lineTo(ox + w, oy + h - 4);
      for (let px = ox + w; px > ox; px -= 12) x.quadraticCurveTo(px - 6, oy + h + 2, px - 12, oy + h - 4);
      x.closePath(); x.fill(); x.stroke();
      x.fillStyle = e.b;
      if (e.tur === 'havlu') { x.fillRect(ox + 1, oy + h - 16, w - 2, 5); x.fillRect(ox + 1, oy + h - 24, w - 2, 2.5); }
      else for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) { x.beginPath(); x.arc(ox + 10 + c * (w - 20) / 4 + (r % 2) * 5, oy + 12 + r * (h - 20) / 3, 3, 0, TAU); x.fill(); }
      x.fillStyle = '#ffffff'; x.globalAlpha = .35; x.fillRect(ox + 3, oy + 2, 4, h - 10); x.globalAlpha = 1;
    }
  }

  // ══════════════ örgü patik (feza.js fzShoe yerel biriminde: ≈ 7,6 birim uzun; ipte ve uçarken büyütülür) ══════════════
  function patikYol(x, far) {
    x.fillStyle = far ? '#d98aa8' : '#f3a6c0';
    x.beginPath(); x.moveTo(-2.7, 2.2); x.lineTo(-2.9, -.6); x.quadraticCurveTo(-2.8, -1.9, -1.2, -1.8); x.lineTo(.9, -1.3);
    x.quadraticCurveTo(3, -1, 4.1, .1); x.quadraticCurveTo(5.3, .9, 5, 2); x.quadraticCurveTo(4.8, 2.6, 3.9, 2.6); x.lineTo(-2.2, 2.6); x.quadraticCurveTo(-2.8, 2.6, -2.7, 2.2); x.closePath(); x.fill();
    x.strokeStyle = far ? '#b86d8a' : '#d9799d'; x.lineWidth = .35; x.stroke();
    x.strokeStyle = far ? '#e8b1c6' : '#ffd6e4'; x.lineWidth = .3; x.beginPath();   // örgü ilmekleri (V)
    for (const yy of [.5, 1.6]) for (let px = -1.8; px < 4; px += 1.1) { x.moveTo(px - .35, yy - .35); x.lineTo(px, yy); x.lineTo(px + .35, yy - .35); }
    x.stroke();
    x.fillStyle = far ? '#e3d8cc' : '#fff3e4'; x.beginPath(); x.roundRect(-3.2, -2.7, 3.9, 1.4, .5); x.fill();   // ribanalı konç
    x.strokeStyle = far ? '#cbbfb2' : '#ead9c6'; x.lineWidth = .25; x.beginPath(); for (let px = -2.8; px < .6; px += .55) { x.moveTo(px, -2.6); x.lineTo(px, -1.4); } x.stroke();
    x.fillStyle = '#ffffff'; x.beginPath(); x.arc(1.7, -1.2, .85, 0, TAU); x.fill();   // ponpon
    x.fillStyle = far ? '#c97b98' : '#e58aac'; x.beginPath(); x.roundRect(-2.6, 2.25, 7.4, .6, .3); x.fill();   // taban
  }
  const PATIK = { n: typeof V16 !== 'undefined' && V16.patik ? 2 : 0 };
  try {   // fzShoe sarması (yalnız bu bölümde; öteki bölümlerde bu dosya hiç çalışmaz)
    if (typeof fzShoe === 'function') {
      const ozShoe = fzShoe;
      fzShoe = function (x, ax, ay, rot, far) {
        if (PATIK.n >= (far ? 2 : 1) && typeof DURUM !== 'undefined' && DURUM === 'oyun') {
          try { x.save(); x.translate(ax, ay); x.rotate(rot); x.scale(.86, .86); patikYol(x, far); x.restore(); return; }
          catch (e) { x.restore(); hata('patik', e); }
        }
        return ozShoe(x, ax, ay, rot, far);
      };
    }
  } catch (e) { hata('patikSar', e); }

  // ══════════════ durum ══════════════
  const ST = { zt: 0, sonEtk: -99, sonYer: true, tasT: -9, bitti: false, hazir: true, kayildi: false,
    ses: { corap: false, kay: false, kopuk: false, serce: false }, balonT: 0, balonN: 0 };
  const SARD = SARDUNYA_X.map(x => ({ x, sal: 0, otoT: -9 }));
  const YAPRAK = Array.from({ length: 8 }, () => ({ var: false, x: 0, y: 0, vx: 0, vy: 0, a: 0, t: 0, renk: '' }));
  const MKUTU = { otoT: -9, zip: new Float32Array(5) };
  const MANDAL = Array.from({ length: MANDAL_N }, (_, i) => ({ x: nx(MANDAL_C0 + i * MANDAL_ARA), zip: 0, caldi: false }));
  const PATIKLER = PATIK_C.map(c => ({ x: nx(c), durum: PATIK.n ? 'yok' : 'asili', t: 0, x0: 0, y0: 0, ux: 0, uy: 0 }));
  const KOPUKLER = KOPUK_YOL.map(([c, y], i) => ({ x: nx(c), y0: y, var: true, pat: 0, dogT: 0, faz: i * 2.1 }));
  const SERCE = { x: SERCE_X, hop: 0, yon: -1, otoT: -9, tuy: false, cikT: -9, gaga: 0 };
  const TUY = { var: false, x: 0, y: 0, t: 0 };
  const NANE = { sal: 0, otoT: -9 };
  const HEDEF = { x: 0, y: 0 };
  const PR = { x: 0, y: 0, vx: 0, vy: 0 };
  // ipteki araçlar boşken nerede durur (biniş öncesi bekler; yolculuktan sonra geri kayar)
  const ARAC = { x: nx(249), hedef: nx(249), bos: true };

  // teleferik (P.ucus): faz 'bin' → 'kay' → 'gomul'
  const U = { tip: 'k16Corap', faz: '', t: 0, ft: 0, x: 0, v: HIZ, hop: 0, hopV: 0, basOnce: true, hopSay: 0, fx: 0, fy: 0, fx0: 0, fy0: 0,
    ilk: true, adim: null, gT: 0, fzPoz: 'binis', sevinc: 0, kikirT: -9 };
  const UB = { x: 0, y: 0, x0: 0, y0: 0, durum: '', t: 0, faz: 0, yon: 1, yonEski: 1, don: 1, poz: 'yuru', pozB: 'yuru', gecis: 1, pozT: 0 };   // Babaanne
  const UI = { x: 0, y: 0, x0: 0, y0: 0, durum: '', t: 0, poz: 'sepette', yon: 1, sok: 0 };   // Bilbo
  const BA_O = { mutfak: true, sepet: false, poz: 'sepette', pozB: 'sepette', gecis: 1, faz: 0, ifade: 'gulum', yon: 1, don: 1, yonEski: 1, pozT: 0, u: 0 };
  const BI_O = { poz: 'sepette', yon: 1, yw: 1, ywV: 0, kuyruk: 1, faz: 0, ezil: 0 };
  const FZ_O = { ruzgar: .8, vy: 0, sevinc: 0, el: { x: 17, y: -15 } };

  // ══════════════ cisimler (yükleme anında, R8) ══════════════
  M.zemin(226, 229, 17, 'tas'); M.zemin(230, 254, 16, 'balkon'); M.zemin(255, 257, 17, 'tas');
  M.raf(311, 317, 11, 'pervaz');
  TUR.kaydet('k16Legen', { ustune(o, vy) { if (vy > 150) { M.fx.pof(P.x, LEGEN_UST - 4, 'kopuk', 7); sfx('plop'); } } });
  M.nesne('k16Legen', 309, 720, { cisim: { w: LEGEN_W, h: LEGEN_H, tip: 'ustten', aktif: true } });
  TUR.kaydet('k16Balon', {
    guncelle(o, dt) {
      const c = o.cisim, y0 = o.y;
      if (o.faz === 'cik') { o.top = Math.max(BALON_UST, o.top - BALON_HIZ * dt); if (o.top <= BALON_UST) { o.faz = 'tepe'; o.t = 0; } }
      else if (o.faz === 'tepe') { o.t += dt; if (o.t >= BALON_BEKLE) balonPatla(o, false); }
      else if (o.faz === 'pat') { o.t += dt; if (o.t > .4) o.faz = 'yok'; }
      o.y = o.top + BALON_H; c.dy = o.y - y0; c.dx = 0;
      c.aktif = o.faz === 'cik' || o.faz === 'tepe';
      o.sal = Math.sin(ST.zt * 3 + o.i) * 1.5;
    },
    ciz(o, tm) {
      if (o.faz === 'yok') return;
      const cy = o.top + BALON_R - 2;
      if (o.faz === 'pat') {   // patlama halkası
        const u = o.t / .4; g.globalAlpha = 1 - u; g.strokeStyle = '#ffffff'; g.lineWidth = 2.5;
        g.beginPath(); g.arc(o.x, cy, BALON_R * (1 + u * .6), 0, TAU); g.stroke(); g.globalAlpha = 1; return;
      }
      if (o.top > LEGEN_UST - 4) {   // leğenin köpüğünden doğarken: yalnız üstü görünür
        g.save(); g.beginPath(); g.rect(o.x - 40, o.top - 10, 80, LEGEN_UST - o.top + 12); g.clip();
      }
      const golgeY = Math.abs(o.x - LEGEN_X) < LEGEN_W / 2 ? LEGEN_UST : 720;
      if (o.top < golgeY - 40) { const k = clamp(1 - (golgeY - o.top) / 400, .3, 1); if (window.DEV16 && DEV16.golge) DEV16.golge(o.x, golgeY, 48 * k); }
      const s = spr('kopuk'), sx = 1 + Math.sin(tm * 5 + o.i) * .03, sy = 1 - Math.sin(tm * 5 + o.i) * .03;
      if (s) g.drawImage(s, o.x - 32 * sx + o.sal, cy - 32 * sy, 64 * sx, 64 * sy);
      if (o.faz === 'tepe' && o.t > BALON_BEKLE - .45) { g.globalAlpha = .5; g.strokeStyle = '#ffffff'; g.lineWidth = 1.5; g.beginPath(); g.arc(o.x, cy, BALON_R + 3 + Math.sin(tm * 40) * 1.5, 0, TAU); g.stroke(); g.globalAlpha = 1; }   // patlamak üzere titrer
      if (o.top > LEGEN_UST - 4) g.restore();
    }
  });
  const BALONLAR = [];
  for (let i = 0; i < BALON_N; i++) BALONLAR.push(M.nesne('k16Balon', 310, BALON_ALT + BALON_H, { x: BALON_X, i, faz: 'yok', top: BALON_ALT, t: 0, sal: 0,
    cisim: { w: BALON_W, h: BALON_H, tip: 'ustten', aktif: false, dx: 0, dy: 0 } }));
  function balonPatla(o, dokunus) {
    const ustunde = window.OYUN && OYUN.ustundeki === o;
    o.faz = 'pat'; o.t = 0; o.cisim.aktif = false;
    M.fx.pof(o.x, o.top + 10, 'kopuk', dokunus ? 6 : 9); sfx('pit');
    if (dokunus) { M.fx.damla(o.x, o.top + 20); nota(ST.balonN++ % 8); }
    if (ustunde) { P.vy = Math.min(P.vy, -150); P.ground = false; }   // yumuşacık düşüş
  }

  // ══════════════ teleferik ══════════════
  function eslerKoy(kim, x) {   // ESLER'in konumu çizdiğimiz yeri izlesin (sıra testi ve bırakınca sıçrama olmasın diye)
    const e = window.ESLER16; if (!e) return;
    if (typeof e.koy === 'function') { es('koy', kim, x); return; }
    const v = U.faz === 'kay' ? U.v : 0;   // git() gecikmeli izler: hız kadar önden ver
    es('git', kim, x + v * .25, { hiz: 4000 });
  }
  function binisBasla() {
    if (P.ucus) return;
    ST.hazir = false; ST.sonEtk = ST.zt;
    U.faz = 'bin'; U.t = 0; U.ft = 0; U.hop = U.hopV = 0; U.basOnce = true; U.hopSay = 0; U.sevinc = 0;
    U.x = clamp(P.x + 40, nx(249), BIN_X1 - 40);
    U.fx0 = U.fx = P.x; U.fy0 = U.fy = P.y;
    U.adim = corapAdim; P.ucus = U; P.vx = P.vy = 0; P.kilit = 0; P.fade = 0; P.buf = 0; P.f = 1;
    const ba = window.ESLER16 && ESLER16.ba, bi = window.ESLER16 && ESLER16.bi;
    UB.x = UB.x0 = ba ? ba.x : U.x - 160; UB.y = UB.y0 = ba ? ba.y : M.Z(UB.x); UB.durum = 'yuru'; UB.t = 0; UB.faz = ba && Number.isFinite(ba.faz) ? ba.faz : 0;
    UB.yon = UB.yonEski = 1; UB.don = 1; UB.poz = UB.pozB = 'yuru'; UB.gecis = 1;
    UI.x = UI.x0 = bi ? bi.x : U.x + 120; UI.y = UI.y0 = bi ? bi.y : M.Z(UI.x); UI.durum = 'hop'; UI.t = 0; UI.poz = 'zipla';
    PR.x = Number.isFinite(D.x) ? D.x : U.x - 40; PR.y = Number.isFinite(D.y) ? D.y : U.fy - 120; PR.vx = PR.vy = 0;
    ARAC.bos = false; ARAC.x = U.x;
    es('devral', 'corap', { kim: 'ikisi', cizme: true });
    for (const m of MANDAL) { m.caldi = false; }
    if (!ST.ses.corap) { ST.ses.corap = true; M.soyle('p_mt_corap'); }
    sfx('boing'); OLAY.emit('mt16Corap', { asama: 'bin' });
  }
  function hopla() {
    if (U.hop > -15) U.hopV = -HOP_V;
    U.hopSay++; U.sevinc = 1; ST.sonEtk = ST.zt;
    if (ST.zt - U.kikirT > .5) { U.kikirT = ST.zt; sfx('kikir'); }
    if (U.hopSay % 3 === 0) UI.sok = 1;   // Bilbo da sevinir (kulaklar havalanır)
  }
  function babaanneDon(yon) { if (yon !== UB.yon) { UB.yonEski = UB.yon; UB.yon = yon; UB.don = 0; } }   // gerçek dönüş (ayna değil)
  function babaannePoz(p) { if (p !== UB.poz) { UB.pozB = UB.poz; UB.poz = p; UB.gecis = 0; UB.pozT = 0; } }
  // Yolculukta herkesin askı noktaları: Babaanne'nin ayakları, Bilbo'nun duruş y'si (zeminin altına inmez)
  const baY = x => Math.min(ipY(x) + BA_ASKI, M.Z(x) - 6);
  const biY = x => Math.min(ipY(x) + BI_ASKI + 27, M.Z(x) - 9);
  function corapAdim(dt, gir) {
    if (P.ucus !== U || !(dt > 0)) return;
    U.t += dt; U.ft += dt;
    const bas = !!(gir && (gir.basili || gir.eksenY < 0)), yeni = bas && !U.basOnce; U.basOnce = bas;
    if (yeni && (U.faz === 'kay' || U.faz === 'bin')) hopla();
    if (U.hop < 0 || U.hopV < 0) { U.hopV += HOP_G * dt; U.hop += U.hopV * dt; if (U.hop >= 0) { U.hop = 0; U.hopV = U.hopV > 160 ? -U.hopV * .3 : 0; } }
    U.sevinc = Math.max(0, U.sevinc - dt * 1.5); UI.sok = Math.max(0, UI.sok - dt * 2);
    UB.don = Math.min(1, UB.don + dt / DONUS_SN); UB.gecis = Math.min(1, UB.gecis + dt * 3.5); UB.pozT += dt;
    if (U.faz === 'bin') binAdim(dt);
    else if (U.faz === 'kay') kayAdim(dt);
    else if (U.faz === 'gomul') { gomulAdim(dt); if (P.ucus !== U) return; }
    P.x = U.fx; P.y = U.fy; P.vx = U.faz === 'kay' ? U.v : 0; P.vy = 0; P.ground = false; P.f = 1;
    // Pırıl yanda, Feza ile Bilbo'nun arasında yukarıda uçar (kimsenin yüzünde değil)
    const hx = U.fx + 46, hy = U.fy - 128 + Math.sin(U.ft * 1.8) * 7, k = 26, d = 2 * Math.sqrt(k) * .9;
    PR.vx += (k * (hx - PR.x) - d * (PR.vx - P.vx)) * dt; PR.vy += (k * (hy - PR.y) - d * PR.vy) * dt;
    PR.x += PR.vx * dt; PR.y += PR.vy * dt;
    if (Math.abs(PR.x - U.fx) > 240) PR.x = U.fx + Math.sign(PR.x - U.fx) * 240;
    D.x = PR.x; D.y = PR.y;
    eslerKoy('ba', UB.x); eslerKoy('bi', UI.x);
  }
  function binAdim(dt) {
    // Feza çorap salıncağa hoplar
    const u = Math.min(1, U.t / .5);
    U.fx = lerp(U.fx0, U.x, smooth(u)); U.fy = yay(U.fy0, hY(U.x), u, 42);
    // Bilbo önden kendi çorabına zıplar
    if (UI.durum === 'hop') {
      UI.t += dt; const v = Math.min(1, UI.t / .5), hx = U.x + BI_ARA;
      UI.x = lerp(UI.x0, hx, smooth(v)); UI.y = yay(UI.y0, biY(hx), v, 50); UI.poz = 'zipla';
      if (v >= 1) { UI.durum = 'icinde'; UI.poz = 'sepette'; sfx('pof', { n: 2 }); M.fx.pof(UI.x, biY(UI.x) - 20, 'kopuk', 4); }
    }
    // Babaanne yastık kılıfına yürür, en geç 1,5 sn'de adım atar
    const bx = U.x - BA_ARA;
    if (UB.durum === 'yuru') {
      UB.t += dt; const dx = bx - UB.x;
      babaanneDon(dx < 0 ? -1 : 1); babaannePoz('yuru');
      const ad = Math.sign(dx) * Math.min(Math.abs(dx), BA_YURU * dt); UB.x += ad; UB.faz = (UB.faz + Math.abs(ad) / BA_ADIM) % 1; UB.y = M.Z(UB.x);
      if (Math.abs(dx) < 26 || UB.t > BIN_SN_EN_COK) { UB.durum = 'hop'; UB.t = 0; UB.x0 = UB.x; UB.y0 = UB.y; }
    } else if (UB.durum === 'hop') {
      UB.t += dt; const v = Math.min(1, UB.t / .42);
      UB.x = lerp(UB.x0, bx, smooth(v)); UB.y = yay(UB.y0, baY(bx), v, 26); babaanneDon(1);
      if (v >= 1) { UB.durum = 'icinde'; babaannePoz('sepette'); sfx('pof', { n: 1 }); }
    }
    if (U.t >= .5 && UI.durum === 'icinde' && UB.durum === 'icinde') {   // hepsi yerinde: kalkış
      U.faz = 'kay'; U.t = 0; U.v = HIZ; OLAY.emit('mt16Corap', { asama: 'kalk' }); sfx('vuu');
    }
  }
  function kayAdim(dt) {
    const s = egim(U.x);   // inişte biraz hızlı, yokuşta biraz yavaş
    U.v = lerp(U.v, clamp(HIZ + s * 260, HIZ - HIZ_FARK, HIZ + HIZ_FARK), 1 - Math.exp(-dt * 3));
    const x0 = U.x; U.x = Math.min(SON_X, U.x + U.v * dt);
    U.fx = U.x; U.fy = hY(U.x) + U.hop;
    UB.x = U.x - BA_ARA; UB.y = baY(UB.x); UI.x = U.x + BI_ARA; UI.y = biY(UI.x);
    if (UB.poz !== 'sepette' && UB.pozT > 1.3) babaannePoz('sepette');
    if (!ST.ses.kay && U.ilk && U.t > 1.6) { ST.ses.kay = true; M.soyle('p_mt_corap_kay'); }
    // mandallar Babaanne'nin ezgisini çalar
    for (let i = 0; i < MANDAL_N; i++) { const m = MANDAL[i]; if (!m.caldi && x0 < m.x && U.x >= m.x) { m.caldi = true; m.zip = 1; nota(i); } }
    // örgü patikler düşüp ayağa geçer
    for (const p of PATIKLER) if (p.durum === 'asili' && U.x >= p.x - 46) { p.durum = 'dus'; p.t = 0; p.x0 = p.x; p.y0 = ipY(p.x) + 14; sfx('ting'); }
    // sabun köpükleri: hoplayınca kafa değerse patlar
    const kx = U.fx + 4, ky = U.fy - 58;
    for (const k of KOPUKLER) if (k.var && Math.hypot(k.x - kx, kopukY(k) - ky) < KOPUK_R + 14) kopukPatla(k);
    if (U.x >= BI_DUS_X && UI.durum === 'icinde') { UI.durum = 'dus'; UI.t = 0; UI.x0 = UI.x; UI.y0 = UI.y; sfx('vuu'); }
    if (U.x >= SON_X) { U.faz = 'gomul'; U.t = 0; U.fx0 = U.fx; U.fy0 = U.fy; ST.kayildi = true; }
    patikAdim(dt);
    if (UI.durum !== 'icinde') biGomulAdim(dt);
  }
  function patikAdim(dt) {
    for (const p of PATIKLER) {
      if (p.durum !== 'dus') continue;
      p.t += dt; const u = Math.min(1, p.t / .38), ax = U.fx + 15, ay = U.fy + 19;
      p.ux = lerp(p.x0, ax, smooth(u)); p.uy = yay(p.y0, ay, u, 18);
      if (u >= 1) {
        p.durum = 'yok'; PATIK.n++; U.sevinc = 1;
        M.fx.yildiz(ax, ay); sfx('tada');
        if (typeof V16 !== 'undefined') V16.patik = true;
        OLAY.emit('mt16Patik', { n: PATIK.n });
        babaannePoz(PATIK.n >= 2 ? 'el_salla' : 'goster');
        if (PATIK.n >= 2) M.soyle('p_mt_patik');
      }
    }
  }
  // Bilbo sepete dalar, başında çorapla çıkar, sağa hoplar
  function biGomulAdim(dt) {
    UI.t += dt;
    if (UI.durum === 'dus') {
      const v = Math.min(1, UI.t / .38); UI.x = lerp(UI.x0, SEPET_X + 26, smooth(v)); UI.y = yay(UI.y0, 716, v, 30); UI.poz = 'zipla';
      if (v >= 1) { UI.durum = 'gomulu'; UI.t = 0; sepetPof(SEPET_X + 26); }
    } else if (UI.durum === 'gomulu') {
      UI.poz = 'sepette'; UI.y = lerp(716, 690, smooth(clamp((UI.t - .45) / .3, 0, 1)));
      if (UI.t > .45 && UI.t - dt <= .45) { sfx('pof'); es('sus', 'bi', 'corap', true); }
      if (UI.t > 1.05) { UI.durum = 'cik'; UI.t = 0; UI.x0 = UI.x; UI.y0 = UI.y; }
    } else if (UI.durum === 'cik') {
      const v = Math.min(1, UI.t / .5); UI.x = lerp(UI.x0, BI_CIKIS_X, smooth(v)); UI.y = yay(UI.y0, M.Z(BI_CIKIS_X), v, 46); UI.poz = 'zipla';
      if (v >= 1) { UI.durum = 'yerde'; UI.t = 0; UI.poz = 'dur'; M.fx.pof(UI.x, 718, 'toprak', 4); }
    } else if (UI.durum === 'yerde') { UI.poz = UI.t < 1.2 ? 'silkelen' : 'dur'; UI.y = M.Z(UI.x); }
  }
  function gomulAdim(dt) {
    const t = U.t;
    biGomulAdim(dt);
    // Feza: sepete dalar (havlu pofu), başı çıkar, c307'ye hoplar
    if (t < .36) { const v = t / .36; U.fx = lerp(U.fx0, SEPET_X - 32, smooth(v)); U.fy = yay(U.fy0, 724, v, 24); U.fzPoz = 'binis'; }
    else if (t < 1.35) {
      if (t - dt < .36) sepetPof(SEPET_X - 32);
      U.fx = SEPET_X - 32; U.fy = lerp(724, 700, smooth(clamp((t - .7) / .3, 0, 1))); U.sevinc = 1;
    } else if (t < 1.85) { const v = (t - 1.35) / .5; U.fx = lerp(SEPET_X - 32, CIKIS_X, smooth(v)); U.fy = yay(700, 720, v, 52); U.fzPoz = 'sevinc'; }
    else { U.fx = CIKIS_X; U.fy = 720; U.fzPoz = 'sevinc'; }
    // Babaanne'nin kılıfı paraşüt gibi süzülüp iner; çıkıp güler
    if (UB.durum === 'icinde' && t > .2) { UB.durum = 'in'; UB.t = 0; UB.x0 = UB.x; UB.y0 = UB.y; }
    if (UB.durum === 'in') {
      UB.t += dt; const v = Math.min(1, UB.t / .85);
      UB.x = lerp(UB.x0, BA_IN_X, smooth(v)) + Math.sin(UB.t * 9) * 4 * (1 - v); UB.y = lerp(UB.y0, 720, smooth(v));
      if (v >= 1) { UB.durum = 'yer'; UB.t = 0; sfx('pof', { n: 1 }); M.fx.pof(UB.x, 716, 'pof', 5); babaannePoz('alkis'); BA_O.ifade = 'mutlu'; }
    } else if (UB.durum === 'yer') { UB.t += dt; UB.y = 720; }
    // herkes yerinde ve ESLER konumları yetişti: bırak
    if (t >= 1.85) {
      const e = window.ESLER16, yakin = !e || (Math.abs(e.ba.x - UB.x) < 14 && Math.abs(e.bi.x - UI.x) < 14);
      if ((yakin && UI.durum === 'yerde' && UB.durum === 'yer') || t > 2.9) corapBitir();
    }
  }
  function sepetPof(x) {
    M.fx.pof(x, SEPET_UST - 6, 'pof', 10); sfx('pof');
    for (let i = 0; i < 3; i++) { const y = YAPRAK.find(k => !k.var); if (!y) break; y.var = true; y.x = x; y.y = SEPET_UST - 10; y.vx = (i - 1) * 90; y.vy = -260 - i * 40; y.a = 0; y.t = 0; y.renk = ['#9fd3c7', '#ffd1dc', '#ffe9a8'][i]; y.bez = true; }
  }
  function corapBitir() {
    if (P.ucus !== U) return;
    // bırakmadan önce sıra: Babaanne ≤ Feza−90, Bilbo ≥ Feza+80
    UB.x = Math.min(UB.x, CIKIS_X - 90); UI.x = Math.max(UI.x, CIKIS_X + 80);
    es('koy', 'ba', UB.x); es('koy', 'bi', UI.x);
    P.ucus = null; P.x = P.rx = CIKIS_X; P.y = P.ry = 720; P.vx = P.vy = 0; P.ground = true; P.safeX = P.x; P.safeY = 720; P.dj = true; P.buf = 0; P.f = 1;
    D.x = PR.x; D.y = PR.y;
    U.faz = ''; U.ilk = false; ST.bitti = true; ST.sonEtk = ST.zt;
    es('birak', 'corap'); es('sus', 'bi', 'corap', true);
    es('tepki', 'ba', 'kahkaha', 1.4);
    ARAC.bos = true; ARAC.x = SON_X; ARAC.hedef = nx(249);   // boş araçlar ipte geri kayar
    BA_O.ifade = 'gulum';
    OLAY.emit('mt16Corap', { asama: 'bitti' });
  }

  // ══════════════ küçük tepkiler ══════════════
  const kopukY = k => k.y0 + Math.sin(ST.zt * 1.6 + k.faz) * 8;
  function kopukPatla(k) { k.var = false; k.pat = 1; k.dogT = ST.zt + KOPUK_DOGUS; M.fx.damla(k.x, kopukY(k)); sfx('pit'); nota(3 + (ST.balonN++ % 4)); }
  function yaprakDok(x, y, n, renk) {
    for (let i = 0; i < n; i++) { const p = YAPRAK.find(k => !k.var); if (!p) return; p.var = true; p.bez = false; p.x = x + (Math.random() - .5) * 20; p.y = y; p.vx = (Math.random() - .5) * 40; p.vy = -20 - Math.random() * 30; p.a = Math.random() * 3; p.t = 0; p.renk = renk[i % renk.length]; }
  }
  const SARD_R = ['#e84a5f', '#ff6b6b', '#6fae55'];
  function sardunyaSalla(s) { s.sal = 1; yaprakDok(s.x, KORKULUK_UST - 36, 3, SARD_R); sfx('hisir'); }
  function mandalKutuSalla() { for (let i = 0; i < 5; i++) MKUTU.zip[i] = 1 + i * .18; sfx('tik'); }

  // ══════════════ durak ══════════════
  M.durak({
    ad: 'balkon', x0: C0, x1: C1,
    kur() { if (ST.bitti) ARAC.bos = true; },
    adim(dt) {
      ST.zt += dt;
      const yakin = P.x > C0 * T - ISIT_PAY && P.x < C1 * T + ISIT_PAY;
      if (yakin) isit(); else return;
      // ipteki boş araçlar (biniş öncesi bekler, yolculuktan sonra başa geri kayar)
      if (ARAC.bos) { ARAC.x = Math.max(ARAC.hedef, ARAC.x - 520 * dt); }
      for (const m of MANDAL) m.zip = Math.max(0, m.zip - dt * 2.2);
      for (const k of KOPUKLER) { k.pat = Math.max(0, k.pat - dt * 3); if (!k.var && ST.zt > k.dogT) k.var = true; }
      for (const s of SARD) s.sal = Math.max(0, s.sal - dt * .9);
      for (let i = 0; i < 5; i++) MKUTU.zip[i] = Math.max(0, MKUTU.zip[i] - dt * 2.4);
      for (const p of YAPRAK) {
        if (!p.var) continue;
        p.t += dt; p.vy += (p.bez ? 600 : 60) * dt; p.vx *= Math.exp(-dt * (p.bez ? .5 : 1.5)); p.x += (p.vx + (p.bez ? 0 : Math.sin(p.t * 4) * 25)) * dt; p.y += p.vy * dt; p.a += dt * 3;
        if (p.y > (p.bez ? 716 : 636) || p.t > 4) p.var = false;
      }
      NANE.sal = Math.max(0, NANE.sal - dt * 1.2); SERCE.hop = Math.max(0, SERCE.hop - dt * 3); SERCE.gaga = Math.max(0, SERCE.gaga - dt * 3);
      if (TUY.var) { TUY.t += dt; TUY.x += Math.sin(TUY.t * 3) * 30 * dt; TUY.y += 34 * dt; if (TUY.t > 2.6) { TUY.var = false; M.fx.kalp(TUY.x, TUY.y); } }
      // köpük balonu doğumu (Feza yakındayken, 1,6 sn'de bir, havuzda boş balon varsa)
      if (Math.abs(P.x - LEGEN_X) < 900 && ST.zt - ST.balonT >= BALON_ARA) {
        const b = BALONLAR.find(o => o.faz === 'yok');
        if (b) { ST.balonT = ST.zt; b.faz = 'cik'; b.top = BALON_ALT; b.t = 0; b.y = b.top + BALON_H; b.cisim.dy = 0; }
      }
      if (DURUM !== 'oyun' || P.ucus) return;
      // biniş tetiği (her yükseklikte; atlanamaz). Bittikten sonra ancak x 9880'in soluna gidince yeniden kurulur
      if (!ST.hazir && P.x < YENIDEN_X) ST.hazir = true;
      if (ST.hazir && P.x >= BIN_X0 && P.x <= BIN_X1 && !(ST.bitti && P.vx < 30)) binisBasla();
      // taş basamaklara inişte "tok"
      if (P.ground && !ST.sonYer && P.x > TAS_X0 && P.x < TAS_X1 && ST.zt - ST.tasT > .3) { ST.tasT = ST.zt; sfx('tok'); M.fx.pof(P.x, P.y - 2, 'toprak', 4); }
      ST.sonYer = P.ground;
      // korkuluk: yanından geçince sardunya sallanır, mandallar kıpırdar (kendiliğinden tepki)
      for (const s of SARD) if (Math.abs(P.x - s.x) < 34 && ST.zt - s.otoT > 5) { s.otoT = ST.zt; sardunyaSalla(s); }
      if (Math.abs(P.x - MKUTU_X) < 34 && ST.zt - MKUTU.otoT > 5) { MKUTU.otoT = ST.zt; mandalKutuSalla(); }
      // köpük, serçe, nane
      if (!ST.ses.kopuk && ST.bitti && P.x >= nx(306)) { ST.ses.kopuk = true; M.soyle('p_mt_kopuk'); }
      if (Math.abs(P.x - SERCE.x) < 150 && ST.zt - SERCE.otoT > 4) { SERCE.otoT = ST.zt; SERCE.hop = 1; SERCE.gaga = 1; SERCE.yon = P.x < SERCE.x ? -1 : 1; sfx('cik', { n: 2 }); }
      if (!SERCE.tuy && P.ground && Math.abs(P.y - PERVAZ_Y) < 2 && Math.abs(P.x - SERCE.x) < 170) {
        SERCE.tuy = true; SERCE.hop = 1; SERCE.gaga = 1; TUY.var = true; TUY.t = 0; TUY.x = SERCE.x; TUY.y = PERVAZ_Y - 24; ST.sonEtk = ST.zt;
        sfx('cik', { n: 3 }); M.fx.tuy(SERCE.x, PERVAZ_Y - 20, '#e9d2b4');
        if (!ST.ses.serce) { ST.ses.serce = true; M.soyle('p_mt_serce'); }
      }
      if (Math.abs(P.x - NANE_X) < 40 && ST.zt - NANE.otoT > 5) { NANE.otoT = ST.zt; NANE.sal = 1; sfx('hisir'); }
    },
    cizArka(tm) {
      dunya();
      if (gor(KORKULUK_X0, KORKULUK_X1)) resim('korkuluk', KORKULUK_X0 - 4, 578);
      direklerCiz();
      ustIpCiz(tm);
      anaIpCiz(tm);
    },
    ciz(tm) {
      if (gor(KORKULUK_X0, KORKULUK_X1)) korkulukSusCiz(tm);
      if (P.ucus === U) teleferikCiz(tm);
      else if (gor(ARAC.x - 200, ARAC.x + 200)) aracCiz(tm);
      if (gor(SEPET_X - 100, SEPET_X + 100) && P.ucus !== U) { resim('sepetArka', SP_X0, SP_Y0); resim('sepetOn', SP_X0, SP_Y0); }
      if (gor(LEGEN_X - 70, LEGEN_X + 70)) legenCiz(tm);
      if (gor(SERCE_X - 120, NANE_X + 40)) { serceCiz(tm); naneCiz(tm); }
      yaprakCiz();
      if (TUY.var) tuyCiz(TUY.x, TUY.y, TUY.t);
    },
    dokun(x, y) {
      ST.sonEtk = ST.zt;
      for (const k of KOPUKLER) if (k.var && Math.hypot(x - k.x, y - kopukY(k)) < KOPUK_R + 16) { kopukPatla(k); return false; }
      if (P.ucus === U) {   // yolculukta Babaanne el sallar, Bilbo'nun kulakları havalanır (hop zaten her dokunuşta)
        if (Math.abs(x - UB.x) < 34 && y < UB.y && y > UB.y - 140) babaannePoz('el_salla');
        else if (Math.abs(x - UI.x) < 40 && y < UI.y && y > UI.y - 70) UI.sok = 1;
        return false;
      }
      for (const b of BALONLAR) {
        if ((b.faz === 'cik' || b.faz === 'tepe') && !(window.OYUN && OYUN.ustundeki === b) && Math.abs(x - b.x) < BALON_R + 6 && Math.abs(y - (b.top + BALON_R)) < BALON_R + 6) {
          balonPatla(b, true); return false;
        }
      }
      for (const s of SARD) if (Math.abs(x - s.x) < 26 && y > KORKULUK_UST - 60 && y < KORKULUK_UST + 4) { sardunyaSalla(s); return false; }
      if (Math.abs(x - MKUTU_X) < 22 && y > KORKULUK_UST - 34 && y < KORKULUK_UST + 4) { mandalKutuSalla(); return false; }
      if (Math.abs(x - LEGEN_X) < LEGEN_W / 2 && y > LEGEN_UST - 20 && y < 724) { M.fx.pof(x, LEGEN_UST - 4, 'kopuk', 8); sfx('plop'); return false; }
      if (Math.abs(x - SERCE.x) < 24 && Math.abs(y - (PERVAZ_Y - 10)) < 22) { SERCE.hop = 1; SERCE.gaga = 1; sfx('cik', { n: 2 }); return false; }
      if (Math.abs(x - NANE_X) < 24 && y > 670 && y < 724) { NANE.sal = 1; sfx('hisir'); M.fx.pof(NANE_X, 680, 'yaprak', 4); return false; }
      if (Math.abs(x - MANDAL[0].x) < 60 * MANDAL_N && y > ipY(x) - 24 && y < ipY(x) + 10) { for (const m of MANDAL) if (Math.abs(m.x - x) < 24) { m.zip = 1; nota(MANDAL.indexOf(m)); } return false; }
      return false;
    },
    hedef() {
      if (P.x <= nx(226) + 60) { HEDEF.x = nx(226); HEDEF.y = yuzey(226); if (HEDEF.x >= P.x - 60) return HEDEF; }
      if (!ST.kayildi && nx(247) >= P.x - 60) { HEDEF.x = nx(247); HEDEF.y = yuzey(247); return HEDEF; }
      if (LEGEN_X >= P.x - 60) { HEDEF.x = LEGEN_X; HEDEF.y = yuzey(309); return HEDEF; }
      return null;
    },
    mesgul() { return P.ucus === U || (P.x > nx(304) && P.x < nx(319) && (P.y < 700 || ST.zt - ST.sonEtk < MESGUL_SN)); }
  });

  // ══════════════ çizim parçaları ══════════════
  function direklerCiz() {
    for (const [x, alt, ust, uzun] of DIREKLER) {
      if (!gor(x - 20, x + 20)) continue;
      g.fillStyle = '#b07a4f'; g.strokeStyle = KONTUR; g.lineWidth = 2.5;
      g.beginPath(); g.roundRect(x - 5, ust, 10, alt - ust, 3); g.fill(); g.stroke();
      g.fillStyle = '#d39b62'; g.fillRect(x - 3, ust + 3, 2.5, alt - ust - 6);
      const iy = ipY(x) - 2;   // ana ipin çatalı
      g.strokeStyle = KONTUR; g.lineWidth = 3; g.beginPath(); g.moveTo(x - 9, iy - 9); g.lineTo(x, iy + 2); g.lineTo(x + 9, iy - 9); g.stroke();
      if (uzun) { g.beginPath(); g.moveTo(x - 9, ust - 6); g.lineTo(x, ust + 4); g.lineTo(x + 9, ust - 6); g.stroke(); }
    }
    const hx = UST_IP[0][0], hy = UST_IP[0][1];   // üst ipin duvardaki halkası
    if (gor(hx - 20, hx + 20)) { g.strokeStyle = KONTUR; g.lineWidth = 2.5; g.beginPath(); g.arc(hx, hy + 4, 5, 0, TAU); g.stroke(); g.fillStyle = '#9a8a7a'; g.fillRect(hx - 6, hy - 6, 12, 5); }
  }
  function ipCiz(x0, x1, yfn) {
    const a = Math.max(x0, cam.x - 40), b = Math.min(x1, cam.x + VW + 40); if (b <= a) return;
    g.beginPath(); g.moveTo(a, yfn(a));
    for (let x = a + 20; x < b; x += 20) g.lineTo(x, yfn(x));
    g.lineTo(b, yfn(b));
    g.strokeStyle = IP_GOLGE; g.lineWidth = 3.4; g.stroke(); g.strokeStyle = IP_RENK; g.lineWidth = 1.8; g.stroke();
  }
  function ustIpCiz(tm) {
    if (!gor(UST_IP[0][0], UST_IP[2][0])) return;
    ipCiz(UST_IP[0][0], UST_IP[2][0], ustIpY);
    for (const e of ESYA) {   // satır satır dalgalanan çamaşırlar (üst satır ipte sabit)
      if (!gor(e.x - e.w, e.x + e.w)) continue;
      const s = spr(e.ad); if (!s) continue;
      const w = e.w + 4, h = e.h + 4, x0 = e.x - w / 2, y0 = ustIpY(e.x) - 2, n = 6, sh = h / n;
      for (let r = 0; r < n; r++) {
        const k = r / (n - 1), dx = Math.sin(tm * 2.1 + e.faz - r * .45) * 5 * k * k + k * 3;
        g.drawImage(s, 0, r * sh * TUVAL_K, s.width, sh * TUVAL_K + 1, x0 + dx, y0 + r * sh, w, sh + .6);
      }
      g.fillStyle = MANDAL_R[Math.floor(e.faz) % MANDAL_R.length]; g.strokeStyle = KONTUR; g.lineWidth = 1.5;   // tutturan mandallar
      for (const mx of [x0 + 5, x0 + w - 5]) { g.beginPath(); g.roundRect(mx - 2.5, y0 - 7, 5, 12, 1.5); g.fill(); g.stroke(); }
    }
  }
  // ana ip: Feza hoplayınca altındaki ip de onunla kalkar
  let ipKalk = 0, ipKalkX = 0;
  const anaIp = x => ipY(x) + ipKalk * Math.exp(-((x - ipKalkX) * (x - ipKalkX)) / 3000);
  function anaIpCiz(tm) {
    if (!gor(IP_X0, IP_X1)) return;
    ipKalk = P.ucus === U && U.faz === 'kay' ? U.hop : 0; ipKalkX = U.fx;
    ipCiz(IP_X0, IP_X1, anaIp);
    for (let i = 0; i < MANDAL_N; i++) {   // mandallar: Feza geçerken hoplayıp takla atar
      const m = MANDAL[i]; if (!gor(m.x - 10, m.x + 10)) continue;
      const u = m.zip, y = anaIp(m.x) - Math.sin(Math.PI * u) * 30;
      g.save(); g.translate(m.x, y); g.rotate((1 - u) * u * 4 * Math.PI * (u > 0 ? 1 : 0));
      mandalCiz(MANDAL_R[i % MANDAL_R.length]); g.restore();
    }
    for (const p of PATIKLER) if (p.durum === 'asili' && gor(p.x - 20, p.x + 20)) {   // ipte asılı patikler (hafif sallanır)
      const y = anaIp(p.x);
      g.save(); g.translate(p.x, y); mandalCiz('#ff9fb2'); g.translate(0, 10); g.rotate(Math.sin(tm * 2.2 + p.x) * .12 + 1.35); g.scale(2.6, 2.6); patikYol(g, false); g.restore();
    }
    // ipe bağlı sabun köpükleri (yolculuk boyunca yerinde süzülür)
    for (const k of KOPUKLER) {
      if (!gor(k.x - 30, k.x + 30)) continue;
      const s = spr('kopuk'), ky = kopukY(k);
      if (k.var && s) { const r = KOPUK_R * (ST.zt < k.dogT - KOPUK_DOGUS + .4 ? 1 : 1); g.drawImage(s, k.x - r * 1.14, ky - r * 1.14, r * 2.28, r * 2.28); }
      else if (k.pat > 0) { g.globalAlpha = k.pat; g.strokeStyle = '#ffffff'; g.lineWidth = 2; g.beginPath(); g.arc(k.x, ky, KOPUK_R * (2 - k.pat), 0, TAU); g.stroke(); g.globalAlpha = 1; }
    }
  }
  function mandalCiz(renk) {   // ipin üstünde duran küçük tahta mandal (yerel çerçeve, ip y = 0)
    g.fillStyle = renk; g.strokeStyle = KONTUR; g.lineWidth = 1.6;
    g.beginPath(); g.roundRect(-3, -13, 6, 17, 2); g.fill(); g.stroke();
    g.fillStyle = '#d9d9d9'; g.beginPath(); g.arc(0, -3, 1.8, 0, TAU); g.fill();
  }
  function korkulukSusCiz(tm) {
    const s = spr('sardunya');
    for (const sd of SARD) {
      if (!s) break;
      const a = Math.sin(tm * 9) * sd.sal * .14 + Math.sin(tm * 1.3 + sd.x) * .02;
      g.save(); g.translate(sd.x, KORKULUK_UST); g.rotate(a); g.drawImage(s, -24, -58, 48, 60); g.restore();
    }
    // mandal kutusu: hasır kutu, içinden tık tık zıplayan beş mandal
    const x = MKUTU_X, y = KORKULUK_UST;
    for (let i = 0; i < 5; i++) {
      const z = MKUTU.zip[i], u = z > 1 ? 0 : z, h = Math.sin(Math.PI * u) * 18;
      g.save(); g.translate(x - 8 + i * 4, y - 12 - h); g.rotate((i - 2) * .18 + u * 3); mandalCiz(MANDAL_R[i]); g.restore();
    }
    g.fillStyle = '#d9a764'; g.strokeStyle = KONTUR; g.lineWidth = 2;
    g.beginPath(); g.moveTo(x - 14, y - 15); g.lineTo(x + 14, y - 15); g.lineTo(x + 11, y); g.lineTo(x - 11, y); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = '#b9864a'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x - 12, y - 9); g.lineTo(x + 12, y - 9); g.moveTo(x - 11, y - 4); g.lineTo(x + 11, y - 4); g.stroke();
  }
  // boş araçlar ipte (biniş öncesi bekler): yastık kılıfı, çorap salıncak, küçük çorap
  function aracCiz(tm) {
    const fx = ARAC.x, sal = Math.sin(tm * 1.6) * 1.5;
    kilifCiz(fx - BA_ARA, baY(fx - BA_ARA) + sal, null, tm);
    salincakCiz(fx, hY(fx) + sal, 'arka'); salincakCiz(fx, hY(fx) + sal, 'on');
    kucukCorapCiz(fx + BI_ARA, biY(fx + BI_ARA) + sal, 'arka'); kucukCorapCiz(fx + BI_ARA, biY(fx + BI_ARA) + sal, 'on');
  }
  // ── yolculuk çizimi: ipte sırayla Babaanne → Feza → Bilbo, Pırıl yanda ──
  function teleferikCiz(tm) {
    const bindi = U.faz !== 'bin';
    const sepetGor = gor(SEPET_X - 100, SEPET_X + 100);
    if (sepetGor) resim('sepetArka', SP_X0, SP_Y0);
    // Babaanne (yastık kılıfında; inerken kılıf süzülür, yerde çıkar)
    const bo = BA_O;
    bo.poz = UB.poz; bo.pozB = UB.pozB; bo.gecis = UB.gecis; bo.faz = UB.faz; bo.yon = UB.yon; bo.yonEski = UB.yonEski; bo.don = UB.don; bo.pozT = UB.pozT;
    if (UB.durum === 'yuru' || UB.durum === 'hop') {
      kilifCiz(U.x - BA_ARA, baY(U.x - BA_ARA), null, tm);
      if (typeof babaanne15Ciz === 'function') babaanne15Ciz(g, UB.x, UB.y - 6, .98, tm, bo);
      dunya();
    } else if (UB.durum === 'yer' && UB.t > .35) {
      kilifCiz(UB.x - 34, 720, 'yerde', tm);
      if (typeof babaanne15Ciz === 'function') babaanne15Ciz(g, UB.x, UB.y - 6, .98, tm, bo);
      dunya();
    } else {
      kilifCiz(UB.x, UB.y, 'arka', tm);
      if (typeof babaanne15Ciz === 'function') babaanne15Ciz(g, UB.x, UB.y - 6, .98, tm, bo);
      dunya(); kilifCiz(UB.x, UB.y, 'on', tm);
    }
    // Feza (çorap salıncakta; sepete dalınca salıncak ipte kalır)
    const salX = U.faz === 'gomul' ? SON_X : U.x, salY = U.faz === 'gomul' ? hY(SON_X) : (bindi ? U.fy : hY(U.x));
    salincakCiz(salX, salY, 'arka');
    const sepette = U.faz === 'gomul' && U.t > .3 && U.t < 1.4;
    if (typeof fezaCizPoz === 'function') {
      if (sepette) { g.save(); g.beginPath(); g.rect(SEPET_X - 120, SEPET_UST - 200, 240, 200); g.clip(); }
      const o = FZ_O; o.sevinc = U.sevinc; o.vy = U.hopV * .5; o.ruzgar = U.faz === 'kay' ? .55 + (U.v - HIZ + HIZ_FARK) / 100 : .3;
      try { if (U.fzPoz === 'sevinc') fezaCizPoz(g, U.fx, U.fy, 1, 'sevinc', U.ft); else fezaCizPoz(g, U.fx, U.fy, 1, 'binis', U.ft, null, o); } catch (e) { hata('feza', e); }
      dunya(); if (sepette) g.restore();
      if (U.faz === 'gomul' && U.t > .7 && U.t < 1.4) havluCiz(U.fx, U.fy - 62, tm);   // başında havlu
    }
    if (U.faz !== 'gomul' || U.t < .36) salincakCiz(salX, salY, 'on');
    else salincakCiz(salX, salY, 'on');
    // düşen patikler
    for (const p of PATIKLER) if (p.durum === 'dus') { g.save(); g.translate(p.ux, p.uy); g.rotate(p.t * 9); g.scale(2.2, 2.2); patikYol(g, false); g.restore(); }
    // Bilbo (küçük mavi çorapta; sonra sepette, başında çorap)
    const bi = BI_O; bi.poz = UI.poz; bi.yon = 1; bi.yw = 1; bi.kuyruk = 1;
    const corapta = UI.durum === 'icinde';
    if (corapta) kucukCorapCiz(UI.x, UI.y, 'arka');
    else if (UI.durum !== '' && UI.durum !== 'hop') kucukCorapCiz(SEPET_X + 110, biY(SEPET_X + 110), 'bos');
    if (UI.durum === 'hop') kucukCorapCiz(U.x + BI_ARA, biY(U.x + BI_ARA), 'bos');
    const biSepette = UI.durum === 'gomulu' || (UI.durum === 'dus' && UI.t > .25);
    if (typeof bilbo15Ciz === 'function') {
      if (biSepette) { g.save(); g.beginPath(); g.rect(SEPET_X - 120, SEPET_UST - 200, 240, 200); g.clip(); }
      const sok = UI.sok;   // dokununca/üç hopta bir: kulaklar havalanır (küçük hop)
      try { bilbo15Ciz(g, UI.x, UI.y - sok * 6, 1, U.ft, bi); } catch (e) { hata('bilbo', e); }
      dunya(); if (biSepette) g.restore();
      if (UI.durum === 'gomulu' && UI.t > .45 || UI.durum === 'cik' || UI.durum === 'yerde') { const n = es('bilboNokta'); if (n) corapSapkaCiz(g, n.basX, n.basY, 1, U.ft); }
    }
    if (corapta) kucukCorapCiz(UI.x, UI.y, 'on');
    if (sepetGor) resim('sepetOn', SP_X0, SP_Y0);
    // Pırıl
    if (typeof pirilCizPoz === 'function') { try { pirilCizPoz(g, PR.x, PR.y, 1, 'ucus', U.ft); } catch (e) { hata('piril', e); } dunya(); }
  }
  // Babaanne'nin yastık kılıfı: (x, y) ayaklarının yeri; katman 'arka' | 'on' | null (boş, ipte) | 'yerde' (yere serilmiş)
  function kilifCiz(x, y, katman, tm) {
    const ust = y - KILIF_BOY, alt = y + 6, w = 34;
    if (katman !== 'yerde') {   // ipe iki kordonla bağlı
      const iy = ipY(x);
      g.strokeStyle = IP_GOLGE; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x - w + 6, ust); g.lineTo(x - w + 6, iy); g.moveTo(x + w - 6, ust); g.lineTo(x + w - 6, iy); g.stroke();
      if (katman !== 'on') { g.save(); g.translate(x - w + 6, iy); mandalCiz('#ff9fb2'); g.restore(); g.save(); g.translate(x + w - 6, iy); mandalCiz('#ff9fb2'); g.restore(); }
    }
    if (katman === 'yerde') {   // boş kılıf yerde, yumuşak bir yığın
      g.fillStyle = '#fffaf2'; g.strokeStyle = KONTUR; g.lineWidth = 2.2;
      g.beginPath(); g.moveTo(x - 36, 720); g.quadraticCurveTo(x - 30, 700, x, 704); g.quadraticCurveTo(x + 30, 698, x + 36, 720); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = '#ffc2d0'; g.fillRect(x - 30, 712, 60, 3); return;
    }
    if (katman === 'arka' || katman === null) {   // içi (arka kenar)
      g.fillStyle = '#efe3d3'; g.strokeStyle = KONTUR; g.lineWidth = 2.2;
      g.beginPath(); g.ellipse(x, ust, w, 6, 0, Math.PI, TAU); g.fill(); g.stroke();
      if (katman === 'arka') return;
    }
    // ön yüz: beyaz kumaş, dantel kenar, pembe şerit ve nakış çiçeği
    g.fillStyle = '#fffaf2'; g.strokeStyle = KONTUR; g.lineWidth = 2.4;
    g.beginPath(); g.moveTo(x - w, ust); g.quadraticCurveTo(x - w - 4, (ust + alt) / 2, x - w + 4, alt); g.quadraticCurveTo(x, alt + 6, x + w - 4, alt);
    g.quadraticCurveTo(x + w + 4, (ust + alt) / 2, x + w, ust); g.ellipse(x, ust, w, 6, 0, 0, Math.PI); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#ffc2d0'; g.fillRect(x - w + 2, ust + 12, 2 * w - 4, 4);
    g.fillStyle = '#ffffff'; g.strokeStyle = '#e8c9b0'; g.lineWidth = 1.2;
    for (let px = x - w + 4; px < x + w - 2; px += 8) { g.beginPath(); g.arc(px, ust + 5, 3.5, 0, Math.PI); g.fill(); g.stroke(); }   // dantel
    g.fillStyle = '#ff9fb2'; for (let k = 0; k < 5; k++) { const a = k * TAU / 5; g.beginPath(); g.arc(x + 10 + Math.cos(a) * 3, ust + 34 + Math.sin(a) * 3, 2.4, 0, TAU); g.fill(); }
    g.fillStyle = '#ffd36e'; g.beginPath(); g.arc(x + 10, ust + 34, 1.6, 0, TAU); g.fill();
    if (katman === null) { g.fillStyle = '#efe3d3'; g.globalAlpha = .5; g.beginPath(); g.ellipse(x, alt - 4, w - 8, 5, 0, 0, TAU); g.fill(); g.globalAlpha = 1; }
  }
  // Feza'nın çorap salıncağı: iki mandalla ipe asılı, rengârenk çizgili, ucu sarkan büyük çorap. (fx, fy) oturma noktası
  function salincakCiz(fx, fy, katman) {
    const iy = Math.min(anaIp(fx), fy - 30), L = fx - 30, R = fx + 32, alt = fy + 7;
    if (katman === 'arka') {
      g.save();
      g.beginPath(); g.moveTo(L - 4, iy); g.bezierCurveTo(L - 8, fy - 6, fx - 18, alt + 5, fx, alt + 5); g.bezierCurveTo(fx + 18, alt + 5, R + 8, fy - 6, R + 4, iy);
      g.lineTo(R - 4, iy + 2); g.bezierCurveTo(R, fy - 8, fx + 14, alt - 5, fx, alt - 5); g.bezierCurveTo(fx - 14, alt - 5, L, fy - 8, L + 4, iy + 2); g.closePath();
      g.fillStyle = '#e46f8c'; g.fill(); g.clip();
      for (let i = 0; i < 9; i++) { g.fillStyle = CORAP_R[i % CORAP_R.length]; g.fillRect(L - 10 + i * 9, iy - 4, 5, alt - iy + 14); }
      g.restore();
      g.strokeStyle = KONTUR; g.lineWidth = 2.2;
      g.beginPath(); g.moveTo(L - 4, iy); g.bezierCurveTo(L - 8, fy - 6, fx - 18, alt + 5, fx, alt + 5); g.bezierCurveTo(fx + 18, alt + 5, R + 8, fy - 6, R + 4, iy); g.stroke();
      // konç (sol uç, ribana) ve burun (sağ uçtan sarkan)
      g.fillStyle = '#fff3e4'; g.beginPath(); g.roundRect(L - 9, iy - 2, 13, 12, 3); g.fill(); g.stroke();
      g.strokeStyle = '#e8d3bd'; g.lineWidth = 1; g.beginPath(); for (let k = 0; k < 4; k++) { g.moveTo(L - 6 + k * 3, iy); g.lineTo(L - 6 + k * 3, iy + 8); } g.stroke();
      g.fillStyle = '#ff8fab'; g.strokeStyle = KONTUR; g.lineWidth = 2; g.beginPath(); g.ellipse(R + 8, iy + 13, 8, 12, -.25, 0, TAU); g.fill(); g.stroke();
      g.save(); g.translate(L - 2, iy); mandalCiz('#5aa9e6'); g.restore(); g.save(); g.translate(R + 2, iy); mandalCiz('#f2b33d'); g.restore();
    } else {   // ön kenar: kalçanın önünden geçen kumaş (Feza çorabın İÇİNDE oturur)
      g.save();
      g.beginPath(); g.moveTo(fx - 21, fy - 6); g.quadraticCurveTo(fx, fy + 2, fx + 19, fy - 7); g.lineTo(fx + 17, alt + 3); g.quadraticCurveTo(fx, alt + 8, fx - 19, alt + 2); g.closePath();
      g.fillStyle = '#ff8fab'; g.fill(); g.clip();
      for (let i = 0; i < 6; i++) { g.fillStyle = CORAP_R[(i + 1) % CORAP_R.length]; g.fillRect(fx - 22 + i * 8, fy - 12, 4.5, 28); }
      g.restore();
      g.strokeStyle = KONTUR; g.lineWidth = 2.2;
      g.beginPath(); g.moveTo(fx - 21, fy - 6); g.quadraticCurveTo(fx, fy + 2, fx + 19, fy - 7); g.stroke();
      g.beginPath(); g.moveTo(fx - 19, alt + 2); g.quadraticCurveTo(fx, alt + 8, fx + 17, alt + 3); g.stroke();
    }
  }
  // Bilbo'nun küçük mavi çorabı (sepet gibi; ön patiler kenarda). (x, y) Bilbo'nun duruş noktası, kenar y − 27
  function kucukCorapCiz(x, y, katman) {
    const ky = y - 27, x0 = x - 30, x1 = x + 40, alt = ky + 34, iy = ipY(x + 5);
    if (katman !== 'on') {
      g.strokeStyle = IP_GOLGE; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x0 + 6, ky); g.lineTo(x0 + 6, iy); g.moveTo(x1 - 6, ky); g.lineTo(x1 - 6, iy); g.stroke();
      g.save(); g.translate(x0 + 6, iy); mandalCiz('#6cc48b'); g.restore(); g.save(); g.translate(x1 - 6, iy); mandalCiz('#6cc48b'); g.restore();
      g.fillStyle = '#3f6f9e'; g.strokeStyle = KONTUR; g.lineWidth = 2; g.beginPath(); g.ellipse((x0 + x1) / 2, ky, (x1 - x0) / 2, 5, 0, Math.PI, TAU); g.fill(); g.stroke();
      if (katman === 'arka') return;
    }
    g.fillStyle = '#6fa8dc'; g.strokeStyle = KONTUR; g.lineWidth = 2.3;
    g.beginPath(); g.moveTo(x0, ky); g.quadraticCurveTo(x0 - 4, alt - 4, x0 + 10, alt); g.lineTo(x1 - 2, alt); g.quadraticCurveTo(x1 + 12, alt - 2, x1 + 6, alt - 14);
    g.quadraticCurveTo(x1 + 2, ky + 8, x1, ky); g.ellipse((x0 + x1) / 2, ky, (x1 - x0) / 2, 5, 0, 0, Math.PI); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#ffffff'; g.fillRect(x0 + 2, ky + 11, x1 - x0 - 2, 3.5); g.fillRect(x0 + 3, ky + 20, x1 - x0 - 2, 3.5);
    g.fillStyle = '#4a86c0'; g.beginPath(); g.roundRect(x0 - 1, ky - 1, x1 - x0 + 2, 7, 3); g.fill(); g.stroke();
    if (katman === 'bos') { g.fillStyle = '#3f6f9e'; g.globalAlpha = .5; g.beginPath(); g.ellipse((x0 + x1) / 2, ky + 2, (x1 - x0) / 2 - 4, 3, 0, 0, TAU); g.fill(); g.globalAlpha = 1; }
  }
  function havluCiz(x, y, tm) {   // Feza sepetten çıkarken başında havlu
    g.fillStyle = '#9fd3c7'; g.strokeStyle = KONTUR; g.lineWidth = 2;
    g.beginPath(); g.moveTo(x - 16, y + 8); g.quadraticCurveTo(x - 14, y - 10, x + 2, y - 10); g.quadraticCurveTo(x + 18, y - 8, x + 16, y + 6); g.quadraticCurveTo(x + 22, y + 16 + Math.sin(tm * 6) * 2, x + 12, y + 20); g.lineTo(x + 8, y + 6); g.quadraticCurveTo(x, y + 2, x - 16, y + 8); g.fill(); g.stroke();
    g.fillStyle = '#ffffff'; g.fillRect(x - 10, y - 4, 20, 2.5);
  }
  // Bilbo'nun başındaki mavi çorap (süs; salonda SALON kaldırır). (x, y) başın tepesi
  function corapSapkaCiz(c, x, y, yon, tm) {
    const s = yon < 0 ? -1 : 1;
    c.save(); c.translate(x, y + 3); c.scale(s, 1);
    c.fillStyle = '#6fa8dc'; c.strokeStyle = KONTUR; c.lineWidth = 2;
    c.beginPath(); c.moveTo(-13, 2); c.quadraticCurveTo(-12, -10, 0, -11); c.quadraticCurveTo(10, -11, 10, -4);
    c.quadraticCurveTo(-4, -6 + Math.sin(tm * 5) * 1.5, -20, 4 + Math.sin(tm * 5) * 2); c.quadraticCurveTo(-26, 12, -18, 13); c.quadraticCurveTo(-12, 9, -10, 4); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(-12, -2); c.lineTo(6, -6); c.lineTo(7, -3); c.lineTo(-12, 1); c.closePath(); c.fill();
    c.fillStyle = '#4a86c0'; c.beginPath(); c.roundRect(-14, 0, 26, 5, 2.5); c.fill(); c.stroke();
    c.restore();
  }
  es('susCiz', 'corap', (c, x, y, yon, tm) => corapSapkaCiz(c, x, y, yon, tm));
  function legenCiz(tm) {
    resim('legen', LEGEN_X - 66, LEGEN_UST - 4);
    g.fillStyle = '#ffffff'; g.strokeStyle = '#cfe6f7'; g.lineWidth = 1.2;   // köpük (kenardan biraz taşar)
    for (let i = 0; i < 9; i++) {
      const bx = LEGEN_X - 48 + i * 12, r = 7 + (i % 3) * 2, by = LEGEN_UST - 2 - Math.abs(Math.sin(tm * 2 + i * 1.3)) * 2.5;
      g.beginPath(); g.arc(bx, by, r, Math.PI, TAU); g.fill(); g.stroke();
    }
  }
  function serceCiz(tm) {   // pervazdaki serçe: yuvarlak kahve gövde, krem göğüs
    const x = SERCE.x, y = PERVAZ_Y - SERCE.hop * 10 * Math.abs(Math.sin(SERCE.hop * 6)), s = SERCE.yon;
    g.save(); g.translate(x, y); g.scale(s, 1);
    g.strokeStyle = '#d08a3c'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(-2, -2); g.lineTo(-3, 0); g.moveTo(3, -2); g.lineTo(3, 0); g.stroke();
    g.fillStyle = '#9b6b45'; g.strokeStyle = KONTUR; g.lineWidth = 1.8;
    g.beginPath(); g.moveTo(-9, -9); g.lineTo(-17, -12); g.lineTo(-15, -6); g.closePath(); g.fill(); g.stroke();   // kuyruk
    g.beginPath(); g.ellipse(0, -9, 10, 8, 0, 0, TAU); g.fill(); g.stroke();
    g.fillStyle = '#f3e2c4'; g.beginPath(); g.ellipse(3, -6, 6, 5, 0, 0, TAU); g.fill();
    g.fillStyle = '#9b6b45'; g.beginPath(); g.arc(6, -16, 6, 0, TAU); g.fill(); g.stroke();
    g.fillStyle = '#7a4f33'; g.beginPath(); g.ellipse(-2, -10, 6, 3.5, -.3 - Math.sin(tm * 30) * SERCE.hop * .5, 0, TAU); g.fill();   // kanat
    g.fillStyle = '#2b1d17'; g.beginPath(); g.arc(8, -17, 1.4, 0, TAU); g.fill();
    g.fillStyle = '#f5b23a'; g.beginPath(); g.moveTo(11, -17 - SERCE.gaga); g.lineTo(15, -15); g.lineTo(11, -14 + SERCE.gaga); g.closePath(); g.fill();
    g.globalAlpha = .6; g.fillStyle = '#ff9aa8'; g.beginPath(); g.arc(8, -13.5, 1.6, 0, TAU); g.fill(); g.globalAlpha = 1;
    g.restore();
  }
  function naneCiz(tm) {   // kiler kapısının yanında nane saksısı
    const x = NANE_X, a = Math.sin(tm * 10) * NANE.sal * .12;
    g.save(); g.translate(x, 720); g.rotate(a);
    g.fillStyle = '#7cc36a'; g.strokeStyle = KONTUR; g.lineWidth = 1.8;
    for (const [lx, ly, r] of [[-8, -30, 7], [7, -32, 7], [0, -38, 7.5], [-4, -24, 6], [6, -24, 6]]) { g.beginPath(); g.ellipse(lx, ly, r, r * .7, lx * .05, 0, TAU); g.fill(); g.stroke(); }
    g.restore();
    g.fillStyle = '#d9774f'; g.strokeStyle = KONTUR; g.lineWidth = 2;
    g.beginPath(); g.moveTo(x - 13, 700); g.lineTo(x + 13, 700); g.lineTo(x + 10, 720); g.lineTo(x - 10, 720); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#e8916b'; g.beginPath(); g.roundRect(x - 15, 697, 30, 6, 2); g.fill(); g.stroke();
  }
  function yaprakCiz() {
    for (const p of YAPRAK) {
      if (!p.var) continue;
      g.save(); g.translate(p.x, p.y); g.rotate(p.a); g.fillStyle = p.renk;
      if (p.bez) { g.strokeStyle = KONTUR; g.lineWidth = 1.5; g.beginPath(); g.roundRect(-8, -5, 16, 10, 3); g.fill(); g.stroke(); }
      else { g.beginPath(); g.ellipse(0, 0, 4, 2.4, 0, 0, TAU); g.fill(); }
      g.restore();
    }
  }
  function tuyCiz(x, y, t) {   // serçenin bıraktığı tüy: süzülerek iner
    g.save(); g.translate(x, y); g.rotate(Math.sin(t * 3) * .6);
    g.fillStyle = '#f3e2c4'; g.strokeStyle = '#9b6b45'; g.lineWidth = 1.2;
    g.beginPath(); g.ellipse(0, 0, 3.5, 9, 0, 0, TAU); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(0, -9); g.lineTo(0, 11); g.stroke();
    g.restore();
  }
})();
